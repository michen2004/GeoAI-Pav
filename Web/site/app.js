/**
* @vue/shared v3.5.21
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ps(t){let e=Object.create(null);for(let n of t.split(","))e[n]=1;return n=>n in e}var yt={},ts=[],In=()=>{},hc=()=>!1,Is=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Cr=t=>t.startsWith("onUpdate:"),rn=Object.assign,Go=(t,e)=>{let n=t.indexOf(e);n>-1&&t.splice(n,1)},$p=Object.prototype.hasOwnProperty,ft=(t,e)=>$p.call(t,e),Qe=Array.isArray,ns=t=>Rr(t)==="[object Map]",Pi=t=>Rr(t)==="[object Set]",yh=t=>Rr(t)==="[object Date]";var _t=t=>typeof t=="function",Lt=t=>typeof t=="string",dn=t=>typeof t=="symbol",Ct=t=>t!==null&&typeof t=="object",dc=t=>(Ct(t)||_t(t))&&_t(t.then)&&_t(t.catch),xh=Object.prototype.toString,Rr=t=>xh.call(t),fc=t=>Rr(t).slice(8,-1),Wo=t=>Rr(t)==="[object Object]",$o=t=>Lt(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,Ds=Ps(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");var Xo=t=>{let e=Object.create(null);return(n=>e[n]||(e[n]=t(n)))},Xp=/-\w/g,$t=Xo(t=>t.replace(Xp,e=>e.slice(1).toUpperCase())),qp=/\B([A-Z])/g,Xn=Xo(t=>t.replace(qp,"-$1").toLowerCase()),is=Xo(t=>t.charAt(0).toUpperCase()+t.slice(1)),Nr=Xo(t=>t?`on${is(t)}`:""),qn=(t,e)=>!Object.is(t,e),Os=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},qo=(t,e,n,i=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:i,value:n})},Ls=t=>{let e=parseFloat(t);return isNaN(e)?t:e};var vh,Pr=()=>vh||(vh=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ui(t){if(Qe(t)){let e={};for(let n=0;n<t.length;n++){let i=t[n],s=Lt(i)?jp(i):ui(i);if(s)for(let r in s)e[r]=s[r]}return e}else if(Lt(t)||Ct(t))return t}var Yp=/;(?![^(]*\))/g,Kp=/:([^]+)/,Zp=/\/\*[^]*?\*\//g;function jp(t){let e={};return t.replace(Zp,"").split(Yp).forEach(n=>{if(n){let i=n.split(Kp);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function ot(t){let e="";if(Lt(t))e=t;else if(Qe(t))for(let n=0;n<t.length;n++){let i=ot(t[n]);i&&(e+=i+" ")}else if(Ct(t))for(let n in t)t[n]&&(e+=n+" ");return e.trim()}var bh="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Mh=Ps(bh),Jp=Ps(bh+",async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");function Yo(t){return!!t||t===""}function Qp(t,e){if(t.length!==e.length)return!1;let n=!0;for(let i=0;n&&i<t.length;i++)n=Us(t[i],e[i]);return n}function Us(t,e){if(t===e)return!0;let n=yh(t),i=yh(e);if(n||i)return n&&i?t.getTime()===e.getTime():!1;if(n=dn(t),i=dn(e),n||i)return t===e;if(n=Qe(t),i=Qe(e),n||i)return n&&i?Qp(t,e):!1;if(n=Ct(t),i=Ct(e),n||i){if(!n||!i)return!1;let s=Object.keys(t).length,r=Object.keys(e).length;if(s!==r)return!1;for(let o in t){let a=t.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!Us(t[o],e[o]))return!1}}return String(t)===String(e)}function Ko(t,e){return t.findIndex(n=>Us(n,e))}var Sh=t=>!!(t&&t.__v_isRef===!0),Ce=t=>Lt(t)?t:t==null?"":Qe(t)||Ct(t)&&(t.toString===xh||!_t(t.toString))?Sh(t)?Ce(t.value):JSON.stringify(t,Eh,2):String(t),Eh=(t,e)=>Sh(e)?Eh(t,e.value):ns(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[i,s],r)=>(n[uc(i,r)+" =>"]=s,n),{})}:Pi(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>uc(n))}:dn(e)?uc(e):Ct(e)&&!Qe(e)&&!Wo(e)?String(e):e,uc=(t,e="")=>{var n;return dn(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.21
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function em(t,...e){console.warn(`[Vue warn] ${t}`,...e)}var on,Lr=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=on,!e&&on&&(this.index=(on.scopes||(on.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].pause();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].resume();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].resume()}}run(e){if(this._active){let n=on;try{return on=this,e()}finally{on=n}}}on(){++this._on===1&&(this.prevScope=on,on=this)}off(){this._on>0&&--this._on===0&&(on=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,i=this.scopes.length;n<i;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}};function Ah(){return on}var Tt;var pc=new WeakSet,ks=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,on&&on.active&&on.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,pc.has(this)&&(pc.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Rh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,wh(this),Nh(this);let e=Tt,n=Dn;Tt=this,Dn=!0;try{return this.fn()}finally{Ph(this),Tt=e,Dn=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ac(e);this.deps=this.depsTail=void 0,wh(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?pc.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){_c(this)&&this.run()}get dirty(){return _c(this)}},Ch=0,Dr,Or;function Rh(t,e=!1){if(t.flags|=8,e){t.next=Or,Or=t;return}t.next=Dr,Dr=t}function wc(){Ch++}function Tc(){if(--Ch>0)return;if(Or){let e=Or;for(Or=void 0;e;){let n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;Dr;){let e=Dr;for(Dr=void 0;e;){let n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){t||(t=i)}e=n}}if(t)throw t}function Nh(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Ph(t){let e,n=t.depsTail,i=n;for(;i;){let s=i.prevDep;i.version===-1?(i===n&&(n=s),Ac(i),tm(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}t.deps=e,t.depsTail=n}function _c(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Ih(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Ih(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Ur)||(t.globalVersion=Ur,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!_c(t))))return;t.flags|=2;let e=t.dep,n=Tt,i=Dn;Tt=t,Dn=!0;try{Nh(t);let s=t.fn(t._value);(e.version===0||qn(s,t._value))&&(t.flags|=128,t._value=s,e.version++)}catch(s){throw e.version++,s}finally{Tt=n,Dn=i,Ph(t),t.flags&=-3}}function Ac(t,e=!1){let{dep:n,prevSub:i,nextSub:s}=t;if(i&&(i.nextSub=s,t.prevSub=void 0),s&&(s.prevSub=i,t.nextSub=void 0),n.subs===t&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)Ac(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function tm(t){let{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}var Dn=!0,Dh=[];function di(){Dh.push(Dn),Dn=!1}function fi(){let t=Dh.pop();Dn=t===void 0?!0:t}function wh(t){let{cleanup:e}=t;if(t.cleanup=void 0,e){let n=Tt;Tt=void 0;try{e()}finally{Tt=n}}}var Ur=0,yc=class{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Fr=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Tt||!Dn||Tt===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Tt)n=this.activeLink=new yc(Tt,this),Tt.deps?(n.prevDep=Tt.depsTail,Tt.depsTail.nextDep=n,Tt.depsTail=n):Tt.deps=Tt.depsTail=n,Oh(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){let i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=Tt.depsTail,n.nextDep=void 0,Tt.depsTail.nextDep=n,Tt.depsTail=n,Tt.deps===n&&(Tt.deps=i)}return n}trigger(e){this.version++,Ur++,this.notify(e)}notify(e){wc();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Tc()}}};function Oh(t){if(t.dep.sc++,t.sub.flags&4){let e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Oh(i)}let n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}var Qo=new WeakMap,rs=Symbol(""),vc=Symbol(""),kr=Symbol("");function Gt(t,e,n){if(Dn&&Tt){let i=Qo.get(t);i||Qo.set(t,i=new Map);let s=i.get(n);s||(i.set(n,s=new Fr),s.map=i,s.key=n),s.track()}}function Yn(t,e,n,i,s,r){let o=Qo.get(t);if(!o){Ur++;return}let a=l=>{l&&l.trigger()};if(wc(),e==="clear")o.forEach(a);else{let l=Qe(t),c=l&&$o(n);if(l&&n==="length"){let u=Number(i);o.forEach((h,f)=>{(f==="length"||f===kr||!dn(f)&&f>=u)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),c&&a(o.get(kr)),e){case"add":l?c&&a(o.get("length")):(a(o.get(rs)),ns(t)&&a(o.get(vc)));break;case"delete":l||(a(o.get(rs)),ns(t)&&a(o.get(vc)));break;case"set":ns(t)&&a(o.get(rs));break}}Tc()}function nm(t,e){let n=Qo.get(t);return n&&n.get(e)}function Fs(t){let e=ht(t);return e===t?e:(Gt(e,"iterate",kr),an(t)?e:e.map(Vt))}function Vr(t){return Gt(t=ht(t),"iterate",kr),t}var im={__proto__:null,[Symbol.iterator](){return mc(this,Symbol.iterator,Vt)},concat(...t){return Fs(this).concat(...t.map(e=>Qe(e)?Fs(e):e))},entries(){return mc(this,"entries",t=>(t[1]=Vt(t[1]),t))},every(t,e){return hi(this,"every",t,e,void 0,arguments)},filter(t,e){return hi(this,"filter",t,e,n=>n.map(Vt),arguments)},find(t,e){return hi(this,"find",t,e,Vt,arguments)},findIndex(t,e){return hi(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return hi(this,"findLast",t,e,Vt,arguments)},findLastIndex(t,e){return hi(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return hi(this,"forEach",t,e,void 0,arguments)},includes(...t){return gc(this,"includes",t)},indexOf(...t){return gc(this,"indexOf",t)},join(t){return Fs(this).join(t)},lastIndexOf(...t){return gc(this,"lastIndexOf",t)},map(t,e){return hi(this,"map",t,e,void 0,arguments)},pop(){return Ir(this,"pop")},push(...t){return Ir(this,"push",t)},reduce(t,...e){return Th(this,"reduce",t,e)},reduceRight(t,...e){return Th(this,"reduceRight",t,e)},shift(){return Ir(this,"shift")},some(t,e){return hi(this,"some",t,e,void 0,arguments)},splice(...t){return Ir(this,"splice",t)},toReversed(){return Fs(this).toReversed()},toSorted(t){return Fs(this).toSorted(t)},toSpliced(...t){return Fs(this).toSpliced(...t)},unshift(...t){return Ir(this,"unshift",t)},values(){return mc(this,"values",Vt)}};function mc(t,e,n){let i=Vr(t),s=i[e]();return i!==t&&!an(t)&&(s._next=s.next,s.next=()=>{let r=s._next();return r.value&&(r.value=n(r.value)),r}),s}var sm=Array.prototype;function hi(t,e,n,i,s,r){let o=Vr(t),a=o!==t&&!an(t),l=o[e];if(l!==sm[e]){let h=l.apply(t,r);return a?Vt(h):h}let c=n;o!==t&&(a?c=function(h,f){return n.call(this,Vt(h),f,t)}:n.length>2&&(c=function(h,f){return n.call(this,h,f,t)}));let u=l.call(o,c,i);return a&&s?s(u):u}function Th(t,e,n,i){let s=Vr(t),r=n;return s!==t&&(an(t)?n.length>3&&(r=function(o,a,l){return n.call(this,o,a,l,t)}):r=function(o,a,l){return n.call(this,o,Vt(a),l,t)}),s[e](r,...i)}function gc(t,e,n){let i=ht(t);Gt(i,"iterate",kr);let s=i[e](...n);return(s===-1||s===!1)&&zr(n[0])?(n[0]=ht(n[0]),i[e](...n)):s}function Ir(t,e,n=[]){di(),wc();let i=ht(t)[e].apply(t,n);return Tc(),fi(),i}var rm=Ps("__proto__,__v_isRef,__isVue"),Lh=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(dn));function om(t){dn(t)||(t=String(t));let e=ht(this);return Gt(e,"has",t),e.hasOwnProperty(t)}var ea=class{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,i){if(n==="__v_skip")return e.__v_skip;let s=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return r;if(n==="__v_raw")return i===(s?r?mm:kh:r?Fh:Uh).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;let o=Qe(e);if(!s){let l;if(o&&(l=im[n]))return l;if(n==="hasOwnProperty")return om}let a=Reflect.get(e,n,zt(e)?e:i);return(dn(n)?Lh.has(n):rm(n))||(s||Gt(e,"get",n),r)?a:zt(a)?o&&$o(n)?a:a.value:Ct(a)?s?Nc(a):En(a):a}},ta=class extends ea{constructor(e=!1){super(!1,e)}set(e,n,i,s){let r=e[n];if(!this._isShallow){let l=Zn(r);if(!an(i)&&!Zn(i)&&(r=ht(r),i=ht(i)),!Qe(e)&&zt(r)&&!zt(i))return l||(r.value=i),!0}let o=Qe(e)&&$o(n)?Number(n)<e.length:ft(e,n),a=Reflect.set(e,n,i,zt(e)?e:s);return e===ht(s)&&(o?qn(i,r)&&Yn(e,"set",n,i,r):Yn(e,"add",n,i)),a}deleteProperty(e,n){let i=ft(e,n),s=e[n],r=Reflect.deleteProperty(e,n);return r&&i&&Yn(e,"delete",n,void 0,s),r}has(e,n){let i=Reflect.has(e,n);return(!dn(n)||!Lh.has(n))&&Gt(e,"has",n),i}ownKeys(e){return Gt(e,"iterate",Qe(e)?"length":rs),Reflect.ownKeys(e)}},xc=class extends ea{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}},am=new ta,lm=new xc,cm=new ta(!0);var bc=t=>t,Zo=t=>Reflect.getPrototypeOf(t);function um(t,e,n){return function(...i){let s=this.__v_raw,r=ht(s),o=ns(r),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,c=s[t](...i),u=n?bc:e?Br:Vt;return!e&&Gt(r,"iterate",l?vc:rs),{next(){let{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:a?[u(h[0]),u(h[1])]:u(h),done:f}},[Symbol.iterator](){return this}}}}function jo(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function hm(t,e){let n={get(s){let r=this.__v_raw,o=ht(r),a=ht(s);t||(qn(s,a)&&Gt(o,"get",s),Gt(o,"get",a));let{has:l}=Zo(o),c=e?bc:t?Br:Vt;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){let s=this.__v_raw;return!t&&Gt(ht(s),"iterate",rs),s.size},has(s){let r=this.__v_raw,o=ht(r),a=ht(s);return t||(qn(s,a)&&Gt(o,"has",s),Gt(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){let o=this,a=o.__v_raw,l=ht(a),c=e?bc:t?Br:Vt;return!t&&Gt(l,"iterate",rs),a.forEach((u,h)=>s.call(r,c(u),c(h),o))}};return rn(n,t?{add:jo("add"),set:jo("set"),delete:jo("delete"),clear:jo("clear")}:{add(s){!e&&!an(s)&&!Zn(s)&&(s=ht(s));let r=ht(this);return Zo(r).has.call(r,s)||(r.add(s),Yn(r,"add",s,s)),this},set(s,r){!e&&!an(r)&&!Zn(r)&&(r=ht(r));let o=ht(this),{has:a,get:l}=Zo(o),c=a.call(o,s);c||(s=ht(s),c=a.call(o,s));let u=l.call(o,s);return o.set(s,r),c?qn(r,u)&&Yn(o,"set",s,r,u):Yn(o,"add",s,r),this},delete(s){let r=ht(this),{has:o,get:a}=Zo(r),l=o.call(r,s);l||(s=ht(s),l=o.call(r,s));let c=a?a.call(r,s):void 0,u=r.delete(s);return l&&Yn(r,"delete",s,void 0,c),u},clear(){let s=ht(this),r=s.size!==0,o=void 0,a=s.clear();return r&&Yn(s,"clear",void 0,void 0,o),a}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=um(s,t,e)}),n}function Cc(t,e){let n=hm(t,e);return(i,s,r)=>s==="__v_isReactive"?!t:s==="__v_isReadonly"?t:s==="__v_raw"?i:Reflect.get(ft(n,s)&&s in i?n:i,s,r)}var dm={get:Cc(!1,!1)},fm={get:Cc(!1,!0)},pm={get:Cc(!0,!1)};var Uh=new WeakMap,Fh=new WeakMap,kh=new WeakMap,mm=new WeakMap;function gm(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function _m(t){return t.__v_skip||!Object.isExtensible(t)?0:gm(fc(t))}function En(t){return Zn(t)?t:Pc(t,!1,am,dm,Uh)}function Rc(t){return Pc(t,!1,cm,fm,Fh)}function Nc(t){return Pc(t,!0,lm,pm,kh)}function Pc(t,e,n,i,s){if(!Ct(t)||t.__v_raw&&!(e&&t.__v_isReactive))return t;let r=_m(t);if(r===0)return t;let o=s.get(t);if(o)return o;let a=new Proxy(t,r===2?i:n);return s.set(t,a),a}function Ii(t){return Zn(t)?Ii(t.__v_raw):!!(t&&t.__v_isReactive)}function Zn(t){return!!(t&&t.__v_isReadonly)}function an(t){return!!(t&&t.__v_isShallow)}function zr(t){return t?!!t.__v_raw:!1}function ht(t){let e=t&&t.__v_raw;return e?ht(e):t}function Ic(t){return!ft(t,"__v_skip")&&Object.isExtensible(t)&&qo(t,"__v_skip",!0),t}var Vt=t=>Ct(t)?En(t):t,Br=t=>Ct(t)?Nc(t):t;function zt(t){return t?t.__v_isRef===!0:!1}function jn(t){return ym(t,!1)}function ym(t,e){return zt(t)?t:new Mc(t,e)}var Mc=class{constructor(e,n){this.dep=new Fr,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:ht(e),this._value=n?e:Vt(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){let n=this._rawValue,i=this.__v_isShallow||an(e)||Zn(e);e=i?e:ht(e),qn(e,n)&&(this._rawValue=e,this._value=i?e:Vt(e),this.dep.trigger())}};function Dc(t){return zt(t)?t.value:t}var vm={get:(t,e,n)=>e==="__v_raw"?t:Dc(Reflect.get(t,e,n)),set:(t,e,n,i)=>{let s=t[e];return zt(s)&&!zt(n)?(s.value=n,!0):Reflect.set(t,e,n,i)}};function ia(t){return Ii(t)?t:new Proxy(t,vm)}function Oc(t){let e=Qe(t)?new Array(t.length):{};for(let n in t)e[n]=xm(t,n);return e}var Sc=class{constructor(e,n,i){this._object=e,this._key=n,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0}get value(){let e=this._object[this._key];return this._value=e===void 0?this._defaultValue:e}set value(e){this._object[this._key]=e}get dep(){return nm(ht(this._object),this._key)}};function xm(t,e,n){let i=t[e];return zt(i)?i:new Sc(t,e,n)}var Ec=class{constructor(e,n,i){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Fr(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Ur-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Tt!==this)return Rh(this,!0),!0}get value(){let e=this.dep.track();return Ih(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function Bh(t,e,n=!1){let i,s;return _t(t)?i=t:(i=t.get,s=t.set),new Ec(i,s,n)}var Jo={},na=new WeakMap,ss;function Vh(t,e=!1,n=ss){if(n){let i=na.get(n);i||na.set(n,i=[]),i.push(t)}}function zh(t,e,n=yt){let{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=n,c=P=>{(n.onWarn||em)("Invalid watch source: ",P,"A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.")},u=P=>s?P:an(P)||s===!1||s===0?Kn(P,1):Kn(P),h,f,p,y,v=!1,m=!1;if(zt(t)?(f=()=>t.value,v=an(t)):Ii(t)?(f=()=>u(t),v=!0):Qe(t)?(m=!0,v=t.some(P=>Ii(P)||an(P)),f=()=>t.map(P=>{if(zt(P))return P.value;if(Ii(P))return u(P);if(_t(P))return l?l(P,2):P()})):_t(t)?e?f=l?()=>l(t,2):t:f=()=>{if(p){di();try{p()}finally{fi()}}let P=ss;ss=h;try{return l?l(t,3,[y]):t(y)}finally{ss=P}}:f=In,e&&s){let P=f,R=s===!0?1/0:s;f=()=>Kn(P(),R)}let d=Ah(),I=()=>{h.stop(),d&&d.active&&Go(d.effects,h)};if(r&&e){let P=e;e=(...R)=>{P(...R),I()}}let T=m?new Array(t.length).fill(Jo):Jo,M=P=>{if(!(!(h.flags&1)||!h.dirty&&!P))if(e){let R=h.run();if(s||v||(m?R.some((U,W)=>qn(U,T[W])):qn(R,T))){p&&p();let U=ss;ss=h;try{let W=[R,T===Jo?void 0:m&&T[0]===Jo?[]:T,y];T=R,l?l(e,3,W):e(...W)}finally{ss=U}}}else h.run()};return a&&a(M),h=new ks(f),h.scheduler=o?()=>o(M,!1):M,y=P=>Vh(P,!1,h),p=h.onStop=()=>{let P=na.get(h);if(P){if(l)l(P,4);else for(let R of P)R();na.delete(h)}},e?i?M(!0):T=h.run():o?o(M.bind(null,!0),!0):h.run(),I.pause=h.pause.bind(h),I.resume=h.resume.bind(h),I.stop=I,I}function Kn(t,e=1/0,n){if(e<=0||!Ct(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,zt(t))Kn(t.value,e,n);else if(Qe(t))for(let i=0;i<t.length;i++)Kn(t[i],e,n);else if(Pi(t)||ns(t))t.forEach(i=>{Kn(i,e,n)});else if(Wo(t)){for(let i in t)Kn(t[i],e,n);for(let i of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,i)&&Kn(t[i],e,n)}return t}/**
* @vue/runtime-core v3.5.21
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Zr(t,e,n,i){try{return i?t(...i):t()}catch(s){da(s,e,n)}}function ti(t,e,n,i){if(_t(t)){let s=Zr(t,e,n,i);return s&&dc(s)&&s.catch(r=>{da(r,e,n)}),s}if(Qe(t)){let s=[];for(let r=0;r<t.length;r++)s.push(ti(t[r],e,n,i));return s}}function da(t,e,n,i=!0){let s=e?e.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||yt;if(e){let a=e.parent,l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){let u=a.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](t,l,c)===!1)return}a=a.parent}if(r){di(),Zr(r,null,10,[t,l,c]),fi();return}}wm(t,n,s,i,o)}function wm(t,e,n,i=!0,s=!1){if(s)throw t;console.error(t)}var Qt=[],Qn=-1,Vs=[],Di=null,Bs=0,Jh=Promise.resolve(),oa=null;function ni(t){let e=oa||Jh;return t?e.then(this?t.bind(this):t):e}function Tm(t){let e=Qn+1,n=Qt.length;for(;e<n;){let i=e+n>>>1,s=Qt[i],r=qr(s);r<t||r===t&&s.flags&2?e=i+1:n=i}return e}function zc(t){if(!(t.flags&1)){let e=qr(t),n=Qt[Qt.length-1];!n||!(t.flags&2)&&e>=qr(n)?Qt.push(t):Qt.splice(Tm(e),0,t),t.flags|=1,Qh()}}function Qh(){oa||(oa=Jh.then(nd))}function ed(t){Qe(t)?Vs.push(...t):Di&&t.id===-1?Di.splice(Bs+1,0,t):t.flags&1||(Vs.push(t),t.flags|=1),Qh()}function Hh(t,e,n=Qn+1){for(;n<Qt.length;n++){let i=Qt[n];if(i&&i.flags&2){if(t&&i.id!==t.uid)continue;Qt.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function td(t){if(Vs.length){let e=[...new Set(Vs)].sort((n,i)=>qr(n)-qr(i));if(Vs.length=0,Di){Di.push(...e);return}for(Di=e,Bs=0;Bs<Di.length;Bs++){let n=Di[Bs];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Di=null,Bs=0}}var qr=t=>t.id==null?t.flags&2?-1:1/0:t.id;function nd(t){let e=In;try{for(Qn=0;Qn<Qt.length;Qn++){let n=Qt[Qn];n&&!(n.flags&8)&&(n.flags&4&&(n.flags&=-2),Zr(n,n.i,n.i?15:14),n.flags&4||(n.flags&=-2))}}finally{for(;Qn<Qt.length;Qn++){let n=Qt[Qn];n&&(n.flags&=-2)}Qn=-1,Qt.length=0,td(t),oa=null,(Qt.length||Vs.length)&&nd(t)}}var pn=null,id=null;function aa(t){let e=pn;return pn=t,id=t&&t.type.__scopeId||null,e}function Am(t,e=pn,n){if(!e||t._n)return t;let i=(...s)=>{i._d&&ca(-1);let r=aa(e),o;try{o=t(...s)}finally{aa(r),i._d&&ca(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function On(t,e){if(pn===null)return t;let n=ga(pn),i=t.dirs||(t.dirs=[]);for(let s=0;s<e.length;s++){let[r,o,a,l=yt]=e[s];r&&(_t(r)&&(r={mounted:r,updated:r}),r.deep&&Kn(o),i.push({dir:r,instance:n,value:o,oldValue:void 0,arg:a,modifiers:l}))}return t}function os(t,e,n,i){let s=t.dirs,r=e&&e.dirs;for(let o=0;o<s.length;o++){let a=s[o];r&&(a.oldValue=r[o].value);let l=a.dir[i];l&&(di(),ti(l,n,8,[t.el,a,t,e]),fi())}}var Cm=Symbol("_vte"),Rm=t=>t.__isTeleport;var Nm=Symbol("_leaveCb"),_w=Symbol("_enterCb");function fa(t,e){t.shapeFlag&6&&t.component?(t.transition=e,fa(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function Pm(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}var la=new WeakMap;function Gr(t,e,n,i,s=!1){if(Qe(t)){t.forEach((v,m)=>Gr(v,e&&(Qe(e)?e[m]:e),n,i,s));return}if(Wr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Gr(t,e,n,i.component.subTree);return}let r=i.shapeFlag&4?ga(i.component):i.el,o=s?null:r,{i:a,r:l}=t,c=e&&e.r,u=a.refs===yt?a.refs={}:a.refs,h=a.setupState,f=ht(h),p=h===yt?hc:v=>ft(f,v),y=v=>!0;if(c!=null&&c!==l){if(Gh(e),Lt(c))u[c]=null,p(c)&&(h[c]=null);else if(zt(c)){y(c)&&(c.value=null);let v=e;v.k&&(u[v.k]=null)}}if(_t(l))Zr(l,a,12,[o,u]);else{let v=Lt(l),m=zt(l);if(v||m){let d=()=>{if(t.f){let I=v?p(l)?h[l]:u[l]:y(l)||!t.k?l.value:u[t.k];if(s)Qe(I)&&Go(I,r);else if(Qe(I))I.includes(r)||I.push(r);else if(v)u[l]=[r],p(l)&&(h[l]=u[l]);else{let T=[r];y(l)&&(l.value=T),t.k&&(u[t.k]=T)}}else v?(u[l]=o,p(l)&&(h[l]=o)):m&&(y(l)&&(l.value=o),t.k&&(u[t.k]=o))};if(o){let I=()=>{d(),la.delete(t)};I.id=-1,la.set(t,I),fn(I,n)}else Gh(t),d()}}}function Gh(t){let e=la.get(t);e&&(e.flags|=8,la.delete(t))}var yw=Pr().requestIdleCallback||(t=>setTimeout(t,1)),vw=Pr().cancelIdleCallback||(t=>clearTimeout(t));var Wr=t=>!!t.type.__asyncLoader;var Im=t=>t.type.__isKeepAlive;function Dm(t,e,n=pi,i=!1){if(n){let s=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...o)=>{di();let a=Xc(n),l=ti(e,n,t,o);return a(),fi(),l});return i?s.unshift(r):s.push(r),r}}var mi=t=>(e,n=pi)=>{(!Kr||t==="sp")&&Dm(t,(...i)=>e(...i),n)},xw=mi("bm"),Hc=mi("m"),Om=mi("bu"),Lm=mi("u"),bw=mi("bum"),Um=mi("um"),Mw=mi("sp"),Sw=mi("rtg"),Ew=mi("rtc");var sd="components";function rd(t,e){return km(sd,t,!0,e)||t}var Fm=Symbol.for("v-ndc");function km(t,e,n=!0,i=!1){let s=pn||pi;if(s){let r=s.type;if(t===sd){let a=Mg(r,!1);if(a&&(a===e||a===$t(e)||a===is($t(e))))return r}let o=Wh(s[t]||r[t],e)||Wh(s.appContext[t],e);return!o&&i?r:o}}function Wh(t,e){return t&&(t[e]||t[$t(e)]||t[is($t(e))])}function it(t,e,n,i){let s,r=n&&n[i],o=Qe(t);if(o||Lt(t)){let a=o&&Ii(t),l=!1,c=!1;a&&(l=!an(t),c=Zn(t),t=Vr(t)),s=new Array(t.length);for(let u=0,h=t.length;u<h;u++)s[u]=e(l?c?Br(Vt(t[u])):Vt(t[u]):t[u],u,void 0,r&&r[u])}else if(typeof t=="number"){s=new Array(t);for(let a=0;a<t;a++)s[a]=e(a+1,a,void 0,r&&r[a])}else if(Ct(t))if(t[Symbol.iterator])s=Array.from(t,(a,l)=>e(a,l,void 0,r&&r[l]));else{let a=Object.keys(t);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){let u=a[l];s[l]=e(t[u],u,l,r&&r[l])}}else s=[];return n&&(n[i]=s),s}var kc=t=>t?bd(t)?ga(t):kc(t.parent):null,$r=rn(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>kc(t.parent),$root:t=>kc(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>t.type,$forceUpdate:t=>t.f||(t.f=()=>{zc(t.update)}),$nextTick:t=>t.n||(t.n=ni.bind(t.proxy)),$watch:t=>In});var Lc=(t,e)=>t!==yt&&!t.__isScriptSetup&&ft(t,e),Bm={get({_:t},e){if(e==="__v_skip")return!0;let{ctx:n,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=t,c;if(e[0]!=="$"){let p=o[e];if(p!==void 0)switch(p){case 1:return i[e];case 2:return s[e];case 4:return n[e];case 3:return r[e]}else{if(Lc(i,e))return o[e]=1,i[e];if(s!==yt&&ft(s,e))return o[e]=2,s[e];if((c=t.propsOptions[0])&&ft(c,e))return o[e]=3,r[e];if(n!==yt&&ft(n,e))return o[e]=4,n[e];o[e]=0}}let u=$r[e],h,f;if(u)return e==="$attrs"&&Gt(t.attrs,"get",""),u(t);if((h=a.__cssModules)&&(h=h[e]))return h;if(n!==yt&&ft(n,e))return o[e]=4,n[e];if(f=l.config.globalProperties,ft(f,e))return f[e]},set({_:t},e,n){let{data:i,setupState:s,ctx:r}=t;return Lc(s,e)?(s[e]=n,!0):i!==yt&&ft(i,e)?(i[e]=n,!0):ft(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:i,appContext:s,propsOptions:r,type:o}},a){let l,c;return!!(n[a]||t!==yt&&a[0]!=="$"&&ft(t,a)||Lc(e,a)||(l=r[0])&&ft(l,a)||ft(i,a)||ft($r,a)||ft(s.config.globalProperties,a)||(c=o.__cssModules)&&c[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:ft(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function od(){return{app:null,config:{isNativeTag:hc,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Vm=0;function zm(t,e){return function(i,s=null){_t(i)||(i=rn({},i)),s!=null&&!Ct(s)&&(s=null);let r=od(),o=new WeakSet,a=[],l=!1,c=r.app={_uid:Vm++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:Eg,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&_t(u.install)?(o.add(u),u.install(c,...h)):_t(u)&&(o.add(u),u(c,...h))),c},mixin(u){return c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,f){if(!l){let p=c._ceVNode||nt(i,s);return p.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),h&&e?e(p,u):t(p,u,f),l=!0,c._container=u,u.__vue_app__=c,ga(p.component)}},onUnmount(u){a.push(u)},unmount(){l&&(ti(a,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){let h=zs;zs=c;try{return u()}finally{zs=h}}};return c}}var zs=null;function Hm(t,e,n=!1){let i=xd();if(i||zs){let s=zs?zs._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&t in s)return s[t];if(arguments.length>1)return n&&_t(e)?e.call(i&&i.proxy):e}}var ad={},ld=()=>Object.create(ad),cd=t=>Object.getPrototypeOf(t)===ad;function Gm(t,e,n,i=!1){let s={},r=ld();t.propsDefaults=Object.create(null),ud(t,e,s,r);for(let o in t.propsOptions[0])o in s||(s[o]=void 0);n?t.props=i?s:Rc(s):t.type.props?t.props=s:t.props=r,t.attrs=r}function Wm(t,e,n,i){let{props:s,attrs:r,vnode:{patchFlag:o}}=t,a=ht(s),[l]=t.propsOptions,c=!1;if((i||o>0)&&!(o&16)){if(o&8){let u=t.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(pa(t.emitsOptions,f))continue;let p=e[f];if(l)if(ft(r,f))p!==r[f]&&(r[f]=p,c=!0);else{let y=$t(f);s[y]=Bc(l,a,y,p,t,!1)}else p!==r[f]&&(r[f]=p,c=!0)}}}else{ud(t,e,s,r)&&(c=!0);let u;for(let h in a)(!e||!ft(e,h)&&((u=Xn(h))===h||!ft(e,u)))&&(l?n&&(n[h]!==void 0||n[u]!==void 0)&&(s[h]=Bc(l,a,h,void 0,t,!0)):delete s[h]);if(r!==a)for(let h in r)(!e||!ft(e,h))&&(delete r[h],c=!0)}c&&Yn(t.attrs,"set","")}function ud(t,e,n,i){let[s,r]=t.propsOptions,o=!1,a;if(e)for(let l in e){if(Ds(l))continue;let c=e[l],u;s&&ft(s,u=$t(l))?!r||!r.includes(u)?n[u]=c:(a||(a={}))[u]=c:pa(t.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){let l=ht(n),c=a||yt;for(let u=0;u<r.length;u++){let h=r[u];n[h]=Bc(s,l,h,c[h],t,!ft(c,h))}}return o}function Bc(t,e,n,i,s,r){let o=t[n];if(o!=null){let a=ft(o,"default");if(a&&i===void 0){let l=o.default;if(o.type!==Function&&!o.skipFactory&&_t(l)){let{propsDefaults:c}=s;if(n in c)i=c[n];else{let u=Xc(s);i=c[n]=l.call(null,e),u()}}else i=l;s.ce&&s.ce._setProp(n,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===Xn(n))&&(i=!0))}return i}function $m(t,e,n=!1){let i=e.propsCache,s=i.get(t);if(s)return s;let r=t.props,o={},a=[];if(!r&&!!1)return Ct(t)&&i.set(t,ts),ts;if(Qe(r))for(let u=0;u<r.length;u++){let h=$t(r[u]);$h(h)&&(o[h]=yt)}else if(r)for(let u in r){let h=$t(u);if($h(h)){let f=r[u],p=o[h]=Qe(f)||_t(f)?{type:f}:rn({},f),y=p.type,v=!1,m=!0;if(Qe(y))for(let d=0;d<y.length;++d){let I=y[d],T=_t(I)&&I.name;if(T==="Boolean"){v=!0;break}else T==="String"&&(m=!1)}else v=_t(y)&&y.name==="Boolean";p[0]=v,p[1]=m,(v||ft(p,"default"))&&a.push(h)}}let c=[o,a];return Ct(t)&&i.set(t,c),c}function $h(t){return t[0]!=="$"&&!Ds(t)}var Gc=t=>t==="_"||t==="_ctx"||t==="$stable",Wc=t=>Qe(t)?t.map(ei):[ei(t)],Xm=(t,e,n)=>{if(e._n)return e;let i=Am((...s)=>Wc(e(...s)),n);return i._c=!1,i},hd=(t,e,n)=>{let i=t._ctx;for(let s in t){if(Gc(s))continue;let r=t[s];if(_t(r))e[s]=Xm(s,r,i);else if(r!=null){let o=Wc(r);e[s]=()=>o}}},dd=(t,e)=>{let n=Wc(e);t.slots.default=()=>n},fd=(t,e,n)=>{for(let i in e)(n||!Gc(i))&&(t[i]=e[i])},qm=(t,e,n)=>{let i=t.slots=ld();if(t.vnode.shapeFlag&32){let s=e._;s?(fd(i,e,n),n&&qo(i,"_",s,!0)):hd(e,i)}else e&&dd(t,e)},Ym=(t,e,n)=>{let{vnode:i,slots:s}=t,r=!0,o=yt;if(i.shapeFlag&32){let a=e._;a?n&&a===1?r=!1:fd(s,e,n):(r=!e.$stable,hd(e,s)),o=e}else e&&(dd(t,e),o={default:1});if(r)for(let a in s)!Gc(a)&&o[a]==null&&delete s[a]};function Km(){let t=[]}var fn=cg;function pd(t){return Zm(t)}function Zm(t,e){Km();let n=Pr();n.__VUE__=!0;let{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:p=In,insertStaticContent:y}=t,v=(E,b,B,Y=null,ie=null,N=null,G=void 0,re=null,J=!!b.dynamicChildren)=>{if(E===b)return;E&&!Hr(E,b)&&(Y=Z(E),We(E,ie,N,!0),E=null),b.patchFlag===-2&&(J=!1,b.dynamicChildren=null);let{type:_,ref:g,shapeFlag:C}=b;switch(_){case ma:m(E,b,B,Y);break;case Li:d(E,b,B,Y);break;case sa:E==null&&I(b,B,Y,G);break;case He:j(E,b,B,Y,ie,N,G,re,J);break;default:C&1?R(E,b,B,Y,ie,N,G,re,J):C&6?ce(E,b,B,Y,ie,N,G,re,J):(C&64||C&128)&&_.process(E,b,B,Y,ie,N,G,re,J,Te)}g!=null&&ie?Gr(g,E&&E.ref,N,b||E,!b):g==null&&E&&E.ref!=null&&Gr(E.ref,null,N,E,!0)},m=(E,b,B,Y)=>{if(E==null)i(b.el=a(b.children),B,Y);else{let ie=b.el=E.el;b.children!==E.children&&c(ie,b.children)}},d=(E,b,B,Y)=>{E==null?i(b.el=l(b.children||""),B,Y):b.el=E.el},I=(E,b,B,Y)=>{[E.el,E.anchor]=y(E.children,b,B,Y,E.el,E.anchor)},T=(E,b,B,Y)=>{if(b.children!==E.children){let ie=f(E.anchor);P(E),[b.el,b.anchor]=y(b.children,B,ie,Y)}else b.el=E.el,b.anchor=E.anchor},M=({el:E,anchor:b},B,Y)=>{let ie;for(;E&&E!==b;)ie=f(E),i(E,B,Y),E=ie;i(b,B,Y)},P=({el:E,anchor:b})=>{let B;for(;E&&E!==b;)B=f(E),s(E),E=B;s(b)},R=(E,b,B,Y,ie,N,G,re,J)=>{b.type==="svg"?G="svg":b.type==="math"&&(G="mathml"),E==null?U(b,B,Y,ie,N,G,re,J):S(E,b,ie,N,G,re,J)},U=(E,b,B,Y,ie,N,G,re)=>{let J,_,{props:g,shapeFlag:C,transition:L,dirs:$}=E;if(J=E.el=o(E.type,N,g&&g.is,g),C&8?u(J,E.children):C&16&&w(E.children,J,null,Y,ie,Uc(E,N),G,re),$&&os(E,null,Y,"created"),W(J,E,E.scopeId,G,Y),g){for(let me in g)me!=="value"&&!Ds(me)&&r(J,me,null,g[me],N,Y);"value"in g&&r(J,"value",null,g.value,N),(_=g.onVnodeBeforeMount)&&Jn(_,Y,E)}$&&os(E,null,Y,"beforeMount");let q=jm(ie,L);q&&L.beforeEnter(J),i(J,b,B),((_=g&&g.onVnodeMounted)||q||$)&&fn(()=>{_&&Jn(_,Y,E),q&&L.enter(J),$&&os(E,null,Y,"mounted")},ie)},W=(E,b,B,Y,ie)=>{if(B&&p(E,B),Y)for(let N=0;N<Y.length;N++)p(E,Y[N]);if(ie){let N=ie.subTree;if(b===N||_d(N.type)&&(N.ssContent===b||N.ssFallback===b)){let G=ie.vnode;W(E,G,G.scopeId,G.slotScopeIds,ie.parent)}}},w=(E,b,B,Y,ie,N,G,re,J=0)=>{for(let _=J;_<E.length;_++){let g=E[_]=re?Oi(E[_]):ei(E[_]);v(null,g,b,B,Y,ie,N,G,re)}},S=(E,b,B,Y,ie,N,G)=>{let re=b.el=E.el,{patchFlag:J,dynamicChildren:_,dirs:g}=b;J|=E.patchFlag&16;let C=E.props||yt,L=b.props||yt,$;if(B&&as(B,!1),($=L.onVnodeBeforeUpdate)&&Jn($,B,b,E),g&&os(b,E,B,"beforeUpdate"),B&&as(B,!0),(C.innerHTML&&L.innerHTML==null||C.textContent&&L.textContent==null)&&u(re,""),_?k(E.dynamicChildren,_,re,B,Y,Uc(b,ie),N):G||we(E,b,re,null,B,Y,Uc(b,ie),N,!1),J>0){if(J&16)K(re,C,L,B,ie);else if(J&2&&C.class!==L.class&&r(re,"class",null,L.class,ie),J&4&&r(re,"style",C.style,L.style,ie),J&8){let q=b.dynamicProps;for(let me=0;me<q.length;me++){let oe=q[me],ye=C[oe],Ee=L[oe];(Ee!==ye||oe==="value")&&r(re,oe,ye,Ee,ie,B)}}J&1&&E.children!==b.children&&u(re,b.children)}else!G&&_==null&&K(re,C,L,B,ie);(($=L.onVnodeUpdated)||g)&&fn(()=>{$&&Jn($,B,b,E),g&&os(b,E,B,"updated")},Y)},k=(E,b,B,Y,ie,N,G)=>{for(let re=0;re<b.length;re++){let J=E[re],_=b[re],g=J.el&&(J.type===He||!Hr(J,_)||J.shapeFlag&198)?h(J.el):B;v(J,_,g,null,Y,ie,N,G,!0)}},K=(E,b,B,Y,ie)=>{if(b!==B){if(b!==yt)for(let N in b)!Ds(N)&&!(N in B)&&r(E,N,b[N],null,ie,Y);for(let N in B){if(Ds(N))continue;let G=B[N],re=b[N];G!==re&&N!=="value"&&r(E,N,re,G,ie,Y)}"value"in B&&r(E,"value",b.value,B.value,ie)}},j=(E,b,B,Y,ie,N,G,re,J)=>{let _=b.el=E?E.el:a(""),g=b.anchor=E?E.anchor:a(""),{patchFlag:C,dynamicChildren:L,slotScopeIds:$}=b;$&&(re=re?re.concat($):$),E==null?(i(_,B,Y),i(g,B,Y),w(b.children||[],B,g,ie,N,G,re,J)):C>0&&C&64&&L&&E.dynamicChildren?(k(E.dynamicChildren,L,B,ie,N,G,re),(b.key!=null||ie&&b===ie.subTree)&&md(E,b,!0)):we(E,b,B,g,ie,N,G,re,J)},ce=(E,b,B,Y,ie,N,G,re,J)=>{b.slotScopeIds=re,E==null?b.shapeFlag&512?ie.ctx.activate(b,B,Y,G,J):ue(b,B,Y,ie,N,G,J):ae(E,b,J)},ue=(E,b,B,Y,ie,N,G)=>{let re=E.component=_g(E,Y,ie);if(Im(E)&&(re.ctx.renderer=Te),yg(re,!1,G),re.asyncDep){if(ie&&ie.registerDep(re,_e,G),!E.el){let J=re.subTree=nt(Li);d(null,J,b,B),E.placeholder=J.el}}else _e(re,E,b,B,ie,N,G)},ae=(E,b,B)=>{let Y=b.component=E.component;if(ag(E,b,B))if(Y.asyncDep&&!Y.asyncResolved){se(Y,b,B);return}else Y.next=b,Y.update();else b.el=E.el,Y.vnode=b},_e=(E,b,B,Y,ie,N,G)=>{let re=()=>{if(E.isMounted){let{next:C,bu:L,u:$,parent:q,vnode:me}=E;{let xe=gd(E);if(xe){C&&(C.el=me.el,se(E,C,G)),xe.asyncDep.then(()=>{E.isUnmounted||re()});return}}let oe=C,ye;as(E,!1),C?(C.el=me.el,se(E,C,G)):C=me,L&&Os(L),(ye=C.props&&C.props.onVnodeBeforeUpdate)&&Jn(ye,q,C,me),as(E,!0);let Ee=Fc(E),de=E.subTree;E.subTree=Ee,v(de,Ee,h(de.el),Z(de),E,ie,N),C.el=Ee.el,oe===null&&lg(E,Ee.el),$&&fn($,ie),(ye=C.props&&C.props.onVnodeUpdated)&&fn(()=>Jn(ye,q,C,me),ie)}else{let C,{el:L,props:$}=b,{bm:q,m:me,parent:oe,root:ye,type:Ee}=E,de=Wr(b);if(as(E,!1),q&&Os(q),!de&&(C=$&&$.onVnodeBeforeMount)&&Jn(C,oe,b),as(E,!0),L&&A){let xe=()=>{E.subTree=Fc(E),A(L,E.subTree,E,ie,null)};de&&Ee.__asyncHydrate?Ee.__asyncHydrate(L,E,xe):xe()}else{ye.ce&&ye.ce._def.shadowRoot!==!1&&ye.ce._injectChildStyle(Ee);let xe=E.subTree=Fc(E);v(null,xe,B,Y,E,ie,N),b.el=xe.el}if(me&&fn(me,ie),!de&&(C=$&&$.onVnodeMounted)){let xe=b;fn(()=>Jn(C,oe,xe),ie)}(b.shapeFlag&256||oe&&Wr(oe.vnode)&&oe.vnode.shapeFlag&256)&&E.a&&fn(E.a,ie),E.isMounted=!0,b=B=Y=null}};E.scope.on();let J=E.effect=new ks(re);E.scope.off();let _=E.update=J.run.bind(J),g=E.job=J.runIfDirty.bind(J);g.i=E,g.id=E.uid,J.scheduler=()=>zc(g),as(E,!0),_()},se=(E,b,B)=>{b.component=E;let Y=E.vnode.props;E.vnode=b,E.next=null,Wm(E,b.props,Y,B),Ym(E,b.children,B),di(),Hh(E),fi()},we=(E,b,B,Y,ie,N,G,re,J=!1)=>{let _=E&&E.children,g=E?E.shapeFlag:0,C=b.children,{patchFlag:L,shapeFlag:$}=b;if(L>0){if(L&128){Fe(_,C,B,Y,ie,N,G,re,J);return}else if(L&256){Re(_,C,B,Y,ie,N,G,re,J);return}}$&8?(g&16&&V(_,ie,N),C!==_&&u(B,C)):g&16?$&16?Fe(_,C,B,Y,ie,N,G,re,J):V(_,ie,N,!0):(g&8&&u(B,""),$&16&&w(C,B,Y,ie,N,G,re,J))},Re=(E,b,B,Y,ie,N,G,re,J)=>{E=E||ts,b=b||ts;let _=E.length,g=b.length,C=Math.min(_,g),L;for(L=0;L<C;L++){let $=b[L]=J?Oi(b[L]):ei(b[L]);v(E[L],$,B,null,ie,N,G,re,J)}_>g?V(E,ie,N,!0,!1,C):w(b,B,Y,ie,N,G,re,J,C)},Fe=(E,b,B,Y,ie,N,G,re,J)=>{let _=0,g=b.length,C=E.length-1,L=g-1;for(;_<=C&&_<=L;){let $=E[_],q=b[_]=J?Oi(b[_]):ei(b[_]);if(Hr($,q))v($,q,B,null,ie,N,G,re,J);else break;_++}for(;_<=C&&_<=L;){let $=E[C],q=b[L]=J?Oi(b[L]):ei(b[L]);if(Hr($,q))v($,q,B,null,ie,N,G,re,J);else break;C--,L--}if(_>C){if(_<=L){let $=L+1,q=$<g?b[$].el:Y;for(;_<=L;)v(null,b[_]=J?Oi(b[_]):ei(b[_]),B,q,ie,N,G,re,J),_++}}else if(_>L)for(;_<=C;)We(E[_],ie,N,!0),_++;else{let $=_,q=_,me=new Map;for(_=q;_<=L;_++){let be=b[_]=J?Oi(b[_]):ei(b[_]);be.key!=null&&me.set(be.key,_)}let oe,ye=0,Ee=L-q+1,de=!1,xe=0,Ue=new Array(Ee);for(_=0;_<Ee;_++)Ue[_]=0;for(_=$;_<=C;_++){let be=E[_];if(ye>=Ee){We(be,ie,N,!0);continue}let Ge;if(be.key!=null)Ge=me.get(be.key);else for(oe=q;oe<=L;oe++)if(Ue[oe-q]===0&&Hr(be,b[oe])){Ge=oe;break}Ge===void 0?We(be,ie,N,!0):(Ue[Ge-q]=_+1,Ge>=xe?xe=Ge:de=!0,v(be,b[Ge],B,null,ie,N,G,re,J),ye++)}let Ne=de?Jm(Ue):ts;for(oe=Ne.length-1,_=Ee-1;_>=0;_--){let be=q+_,Ge=b[be],F=b[be+1],ge=be+1<g?F.el||F.placeholder:Y;Ue[_]===0?v(null,Ge,B,ge,ie,N,G,re,J):de&&(oe<0||_!==Ne[oe]?Ye(Ge,B,ge,2):oe--)}}},Ye=(E,b,B,Y,ie=null)=>{let{el:N,type:G,transition:re,children:J,shapeFlag:_}=E;if(_&6){Ye(E.component.subTree,b,B,Y);return}if(_&128){E.suspense.move(b,B,Y);return}if(_&64){G.move(E,b,B,Te);return}if(G===He){i(N,b,B);for(let C=0;C<J.length;C++)Ye(J[C],b,B,Y);i(E.anchor,b,B);return}if(G===sa){M(E,b,B);return}if(Y!==2&&_&1&&re)if(Y===0)re.beforeEnter(N),i(N,b,B),fn(()=>re.enter(N),ie);else{let{leave:C,delayLeave:L,afterLeave:$}=re,q=()=>{E.ctx.isUnmounted?s(N):i(N,b,B)},me=()=>{N._isLeaving&&N[Nm](!0),C(N,()=>{q(),$&&$()})};L?L(N,q,me):me()}else i(N,b,B)},We=(E,b,B,Y=!1,ie=!1)=>{let{type:N,props:G,ref:re,children:J,dynamicChildren:_,shapeFlag:g,patchFlag:C,dirs:L,cacheIndex:$}=E;if(C===-2&&(ie=!1),re!=null&&(di(),Gr(re,null,B,E,!0),fi()),$!=null&&(b.renderCache[$]=void 0),g&256){b.ctx.deactivate(E);return}let q=g&1&&L,me=!Wr(E),oe;if(me&&(oe=G&&G.onVnodeBeforeUnmount)&&Jn(oe,b,E),g&6)he(E.component,B,Y);else{if(g&128){E.suspense.unmount(B,Y);return}q&&os(E,null,b,"beforeUnmount"),g&64?E.type.remove(E,b,B,Te,Y):_&&!_.hasOnce&&(N!==He||C>0&&C&64)?V(_,b,B,!1,!0):(N===He&&C&384||!ie&&g&16)&&V(J,b,B),Y&&et(E)}(me&&(oe=G&&G.onVnodeUnmounted)||q)&&fn(()=>{oe&&Jn(oe,b,E),q&&os(E,null,b,"unmounted")},B)},et=E=>{let{type:b,el:B,anchor:Y,transition:ie}=E;if(b===He){Xe(B,Y);return}if(b===sa){P(E);return}let N=()=>{s(B),ie&&!ie.persisted&&ie.afterLeave&&ie.afterLeave()};if(E.shapeFlag&1&&ie&&!ie.persisted){let{leave:G,delayLeave:re}=ie,J=()=>G(B,N);re?re(E.el,N,J):J()}else N()},Xe=(E,b)=>{let B;for(;E!==b;)B=f(E),s(E),E=B;s(b)},he=(E,b,B)=>{let{bum:Y,scope:ie,job:N,subTree:G,um:re,m:J,a:_}=E;Xh(J),Xh(_),Y&&Os(Y),ie.stop(),N&&(N.flags|=8,We(G,E,b,B)),re&&fn(re,b),fn(()=>{E.isUnmounted=!0},b)},V=(E,b,B,Y=!1,ie=!1,N=0)=>{for(let G=N;G<E.length;G++)We(E[G],b,B,Y,ie)},Z=E=>{if(E.shapeFlag&6)return Z(E.component.subTree);if(E.shapeFlag&128)return E.suspense.next();let b=f(E.anchor||E.el),B=b&&b[Cm];return B?f(B):b},pe=!1,le=(E,b,B)=>{E==null?b._vnode&&We(b._vnode,null,null,!0):v(b._vnode||null,E,b,null,null,null,B),b._vnode=E,pe||(pe=!0,Hh(),td(),pe=!1)},Te={p:v,um:We,m:Ye,r:et,mt:ue,mc:w,pc:we,pbc:k,n:Z,o:t},Ie,A;return e&&([Ie,A]=e(Te)),{render:le,hydrate:Ie,createApp:zm(le,Ie)}}function Uc({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function as({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function jm(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function md(t,e,n=!1){let i=t.children,s=e.children;if(Qe(i)&&Qe(s))for(let r=0;r<i.length;r++){let o=i[r],a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=Oi(s[r]),a.el=o.el),!n&&a.patchFlag!==-2&&md(o,a)),a.type===ma&&a.patchFlag!==-1&&(a.el=o.el),a.type===Li&&!a.el&&(a.el=o.el)}}function Jm(t){let e=t.slice(),n=[0],i,s,r,o,a,l=t.length;for(i=0;i<l;i++){let c=t[i];if(c!==0){if(s=n[n.length-1],t[s]<c){e[i]=s,n.push(i);continue}for(r=0,o=n.length-1;r<o;)a=r+o>>1,t[n[a]]<c?r=a+1:o=a;c<t[n[r]]&&(r>0&&(e[i]=n[r-1]),n[r]=i)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=e[o];return n}function gd(t){let e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:gd(e)}function Xh(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}var Qm=Symbol.for("v-scx"),eg=()=>{{let t=Hm(Qm);return t}};function Ln(t,e,n){return tg(t,e,n)}function tg(t,e,n=yt){let{immediate:i,deep:s,flush:r,once:o}=n,a=rn({},n),l=e&&i||!e&&r!=="post",c;if(Kr){if(r==="sync"){let p=eg();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){let p=()=>{};return p.stop=In,p.resume=In,p.pause=In,p}}let u=pi;a.call=(p,y,v)=>ti(p,u,y,v);let h=!1;r==="post"?a.scheduler=p=>{fn(p,u&&u.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(p,y)=>{y?p():zc(p)}),a.augmentJob=p=>{e&&(p.flags|=4),h&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};let f=zh(t,e,a);return Kr&&(c?c.push(f):l&&f()),f}var ng=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${$t(e)}Modifiers`]||t[`${Xn(e)}Modifiers`];function ig(t,e,...n){if(t.isUnmounted)return;let i=t.vnode.props||yt,s=n,r=e.startsWith("update:"),o=r&&ng(i,e.slice(7));o&&(o.trim&&(s=n.map(u=>Lt(u)?u.trim():u)),o.number&&(s=n.map(Ls)));let a,l=i[a=Nr(e)]||i[a=Nr($t(e))];!l&&r&&(l=i[a=Nr(Xn(e))]),l&&ti(l,t,6,s);let c=i[a+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,ti(c,t,6,s)}}function sg(t,e,n=!1){let i=e.emitsCache,s=i.get(t);if(s!==void 0)return s;let r=t.emits,o={};return!r&&!!1?(Ct(t)&&i.set(t,null),null):(Qe(r)?r.forEach(l=>o[l]=null):rn(o,r),Ct(t)&&i.set(t,o),o)}function pa(t,e){return!t||!Is(e)?!1:(e=e.slice(2).replace(/Once$/,""),ft(t,e[0].toLowerCase()+e.slice(1))||ft(t,Xn(e))||ft(t,e))}function Fc(t){let{type:e,vnode:n,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:f,setupState:p,ctx:y,inheritAttrs:v}=t,m=aa(t),d,I;try{if(n.shapeFlag&4){let P=s||i,R=P;d=ei(c.call(R,P,u,h,p,f,y)),I=a}else{let P=e;d=ei(P.length>1?P(h,{attrs:a,slots:o,emit:l}):P(h,null)),I=e.props?a:rg(a)}}catch(P){Xr.length=0,da(P,t,1),d=nt(Li)}let T=d,M;if(I&&v!==!1){let P=Object.keys(I),{shapeFlag:R}=T;P.length&&R&7&&(r&&P.some(Cr)&&(I=og(I,r)),T=Hs(T,I,!1,!0))}return n.dirs&&(T=Hs(T,null,!1,!0),T.dirs=T.dirs?T.dirs.concat(n.dirs):n.dirs),n.transition&&fa(T,n.transition),d=T,aa(m),d}var rg=t=>{let e;for(let n in t)(n==="class"||n==="style"||Is(n))&&((e||(e={}))[n]=t[n]);return e},og=(t,e)=>{let n={};for(let i in t)(!Cr(i)||!(i.slice(9)in e))&&(n[i]=t[i]);return n};function ag(t,e,n){let{props:i,children:s,component:r}=t,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return i?qh(i,o,c):!!o;if(l&8){let u=e.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(o[f]!==i[f]&&!pa(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?qh(i,o,c):!0:!!o;return!1}function qh(t,e,n){let i=Object.keys(e);if(i.length!==Object.keys(t).length)return!0;for(let s=0;s<i.length;s++){let r=i[s];if(e[r]!==t[r]&&!pa(n,r))return!0}return!1}function lg({vnode:t,parent:e},n){for(;e;){let i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.el=t.el),i===t)(t=e.vnode).el=n,e=e.parent;else break}}var _d=t=>t.__isSuspense;function cg(t,e){e&&e.pendingBranch?Qe(t)?e.effects.push(...t):e.effects.push(t):ed(t)}var He=Symbol.for("v-fgt"),ma=Symbol.for("v-txt"),Li=Symbol.for("v-cmt"),sa=Symbol.for("v-stc"),Xr=[],mn=null;function te(t=!1){Xr.push(mn=t?null:[])}function ug(){Xr.pop(),mn=Xr[Xr.length-1]||null}var Yr=1;function ca(t,e=!1){Yr+=t,t<0&&mn&&e&&(mn.hasOnce=!0)}function yd(t){return t.dynamicChildren=Yr>0?mn||ts:null,ug(),Yr>0&&mn&&mn.push(t),t}function ne(t,e,n,i,s,r){return yd(O(t,e,n,i,s,r,!0))}function hg(t,e,n,i,s){return yd(nt(t,e,n,i,s,!0))}function ua(t){return t?t.__v_isVNode===!0:!1}function Hr(t,e){return t.type===e.type&&t.key===e.key}var vd=({key:t})=>t??null,ra=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Lt(t)||zt(t)||_t(t)?{i:pn,r:t,k:e,f:!!n}:t:null);function O(t,e=null,n=null,i=0,s=null,r=t===He?0:1,o=!1,a=!1){let l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&vd(e),ref:e&&ra(e),scopeId:id,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:pn};return a?($c(l,n),r&128&&t.normalize(l)):n&&(l.shapeFlag|=Lt(n)?8:16),Yr>0&&!o&&mn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&mn.push(l),l}var nt=dg;function dg(t,e=null,n=null,i=0,s=null,r=!1){if((!t||t===Fm)&&(t=Li),ua(t)){let a=Hs(t,e,!0);return n&&$c(a,n),Yr>0&&!r&&mn&&(a.shapeFlag&6?mn[mn.indexOf(t)]=a:mn.push(a)),a.patchFlag=-2,a}if(Sg(t)&&(t=t.__vccOpts),e){e=fg(e);let{class:a,style:l}=e;a&&!Lt(a)&&(e.class=ot(a)),Ct(l)&&(zr(l)&&!Qe(l)&&(l=rn({},l)),e.style=ui(l))}let o=Lt(t)?1:_d(t)?128:Rm(t)?64:Ct(t)?4:_t(t)?2:0;return O(t,e,n,i,s,o,r,!0)}function fg(t){return t?zr(t)||cd(t)?rn({},t):t:null}function Hs(t,e,n=!1,i=!1){let{props:s,ref:r,patchFlag:o,children:a,transition:l}=t,c=e?pg(s||{},e):s,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&vd(c),ref:e&&e.ref?n&&r?Qe(r)?r.concat(ra(e)):[r,ra(e)]:ra(e):r,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==He?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Hs(t.ssContent),ssFallback:t.ssFallback&&Hs(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return l&&i&&fa(u,l.clone(u)),u}function Mt(t=" ",e=0){return nt(ma,null,t,e)}function ze(t="",e=!1){return e?(te(),hg(Li,null,t)):nt(Li,null,t)}function ei(t){return t==null||typeof t=="boolean"?nt(Li):Qe(t)?nt(He,null,t.slice()):ua(t)?Oi(t):nt(ma,null,String(t))}function Oi(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Hs(t)}function $c(t,e){let n=0,{shapeFlag:i}=t;if(e==null)e=null;else if(Qe(e))n=16;else if(typeof e=="object")if(i&65){let s=e.default;s&&(s._c&&(s._d=!1),$c(t,s()),s._c&&(s._d=!0));return}else{n=32;let s=e._;!s&&!cd(e)?e._ctx=pn:s===3&&pn&&(pn.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else _t(e)?(e={default:e,_ctx:pn},n=32):(e=String(e),i&64?(n=16,e=[Mt(e)]):n=8);t.children=e,t.shapeFlag|=n}function pg(...t){let e={};for(let n=0;n<t.length;n++){let i=t[n];for(let s in i)if(s==="class")e.class!==i.class&&(e.class=ot([e.class,i.class]));else if(s==="style")e.style=ui([e.style,i.style]);else if(Is(s)){let r=e[s],o=i[s];o&&r!==o&&!(Qe(r)&&r.includes(o))&&(e[s]=r?[].concat(r,o):o)}else s!==""&&(e[s]=i[s])}return e}function Jn(t,e,n,i=null){ti(t,e,7,[n,i])}var mg=od(),gg=0;function _g(t,e,n){let i=t.type,s=(e?e.appContext:t.appContext)||mg,r={uid:gg++,vnode:t,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Lr(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:$m(i,s),emitsOptions:sg(i,s),emit:null,emitted:null,propsDefaults:yt,inheritAttrs:i.inheritAttrs,ctx:yt,data:yt,props:yt,attrs:yt,slots:yt,refs:yt,setupState:yt,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=ig.bind(null,r),t.ce&&t.ce(r),r}var pi=null,xd=()=>pi||pn,ha,Vc;{let t=Pr(),e=(n,i)=>{let s;return(s=t[n])||(s=t[n]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};ha=e("__VUE_INSTANCE_SETTERS__",n=>pi=n),Vc=e("__VUE_SSR_SETTERS__",n=>Kr=n)}var Xc=t=>{let e=pi;return ha(t),t.scope.on(),()=>{t.scope.off(),ha(e)}},Yh=()=>{pi&&pi.scope.off(),ha(null)};function bd(t){return t.vnode.shapeFlag&4}var Kr=!1;function yg(t,e=!1,n=!1){e&&Vc(e);let{props:i,children:s}=t.vnode,r=bd(t);Gm(t,i,r,e),qm(t,s,n||e);let o=r?vg(t,e):void 0;return e&&Vc(!1),o}function vg(t,e){var n;let i=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Bm);let{setup:s}=i;if(s){di();let r=t.setupContext=s.length>1?bg(t):null,o=Xc(t),a=Zr(s,t,0,[t.props,r]),l=dc(a);if(fi(),o(),(l||t.sp)&&!Wr(t)&&Pm(t),l){if(a.then(Yh,Yh),e)return a.then(c=>{Kh(t,c,e)}).catch(c=>{da(c,t,0)});t.asyncDep=a}else Kh(t,a,e)}else Md(t,e)}function Kh(t,e,n){_t(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:Ct(e)&&(t.setupState=ia(e)),Md(t,n)}var Zh,jh;function Md(t,e,n){let i=t.type;if(!t.render){if(!e&&Zh&&!i.render){let s=i.template||!1;if(s){let{isCustomElement:r,compilerOptions:o}=t.appContext.config,{delimiters:a,compilerOptions:l}=i,c=rn(rn({isCustomElement:r,delimiters:a},o),l);i.render=Zh(s,c)}}t.render=i.render||In,jh&&jh(t)}}var xg={get(t,e){return Gt(t,"get",""),t[e]}};function bg(t){let e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,xg),slots:t.slots,emit:t.emit,expose:e}}function ga(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(ia(Ic(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in $r)return $r[n](t)},has(e,n){return n in e||n in $r}})):t.proxy}function Mg(t,e=!0){return _t(t)?t.displayName||t.name:t.name||e&&t.__name}function Sg(t){return _t(t)&&"__vccOpts"in t}var wt=(t,e)=>Bh(t,e,Kr);function _a(t,e,n){let i=(r,o,a)=>{ca(-1);try{return nt(r,o,a)}finally{ca(1)}},s=arguments.length;return s===2?Ct(e)&&!Qe(e)?ua(e)?i(t,null,[e]):i(t,e):i(t,null,e):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&ua(n)&&(n=[n]),i(t,e,n))}var Eg="3.5.21";/**
* @vue/runtime-dom v3.5.21
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var Kc,Sd=typeof window<"u"&&window.trustedTypes;if(Sd)try{Kc=Sd.createPolicy("vue",{createHTML:t=>t})}catch{}var Fd=Kc?t=>Kc.createHTML(t):t=>t,wg="http://www.w3.org/2000/svg",Tg="http://www.w3.org/1998/Math/MathML",gi=typeof document<"u"?document:null,Ed=gi&&gi.createElement("template"),Ag={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{let e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,i)=>{let s=e==="svg"?gi.createElementNS(wg,t):e==="mathml"?gi.createElementNS(Tg,t):n?gi.createElement(t,{is:n}):gi.createElement(t);return t==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:t=>gi.createTextNode(t),createComment:t=>gi.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>gi.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,i,s,r){let o=n?n.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),n),!(s===r||!(s=s.nextSibling)););else{Ed.innerHTML=Fd(i==="svg"?`<svg>${t}</svg>`:i==="mathml"?`<math>${t}</math>`:t);let a=Ed.content;if(i==="svg"||i==="mathml"){let l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}};var Cg=Symbol("_vtc");function Rg(t,e,n){let i=t[Cg];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}var va=Symbol("_vod"),kd=Symbol("_vsh"),Bd={name:"show",beforeMount(t,{value:e},{transition:n}){t[va]=t.style.display==="none"?"":t.style.display,n&&e?n.beforeEnter(t):jr(t,e)},mounted(t,{value:e},{transition:n}){n&&e&&n.enter(t)},updated(t,{value:e,oldValue:n},{transition:i}){!e!=!n&&(i?e?(i.beforeEnter(t),jr(t,!0),i.enter(t)):i.leave(t,()=>{jr(t,!1)}):jr(t,e))},beforeUnmount(t,{value:e}){jr(t,e)}};function jr(t,e){t.style.display=e?t[va]:"none",t[kd]=!e}var Ng=Symbol("");var Pg=/(?:^|;)\s*display\s*:/;function Ig(t,e,n){let i=t.style,s=Lt(n),r=!1;if(n&&!s){if(e)if(Lt(e))for(let o of e.split(";")){let a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&ya(i,a,"")}else for(let o in e)n[o]==null&&ya(i,o,"");for(let o in n)o==="display"&&(r=!0),ya(i,o,n[o])}else if(s){if(e!==n){let o=i[Ng];o&&(n+=";"+o),i.cssText=n,r=Pg.test(n)}}else e&&t.removeAttribute("style");va in t&&(t[va]=r?i.display:"",t[kd]&&(i.display="none"))}var wd=/\s*!important$/;function ya(t,e,n){if(Qe(n))n.forEach(i=>ya(t,e,i));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{let i=Dg(t,e);wd.test(n)?t.setProperty(Xn(i),n.replace(wd,""),"important"):t[i]=n}}var Td=["Webkit","Moz","ms"],qc={};function Dg(t,e){let n=qc[e];if(n)return n;let i=$t(e);if(i!=="filter"&&i in t)return qc[e]=i;i=is(i);for(let s=0;s<Td.length;s++){let r=Td[s]+i;if(r in t)return qc[e]=r}return e}var Ad="http://www.w3.org/1999/xlink";function Cd(t,e,n,i,s,r=Mh(e)){i&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Ad,e.slice(6,e.length)):t.setAttributeNS(Ad,e,n):n==null||r&&!Yo(n)?t.removeAttribute(e):t.setAttribute(e,r?"":dn(n)?String(n):n)}function Rd(t,e,n,i,s){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?Fd(n):n);return}let r=t.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){let a=r==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){let a=typeof t[e];a==="boolean"?n=Yo(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(s||e)}function Ui(t,e,n,i){t.addEventListener(e,n,i)}function Og(t,e,n,i){t.removeEventListener(e,n,i)}var Nd=Symbol("_vei");function Lg(t,e,n,i,s=null){let r=t[Nd]||(t[Nd]={}),o=r[e];if(i&&o)o.value=i;else{let[a,l]=Ug(e);if(i){let c=r[e]=Bg(i,s);Ui(t,a,c,l)}else o&&(Og(t,a,o,l),r[e]=void 0)}}var Pd=/(?:Once|Passive|Capture)$/;function Ug(t){let e;if(Pd.test(t)){e={};let i;for(;i=t.match(Pd);)t=t.slice(0,t.length-i[0].length),e[i[0].toLowerCase()]=!0}return[t[2]===":"?t.slice(3):Xn(t.slice(2)),e]}var Yc=0,Fg=Promise.resolve(),kg=()=>Yc||(Fg.then(()=>Yc=0),Yc=Date.now());function Bg(t,e){let n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;ti(Vg(i,n.value),e,5,[i])};return n.value=t,n.attached=kg(),n}function Vg(t,e){if(Qe(e)){let n=t.stopImmediatePropagation;return t.stopImmediatePropagation=()=>{n.call(t),t._stopped=!0},e.map(i=>s=>!s._stopped&&i&&i(s))}else return e}var Id=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,zg=(t,e,n,i,s,r)=>{let o=s==="svg";e==="class"?Rg(t,i,o):e==="style"?Ig(t,n,i):Is(e)?Cr(e)||Lg(t,e,n,i,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Hg(t,e,i,o))?(Rd(t,e,i),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Cd(t,e,i,o,r,e!=="value")):t._isVueCE&&(/[A-Z]/.test(e)||!Lt(i))?Rd(t,$t(e),i,r,e):(e==="true-value"?t._trueValue=i:e==="false-value"&&(t._falseValue=i),Cd(t,e,i,o))};function Hg(t,e,n,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in t&&Id(e)&&_t(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){let s=t.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Id(e)&&Lt(n)?!1:e in t}var Ww=Symbol("_moveCb"),$w=Symbol("_enterCb");var Gs=t=>{let e=t.props["onUpdate:modelValue"]||!1;return Qe(e)?n=>Os(e,n):e};function Gg(t){t.target.composing=!0}function Dd(t){let e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}var _i=Symbol("_assign"),Qr={created(t,{modifiers:{lazy:e,trim:n,number:i}},s){t[_i]=Gs(s);let r=i||s.props&&s.props.type==="number";Ui(t,e?"change":"input",o=>{if(o.target.composing)return;let a=t.value;n&&(a=a.trim()),r&&(a=Ls(a)),t[_i](a)}),n&&Ui(t,"change",()=>{t.value=t.value.trim()}),e||(Ui(t,"compositionstart",Gg),Ui(t,"compositionend",Dd),Ui(t,"change",Dd))},mounted(t,{value:e}){t.value=e??""},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:i,trim:s,number:r}},o){if(t[_i]=Gs(o),t.composing)return;let a=(r||t.type==="number")&&!/^0\d/.test(t.value)?Ls(t.value):t.value,l=e??"";a!==l&&(document.activeElement===t&&t.type!=="range"&&(i&&e===n||s&&t.value.trim()===l)||(t.value=l))}},Vd={deep:!0,created(t,e,n){t[_i]=Gs(n),Ui(t,"change",()=>{let i=t._modelValue,s=Jr(t),r=t.checked,o=t[_i];if(Qe(i)){let a=Ko(i,s),l=a!==-1;if(r&&!l)o(i.concat(s));else if(!r&&l){let c=[...i];c.splice(a,1),o(c)}}else if(Pi(i)){let a=new Set(i);r?a.add(s):a.delete(s),o(a)}else o(zd(t,r))})},mounted:Od,beforeUpdate(t,e,n){t[_i]=Gs(n),Od(t,e,n)}};function Od(t,{value:e,oldValue:n},i){t._modelValue=e;let s;if(Qe(e))s=Ko(e,i.props.value)>-1;else if(Pi(e))s=e.has(i.props.value);else{if(e===n)return;s=Us(e,zd(t,!0))}t.checked!==s&&(t.checked=s)}var eo={deep:!0,created(t,{value:e,modifiers:{number:n}},i){let s=Pi(e);Ui(t,"change",()=>{let r=Array.prototype.filter.call(t.options,o=>o.selected).map(o=>n?Ls(Jr(o)):Jr(o));t[_i](t.multiple?s?new Set(r):r:r[0]),t._assigning=!0,ni(()=>{t._assigning=!1})}),t[_i]=Gs(i)},mounted(t,{value:e}){Ld(t,e)},beforeUpdate(t,e,n){t[_i]=Gs(n)},updated(t,{value:e}){t._assigning||Ld(t,e)}};function Ld(t,e){let n=t.multiple,i=Qe(e);if(!(n&&!i&&!Pi(e))){for(let s=0,r=t.options.length;s<r;s++){let o=t.options[s],a=Jr(o);if(n)if(i){let l=typeof a;l==="string"||l==="number"?o.selected=e.some(c=>String(c)===String(a)):o.selected=Ko(e,a)>-1}else o.selected=e.has(a);else if(Us(Jr(o),e)){t.selectedIndex!==s&&(t.selectedIndex=s);return}}!n&&t.selectedIndex!==-1&&(t.selectedIndex=-1)}}function Jr(t){return"_value"in t?t._value:t.value}function zd(t,e){let n=e?"_trueValue":"_falseValue";return n in t?t[n]:e}var Wg=["ctrl","shift","alt","meta"],$g={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>Wg.some(n=>t[`${n}Key`]&&!e.includes(n))},to=(t,e)=>{let n=t._withMods||(t._withMods={}),i=e.join(".");return n[i]||(n[i]=((s,...r)=>{for(let o=0;o<e.length;o++){let a=$g[e[o]];if(a&&a(s,e))return}return t(s,...r)}))},Xg={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Hd=(t,e)=>{let n=t._withKeys||(t._withKeys={}),i=e.join(".");return n[i]||(n[i]=(s=>{if(!("key"in s))return;let r=Xn(s.key);if(e.some(o=>o===r||Xg[o]===r))return t(s)}))},qg=rn({patchProp:zg},Ag),Ud;function Yg(){return Ud||(Ud=pd(qg))}var Gd=((...t)=>{let e=Yg().createApp(...t),{mount:n}=e;return e.mount=i=>{let s=Zg(i);if(!s)return;let r=e._component;!_t(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");let o=n(s,!1,Kg(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e});function Kg(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function Zg(t){return Lt(t)?document.querySelector(t):t}/**
* vue v3.5.21
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/var Ws=t=>JSON.parse(JSON.stringify(t)),yi=t=>Math.round(t*1e5)/1e5,Ot=(t,e=!1,n=.165)=>[e,t.map(([i,s],r)=>{let[o,a]=t[r-1]||(e?t.at(-1):t[r]),[l,c]=t[r+1]||(e?t[0]:t[r]);return[i,s,i-n*(l-o),s-n*(c-a),i+n*(l-o),s+n*(c-a)].map(yi)})],Un=(t,e,n,i)=>Ot([[t+n,e],[t,e+i],[t-n,e],[t,e-i]],!0,.276142),Wd=(t,e,n)=>Ot([[0,e],[t*.77,e+(n-e)*.27],[t,e+(n-e)*.56],[0,n],[-t,e+(n-e)*.56],[-t*.77,e+(n-e)*.27]],!0,.115),$d={p88:{\u8FDE\u94B1:[Un(-.39,0,.59,.89),Un(.39,0,.59,.89),Ot([[-1,0],[0,1],[1,0],[0,-1]],!0,.005)],\u51B0\u88C2:[Ot([[-1,1],[-.28,.47],[-.45,-.22],[.13,-1]],!1,.012),Ot([[-.28,.47],[.35,.33],[1,.64]],!1,.012),Ot([[-1,-.7],[-.45,-.22],[.47,-.32],[1,-1]],!1,.012),Ot([[.35,.33],[.47,-.32],[1,-.12]],!1,.012)],\u83F1\u82B1:[Ot([[0,1],[.42,.46],[1,0],[.42,-.46],[0,-1],[-.42,-.46],[-1,0],[-.42,.46]],!0,.04),Un(0,0,.41,.41)]},p168:{\u846B\u82A6:[Ot([[.56,0],[.74,.18],[.92,.67],[.76,1.1],[.3,1.39],[.59,1.77],[.56,2.07],[.22,2.41],[.16,2.7],[.016,2.78]])],\u5B9D\u73E0:[Ot([[.54,0],[.52,.19],[1.02,.64],[1.07,1.18],[.81,1.65],[.31,2.13],[.012,2.82]])],\u4E09\u53E0:[Ot([[.74,0],[.88,.2],[.52,.42],[.76,.62],[.41,.81],[.61,1.04],[.28,1.24],[.53,1.69],[.23,2.26],[.015,2.71]],!1,.105)]},p435:{\u5982\u610F:[Ot([[0,0],[.5,.62],[1,.68],[1.36,.49],[1.21,.2],[.92,.16],[.83,.35],[1.01,.43],[1.02,.3]]),Ot([[0,-.15],[.52,-.54],[1.04,-.52],[1.68,.05],[2.48,.19],[2.95,-.12],[3.7,.08]]),Un(2.21,-.15,.29,.15)],\u5377\u8349:[Ot([[0,0],[.5,.45],[1,.38],[1.4,-.2],[2.1,-.56],[2.7,-.18],[2.5,.37],[2.06,.29],[2.04,-.02],[2.27,.04]]),Ot([[.37,.4],[.94,-.38],[.65,-.47],[.49,-.26],[.68,-.13]]),Ot([[2.68,-.1],[3.22,.49],[3.63,.43],[3.37,.11],[3.02,.25]])],\u56E2\u9526:[Un(0,0,.58,.58),Un(1.52,0,.65,.54),Un(1.52,0,.46,.34),Ot([[.42,0],[1.52,.84],[2.69,0],[1.52,-.84]],!0,.09),Un(3.02,0,.31,.31)]},p424:{\u53CC\u83B2:[Wd(.26,.09,.97),Wd(.13,.31,.8),Un(0,.53,.024,.024)],\u5982\u610F:[Ot([[0,.12],[.15,.55],[.27,.69],[.23,.84],[.1,.85],[0,.99],[-.1,.85],[-.23,.84],[-.27,.69],[-.15,.55]],!0),Un(0,.68,.105,.117)],\u661F\u8292:[Ot([[0,.06],[.13,.49],[0,1],[-.13,.49]],!0,.017),Un(0,.48,.04,.094)]}},no={p88:["\u680F\u82AF",5,{seat:!0,seatType:5,p97:!1},"\u6B63\u9762\u753B\u4E00\u683C\uFF0C\u81EA\u52A8\u6CBF\u5EA7\u680F\u5206\u683C\u3002",["p84","panelCount","rest","p96","p225"]],p168:["\u5B9D\u9876",10,{roof:!0,tip:!0,tipType:5},"\u4EE5\u91D1\u7EBF\u4E3A\u8F74\uFF0C\u81EA\u4E0B\u800C\u4E0A\u753B\u534A\u8FB9\u8F6E\u5ED3\u3002",["tipScale","p174","p175","p231"]],p435:["\u989D\u678B",4,{paintOn:!0,paint:5,p74:!1},"\u753B\u5377\u8349\u7684\u534A\u5E45\uFF0C\u5DE6\u53F3\u5BF9\u79F0\u65F6\u81EA\u52A8\u6210\u5BF9\u3002",["mirror","pair","paintLine","repeat","ratio","p452"]],p424:["\u4E95\u5FC3",15,{roof:!0,ceiling:!0,heart:3,p407:!1},"\u81EA\u7ED8\u4E00\u74E3\u7ED5\u4E95\u5FC3\u653E\u5C04\uFF0C\u4EFD\u6570\u4E3A 1 \u65F6\u4F7F\u7528\u6574\u5E45\u3002",["petals","stroke","spin","scale","p451"]],p333:["\u77F3\u680F\u82B1\u683C",13,{rail:!0,railType:4},"\u6B63\u89C6\u753B\u4E00\u683C\uFF0C\u659C\u680F\u8DDF\u968F\u8E0F\u6B65\u5761\u5EA6\u3002",["p332","bays","stairStyle"]],p378:["\u83B2\u680F\u5377\u8349",13,{rail:!0,railType:8,relief:5,p377:!0},"\u53F3\u4FA7\u534A\u5E45\u81EA\u52A8\u955C\u50CF\u5230\u83B2\u7EB9\u4E24\u4FA7\u3002",["p379","bays"]],p316:["\u671B\u67F1\u5934",13,{rail:!0,cap:4,p319:!1},"\u4ECE\u57FA\u5EA7\u5411\u4E0A\u753B\u4E00\u6761\u67F1\u5934\u6BCD\u7EBF\u3002",["cap","railHigh"]],p330:["\u77F3\u77ED\u67F1",13,{rail:!0,railType:1,p329:2},"\u8C03\u6574\u77ED\u67F1\u7684\u65CB\u8F6C\u8F6E\u5ED3\u3002",["p326","p328"]],p65:["\u67F1\u8EAB",2,{shaft:4},"\u7531\u4E0B\u5411\u4E0A\u753B\u67F1\u8EAB\u7684\u6536\u5206\u4E0E\u66F2\u7EBF\u3002",["height","post"]],p67:["\u67F1\u7840",2,{foot:3,p52:!0},"\u6CBF\u4E2D\u8F74\u753B\u534A\u8FB9\u67F1\u7840\u3002",["post","p69","p70"]],p145:["\u89D2\u6881",9,{roof:!0,hip:3},"\u5DE6\u7AEF\u6512\u5C16\uFF0C\u53F3\u7AEF\u6A90\u89D2\uFF0C\u7AEF\u70B9\u81EA\u52A8\u8D34\u5408\u3002",["rise","kick","p134"]],p195:["\u7B52\u74E6",7,{roof:!0,tile:!0,tileType:3},"\u4ECE\u5DE6\u5230\u53F3\u52FE\u52D2\u7B52\u74E6\u7684\u65AD\u9762\u3002",["p196","tileRows","tileCols"]],p266:["\u7A7F\u6881",12,{roof:!0,ceiling:!0,style:4},"\u4ECE\u5DE6\u4FA7\u627F\u5EA7\u5411\u53F3\u4FA7\u6A90\u53E3\u63CF\u6881\u5E95\u3002",["p267","p268"]],p278:["\u96F7\u516C\u67F1",12,{roof:!0,ceiling:!0,p275:3},"\u6BCD\u7EBF\u968F\u96F7\u516C\u67F1\u9AD8\u548C\u534A\u5F84\u9002\u914D\u3002",["p276"]],p284:["\u67F1\u5E95\u5782\u9970",12,{roof:!0,ceiling:!0,capType:3,p407:!0},"\u4E0A\u7AEF\u63A5\u96F7\u516C\u67F1\uFF0C\u9002\u5408\u753B\u5782\u73E0\u548C\u6536\u9888\u3002",["p281","p282"]],p365:["\u706F\u8EAB",14,{light:!0,lightType:3},"\u4ECE\u706F\u5E95\u5411\u4E0A\u753B\u51FA\u4E00\u534A\u706F\u8EAB\u3002",["lightType","p371"]]},Xd=Object.keys(no),qd=new Set(["p168","p316","p330","p65","p67","p278","p284","p365"]),jg=t=>qd.has(t)||["p145","p266","p195"].includes(t);function Yd(t,e,n,i,s,r){let o=jn(),a=En({line:0,index:0,pen:"",snap:!1,tangent:!1}),l=wt(()=>no[e.draw]),c=wt(()=>n.fields.find(V=>V.id===e.draw)),u=wt(()=>Object.keys($d[e.draw]||{})),h=wt(()=>t[e.draw]||c.value?.drawing||[]),f=wt(()=>!jg(e.draw)),p=wt(()=>qd.has(e.draw)),y=wt(()=>h.value[a.line]||h.value[0]),v=wt(()=>y.value?.[1][a.index]||y.value?.[1][0]),m=wt(()=>Object.entries(l.value[2]).every(([V,Z])=>t[V]===Z)&&!(e.draw==="p424"&&t.style<7)),d=En({k:60,x:184,y:118});function I(){let V=h.value.flatMap(E=>E[1]);if(!V.length)return;let Z=V.flatMap(E=>[E[0],E[2],E[4]]),pe=V.flatMap(E=>[E[1],E[3],E[5]]),le=Math.min(...Z),Te=Math.max(...Z),Ie=Math.min(...pe),A=Math.max(...pe);p.value&&(le=-Te,Ie=Math.min(0,Ie)),e.draw==="p424"&&(Ie=Math.min(0,Ie),le=Math.min(-.45,le),Te=Math.max(.45,Te)),(e.draw==="p435"||e.draw==="p378")&&(le=Math.min(le,0)),d.k=Math.min(312/Math.max(Te-le,.2),180/Math.max(A-Ie,.2)),d.x=180-(le+Te)*d.k/2,d.y=116+(A+Ie)*d.k/2}let T=(V,Z=0)=>[d.x+d.k*V[Z],d.y-d.k*V[Z+1]];function M(V){let Z=v.value,pe=T(Z),le=T(Z,V),Te=le[0]-pe[0],Ie=le[1]-pe[1],A=Math.hypot(Te,Ie);return A<.01?[pe[0]+(V===2?-16:16),pe[1]]:A>=15?le:[pe[0]+15*Te/A,pe[1]+15*Ie/A]}let P=([V,Z])=>{let pe=V?[...Z,Z[0]]:Z;return"M"+T(pe[0]).join(" ")+pe.slice(1).map((le,Te)=>"C"+[...T(pe[Te],4),...T(le,2),...T(le)].join(" ")).join(" ")+(V?"Z":"")};function R(){a.line=0,a.index=y.value?.[1]?.length>3?1:0,I()}Ln(()=>e.draw,R),Ln(h,()=>{h.value[a.line]||(a.line=0),y.value?.[1][a.index]||(a.index=0)});let U=null,W=jn([]);function w(V){if(V==="more"&&h.value.length>=20){r("\u6BCF\u4E2A\u753B\u6837\u6700\u591A 20 \u7B14");return}W.value=[],a.pen=V,U=null,K=null}let S=wt(()=>W.value.length>=2),k=wt(()=>W.value.length?P([!1,W.value]):""),K;function j(V){if(V.button!==0)return;if(!a.pen){(V.target===o.value||V.target.classList.contains("blankBoard"))&&(K={id:V.pointerId,x:V.clientX,y:V.clientY,l:d.x,t:d.y},o.value.setPointerCapture(V.pointerId));return}if(V.preventDefault(),W.value.length>=220)return;let[Z,pe]=_e(V);if(a.snap){let le=10/d.k;Z=Math.round(Z/le)*le,pe=Math.round(pe/le)*le}p.value&&(Z=Math.max(.001,Z)),Z=yi(Z),pe=yi(pe),W.value.push([Z,pe,Z,pe,Z,pe]),o.value.setPointerCapture(V.pointerId),K={id:V.pointerId,pen:!0,x:Z,z:pe}}function ce(V){if(!(!K||K.id!==V.pointerId))if(K.pen){let{x:Z,z:pe}=K,[le,Te]=_e(V);if(!W.value.length)return;let Ie=A=>p.value?Math.max(.001,A):A;W.value[W.value.length-1]=[Z,pe,Ie(2*Z-le),2*pe-Te,Ie(le),Te].map(yi)}else{let Z=360/o.value.getBoundingClientRect().width;d.x=K.l+Z*(V.clientX-K.x),d.y=K.t+Z*(V.clientY-K.y)}}function ue(V=!1){if(!S.value)return r("\u5728\u753B\u677F\u70B9\u51FA\u4E24\u4E2A\u4EE5\u4E0A\u7ED3\u70B9\uFF0C\u518D\u6536\u7B14");let Z=a.pen==="more"?Ws(h.value):[];if(Z.push([V,Ws(W.value)]),Z.reduce((pe,le)=>pe+le[1].length,0)>220)return r("\u5408\u8BA1\u6700\u591A 220 \u4E2A\u7ED3\u70B9\uFF0C\u8BF7\u5220\u51CF\u7B14\u753B\u3002");s(),we(Z),a.line=Z.length-1,a.index=0,w(""),i(e.draw,!1),I()}Ln(()=>[e.draw,e.mode],()=>{a.pen&&w("")});function ae(V,Z,pe,le){a.pen||V.button===0&&(a.line=Z,a.index=pe,s(),U={id:V.pointerId,i:Z,j:pe,handle:le,at:_e(V),orig:v.value.slice()},o.value.setPointerCapture(V.pointerId))}function _e(V){let Z=new DOMPoint(V.clientX,V.clientY).matrixTransform(o.value.getScreenCTM().inverse());return[(Z.x-d.x)/d.k,(d.y-Z.y)/d.k]}function se(V,Z,pe,le){let Te=a.snap?10/d.k:0;Te&&(pe=Math.round(pe/Te)*Te,le=Math.round(le/Te)*Te),p.value&&(pe=Math.max(.001,pe));let Ie=V.slice(),A=pe-V[Z],E=le-V[Z+1];if(Z)a.tangent&&(Ie[6-Z]=2*V[0]-pe,Ie[7-Z]=2*V[1]-le);else for(let b of[2,4])Ie[b]+=A,Ie[b+1]+=E;return Ie[Z]=pe,Ie[Z+1]=le,Ie.map((b,B)=>yi(Math.max(p.value&&!(B%2)?.001:-500,Math.min(500,b))))}function we(V){t[e.draw]=V}function Re(V){if(K){ce(V);return}if(!U||V.pointerId!==U.id)return;let{at:Z,i:pe,j:le,handle:Te,orig:Ie}=U,A=_e(V),E=Ws(h.value);E[pe]?.[1][le]&&(E[pe][1][le]=se(Ie,Te,Ie[Te]+A[0]-Z[0],Ie[Te+1]+A[1]-Z[1]),we(E))}function Fe(){U=null,K=null}function Ye(V,Z){let pe=Z.target.valueAsNumber;if(Number.isFinite(pe)&&v.value){s();let le=Ws(h.value),Te=v.value;le[a.line][1][a.index]=se(Te,0,V?Te[0]:pe,V?pe:Te[1]),we(le)}Z.target.value=v.value[V]}function We(V){s(),we(V?Ws($d[e.draw][V]):null),i(e.draw,!1),R()}let et=(V,Z)=>V.map((pe,le)=>yi((pe+Z[le])/2));function Xe(V){let Z=Ws(h.value),[pe,le]=Z[a.line],Te=a.index;if(s(),V==="insert"){!pe&&Te===le.length-1&&Te--;let Ie=le[Te],A=le[(Te+1)%le.length],E=et(Ie.slice(0,2),Ie.slice(4)),b=et(A.slice(2,4),A.slice(0,2)),B=et(Ie.slice(4),A.slice(2,4)),Y=et(E,B),ie=et(B,b);Ie.splice(4,2,...E),A.splice(2,2,...b),le.splice(Te+1,0,[...et(Y,ie),...Y,...ie]),a.index=Te+1}else if(V==="remove")if(le.length>2)le.splice(Te,1),a.index=Math.max(0,Te-1);else if(Z.length>1)Z.splice(a.line,1),a.line=0,a.index=0;else return r("\u6700\u540E\u4E00\u7B14\u81F3\u5C11\u4FDD\u7559\u4E24\u4E2A\u7ED3\u70B9");else if(V==="loop")Z[a.line][0]=!pe;else if(V==="drop"){if(Z.length===1)return;Z.splice(a.line,1),a.line=a.index=0}else if(V==="plus"){if(Z.length>=20)return r("\u6BCF\u4E2A\u753B\u6837\u6700\u591A 20 \u7B14");let Ie=(180-d.x)/d.k,A=(d.y-116)/d.k,E=42/d.k;Z.push(Ot([[Ie-E,A],[Ie,A+.55*E],[Ie+E,A]])),a.line=Z.length-1,a.index=1}else if(V==="smooth"){let Ie=Ot(le,pe)[1];le[Te]=Ie[Te]}else if(V==="corner"){let Ie=le[Te],A=le[Te-1]||le.at(-1),E=le[Te+1]||le[0];le[Te]=[Ie[0],Ie[1],...A.slice(0,2).map((b,B)=>yi(Ie[B]*.85+b*.15)),...E.slice(0,2).map((b,B)=>yi(Ie[B]*.85+b*.15))]}else if(V==="flip"){let Ie=Z.flatMap(E=>E[1].map(b=>b[0])),A=Math.max(...Ie)+Math.min(...Ie);for(let[,E]of Z)for(let b of E)for(let B of[0,2,4])b[B]=yi(A-b[B])}we(Z)}function he(V){d.x=180+(d.x-180)*V,d.y=116+(d.y-116)*V,d.k*=V}return{ink:W,place:j,beginPen:w,finishPen:ue,usablePen:S,painted:k,grip:M,svg:o,sel:a,cv:d,sheet:l,choices:u,slot:c,data:h,line:y,point:v,linked:m,many:f,lathe:p,xy:T,path:P,size:I,start:ae,move:Re,end:Fe,number:Ye,preset:We,action:Xe,resetSelection:R,zoom:he}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vf=0,Cu=1,xf=2;var Ru=1,ll=2,ai=3,wi=0,tn=1,Rn=2,Ai=0,ps=1,Nu=2,Pu=3,Iu=4,bf=5,$i=100,Mf=101,Sf=102,Ef=103,wf=104,Tf=200,Af=201,Cf=202,Rf=203,Ba=204,Va=205,Nf=206,Pf=207,If=208,Df=209,Of=210,Lf=211,Uf=212,Ff=213,kf=214,cl=0,ul=1,hl=2,ms=3,dl=4,fl=5,pl=6,ml=7,gl=0,Bf=1,Vf=2,Ci=0,zf=1,Hf=2,Gf=3,Wf=4,$f=5,Xf=6,qf=7;var Du=300,bs=301,Ms=302,_l=303,yl=304,Io=306,za=1e3,Wi=1001,Ha=1002,An=1003,Yf=1004;var Do=1005;var zn=1006,vl=1007;var Ji=1008;var $n=1009,Ou=1010,Lu=1011,mr=1012,xl=1013,Qi=1014,li=1015,gr=1016,bl=1017,Ml=1018,_r=1020,Uu=35902,Fu=35899,ku=1021,Bu=1022,Nn=1023,rr=1026,yr=1027,Vu=1028,Sl=1029,zu=1030,El=1031;var wl=1033,Oo=33776,Lo=33777,Uo=33778,Fo=33779,Tl=35840,Al=35841,Cl=35842,Rl=35843,Nl=36196,Pl=37492,Il=37496,Dl=37808,Ol=37809,Ll=37810,Ul=37811,Fl=37812,kl=37813,Bl=37814,Vl=37815,zl=37816,Hl=37817,Gl=37818,Wl=37819,$l=37820,Xl=37821,ql=36492,Yl=36494,Kl=36495,Zl=36283,jl=36284,Jl=36285,Ql=36286;var uo=2300,Ga=2301,ka=2302,vu=2400,xu=2401,bu=2402;var Kf=3200,Zf=3201;var Hu=0,jf=1,Ri="",yn="srgb",gs="srgb-linear",ho="linear",xt="srgb";var ds=7680;var Mu=519,Jf=512,Qf=513,ep=514,Gu=515,tp=516,np=517,ip=518,sp=519,Su=35044;var Wu="300 es",Vn=2e3,fo=2001;var si=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kd=1234567,lo=Math.PI/180,or=180/Math.PI;function vr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[t&255]+Xt[t>>8&255]+Xt[t>>16&255]+Xt[t>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[n&63|128]+Xt[n>>8&255]+"-"+Xt[n>>16&255]+Xt[n>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function at(t,e,n){return Math.max(e,Math.min(n,t))}function $u(t,e){return(t%e+e)%e}function Jg(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Qg(t,e,n){return t!==e?(n-t)/(e-t):0}function co(t,e,n){return(1-n)*t+n*e}function e_(t,e,n,i){return co(t,e,1-Math.exp(-n*i))}function t_(t,e=1){return e-Math.abs($u(t,e*2)-e)}function n_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function i_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function s_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function r_(t,e){return t+Math.random()*(e-t)}function o_(t){return t*(.5-Math.random())}function a_(t){t!==void 0&&(Kd=t);let e=Kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function l_(t){return t*lo}function c_(t){return t*or}function u_(t){return(t&t-1)===0&&t!==0}function h_(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function d_(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function f_(t,e,n,i,s){let r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),p=r((i-e)/2),y=o((i-e)/2);switch(s){case"XYX":t.set(a*u,l*h,l*f,a*c);break;case"YZY":t.set(l*f,a*u,l*h,a*c);break;case"ZXZ":t.set(l*h,l*f,a*u,a*c);break;case"XZX":t.set(a*u,l*y,l*p,a*c);break;case"YXY":t.set(l*p,a*u,l*y,a*c);break;case"ZYZ":t.set(l*y,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ir(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function en(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Xu={DEG2RAD:lo,RAD2DEG:or,generateUUID:vr,clamp:at,euclideanModulo:$u,mapLinear:Jg,inverseLerp:Qg,lerp:co,damp:e_,pingpong:t_,smoothstep:n_,smootherstep:i_,randInt:s_,randFloat:r_,randFloatSpread:o_,seededRandom:a_,degToRad:l_,radToDeg:c_,isPowerOfTwo:u_,ceilPowerOfTwo:h_,floorPowerOfTwo:d_,setQuaternionFromProperEuler:f_,normalize:en,denormalize:ir},Je=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],p=r[o+1],y=r[o+2],v=r[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h;return}if(a===1){e[n+0]=f,e[n+1]=p,e[n+2]=y,e[n+3]=v;return}if(h!==v||l!==f||c!==p||u!==y){let m=1-a,d=l*f+c*p+u*y+h*v,I=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let P=Math.sqrt(T),R=Math.atan2(P,d*I);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}let M=a*I;if(l=l*m+f*M,c=c*m+p*M,u=u*m+y*M,h=h*m+v*M,m===1-a){let P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],p=r[o+2],y=r[o+3];return e[n]=a*y+u*h+l*p-c*f,e[n+1]=l*y+u*f+c*h-a*p,e[n+2]=c*y+u*p+a*f-l*h,e[n+3]=u*y-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),p=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*y,this._y=c*p*h-f*u*y,this._z=c*u*y+f*p*h,this._w=c*u*h-f*p*y;break;case"YXZ":this._x=f*u*h+c*p*y,this._y=c*p*h-f*u*y,this._z=c*u*y-f*p*h,this._w=c*u*h+f*p*y;break;case"ZXY":this._x=f*u*h-c*p*y,this._y=c*p*h+f*u*y,this._z=c*u*y+f*p*h,this._w=c*u*h-f*p*y;break;case"ZYX":this._x=f*u*h-c*p*y,this._y=c*p*h+f*u*y,this._z=c*u*y-f*p*h,this._w=c*u*h+f*p*y;break;case"YZX":this._x=f*u*h+c*p*y,this._y=c*p*h+f*u*y,this._z=c*u*y-f*p*h,this._w=c*u*h-f*p*y;break;case"XZY":this._x=f*u*h-c*p*y,this._y=c*p*h-f*u*y,this._z=c*u*y+f*p*h,this._w=c*u*h+f*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],h=n[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-n)*u)/c,f=Math.sin(n*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Zd.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Zd.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*n-r*s),h=2*(r*i-o*n);return this.x=n+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this.z=at(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this.z=at(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new z,Zd=new Cn,tt=class t{constructor(e,n,i,s,r,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c)}set(e,n,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],y=i[8],v=s[0],m=s[3],d=s[6],I=s[1],T=s[4],M=s[7],P=s[2],R=s[5],U=s[8];return r[0]=o*v+a*I+l*P,r[3]=o*m+a*T+l*R,r[6]=o*d+a*M+l*U,r[1]=c*v+u*I+h*P,r[4]=c*m+u*T+h*R,r[7]=c*d+u*M+h*U,r[2]=f*v+p*I+y*P,r[5]=f*m+p*T+y*R,r[8]=f*d+p*M+y*U,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,y=n*h+i*f+s*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(u*n-s*l)*v,e[5]=(s*r-a*n)*v,e[6]=p*v,e[7]=(i*l-c*n)*v,e[8]=(o*n-i*r)*v,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(jc.makeScale(e,n)),this}rotate(e){return this.premultiply(jc.makeRotation(-e)),this}translate(e,n){return this.premultiply(jc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jc=new tt;function qu(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function po(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function rp(){let t=po("canvas");return t.style.display="block",t}var jd={};function ar(t){t in jd||(jd[t]=!0,console.warn(t))}function op(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Jd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p_(){let t={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[gs]:{primaries:e,whitePoint:i,transfer:ho,toXYZ:Jd,fromXYZ:Qd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Jd,fromXYZ:Qd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),t}var pt=p_();function Ei(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function sr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var $s,Wa=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=po("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=po("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ei(n[i]/255)*255):n[i]=Ei(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m_=0,lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jc(s[o].image)):r.push(Jc(s[o]))}else r=Jc(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Jc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Wa.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g_=0,Qc=new z,ln=class t extends si{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Wi,s=Wi,r=zn,o=Ji,a=Nn,l=$n,c=t.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=vr(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qc).x}get height(){return this.source.getSize(Qc).y}get depth(){return this.source.getSize(Qc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case za:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case za:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Du;ln.DEFAULT_ANISOTROPY=1;var vt=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],y=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(y+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let T=(c+1)/2,M=(p+1)/2,P=(d+1)/2,R=(u+f)/4,U=(h+v)/4,W=(y+m)/4;return T>M&&T>P?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=R/i,r=U/i):M>P?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=R/s,r=W/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=U/r,s=W/r),this.set(i,s,r,n),this}let I=Math.sqrt((m-y)*(m-y)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(I)<.001&&(I=1),this.x=(m-y)/I,this.y=(h-v)/I,this.z=(f-u)/I,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=at(this.x,e.x,n.x),this.y=at(this.y,e.y,n.y),this.z=at(this.z,e.z,n.z),this.w=at(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=at(this.x,e,n),this.y=at(this.y,e,n),this.z=at(this.z,e,n),this.w=at(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends si{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new vt(0,0,e,n),this.scissorTest=!1,this.viewport=new vt(0,0,e,n);let s={width:e,height:n,depth:i.depth},r=new ln(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new lr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends $a{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},mo=class extends ln{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends ln{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Fn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Fn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Fn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),ba.subVectors(this.max,io),Xs.subVectors(e.a,io),qs.subVectors(e.b,io),Ys.subVectors(e.c,io),Fi.subVectors(qs,Xs),ki.subVectors(Ys,qs),ls.subVectors(Xs,Ys);let n=[0,-Fi.z,Fi.y,0,-ki.z,ki.y,0,-ls.z,ls.y,Fi.z,0,-Fi.x,ki.z,0,-ki.x,ls.z,0,-ls.x,-Fi.y,Fi.x,0,-ki.y,ki.x,0,-ls.y,ls.x,0];return!eu(n,Xs,qs,Ys,ba)||(n=[1,0,0,0,1,0,0,0,1],!eu(n,Xs,qs,Ys,ba))?!1:(Ma.crossVectors(Fi,ki),n=[Ma.x,Ma.y,Ma.z],eu(n,Xs,qs,Ys,ba))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new z,new z,new z,new z,new z,new z,new z,new z],Fn=new z,xa=new Hn,Xs=new z,qs=new z,Ys=new z,Fi=new z,ki=new z,ls=new z,io=new z,ba=new z,Ma=new z,cs=new z;function eu(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){cs.fromArray(t,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=n.dot(cs),u=i.dot(cs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var __=new Hn,so=new z,tu=new z,Xi=class{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):__.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let n=so.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(tu)),this.expandByPoint(so.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xi=new z,nu=new z,Sa=new z,Bi=new z,iu=new z,Ea=new z,su=new z,_s=class{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=xi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,n),xi.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){nu.copy(e).add(n).multiplyScalar(.5),Sa.copy(n).sub(e).normalize(),Bi.copy(this.origin).sub(nu);let r=e.distanceTo(n)*.5,o=-this.direction.dot(Sa),a=Bi.dot(this.direction),l=-Bi.dot(Sa),c=Bi.lengthSq(),u=Math.abs(1-o*o),h,f,p,y;if(u>0)if(h=o*l-a,f=o*a-l,y=r*u,h>=0)if(f>=-y)if(f<=y){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-y?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=y?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(nu).addScaledVector(Sa,f),p}intersectSphere(e,n){xi.subVectors(e.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,n,i,s,r){iu.subVectors(n,e),Ea.subVectors(i,e),su.crossVectors(iu,Ea);let o=this.direction.dot(su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,e);let l=a*this.direction.dot(Ea.crossVectors(Bi,Ea));if(l<0)return null;let c=a*this.direction.dot(iu.cross(Bi));if(c<0||l+c>o)return null;let u=-a*Bi.dot(su);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class t{constructor(e,n,i,s,r,o,a,l,c,u,h,f,p,y,v,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c,u,h,f,p,y,v,m)}set(e,n,i,s,r,o,a,l,c,u,h,f,p,y,v,m){let d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=y,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,y=a*u,v=a*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=p+y*c,n[5]=f-v*c,n[9]=-a*l,n[2]=v-f*c,n[6]=y+p*c,n[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,y=c*u,v=c*h;n[0]=f+v*a,n[4]=y*a-p,n[8]=o*c,n[1]=o*h,n[5]=o*u,n[9]=-a,n[2]=p*a-y,n[6]=v+f*a,n[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,y=c*u,v=c*h;n[0]=f-v*a,n[4]=-o*h,n[8]=y+p*a,n[1]=p+y*a,n[5]=o*u,n[9]=v-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,y=a*u,v=a*h;n[0]=l*u,n[4]=y*c-p,n[8]=f*c+v,n[1]=l*h,n[5]=v*c+f,n[9]=p*c-y,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,y=a*l,v=a*c;n[0]=l*u,n[4]=v-f*h,n[8]=y*h+p,n[1]=h,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*h+y,n[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,p=o*c,y=a*l,v=a*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=f*h+v,n[5]=o*u,n[9]=p*h-y,n[2]=y*h-p,n[6]=a*u,n[10]=v*h+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y_,e,v_)}lookAt(e,n,i){let s=this.elements;return gn.subVectors(e,n),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Vi.crossVectors(i,gn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Vi.crossVectors(i,gn)),Vi.normalize(),wa.crossVectors(gn,Vi),s[0]=Vi.x,s[4]=wa.x,s[8]=gn.x,s[1]=Vi.y,s[5]=wa.y,s[9]=gn.y,s[2]=Vi.z,s[6]=wa.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],y=i[2],v=i[6],m=i[10],d=i[14],I=i[3],T=i[7],M=i[11],P=i[15],R=s[0],U=s[4],W=s[8],w=s[12],S=s[1],k=s[5],K=s[9],j=s[13],ce=s[2],ue=s[6],ae=s[10],_e=s[14],se=s[3],we=s[7],Re=s[11],Fe=s[15];return r[0]=o*R+a*S+l*ce+c*se,r[4]=o*U+a*k+l*ue+c*we,r[8]=o*W+a*K+l*ae+c*Re,r[12]=o*w+a*j+l*_e+c*Fe,r[1]=u*R+h*S+f*ce+p*se,r[5]=u*U+h*k+f*ue+p*we,r[9]=u*W+h*K+f*ae+p*Re,r[13]=u*w+h*j+f*_e+p*Fe,r[2]=y*R+v*S+m*ce+d*se,r[6]=y*U+v*k+m*ue+d*we,r[10]=y*W+v*K+m*ae+d*Re,r[14]=y*w+v*j+m*_e+d*Fe,r[3]=I*R+T*S+M*ce+P*se,r[7]=I*U+T*k+M*ue+P*we,r[11]=I*W+T*K+M*ae+P*Re,r[15]=I*w+T*j+M*_e+P*Fe,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],y=e[3],v=e[7],m=e[11],d=e[15];return y*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*p-i*l*p)+v*(+n*l*p-n*c*f+r*o*f-s*o*p+s*c*u-r*l*u)+m*(+n*c*h-n*a*p-r*o*h+i*o*p+r*a*u-i*c*u)+d*(-s*a*u-n*l*h+n*a*f+s*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],y=e[12],v=e[13],m=e[14],d=e[15],I=h*m*c-v*f*c+v*l*p-a*m*p-h*l*d+a*f*d,T=y*f*c-u*m*c-y*l*p+o*m*p+u*l*d-o*f*d,M=u*v*c-y*h*c+y*a*p-o*v*p-u*a*d+o*h*d,P=y*h*l-u*v*l-y*a*f+o*v*f+u*a*m-o*h*m,R=n*I+i*T+s*M+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return e[0]=I*U,e[1]=(v*f*r-h*m*r-v*s*p+i*m*p+h*s*d-i*f*d)*U,e[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*d+i*l*d)*U,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*p-i*l*p)*U,e[4]=T*U,e[5]=(u*m*r-y*f*r+y*s*p-n*m*p-u*s*d+n*f*d)*U,e[6]=(y*l*r-o*m*r-y*s*c+n*m*c+o*s*d-n*l*d)*U,e[7]=(o*f*r-u*l*r+u*s*c-n*f*c-o*s*p+n*l*p)*U,e[8]=M*U,e[9]=(y*h*r-u*v*r-y*i*p+n*v*p+u*i*d-n*h*d)*U,e[10]=(o*v*r-y*a*r+y*i*c-n*v*c-o*i*d+n*a*d)*U,e[11]=(u*a*r-o*h*r-u*i*c+n*h*c+o*i*p-n*a*p)*U,e[12]=P*U,e[13]=(u*v*s-y*h*s+y*i*f-n*v*f-u*i*m+n*h*m)*U,e[14]=(y*a*s-o*v*s-y*i*l+n*v*l+o*i*m-n*a*m)*U,e[15]=(o*h*s-u*a*s+u*i*l-n*h*l-o*i*f+n*a*f)*U,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,y=r*h,v=o*u,m=o*h,d=a*h,I=l*c,T=l*u,M=l*h,P=i.x,R=i.y,U=i.z;return s[0]=(1-(v+d))*P,s[1]=(p+M)*P,s[2]=(y-T)*P,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(f+d))*R,s[6]=(m+I)*R,s[7]=0,s[8]=(y+T)*U,s[9]=(m-I)*U,s[10]=(1-(f+v))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],kn.copy(this);let c=1/r,u=1/o,h=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,n.setFromRotationMatrix(kn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,n,i,s,r,o,a=Vn,l=!1){let c=this.elements,u=2*r/(n-e),h=2*r/(i-s),f=(n+e)/(n-e),p=(i+s)/(i-s),y,v;if(l)y=r/(o-r),v=o*r/(o-r);else if(a===Vn)y=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===fo)y=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,o,a=Vn,l=!1){let c=this.elements,u=2/(n-e),h=2/(i-s),f=-(n+e)/(n-e),p=-(i+s)/(i-s),y,v;if(l)y=1/(o-r),v=o/(o-r);else if(a===Vn)y=-2/(o-r),v=-(o+r)/(o-r);else if(a===fo)y=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=y,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Ks=new z,kn=new It,y_=new z(0,0,0),v_=new z(1,1,1),Vi=new z,wa=new z,gn=new z,ef=new It,tf=new Cn,Gn=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ef,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return tf.setFromEuler(this),this.setFromQuaternion(tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x_=0,nf=new z,Zs=new Cn,bi=new It,Ta=new z,ro=new z,b_=new z,M_=new Cn,sf=new z(1,0,0),rf=new z(0,1,0),of=new z(0,0,1),af={type:"added"},S_={type:"removed"},js={type:"childadded",child:null},ru={type:"childremoved",child:null},Kt=class t extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new z,n=new Gn,i=new Cn,s=new z(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new tt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Zs.setFromAxisAngle(e,n),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,n){return Zs.setFromAxisAngle(e,n),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(sf,e)}rotateY(e){return this.rotateOnAxis(rf,e)}rotateZ(e){return this.rotateOnAxis(of,e)}translateOnAxis(e,n){return nf.copy(e).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(sf,e)}translateY(e){return this.translateOnAxis(rf,e)}translateZ(e){return this.translateOnAxis(of,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ta.copy(e):Ta.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(ro,Ta,this.up):bi.lookAt(Ta,ro,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(bi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(af),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(S_),ru.child=e,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(af),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,b_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,M_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new z(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new z,Mi=new z,ou=new z,Si=new z,Js=new z,Qs=new z,lf=new z,au=new z,lu=new z,cu=new z,uu=new vt,hu=new vt,du=new vt,Gi=class t{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Bn.subVectors(e,n),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Bn.subVectors(s,n),Mi.subVectors(i,n),ou.subVectors(e,n);let o=Bn.dot(Bn),a=Bn.dot(Mi),l=Bn.dot(ou),c=Mi.dot(Mi),u=Mi.dot(ou),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,y=(o*u-a*l)*f;return r.set(1-p-y,y,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,n,i,s,r,o,a,l){return this.getBarycoord(e,n,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,n,i,s,r,o){return uu.setScalar(0),hu.setScalar(0),du.setScalar(0),uu.fromBufferAttribute(e,n),hu.fromBufferAttribute(e,i),du.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(uu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(du,r.z),o}static isFrontFacing(e,n,i,s){return Bn.subVectors(i,n),Mi.subVectors(e,n),Bn.cross(Mi).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Bn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,i),Qs.subVectors(r,i),au.subVectors(e,i);let l=Js.dot(au),c=Qs.dot(au);if(l<=0&&c<=0)return n.copy(i);lu.subVectors(e,s);let u=Js.dot(lu),h=Qs.dot(lu);if(u>=0&&h<=u)return n.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(Js,o);cu.subVectors(e,r);let p=Js.dot(cu),y=Qs.dot(cu);if(y>=0&&p<=y)return n.copy(r);let v=p*c-l*y;if(v<=0&&c>=0&&y<=0)return a=c/(c-y),n.copy(i).addScaledVector(Qs,a);let m=u*y-p*h;if(m<=0&&h-u>=0&&p-y>=0)return lf.subVectors(r,s),a=(h-u)/(h-u+(p-y)),n.copy(s).addScaledVector(lf,a);let d=1/(m+v+f);return o=v*d,a=f*d,n.copy(i).addScaledVector(Js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function fu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var st=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=pt.workingColorSpace){return this.r=e,this.g=n,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=pt.workingColorSpace){if(e=$u(e,1),n=at(n,0,1),i=at(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=fu(o,r,e+1/3),this.g=fu(o,r,e),this.b=fu(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,n=yn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=yn){let i=ap[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return pt.workingToColorSpace(qt.copy(this),e),Math.round(at(qt.r*255,0,255))*65536+Math.round(at(qt.g*255,0,255))*256+Math.round(at(qt.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=pt.workingColorSpace){pt.workingToColorSpace(qt.copy(this),n);let i=qt.r,s=qt.g,r=qt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=pt.workingColorSpace){return pt.workingToColorSpace(qt.copy(this),n),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=yn){pt.workingToColorSpace(qt.copy(this),e);let n=qt.r,i=qt.g,s=qt.b;return e!==yn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+n,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(zi),e.getHSL(Aa);let i=co(zi.h,Aa.h,n),s=co(zi.s,Aa.s,n),r=co(zi.l,Aa.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new st;st.NAMES=ap;var E_=0,Ti=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=ps,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=Va,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ba&&(i.blendSrc=this.blendSrc),this.blendDst!==Va&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ys=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new z,Ca=new Je,w_=0,Yt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w_++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Su,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ca.fromBufferAttribute(this,n),Ca.applyMatrix3(e),this.setXY(n,Ca.x,Ca.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyMatrix3(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyMatrix4(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyNormalMatrix(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.transformDirection(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ir(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=en(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ir(n,this.array)),n}setX(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ir(n,this.array)),n}setY(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ir(n,this.array)),n}setZ(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ir(n,this.array)),n}setW(e,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=en(n,this.array),i=en(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=en(n,this.array),i=en(i,this.array),s=en(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=en(n,this.array),i=en(i,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Su&&(e.usage=this.usage),e}};var go=class extends Yt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var _o=class extends Yt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var ii=class extends Yt{constructor(e,n,i){super(new Float32Array(e),n,i)}},T_=0,wn=new It,pu=new Kt,er=new z,_n=new Hn,oo=new Hn,Ht=new z,oi=class t extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qu(e)?_o:go)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,n,i){return wn.makeTranslation(e,n,i),this.applyMatrix4(wn),this}scale(e,n,i){return wn.makeScale(e,n,i),this.applyMatrix4(wn),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ii(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(_n.min,oo.min),_n.expandByPoint(Ht),Ht.addVectors(_n.max,oo.max),_n.expandByPoint(Ht)):(_n.expandByPoint(oo.min),_n.expandByPoint(oo.max))}_n.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ht.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(e,c),Ht.add(er)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let W=0;W<i.count;W++)a[W]=new z,l[W]=new z;let c=new z,u=new z,h=new z,f=new Je,p=new Je,y=new Je,v=new z,m=new z;function d(W,w,S){c.fromBufferAttribute(i,W),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,S),f.fromBufferAttribute(r,W),p.fromBufferAttribute(r,w),y.fromBufferAttribute(r,S),u.sub(c),h.sub(c),p.sub(f),y.sub(f);let k=1/(p.x*y.y-y.x*p.y);isFinite(k)&&(v.copy(u).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(k),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(k),a[W].add(v),a[w].add(v),a[S].add(v),l[W].add(m),l[w].add(m),l[S].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let W=0,w=I.length;W<w;++W){let S=I[W],k=S.start,K=S.count;for(let j=k,ce=k+K;j<ce;j+=3)d(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let T=new z,M=new z,P=new z,R=new z;function U(W){P.fromBufferAttribute(s,W),R.copy(P);let w=a[W];T.copy(w),T.sub(P.multiplyScalar(P.dot(w))).normalize(),M.crossVectors(R,w);let k=M.dot(l[W])<0?-1:1;o.setXYZW(W,T.x,T.y,T.z,k)}for(let W=0,w=I.length;W<w;++W){let S=I[W],k=S.start,K=S.count;for(let j=k,ce=k+K;j<ce;j+=3)U(e.getX(j+0)),U(e.getX(j+1)),U(e.getX(j+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){let y=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(n,y),r.fromBufferAttribute(n,v),o.fromBufferAttribute(n,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ht.fromBufferAttribute(e,n),Ht.normalize(),e.setXYZ(n,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,y=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let d=0;d<u;d++)f[y++]=c[p++]}return new Yt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);n.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cf=new It,us=new _s,Ra=new Xi,uf=new z,Na=new z,Pa=new z,Ia=new z,mu=new z,Da=new z,hf=new z,Oa=new z,Zt=class extends Kt{constructor(e=new oi,n=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(mu.fromBufferAttribute(h,e),o?Da.addScaledVector(mu,u):Da.addScaledVector(mu.sub(n),u))}n.add(Da)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(Ra.containsPoint(us.origin)===!1&&(us.intersectSphere(Ra,uf)===null||us.origin.distanceToSquared(uf)>(e.far-e.near)**2))&&(cf.copy(r).invert(),us.copy(e.ray).applyMatrix4(cf),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,us)))}_computeIntersections(e,n,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,v=f.length;y<v;y++){let m=f[y],d=o[m.materialIndex],I=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=I,P=T;M<P;M+=3){let R=a.getX(M),U=a.getX(M+1),W=a.getX(M+2);s=La(this,d,e,i,c,u,h,R,U,W),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let y=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=y,d=v;m<d;m+=3){let I=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=La(this,o,e,i,c,u,h,I,T,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,v=f.length;y<v;y++){let m=f[y],d=o[m.materialIndex],I=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=I,P=T;M<P;M+=3){let R=M,U=M+1,W=M+2;s=La(this,d,e,i,c,u,h,R,U,W),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let y=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=y,d=v;m<d;m+=3){let I=m,T=m+1,M=m+2;s=La(this,o,e,i,c,u,h,I,T,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function A_(t,e,n,i,s,r,o,a){let l;if(e.side===tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===wi,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Oa);return c<n.near||c>n.far?null:{distance:c,point:Oa.clone(),object:t}}function La(t,e,n,i,s,r,o,a,l,c){t.getVertexPosition(a,Na),t.getVertexPosition(l,Pa),t.getVertexPosition(c,Ia);let u=A_(t,e,n,i,Na,Pa,Ia,hf);if(u){let h=new z;Gi.getBarycoord(hf,Na,Pa,Ia,h),s&&(u.uv=Gi.getInterpolatedAttribute(s,a,l,c,h,new Je)),r&&(u.uv1=Gi.getInterpolatedAttribute(r,a,l,c,h,new Je)),o&&(u.normal=Gi.getInterpolatedAttribute(o,a,l,c,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};Gi.getNormal(Na,Pa,Ia,f.normal),u.face=f,u.barycoord=h}return u}var ur=class t extends oi{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;y("z","y","x",-1,-1,i,n,e,o,r,0),y("z","y","x",1,-1,i,n,-e,o,r,1),y("x","z","y",1,1,e,i,n,s,o,2),y("x","z","y",1,-1,e,i,-n,s,o,3),y("x","y","z",1,-1,e,n,i,s,r,4),y("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ii(c,3)),this.setAttribute("normal",new ii(u,3)),this.setAttribute("uv",new ii(h,2));function y(v,m,d,I,T,M,P,R,U,W,w){let S=M/U,k=P/W,K=M/2,j=P/2,ce=R/2,ue=U+1,ae=W+1,_e=0,se=0,we=new z;for(let Re=0;Re<ae;Re++){let Fe=Re*k-j;for(let Ye=0;Ye<ue;Ye++){let We=Ye*S-K;we[v]=We*I,we[m]=Fe*T,we[d]=ce,c.push(we.x,we.y,we.z),we[v]=0,we[m]=0,we[d]=R>0?1:-1,u.push(we.x,we.y,we.z),h.push(Ye/U),h.push(1-Re/W),_e+=1}}for(let Re=0;Re<W;Re++)for(let Fe=0;Fe<U;Fe++){let Ye=f+Fe+ue*Re,We=f+Fe+ue*(Re+1),et=f+(Fe+1)+ue*(Re+1),Xe=f+(Fe+1)+ue*Re;l.push(Ye,We,Xe),l.push(We,et,Xe),se+=6}a.addGroup(p,se,w),p+=se,f+=_e}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ss(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function jt(t){let e={};for(let n=0;n<t.length;n++){let i=Ss(t[n]);for(let s in i)e[s]=i[s]}return e}function C_(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Yu(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var lp={clone:Ss,merge:jt},R_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R_,this.fragmentShader=N_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=C_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},yo=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new z,df=new Je,ff=new Je,Wt=class extends yo{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,n){return this.getViewBounds(e,df,ff),n.subVectors(ff,df)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(lo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},tr=-90,nr=1,qa=class extends Kt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(tr,nr,e,n);s.layers=this.layers,this.add(s);let r=new Wt(tr,nr,e,n);r.layers=this.layers,this.add(r);let o=new Wt(tr,nr,e,n);o.layers=this.layers,this.add(o);let a=new Wt(tr,nr,e,n);a.layers=this.layers,this.add(a);let l=new Wt(tr,nr,e,n);l.layers=this.layers,this.add(l);let c=new Wt(tr,nr,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(let c of n)this.remove(c);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,o),e.setRenderTarget(i,2,s),e.render(n,a),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(n,u),e.setRenderTarget(h,f,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},vo=class extends ln{constructor(e=[],n=bs,i,s,r,o,a,l,c,u){super(e,n,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ya=class extends ri{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ur(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Ai});r.uniforms.tEquirect.value=n;let o=new Zt(s,r),a=n.minFilter;return n.minFilter===Ji&&(n.minFilter=zn),new qa(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}},fs=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},P_={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=n.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,y=.005;c.inputState.pinching&&f>p+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new fs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var xo=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var gu=new z,I_=new z,D_=new tt,Tn=class{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=gu.subVectors(i,n).cross(I_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(gu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||D_.getNormalMatrix(e),s=this.coplanarPoint(gu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new Xi,O_=new Je(.5,.5),Ua=new z,dr=class{constructor(e=new Tn,n=new Tn,i=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Vn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],y=r[8],v=r[9],m=r[10],d=r[11],I=r[12],T=r[13],M=r[14],P=r[15];if(s[0].setComponents(c-o,p-u,d-y,P-I).normalize(),s[1].setComponents(c+o,p+u,d+y,P+I).normalize(),s[2].setComponents(c+a,p+h,d+v,P+T).normalize(),s[3].setComponents(c-a,p-h,d-v,P-T).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,p-f,d-m,P-M).normalize();else if(s[4].setComponents(c-l,p-f,d-m,P-M).normalize(),n===Vn)s[5].setComponents(c+l,p+f,d+m,P+M).normalize();else if(n===fo)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let n=O_.distanceTo(e.center);return hs.radius=.7071067811865476+n,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Ua.x=s.normal.x>0?e.max.x:e.min.x,Ua.y=s.normal.y>0?e.max.y:e.min.y,Ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bo=class extends ln{constructor(e,n,i,s,r,o,a,l,c){super(e,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mo=class extends ln{constructor(e,n,i=Qi,s,r,o,a=An,l=An,c,u=rr,h=1){if(u!==rr&&u!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:n,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},So=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var qi=class t extends oi{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=n/l,p=[],y=[],v=[],m=[];for(let d=0;d<u;d++){let I=d*f-o;for(let T=0;T<c;T++){let M=T*h-r;y.push(M,-I,0),v.push(0,0,1),m.push(T/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let I=0;I<a;I++){let T=I+c*d,M=I+c*(d+1),P=I+1+c*(d+1),R=I+1+c*d;p.push(T,M,R),p.push(M,P,R)}this.setIndex(p),this.setAttribute("position",new ii(y,3)),this.setAttribute("normal",new ii(v,3)),this.setAttribute("uv",new ii(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var Eo=class extends Ti{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new st(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var wo=class extends Ti{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new st(16777215),this.specular=new st(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ka=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fa(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function L_(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var vs=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],e<s)break e}o=n.length;break t}if(!(e>=r)){let a=n[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends vs{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xu:r=e,a=2*n-i;break;case bu:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:o=e,l=2*i-n;break;case bu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,y=(i-n)/(s-n),v=y*y,m=v*y,d=-f*m+2*f*v-f*y,I=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*y+1,T=(-1-p)*m+(1.5+p)*v+.5*y,M=p*m-p*v;for(let P=0;P!==a;++P)r[P]=d*o[u+P]+I*o[c+P]+T*o[l+P]+M*o[h+P];return r}},Ja=class extends vs{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-n)/(s-n),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Qa=class extends vs{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fa(n,this.TimeBufferType),this.values=Fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Fa(e.times,Array),values:Fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case uo:n=this.InterpolantFactoryMethodDiscrete;break;case Ga:n=this.InterpolantFactoryMethodLinear;break;case ka:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&L_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ka,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,p=h+i;for(let y=0;y!==i;++y){let v=n[h+y];if(v!==n[f+y]||v!==n[p+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let p=0;p!==i;++p)n[f+p]=n[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Ga;var Yi=class extends vn{constructor(e,n,i){super(e,n,i)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=uo;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends vn{constructor(e,n,i,s){super(e,n,i,s)}};el.prototype.ValueTypeName="color";var tl=class extends vn{constructor(e,n,i,s){super(e,n,i,s)}};tl.prototype.ValueTypeName="number";var nl=class extends vs{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),c=e*a;for(let u=c+a;c!==u;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},To=class extends vn{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends vn{constructor(e,n,i){super(e,n,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=uo;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends vn{constructor(e,n,i,s){super(e,n,i,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(e,n,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],y=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},cp=new sl,rl=class{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends Kt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},Ao=class extends fr{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},_u=new It,pf=new z,mf=new z,ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;pf.setFromMatrixPosition(e.matrixWorld),n.position.copy(pf),mf.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(mf),n.updateMatrixWorld(),_u.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var gf=new It,ao=new z,yu=new z,Eu=class extends ol{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,n=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ao.setFromMatrixPosition(e.matrixWorld),i.position.copy(ao),yu.copy(i.position),yu.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(yu),i.updateMatrixWorld(),s.makeTranslation(-ao.x,-ao.y,-ao.z),gf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gf,i.coordinateSystem,i.reversedDepth)}},Co=class extends fr{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ro=class extends yo{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},wu=class extends ol{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends fr{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new wu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var al=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ku="\\[\\]\\.:\\/",U_=new RegExp("["+Ku+"]","g"),Zu="[^"+Ku+"]",F_="[^"+Ku.replace("\\.","")+"]",k_=/((?:WC+[\/:])*)/.source.replace("WC",Zu),B_=/(WCOD+)?/.source.replace("WCOD",F_),V_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),H_=new RegExp("^"+k_+B_+V_+z_+"$"),G_=["material","materials","bones","map"],Tu=class{constructor(e,n,i){let s=i||Rt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Rt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(U_,"")}static parseTrackName(e){let n=H_.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);G_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Tu;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qw=new Float32Array(1);var _f=new It,No=class{constructor(e,n,i=0,s=1/0){this.ray=new _s(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return _f.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(e,n=!0,i=[]){return Au(e,this,i,n),i.sort(yf),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Au(e[s],this,i,n);return i.sort(yf),i}};function yf(t,e){return t.distance-e.distance}function Au(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){let r=t.children;for(let o=0,a=r.length;o<a;o++)Au(r[o],e,n,!0)}}var pr=class{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(at(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Po=class extends si{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ju(t,e,n,i){let s=W_(i);switch(n){case ku:return t*e;case Vu:return t*e/s.components*s.byteLength;case Sl:return t*e/s.components*s.byteLength;case zu:return t*e*2/s.components*s.byteLength;case El:return t*e*2/s.components*s.byteLength;case Bu:return t*e*3/s.components*s.byteLength;case Nn:return t*e*4/s.components*s.byteLength;case wl:return t*e*4/s.components*s.byteLength;case Oo:case Lo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Fo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Al:case Rl:return Math.max(t,16)*Math.max(e,8)/4;case Tl:case Cl:return Math.max(t,8)*Math.max(e,8)/2;case Nl:case Pl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Il:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ql:case Yl:case Kl:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Zl:case jl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Jl:case Ql:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function W_(t){switch(t){case $n:case Ou:return{byteLength:1,components:1};case mr:case Lu:case gr:return{byteLength:2,components:1};case bl:case Ml:return{byteLength:2,components:4};case Qi:case xl:case li:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dp(){let t=null,e=!1,n=null,i=null;function s(r,o){n(r,o),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function X_(t){let e=new WeakMap;function n(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,u);else{h.sort((p,y)=>p.start-y.start);let f=0;for(let p=1;p<h.length;p++){let y=h[f],v=h[p];v.start<=y.start+y.count+1?y.count=Math.max(y.count,v.start+v.count-y.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,y=h.length;p<y;p++){let v=h[p];t.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var q_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y_=`#ifdef USE_ALPHAHASH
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
#endif`,K_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q_=`#ifdef USE_AOMAP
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
#endif`,ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ty=`#ifdef USE_BATCHING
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
#endif`,ny=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ry=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oy=`#ifdef USE_IRIDESCENCE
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
#endif`,ay=`#ifdef USE_BUMPMAP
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
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gy=`#define PI 3.141592653589793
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
} // validated`,_y=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yy=`vec3 transformedNormal = objectNormal;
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
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,by=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,My=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Oy=`#ifdef USE_GRADIENTMAP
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
}`,Ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ky=`uniform bool receiveShadow;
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
#endif`,By=`#ifdef USE_ENVMAP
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
#endif`,Vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wy=`PhysicalMaterial material;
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
#endif`,$y=`struct PhysicalMaterial {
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
}`,Xy=`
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
#endif`,qy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P0=`float getShadowMask() {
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
}`,I0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,_v=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,vv=`#define TOON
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
}`,xv=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,Ev=`uniform float rotation;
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
}`,wv=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:q_,alphahash_pars_fragment:Y_,alphamap_fragment:K_,alphamap_pars_fragment:Z_,alphatest_fragment:j_,alphatest_pars_fragment:J_,aomap_fragment:Q_,aomap_pars_fragment:ey,batching_pars_vertex:ty,batching_vertex:ny,begin_vertex:iy,beginnormal_vertex:sy,bsdfs:ry,iridescence_fragment:oy,bumpmap_pars_fragment:ay,clipping_planes_fragment:ly,clipping_planes_pars_fragment:cy,clipping_planes_pars_vertex:uy,clipping_planes_vertex:hy,color_fragment:dy,color_pars_fragment:fy,color_pars_vertex:py,color_vertex:my,common:gy,cube_uv_reflection_fragment:_y,defaultnormal_vertex:yy,displacementmap_pars_vertex:vy,displacementmap_vertex:xy,emissivemap_fragment:by,emissivemap_pars_fragment:My,colorspace_fragment:Sy,colorspace_pars_fragment:Ey,envmap_fragment:wy,envmap_common_pars_fragment:Ty,envmap_pars_fragment:Ay,envmap_pars_vertex:Cy,envmap_physical_pars_fragment:By,envmap_vertex:Ry,fog_vertex:Ny,fog_pars_vertex:Py,fog_fragment:Iy,fog_pars_fragment:Dy,gradientmap_pars_fragment:Oy,lightmap_pars_fragment:Ly,lights_lambert_fragment:Uy,lights_lambert_pars_fragment:Fy,lights_pars_begin:ky,lights_toon_fragment:Vy,lights_toon_pars_fragment:zy,lights_phong_fragment:Hy,lights_phong_pars_fragment:Gy,lights_physical_fragment:Wy,lights_physical_pars_fragment:$y,lights_fragment_begin:Xy,lights_fragment_maps:qy,lights_fragment_end:Yy,logdepthbuf_fragment:Ky,logdepthbuf_pars_fragment:Zy,logdepthbuf_pars_vertex:jy,logdepthbuf_vertex:Jy,map_fragment:Qy,map_pars_fragment:e0,map_particle_fragment:t0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:r0,morphcolor_vertex:o0,morphnormal_vertex:a0,morphtarget_pars_vertex:l0,morphtarget_vertex:c0,normal_fragment_begin:u0,normal_fragment_maps:h0,normal_pars_fragment:d0,normal_pars_vertex:f0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:v0,opaque_fragment:x0,packing:b0,premultiplied_alpha_fragment:M0,project_vertex:S0,dithering_fragment:E0,dithering_pars_fragment:w0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:C0,shadowmap_pars_vertex:R0,shadowmap_vertex:N0,shadowmask_pars_fragment:P0,skinbase_vertex:I0,skinning_pars_vertex:D0,skinning_vertex:O0,skinnormal_vertex:L0,specularmap_fragment:U0,specularmap_pars_fragment:F0,tonemapping_fragment:k0,tonemapping_pars_fragment:B0,transmission_fragment:V0,transmission_pars_fragment:z0,uv_pars_fragment:H0,uv_pars_vertex:G0,uv_vertex:W0,worldpos_vertex:$0,background_vert:X0,background_frag:q0,backgroundCube_vert:Y0,backgroundCube_frag:K0,cube_vert:Z0,cube_frag:j0,depth_vert:J0,depth_frag:Q0,distanceRGBA_vert:ev,distanceRGBA_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:uv,meshmatcap_frag:hv,meshnormal_vert:dv,meshnormal_frag:fv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:_v,meshtoon_vert:yv,meshtoon_frag:vv,points_vert:xv,points_frag:bv,shadow_vert:Mv,shadow_frag:Sv,sprite_vert:Ev,sprite_frag:wv},Pe={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ci={basic:{uniforms:jt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:jt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new st(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:jt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:jt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:jt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new st(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:jt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:jt([Pe.points,Pe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:jt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:jt([Pe.common,Pe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:jt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:jt([Pe.sprite,Pe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:jt([Pe.common,Pe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:jt([Pe.lights,Pe.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ci.physical={uniforms:jt([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ec={r:0,b:0,g:0},Es=new Gn,Tv=new It;function Av(t,e,n,i,s,r,o){let a=new st(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function y(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?n:e).get(M)),M}function v(T){let M=!1,P=y(T);P===null?d(a,l):P&&P.isColor&&(d(P,1),M=!0);let R=t.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(T,M){let P=y(M);P&&(P.isCubeTexture||P.mapping===Io)?(u===void 0&&(u=new Zt(new ur(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Ss(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,U,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Es.copy(M.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(Es)),u.material.toneMapped=pt.getTransfer(P.colorSpace)!==xt,(h!==P||f!==P.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=P,f=P.version,p=t.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Zt(new qi(2,2),new Wn({name:"BackgroundMaterial",uniforms:Ss(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=pt.getTransfer(P.colorSpace)!==xt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||f!==P.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,h=P,f=P.version,p=t.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,M){T.getRGB(ec,Yu(t)),i.buffers.color.setClear(ec.r,ec.g,ec.b,M,o)}function I(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(a,l)},render:v,addToRenderList:m,dispose:I}}function Cv(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,k,K,j,ce){let ue=!1,ae=h(j,K,k);r!==ae&&(r=ae,c(r.object)),ue=p(S,j,K,ce),ue&&y(S,j,K,ce),ce!==null&&e.update(ce,t.ELEMENT_ARRAY_BUFFER),(ue||o)&&(o=!1,M(S,k,K,j),ce!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function u(S){return t.deleteVertexArray(S)}function h(S,k,K){let j=K.wireframe===!0,ce=i[S.id];ce===void 0&&(ce={},i[S.id]=ce);let ue=ce[k.id];ue===void 0&&(ue={},ce[k.id]=ue);let ae=ue[j];return ae===void 0&&(ae=f(l()),ue[j]=ae),ae}function f(S){let k=[],K=[],j=[];for(let ce=0;ce<n;ce++)k[ce]=0,K[ce]=0,j[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:K,attributeDivisors:j,object:S,attributes:{},index:null}}function p(S,k,K,j){let ce=r.attributes,ue=k.attributes,ae=0,_e=K.getAttributes();for(let se in _e)if(_e[se].location>=0){let Re=ce[se],Fe=ue[se];if(Fe===void 0&&(se==="instanceMatrix"&&S.instanceMatrix&&(Fe=S.instanceMatrix),se==="instanceColor"&&S.instanceColor&&(Fe=S.instanceColor)),Re===void 0||Re.attribute!==Fe||Fe&&Re.data!==Fe.data)return!0;ae++}return r.attributesNum!==ae||r.index!==j}function y(S,k,K,j){let ce={},ue=k.attributes,ae=0,_e=K.getAttributes();for(let se in _e)if(_e[se].location>=0){let Re=ue[se];Re===void 0&&(se==="instanceMatrix"&&S.instanceMatrix&&(Re=S.instanceMatrix),se==="instanceColor"&&S.instanceColor&&(Re=S.instanceColor));let Fe={};Fe.attribute=Re,Re&&Re.data&&(Fe.data=Re.data),ce[se]=Fe,ae++}r.attributes=ce,r.attributesNum=ae,r.index=j}function v(){let S=r.newAttributes;for(let k=0,K=S.length;k<K;k++)S[k]=0}function m(S){d(S,0)}function d(S,k){let K=r.newAttributes,j=r.enabledAttributes,ce=r.attributeDivisors;K[S]=1,j[S]===0&&(t.enableVertexAttribArray(S),j[S]=1),ce[S]!==k&&(t.vertexAttribDivisor(S,k),ce[S]=k)}function I(){let S=r.newAttributes,k=r.enabledAttributes;for(let K=0,j=k.length;K<j;K++)k[K]!==S[K]&&(t.disableVertexAttribArray(K),k[K]=0)}function T(S,k,K,j,ce,ue,ae){ae===!0?t.vertexAttribIPointer(S,k,K,ce,ue):t.vertexAttribPointer(S,k,K,j,ce,ue)}function M(S,k,K,j){v();let ce=j.attributes,ue=K.getAttributes(),ae=k.defaultAttributeValues;for(let _e in ue){let se=ue[_e];if(se.location>=0){let we=ce[_e];if(we===void 0&&(_e==="instanceMatrix"&&S.instanceMatrix&&(we=S.instanceMatrix),_e==="instanceColor"&&S.instanceColor&&(we=S.instanceColor)),we!==void 0){let Re=we.normalized,Fe=we.itemSize,Ye=e.get(we);if(Ye===void 0)continue;let We=Ye.buffer,et=Ye.type,Xe=Ye.bytesPerElement,he=et===t.INT||et===t.UNSIGNED_INT||we.gpuType===xl;if(we.isInterleavedBufferAttribute){let V=we.data,Z=V.stride,pe=we.offset;if(V.isInstancedInterleavedBuffer){for(let le=0;le<se.locationSize;le++)d(se.location+le,V.meshPerAttribute);S.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let le=0;le<se.locationSize;le++)m(se.location+le);t.bindBuffer(t.ARRAY_BUFFER,We);for(let le=0;le<se.locationSize;le++)T(se.location+le,Fe/se.locationSize,et,Re,Z*Xe,(pe+Fe/se.locationSize*le)*Xe,he)}else{if(we.isInstancedBufferAttribute){for(let V=0;V<se.locationSize;V++)d(se.location+V,we.meshPerAttribute);S.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let V=0;V<se.locationSize;V++)m(se.location+V);t.bindBuffer(t.ARRAY_BUFFER,We);for(let V=0;V<se.locationSize;V++)T(se.location+V,Fe/se.locationSize,et,Re,Fe*Xe,Fe/se.locationSize*V*Xe,he)}}else if(ae!==void 0){let Re=ae[_e];if(Re!==void 0)switch(Re.length){case 2:t.vertexAttrib2fv(se.location,Re);break;case 3:t.vertexAttrib3fv(se.location,Re);break;case 4:t.vertexAttrib4fv(se.location,Re);break;default:t.vertexAttrib1fv(se.location,Re)}}}}I()}function P(){W();for(let S in i){let k=i[S];for(let K in k){let j=k[K];for(let ce in j)u(j[ce].object),delete j[ce];delete k[K]}delete i[S]}}function R(S){if(i[S.id]===void 0)return;let k=i[S.id];for(let K in k){let j=k[K];for(let ce in j)u(j[ce].object),delete j[ce];delete k[K]}delete i[S.id]}function U(S){for(let k in i){let K=i[k];if(K[S.id]===void 0)continue;let j=K[S.id];for(let ce in j)u(j[ce].object),delete j[ce];delete K[S.id]}}function W(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:W,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:m,disableUnusedAttributes:I}}function Rv(t,e,n){let i;function s(c){i=c}function r(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,h){h!==0&&(t.drawArraysInstanced(i,c,u,h),n.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let y=0;y<h;y++)p+=u[y];n.update(p,i,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<c.length;y++)o(c[y],u[y],f[y]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let y=0;for(let v=0;v<h;v++)y+=u[v]*f[v];n.update(y,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nv(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==Nn&&i.convert(U)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let W=U===gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==$n&&i.convert(U)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==li&&!W)}function l(U){if(U==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),I=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),T=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),P=y>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:y,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:I,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:P,maxSamples:R}}function Pv(t){let e=this,n=null,i=0,s=!1,r=!1,o=new Tn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){n=u(h,f,0)},this.setState=function(h,f,p){let y=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=t.get(h);if(!s||y===null||y.length===0||r&&!m)r?u(null):c();else{let I=r?0:i,T=I*4,M=d.clippingState||null;l.value=M,M=u(y,f,T,p);for(let P=0;P!==T;++P)M[P]=n[P];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=I}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,y){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,y!==!0||m===null){let d=p+v*4,I=f.matrixWorldInverse;a.getNormalMatrix(I),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,M=p;T!==v;++T,M+=4)o.copy(h[T]).applyMatrix4(I,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Iv(t){let e=new WeakMap;function n(o,a){return a===_l?o.mapping=bs:a===yl&&(o.mapping=Ms),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===_l||a===yl)if(e.has(o)){let l=e.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ya(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var br=4,up=[.125,.215,.35,.446,.526,.582],As=20,Ju=new Ro,hp=new st,Qu=null,eh=0,th=0,nh=!1,Ts=(1+Math.sqrt(5))/2,xr=1/Ts,dp=[new z(-Ts,xr,0),new z(Ts,xr,0),new z(-xr,0,Ts),new z(xr,0,Ts),new z(0,Ts,-xr),new z(0,Ts,xr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Dv=new z,ic=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){let{size:o=256,position:a=Dv}=r;Qu=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qu,eh,th),this._renderer.xr.enabled=nh,e.scissorTest=!1,tc(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===bs||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qu=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:gr,format:Nn,colorSpace:gs,depthBuffer:!1},s=fp(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fp(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ov(r)),this._blurMaterial=Lv(r,e,n)}return s}_compileMaterial(e){let n=new Zt(this._lodPlanes[0],e);this._renderer.compile(n,Ju)}_sceneToCubeUV(e,n,i,s,r){let l=new Wt(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(hp),h.toneMapping=Ci,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new ys({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Zt(new ur,v),d=!1,I=e.background;I?I.isColor&&(v.color.copy(I),e.background=null,d=!0):(v.color.copy(hp),d=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):M===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let P=this._cubeSize;tc(s,M*P,T>2?P:0,P,P),h.setRenderTarget(s),d&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=I}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===bs||e.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;tc(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Ju)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dp[(s-r-1)%dp.length];this._blur(e,r-1,r,o,a)}n.autoClear=i}_blur(e,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Zt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*As-1),v=r/y,m=isFinite(r)?1+Math.floor(u*v):As;m>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);let d=[],I=0;for(let U=0;U<As;++U){let W=U/v,w=Math.exp(-W*W/2);d.push(w),U===0?I+=w:U<m&&(I+=2*w)}for(let U=0;U<d.length;U++)d[U]=d[U]/I;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=y,f.mipInt.value=T-i;let M=this._sizeLods[s],P=3*M*(s>T-br?s-T+br:0),R=4*(this._cubeSize-M);tc(n,P,R,3*M,2*M),l.setRenderTarget(n),l.render(h,Ju)}};function Ov(t){let e=[],n=[],i=[],s=t,r=t-br+1+up.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let l=1/a;o>t-br?l=up[o-t+br-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,y=6,v=3,m=2,d=1,I=new Float32Array(v*y*p),T=new Float32Array(m*y*p),M=new Float32Array(d*y*p);for(let R=0;R<p;R++){let U=R%3*2/3-1,W=R>2?0:-1,w=[U,W,0,U+2/3,W,0,U+2/3,W+1,0,U,W,0,U+2/3,W+1,0,U,W+1,0];I.set(w,v*y*R),T.set(f,m*y*R);let S=[R,R,R,R,R,R];M.set(S,d*y*R)}let P=new oi;P.setAttribute("position",new Yt(I,v)),P.setAttribute("uv",new Yt(T,m)),P.setAttribute("faceIndex",new Yt(M,d)),e.push(P),s>br&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function fp(t,e,n){let i=new ri(t,e,n);return i.texture.mapping=Io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tc(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function Lv(t,e,n){let i=new Float32Array(As),s=new z(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function pp(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function mp(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function Uv(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===_l||l===yl,u=l===bs||l===Ms;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new ic(t)),h=c?n.fromEquirectangular(a,h):n.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(n===null&&(n=new ic(t)),h=c?n.fromEquirectangular(a):n.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function Fv(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ar("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function kv(t,e,n,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let y in f.attributes)e.remove(f.attributes[y]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,n.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],t.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,y=h.attributes.position,v=0;if(p!==null){let I=p.array;v=p.version;for(let T=0,M=I.length;T<M;T+=3){let P=I[T+0],R=I[T+1],U=I[T+2];f.push(P,R,R,U,U,P)}}else if(y!==void 0){let I=y.array;v=y.version;for(let T=0,M=I.length/3-1;T<M;T+=3){let P=T+0,R=T+1,U=T+2;f.push(P,R,R,U,U,P)}}else return;let m=new(qu(f)?_o:go)(f,1);m.version=v;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Bv(t,e,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){t.drawElements(i,p,r,f*o),n.update(p,i,1)}function c(f,p,y){y!==0&&(t.drawElementsInstanced(i,p,r,f*o,y),n.update(p,i,y))}function u(f,p,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,y);let m=0;for(let d=0;d<y;d++)m+=p[d];n.update(m,i,1)}function h(f,p,y,v){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,y);let d=0;for(let I=0;I<y;I++)d+=p[I]*v[I];n.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Vv(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function zv(t,e,n){let i=new WeakMap,s=new vt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let w=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],T=0;p===!0&&(T=1),y===!0&&(T=2),v===!0&&(T=3);let M=a.attributes.position.count*T,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*P*4*h),U=new mo(R,M,P,h);U.type=li,U.needsUpdate=!0;let W=T*4;for(let S=0;S<h;S++){let k=m[S],K=d[S],j=I[S],ce=M*P*4*S;for(let ue=0;ue<k.count;ue++){let ae=ue*W;p===!0&&(s.fromBufferAttribute(k,ue),R[ce+ae+0]=s.x,R[ce+ae+1]=s.y,R[ce+ae+2]=s.z,R[ce+ae+3]=0),y===!0&&(s.fromBufferAttribute(K,ue),R[ce+ae+4]=s.x,R[ce+ae+5]=s.y,R[ce+ae+6]=s.z,R[ce+ae+7]=0),v===!0&&(s.fromBufferAttribute(j,ue),R[ce+ae+8]=s.x,R[ce+ae+9]=s.y,R[ce+ae+10]=s.z,R[ce+ae+11]=j.itemSize===4?s.w:1)}}f={count:h,texture:U,size:new Je(M,P)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let y=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:r}}function Hv(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}var Op=new ln,gp=new Mo(1,1),Lp=new mo,Up=new Xa,Fp=new vo,_p=[],yp=[],vp=new Float32Array(16),xp=new Float32Array(9),bp=new Float32Array(4);function Sr(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Ft(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function kt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function rc(t,e){let n=yp[e];n===void 0&&(n=new Int32Array(e),yp[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Gv(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Wv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2fv(this.addr,e),kt(n,e)}}function $v(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ft(n,e))return;t.uniform3fv(this.addr,e),kt(n,e)}}function Xv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4fv(this.addr,e),kt(n,e)}}function qv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),kt(n,e)}else{if(Ft(n,i))return;bp.set(i),t.uniformMatrix2fv(this.addr,!1,bp),kt(n,i)}}function Yv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),kt(n,e)}else{if(Ft(n,i))return;xp.set(i),t.uniformMatrix3fv(this.addr,!1,xp),kt(n,i)}}function Kv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ft(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),kt(n,e)}else{if(Ft(n,i))return;vp.set(i),t.uniformMatrix4fv(this.addr,!1,vp),kt(n,i)}}function Zv(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function jv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2iv(this.addr,e),kt(n,e)}}function Jv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ft(n,e))return;t.uniform3iv(this.addr,e),kt(n,e)}}function Qv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4iv(this.addr,e),kt(n,e)}}function ex(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function tx(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2uiv(this.addr,e),kt(n,e)}}function nx(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ft(n,e))return;t.uniform3uiv(this.addr,e),kt(n,e)}}function ix(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4uiv(this.addr,e),kt(n,e)}}function sx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(gp.compareFunction=Gu,r=gp):r=Op,n.setTexture2D(e||r,s)}function rx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Up,s)}function ox(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||Fp,s)}function ax(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Lp,s)}function lx(t){switch(t){case 5126:return Gv;case 35664:return Wv;case 35665:return $v;case 35666:return Xv;case 35674:return qv;case 35675:return Yv;case 35676:return Kv;case 5124:case 35670:return Zv;case 35667:case 35671:return jv;case 35668:case 35672:return Jv;case 35669:case 35673:return Qv;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return ax}}function cx(t,e){t.uniform1fv(this.addr,e)}function ux(t,e){let n=Sr(e,this.size,2);t.uniform2fv(this.addr,n)}function hx(t,e){let n=Sr(e,this.size,3);t.uniform3fv(this.addr,n)}function dx(t,e){let n=Sr(e,this.size,4);t.uniform4fv(this.addr,n)}function fx(t,e){let n=Sr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function px(t,e){let n=Sr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function mx(t,e){let n=Sr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function gx(t,e){t.uniform1iv(this.addr,e)}function _x(t,e){t.uniform2iv(this.addr,e)}function yx(t,e){t.uniform3iv(this.addr,e)}function vx(t,e){t.uniform4iv(this.addr,e)}function xx(t,e){t.uniform1uiv(this.addr,e)}function bx(t,e){t.uniform2uiv(this.addr,e)}function Mx(t,e){t.uniform3uiv(this.addr,e)}function Sx(t,e){t.uniform4uiv(this.addr,e)}function Ex(t,e,n){let i=this.cache,s=e.length,r=rc(n,s);Ft(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)n.setTexture2D(e[o]||Op,r[o])}function wx(t,e,n){let i=this.cache,s=e.length,r=rc(n,s);Ft(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||Up,r[o])}function Tx(t,e,n){let i=this.cache,s=e.length,r=rc(n,s);Ft(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)n.setTextureCube(e[o]||Fp,r[o])}function Ax(t,e,n){let i=this.cache,s=e.length,r=rc(n,s);Ft(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Lp,r[o])}function Cx(t){switch(t){case 5126:return cx;case 35664:return ux;case 35665:return hx;case 35666:return dx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return _x;case 35668:case 35672:return yx;case 35669:case 35673:return vx;case 5125:return xx;case 36294:return bx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ax}}var sh=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=lx(n.type)}},rh=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Cx(n.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,n[a.id],i)}}},ih=/(\w+)(\])?(\[|\.)?/g;function Mp(t,e){t.seq.push(e),t.map[e.id]=e}function Rx(t,e,n){let i=t.name,s=i.length;for(ih.lastIndex=0;;){let r=ih.exec(i),o=ih.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mp(n,c===void 0?new sh(a,t,e):new rh(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new oh(a),Mp(n,h)),n=h}}}var Mr=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),o=e.getUniformLocation(n,r.name);Rx(r,o,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in n&&i.push(o)}return i}};function Sp(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Nx=37297,Px=0;function Ix(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Ep=new tt;function Dx(t){pt._getMatrix(Ep,pt.workingColorSpace,t);let e=`mat3( ${Ep.elements.map(n=>n.toFixed(4))} )`;switch(pt.getTransfer(t)){case ho:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function wp(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Ix(t.getShaderSource(e),a)}else return r}function Ox(t,e){let n=Dx(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Lx(t,e){let n;switch(e){case zf:n="Linear";break;case Hf:n="Reinhard";break;case Gf:n="Cineon";break;case Wf:n="ACESFilmic";break;case Xf:n="AgX";break;case qf:n="Neutral";break;case $f:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var nc=new z;function Ux(){pt.getLuminanceCoefficients(nc);let t=nc.x.toFixed(4),e=nc.y.toFixed(4),n=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function kx(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Bx(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;r.type===t.FLOAT_MAT2&&(a=2),r.type===t.FLOAT_MAT3&&(a=3),r.type===t.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ko(t){return t!==""}function Tp(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ap(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(t){return t.replace(Vx,Hx)}var zx=new Map;function Hx(t,e){let n=rt[e];if(n===void 0){let i=zx.get(e);if(i!==void 0)n=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ah(n)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(t){return t.replace(Gx,Wx)}function Wx(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rp(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $x(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Ru?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===ll?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Xx(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case bs:case Ms:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qx(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ms:e="ENVMAP_MODE_REFRACTION";break}return e}function Yx(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case gl:e="ENVMAP_BLENDING_MULTIPLY";break;case Bf:e="ENVMAP_BLENDING_MIX";break;case Vf:e="ENVMAP_BLENDING_ADD";break}return e}function Kx(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Zx(t,e,n,i){let s=t.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,l=$x(n),c=Xx(n),u=qx(n),h=Yx(n),f=Kx(n),p=Fx(n),y=kx(r),v=s.createProgram(),m,d,I=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(ko).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(ko).join(`
`),d.length>0&&(d+=`
`)):(m=[Rp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),d=[Rp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ci?"#define TONE_MAPPING":"",n.toneMapping!==Ci?rt.tonemapping_pars_fragment:"",n.toneMapping!==Ci?Lx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Ox("linearToOutputTexel",n.outputColorSpace),Ux(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ko).join(`
`)),o=ah(o),o=Tp(o,n),o=Ap(o,n),a=ah(a),a=Tp(a,n),a=Ap(a,n),o=Cp(o),a=Cp(a),n.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",n.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=I+m+o,M=I+d+a,P=Sp(s,s.VERTEX_SHADER,T),R=Sp(s,s.FRAGMENT_SHADER,M);s.attachShader(v,P),s.attachShader(v,R),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function U(k){if(t.debug.checkShaderErrors){let K=s.getProgramInfoLog(v)||"",j=s.getShaderInfoLog(P)||"",ce=s.getShaderInfoLog(R)||"",ue=K.trim(),ae=j.trim(),_e=ce.trim(),se=!0,we=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(se=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,v,P,R);else{let Re=wp(s,P,"vertex"),Fe=wp(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ue+`
`+Re+`
`+Fe)}else ue!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ue):(ae===""||_e==="")&&(we=!1);we&&(k.diagnostics={runnable:se,programLog:ue,vertexShader:{log:ae,prefix:m},fragmentShader:{log:_e,prefix:d}})}s.deleteShader(P),s.deleteShader(R),W=new Mr(s,v),w=Bx(s,v)}let W;this.getUniforms=function(){return W===void 0&&U(this),W};let w;this.getAttributes=function(){return w===void 0&&U(this),w};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Nx)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=R,this}var jx=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new ch(e),n.set(e,i)),i}},ch=class{constructor(e){this.id=jx++,this.code=e,this.usedTimes=0}};function Jx(t,e,n,i,s,r,o){let a=new cr,l=new lh,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,k,K,j){let ce=K.fog,ue=j.geometry,ae=w.isMeshStandardMaterial?K.environment:null,_e=(w.isMeshStandardMaterial?n:e).get(w.envMap||ae),se=_e&&_e.mapping===Io?_e.image.height:null,we=y[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let Re=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Fe=Re!==void 0?Re.length:0,Ye=0;ue.morphAttributes.position!==void 0&&(Ye=1),ue.morphAttributes.normal!==void 0&&(Ye=2),ue.morphAttributes.color!==void 0&&(Ye=3);let We,et,Xe,he;if(we){let ct=ci[we];We=ct.vertexShader,et=ct.fragmentShader}else We=w.vertexShader,et=w.fragmentShader,l.update(w),Xe=l.getVertexShaderID(w),he=l.getFragmentShaderID(w);let V=t.getRenderTarget(),Z=t.state.buffers.depth.getReversed(),pe=j.isInstancedMesh===!0,le=j.isBatchedMesh===!0,Te=!!w.map,Ie=!!w.matcap,A=!!_e,E=!!w.aoMap,b=!!w.lightMap,B=!!w.bumpMap,Y=!!w.normalMap,ie=!!w.displacementMap,N=!!w.emissiveMap,G=!!w.metalnessMap,re=!!w.roughnessMap,J=w.anisotropy>0,_=w.clearcoat>0,g=w.dispersion>0,C=w.iridescence>0,L=w.sheen>0,$=w.transmission>0,q=J&&!!w.anisotropyMap,me=_&&!!w.clearcoatMap,oe=_&&!!w.clearcoatNormalMap,ye=_&&!!w.clearcoatRoughnessMap,Ee=C&&!!w.iridescenceMap,de=C&&!!w.iridescenceThicknessMap,xe=L&&!!w.sheenColorMap,Ue=L&&!!w.sheenRoughnessMap,Ne=!!w.specularMap,be=!!w.specularColorMap,Ge=!!w.specularIntensityMap,F=$&&!!w.transmissionMap,ge=$&&!!w.thicknessMap,Ae=!!w.gradientMap,Oe=!!w.alphaMap,ve=w.alphaTest>0,fe=!!w.alphaHash,ke=!!w.extensions,Ke=Ci;w.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ke=t.toneMapping);let gt={shaderID:we,shaderType:w.type,shaderName:w.name,vertexShader:We,fragmentShader:et,defines:w.defines,customVertexShaderID:Xe,customFragmentShaderID:he,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:le,batchingColor:le&&j._colorsTexture!==null,instancing:pe,instancingColor:pe&&j.instanceColor!==null,instancingMorph:pe&&j.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?t.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:gs,alphaToCoverage:!!w.alphaToCoverage,map:Te,matcap:Ie,envMap:A,envMapMode:A&&_e.mapping,envMapCubeUVHeight:se,aoMap:E,lightMap:b,bumpMap:B,normalMap:Y,displacementMap:f&&ie,emissiveMap:N,normalMapObjectSpace:Y&&w.normalMapType===jf,normalMapTangentSpace:Y&&w.normalMapType===Hu,metalnessMap:G,roughnessMap:re,anisotropy:J,anisotropyMap:q,clearcoat:_,clearcoatMap:me,clearcoatNormalMap:oe,clearcoatRoughnessMap:ye,dispersion:g,iridescence:C,iridescenceMap:Ee,iridescenceThicknessMap:de,sheen:L,sheenColorMap:xe,sheenRoughnessMap:Ue,specularMap:Ne,specularColorMap:be,specularIntensityMap:Ge,transmission:$,transmissionMap:F,thicknessMap:ge,gradientMap:Ae,opaque:w.transparent===!1&&w.blending===ps&&w.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ve,alphaHash:fe,combine:w.combine,mapUv:Te&&v(w.map.channel),aoMapUv:E&&v(w.aoMap.channel),lightMapUv:b&&v(w.lightMap.channel),bumpMapUv:B&&v(w.bumpMap.channel),normalMapUv:Y&&v(w.normalMap.channel),displacementMapUv:ie&&v(w.displacementMap.channel),emissiveMapUv:N&&v(w.emissiveMap.channel),metalnessMapUv:G&&v(w.metalnessMap.channel),roughnessMapUv:re&&v(w.roughnessMap.channel),anisotropyMapUv:q&&v(w.anisotropyMap.channel),clearcoatMapUv:me&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(w.sheenRoughnessMap.channel),specularMapUv:Ne&&v(w.specularMap.channel),specularColorMapUv:be&&v(w.specularColorMap.channel),specularIntensityMapUv:Ge&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:ge&&v(w.thicknessMap.channel),alphaMapUv:Oe&&v(w.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(Y||J),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!ue.attributes.uv&&(Te||Oe),fog:!!ce,useFog:w.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:j.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:Ye,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&k.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Te&&w.map.isVideoTexture===!0&&pt.getTransfer(w.map.colorSpace)===xt,decodeVideoTextureEmissive:N&&w.emissiveMap.isVideoTexture===!0&&pt.getTransfer(w.emissiveMap.colorSpace)===xt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rn,flipSided:w.side===tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let k in w.defines)S.push(k),S.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(I(S,w),T(S,w),S.push(t.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function I(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function T(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function M(w){let S=y[w.type],k;if(S){let K=ci[S];k=lp.clone(K.uniforms)}else k=w.uniforms;return k}function P(w,S){let k;for(let K=0,j=u.length;K<j;K++){let ce=u[K];if(ce.cacheKey===S){k=ce,++k.usedTimes;break}}return k===void 0&&(k=new Zx(t,S,w,r),u.push(k)),k}function R(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function U(w){l.remove(w)}function W(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:P,releaseProgram:R,releaseShaderCache:U,programs:u,dispose:W}}function Qx(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function eb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Np(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Pp(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(h,f,p,y,v,m){let d=t[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:y,renderOrder:h.renderOrder,z:v,group:m},t[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=y,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function a(h,f,p,y,v,m){let d=o(h,f,p,y,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):n.push(d)}function l(h,f,p,y,v,m){let d=o(h,f,p,y,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):n.unshift(d)}function c(h,f){n.length>1&&n.sort(h||eb),i.length>1&&i.sort(f||Np),s.length>1&&s.sort(f||Np)}function u(){for(let h=e,f=t.length;h<f;h++){let p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function tb(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;return r===void 0?(o=new Pp,t.set(i,[o])):s>=r.length?(o=new Pp,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function nb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new z,color:new st};break;case"SpotLight":n={position:new z,direction:new z,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new st,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new st,groundColor:new st};break;case"RectAreaLight":n={color:new st,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function ib(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var sb=0;function rb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ob(t){let e=new nb,n=ib(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new It,o=new It;function a(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,y=0,v=0,m=0,d=0,I=0,T=0,M=0,P=0,R=0,U=0;c.sort(rb);for(let w=0,S=c.length;w<S;w++){let k=c[w],K=k.color,j=k.intensity,ce=k.distance,ue=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=K.r*j,h+=K.g*j,f+=K.b*j;else if(k.isLightProbe){for(let ae=0;ae<9;ae++)i.probe[ae].addScaledVector(k.sh.coefficients[ae],j);U++}else if(k.isDirectionalLight){let ae=e.get(k);if(ae.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let _e=k.shadow,se=n.get(k);se.shadowIntensity=_e.intensity,se.shadowBias=_e.bias,se.shadowNormalBias=_e.normalBias,se.shadowRadius=_e.radius,se.shadowMapSize=_e.mapSize,i.directionalShadow[p]=se,i.directionalShadowMap[p]=ue,i.directionalShadowMatrix[p]=k.shadow.matrix,I++}i.directional[p]=ae,p++}else if(k.isSpotLight){let ae=e.get(k);ae.position.setFromMatrixPosition(k.matrixWorld),ae.color.copy(K).multiplyScalar(j),ae.distance=ce,ae.coneCos=Math.cos(k.angle),ae.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ae.decay=k.decay,i.spot[v]=ae;let _e=k.shadow;if(k.map&&(i.spotLightMap[P]=k.map,P++,_e.updateMatrices(k),k.castShadow&&R++),i.spotLightMatrix[v]=_e.matrix,k.castShadow){let se=n.get(k);se.shadowIntensity=_e.intensity,se.shadowBias=_e.bias,se.shadowNormalBias=_e.normalBias,se.shadowRadius=_e.radius,se.shadowMapSize=_e.mapSize,i.spotShadow[v]=se,i.spotShadowMap[v]=ue,M++}v++}else if(k.isRectAreaLight){let ae=e.get(k);ae.color.copy(K).multiplyScalar(j),ae.halfWidth.set(k.width*.5,0,0),ae.halfHeight.set(0,k.height*.5,0),i.rectArea[m]=ae,m++}else if(k.isPointLight){let ae=e.get(k);if(ae.color.copy(k.color).multiplyScalar(k.intensity),ae.distance=k.distance,ae.decay=k.decay,k.castShadow){let _e=k.shadow,se=n.get(k);se.shadowIntensity=_e.intensity,se.shadowBias=_e.bias,se.shadowNormalBias=_e.normalBias,se.shadowRadius=_e.radius,se.shadowMapSize=_e.mapSize,se.shadowCameraNear=_e.camera.near,se.shadowCameraFar=_e.camera.far,i.pointShadow[y]=se,i.pointShadowMap[y]=ue,i.pointShadowMatrix[y]=k.shadow.matrix,T++}i.point[y]=ae,y++}else if(k.isHemisphereLight){let ae=e.get(k);ae.skyColor.copy(k.color).multiplyScalar(j),ae.groundColor.copy(k.groundColor).multiplyScalar(j),i.hemi[d]=ae,d++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let W=i.hash;(W.directionalLength!==p||W.pointLength!==y||W.spotLength!==v||W.rectAreaLength!==m||W.hemiLength!==d||W.numDirectionalShadows!==I||W.numPointShadows!==T||W.numSpotShadows!==M||W.numSpotMaps!==P||W.numLightProbes!==U)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=y,i.hemi.length=d,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=I,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+P-R,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=U,W.directionalLength=p,W.pointLength=y,W.spotLength=v,W.rectAreaLength=m,W.hemiLength=d,W.numDirectionalShadows=I,W.numPointShadows=T,W.numSpotShadows=M,W.numSpotMaps=P,W.numLightProbes=U,i.version=sb++)}function l(c,u){let h=0,f=0,p=0,y=0,v=0,m=u.matrixWorldInverse;for(let d=0,I=c.length;d<I;d++){let T=c[d];if(T.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(T.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),y++}else if(T.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Ip(t){let e=new ob(t),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function o(u){i.push(u)}function a(){e.setup(n)}function l(u){e.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ab(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ip(t),e.set(s,[a])):r>=o.length?(a=new Ip(t),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:n,dispose:i}}var lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cb=`uniform sampler2D shadow_pass;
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
}`;function ub(t,e,n){let i=new dr,s=new Je,r=new Je,o=new vt,a=new Ka({depthPacking:Zf}),l=new Za,c={},u=n.maxTextureSize,h={[wi]:tn,[tn]:wi,[Rn]:Rn},f=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:lb,fragmentShader:cb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let y=new oi;y.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Zt(y,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let d=this.type;this.render=function(R,U,W){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let w=t.getRenderTarget(),S=t.getActiveCubeFace(),k=t.getActiveMipmapLevel(),K=t.state;K.setBlending(Ai),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let j=d!==ai&&this.type===ai,ce=d===ai&&this.type!==ai;for(let ue=0,ae=R.length;ue<ae;ue++){let _e=R[ue],se=_e.shadow;if(se===void 0){console.warn("THREE.WebGLShadowMap:",_e,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;s.copy(se.mapSize);let we=se.getFrameExtents();if(s.multiply(we),r.copy(se.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/we.x),s.x=r.x*we.x,se.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/we.y),s.y=r.y*we.y,se.mapSize.y=r.y)),se.map===null||j===!0||ce===!0){let Fe=this.type!==ai?{minFilter:An,magFilter:An}:{};se.map!==null&&se.map.dispose(),se.map=new ri(s.x,s.y,Fe),se.map.texture.name=_e.name+".shadowMap",se.camera.updateProjectionMatrix()}t.setRenderTarget(se.map),t.clear();let Re=se.getViewportCount();for(let Fe=0;Fe<Re;Fe++){let Ye=se.getViewport(Fe);o.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),K.viewport(o),se.updateMatrices(_e,Fe),i=se.getFrustum(),M(U,W,se.camera,_e,this.type)}se.isPointLightShadow!==!0&&this.type===ai&&I(se,W),se.needsUpdate=!1}d=this.type,m.needsUpdate=!1,t.setRenderTarget(w,S,k)};function I(R,U){let W=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ri(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(U,null,W,f,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(U,null,W,p,v,null)}function T(R,U,W,w){let S=null,k=W.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)S=k;else if(S=W.isPointLight===!0?l:a,t.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let K=S.uuid,j=U.uuid,ce=c[K];ce===void 0&&(ce={},c[K]=ce);let ue=ce[j];ue===void 0&&(ue=S.clone(),ce[j]=ue,U.addEventListener("dispose",P)),S=ue}if(S.visible=U.visible,S.wireframe=U.wireframe,w===ai?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:h[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,W.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let K=t.properties.get(S);K.light=W}return S}function M(R,U,W,w,S){if(R.visible===!1)return;if(R.layers.test(U.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===ai)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld);let j=e.update(R),ce=R.material;if(Array.isArray(ce)){let ue=j.groups;for(let ae=0,_e=ue.length;ae<_e;ae++){let se=ue[ae],we=ce[se.materialIndex];if(we&&we.visible){let Re=T(R,we,w,S);R.onBeforeShadow(t,R,U,W,j,Re,se),t.renderBufferDirect(W,null,j,Re,R,se),R.onAfterShadow(t,R,U,W,j,Re,se)}}}else if(ce.visible){let ue=T(R,ce,w,S);R.onBeforeShadow(t,R,U,W,j,ue,null),t.renderBufferDirect(W,null,j,ue,R,null),R.onAfterShadow(t,R,U,W,j,ue,null)}}let K=R.children;for(let j=0,ce=K.length;j<ce;j++)M(K[j],U,W,w,S)}function P(R){R.target.removeEventListener("dispose",P);for(let W in c){let w=c[W],S=R.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var hb={[cl]:ul,[hl]:pl,[dl]:ml,[ms]:fl,[ul]:cl,[pl]:hl,[ml]:dl,[fl]:ms};function db(t,e){function n(){let F=!1,ge=new vt,Ae=null,Oe=new vt(0,0,0,0);return{setMask:function(ve){Ae!==ve&&!F&&(t.colorMask(ve,ve,ve,ve),Ae=ve)},setLocked:function(ve){F=ve},setClear:function(ve,fe,ke,Ke,gt){gt===!0&&(ve*=Ke,fe*=Ke,ke*=Ke),ge.set(ve,fe,ke,Ke),Oe.equals(ge)===!1&&(t.clearColor(ve,fe,ke,Ke),Oe.copy(ge))},reset:function(){F=!1,Ae=null,Oe.set(-1,0,0,0)}}}function i(){let F=!1,ge=!1,Ae=null,Oe=null,ve=null;return{setReversed:function(fe){if(ge!==fe){let ke=e.get("EXT_clip_control");fe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ge=fe;let Ke=ve;ve=null,this.setClear(Ke)}},getReversed:function(){return ge},setTest:function(fe){fe?V(t.DEPTH_TEST):Z(t.DEPTH_TEST)},setMask:function(fe){Ae!==fe&&!F&&(t.depthMask(fe),Ae=fe)},setFunc:function(fe){if(ge&&(fe=hb[fe]),Oe!==fe){switch(fe){case cl:t.depthFunc(t.NEVER);break;case ul:t.depthFunc(t.ALWAYS);break;case hl:t.depthFunc(t.LESS);break;case ms:t.depthFunc(t.LEQUAL);break;case dl:t.depthFunc(t.EQUAL);break;case fl:t.depthFunc(t.GEQUAL);break;case pl:t.depthFunc(t.GREATER);break;case ml:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Oe=fe}},setLocked:function(fe){F=fe},setClear:function(fe){ve!==fe&&(ge&&(fe=1-fe),t.clearDepth(fe),ve=fe)},reset:function(){F=!1,Ae=null,Oe=null,ve=null,ge=!1}}}function s(){let F=!1,ge=null,Ae=null,Oe=null,ve=null,fe=null,ke=null,Ke=null,gt=null;return{setTest:function(ct){F||(ct?V(t.STENCIL_TEST):Z(t.STENCIL_TEST))},setMask:function(ct){ge!==ct&&!F&&(t.stencilMask(ct),ge=ct)},setFunc:function(ct,xn,bn){(Ae!==ct||Oe!==xn||ve!==bn)&&(t.stencilFunc(ct,xn,bn),Ae=ct,Oe=xn,ve=bn)},setOp:function(ct,xn,bn){(fe!==ct||ke!==xn||Ke!==bn)&&(t.stencilOp(ct,xn,bn),fe=ct,ke=xn,Ke=bn)},setLocked:function(ct){F=ct},setClear:function(ct){gt!==ct&&(t.clearStencil(ct),gt=ct)},reset:function(){F=!1,ge=null,Ae=null,Oe=null,ve=null,fe=null,ke=null,Ke=null,gt=null}}}let r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],y=null,v=!1,m=null,d=null,I=null,T=null,M=null,P=null,R=null,U=new st(0,0,0),W=0,w=!1,S=null,k=null,K=null,j=null,ce=null,ue=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ae=!1,_e=0,se=t.getParameter(t.VERSION);se.indexOf("WebGL")!==-1?(_e=parseFloat(/^WebGL (\d)/.exec(se)[1]),ae=_e>=1):se.indexOf("OpenGL ES")!==-1&&(_e=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),ae=_e>=2);let we=null,Re={},Fe=t.getParameter(t.SCISSOR_BOX),Ye=t.getParameter(t.VIEWPORT),We=new vt().fromArray(Fe),et=new vt().fromArray(Ye);function Xe(F,ge,Ae,Oe){let ve=new Uint8Array(4),fe=t.createTexture();t.bindTexture(F,fe),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ke=0;ke<Ae;ke++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(ge,0,t.RGBA,1,1,Oe,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(ge+ke,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return fe}let he={};he[t.TEXTURE_2D]=Xe(t.TEXTURE_2D,t.TEXTURE_2D,1),he[t.TEXTURE_CUBE_MAP]=Xe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[t.TEXTURE_2D_ARRAY]=Xe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),he[t.TEXTURE_3D]=Xe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(t.DEPTH_TEST),o.setFunc(ms),B(!1),Y(Cu),V(t.CULL_FACE),E(Ai);function V(F){u[F]!==!0&&(t.enable(F),u[F]=!0)}function Z(F){u[F]!==!1&&(t.disable(F),u[F]=!1)}function pe(F,ge){return h[F]!==ge?(t.bindFramebuffer(F,ge),h[F]=ge,F===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ge),F===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ge),!0):!1}function le(F,ge){let Ae=p,Oe=!1;if(F){Ae=f.get(ge),Ae===void 0&&(Ae=[],f.set(ge,Ae));let ve=F.textures;if(Ae.length!==ve.length||Ae[0]!==t.COLOR_ATTACHMENT0){for(let fe=0,ke=ve.length;fe<ke;fe++)Ae[fe]=t.COLOR_ATTACHMENT0+fe;Ae.length=ve.length,Oe=!0}}else Ae[0]!==t.BACK&&(Ae[0]=t.BACK,Oe=!0);Oe&&t.drawBuffers(Ae)}function Te(F){return y!==F?(t.useProgram(F),y=F,!0):!1}let Ie={[$i]:t.FUNC_ADD,[Mf]:t.FUNC_SUBTRACT,[Sf]:t.FUNC_REVERSE_SUBTRACT};Ie[Ef]=t.MIN,Ie[wf]=t.MAX;let A={[Tf]:t.ZERO,[Af]:t.ONE,[Cf]:t.SRC_COLOR,[Ba]:t.SRC_ALPHA,[Of]:t.SRC_ALPHA_SATURATE,[If]:t.DST_COLOR,[Nf]:t.DST_ALPHA,[Rf]:t.ONE_MINUS_SRC_COLOR,[Va]:t.ONE_MINUS_SRC_ALPHA,[Df]:t.ONE_MINUS_DST_COLOR,[Pf]:t.ONE_MINUS_DST_ALPHA,[Lf]:t.CONSTANT_COLOR,[Uf]:t.ONE_MINUS_CONSTANT_COLOR,[Ff]:t.CONSTANT_ALPHA,[kf]:t.ONE_MINUS_CONSTANT_ALPHA};function E(F,ge,Ae,Oe,ve,fe,ke,Ke,gt,ct){if(F===Ai){v===!0&&(Z(t.BLEND),v=!1);return}if(v===!1&&(V(t.BLEND),v=!0),F!==bf){if(F!==m||ct!==w){if((d!==$i||M!==$i)&&(t.blendEquation(t.FUNC_ADD),d=$i,M=$i),ct)switch(F){case ps:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Nu:t.blendFunc(t.ONE,t.ONE);break;case Pu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Iu:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ps:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Nu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Pu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}I=null,T=null,P=null,R=null,U.set(0,0,0),W=0,m=F,w=ct}return}ve=ve||ge,fe=fe||Ae,ke=ke||Oe,(ge!==d||ve!==M)&&(t.blendEquationSeparate(Ie[ge],Ie[ve]),d=ge,M=ve),(Ae!==I||Oe!==T||fe!==P||ke!==R)&&(t.blendFuncSeparate(A[Ae],A[Oe],A[fe],A[ke]),I=Ae,T=Oe,P=fe,R=ke),(Ke.equals(U)===!1||gt!==W)&&(t.blendColor(Ke.r,Ke.g,Ke.b,gt),U.copy(Ke),W=gt),m=F,w=!1}function b(F,ge){F.side===Rn?Z(t.CULL_FACE):V(t.CULL_FACE);let Ae=F.side===tn;ge&&(Ae=!Ae),B(Ae),F.blending===ps&&F.transparent===!1?E(Ai):E(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Oe=F.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),N(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?V(t.SAMPLE_ALPHA_TO_COVERAGE):Z(t.SAMPLE_ALPHA_TO_COVERAGE)}function B(F){S!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),S=F)}function Y(F){F!==vf?(V(t.CULL_FACE),F!==k&&(F===Cu?t.cullFace(t.BACK):F===xf?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Z(t.CULL_FACE),k=F}function ie(F){F!==K&&(ae&&t.lineWidth(F),K=F)}function N(F,ge,Ae){F?(V(t.POLYGON_OFFSET_FILL),(j!==ge||ce!==Ae)&&(t.polygonOffset(ge,Ae),j=ge,ce=Ae)):Z(t.POLYGON_OFFSET_FILL)}function G(F){F?V(t.SCISSOR_TEST):Z(t.SCISSOR_TEST)}function re(F){F===void 0&&(F=t.TEXTURE0+ue-1),we!==F&&(t.activeTexture(F),we=F)}function J(F,ge,Ae){Ae===void 0&&(we===null?Ae=t.TEXTURE0+ue-1:Ae=we);let Oe=Re[Ae];Oe===void 0&&(Oe={type:void 0,texture:void 0},Re[Ae]=Oe),(Oe.type!==F||Oe.texture!==ge)&&(we!==Ae&&(t.activeTexture(Ae),we=Ae),t.bindTexture(F,ge||he[F]),Oe.type=F,Oe.texture=ge)}function _(){let F=Re[we];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function g(){try{t.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function C(){try{t.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function L(){try{t.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{t.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{t.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{t.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{t.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{t.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{t.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{t.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xe(F){We.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),We.copy(F))}function Ue(F){et.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),et.copy(F))}function Ne(F,ge){let Ae=c.get(ge);Ae===void 0&&(Ae=new WeakMap,c.set(ge,Ae));let Oe=Ae.get(F);Oe===void 0&&(Oe=t.getUniformBlockIndex(ge,F.name),Ae.set(F,Oe))}function be(F,ge){let Oe=c.get(ge).get(F);l.get(ge)!==Oe&&(t.uniformBlockBinding(ge,Oe,F.__bindingPointIndex),l.set(ge,Oe))}function Ge(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},we=null,Re={},h={},f=new WeakMap,p=[],y=null,v=!1,m=null,d=null,I=null,T=null,M=null,P=null,R=null,U=new st(0,0,0),W=0,w=!1,S=null,k=null,K=null,j=null,ce=null,We.set(0,0,t.canvas.width,t.canvas.height),et.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:Z,bindFramebuffer:pe,drawBuffers:le,useProgram:Te,setBlending:E,setMaterial:b,setFlipSided:B,setCullFace:Y,setLineWidth:ie,setPolygonOffset:N,setScissorTest:G,activeTexture:re,bindTexture:J,unbindTexture:_,compressedTexImage2D:g,compressedTexImage3D:C,texImage2D:Ee,texImage3D:de,updateUBOMapping:Ne,uniformBlockBinding:be,texStorage2D:oe,texStorage3D:ye,texSubImage2D:L,texSubImage3D:$,compressedTexSubImage2D:q,compressedTexSubImage3D:me,scissor:xe,viewport:Ue,reset:Ge}}function fb(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(_,g){return p?new OffscreenCanvas(_,g):po("canvas")}function v(_,g,C){let L=1,$=J(_);if(($.width>C||$.height>C)&&(L=C/Math.max($.width,$.height)),L<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let q=Math.floor(L*$.width),me=Math.floor(L*$.height);h===void 0&&(h=y(q,me));let oe=g?y(q,me):h;return oe.width=q,oe.height=me,oe.getContext("2d").drawImage(_,0,0,q,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+me+")."),oe}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),_;return _}function m(_){return _.generateMipmaps}function d(_){t.generateMipmap(_)}function I(_){return _.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?t.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(_,g,C,L,$=!1){if(_!==null){if(t[_]!==void 0)return t[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let q=g;if(g===t.RED&&(C===t.FLOAT&&(q=t.R32F),C===t.HALF_FLOAT&&(q=t.R16F),C===t.UNSIGNED_BYTE&&(q=t.R8)),g===t.RED_INTEGER&&(C===t.UNSIGNED_BYTE&&(q=t.R8UI),C===t.UNSIGNED_SHORT&&(q=t.R16UI),C===t.UNSIGNED_INT&&(q=t.R32UI),C===t.BYTE&&(q=t.R8I),C===t.SHORT&&(q=t.R16I),C===t.INT&&(q=t.R32I)),g===t.RG&&(C===t.FLOAT&&(q=t.RG32F),C===t.HALF_FLOAT&&(q=t.RG16F),C===t.UNSIGNED_BYTE&&(q=t.RG8)),g===t.RG_INTEGER&&(C===t.UNSIGNED_BYTE&&(q=t.RG8UI),C===t.UNSIGNED_SHORT&&(q=t.RG16UI),C===t.UNSIGNED_INT&&(q=t.RG32UI),C===t.BYTE&&(q=t.RG8I),C===t.SHORT&&(q=t.RG16I),C===t.INT&&(q=t.RG32I)),g===t.RGB_INTEGER&&(C===t.UNSIGNED_BYTE&&(q=t.RGB8UI),C===t.UNSIGNED_SHORT&&(q=t.RGB16UI),C===t.UNSIGNED_INT&&(q=t.RGB32UI),C===t.BYTE&&(q=t.RGB8I),C===t.SHORT&&(q=t.RGB16I),C===t.INT&&(q=t.RGB32I)),g===t.RGBA_INTEGER&&(C===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),C===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),C===t.UNSIGNED_INT&&(q=t.RGBA32UI),C===t.BYTE&&(q=t.RGBA8I),C===t.SHORT&&(q=t.RGBA16I),C===t.INT&&(q=t.RGBA32I)),g===t.RGB&&(C===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),C===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),g===t.RGBA){let me=$?ho:pt.getTransfer(L);C===t.FLOAT&&(q=t.RGBA32F),C===t.HALF_FLOAT&&(q=t.RGBA16F),C===t.UNSIGNED_BYTE&&(q=me===xt?t.SRGB8_ALPHA8:t.RGBA8),C===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),C===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function M(_,g){let C;return _?g===null||g===Qi||g===_r?C=t.DEPTH24_STENCIL8:g===li?C=t.DEPTH32F_STENCIL8:g===mr&&(C=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Qi||g===_r?C=t.DEPTH_COMPONENT24:g===li?C=t.DEPTH_COMPONENT32F:g===mr&&(C=t.DEPTH_COMPONENT16),C}function P(_,g){return m(_)===!0||_.isFramebufferTexture&&_.minFilter!==An&&_.minFilter!==zn?Math.log2(Math.max(g.width,g.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?g.mipmaps.length:1}function R(_){let g=_.target;g.removeEventListener("dispose",R),W(g),g.isVideoTexture&&u.delete(g)}function U(_){let g=_.target;g.removeEventListener("dispose",U),S(g)}function W(_){let g=i.get(_);if(g.__webglInit===void 0)return;let C=_.source,L=f.get(C);if(L){let $=L[g.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(_),Object.keys(L).length===0&&f.delete(C)}i.remove(_)}function w(_){let g=i.get(_);t.deleteTexture(g.__webglTexture);let C=_.source,L=f.get(C);delete L[g.__cacheKey],o.memory.textures--}function S(_){let g=i.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),i.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(g.__webglFramebuffer[L]))for(let $=0;$<g.__webglFramebuffer[L].length;$++)t.deleteFramebuffer(g.__webglFramebuffer[L][$]);else t.deleteFramebuffer(g.__webglFramebuffer[L]);g.__webglDepthbuffer&&t.deleteRenderbuffer(g.__webglDepthbuffer[L])}else{if(Array.isArray(g.__webglFramebuffer))for(let L=0;L<g.__webglFramebuffer.length;L++)t.deleteFramebuffer(g.__webglFramebuffer[L]);else t.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&t.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&t.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let L=0;L<g.__webglColorRenderbuffer.length;L++)g.__webglColorRenderbuffer[L]&&t.deleteRenderbuffer(g.__webglColorRenderbuffer[L]);g.__webglDepthRenderbuffer&&t.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let C=_.textures;for(let L=0,$=C.length;L<$;L++){let q=i.get(C[L]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(C[L])}i.remove(_)}let k=0;function K(){k=0}function j(){let _=k;return _>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+s.maxTextures),k+=1,_}function ce(_){let g=[];return g.push(_.wrapS),g.push(_.wrapT),g.push(_.wrapR||0),g.push(_.magFilter),g.push(_.minFilter),g.push(_.anisotropy),g.push(_.internalFormat),g.push(_.format),g.push(_.type),g.push(_.generateMipmaps),g.push(_.premultiplyAlpha),g.push(_.flipY),g.push(_.unpackAlignment),g.push(_.colorSpace),g.join()}function ue(_,g){let C=i.get(_);if(_.isVideoTexture&&G(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&C.__version!==_.version){let L=_.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(C,_,g);return}}else _.isExternalTexture&&(C.__webglTexture=_.sourceTexture?_.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,C.__webglTexture,t.TEXTURE0+g)}function ae(_,g){let C=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&C.__version!==_.version){he(C,_,g);return}n.bindTexture(t.TEXTURE_2D_ARRAY,C.__webglTexture,t.TEXTURE0+g)}function _e(_,g){let C=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&C.__version!==_.version){he(C,_,g);return}n.bindTexture(t.TEXTURE_3D,C.__webglTexture,t.TEXTURE0+g)}function se(_,g){let C=i.get(_);if(_.version>0&&C.__version!==_.version){V(C,_,g);return}n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+g)}let we={[za]:t.REPEAT,[Wi]:t.CLAMP_TO_EDGE,[Ha]:t.MIRRORED_REPEAT},Re={[An]:t.NEAREST,[Yf]:t.NEAREST_MIPMAP_NEAREST,[Do]:t.NEAREST_MIPMAP_LINEAR,[zn]:t.LINEAR,[vl]:t.LINEAR_MIPMAP_NEAREST,[Ji]:t.LINEAR_MIPMAP_LINEAR},Fe={[Jf]:t.NEVER,[sp]:t.ALWAYS,[Qf]:t.LESS,[Gu]:t.LEQUAL,[ep]:t.EQUAL,[ip]:t.GEQUAL,[tp]:t.GREATER,[np]:t.NOTEQUAL};function Ye(_,g){if(g.type===li&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===zn||g.magFilter===vl||g.magFilter===Do||g.magFilter===Ji||g.minFilter===zn||g.minFilter===vl||g.minFilter===Do||g.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(_,t.TEXTURE_WRAP_S,we[g.wrapS]),t.texParameteri(_,t.TEXTURE_WRAP_T,we[g.wrapT]),(_===t.TEXTURE_3D||_===t.TEXTURE_2D_ARRAY)&&t.texParameteri(_,t.TEXTURE_WRAP_R,we[g.wrapR]),t.texParameteri(_,t.TEXTURE_MAG_FILTER,Re[g.magFilter]),t.texParameteri(_,t.TEXTURE_MIN_FILTER,Re[g.minFilter]),g.compareFunction&&(t.texParameteri(_,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(_,t.TEXTURE_COMPARE_FUNC,Fe[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===An||g.minFilter!==Do&&g.minFilter!==Ji||g.type===li&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");t.texParameterf(_,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function We(_,g){let C=!1;_.__webglInit===void 0&&(_.__webglInit=!0,g.addEventListener("dispose",R));let L=g.source,$=f.get(L);$===void 0&&($={},f.set(L,$));let q=ce(g);if(q!==_.__cacheKey){$[q]===void 0&&($[q]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,C=!0),$[q].usedTimes++;let me=$[_.__cacheKey];me!==void 0&&($[_.__cacheKey].usedTimes--,me.usedTimes===0&&w(g)),_.__cacheKey=q,_.__webglTexture=$[q].texture}return C}function et(_,g,C){return Math.floor(Math.floor(_/C)/g)}function Xe(_,g,C,L){let q=_.updateRanges;if(q.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,g.width,g.height,C,L,g.data);else{q.sort((de,xe)=>de.start-xe.start);let me=0;for(let de=1;de<q.length;de++){let xe=q[me],Ue=q[de],Ne=xe.start+xe.count,be=et(Ue.start,g.width,4),Ge=et(xe.start,g.width,4);Ue.start<=Ne+1&&be===Ge&&et(Ue.start+Ue.count-1,g.width,4)===be?xe.count=Math.max(xe.count,Ue.start+Ue.count-xe.start):(++me,q[me]=Ue)}q.length=me+1;let oe=t.getParameter(t.UNPACK_ROW_LENGTH),ye=t.getParameter(t.UNPACK_SKIP_PIXELS),Ee=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,g.width);for(let de=0,xe=q.length;de<xe;de++){let Ue=q[de],Ne=Math.floor(Ue.start/4),be=Math.ceil(Ue.count/4),Ge=Ne%g.width,F=Math.floor(Ne/g.width),ge=be,Ae=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(t.UNPACK_SKIP_ROWS,F),n.texSubImage2D(t.TEXTURE_2D,0,Ge,F,ge,Ae,C,L,g.data)}_.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,oe),t.pixelStorei(t.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ee)}}function he(_,g,C){let L=t.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(L=t.TEXTURE_2D_ARRAY),g.isData3DTexture&&(L=t.TEXTURE_3D);let $=We(_,g),q=g.source;n.bindTexture(L,_.__webglTexture,t.TEXTURE0+C);let me=i.get(q);if(q.version!==me.__version||$===!0){n.activeTexture(t.TEXTURE0+C);let oe=pt.getPrimaries(pt.workingColorSpace),ye=g.colorSpace===Ri?null:pt.getPrimaries(g.colorSpace),Ee=g.colorSpace===Ri||oe===ye?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let de=v(g.image,!1,s.maxTextureSize);de=re(g,de);let xe=r.convert(g.format,g.colorSpace),Ue=r.convert(g.type),Ne=T(g.internalFormat,xe,Ue,g.colorSpace,g.isVideoTexture);Ye(L,g);let be,Ge=g.mipmaps,F=g.isVideoTexture!==!0,ge=me.__version===void 0||$===!0,Ae=q.dataReady,Oe=P(g,de);if(g.isDepthTexture)Ne=M(g.format===yr,g.type),ge&&(F?n.texStorage2D(t.TEXTURE_2D,1,Ne,de.width,de.height):n.texImage2D(t.TEXTURE_2D,0,Ne,de.width,de.height,0,xe,Ue,null));else if(g.isDataTexture)if(Ge.length>0){F&&ge&&n.texStorage2D(t.TEXTURE_2D,Oe,Ne,Ge[0].width,Ge[0].height);for(let ve=0,fe=Ge.length;ve<fe;ve++)be=Ge[ve],F?Ae&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,be.width,be.height,xe,Ue,be.data):n.texImage2D(t.TEXTURE_2D,ve,Ne,be.width,be.height,0,xe,Ue,be.data);g.generateMipmaps=!1}else F?(ge&&n.texStorage2D(t.TEXTURE_2D,Oe,Ne,de.width,de.height),Ae&&Xe(g,de,xe,Ue)):n.texImage2D(t.TEXTURE_2D,0,Ne,de.width,de.height,0,xe,Ue,de.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){F&&ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,Ne,Ge[0].width,Ge[0].height,de.depth);for(let ve=0,fe=Ge.length;ve<fe;ve++)if(be=Ge[ve],g.format!==Nn)if(xe!==null)if(F){if(Ae)if(g.layerUpdates.size>0){let ke=ju(be.width,be.height,g.format,g.type);for(let Ke of g.layerUpdates){let gt=be.data.subarray(Ke*ke/be.data.BYTES_PER_ELEMENT,(Ke+1)*ke/be.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,Ke,be.width,be.height,1,xe,gt)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,be.width,be.height,de.depth,xe,be.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ve,Ne,be.width,be.height,de.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Ae&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,be.width,be.height,de.depth,xe,Ue,be.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ve,Ne,be.width,be.height,de.depth,0,xe,Ue,be.data)}else{F&&ge&&n.texStorage2D(t.TEXTURE_2D,Oe,Ne,Ge[0].width,Ge[0].height);for(let ve=0,fe=Ge.length;ve<fe;ve++)be=Ge[ve],g.format!==Nn?xe!==null?F?Ae&&n.compressedTexSubImage2D(t.TEXTURE_2D,ve,0,0,be.width,be.height,xe,be.data):n.compressedTexImage2D(t.TEXTURE_2D,ve,Ne,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Ae&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,be.width,be.height,xe,Ue,be.data):n.texImage2D(t.TEXTURE_2D,ve,Ne,be.width,be.height,0,xe,Ue,be.data)}else if(g.isDataArrayTexture)if(F){if(ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,Ne,de.width,de.height,de.depth),Ae)if(g.layerUpdates.size>0){let ve=ju(de.width,de.height,g.format,g.type);for(let fe of g.layerUpdates){let ke=de.data.subarray(fe*ve/de.data.BYTES_PER_ELEMENT,(fe+1)*ve/de.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,fe,de.width,de.height,1,xe,Ue,ke)}g.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,xe,Ue,de.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ne,de.width,de.height,de.depth,0,xe,Ue,de.data);else if(g.isData3DTexture)F?(ge&&n.texStorage3D(t.TEXTURE_3D,Oe,Ne,de.width,de.height,de.depth),Ae&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,xe,Ue,de.data)):n.texImage3D(t.TEXTURE_3D,0,Ne,de.width,de.height,de.depth,0,xe,Ue,de.data);else if(g.isFramebufferTexture){if(ge)if(F)n.texStorage2D(t.TEXTURE_2D,Oe,Ne,de.width,de.height);else{let ve=de.width,fe=de.height;for(let ke=0;ke<Oe;ke++)n.texImage2D(t.TEXTURE_2D,ke,Ne,ve,fe,0,xe,Ue,null),ve>>=1,fe>>=1}}else if(Ge.length>0){if(F&&ge){let ve=J(Ge[0]);n.texStorage2D(t.TEXTURE_2D,Oe,Ne,ve.width,ve.height)}for(let ve=0,fe=Ge.length;ve<fe;ve++)be=Ge[ve],F?Ae&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,xe,Ue,be):n.texImage2D(t.TEXTURE_2D,ve,Ne,xe,Ue,be);g.generateMipmaps=!1}else if(F){if(ge){let ve=J(de);n.texStorage2D(t.TEXTURE_2D,Oe,Ne,ve.width,ve.height)}Ae&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,xe,Ue,de)}else n.texImage2D(t.TEXTURE_2D,0,Ne,xe,Ue,de);m(g)&&d(L),me.__version=q.version,g.onUpdate&&g.onUpdate(g)}_.__version=g.version}function V(_,g,C){if(g.image.length!==6)return;let L=We(_,g),$=g.source;n.bindTexture(t.TEXTURE_CUBE_MAP,_.__webglTexture,t.TEXTURE0+C);let q=i.get($);if($.version!==q.__version||L===!0){n.activeTexture(t.TEXTURE0+C);let me=pt.getPrimaries(pt.workingColorSpace),oe=g.colorSpace===Ri?null:pt.getPrimaries(g.colorSpace),ye=g.colorSpace===Ri||me===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ee=g.isCompressedTexture||g.image[0].isCompressedTexture,de=g.image[0]&&g.image[0].isDataTexture,xe=[];for(let fe=0;fe<6;fe++)!Ee&&!de?xe[fe]=v(g.image[fe],!0,s.maxCubemapSize):xe[fe]=de?g.image[fe].image:g.image[fe],xe[fe]=re(g,xe[fe]);let Ue=xe[0],Ne=r.convert(g.format,g.colorSpace),be=r.convert(g.type),Ge=T(g.internalFormat,Ne,be,g.colorSpace),F=g.isVideoTexture!==!0,ge=q.__version===void 0||L===!0,Ae=$.dataReady,Oe=P(g,Ue);Ye(t.TEXTURE_CUBE_MAP,g);let ve;if(Ee){F&&ge&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Oe,Ge,Ue.width,Ue.height);for(let fe=0;fe<6;fe++){ve=xe[fe].mipmaps;for(let ke=0;ke<ve.length;ke++){let Ke=ve[ke];g.format!==Nn?Ne!==null?F?Ae&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,Ke.width,Ke.height,Ne,Ke.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,Ge,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,Ke.width,Ke.height,Ne,be,Ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,Ge,Ke.width,Ke.height,0,Ne,be,Ke.data)}}}else{if(ve=g.mipmaps,F&&ge){ve.length>0&&Oe++;let fe=J(xe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Oe,Ge,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(de){F?Ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,xe[fe].width,xe[fe].height,Ne,be,xe[fe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ge,xe[fe].width,xe[fe].height,0,Ne,be,xe[fe].data);for(let ke=0;ke<ve.length;ke++){let gt=ve[ke].image[fe].image;F?Ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,gt.width,gt.height,Ne,be,gt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,Ge,gt.width,gt.height,0,Ne,be,gt.data)}}else{F?Ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ne,be,xe[fe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ge,Ne,be,xe[fe]);for(let ke=0;ke<ve.length;ke++){let Ke=ve[ke];F?Ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,Ne,be,Ke.image[fe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,Ge,Ne,be,Ke.image[fe])}}}m(g)&&d(t.TEXTURE_CUBE_MAP),q.__version=$.version,g.onUpdate&&g.onUpdate(g)}_.__version=g.version}function Z(_,g,C,L,$,q){let me=r.convert(C.format,C.colorSpace),oe=r.convert(C.type),ye=T(C.internalFormat,me,oe,C.colorSpace),Ee=i.get(g),de=i.get(C);if(de.__renderTarget=g,!Ee.__hasExternalTextures){let xe=Math.max(1,g.width>>q),Ue=Math.max(1,g.height>>q);$===t.TEXTURE_3D||$===t.TEXTURE_2D_ARRAY?n.texImage3D($,q,ye,xe,Ue,g.depth,0,me,oe,null):n.texImage2D($,q,ye,xe,Ue,0,me,oe,null)}n.bindFramebuffer(t.FRAMEBUFFER,_),N(g)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,L,$,de.__webglTexture,0,ie(g)):($===t.TEXTURE_2D||$>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,L,$,de.__webglTexture,q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function pe(_,g,C){if(t.bindRenderbuffer(t.RENDERBUFFER,_),g.depthBuffer){let L=g.depthTexture,$=L&&L.isDepthTexture?L.type:null,q=M(g.stencilBuffer,$),me=g.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=ie(g);N(g)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,oe,q,g.width,g.height):C?t.renderbufferStorageMultisample(t.RENDERBUFFER,oe,q,g.width,g.height):t.renderbufferStorage(t.RENDERBUFFER,q,g.width,g.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,me,t.RENDERBUFFER,_)}else{let L=g.textures;for(let $=0;$<L.length;$++){let q=L[$],me=r.convert(q.format,q.colorSpace),oe=r.convert(q.type),ye=T(q.internalFormat,me,oe,q.colorSpace),Ee=ie(g);C&&N(g)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ee,ye,g.width,g.height):N(g)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ee,ye,g.width,g.height):t.renderbufferStorage(t.RENDERBUFFER,ye,g.width,g.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function le(_,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,_),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=i.get(g.depthTexture);L.__renderTarget=g,(!L.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),ue(g.depthTexture,0);let $=L.__webglTexture,q=ie(g);if(g.depthTexture.format===rr)N(g)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,$,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,$,0);else if(g.depthTexture.format===yr)N(g)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,$,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Te(_){let g=i.get(_),C=_.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==_.depthTexture){let L=_.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),L){let $=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,L.removeEventListener("dispose",$)};L.addEventListener("dispose",$),g.__depthDisposeCallback=$}g.__boundDepthTexture=L}if(_.depthTexture&&!g.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");let L=_.texture.mipmaps;L&&L.length>0?le(g.__webglFramebuffer[0],_):le(g.__webglFramebuffer,_)}else if(C){g.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(n.bindFramebuffer(t.FRAMEBUFFER,g.__webglFramebuffer[L]),g.__webglDepthbuffer[L]===void 0)g.__webglDepthbuffer[L]=t.createRenderbuffer(),pe(g.__webglDepthbuffer[L],_,!1);else{let $=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer[L];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,q)}}else{let L=_.texture.mipmaps;if(L&&L.length>0?n.bindFramebuffer(t.FRAMEBUFFER,g.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=t.createRenderbuffer(),pe(g.__webglDepthbuffer,_,!1);else{let $=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,$,t.RENDERBUFFER,q)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ie(_,g,C){let L=i.get(_);g!==void 0&&Z(L.__webglFramebuffer,_,_.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),C!==void 0&&Te(_)}function A(_){let g=_.texture,C=i.get(_),L=i.get(g);_.addEventListener("dispose",U);let $=_.textures,q=_.isWebGLCubeRenderTarget===!0,me=$.length>1;if(me||(L.__webglTexture===void 0&&(L.__webglTexture=t.createTexture()),L.__version=g.version,o.memory.textures++),q){C.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(g.mipmaps&&g.mipmaps.length>0){C.__webglFramebuffer[oe]=[];for(let ye=0;ye<g.mipmaps.length;ye++)C.__webglFramebuffer[oe][ye]=t.createFramebuffer()}else C.__webglFramebuffer[oe]=t.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){C.__webglFramebuffer=[];for(let oe=0;oe<g.mipmaps.length;oe++)C.__webglFramebuffer[oe]=t.createFramebuffer()}else C.__webglFramebuffer=t.createFramebuffer();if(me)for(let oe=0,ye=$.length;oe<ye;oe++){let Ee=i.get($[oe]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=t.createTexture(),o.memory.textures++)}if(_.samples>0&&N(_)===!1){C.__webglMultisampledFramebuffer=t.createFramebuffer(),C.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let oe=0;oe<$.length;oe++){let ye=$[oe];C.__webglColorRenderbuffer[oe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,C.__webglColorRenderbuffer[oe]);let Ee=r.convert(ye.format,ye.colorSpace),de=r.convert(ye.type),xe=T(ye.internalFormat,Ee,de,ye.colorSpace,_.isXRRenderTarget===!0),Ue=ie(_);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ue,xe,_.width,_.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.RENDERBUFFER,C.__webglColorRenderbuffer[oe])}t.bindRenderbuffer(t.RENDERBUFFER,null),_.depthBuffer&&(C.__webglDepthRenderbuffer=t.createRenderbuffer(),pe(C.__webglDepthRenderbuffer,_,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture),Ye(t.TEXTURE_CUBE_MAP,g);for(let oe=0;oe<6;oe++)if(g.mipmaps&&g.mipmaps.length>0)for(let ye=0;ye<g.mipmaps.length;ye++)Z(C.__webglFramebuffer[oe][ye],_,g,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ye);else Z(C.__webglFramebuffer[oe],_,g,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(g)&&d(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(me){for(let oe=0,ye=$.length;oe<ye;oe++){let Ee=$[oe],de=i.get(Ee),xe=t.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(xe=_.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(xe,de.__webglTexture),Ye(xe,Ee),Z(C.__webglFramebuffer,_,Ee,t.COLOR_ATTACHMENT0+oe,xe,0),m(Ee)&&d(xe)}n.unbindTexture()}else{let oe=t.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(oe=_.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,L.__webglTexture),Ye(oe,g),g.mipmaps&&g.mipmaps.length>0)for(let ye=0;ye<g.mipmaps.length;ye++)Z(C.__webglFramebuffer[ye],_,g,t.COLOR_ATTACHMENT0,oe,ye);else Z(C.__webglFramebuffer,_,g,t.COLOR_ATTACHMENT0,oe,0);m(g)&&d(oe),n.unbindTexture()}_.depthBuffer&&Te(_)}function E(_){let g=_.textures;for(let C=0,L=g.length;C<L;C++){let $=g[C];if(m($)){let q=I(_),me=i.get($).__webglTexture;n.bindTexture(q,me),d(q),n.unbindTexture()}}}let b=[],B=[];function Y(_){if(_.samples>0){if(N(_)===!1){let g=_.textures,C=_.width,L=_.height,$=t.COLOR_BUFFER_BIT,q=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=i.get(_),oe=g.length>1;if(oe)for(let Ee=0;Ee<g.length;Ee++)n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);let ye=_.texture.mipmaps;ye&&ye.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ee=0;Ee<g.length;Ee++){if(_.resolveDepthBuffer&&(_.depthBuffer&&($|=t.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&($|=t.STENCIL_BUFFER_BIT)),oe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,me.__webglColorRenderbuffer[Ee]);let de=i.get(g[Ee]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,de,0)}t.blitFramebuffer(0,0,C,L,0,0,C,L,$,t.NEAREST),l===!0&&(b.length=0,B.length=0,b.push(t.COLOR_ATTACHMENT0+Ee),_.depthBuffer&&_.resolveDepthBuffer===!1&&(b.push(q),B.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,B)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,b))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),oe)for(let Ee=0;Ee<g.length;Ee++){n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.RENDERBUFFER,me.__webglColorRenderbuffer[Ee]);let de=i.get(g[Ee]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.TEXTURE_2D,de,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&l){let g=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[g])}}}function ie(_){return Math.min(s.maxSamples,_.samples)}function N(_){let g=i.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function G(_){let g=o.render.frame;u.get(_)!==g&&(u.set(_,g),_.update())}function re(_,g){let C=_.colorSpace,L=_.format,$=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||C!==gs&&C!==Ri&&(pt.getTransfer(C)===xt?(L!==Nn||$!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),g}function J(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=K,this.setTexture2D=ue,this.setTexture2DArray=ae,this.setTexture3D=_e,this.setTextureCube=se,this.rebindTextures=Ie,this.setupRenderTarget=A,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=N}function pb(t,e){function n(i,s=Ri){let r,o=pt.getTransfer(s);if(i===$n)return t.UNSIGNED_BYTE;if(i===bl)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Fu)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ou)return t.BYTE;if(i===Lu)return t.SHORT;if(i===mr)return t.UNSIGNED_SHORT;if(i===xl)return t.INT;if(i===Qi)return t.UNSIGNED_INT;if(i===li)return t.FLOAT;if(i===gr)return t.HALF_FLOAT;if(i===ku)return t.ALPHA;if(i===Bu)return t.RGB;if(i===Nn)return t.RGBA;if(i===rr)return t.DEPTH_COMPONENT;if(i===yr)return t.DEPTH_STENCIL;if(i===Vu)return t.RED;if(i===Sl)return t.RED_INTEGER;if(i===zu)return t.RG;if(i===El)return t.RG_INTEGER;if(i===wl)return t.RGBA_INTEGER;if(i===Oo||i===Lo||i===Uo||i===Fo)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===Al||i===Cl||i===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Pl||i===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nl||i===Pl)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Il)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dl||i===Ol||i===Ll||i===Ul||i===Fl||i===kl||i===Bl||i===Vl||i===zl||i===Hl||i===Gl||i===Wl||i===$l||i===Xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ul)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ql||i===Yl||i===Kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ql)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zl||i===jl||i===Jl||i===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new So(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Wn({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Zt(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends si{constructor(e,n){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,y=null,v=typeof XRWebGLBinding<"u",m=new uh,d={},I=n.getContextAttributes(),T=null,M=null,P=[],R=[],U=new Je,W=null,w=new Wt;w.viewport=new vt;let S=new Wt;S.viewport=new vt;let k=[w,S],K=new al,j=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let V=P[he];return V===void 0&&(V=new hr,P[he]=V),V.getTargetRaySpace()},this.getControllerGrip=function(he){let V=P[he];return V===void 0&&(V=new hr,P[he]=V),V.getGripSpace()},this.getHand=function(he){let V=P[he];return V===void 0&&(V=new hr,P[he]=V),V.getHandSpace()};function ue(he){let V=R.indexOf(he.inputSource);if(V===-1)return;let Z=P[V];Z!==void 0&&(Z.update(he.inputSource,he.frame,c||o),Z.dispatchEvent({type:he.type,data:he.inputSource}))}function ae(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",ae),s.removeEventListener("inputsourceschange",_e);for(let he=0;he<P.length;he++){let V=R[he];V!==null&&(R[he]=null,P[he].disconnect(V))}j=null,ce=null,m.reset();for(let he in d)delete d[he];e.setRenderTarget(T),p=null,f=null,h=null,s=null,M=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(W),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){r=he,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){a=he,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(he){c=he},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,n)),h},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(he){if(s=he,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",ae),s.addEventListener("inputsourceschange",_e),I.xrCompatible!==!0&&await n.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(U),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,pe=null,le=null;I.depth&&(le=I.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Z=I.stencil?yr:rr,pe=I.stencil?_r:Qi);let Te={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ri(f.textureWidth,f.textureHeight,{format:Nn,type:$n,depthTexture:new Mo(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,Z),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ri(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function _e(he){for(let V=0;V<he.removed.length;V++){let Z=he.removed[V],pe=R.indexOf(Z);pe>=0&&(R[pe]=null,P[pe].disconnect(Z))}for(let V=0;V<he.added.length;V++){let Z=he.added[V],pe=R.indexOf(Z);if(pe===-1){for(let Te=0;Te<P.length;Te++)if(Te>=R.length){R.push(Z),pe=Te;break}else if(R[Te]===null){R[Te]=Z,pe=Te;break}if(pe===-1)break}let le=P[pe];le&&le.connect(Z)}}let se=new z,we=new z;function Re(he,V,Z){se.setFromMatrixPosition(V.matrixWorld),we.setFromMatrixPosition(Z.matrixWorld);let pe=se.distanceTo(we),le=V.projectionMatrix.elements,Te=Z.projectionMatrix.elements,Ie=le[14]/(le[10]-1),A=le[14]/(le[10]+1),E=(le[9]+1)/le[5],b=(le[9]-1)/le[5],B=(le[8]-1)/le[0],Y=(Te[8]+1)/Te[0],ie=Ie*B,N=Ie*Y,G=pe/(-B+Y),re=G*-B;if(V.matrixWorld.decompose(he.position,he.quaternion,he.scale),he.translateX(re),he.translateZ(G),he.matrixWorld.compose(he.position,he.quaternion,he.scale),he.matrixWorldInverse.copy(he.matrixWorld).invert(),le[10]===-1)he.projectionMatrix.copy(V.projectionMatrix),he.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let J=Ie+G,_=A+G,g=ie-re,C=N+(pe-re),L=E*A/_*J,$=b*A/_*J;he.projectionMatrix.makePerspective(g,C,L,$,J,_),he.projectionMatrixInverse.copy(he.projectionMatrix).invert()}}function Fe(he,V){V===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(V.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(s===null)return;let V=he.near,Z=he.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),K.near=S.near=w.near=V,K.far=S.far=w.far=Z,(j!==K.near||ce!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),j=K.near,ce=K.far),K.layers.mask=he.layers.mask|6,w.layers.mask=K.layers.mask&3,S.layers.mask=K.layers.mask&5;let pe=he.parent,le=K.cameras;Fe(K,pe);for(let Te=0;Te<le.length;Te++)Fe(le[Te],pe);le.length===2?Re(K,w,S):K.projectionMatrix.copy(w.projectionMatrix),Ye(he,K,pe)};function Ye(he,V,Z){Z===null?he.matrix.copy(V.matrixWorld):(he.matrix.copy(Z.matrixWorld),he.matrix.invert(),he.matrix.multiply(V.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(V.projectionMatrix),he.projectionMatrixInverse.copy(V.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=or*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(he){l=he,f!==null&&(f.fixedFoveation=he),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=he)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(he){return d[he]};let We=null;function et(he,V){if(u=V.getViewerPose(c||o),y=V,u!==null){let Z=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let pe=!1;Z.length!==K.cameras.length&&(K.cameras.length=0,pe=!0);for(let A=0;A<Z.length;A++){let E=Z[A],b=null;if(p!==null)b=p.getViewport(E);else{let Y=h.getViewSubImage(f,E);b=Y.viewport,A===0&&(e.setRenderTargetTextures(M,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(M))}let B=k[A];B===void 0&&(B=new Wt,B.layers.enable(A),B.viewport=new vt,k[A]=B),B.matrix.fromArray(E.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(E.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(b.x,b.y,b.width,b.height),A===0&&(K.matrix.copy(B.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),pe===!0&&K.cameras.push(B)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let A=h.getDepthInformation(Z[0]);A&&A.isValid&&A.texture&&m.init(A,s.renderState)}if(le&&le.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let A=0;A<Z.length;A++){let E=Z[A].camera;if(E){let b=d[E];b||(b=new So,d[E]=b);let B=h.getCameraImage(E);b.sourceTexture=B}}}}for(let Z=0;Z<P.length;Z++){let pe=R[Z],le=P[Z];pe!==null&&le!==void 0&&le.update(pe,V,c||o)}We&&We(he,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),y=null}let Xe=new Dp;Xe.setAnimationLoop(et),this.setAnimationLoop=function(he){We=he},this.dispose=function(){}}},ws=new Gn,_b=new It;function yb(t,e){function n(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Yu(t)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,I,T,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),y(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,I,T):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,n(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===tn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,n(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===tn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,n(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,n(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let I=e.get(d),T=I.envMap,M=I.envMapRotation;T&&(m.envMap.value=T,ws.copy(M),ws.x*=-1,ws.y*=-1,ws.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(ws)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,I,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*I,m.scale.value=T*.5,d.map&&(m.map.value=d.map,n(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,n(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,n(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,I){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=I.texture,m.transmissionSamplerSize.value.set(I.width,I.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let I=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(I.matrixWorld),m.nearDistance.value=I.shadow.camera.near,m.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vb(t,e,n,i){let s={},r={},o=[],a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(I,T){let M=T.program;i.uniformBlockBinding(I,M)}function c(I,T){let M=s[I.id];M===void 0&&(y(I),M=u(I),s[I.id]=M,I.addEventListener("dispose",m));let P=T.program;i.updateUBOMapping(I,P);let R=e.render.frame;r[I.id]!==R&&(f(I),r[I.id]=R)}function u(I){let T=h();I.__bindingPointIndex=T;let M=t.createBuffer(),P=I.__size,R=I.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,P,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,T,M),M}function h(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let T=s[I.id],M=I.uniforms,P=I.__cache;t.bindBuffer(t.UNIFORM_BUFFER,T);for(let R=0,U=M.length;R<U;R++){let W=Array.isArray(M[R])?M[R]:[M[R]];for(let w=0,S=W.length;w<S;w++){let k=W[w];if(p(k,R,w,P)===!0){let K=k.__offset,j=Array.isArray(k.value)?k.value:[k.value],ce=0;for(let ue=0;ue<j.length;ue++){let ae=j[ue],_e=v(ae);typeof ae=="number"||typeof ae=="boolean"?(k.__data[0]=ae,t.bufferSubData(t.UNIFORM_BUFFER,K+ce,k.__data)):ae.isMatrix3?(k.__data[0]=ae.elements[0],k.__data[1]=ae.elements[1],k.__data[2]=ae.elements[2],k.__data[3]=0,k.__data[4]=ae.elements[3],k.__data[5]=ae.elements[4],k.__data[6]=ae.elements[5],k.__data[7]=0,k.__data[8]=ae.elements[6],k.__data[9]=ae.elements[7],k.__data[10]=ae.elements[8],k.__data[11]=0):(ae.toArray(k.__data,ce),ce+=_e.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,K,k.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(I,T,M,P){let R=I.value,U=T+"_"+M;if(P[U]===void 0)return typeof R=="number"||typeof R=="boolean"?P[U]=R:P[U]=R.clone(),!0;{let W=P[U];if(typeof R=="number"||typeof R=="boolean"){if(W!==R)return P[U]=R,!0}else if(W.equals(R)===!1)return W.copy(R),!0}return!1}function y(I){let T=I.uniforms,M=0,P=16;for(let U=0,W=T.length;U<W;U++){let w=Array.isArray(T[U])?T[U]:[T[U]];for(let S=0,k=w.length;S<k;S++){let K=w[S],j=Array.isArray(K.value)?K.value:[K.value];for(let ce=0,ue=j.length;ce<ue;ce++){let ae=j[ce],_e=v(ae),se=M%P,we=se%_e.boundary,Re=se+we;M+=we,Re!==0&&P-Re<_e.storage&&(M+=P-Re),K.__data=new Float32Array(_e.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=M,M+=_e.storage}}}let R=M%P;return R>0&&(M+=P-R),I.__size=M,I.__cache={},this}function v(I){let T={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(T.boundary=4,T.storage=4):I.isVector2?(T.boundary=8,T.storage=8):I.isVector3||I.isColor?(T.boundary=16,T.storage=12):I.isVector4?(T.boundary=16,T.storage=16):I.isMatrix3?(T.boundary=48,T.storage=48):I.isMatrix4?(T.boundary=64,T.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),T}function m(I){let T=I.target;T.removeEventListener("dispose",m);let M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),t.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let I in s)t.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var sc=class{constructor(e={}){let{canvas:n=rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let y=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,I=[],T=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,P=!1;this._outputColorSpace=yn;let R=0,U=0,W=null,w=-1,S=null,k=new vt,K=new vt,j=null,ce=new st(0),ue=0,ae=n.width,_e=n.height,se=1,we=null,Re=null,Fe=new vt(0,0,ae,_e),Ye=new vt(0,0,ae,_e),We=!1,et=new dr,Xe=!1,he=!1,V=new It,Z=new z,pe=new vt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ie(){return W===null?se:1}let A=i;function E(x,X){return n.getContext(x,X)}try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",Ae,!1),n.addEventListener("webglcontextrestored",Oe,!1),n.addEventListener("webglcontextcreationerror",ve,!1),A===null){let X="webgl2";if(A=E(X,x),A===null)throw E(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let b,B,Y,ie,N,G,re,J,_,g,C,L,$,q,me,oe,ye,Ee,de,xe,Ue,Ne,be,Ge;function F(){b=new Fv(A),b.init(),Ne=new pb(A,b),B=new Nv(A,b,e,Ne),Y=new db(A,b),B.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),ie=new Vv(A),N=new Qx,G=new fb(A,b,Y,N,B,Ne,ie),re=new Iv(M),J=new Uv(M),_=new X_(A),be=new Cv(A,_),g=new kv(A,_,ie,be),C=new Hv(A,g,_,ie),de=new zv(A,B,G),oe=new Pv(N),L=new Jx(M,re,J,b,B,be,oe),$=new yb(M,N),q=new tb,me=new ab(b),Ee=new Av(M,re,J,Y,C,p,l),ye=new ub(M,C,B),Ge=new vb(A,ie,B,Y),xe=new Rv(A,b,ie),Ue=new Bv(A,b,ie),ie.programs=L.programs,M.capabilities=B,M.extensions=b,M.properties=N,M.renderLists=q,M.shadowMap=ye,M.state=Y,M.info=ie}F();let ge=new hh(M,A);this.xr=ge,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let x=b.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=b.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(x){x!==void 0&&(se=x,this.setSize(ae,_e,!1))},this.getSize=function(x){return x.set(ae,_e)},this.setSize=function(x,X,ee=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=x,_e=X,n.width=Math.floor(x*se),n.height=Math.floor(X*se),ee===!0&&(n.style.width=x+"px",n.style.height=X+"px"),this.setViewport(0,0,x,X)},this.getDrawingBufferSize=function(x){return x.set(ae*se,_e*se).floor()},this.setDrawingBufferSize=function(x,X,ee){ae=x,_e=X,se=ee,n.width=Math.floor(x*ee),n.height=Math.floor(X*ee),this.setViewport(0,0,x,X)},this.getCurrentViewport=function(x){return x.copy(k)},this.getViewport=function(x){return x.copy(Fe)},this.setViewport=function(x,X,ee,Q){x.isVector4?Fe.set(x.x,x.y,x.z,x.w):Fe.set(x,X,ee,Q),Y.viewport(k.copy(Fe).multiplyScalar(se).round())},this.getScissor=function(x){return x.copy(Ye)},this.setScissor=function(x,X,ee,Q){x.isVector4?Ye.set(x.x,x.y,x.z,x.w):Ye.set(x,X,ee,Q),Y.scissor(K.copy(Ye).multiplyScalar(se).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(x){Y.setScissorTest(We=x)},this.setOpaqueSort=function(x){we=x},this.setTransparentSort=function(x){Re=x},this.getClearColor=function(x){return x.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(x=!0,X=!0,ee=!0){let Q=0;if(x){let H=!1;if(W!==null){let Se=W.texture.format;H=Se===wl||Se===El||Se===Sl}if(H){let Se=W.texture.type,De=Se===$n||Se===Qi||Se===mr||Se===_r||Se===bl||Se===Ml,Ve=Ee.getClearColor(),Be=Ee.getClearAlpha(),Ze=Ve.r,je=Ve.g,$e=Ve.b;De?(y[0]=Ze,y[1]=je,y[2]=$e,y[3]=Be,A.clearBufferuiv(A.COLOR,0,y)):(v[0]=Ze,v[1]=je,v[2]=$e,v[3]=Be,A.clearBufferiv(A.COLOR,0,v))}else Q|=A.COLOR_BUFFER_BIT}X&&(Q|=A.DEPTH_BUFFER_BIT),ee&&(Q|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Ae,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),Ee.dispose(),q.dispose(),me.dispose(),N.dispose(),re.dispose(),J.dispose(),C.dispose(),be.dispose(),Ge.dispose(),L.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",bn),ge.removeEventListener("sessionend",Bo),Pn.stop()};function Ae(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let x=ie.autoReset,X=ye.enabled,ee=ye.autoUpdate,Q=ye.needsUpdate,H=ye.type;F(),ie.autoReset=x,ye.enabled=X,ye.autoUpdate=ee,ye.needsUpdate=Q,ye.type=H}function ve(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function fe(x){let X=x.target;X.removeEventListener("dispose",fe),ke(X)}function ke(x){Ke(x),N.remove(x)}function Ke(x){let X=N.get(x).programs;X!==void 0&&(X.forEach(function(ee){L.releaseProgram(ee)}),x.isShaderMaterial&&L.releaseShaderCache(x))}this.renderBufferDirect=function(x,X,ee,Q,H,Se){X===null&&(X=le);let De=H.isMesh&&H.matrixWorld.determinant()<0,Ve=lt(x,X,ee,Q,H);Y.setMaterial(Q,De);let Be=ee.index,Ze=1;if(Q.wireframe===!0){if(Be=g.getWireframeAttribute(ee),Be===void 0)return;Ze=2}let je=ee.drawRange,$e=ee.attributes.position,ut=je.start*Ze,bt=(je.start+je.count)*Ze;Se!==null&&(ut=Math.max(ut,Se.start*Ze),bt=Math.min(bt,(Se.start+Se.count)*Ze)),Be!==null?(ut=Math.max(ut,0),bt=Math.min(bt,Be.count)):$e!=null&&(ut=Math.max(ut,0),bt=Math.min(bt,$e.count));let Dt=bt-ut;if(Dt<0||Dt===1/0)return;be.setup(H,Q,Ve,ee,Be);let At,Et=xe;if(Be!==null&&(At=_.get(Be),Et=Ue,Et.setIndex(At)),H.isMesh)Q.wireframe===!0?(Y.setLineWidth(Q.wireframeLinewidth*Ie()),Et.setMode(A.LINES)):Et.setMode(A.TRIANGLES);else if(H.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),Y.setLineWidth(qe*Ie()),H.isLineSegments?Et.setMode(A.LINES):H.isLineLoop?Et.setMode(A.LINE_LOOP):Et.setMode(A.LINE_STRIP)}else H.isPoints?Et.setMode(A.POINTS):H.isSprite&&Et.setMode(A.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(b.get("WEBGL_multi_draw"))Et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let qe=H._multiDrawStarts,Nt=H._multiDrawCounts,mt=H._multiDrawCount,un=Be?_.get(Be).bytesPerElement:1,Ns=N.get(Q).currentProgram.getUniforms();for(let hn=0;hn<mt;hn++)Ns.setValue(A,"_gl_DrawID",hn),Et.render(qe[hn]/un,Nt[hn])}else if(H.isInstancedMesh)Et.renderInstances(ut,Dt,H.count);else if(ee.isInstancedBufferGeometry){let qe=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Nt=Math.min(ee.instanceCount,qe);Et.renderInstances(ut,Dt,Nt)}else Et.render(ut,Dt)};function gt(x,X,ee){x.transparent===!0&&x.side===Rn&&x.forceSinglePass===!1?(x.side=tn,x.needsUpdate=!0,D(x,X,ee),x.side=wi,x.needsUpdate=!0,D(x,X,ee),x.side=Rn):D(x,X,ee)}this.compile=function(x,X,ee=null){ee===null&&(ee=x),d=me.get(ee),d.init(X),T.push(d),ee.traverseVisible(function(H){H.isLight&&H.layers.test(X.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),x!==ee&&x.traverseVisible(function(H){H.isLight&&H.layers.test(X.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();let Q=new Set;return x.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Se=H.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){let Ve=Se[De];gt(Ve,ee,H),Q.add(Ve)}else gt(Se,ee,H),Q.add(Se)}),d=T.pop(),Q},this.compileAsync=function(x,X,ee=null){let Q=this.compile(x,X,ee);return new Promise(H=>{function Se(){if(Q.forEach(function(De){N.get(De).currentProgram.isReady()&&Q.delete(De)}),Q.size===0){H(x);return}setTimeout(Se,10)}b.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ct=null;function xn(x){ct&&ct(x)}function bn(){Pn.stop()}function Bo(){Pn.start()}let Pn=new Dp;Pn.setAnimationLoop(xn),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(x){ct=x,ge.setAnimationLoop(x),x===null?Pn.stop():Pn.start()},ge.addEventListener("sessionstart",bn),ge.addEventListener("sessionend",Bo),this.render=function(x,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(X),X=ge.getCamera()),x.isScene===!0&&x.onBeforeRender(M,x,X,W),d=me.get(x,T.length),d.init(X),T.push(d),V.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),et.setFromProjectionMatrix(V,Vn,X.reversedDepth),he=this.localClippingEnabled,Xe=oe.init(this.clippingPlanes,he),m=q.get(x,I.length),m.init(),I.push(m),ge.enabled===!0&&ge.isPresenting===!0){let Se=M.xr.getDepthSensingMesh();Se!==null&&Er(Se,X,-1/0,M.sortObjects)}Er(x,X,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(we,Re),Te=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Te&&Ee.addToRenderList(m,x),this.info.render.frame++,Xe===!0&&oe.beginShadows();let ee=d.state.shadowsArray;ye.render(ee,x,X),Xe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,H=m.transmissive;if(d.setupLights(),X.isArrayCamera){let Se=X.cameras;if(H.length>0)for(let De=0,Ve=Se.length;De<Ve;De++){let Be=Se[De];zo(Q,H,x,Be)}Te&&Ee.render(x);for(let De=0,Ve=Se.length;De<Ve;De++){let Be=Se[De];Vo(m,x,Be,Be.viewport)}}else H.length>0&&zo(Q,H,x,X),Te&&Ee.render(x),Vo(m,x,X);W!==null&&U===0&&(G.updateMultisampleRenderTarget(W),G.updateRenderTargetMipmap(W)),x.isScene===!0&&x.onAfterRender(M,x,X),be.resetDefaultState(),w=-1,S=null,T.pop(),T.length>0?(d=T[T.length-1],Xe===!0&&oe.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,I.pop(),I.length>0?m=I[I.length-1]:m=null};function Er(x,X,ee,Q){if(x.visible===!1)return;if(x.layers.test(X.layers)){if(x.isGroup)ee=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(X);else if(x.isLight)d.pushLight(x),x.castShadow&&d.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||et.intersectsSprite(x)){Q&&pe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(V);let De=C.update(x),Ve=x.material;Ve.visible&&m.push(x,De,Ve,ee,pe.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||et.intersectsObject(x))){let De=C.update(x),Ve=x.material;if(Q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),pe.copy(x.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),pe.copy(De.boundingSphere.center)),pe.applyMatrix4(x.matrixWorld).applyMatrix4(V)),Array.isArray(Ve)){let Be=De.groups;for(let Ze=0,je=Be.length;Ze<je;Ze++){let $e=Be[Ze],ut=Ve[$e.materialIndex];ut&&ut.visible&&m.push(x,De,ut,ee,pe.z,$e)}}else Ve.visible&&m.push(x,De,Ve,ee,pe.z,null)}}let Se=x.children;for(let De=0,Ve=Se.length;De<Ve;De++)Er(Se[De],X,ee,Q)}function Vo(x,X,ee,Q){let H=x.opaque,Se=x.transmissive,De=x.transparent;d.setupLightsView(ee),Xe===!0&&oe.setGlobalState(M.clippingPlanes,ee),Q&&Y.viewport(k.copy(Q)),H.length>0&&Rs(H,X,ee),Se.length>0&&Rs(Se,X,ee),De.length>0&&Rs(De,X,ee),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function zo(x,X,ee,Q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Q.id]===void 0&&(d.state.transmissionRenderTarget[Q.id]=new ri(1,1,{generateMipmaps:!0,type:b.has("EXT_color_buffer_half_float")||b.has("EXT_color_buffer_float")?gr:$n,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Se=d.state.transmissionRenderTarget[Q.id],De=Q.viewport||k;Se.setSize(De.z*M.transmissionResolutionScale,De.w*M.transmissionResolutionScale);let Ve=M.getRenderTarget(),Be=M.getActiveCubeFace(),Ze=M.getActiveMipmapLevel();M.setRenderTarget(Se),M.getClearColor(ce),ue=M.getClearAlpha(),ue<1&&M.setClearColor(16777215,.5),M.clear(),Te&&Ee.render(ee);let je=M.toneMapping;M.toneMapping=Ci;let $e=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),d.setupLightsView(Q),Xe===!0&&oe.setGlobalState(M.clippingPlanes,Q),Rs(x,ee,Q),G.updateMultisampleRenderTarget(Se),G.updateRenderTargetMipmap(Se),b.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let bt=0,Dt=X.length;bt<Dt;bt++){let At=X[bt],Et=At.object,qe=At.geometry,Nt=At.material,mt=At.group;if(Nt.side===Rn&&Et.layers.test(Q.layers)){let un=Nt.side;Nt.side=tn,Nt.needsUpdate=!0,wr(Et,ee,Q,qe,Nt,mt),Nt.side=un,Nt.needsUpdate=!0,ut=!0}}ut===!0&&(G.updateMultisampleRenderTarget(Se),G.updateRenderTargetMipmap(Se))}M.setRenderTarget(Ve,Be,Ze),M.setClearColor(ce,ue),$e!==void 0&&(Q.viewport=$e),M.toneMapping=je}function Rs(x,X,ee){let Q=X.isScene===!0?X.overrideMaterial:null;for(let H=0,Se=x.length;H<Se;H++){let De=x[H],Ve=De.object,Be=De.geometry,Ze=De.group,je=De.material;je.allowOverride===!0&&Q!==null&&(je=Q),Ve.layers.test(ee.layers)&&wr(Ve,X,ee,Be,je,Ze)}}function wr(x,X,ee,Q,H,Se){x.onBeforeRender(M,X,ee,Q,H,Se),x.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),H.onBeforeRender(M,X,ee,Q,x,Se),H.transparent===!0&&H.side===Rn&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,M.renderBufferDirect(ee,X,Q,H,x,Se),H.side=wi,H.needsUpdate=!0,M.renderBufferDirect(ee,X,Q,H,x,Se),H.side=Rn):M.renderBufferDirect(ee,X,Q,H,x,Se),x.onAfterRender(M,X,ee,Q,H,Se)}function D(x,X,ee){X.isScene!==!0&&(X=le);let Q=N.get(x),H=d.state.lights,Se=d.state.shadowsArray,De=H.state.version,Ve=L.getParameters(x,H.state,Se,X,ee),Be=L.getProgramCacheKey(Ve),Ze=Q.programs;Q.environment=x.isMeshStandardMaterial?X.environment:null,Q.fog=X.fog,Q.envMap=(x.isMeshStandardMaterial?J:re).get(x.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&x.envMap===null?X.environmentRotation:x.envMapRotation,Ze===void 0&&(x.addEventListener("dispose",fe),Ze=new Map,Q.programs=Ze);let je=Ze.get(Be);if(je!==void 0){if(Q.currentProgram===je&&Q.lightsStateVersion===De)return Le(x,Ve),je}else Ve.uniforms=L.getUniforms(x),x.onBeforeCompile(Ve,M),je=L.acquireProgram(Ve,Be),Ze.set(Be,je),Q.uniforms=Ve.uniforms;let $e=Q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&($e.clippingPlanes=oe.uniform),Le(x,Ve),Q.needsLights=nn(x),Q.lightsStateVersion=De,Q.needsLights&&($e.ambientLightColor.value=H.state.ambient,$e.lightProbe.value=H.state.probe,$e.directionalLights.value=H.state.directional,$e.directionalLightShadows.value=H.state.directionalShadow,$e.spotLights.value=H.state.spot,$e.spotLightShadows.value=H.state.spotShadow,$e.rectAreaLights.value=H.state.rectArea,$e.ltc_1.value=H.state.rectAreaLTC1,$e.ltc_2.value=H.state.rectAreaLTC2,$e.pointLights.value=H.state.point,$e.pointLightShadows.value=H.state.pointShadow,$e.hemisphereLights.value=H.state.hemi,$e.directionalShadowMap.value=H.state.directionalShadowMap,$e.directionalShadowMatrix.value=H.state.directionalShadowMatrix,$e.spotShadowMap.value=H.state.spotShadowMap,$e.spotLightMatrix.value=H.state.spotLightMatrix,$e.spotLightMap.value=H.state.spotLightMap,$e.pointShadowMap.value=H.state.pointShadowMap,$e.pointShadowMatrix.value=H.state.pointShadowMatrix),Q.currentProgram=je,Q.uniformsList=null,je}function Me(x){if(x.uniformsList===null){let X=x.currentProgram.getUniforms();x.uniformsList=Mr.seqWithValue(X.seq,x.uniforms)}return x.uniformsList}function Le(x,X){let ee=N.get(x);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.batchingColor=X.batchingColor,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.instancingMorph=X.instancingMorph,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}function lt(x,X,ee,Q,H){X.isScene!==!0&&(X=le),G.resetTextureUnits();let Se=X.fog,De=Q.isMeshStandardMaterial?X.environment:null,Ve=W===null?M.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:gs,Be=(Q.isMeshStandardMaterial?J:re).get(Q.envMap||De),Ze=Q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,je=!!ee.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),$e=!!ee.morphAttributes.position,ut=!!ee.morphAttributes.normal,bt=!!ee.morphAttributes.color,Dt=Ci;Q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Dt=M.toneMapping);let At=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Et=At!==void 0?At.length:0,qe=N.get(Q),Nt=d.state.lights;if(Xe===!0&&(he===!0||x!==S)){let Jt=x===S&&Q.id===w;oe.setState(Q,x,Jt)}let mt=!1;Q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Nt.state.version||qe.outputColorSpace!==Ve||H.isBatchedMesh&&qe.batching===!1||!H.isBatchedMesh&&qe.batching===!0||H.isBatchedMesh&&qe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&qe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&qe.instancing===!1||!H.isInstancedMesh&&qe.instancing===!0||H.isSkinnedMesh&&qe.skinning===!1||!H.isSkinnedMesh&&qe.skinning===!0||H.isInstancedMesh&&qe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&qe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&qe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&qe.instancingMorph===!1&&H.morphTexture!==null||qe.envMap!==Be||Q.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==oe.numPlanes||qe.numIntersection!==oe.numIntersection)||qe.vertexAlphas!==Ze||qe.vertexTangents!==je||qe.morphTargets!==$e||qe.morphNormals!==ut||qe.morphColors!==bt||qe.toneMapping!==Dt||qe.morphTargetsCount!==Et)&&(mt=!0):(mt=!0,qe.__version=Q.version);let un=qe.currentProgram;mt===!0&&(un=D(Q,X,H));let Ns=!1,hn=!1,Ar=!1,Pt=un.getUniforms(),Mn=qe.uniforms;if(Y.useProgram(un.program)&&(Ns=!0,hn=!0,Ar=!0),Q.id!==w&&(w=Q.id,hn=!0),Ns||S!==x){Y.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Pt.setValue(A,"projectionMatrix",x.projectionMatrix),Pt.setValue(A,"viewMatrix",x.matrixWorldInverse);let sn=Pt.map.cameraPosition;sn!==void 0&&sn.setValue(A,Z.setFromMatrixPosition(x.matrixWorld)),B.logarithmicDepthBuffer&&Pt.setValue(A,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Pt.setValue(A,"isOrthographic",x.isOrthographicCamera===!0),S!==x&&(S=x,hn=!0,Ar=!0)}if(H.isSkinnedMesh){Pt.setOptional(A,H,"bindMatrix"),Pt.setOptional(A,H,"bindMatrixInverse");let Jt=H.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Pt.setValue(A,"boneTexture",Jt.boneTexture,G))}H.isBatchedMesh&&(Pt.setOptional(A,H,"batchingTexture"),Pt.setValue(A,"batchingTexture",H._matricesTexture,G),Pt.setOptional(A,H,"batchingIdTexture"),Pt.setValue(A,"batchingIdTexture",H._indirectTexture,G),Pt.setOptional(A,H,"batchingColorTexture"),H._colorsTexture!==null&&Pt.setValue(A,"batchingColorTexture",H._colorsTexture,G));let Sn=ee.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&de.update(H,ee,un),(hn||qe.receiveShadow!==H.receiveShadow)&&(qe.receiveShadow=H.receiveShadow,Pt.setValue(A,"receiveShadow",H.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Mn.envMap.value=Be,Mn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&X.environment!==null&&(Mn.envMapIntensity.value=X.environmentIntensity),hn&&(Pt.setValue(A,"toneMappingExposure",M.toneMappingExposure),qe.needsLights&&dt(Mn,Ar),Se&&Q.fog===!0&&$.refreshFogUniforms(Mn,Se),$.refreshMaterialUniforms(Mn,Q,se,_e,d.state.transmissionRenderTarget[x.id]),Mr.upload(A,Me(qe),Mn,G)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Mr.upload(A,Me(qe),Mn,G),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Pt.setValue(A,"center",H.center),Pt.setValue(A,"modelViewMatrix",H.modelViewMatrix),Pt.setValue(A,"normalMatrix",H.normalMatrix),Pt.setValue(A,"modelMatrix",H.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Jt=Q.uniformsGroups;for(let sn=0,cc=Jt.length;sn<cc;sn++){let es=Jt[sn];Ge.update(es,un),Ge.bind(es,un)}}return un}function dt(x,X){x.ambientLightColor.needsUpdate=X,x.lightProbe.needsUpdate=X,x.directionalLights.needsUpdate=X,x.directionalLightShadows.needsUpdate=X,x.pointLights.needsUpdate=X,x.pointLightShadows.needsUpdate=X,x.spotLights.needsUpdate=X,x.spotLightShadows.needsUpdate=X,x.rectAreaLights.needsUpdate=X,x.hemisphereLights.needsUpdate=X}function nn(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(x,X,ee){let Q=N.get(x);Q.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),N.get(x.texture).__webglTexture=X,N.get(x.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ee,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,X){let ee=N.get(x);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0};let Ni=A.createFramebuffer();this.setRenderTarget=function(x,X=0,ee=0){W=x,R=X,U=ee;let Q=!0,H=null,Se=!1,De=!1;if(x){let Be=N.get(x);if(Be.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(A.FRAMEBUFFER,null),Q=!1;else if(Be.__webglFramebuffer===void 0)G.setupRenderTarget(x);else if(Be.__hasExternalTextures)G.rebindTextures(x,N.get(x.texture).__webglTexture,N.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let $e=x.depthTexture;if(Be.__boundDepthTexture!==$e){if($e!==null&&N.has($e)&&(x.width!==$e.image.width||x.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(x)}}let Ze=x.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(De=!0);let je=N.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(je[X])?H=je[X][ee]:H=je[X],Se=!0):x.samples>0&&G.useMultisampledRTT(x)===!1?H=N.get(x).__webglMultisampledFramebuffer:Array.isArray(je)?H=je[ee]:H=je,k.copy(x.viewport),K.copy(x.scissor),j=x.scissorTest}else k.copy(Fe).multiplyScalar(se).floor(),K.copy(Ye).multiplyScalar(se).floor(),j=We;if(ee!==0&&(H=Ni),Y.bindFramebuffer(A.FRAMEBUFFER,H)&&Q&&Y.drawBuffers(x,H),Y.viewport(k),Y.scissor(K),Y.setScissorTest(j),Se){let Be=N.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+X,Be.__webglTexture,ee)}else if(De){let Be=X;for(let Ze=0;Ze<x.textures.length;Ze++){let je=N.get(x.textures[Ze]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ze,je.__webglTexture,ee,Be)}}else if(x!==null&&ee!==0){let Be=N.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Be.__webglTexture,ee)}w=-1},this.readRenderTargetPixels=function(x,X,ee,Q,H,Se,De,Ve=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=N.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){Y.bindFramebuffer(A.FRAMEBUFFER,Be);try{let Ze=x.textures[Ve],je=Ze.format,$e=Ze.type;if(!B.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=x.width-Q&&ee>=0&&ee<=x.height-H&&(x.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ve),A.readPixels(X,ee,Q,H,Ne.convert(je),Ne.convert($e),Se))}finally{let Ze=W!==null?N.get(W).__webglFramebuffer:null;Y.bindFramebuffer(A.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(x,X,ee,Q,H,Se,De,Ve=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=N.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be)if(X>=0&&X<=x.width-Q&&ee>=0&&ee<=x.height-H){Y.bindFramebuffer(A.FRAMEBUFFER,Be);let Ze=x.textures[Ve],je=Ze.format,$e=Ze.type;if(!B.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ut),A.bufferData(A.PIXEL_PACK_BUFFER,Se.byteLength,A.STREAM_READ),x.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ve),A.readPixels(X,ee,Q,H,Ne.convert(je),Ne.convert($e),0);let bt=W!==null?N.get(W).__webglFramebuffer:null;Y.bindFramebuffer(A.FRAMEBUFFER,bt);let Dt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await op(A,Dt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ut),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Se),A.deleteBuffer(ut),A.deleteSync(Dt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,X=null,ee=0){let Q=Math.pow(2,-ee),H=Math.floor(x.image.width*Q),Se=Math.floor(x.image.height*Q),De=X!==null?X.x:0,Ve=X!==null?X.y:0;G.setTexture2D(x,0),A.copyTexSubImage2D(A.TEXTURE_2D,ee,0,0,De,Ve,H,Se),Y.unbindTexture()};let Ho=A.createFramebuffer(),Tr=A.createFramebuffer();this.copyTextureToTexture=function(x,X,ee=null,Q=null,H=0,Se=null){Se===null&&(H!==0?(ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=H,H=0):Se=0);let De,Ve,Be,Ze,je,$e,ut,bt,Dt,At=x.isCompressedTexture?x.mipmaps[Se]:x.image;if(ee!==null)De=ee.max.x-ee.min.x,Ve=ee.max.y-ee.min.y,Be=ee.isBox3?ee.max.z-ee.min.z:1,Ze=ee.min.x,je=ee.min.y,$e=ee.isBox3?ee.min.z:0;else{let Sn=Math.pow(2,-H);De=Math.floor(At.width*Sn),Ve=Math.floor(At.height*Sn),x.isDataArrayTexture?Be=At.depth:x.isData3DTexture?Be=Math.floor(At.depth*Sn):Be=1,Ze=0,je=0,$e=0}Q!==null?(ut=Q.x,bt=Q.y,Dt=Q.z):(ut=0,bt=0,Dt=0);let Et=Ne.convert(X.format),qe=Ne.convert(X.type),Nt;X.isData3DTexture?(G.setTexture3D(X,0),Nt=A.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(G.setTexture2DArray(X,0),Nt=A.TEXTURE_2D_ARRAY):(G.setTexture2D(X,0),Nt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,X.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,X.unpackAlignment);let mt=A.getParameter(A.UNPACK_ROW_LENGTH),un=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ns=A.getParameter(A.UNPACK_SKIP_PIXELS),hn=A.getParameter(A.UNPACK_SKIP_ROWS),Ar=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,At.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,At.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ze),A.pixelStorei(A.UNPACK_SKIP_ROWS,je),A.pixelStorei(A.UNPACK_SKIP_IMAGES,$e);let Pt=x.isDataArrayTexture||x.isData3DTexture,Mn=X.isDataArrayTexture||X.isData3DTexture;if(x.isDepthTexture){let Sn=N.get(x),Jt=N.get(X),sn=N.get(Sn.__renderTarget),cc=N.get(Jt.__renderTarget);Y.bindFramebuffer(A.READ_FRAMEBUFFER,sn.__webglFramebuffer),Y.bindFramebuffer(A.DRAW_FRAMEBUFFER,cc.__webglFramebuffer);for(let es=0;es<Be;es++)Pt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,N.get(x).__webglTexture,H,$e+es),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,N.get(X).__webglTexture,Se,Dt+es)),A.blitFramebuffer(Ze,je,De,Ve,ut,bt,De,Ve,A.DEPTH_BUFFER_BIT,A.NEAREST);Y.bindFramebuffer(A.READ_FRAMEBUFFER,null),Y.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(H!==0||x.isRenderTargetTexture||N.has(x)){let Sn=N.get(x),Jt=N.get(X);Y.bindFramebuffer(A.READ_FRAMEBUFFER,Ho),Y.bindFramebuffer(A.DRAW_FRAMEBUFFER,Tr);for(let sn=0;sn<Be;sn++)Pt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Sn.__webglTexture,H,$e+sn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Sn.__webglTexture,H),Mn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Jt.__webglTexture,Se,Dt+sn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Jt.__webglTexture,Se),H!==0?A.blitFramebuffer(Ze,je,De,Ve,ut,bt,De,Ve,A.COLOR_BUFFER_BIT,A.NEAREST):Mn?A.copyTexSubImage3D(Nt,Se,ut,bt,Dt+sn,Ze,je,De,Ve):A.copyTexSubImage2D(Nt,Se,ut,bt,Ze,je,De,Ve);Y.bindFramebuffer(A.READ_FRAMEBUFFER,null),Y.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Mn?x.isDataTexture||x.isData3DTexture?A.texSubImage3D(Nt,Se,ut,bt,Dt,De,Ve,Be,Et,qe,At.data):X.isCompressedArrayTexture?A.compressedTexSubImage3D(Nt,Se,ut,bt,Dt,De,Ve,Be,Et,At.data):A.texSubImage3D(Nt,Se,ut,bt,Dt,De,Ve,Be,Et,qe,At):x.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Se,ut,bt,De,Ve,Et,qe,At.data):x.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Se,ut,bt,At.width,At.height,Et,At.data):A.texSubImage2D(A.TEXTURE_2D,Se,ut,bt,De,Ve,Et,qe,At);A.pixelStorei(A.UNPACK_ROW_LENGTH,mt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,un),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ns),A.pixelStorei(A.UNPACK_SKIP_ROWS,hn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ar),Se===0&&X.generateMipmaps&&A.generateMipmap(Nt),Y.unbindTexture()},this.initRenderTarget=function(x){N.get(x).__webglFramebuffer===void 0&&G.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?G.setTextureCube(x,0):x.isData3DTexture?G.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?G.setTexture2DArray(x,0):G.setTexture2D(x,0),Y.unbindTexture()},this.resetState=function(){R=0,U=0,W=null,Y.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),n.unpackColorSpace=pt._getUnpackColorSpace()}};var kp={type:"change"},ph={type:"start"},Vp={type:"end"},oc=new _s,Bp=new Tn,bb=Math.cos(70*Xu.DEG2RAD),Bt=new z,cn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fh=1e-6,ac=class extends Po{constructor(e,n=null){super(e,n),this.state=St.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Cn,this._lastTargetPosition=new z,this._quat=new Cn().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pr,this._sphericalDelta=new pr,this._scale=1,this._panOffset=new z,this._rotateStart=new Je,this._rotateEnd=new Je,this._rotateDelta=new Je,this._panStart=new Je,this._panEnd=new Je,this._panDelta=new Je,this._dollyStart=new Je,this._dollyEnd=new Je,this._dollyDelta=new Je,this._dollyDirection=new z,this._mouse=new Je,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sb.bind(this),this._onPointerDown=Mb.bind(this),this._onPointerUp=Eb.bind(this),this._onContextMenu=Pb.bind(this),this._onMouseWheel=Ab.bind(this),this._onKeyDown=Cb.bind(this),this._onTouchStart=Rb.bind(this),this._onTouchMove=Nb.bind(this),this._onMouseDown=wb.bind(this),this._onMouseMove=Tb.bind(this),this._interceptControlDown=Ib.bind(this),this._interceptControlUp=Db.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kp),this.update(),this.state=St.NONE}update(e=null){let n=this.object.position;Bt.copy(n).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=cn:i>Math.PI&&(i-=cn),s<-Math.PI?s+=cn:s>Math.PI&&(s-=cn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Bt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(oc.origin.copy(this.object.position),oc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oc.direction))<bb?this.object.lookAt(this.target):(Bp.setFromNormalAndCoplanarPoint(this.object.up,this.target),oc.intersectPlane(Bp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fh||this._lastTargetPosition.distanceToSquared(this.target)>fh?(this.dispatchEvent(kp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?cn/60*this.autoRotateSpeed*e:cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Bt.setFromMatrixColumn(n,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,n){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(n,1):(Bt.setFromMatrixColumn(n,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,n){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Bt.copy(s).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*n*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=n-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/n.clientHeight),this._rotateUp(cn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let n=this._getSecondPointerPosition(e),i=e.pageX-n.x,s=e.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/n.clientHeight),this._rotateUp(cn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let n=this._getSecondPointerPosition(e),i=e.pageX-n.x,s=e.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+n.x)*.5,a=(e.pageY+n.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Je,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){let n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Mb(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function Sb(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function Eb(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vp),this.state=St.NONE;break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function wb(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=St.DOLLY;break;case Zi.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=St.ROTATE}break;case Zi.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(ph)}function Tb(t){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function Ab(t){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(t.preventDefault(),this.dispatchEvent(ph),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Vp))}function Cb(t){this.enabled!==!1&&this._handleKeyDown(t)}function Rb(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=St.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=St.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(ph)}function Nb(t){switch(this._trackPointer(t),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=St.NONE}}function Pb(t){this.enabled!==!1&&t.preventDefault()}function Ib(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Db(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ob(t){let e=new DataView(t);if(e.getUint32(0,!0)!==1179937895||e.getUint32(8,!0)!==t.byteLength)throw Error("\u51E0\u4F55\u6570\u636E\u4F20\u8F93\u4E0D\u5B8C\u6574");let n=20+e.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,n-20)));function s(o){return n+8+i.bufferViews[o.bufferView].byteOffset+(o.byteOffset||0)}let r=new Map;for(let o of i.nodes||[]){let a=i.meshes[o.mesh].primitives,l=i.accessors[a[0].attributes.POSITION],c=i.accessors[a[0].indices],u=c.componentType===5123?Uint16Array:Uint32Array,h=new oi,f=[],p=0;for(let y of a){let v=i.accessors[y.indices];h.addGroup(p,v.count,f.length),p+=v.count,f.push(i.materials[y.material])}h.setAttribute("position",new Yt(new Float32Array(t,s(l),l.count*3).slice(),3)),h.setIndex(new Yt(new u(t,s(c),p).slice(),1)),h.boundingBox=new Hn(new z(...l.min),new z(...l.max)),h.boundingSphere=h.boundingBox.getBoundingSphere(new Xi),r.set(o.extras.part,{geometry:h,materials:f,name:o.name})}return{update:r,...i.extras}}var lc=new z(0,1,0);function zp(t,e,n){let i=new xo,s=new Wt(32,1,.06,800),r=new sc({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),o=r.domElement;o.setAttribute("aria-label","\u6816\u971E\u4EAD\u4E09\u7EF4\u89C6\u56FE\uFF0C\u62D6\u52A8\u65CB\u8F6C\u3001\u6EDA\u8F6E\u7F29\u653E\u3001\u70B9\u9009\u6784\u4EF6"),o.tabIndex=0,t.append(o);let a=r.getContext(),l=a.getExtension("WEBGL_debug_renderer_info"),c=!!l&&/swiftshader|llvmpipe|basic render/i.test(a.getParameter(l.UNMASKED_RENDERER_WEBGL)),u=new ac(s,o);u.enableDamping=!1,u.minDistance=.35,u.maxDistance=290,u.zoomToCursor=!0,u.autoRotateSpeed=1.1,r.setPixelRatio(Math.min(c?1:1.7,window.devicePixelRatio||1)),r.shadowMap.enabled=!0,r.shadowMap.type=ll,r.shadowMap.autoUpdate=!1,i.add(new Ao(16775915,15719373,1.65));let h=new xs(16774104,1.68);h.position.set(38,76,-18),h.target.position.set(0,14,0),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-37,right:37,top:37,bottom:-37,near:2,far:165}),h.shadow.normalBias=.045,h.shadow.bias=-15e-5,i.add(h,h.target);let f=new xs(15202303,1.02);f.position.set(22,20,46),i.add(f);let p=new xs(16772555,1.25);p.position.set(-30,20,10),i.add(p);let y=new Co(16772571,0,60,1.5);i.add(y);let v=new Zt(new qi(290,290),new Eo({opacity:.19,color:3491652}));v.rotation.x=-Math.PI/2,v.position.y=-.016,v.receiveShadow=!0;let m=document.createElement("canvas");m.width=m.height=256;let d=m.getContext("2d"),I=d.createRadialGradient(128,128,0,128,128,127);for(let[N,G]of[[0,"#263f38bd"],[.59,"#30352ca1"],[.78,"#30352c44"],[1,"#30352c00"]])I.addColorStop(N,G);d.fillStyle=I,d.fillRect(0,0,256,256);let T=new Zt(new qi(1,1),new ys({map:new bo(m),transparent:!0,depthWrite:!1,opacity:.67}));T.rotation.x=-Math.PI/2,T.position.y=-.03,i.add(v,T);let M=new Map,P="",R=null,U=null,W=0,w=!1,S=0,k=0,K=!1,j="front",ce=!1,ue=!1,ae={1:0,13:2,2:4,5:5,14:7,4:9,3:10,12:13,15:10,9:16,8:19,7:22,10:25,11:18};function _e(N){let G=N.pbrMetallicRoughness,re=new wo({color:new st().fromArray(G.baseColorFactor),specular:new st().setScalar(.035+G.metallicFactor*.47),shininess:26+45*G.metallicFactor,flatShading:!0,side:Rn,wireframe:w});return re.name=N.name,re.onBeforeCompile=J=>{J.vertexShader=`varying vec3 vQxLocal;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vQxLocal=position;`),J.fragmentShader=`varying vec3 vQxLocal;
`+J.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 vQ=floor(vQxLocal*vec3(33.,68.,34.));
        float mottling=fract(sin(dot(vQ,vec3(4.9898,31.233,19.267)))*4375.55);
        diffuseColor.rgb*=0.965+0.06*mottling+0.014*sin(vQxLocal.y*6.0+sin(vQxLocal.x*2.0)*1.7);`)},re}function se(N){let G=M.get(N);G&&(i.remove(G),G.geometry.dispose(),G.material.forEach(re=>re.dispose()),M.delete(N))}let we={1:1,13:1,2:2,5:3,4:4,3:5,12:6,15:6,8:7,9:7,7:8,10:9,11:9,14:9},Re=0,Fe=!1,Ye=new Map,We=[[10,"\u5B9D\u9876",1],[7,"\u7B52\u677F\u74E6",-1],[3,"\u6597\u62F1",1],[4,"\u989D\u678B",-1],[2,"\u6A90\u67F1",1],[5,"\u5EA7\u680F",-1],[13,"\u77F3\u680F",1],[1,"\u53F0\u660E",-1]],et=document.createElement("div");et.className="projection",t.append(et);for(let[N,G,re]of We){let J=document.createElement("button");J.className="inscription "+(re<0?"fromL":"fromR"),J.textContent=G,J.onclick=()=>e(N),J.hidden=!0,Ye.set(N,J),et.append(J)}function Xe(){if(!R||!Fe)return;let N=t.clientWidth,G=t.clientHeight,re={1:G<480?22:58,"-1":G<480?22:58},J=G<480?24:35,_=G-(G<480?57:98);for(let[g,C,L]of We){let $=M.get(g),q=Ye.get(g);if(q.hidden=!0,!$?.visible)continue;let me=$.geometry.boundingBox,oe=me.getCenter(new z),ye=me.getSize(new z),Ee=$.geometry.attributes.position,de=new z,xe=de.clone(),Ue=new z(1,0,0).applyQuaternion(s.quaternion),Ne=new z(0,0,1).applyQuaternion(s.quaternion),be=1/0,Ge=oe.clone(),F=L*ye.x*({10:.17,7:.31,5:.255,1:.19,13:.34,2:.35}[g]||.24);g===7&&(Ge.y=me.min.y+ye.y*.33),g===1&&(Ge.y=me.min.y+ye.y*.34);for(let Ke=0,gt=Math.max(1,Math.floor(Ee.count/1800));Ke<Ee.count;Ke+=gt){de.fromBufferAttribute(Ee,Ke),xe.copy(de).sub(Ge);let ct=Math.abs(xe.dot(Ue)-F)/Math.max(1,ye.x)+.56*Math.abs(xe.y)/Math.max(1,ye.y)-.63*xe.dot(Ne)/Math.max(1,ye.z);ct<be&&(be=ct,oe.copy(de))}g===2&&(oe.y=Ge.y),oe.multiply($.scale).add($.position).project(s);let ge=(oe.x+1)*N*.5,Ae=(1-oe.y)*G*.5;if(Math.abs(oe.z)>1||ge<0||ge>N||Ae<0||Ae>G)continue;let Oe=Math.max(re[L]+J,Math.min(_-J,Ae)),ve=L<0?Math.max(12,ge-Math.min(175,N*.195)):Math.min(N-83,ge+Math.min(125,N*.132));if(Oe>_)continue;re[L]=Oe;let fe=ge-ve-(L<0?N<=760?54:64:0),ke=Ae-Oe;q.style.cssText="left:"+ve+"px;top:"+Oe+"px;--span:"+Math.hypot(fe,ke)+"px;--dir:"+Math.atan2(ke,fe)+"rad",q.hidden=!1}}function he(N){Re=N,E(),Ie("corner")}function V(){ue=!1,K&&u.update();let N=!!M.get(1)?.visible&&s.position.y>0;v.visible=N,T.visible=N,y.position.copy(s.position),y.intensity=["ceiling","heart","under"].includes(j)?95:j==="edit5"?1.5:j==="edit10"?2.3:17,r.render(i,s),Xe(),K&&Z()}function Z(N=!1){N===!0&&(r.shadowMap.needsUpdate=!0),ue||(ue=!0,requestAnimationFrame(V))}u.addEventListener("change",()=>Z()),u.addEventListener("start",()=>{K&&(le(!1),n())});function pe(){let N=t.clientWidth,G=t.clientHeight;!N||!G||(s.aspect=N/G,s.updateProjectionMatrix(),r.setSize(N,G,!1),Z())}new ResizeObserver(pe).observe(t),pe();function le(N){K=u.autoRotate=N,Z()}function Te(){let N=new Hn;for(let G of M.values())G.visible&&N.union(G.geometry.boundingBox.clone().translate(G.position));return N}function Ie(N="front"){if(!M.size)return;let G=Te();if(G.isEmpty())return;let re=G.getCenter(new z),J=G.getSize(new z);s.fov=32;let _=(R.yaw||0)*Math.PI/180,g=new z(1,.295,.405);N==="top"&&g.set(.001,1,0),N==="under"&&g.set(1,-.41,.38),N==="corner"&&g.set(1,.85,.65);let C=re.clone(),L=Math.max(J.x,J.z,J.y)*2.28;if(N==="ceiling"||N==="heart"){let $=M.get(15)||M.get(12)||M.get(9);if($){let q=$.geometry.boundingBox.getCenter(new z).add($.position);C.set(0,q.y,0);let me=N==="heart"&&M.has(15)?$.geometry.boundingBox.getSize(new z).x*.64:R.radius*R.beamRatio*1.05;C.y=N==="heart"?q.y:M.get(12)?.geometry.boundingBox.min.y+S*13||q.y,L=me*1.14/(Math.min(1,s.aspect)*Math.tan(16*Math.PI/180)),R.solo&&R.layer===3&&N!=="heart"&&(L*=1.32);let oe=Math.max(6,C.y-R.tiers*R.course-1.2);!R.solo&&L>oe&&(L=oe,s.fov=Math.min(122,360/Math.PI*Math.atan(me*1.11/(L*Math.min(1,s.aspect))))),g.set(8e-5,-1,0)}else N="front"}if(g.applyAxisAngle(lc,_).normalize(),N!=="ceiling"&&N!=="heart"){let $=new z().crossVectors(lc,g).normalize(),q=new z().crossVectors(g,$).normalize(),me=1;for(let oe of M.values())if(oe.visible){let ye=oe.geometry.boundingBox;for(let Ee=0;Ee<8;Ee++){let de=new z(Ee&1?ye.max.x:ye.min.x,Ee&2?ye.max.y:ye.min.y,Ee&4?ye.max.z:ye.min.z).add(oe.position).sub(re);me=Math.max(me,de.dot(g)+Math.max(Math.abs(de.dot($))/s.aspect,Math.abs(de.dot(q)))/Math.tan(Math.PI*16/180))}}L=me*(t.clientHeight<470?1.15:1.08),N==="under"&&M.get(3)?.visible&&M.get(2)?.visible&&(C.y=R.tiers*R.course+R.height-1+S*9,g.set(1,-.175,.25).applyAxisAngle(lc,_).normalize(),L=Math.max(31,R.radius*3.33)/Math.min(1,s.aspect)),N==="front"&&!R.solo&&!W&&(C.y-=J.y*.118)}if(N.startsWith("edit")){let $=Number(N.slice(4)),q=M.get($),me=R.sides;if(q){let oe=q.geometry.boundingBox,ye=oe.getCenter(new z).add(q.position),Ee=oe.getSize(new z),de=R.tiers*R.course,xe=R.radius*Math.cos(Math.PI/me),Ue=0;if($===5)for(;Ue<me&&[R.gate1,R.gate2,R.gate3,R.gate4].includes(Ue+1);)Ue++;let Ne=new z(1,0,0).applyAxisAngle(lc,_-Ue*2*Math.PI/me),be=Ne.clone();$===10?(C.copy(ye),g.set(1,.095,.06),L=Math.max(Ee.y,Ee.x/Math.min(1,s.aspect))*2.54):$===4||$===5?(C.copy(Ne).multiplyScalar(xe),C.y=de+($===5?R.seatHigh+R.rest*.55:R.height-R.stack-.39)+q.position.y,$===4&&(C.y=ye.y),g.copy(be),g.y=$===5?.22:-.16,L=Math.max(6.2,Math.min($===5?11:24,R.radius*Math.sin(Math.PI/me)*($===5?1.55:3.9)))/Math.min(1,s.aspect)):(C.copy(ye),g.set(1,.22,.42),L=Math.max(Ee.y,Ee.x/Math.min(1,s.aspect),Ee.z)*2.32),g.normalize()}}s.far=Math.max(900,L*5),u.maxDistance=Math.max(360,L*2.22),s.near=Math.min(1,L*.009),s.updateProjectionMatrix(),j=N,u.target.copy(C),s.position.copy(C).addScaledVector(g,L),u.update(),Z()}function A(N){k=N;for(let[G,re]of M)re.material.forEach(J=>J.emissive.setHex(G===k?5645826:0));Z()}function E(){if(!R)return;let N=U?U.height-R.height:0,G=R.course*R.tiers;for(let[re,J]of M){if(J.visible=(!W||re===W)&&(!Re||we[re]<=Re),J.position.set(0,S*(ae[re]||0),0),J.scale.set(1,1,1),re===2){let _=1+N/Math.max(.1,J.geometry.boundingBox.max.y-G);J.scale.y=Math.max(.05,_),J.position.y+=G*(1-J.scale.y)}else[1,5,13].includes(re)||(J.position.y+=N);if(U&&U.solo){let _=U.layer;([1,2,5,13,14].includes(re)||[3,4].includes(re)&&(!U.frame||_===3)||_>=1&&[7,10,11].includes(re)||_>=2&&re===8||_>=3&&re===9)&&(J.visible=!1)}}Z(!0)}function b(N,G,re){let J=Ob(N),_=R,g=new Map(J.parts.map(C=>[C.id,C]));for(let[C,L]of M)(!g.has(C)&&(!J.partial||J.changed.includes(C))||J.update.has(C))&&se(C);for(let[C,L]of J.update){let $=new Zt(L.geometry,L.materials.map(_e));$.name=L.name,$.userData={...g.get(C)},$.receiveShadow=$.castShadow=!0,M.set(C,$),i.add($)}return W&&!M.has(W)&&(W=0),R=G,P=J.anchor,U=null,T.scale.setScalar(2.65*(G.radius+G.extension)),E(),A(k),!ce||re||_?.solo!==G.solo&&j!=="ceiling"&&j!=="heart"?Ie(re||"front"):(j.startsWith("edit")&&_&&(G.sides!==_.sides||G.height!==_.height||G.radius!==_.radius||G.rise!==_.rise||G.tipScale!==_.tipScale||G.yaw!==_.yaw)||["ceiling","heart"].includes(j)&&_&&(G.height!==_.height||G.radius!==_.radius||G.course!==_.course||G.tiers!==_.tiers||G.depth!==_.depth||G.coreRatio!==_.coreRatio))&&Ie(j),ce=!0,Z(!0),{ms:J.ms,parts:[...M.keys()],updated:J.update.size,triangles:[...M.values()].reduce((C,L)=>C+L.userData.count,0),warn:J.warnings,anchor:P}}let B=new Je,Y=new No,ie;return o.addEventListener("pointerdown",N=>{ie=[N.clientX,N.clientY,N.button]}),o.addEventListener("pointerup",N=>{if(!ie||ie[2]!==0||Math.hypot(ie[0]-N.clientX,ie[1]-N.clientY)>4)return;let G=o.getBoundingClientRect();B.set((N.clientX-G.left)/G.width*2-1,1-(N.clientY-G.top)/G.height*2),Y.setFromCamera(B,s);let re=Y.intersectObjects([...M.values()].filter(J=>J.visible),!1)[0];e(re?.object.userData.id||0)}),{accept:b,look:Ie,spin:le,highlight:A,software:c,phase:he,annotate(N){Fe=N,et.hidden=!N,Z()},get view(){return j},known:()=>({anchor:P,known:Object.fromEntries([...M].map(([N,G])=>[N,G.userData.key]))}),preview(N){U=N,E()},explode(N){S=N,E()},solo(N){W=N,E(),Ie("front")},zoom(N){s.position.sub(u.target).multiplyScalar(N).add(u.target),u.update(),Z()},lines(N){w=N;for(let G of M.values())G.material.forEach(re=>{re.wireframe=w,re.needsUpdate=!0});Z()}}}var Lb={style:{display:"none"},xmlns:"http://www.w3.org/2000/svg"},Ub=["id"],Fb=["d"],kb={class:"bar"},Bb={class:"books"},Vb=["onClick","disabled"],zb={class:"row topActions"},Hb=["title"],Gb=["onClick"],Wb=["onChange"],$b=["onClick","disabled"],Xb=["onClick"],qb={key:1,class:"export"},Yb=["onClick"],Kb=["onClick"],Zb={class:"rail","aria-label":"\u6784\u4EF6"},jb=["onClick"],Jb={class:"desk"},Qb={class:"mist",viewBox:"0 0 1000 460",preserveAspectRatio:"none","aria-hidden":"true"},eM=["transform"],tM=["transform"],nM=["transform"],iM=["transform"],sM={key:0,class:"tablet"},rM=["onContextmenu"],oM={class:"statusTop"},aM={class:"row segments"},lM=["onClick"],cM={class:"row segments quality",title:"\u6D41\u7545\u6A21\u5F0F\u964D\u4F4E\u74E6\u7247\u3001\u5B9D\u9876\u548C\u66F2\u7EBF\u7684\u91C7\u6837\uFF1B\u5BFC\u51FA\u4F7F\u7528\u539F\u59CB\u7CBE\u5EA6"},uM=["onClick"],hM={key:1,class:"strip"},dM={class:"row"},fM=["onClick"],pM={key:0},mM=["onUpdate:modelValue"],gM=["onClick"],_M={key:2,class:"walk"},yM={class:"split"},vM=["onClick"],xM={class:"process"},bM=["onClick"],MM={key:3,class:"loading"},SM={key:4,class:"error"},EM=["onClick"],wM=["onClick"],TM={key:5,class:"notice"},AM={class:"footTools"},CM={key:0,class:"infochip"},RM=["onClick"],NM=["onClick"],PM={key:1,class:"row explode"},IM=["onUpdate:modelValue"],DM=["onClick"],OM={class:"row dock"},LM=["onClick"],UM=["onClick"],FM=["onClick"],kM=["onClick"],BM=["onClick"],VM=["onClick"],zM=["onClick"],HM=["onClick"],GM=["onClick"],WM={class:"baseStatus"},$M={class:"side"},XM={class:"bar2"},qM={key:0,class:"row mode"},YM=["onClick"],KM=["onClick"],ZM=["onClick"],jM={class:"row action"},JM=["disabled","onClick"],QM=["disabled","onClick"],eS=["onClick"],tS={key:0,class:"title"},nS={key:1,class:"study"},iS={key:0,class:"studyTabs"},sS=["onClick"],rS=["href"],oS={class:"lesson"},aS=["onClick"],lS={class:"swatches"},cS=["onClick"],uS=["onUpdate:modelValue"],hS=["value"],dS=["onClick"],fS={class:"shapes"},pS=["onClick"],mS={viewBox:"0 0 62 58"},gS=["points"],_S=["points"],yS=["d"],vS={class:"plan"},xS={viewBox:"0 0 186 170","aria-label":"\u4EAD\u5B50\u5F00\u95F4\u5E73\u9762"},bS=["aria-label","onClick","onKeydown"],MS=["d","fill"],SS=["d"],ES=["x1","y1","x2","y2","stroke-dasharray"],wS=["cx","cy"],TS=["cx","cy"],AS=["x","y"],CS={key:2,class:"lesson row"},RS=["onClick","aria-pressed"],NS={key:3,class:"studyTabs"},PS=["onClick"],IS={key:4,class:"lesson"},DS=["onClick"],OS={key:5,class:"shortcuts row"},LS=["onClick"],US=["onClick"],FS={class:"brushes"},kS=["onClick"],BS={class:"brushName split"},VS=["value","onChange"],zS=["value"],HS=["onClick"],GS={class:"caption"},WS=["onClick"],$S={key:1,class:"samples row"},XS=["onClick"],qS=["onClick"],YS={key:0},KS={key:2,class:"samples row"},ZS=["onClick","disabled"],jS=["disabled","onClick"],JS=["onClick","disabled"],QS=["onClick"],eE=["onPointerdown","onPointermove","onPointerup","onPointercancel","onLostpointercapture"],tE=["x","y"],nE=["d"],iE={x:"12",y:"19",fill:"#dae1c6","font-size":"10"},sE=["transform"],rE=["d"],oE=["d","fill","stroke"],aE=["d","onClick"],lE={key:1},cE=["points"],uE=["data-handle","cx","cy","onPointerdown"],hE=["data-point","cx","cy","r","fill","stroke","onPointerdown"],dE={key:1,"pointer-events":"none"},fE=["d"],pE=["d","transform"],mE=["points"],gE=["cx","cy"],_E=["cx","cy"],yE={class:"split nibFoot"},vE={key:0},xE={key:1},bE={class:"row"},ME=["onClick"],SE=["onClick"],EE=["onClick"],wE={key:3,class:"caption instruction"},TE={class:"penbuttons row"},AE=["onClick"],CE=["onClick"],RE={key:0,class:"pointbar row"},NE=["aria-label","value","onChange"],PE=["onClick"],IE=["onClick"],DE={class:"toolsGrid"},OE=["onClick"],LE=["onClick"],UE=["onClick"],FE=["onClick"],kE=["onClick"],BE=["onClick","disabled"],VE=["onClick"],zE=["onClick"],HE={class:"drawextras row"},GE=["onClick"],WE=["onClick"],$E=["onClick"],XE={key:0,class:"directory"},qE={class:"find row"},YE=["onUpdate:modelValue","onInput"],KE={class:"row filter"},ZE=["onUpdate:modelValue","onChange"],jE=["value"],JE=["onUpdate:modelValue"],QE=["value"],e1={class:"caption"},t1=["open"],n1={key:0},i1=["data-id"],s1={class:"split"},r1=["title","onClick"],o1=["aria-label","min","max","step","value","onChange"],a1=["aria-label","aria-pressed","id","onClick"],l1=["aria-label","id","onUpdate:modelValue"],c1=["value"],u1=["onClick"],h1=["title","onClick"],d1={key:0,class:"note"},f1={key:0},p1=["onClick"],m1=["aria-label","id","min","max","step","onUpdate:modelValue"],g1=["aria-label","id","onUpdate:modelValue"],_1={key:3,class:"vec"},y1=["aria-label","min","max","value","onChange"],v1={key:4,class:"chooser row"},x1=["title","aria-label","value","onInput"],b1=["id","aria-label","value","onChange"],M1={key:0,value:""},S1={key:1,disabled:"",value:"__custom"},E1=["value"],w1=["value"],T1={key:5,class:"upload"},A1={class:"row"},C1=["aria-label","onChange"],R1=["onClick"],N1={key:0,class:"row"},P1=["value","onChange"],I1=["value","onChange"],D1={key:1,class:"muted"},O1={class:"muted"},L1=["onClick"],U1=["onClick"];function Hp(t,e){let n=rd("ico");return te(),ne(He,null,[(te(),ne("svg",Lb,[O("defs",null,[(te(!0),ne(He,null,it(t.icons,(i,s)=>(te(),ne("symbol",{id:"ic-"+s,key:s,viewBox:"0 0 24 24"},[O("path",{d:i},null,8,Fb)],8,Ub))),128))])])),O("header",kb,[e[2]||(e[2]=O("div",{class:"brand"},[O("img",{src:"/mark.svg",width:"40",height:"40",alt:""}),O("h1",null,"\u4EAD\u4E2D\u4E00\u8BFE"),O("span",null,"\u6816\u971E\u4EAD\u8425\u9020\u574A")],-1)),O("div",Bb,[(te(),ne(He,null,it([["design","\u8425\u9020","base"],["draw","\u753B\u6837","brush"],["color","\u8BBE\u8272","hue"],["history","\u5BFB\u6E90","book"]],([i,s,r])=>O("button",{class:ot({now:t.ui.mode===i}),onClick:o=>t.mode(i),disabled:!t.fields.length},[nt(n,{k:r},null,8,["k"]),Mt(Ce(s),1)],10,Vb)),64))]),O("div",zb,[O("div",{class:ot(["connected",{bad:t.offline}]),title:t.version?"\u672C\u673A Blender "+t.version:"\u6B63\u5728\u8FDE\u63A5"},[e[0]||(e[0]=O("i",null,null,-1)),Mt(Ce(t.offline?"\u672A\u8FDE\u63A5":t.version?"Blender "+t.version:"\u8FDE\u63A5\u4E2D"),1)],10,Hb),O("button",{class:"flat",title:"\u5BFC\u5165\u4FDD\u5B58\u8FC7\u7684 JSON\uFF0C\u517C\u5BB9\u63D0\u6848\u6837\u4F8B",onClick:i=>t.file.click()},[nt(n,{k:"up"}),e[1]||(e[1]=Mt("\u5BFC\u5165",-1))],8,Gb),O("input",{ref:"file",hidden:"",type:"file",accept:".json",onChange:t.readFile},null,40,Wb),O("button",{class:"save",onClick:i=>t.menu=!t.menu,disabled:!t.fields.length||t.saving},[nt(n,{k:"save"}),Mt(Ce(t.saving?"\u4FDD\u5B58\u4E2D":"\u4FDD\u5B58\u4F5C\u54C1"),1),nt(n,{k:"chev"})],8,$b)])]),t.menu?(te(),ne("div",{key:0,class:"blanket",onClick:i=>t.menu=!1},null,8,Xb)):ze("v-if",!0),t.menu?(te(),ne("section",qb,[O("h3",null,Ce(t.d.text||"\u6211\u7684\u4EAD\u5B50"),1),(te(!0),ne(He,null,it(t.files,([i,s,r])=>(te(),ne("button",{onClick:o=>t.save(i)},[O("strong",null,Ce(s),1),O("small",null,Ce(r),1)],8,Yb))),256)),O("button",{class:"exit",onClick:t.stop},"\u505C\u6B62\u672C\u673A\u670D\u52A1",8,Kb)])):ze("v-if",!0),O("main",{class:ot({wider:t.ui.mode==="draw"||t.ui.codex})},[O("nav",Zb,[(te(!0),ne(He,null,it(t.sections,i=>(te(),ne("button",{key:i[0],class:ot({chosen:t.tab===i[0]}),onClick:s=>t.ui.mode==="history"?(t.tab=i[0],t.up()):t.branch(i[0])},[nt(n,{k:i[0]},null,8,["k"]),Mt(Ce(i[1]),1)],10,jb))),128))]),O("section",Jb,[(te(),ne("svg",Qb,[(te(),ne(He,null,it([0,1],(i,s)=>O("g",{transform:i?"translate(1000 26) scale(-1 1)":"",fill:"none",stroke:"#758879","stroke-width":"1"},[(te(),ne(He,null,it(19,r=>O("path",{transform:"translate("+-r*3+" "+r*4+")",d:"M-20 105C36 92 76 53 96 70S137 126 160 117S184 72 221 106S269 172 311 169S369 191 412 200"},null,8,tM)),64)),(te(),ne(He,null,it(24,r=>O("path",{transform:"translate("+r*3+" "+r*5+")",d:"M-100 223Q-32 163 10 187T90 220T196 244T318 281"},null,8,nM)),64)),(te(),ne(He,null,it(14,r=>O("path",{transform:"translate(0 "+r*6+")",d:"M-55 257Q58 238 117 288T261 310T397 338"},null,8,iM)),64))],8,eM)),64))])),(te(),ne(He,null,it(["nw","sw","ne","se"],i=>O("span",{class:ot(["keycorner",i])},null,2)),64)),!t.ui.phase&&!t.d.solo&&!t.ui.plates&&["front","corner","edit10"].includes(t.cam)&&!t.isolated?(te(),ne("div",sM,[O("span",null,Ce(t.ui.mode==="draw"?t.dr.sheet[0]+"\u753B\u6837":t.d.text||"\u65E0\u9898\u4EAD"),1),O("em",null,Ce(t.ui.mode==="draw"?"\u5236\u6837":"\u8425\u9020"),1)])):ze("v-if",!0),O("div",{id:"stage",ref:"holder",onContextmenu:to(()=>{},["prevent"])},null,40,rM),O("div",oM,[O("div",aM,[(te(!0),ne(He,null,it(t.views,([i,s])=>(te(),ne("button",{key:i,class:ot({active:t.cam===i}),onClick:r=>t.view(i)},Ce(s),11,lM))),128))]),O("div",cM,[(te(),ne(He,null,it([["fast","\u6D41\u7545"],["full","\u7CBE\u7EC6"]],([i,s])=>O("button",{class:ot({active:t.quality===i}),onClick:r=>t.quality=i},Ce(s),11,uM)),64))])]),t.d.solo?(te(),ne("section",hM,[O("div",dM,[(te(!0),ne(He,null,it(t.options("layer"),(i,s)=>(te(),ne("button",{class:ot({lit:t.d.layer===s}),onClick:r=>t.setLayer(s)},Ce(["\u5B8C\u6574\u5C4B\u9876","\u63ED\u74E6\u770B\u693D","\u4E0A\u67B6\u85FB\u4E95","\u53EA\u770B\u4E0B\u67B6"][s]),11,fM))),256))]),t.d.layer!==3?(te(),ne("label",pM,[On(O("input",{type:"checkbox","onUpdate:modelValue":i=>t.d.frame=i},null,8,mM),[[Vd,t.d.frame]]),e[3]||(e[3]=Mt("\u5E26\u6597\u62F1\u989D\u678B",-1))])):ze("v-if",!0),O("button",{title:"\u9000\u51FA\u5C4B\u9876\u5355\u663E","aria-label":"\u9000\u51FA\u5C4B\u9876\u5355\u663E",onClick:t.toggleRoof},[nt(n,{k:"hide"})],8,gM)])):ze("v-if",!0),t.ui.phase?(te(),ne("div",_M,[O("div",yM,[O("b",null,Ce("\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[t.ui.phase-1])+"\u3000"+Ce(t.phases[t.ui.phase-1][1]),1),O("button",{onClick:i=>t.phase(0)},[e[4]||(e[4]=Mt("\u9000\u51FA\u5DE5\u5E8F ",-1)),nt(n,{k:"hide"})],8,vM)]),O("p",null,Ce(t.phases[t.ui.phase-1][2]),1),O("div",xM,[(te(!0),ne(He,null,it(t.phases,(i,s)=>(te(),ne("button",{class:ot({done:s<t.ui.phase,here:s===t.ui.phase-1}),onClick:r=>t.phase(s+1)},Ce(i[0]),11,bM))),256))])])):ze("v-if",!0),!t.ready&&!t.error?(te(),ne("div",MM,[e[5]||(e[5]=O("img",{src:"/mark.svg",width:"54"},null,-1)),O("b",null,Ce(t.version?"\u6B63\u5728\u751F\u6210\u6816\u971E\u4EAD":"\u6B63\u5728\u8FDE\u63A5\u672C\u673A Blender"),1),e[6]||(e[6]=O("span",null,"\u51E0\u4F55\u8282\u70B9\u751F\u6210 \xB7 \u6309\u6784\u4EF6\u88C5\u914D",-1))])):ze("v-if",!0),t.error?(te(),ne("div",SM,[Mt(Ce(t.error),1),t.stopped?ze("v-if",!0):(te(),ne("button",{key:0,onClick:t.reconnect},"\u91CD\u8BD5",8,EM)),t.past.length&&!t.stopped?(te(),ne("button",{key:1,onClick:i=>t.undo()},"\u64A4\u9500",8,wM)):ze("v-if",!0)])):ze("v-if",!0),t.notice?(te(),ne("div",TM,Ce(t.notice),1)):ze("v-if",!0),O("div",AM,[t.picked?(te(),ne("div",CM,[O("b",null,Ce(t.partNames[t.picked]),1),O("button",{onClick:i=>t.isolate(t.isolated?0:t.picked)},Ce(t.isolated?"\u8FD4\u56DE\u7EC4\u5408":"\u5355\u72EC\u770B"),9,RM),O("button",{"aria-label":"\u53D6\u6D88\u9009\u4E2D",onClick:i=>t.pick(0)},[nt(n,{k:"hide"})],8,NM)])):ze("v-if",!0),t.dissect?(te(),ne("div",PM,[e[7]||(e[7]=Mt("\u5206\u5C42\u8DDD\u79BB",-1)),On(O("input",{type:"range","aria-label":"\u5206\u5C42\u8DDD\u79BB",min:"0",max:"100",step:"1","onUpdate:modelValue":i=>t.distance=i},null,8,IM),[[Qr,t.distance,void 0,{number:!0}]]),O("button",{onClick:t.toggleExpand},"\u6536\u5408",8,DM)])):ze("v-if",!0),O("div",OM,[O("button",{title:"\u7F29\u5C0F",onClick:i=>t.zoom(1.17)},[nt(n,{k:"minus"})],8,LM),O("button",{title:"\u653E\u5927",onClick:i=>t.zoom(.86)},[nt(n,{k:"plus"})],8,UM),O("button",{title:"\u9002\u5E94\u89C6\u7A97",onClick:t.fit},[nt(n,{k:"fit"})],8,FM),e[11]||(e[11]=O("i",null,null,-1)),O("button",{title:"\u6784\u4EF6\u9898\u7B7E",class:ot({lit:t.ui.plates}),onClick:t.labelMode},[nt(n,{k:"tag"}),e[8]||(e[8]=O("span",null,"\u9898\u7B7E",-1))],10,kM),O("button",{title:"\u8425\u9020\u5DE5\u5E8F",class:ot({lit:t.ui.phase}),onClick:i=>t.phase(t.ui.phase?0:1)},[nt(n,{k:"build"}),e[9]||(e[9]=O("span",null,"\u5DE5\u5E8F",-1))],10,BM),e[12]||(e[12]=O("i",null,null,-1)),O("button",{title:"\u73AF\u7ED5",class:ot({lit:t.turn}),onClick:i=>t.turn=!t.turn},[nt(n,{k:"rotate"})],10,VM),O("button",{title:"\u7EBF\u6846",class:ot({lit:t.wire}),onClick:i=>t.wire=!t.wire},[nt(n,{k:"lines"})],10,zM),O("button",{title:"\u5206\u5C42\u62C6\u89E3",class:ot({lit:t.dissect}),onClick:t.toggleExpand},[nt(n,{k:"expand"}),e[10]||(e[10]=O("span",null,"\u62C6\u89E3",-1))],10,HM),e[13]||(e[13]=O("i",null,null,-1)),O("button",{class:ot(["cut",{lit:t.d.solo}]),onClick:t.toggleRoof},[nt(n,{k:"roof"}),Mt(Ce(t.d.solo?"\u8FD8\u539F\u5168\u4EAD":"\u5355\u663E\u5C4B\u9876"),1)],10,GM)])]),O("div",WM,[O("span",{class:ot({busy:t.busy,bad:t.offline})},[e[14]||(e[14]=O("i",null,null,-1)),Mt(Ce(t.offline?"\u670D\u52A1\u672A\u8FDE\u63A5":t.busy?"\u51E0\u4F55\u8282\u70B9\u66F4\u65B0\u4E2D":t.ready?t.stats:"\u6B63\u5728\u88C5\u914D"),1)],2),e[15]||(e[15]=O("span",{class:"help"},"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u9009\u6784\u4EF6",-1))])]),O("aside",$M,[O("div",XM,[t.ui.mode==="design"?(te(),ne("div",qM,[O("button",{class:ot({on:!t.ui.codex}),onClick:t.closePanel},"\u5E38\u7528",10,YM),O("button",{class:ot({on:t.ui.codex}),onClick:i=>t.bookmark("")},[e[16]||(e[16]=Mt("\u5168\u8C31 ",-1)),O("small",null,Ce(t.fields.length),1)],10,KM)])):(te(),ne("button",{key:1,class:"backtab",onClick:i=>t.mode("design")},"\u2039\u3000\u8FD4\u56DE\u8425\u9020",8,ZM)),O("div",jM,[O("button",{title:"\u64A4\u9500 Ctrl+Z",disabled:!t.past.length,onClick:i=>t.undo()},[nt(n,{k:"undo"})],8,JM),O("button",{title:"\u91CD\u505A Ctrl+Shift+Z",disabled:!t.future.length,onClick:i=>t.undo(!0)},[nt(n,{k:"redo"})],8,QM),O("button",{title:"\u6062\u590D\u539F\u59CB\u53C2\u6570",onClick:t.reset},[nt(n,{k:"reset"})],8,eS)])]),t.fields.length?(te(),ne("div",{key:0,ref:"scroll",class:ot(["content",t.ui.mode])},[t.ui.mode!=="draw"?(te(),ne("div",tS,[O("small",null,Ce(t.ui.mode==="color"?"\u6750\u8D28 \xB7 \u56DB\u5341\u4E09\u5904":t.ui.mode==="design"&&t.ui.codex?"\u51E0\u4F55\u8282\u70B9 \xB7 \u5206\u4EF6\u76EE\u5F55":t.heading[3]+"\u3000/\u3000"+t.heading[1]),1),O("h2",null,Ce(t.ui.mode==="color"?"\u4E39\u9752\u8BBE\u8272":t.ui.mode==="design"&&t.ui.codex?"\u8425\u9020\u5168\u8C31":t.heading[2]),1)])):ze("v-if",!0),t.ui.mode==="history"?(te(),ne("div",nS,[["well","heart"].includes(t.tab)?(te(),ne("div",iS,[(te(!0),ne(He,null,it(t.stories,(i,s)=>(te(),ne("button",{class:ot({on:t.d.style===s+7}),onClick:r=>t.showWell(s)},Ce(i[0]),11,sS))),256))])):ze("v-if",!0),O("h3",null,Ce(t.story[2]),1),O("b",null,Ce(t.story[1]),1),O("p",null,Ce(t.story[3]),1),O("a",{href:t.sources[t.story[5]][1],target:"_blank",rel:"noopener noreferrer"},Ce(t.sources[t.story[5]][0])+" \u2197",9,rS),O("div",oS,[O("b",null,Ce(t.story[6]),1),O("p",null,Ce(t.story[4]),1)]),O("button",{class:"primary",onClick:t.learn},Ce(t.lessonText),9,aS),e[17]||(e[17]=O("p",{class:"muted"},"\u753B\u9762\u4E2D\u7684\u6816\u971E\u4EAD\u662F\u5F53\u4EE3\u53C2\u6570\u5316\u8BBE\u8BA1\u3002\u4E0A\u65B9\u53F2\u4F8B\u7528\u4E8E\u6BD4\u8F83\u6784\u9020\u6216\u7EB9\u6837\uFF0C\u5386\u53F2\u540D\u79F0\u4EE5\u8D44\u6599\u4E3A\u51C6\u3002",-1))])):ze("v-if",!0),t.ui.mode==="color"?(te(),ne(He,{key:2},[O("div",lS,[(te(!0),ne(He,null,it(t.themes,([i,s],r)=>(te(),ne("button",{onClick:o=>t.colorTheme(r)},[O("span",null,[(te(!0),ne(He,null,it(s,o=>(te(),ne("i",{style:ui({background:o})},null,4))),256))]),Mt(Ce(i),1)],8,cS))),256))]),e[19]||(e[19]=O("p",{class:"caption"},"\u5148\u9009\u6574\u4EAD\u914D\u8272\uFF0C\u518D\u70B9\u5404\u5904\u8272\u5757\u81EA\u8C03\u3002\u9009\u300C\u4E39\u6979\u9EDB\u74E6\u300D\u53EF\u6062\u590D\u539F\u59CB\u6750\u8D28\u3002",-1)),On(O("select",{class:"palette","onUpdate:modelValue":i=>t.ui.palette=i,"aria-label":"\u5206\u9879\u66FF\u6362\u6750\u8D28"},[e[18]||(e[18]=O("option",{value:""},"\u5168\u90E8\u6750\u8D28\u7EC4",-1)),(te(!0),ne(He,null,it(t.folios,i=>(te(),ne("option",{value:i},Ce(i),9,hS))),256))],8,uS),[[eo,t.ui.palette]])],64)):ze("v-if",!0),t.ui.mode==="design"&&!t.ui.codex?(te(),ne(He,{key:3},[t.shapeFor[t.tab]?(te(),ne("button",{key:0,class:"pickbrush",onClick:i=>t.connect(t.shapeFor[t.tab])},[nt(n,{k:"brush"}),Mt(" \u81EA\u7ED8"+Ce(t.sheets[t.shapeFor[t.tab]][0]),1),e[20]||(e[20]=O("span",null,"\u8D1D\u585E\u5C14\u753B\u6837\u3000\u2192",-1))],8,dS)):ze("v-if",!0),t.tab==="base"?(te(),ne(He,{key:1},[O("div",fS,[(te(),ne(He,null,it([4,6,8],i=>O("button",{key:i,onClick:s=>t.d.sides=i,class:ot({on:t.d.sides===i})},[(te(),ne("svg",mS,[O("polygon",{points:t.polygon(i,24),fill:"none","stroke-width":"1.55"},null,8,gS),O("polygon",{points:t.polygon(i,18),fill:"none"},null,8,_S),O("path",{d:t.spokes(i),"stroke-width":".75"},null,8,yS),e[21]||(e[21]=O("circle",{cx:"31",cy:"29",r:"2.6"},null,-1))])),Mt(Ce({4:"\u56DB",6:"\u516D",8:"\u516B"}[i])+"\u89D2\u4EAD",1)],10,pS)),64))]),e[26]||(e[26]=O("div",{class:"lesson concise"},"\u8BD5\u7740\u62AC\u9AD8\u67F1\u5B50\uFF0C\u89C2\u5BDF\u6597\u62F1\u3001\u989D\u678B\u4E0E\u5C4B\u76D6\u600E\u6837\u4E00\u8D77\u5347\u9AD8\u3002",-1)),O("div",vS,[O("div",null,[e[22]||(e[22]=O("b",null,"\u62E9\u95F4\u5F00\u95E8",-1)),e[23]||(e[23]=O("p",null,[Mt("\u70B9\u7F16\u53F7\u5F00\u5408\u5165\u53E3"),O("br"),Mt("\u987A\u65F6\u9488 \xB7 \u81F3\u591A\u56DB\u95F4")],-1)),O("small",null,"\u5DF2\u5F00 "+Ce(t.gates.length)+" \u95F4",1)]),(te(),ne("svg",xS,[e[24]||(e[24]=O("circle",{cx:"93",cy:"85",r:"54",class:"ruler"},null,-1)),(te(!0),ne(He,null,it(t.gateDiagram,i=>(te(),ne("g",{key:i.i,class:ot({open:i.draw}),role:"button",tabindex:"0","aria-label":"\u5F00\u95F4 "+i.i,onClick:s=>t.toggleGate(i.i),onKeydown:Hd(to(s=>t.toggleGate(i.i),["prevent"]),["enter"])},[O("path",{d:"M93 85L"+i.a.join(" ")+"L"+i.b.join(" ")+"Z",fill:i.draw?"#b2693915":"transparent",class:"wedge"},null,8,MS),O("path",{d:"M93 85L"+i.a.join(" "),stroke:"#27353824","stroke-dasharray":"3 3"},null,8,SS),O("line",{x1:i.a[0],y1:i.a[1],x2:i.b[0],y2:i.b[1],stroke:"currentColor","stroke-width":"2.4","stroke-dasharray":i.draw?"4 7":"none"},null,8,ES),O("circle",{cx:i.a[0],cy:i.a[1],r:"3.3",fill:"#8b4b2a"},null,8,wS),O("circle",{cx:i.text[0],cy:i.text[1],r:"11.4",class:"gateDot"},null,8,TS),O("text",{x:i.text[0],y:i.text[1]+4.3,"text-anchor":"middle"},Ce(i.i),9,AS)],42,bS))),128)),e[25]||(e[25]=O("path",{d:"M93 78l7 7-7 7-7-7Z",stroke:"#b9975d",fill:"none"},null,-1))]))])],64)):ze("v-if",!0),t.tab==="roof"?(te(),ne("div",CS,[e[27]||(e[27]=O("b",null,"\u5355\u72EC\u663E\u793A\u5C4B\u9876",-1)),O("button",{class:ot(["switch",{on:t.d.solo}]),onClick:t.toggleRoof,"aria-pressed":t.d.solo,"aria-label":"\u5355\u72EC\u663E\u793A\u5C4B\u9876"},null,10,RS)])):ze("v-if",!0),t.tab==="well"?(te(),ne("div",NS,[(te(!0),ne(He,null,it(t.stories,(i,s)=>(te(),ne("button",{class:ot({on:t.d.style===s+7}),onClick:r=>t.showWell(s)},Ce(i[0]),11,PS))),256))])):ze("v-if",!0),t.tab==="heart"&&(!t.d.ceiling||t.d.style<7||!t.d.roof&&!t.d.solo)?(te(),ne("div",IS,[e[28]||(e[28]=Mt("\u4E95\u5FC3\u9700\u8981\u4E00\u5EA7\u85FB\u4E95\u3002",-1)),O("button",{onClick:i=>t.showWell(2)},"\u5207\u6362\u5230\u5706\u5149\u4F1E\u76D6 \u2192",8,DS)])):ze("v-if",!0),["well","heart"].includes(t.tab)?(te(),ne("div",OS,[O("button",{onClick:i=>t.view(t.tab==="heart"?"heart":"ceiling")},"\u4EF0\u89C6"+Ce(t.tab==="heart"?"\u4E95\u5FC3":"\u85FB\u4E95"),9,LS),O("button",{onClick:i=>t.tab==="heart"?t.openTab("well"):t.connect("p424")},Ce(t.tab==="heart"?"\u5207\u6362\u85FB\u4E95":"\u81EA\u7ED8\u4E95\u5FC3")+" \u2192",9,US)])):ze("v-if",!0)],64)):ze("v-if",!0),t.ui.mode==="draw"?(te(),ne(He,{key:4},[O("div",FS,[(te(!0),ne(He,null,it(t.nibs.slice(0,4),i=>(te(),ne("button",{class:ot({pressed:t.ui.draw===i}),onClick:s=>t.connect(i)},Ce(t.sheets[i][0]),11,kS))),256))]),O("div",BS,[O("select",{"aria-label":"\u753B\u6837\u90E8\u4F4D",value:t.ui.draw,onChange:i=>t.connect(i.target.value)},[(te(!0),ne(He,null,it(t.nibs,i=>(te(),ne("option",{value:i},Ce(t.sheets[i][0])+" \xB7 "+Ce(["p168","p316","p330","p65","p67","p278","p284","p365"].includes(i)?"\u65CB\u8F6C\u6BCD\u7EBF":"\u8D1D\u585E\u5C14\u66F2\u7EBF"),9,zS))),256))],40,VS),O("button",{onClick:t.detail},[nt(n,{k:"fit"}),e[29]||(e[29]=Mt("\u7279\u5199",-1))],8,HS)]),O("p",GS,Ce(t.dr.sheet[3]),1),!t.dr.linked||t.d.solo?(te(),ne("button",{key:0,class:"primary",onClick:i=>t.connect(t.ui.draw)},"\u542F\u7528"+Ce(t.dr.sheet[0])+"\u81EA\u7ED8\u5E76\u663E\u793A\u5168\u4EAD",9,WS)):ze("v-if",!0),t.dr.sel.pen?(te(),ne("div",KS,[O("button",{onClick:i=>t.dr.finishPen(),disabled:!t.dr.usablePen},"\u6536\u7B14",8,ZS),t.dr.many?(te(),ne("button",{key:0,disabled:t.dr.ink.length<3,onClick:i=>t.dr.finishPen(!0)},"\u95ED\u5408\u6536\u7B14",8,jS)):ze("v-if",!0),O("button",{onClick:i=>t.dr.ink.pop(),disabled:!t.dr.ink.length},"\u9000\u4E00\u70B9",8,JS),O("button",{onClick:i=>t.dr.beginPen("")},"\u53D6\u6D88",8,QS)])):(te(),ne("div",$S,[O("button",{onClick:i=>t.dr.preset(""),class:ot({pressed:!t.d[t.ui.draw]})},"\u539F\u6837",10,XS),(te(!0),ne(He,null,it(t.dr.choices,i=>(te(),ne("button",{onClick:s=>t.dr.preset(i)},Ce(i),9,qS))),256)),t.d[t.ui.draw]?(te(),ne("small",YS,"\u5DF2\u81EA\u7ED8")):ze("v-if",!0)])),O("div",{class:ot(["inkpad",{inking:t.dr.sel.pen}])},[(te(),ne("svg",{class:"paper",viewBox:"0 0 360 232",ref:"artboard",onPointerdown:t.dr.place,onPointermove:t.dr.move,onPointerup:t.dr.end,onPointercancel:t.dr.end,onLostpointercapture:t.dr.end,"aria-label":"\u8D1D\u585E\u5C14\u753B\u677F"},[O("defs",null,[O("pattern",{id:"weave",x:t.dr.cv.x,y:t.dr.cv.y,width:"20",height:"20",patternUnits:"userSpaceOnUse"},[...e[30]||(e[30]=[O("path",{d:"M20 0H0V20",fill:"none",stroke:"#a7d4bd","stroke-opacity":".18","stroke-width":".85"},null,-1)])],8,tE)]),e[31]||(e[31]=O("path",{class:"blankBoard",fill:"url(#weave)",d:"M0 0h360v232H0z"},null,-1)),O("path",{d:"M"+t.dr.cv.x+" 0V232 M0 "+t.dr.cv.y+"H360",stroke:"#f4d28c","stroke-opacity":".52","stroke-width":".9","stroke-dasharray":"5 4"},null,8,nE),O("text",iE,Ce(t.dr.lathe?"\u8F74\u5BF9\u79F0 \xB7 X \u534A\u5F84 / Z \u9AD8\u5EA6":"\u6B63\u89C6 \xB7 X / Z"),1),t.dr.sel.pen!=="new"?(te(),ne("g",{key:0,style:ui(t.dr.sel.pen?{pointerEvents:"none",opacity:.58}:{})},[t.dr.lathe?(te(),ne("g",{key:0,transform:"translate("+2*t.dr.cv.x+" 0) scale(-1 1)"},[(te(!0),ne(He,null,it(t.dr.data,i=>(te(),ne("path",{d:t.dr.path(i),stroke:"#f3d092",fill:"none","stroke-width":"1.7",opacity:".54"},null,8,rE))),256))],8,sE)):ze("v-if",!0),(te(!0),ne(He,null,it(t.dr.data,(i,s)=>(te(),ne("g",{key:s},[O("path",{d:t.dr.path(i),fill:i[0]?"#efc56e12":"none",stroke:t.dr.sel.line===s?"#ffd58a":"#b6d5c3","stroke-width":"2.1","stroke-linejoin":"round"},null,8,oE),O("path",{d:t.dr.path(i),stroke:"transparent",fill:"none","stroke-width":"10",style:{cursor:"crosshair"},onClick:r=>{t.dr.sel.line=s,t.dr.sel.index=0}},null,8,aE)]))),128)),t.dr.point?(te(),ne("g",lE,[O("polyline",{points:[t.dr.grip(2),t.dr.xy(t.dr.point),t.dr.grip(4)].join(" "),fill:"none",stroke:"#e9ebe3","stroke-width":"1.1"},null,8,cE),(te(),ne(He,null,it([2,4],i=>O("circle",{class:"handle","data-handle":i,cx:t.dr.grip(i)[0],cy:t.dr.grip(i)[1],r:"5.2",fill:"#e36d41",stroke:"#fff1c7","stroke-width":"1.2",onPointerdown:to(s=>t.dr.start(s,t.dr.sel.line,t.dr.sel.index,i),["prevent"])},null,40,uE)),64))])):ze("v-if",!0),(te(!0),ne(He,null,it(t.dr.data,(i,s)=>(te(),ne("g",{key:"dots"+s},[(te(!0),ne(He,null,it(i[1],(r,o)=>(te(),ne("circle",{class:"knot","data-point":s+"-"+o,cx:t.dr.xy(r)[0],cy:t.dr.xy(r)[1],r:t.dr.sel.line===s&&t.dr.sel.index===o?5.6:3.4,fill:t.dr.sel.line===s&&t.dr.sel.index===o?"#fff0ab":"#174039",stroke:t.dr.sel.line===s?"#ffeab8":"#b9dace","stroke-width":"1.6",onPointerdown:to(a=>t.dr.start(a,s,o,0),["prevent"])},null,40,hE))),256))]))),128))],4)):ze("v-if",!0),t.dr.sel.pen?(te(),ne("g",dE,[O("path",{d:t.dr.painted,fill:"none",stroke:"#ffcf79","stroke-width":"2.3"},null,8,fE),t.dr.lathe?(te(),ne("path",{key:0,d:t.dr.painted,transform:"translate("+2*t.dr.cv.x+" 0) scale(-1 1)",stroke:"#ffcf7999",fill:"none","stroke-width":"1.5"},null,8,pE)):ze("v-if",!0),(te(!0),ne(He,null,it(t.dr.ink,i=>(te(),ne("g",null,[O("polyline",{points:[t.dr.xy(i,2),t.dr.xy(i,4)].join(" "),fill:"none",stroke:"#e9ebe3","stroke-width":"1.1"},null,8,mE),(te(),ne(He,null,it([2,4],s=>O("circle",{cx:t.dr.xy(i,s)[0],cy:t.dr.xy(i,s)[1],r:"3.5",fill:"#f07d4a"},null,8,gE)),64)),O("circle",{cx:t.dr.xy(i)[0],cy:t.dr.xy(i)[1],r:"4",fill:"#fff4ce"},null,8,_E)]))),256))])):ze("v-if",!0)],40,eE)),O("div",yE,[t.dr.sel.pen?(te(),ne("span",vE,"\u843D\u7B14\u4E2D \xB7 "+Ce(t.dr.ink.length)+" \u70B9",1)):(te(),ne("span",xE,"\u7B2C "+Ce(t.dr.sel.line+1)+" / "+Ce(t.dr.data.length)+" \u7B14\u3000\xB7\u3000\u7B2C "+Ce(t.dr.sel.index+1)+" \u70B9",1)),O("span",bE,[O("button",{onClick:i=>t.dr.zoom(.8),title:"\u7F29\u5C0F\u753B\u677F"},[nt(n,{k:"minus"})],8,ME),O("button",{onClick:i=>t.dr.zoom(1.22),title:"\u653E\u5927\u753B\u677F"},[nt(n,{k:"plus"})],8,SE),O("button",{onClick:t.dr.size,title:"\u9002\u914D\u753B\u677F"},[nt(n,{k:"fit"})],8,EE)])])],2),t.dr.sel.pen?(te(),ne("p",wE,"\u5355\u51FB\u5B9A\u70B9\uFF0C\u6309\u4F4F\u62D6\u51FA\u624B\u67C4\uFF0C\u518D\u70B9\u4E0B\u4E00\u5904\u3002\u6536\u7B14\u540E\u88C5\u914D\u5230\u4EAD\u5B50\u3002")):(te(),ne(He,{key:4},[O("div",TE,[O("button",{onClick:i=>t.dr.beginPen("new")},[nt(n,{k:"brush"}),e[32]||(e[32]=Mt("\u7A7A\u767D\u8D77\u7A3F",-1))],8,AE),t.dr.many?(te(),ne("button",{key:0,onClick:i=>t.dr.beginPen("more")},"\u7EED\u753B\u4E00\u7B14",8,CE)):ze("v-if",!0),e[33]||(e[33]=O("span",null,"\u62D6\u7A7A\u767D\u5E73\u79FB",-1))]),e[34]||(e[34]=O("p",{class:"caption instruction"},"\u62D6\u767D\u70B9\u79FB\u5F62\uFF0C\u62D6\u6731\u70B9\u8C03\u5F27\u3002\u5148\u9009\u7ED3\u70B9\uFF0C\u518D\u5728\u4E0B\u4E00\u6BB5\u52A0\u70B9\u3002",-1)),t.dr.point?(te(),ne("div",RE,[(te(),ne(He,null,it(["X","Z"],(i,s)=>O("label",null,[Mt(Ce(i)+" ",1),O("input",{type:"number","aria-label":"\u7ED3\u70B9 "+i,step:".01",value:t.dr.point[s],onChange:r=>t.dr.number(s,r)},null,40,NE)])),64)),O("button",{class:ot({pressed:t.dr.sel.tangent}),title:"\u4E24\u4E2A\u624B\u67C4\u6CBF\u540C\u4E00\u76F4\u7EBF\u53CD\u5411\u8054\u52A8",onClick:i=>t.dr.sel.tangent=!t.dr.sel.tangent},"\u8054\u67C4",10,PE),O("button",{class:ot({pressed:t.dr.sel.snap}),onClick:i=>t.dr.sel.snap=!t.dr.sel.snap},"\u5438\u9644",10,IE)])):ze("v-if",!0),O("div",DE,[O("button",{onClick:i=>t.dr.action("insert")},"\u52A0\u70B9",8,OE),O("button",{onClick:i=>t.dr.action("remove")},"\u5220\u70B9",8,LE),O("button",{onClick:i=>t.dr.action("smooth")},"\u5706\u6ED1",8,UE),O("button",{onClick:i=>t.dr.action("corner")},"\u8F6C\u6298",8,FE),t.dr.many?(te(),ne(He,{key:0},[O("button",{onClick:i=>t.dr.action("plus")},"\u6DFB\u4E00\u7B14",8,kE),O("button",{onClick:i=>t.dr.action("drop"),disabled:t.dr.data.length<2},"\u5220\u6B64\u7B14",8,BE),O("button",{onClick:i=>t.dr.action("loop")},Ce(t.dr.line?.[0]?"\u5F00\u7B14":"\u95ED\u5408"),9,VE),O("button",{onClick:i=>t.dr.action("flip")},"\u7FFB\u8F6C",8,zE)],64)):ze("v-if",!0)])],64)),O("div",HE,[O("button",{onClick:i=>t.view("front")},"\u5408\u770B\u5168\u4EAD",8,GE),O("button",{onClick:i=>t.bookmark(t.dr.slot.socket)},"\u8282\u70B9\u53C2\u6570",8,WE),O("button",{onClick:i=>t.mode("history")},"\u7EB9\u6837\u5BFB\u6E90",8,$E)])],64)):ze("v-if",!0),t.ui.mode!=="history"?(te(),ne(He,{key:5},[t.ui.codex&&t.ui.mode==="design"?(te(),ne("div",XE,[O("div",qE,[nt(n,{k:"find"}),On(O("input",{type:"search","onUpdate:modelValue":i=>t.ui.search=i,placeholder:"\u641C\u7D22\u540D\u79F0\u3001\u8BF4\u660E\u6216\u6837\u5F0F",onInput:i=>t.ui.page="","aria-label":"\u641C\u7D22\u8282\u70B9"},null,40,YE),[[Qr,t.ui.search]]),O("small",null,Ce(t.chapters)+" / "+Ce(t.fields.length),1)]),O("div",KE,[On(O("select",{"onUpdate:modelValue":i=>t.ui.area=i,"aria-label":"\u8303\u56F4",onChange:i=>t.ui.page=""},[e[35]||(e[35]=O("option",{value:""},"\u5168\u90E8\u90E8\u4F4D",-1)),(te(!0),ne(He,null,it(t.areas,([i,s])=>(te(),ne("option",{value:i},Ce(s),9,jE))),256))],40,ZE),[[eo,t.ui.area]]),On(O("select",{"onUpdate:modelValue":i=>t.ui.page=i,"aria-label":"\u8282\u70B9\u5206\u7EC4"},[e[36]||(e[36]=O("option",{value:""},"\u5168\u90E8\u5206\u7EC4",-1)),(te(!0),ne(He,null,it(t.volumes,i=>(te(),ne("option",{value:i},Ce(i),9,QE))),256))],8,JE),[[eo,t.ui.page]])]),O("p",e1,Ce(t.chapters?"\u5C55\u5F00\u5206\u7EC4\u53EF\u7F16\u8F91\u3002\u70B9\u53C2\u6570\u540D\u67E5\u770B\u8282\u70B9\u8BF4\u660E\u3002":"\u6CA1\u6709\u76F8\u7B26\u7684\u8282\u70B9\uFF0C\u6362\u4E2A\u5173\u952E\u8BCD\u8BD5\u8BD5\u3002"),1)])):ze("v-if",!0),(te(!0),ne(He,null,it(t.groupsToShow,([i,s])=>(te(),ne("details",{class:"chapter",key:t.ui.mode+i+(t.ui.search||t.ui.page),open:!i||!!t.ui.page||!!t.ui.search||!!t.ui.palette&&t.ui.mode==="color"||t.groupsToShow.length===1},[On(O("summary",null,[e[37]||(e[37]=O("i",null,"\u25C7",-1)),O("b",null,Ce(i),1),O("small",null,Ce(s.length),1)],512),[[Bd,!!i]]),(te(!0),ne(He,null,it(s,r=>(te(),ne(He,{key:r.id},[!i&&r.id==="gate1"?(te(),ne("h4",n1,"\u5165\u53E3\u7F16\u53F7 \xB7 \u987A\u65F6\u9488")):ze("v-if",!0),O("div",{class:ot(["field",r.kind]),"data-id":r.id},[O("div",s1,[O("button",{class:ot(["about",{expanded:t.ui.key===r.id}]),title:r.tip||r.socket,onClick:o=>t.ui.key=t.ui.key===r.id?"":r.id},Ce(i?r.socket:r.label),11,r1),r.kind==="number"?(te(),ne("input",{key:0,type:"number","aria-label":r.label+" \u6570\u503C",min:r.lo,max:r.hi,step:r.step,value:t.d[r.id],onChange:o=>t.typeNumber(r,o)},null,40,o1)):ze("v-if",!0),r.kind==="bool"?(te(),ne("button",{key:1,class:ot(["switch",{on:t.d[r.id]}]),"aria-label":r.label,"aria-pressed":t.d[r.id],id:"f-"+r.id,onClick:o=>t.d[r.id]=!t.d[r.id]},null,10,a1)):ze("v-if",!0),r.kind==="menu"?On((te(),ne("select",{key:2,"aria-label":r.label,id:"f-"+r.id,"onUpdate:modelValue":o=>t.d[r.id]=o},[(te(!0),ne(He,null,it(r.options,(o,a)=>(te(),ne("option",{value:a},Ce(o),9,c1))),256))],8,l1)),[[eo,t.d[r.id],void 0,{number:!0}]]):ze("v-if",!0),r.kind==="curve"?(te(),ne("button",{key:3,class:"toDraw",onClick:o=>t.connect(r.id)},[nt(n,{k:"brush"}),Mt(Ce(t.d[r.id]?"\u7F16\u8F91\u753B\u6837":"\u5F00\u59CB\u753B\u6837"),1)],8,u1)):ze("v-if",!0),i?(te(),ne("button",{key:4,class:"resetOne",title:"\u590D\u539F"+r.socket,onClick:o=>t.rewind(r)},"\u21BA",8,h1)):ze("v-if",!0)]),t.ui.key===r.id?(te(),ne("div",d1,[Mt(Ce(r.tip||r.socket)+" ",1),r.lo!==void 0?(te(),ne("span",f1,Ce(r.lo)+" \u81F3 "+Ce(r.hi),1)):ze("v-if",!0),O("small",null,Ce(r.ref),1),O("button",{onClick:o=>t.rewind(r)},"\u590D\u539F",8,p1)])):ze("v-if",!0),r.kind==="number"?On((te(),ne("input",{key:1,"aria-label":r.label,type:"range",id:"f-"+r.id,min:t.low(r),max:t.high(r),step:r.step,"onUpdate:modelValue":o=>t.d[r.id]=o,style:ui({"--fill":100*(t.d[r.id]-t.low(r))/(t.high(r)-t.low(r))+"%"})},null,12,m1)),[[Qr,t.d[r.id],void 0,{number:!0}]]):ze("v-if",!0),r.kind==="text"?On((te(),ne("input",{key:2,"aria-label":r.label,type:"text",id:"f-"+r.id,"onUpdate:modelValue":o=>t.d[r.id]=o,maxlength:"40"},null,8,g1)),[[Qr,t.d[r.id]]]):ze("v-if",!0),r.kind==="vector"?(te(),ne("div",_1,[(te(),ne(He,null,it(["X","Y","Z"],(o,a)=>O("label",null,[Mt(Ce(o),1),O("input",{type:"number","aria-label":r.socket+o,min:r.lo,max:r.hi,step:".01",value:t.d[r.id][a],onChange:l=>t.vector(r,a,l)},null,40,y1)])),64))])):ze("v-if",!0),["object","material","font"].includes(r.kind)?(te(),ne("div",v1,[r.kind==="material"?(te(),ne("input",{key:0,class:"pigment",type:"color",title:"\u8C03\u8272 \xB7 "+r.socket,"aria-label":"\u81EA\u9009\u989C\u8272 "+r.socket,value:t.ui.resource.materials[t.d[r.id]]||t.d[r.id],onInput:o=>t.d[r.id]=o.target.value},null,40,x1)):ze("v-if",!0),O("select",{id:"f-"+r.id,"aria-label":r.socket,value:typeof t.d[r.id]=="object"?"__custom":t.d[r.id],onChange:o=>t.setAsset(r,o.target.value)},[r.kind==="object"?(te(),ne("option",M1,"\u672A\u6307\u5B9A\u7269\u4F53")):ze("v-if",!0),r.kind==="object"&&typeof t.d[r.id]=="object"?(te(),ne("option",S1,Ce(t.d[r.id].label),1)):ze("v-if",!0),r.kind==="material"&&!t.ui.resource.materials[t.d[r.id]]?(te(),ne("option",{key:2,disabled:"",value:t.d[r.id]},"\u81EA\u8C03 \xB7 "+Ce(t.d[r.id]),9,E1)):ze("v-if",!0),(te(!0),ne(He,null,it(r.kind==="font"?t.ui.resource.fonts:r.kind==="object"?t.ui.resource.objects:Object.keys(t.ui.resource.materials),o=>(te(),ne("option",{value:o},Ce(o),9,w1))),256))],40,b1)])):ze("v-if",!0),r.kind==="object"?(te(),ne("div",T1,[O("div",A1,[O("label",null,[e[38]||(e[38]=Mt("\u5BFC\u5165 OBJ",-1)),O("input",{type:"file",accept:".obj","aria-label":"\u5BFC\u5165 "+r.socket,onChange:o=>t.readOBJ(o,r),hidden:""},null,40,C1)]),t.d[r.id]?(te(),ne("button",{key:0,onClick:o=>t.useObject(r.id)},"\u542F\u7528\u8BE5\u66FF\u6362",8,R1)):ze("v-if",!0),e[39]||(e[39]=O("small",null,"\u672C\u5730\u7F51\u683C",-1))]),typeof t.d[r.id]=="object"?(te(),ne("div",N1,[O("select",{value:t.d[r.id].axis,"aria-label":"\u6A21\u578B\u671D\u4E0A\u8F74",onChange:o=>t.assetItem(r,"axis",o.target.value)},[...e[40]||(e[40]=[O("option",{value:"Y"},"Y \u5411\u4E0A",-1),O("option",{value:"Z"},"Z \u5411\u4E0A",-1)])],40,P1),O("select",{value:t.d[r.id].material,"aria-label":"\u66FF\u6362\u4EF6\u6750\u8D28",onChange:o=>t.assetItem(r,"material",o.target.value)},[(te(!0),ne(He,null,it(Object.keys(t.ui.resource.materials),o=>(te(),ne("option",null,Ce(o),1))),256))],40,I1)])):ze("v-if",!0)])):ze("v-if",!0)],10,i1),r.id==="gate4"?(te(),ne("div",D1,"0 \u8868\u793A\u5173\u95ED\uFF0C\u91CD\u590D\u7F16\u53F7\u5408\u5E76\uFF0C\u8D85\u51FA\u8FB9\u6570\u81EA\u52A8\u5FFD\u7565\u3002")):ze("v-if",!0)],64))),128))],8,t1))),128))],64)):ze("v-if",!0),t.ui.mode==="design"&&!t.ui.codex?(te(),ne(He,{key:6},[O("p",O1,Ce(t.tip),1),O("button",{class:"gotoStory",onClick:i=>t.mode("history")},[nt(n,{k:"book"}),Mt(Ce(t.story[2])+"\u3000\u2192",1)],8,L1),O("button",{class:"revert",onClick:t.restoreSection},"\u6062\u590D\u672C\u7EC4\u521D\u503C",8,U1)],64)):ze("v-if",!0)],2)):ze("v-if",!0)])],2)],64)}var F1={twin:["\u6545\u5BAB\u535A\u7269\u9662\u300A\u4E07\u6625\u4EAD\u548C\u5343\u79CB\u4EAD\u300B","https://www.dpm.org.cn/explore/building/236521.html"],ring:["\u4E2D\u56FD\u975E\u7269\u8D28\u6587\u5316\u9057\u4EA7\u7F51\u300A\u6731\u91D1\u6F06\u6728\u96D5\u300B","https://www.ihchina.cn/Article/Index/detail?id=10230"],spiral:["\u4E0A\u6D77\u5E02\u653F\u5E9C\u65B0\u95FB\u529E\xB7\u5929\u540E\u5BAB\u4FEE\u590D","https://www.shio.gov.cn/TrueCMS/shxwbgs/ywts/content/5ba517cd-b6b2-4459-a33d-b1ee82b40b51.htm"],lotus:["\u6566\u714C\u7814\u7A76\u9662\u300A\u83AB\u9AD8\u7A9F\u7B2C407\u7A9F\u300B","https://www.dha.ac.cn/info/1425/3569.htm"],pavilion:["\u6545\u5BAB\u535A\u7269\u9662\u300A\u6512\u5C16\u9876\u300B","https://www.dpm.org.cn/lemmas/241403.html"],bracket:["\u6545\u5BAB\u535A\u7269\u9662\u300A\u6597\u6831\u5343\u5343\u4E07\u300B","https://www.dpm.org.cn/architectural_art/246282.html"],mei:["\u6545\u5BAB\u535A\u7269\u9662\u300A\u78A7\u87BA\u4EAD\u300B","https://www.dpm.org.cn/explore/building/236435.html"],well:["\u6545\u5BAB\u535A\u7269\u9662\u300A\u5FA1\u82B1\u56ED\u4E1C\u4E95\u4EAD\u300B","https://www.dpm.org.cn/explore/building/236530.html"],exporter:["Blender \u7684 glTF \u5BFC\u51FA\u8BF4\u660E","https://docs.blender.org/manual/en/5.3/addons/scene_gltf2.html"],gl:["Three.js \u6A21\u578B\u52A0\u8F7D","https://threejs.org/docs/pages/GLTFLoader.html"],draco:["Draco \u89E3\u7801","https://threejs.org/docs/pages/DRACOLoader.html"],unity:["Unity \u7F16\u8F91\u5668\u5BFC\u5165","https://docs.unity3d.com/Packages/com.unity.cloud.gltfast@6.10/manual/ImportEditor.html"],run:["Unity \u8FD0\u884C\u65F6\u52A0\u8F7D","https://docs.unity3d.com/Packages/com.unity.cloud.gltfast@6.10/manual/ImportRuntime.html"]},mh=[["\u653E\u5C04\u53E0\u6DA9","\u660E \xB7 \u5317\u4EAC\uFF5C\u5FA1\u82B1\u56ED","\u4E24\u5EA7\u4EAD\u5B50\uFF0C\u54EA\u91CC\u4E0D\u540C\uFF1F","\u4E07\u6625\u4EAD\u548C\u5343\u79CB\u4EAD\u5EFA\u4E8E\u660E\u5609\u9756\u5341\u4E94\u5E74\uFF081536\uFF09\u3002\u4E24\u4EAD\u5F62\u5236\u76F8\u540C\uFF0C\u85FB\u4E95\u5F69\u753B\u5374\u7565\u6709\u5DEE\u522B\u3002\u4EAD\u5185\u85FB\u4E95\u90FD\u7F6E\u6709\u8D34\u91D1\u76D8\u9F99\u3002","\u628A\u89C6\u7EBF\u4ECE\u5916\u5708\u79FB\u5411\u4E2D\u5FC3\uFF0C\u6570\u4E00\u6570\u9010\u5C42\u6536\u5C0F\u7684\u4E95\u678B\u3002\u5728\u540C\u4E00\u526F\u4E95\u67B6\u91CC\u6362\u4E00\u5E45\u4E95\u5FC3\uFF0C\u4F53\u4F1A\u4E24\u4EAD\u540C\u4E2D\u6709\u5F02\u7684\u8BBE\u8BA1\u3002","twin","\u7A7A\u95F4\u6BD4\u8F83","\u9009\u540C\u4E00\u526F\u4E95\u67B6\uFF0C\u8BD5\u4E24\u79CD\u4E95\u5FC3\u3002"],["\u65CB\u8F6C\u53E0\u678B","\u4E0A\u6D77 \xB7 \u5929\u540E\u5BAB\u620F\u53F0\uFF5C\u4FEE\u590D\u8BB0\u5F55","\u6728\u5934\u600E\u6837\u8BA9\u773C\u775B\u611F\u5230\u65CB\u8F6C\uFF1F","\u4E0A\u6D77\u5929\u540E\u5BAB\u620F\u53F0\u4FEE\u590D\u8D44\u6599\u8BB0\u8F7D\uFF0C\u5706\u5F62\u6728\u85FB\u4E95\u7528\u5341\u516D\u4E2A\u87BA\u65CB\u5F62\u82B1\u677F\u9010\u5C42\u6311\u8D77\uFF0C\u6574\u5EA7\u85FB\u4E95\u6C47\u96C6\u4E86\u4E03\u767E\u4F59\u4EF6\u6728\u6784\u4EF6\u3002","\u6CBF\u7740\u76F8\u90BB\u4E24\u5708\u7684\u91D1\u8272\u89D2\u9489\u627E\u51FA\u9519\u4F4D\u3002\u8FD9\u91CC\u7528\u9010\u5C42\u8F6C\u89D2\u8868\u73B0\u65CB\u52BF\uFF0C\u771F\u5B9E\u620F\u53F0\u7684\u82B1\u677F\u4E0E\u6597\u6831\u505A\u6CD5\u66F4\u590D\u6742\u3002","spiral","\u5F62\u6001\u5BF9\u7167","\u89C2\u5BDF\u76F8\u90BB\u4E95\u678B\u8F6C\u8FC7\u7684\u89D2\u5EA6\u3002"],["\u5706\u5149\u4F1E\u76D6","\u6D59\u6C5F \xB7 \u5B81\u6CE2\uFF5C\u6731\u91D1\u6F06\u6728\u96D5","\u65B9\u89D2\u4E4B\u5185\uFF0C\u5982\u4F55\u5B89\u653E\u4E00\u8F6E\u5706\uFF1F","\u5B81\u6CE2\u79E6\u6C0F\u652F\u7960\u620F\u53F0\u7684\u85FB\u4E95\u4EE5\u540C\u5FC3\u5706\u7EC4\u7EC7\u7A79\u9876\uFF0C\u5320\u4EBA\u7528\u8D34\u91D1\u548C\u5F69\u7ED8\u5F3A\u8C03\u5C42\u6B21\u3002\u85FB\u4E95\u4E5F\u51FA\u73B0\u5728\u620F\u53F0\u8FD9\u6837\u7684\u516C\u5171\u6D3B\u52A8\u7A7A\u95F4\u3002","\u5148\u770B\u5916\u5708\u8F6C\u89D2\uFF0C\u518D\u770B\u4E00\u5708\u5708\u6728\u678B\u3002\u8FD9\u91CC\u628A\u540C\u5FC3\u5706\u7684\u6784\u56FE\u653E\u5165\u591A\u8FB9\u5F62\u4EAD\u53E3\uFF0C\u4F1E\u76D6\u662F\u672C\u9879\u76EE\u4E3A\u8FD9\u6B3E\u9020\u578B\u53D6\u7684\u540D\u5B57\u3002","ring","\u6784\u56FE\u501F\u9274","\u5706\u678B\u3001\u653E\u5C04\u693D\u4E0E\u5916\u5708\u8F6C\u89D2\u3002"],["\u91CD\u74E3\u83B2\u82B1","\u968B \xB7 \u6566\u714C\uFF5C\u83AB\u9AD8\u7A9F\u7B2C 407 \u7A9F","\u4E00\u74E3\u83B2\u82B1\uFF0C\u600E\u6837\u5F00\u6EE1\u7A79\u9876\uFF1F","\u968B\u4EE3\u7684\u7B2C 407 \u7A9F\u628A\u83B2\u82B1\u753B\u5728\u7A9F\u9876\u3002\u65B9\u4E95\u4E2D\u592E\u753B\u4E86\u56DB\u5C42\u516B\u74E3\u83B2\u82B1\uFF0C\u82B1\u5FC3\u6709\u4E09\u53EA\u8FFD\u9010\u7684\u5154\u5B50\u3002\u4E09\u53EA\u8033\u6735\u4E24\u4E24\u5171\u7528\uFF0C\u753B\u9762\u4FBF\u6709\u4E86\u65CB\u8F6C\u7684\u52A8\u52BF\u3002","\u8FD9\u91CC\u501F\u7528\u5C42\u5C42\u56F4\u7ED5\u4E2D\u5FC3\u7684\u6784\u56FE\uFF0C\u628A\u5E73\u9762\u83B2\u74E3\u505A\u6210\u4E09\u6392\u7ACB\u4F53\u6784\u4EF6\u3002\u8BD5\u753B\u4E00\u74E3\uFF0C\u8BA9\u5B83\u5728\u4E95\u5FC3\u7ED5\u6210\u516B\u74E3\u3002","lotus","\u7EB9\u6837\u501F\u9274","\u516B\u74E3\u53D6\u610F\u81EA\u58C1\u753B\uFF0C\u4E95\u67B6\u662F\u5F53\u4EE3\u8BBE\u8BA1\u3002"],["\u83F1\u683C\u9526","\u968B \xB7 \u6566\u714C\uFF5C\u83AB\u9AD8\u7A9F\u7B2C 407 \u7A9F","\u83F1\u683C\u539F\u6765\u5728\u82B1\u7684\u5916\u9762\uFF1F","\u7B2C 407 \u7A9F\u7684\u83B2\u82B1\u4E95\u5FC3\u5916\u56F4\u8FD8\u6709\u591A\u5C42\u83F1\u683C\u83B2\u82B1\u8FB9\u9970\u4E0E\u5782\u5E54\u7EB9\u3002\u4E2D\u5FC3\u7528\u66F2\u7EBF\uFF0C\u5916\u7F18\u7528\u8FDE\u7EED\u7684\u51E0\u4F55\u56FE\u5F62\uFF0C\u5C42\u6B21\u7531\u6B64\u5206\u5F00\u3002","\u8FD9\u4E00\u6B3E\u628A\u8FB9\u9970\u4E2D\u7684\u83F1\u683C\u653E\u5927\uFF0C\u6539\u4F5C\u4E24\u7EC4\u4EA4\u53C9\u659C\u68C2\u3002\u8BD5\u7740\u6CBF\u4E00\u6839\u659C\u68C2\u8FFD\u5230\u4E0B\u4E00\u5708\uFF0C\u627E\u5B83\u4E0E\u53E6\u4E00\u65B9\u5411\u7684\u4EA4\u70B9\u3002","lotus","\u7EB9\u6837\u8F6C\u5316","\u4ECE\u7ED8\u5236\u7684\u8FB9\u9970\u5230\u4EA4\u53C9\u7684\u659C\u68C2\u3002"]],Gp={base:"M2 19h20M5 16h14M6 15V9m12 6V9M3 8q5 .5 9-5 4 5 9 5l-3 2H6Z M9 11v4m6-4v4 M12 3V1",stone:"M2 20h20M4 20V6H2l2-3 2 3H4m16 14V6h-2l2-3 2 3h-2M4 9h16M4 16h16M8 10v5m8-5v5M4 18h16M10 12l2-2 2 2-2 2Z",wood:"M2 4h20v3H2zM5 7v11H4v3h5v-3H8V7m8 0v11h-1v3h5v-3h-1V7M4 18h5m6 0h5M10 12l2-2 2 2-2 2Z",bracket:"M2 4h20M4 4v3h4V4m8 0v3h4V4M3 9q9 6 18 0M3 9v3q3 3 7 3v6h4v-6q4 0 7-3V9M9 16h6M12 4v7",roof:"M1 14q7 0 11-10 4 10 11 10l-3 3H4ZM6 14q4 0 6-10 2 10 6 10M12 4V2m0 4v9M3 19h18",well:"M5 3h14l4 9-4 9H5l-4-9zM7 7h10l2 5-2 5H7l-2-5zM5 3l2 4m12-4-2 4m0 10 2 4M5 21l2-4M1 12h4m14 0h4M12 10l2 2-2 2-2-2Z",heart:"M12 12C3 5 10 1 12 1s9 4 0 11C5 21 1 14 1 12s4-9 11 0c9-7 11-2 11 0s-4 9-11 0c7 9 2 11 0 11s-9-4 0-11Z M5 5l2 2m12-2-2 2m0 10 2 2M5 19l2-2",paint:"M15 5l4 4M8 14 19 3l2 2-10 12ZM11 17q0 5-8 4 3-1 3-4 0-3 2-3M4 6h5m-5 4h3",fit:"M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7M8 12h8m-4-4v8",rotate:"M4 10a8 8 0 1 1 2 8M3 4v7l7-1M10 7l7 5-7 5Z",lines:"M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10m0-20v10m-10 5 10-5 10 5",expand:"M12 2 2 7l10 5 10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",minus:"M5 12h14",plus:"M5 12h14M12 5v14",undo:"M5 7h9a7 7 0 1 1 0 14H8M9 2 4 7l5 5",redo:"M19 7h-9a7 7 0 1 0 0 14h6M15 2l5 5-5 5",save:"M12 3v12M6 9l6 6 6-6M3 15v6h18v-6",up:"M12 16V4M7 9l5-5 5 5M3 15v6h18v-6",chev:"M6 9l6 6 6-6",hide:"M5 5l14 14M5 19 19 5",reset:"M4 10a8 8 0 1 1 2 8M3 4v7l7-1",book:"M12 6q-6-4-10-1v15q5-3 10 0 5-3 10 0V5q-4-3-10 1v14",dot:"M3 5h18M3 12h18M3 19h18M7 3v4m10 3v4M9 17v4"};Object.assign(Gp,{brush:"M21 3c-4 0-12 8-12 11l2 2c4-1 9-8 10-13ZM9 14c-6 1-2 5-7 7 6 1 9-1 9-5M14 8l3 3",hue:"M12 2a10 10 0 1 0 0 20c3 0 2-3 1-5s1-3 3-3h3c5 0 4-12-7-12ZM6 11h1m2-4h1m4 0h1m2 3h1",tag:"M4 4h16v12H9l-5 4ZM8 8h8m-8 4h5",find:"M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0Zm-2 5 6 6",build:"M2 18h20M4 14h16M6 10h12M9 6h6M12 3v3M4 18v3m16-3v3"});var gh=[["base","\u5F62\u5236","\u4EAD\u5F62\u4E0E\u5C3A\u5EA6","01"],["stone","\u53F0\u660E","\u53F0\u57FA\u4E0E\u77F3\u680F","02"],["wood","\u6881\u67F1","\u6881\u67F1\u4E0E\u5EA7\u680F","03"],["bracket","\u6597\u62F1","\u6597\u62F1\u4E0E\u94FA\u4F5C","04"],["roof","\u5C4B\u76D6","\u74E6\u4F5C\u4E0E\u5B9D\u9876","05"],["well","\u85FB\u4E95","\u6881\u67B6\u4E0E\u85FB\u4E95","06"],["heart","\u4E95\u5FC3","\u4E95\u5FC3\u7EB9\u6837","07"],["paint","\u5F69\u7ED8","\u5F69\u678B\u4E0E\u9898\u533E","08"]],_h={1:"stone",2:"wood",3:"bracket",4:"paint",5:"wood",7:"roof",8:"roof",9:"roof",10:"roof",11:"roof",12:"well",13:"stone",14:"paint",15:"heart"},k1=[["front","\u5168\u4EAD"],["corner","\u9E1F\u77B0"],["top","\u4FEF\u89C6"],["under","\u6A90\u4E0B"],["ceiling","\u4EF0\u89C6"]],B1=[["blend","Blender \u5DE5\u7A0B","\u53EF\u7F16\u8F91\u7684\u51E0\u4F55\u8282\u70B9\u4E0E\u66F2\u7EBF \xB7 .blend"],["glb","\u4E09\u7EF4\u6A21\u578B","\u5F53\u524D\u6784\u4EF6\u7EC4\u5408 \xB7 \u5168\u7CBE\u5EA6\u5206\u4EF6 GLB"],["json","\u8BBE\u8BA1\u53C2\u6570","\u4FDD\u5B58\u540E\u53EF\u518D\u6B21\u5BFC\u5165 \xB7 JSON"]],V1={base:["","\u5C4B\u9876 \xB7 \u6512\u5C16","\u5C4B\u810A\u6C47\u5411\u54EA\u91CC\uFF1F","\u4ECE\u6A90\u89D2\u6CBF\u810A\u5411\u4E0A\uFF0C\u6512\u5C16\u9876\u7684\u51E0\u9053\u810A\u5728\u5C4B\u9876\u4E2D\u5FC3\u6C47\u5408\u3002\u65B9\u3001\u516D\u89D2\u548C\u516B\u89D2\u5E73\u9762\u90FD\u53EF\u4EE5\u7528\u8FD9\u79CD\u5C4B\u9876\u3002","\u5728\u4FEF\u89C6\u56FE\u4E2D\u5207\u6362\u56DB\u89D2\u3001\u516D\u89D2\u3001\u516B\u89D2\uFF0C\u6570\u4E00\u6570\u5C4B\u810A\uFF0C\u518D\u770B\u770B\u6BCF\u4E00\u6761\u4E0E\u67F1\u7F51\u7684\u5173\u7CFB\u3002","pavilion","\u8BD5\u505A"],stone:["","\u5317\u4EAC \xB7 \u5FA1\u82B1\u56ED\u4E1C\u4E95\u4EAD","\u83B2\u82B1\u5728\u54EA\u91CC\uFF1F","\u4E1C\u4E95\u4EAD\u7684\u8003\u5BDF\u8BB0\u5F55\u5206\u522B\u63CF\u8FF0\u767D\u77F3\u680F\u677F\u3001\u4E91\u9F99\u671B\u67F1\u5934\u548C\u8986\u83B2\u67F1\u7840\u3002\u770B\u4F3C\u6210\u5957\u7684\u77F3\u4F5C\uFF0C\u5404\u90E8\u4F4D\u6709\u5404\u81EA\u7684\u7EB9\u6837\u3002","\u6211\u4EEC\u7684\u83B2\u82B1\u653E\u5728\u77F3\u680F\u677F\u4E0A\u3002\u5C06\u83B2\u534E\u5377\u8349\u680F\u677F\u4E0E\u7D20\u680F\u677F\u5BF9\u7167\uFF0C\u770B\u770B\u9634\u5F71\u548C\u900F\u7A7A\u600E\u6837\u6539\u53D8\u3002","well","\u90E8\u4F4D\u5BF9\u7167"],wood:["","\u5317\u4EAC \xB7 \u5FA1\u82B1\u56ED\u4E1C\u4E95\u4EAD","\u56DB\u6839\u67F1\u80FD\u6258\u8D77\u51E0\u8FB9\u5C4B\u67B6\uFF1F","\u4E1C\u4E95\u4EAD\u7684\u4E0B\u90E8\u4E3A\u65B9\u5F62\uFF0C\u501F\u8F6C\u89D2\u6841\u628A\u4E0A\u90E8\u53D8\u4E3A\u516B\u65B9\u5F62\u3002\u5728\u4E95\u4EAD\u4E0A\u65B9\u8FD8\u7559\u7740\u91C7\u5149\u548C\u53D6\u6C34\u7528\u7684\u5F00\u53E3\u3002","\u6816\u971E\u4EAD\u91C7\u7528\u89C4\u5219\u67F1\u7F51\u3002\u5207\u5230\u56DB\u89D2\uFF0C\u89C2\u5BDF\u7ACB\u67F1\u548C\u5C4B\u89D2\u662F\u5426\u4E00\u4E00\u5BF9\u5E94\u3002\u4E1C\u4E95\u4EAD\u7684\u8F6C\u63A5\u65B9\u5F0F\u63D0\u4F9B\u4E86\u53E6\u4E00\u79CD\u601D\u8DEF\u3002","well","\u7ED3\u6784\u6BD4\u8F83"],bracket:["","\u5317\u4EAC \xB7 \u7D2B\u7981\u57CE","\u6A90\u4E0B\u7684\u6597\u6831\u90FD\u53EB\u4EC0\u4E48\uFF1F","\u6309\u660E\u6E05\u5BAB\u6BBF\u6728\u4F5C\u7684\u5E38\u89C1\u79F0\u547C\uFF0C\u8F6C\u89D2\u6709\u89D2\u79D1\uFF0C\u67F1\u95F4\u6709\u5E73\u8EAB\u79D1\u3002\u6597\u6831\u7531\u6597\u3001\u6831\u7B49\u591A\u4EF6\u7EC4\u5408\uFF0C\u4F4D\u7F6E\u548C\u6784\u9020\u90FD\u6709\u53D8\u5316\u3002","\u9009\u300C\u5C42\u53E0\u6311\u6602\u4E0E\u8865\u95F4\u94FA\u4F5C\u300D\uFF0C\u628A\u6BCF\u95F4\u8865\u95F4\u6570\u4ECE 0 \u6539\u5230 2\u3002\u627E\u51FA\u54EA\u4E9B\u6784\u4EF6\u8DDF\u7740\u51FA\u73B0\uFF0C\u770B\u770B\u54EA\u4E9B\u4E00\u76F4\u7559\u5728\u89D2\u67F1\u4E0A\u3002","bracket","\u89C2\u5BDF\u4EFB\u52A1"],roof:["","\u5317\u4EAC \xB7 \u660E\u5609\u9756\u5341\u4E94\u5E74","\u4E00\u628A\u4F1E\u85CF\u5728\u54EA\u91CC\uFF1F","\u4E07\u6625\u4EAD\u548C\u5343\u79CB\u4EAD\u7684\u91CD\u6A90\u9876\u7531\u4E0B\u65B9\u7684\u65B9\u5F62\u8FC7\u6E21\u5230\u4E0A\u65B9\u7684\u5706\u5F62\uFF0C\u660E\u4EBA\u7528\u300C\u4E00\u628A\u4F1E\u300D\u5F62\u5BB9\u8FD9\u7C7B\u5706\u6512\u5C16\u3002","\u8FD9\u91CC\u5148\u770B\u5355\u6A90\u6512\u5C16\u3002\u9009\u62E9\u5355\u663E\u5C4B\u9876\uFF0C\u518D\u63ED\u74E6\u770B\u693D\uFF0C\u89C2\u5BDF\u6728\u6784\u4EF6\u7684\u653E\u5C04\u65B9\u5411\u3002","twin","\u6784\u9020\u5BF9\u7167"],paint:["","\u6E05\u4E7E\u9686\u4E09\u5341\u4E03\u5E74 \xB7 \u78A7\u87BA\u4EAD","\u4E00\u679D\u6885\u80FD\u51FA\u73B0\u51E0\u6B21\uFF1F","1772 \u5E74\u5EFA\u6210\u7684\u78A7\u87BA\u4EAD\uFF0C\u5E73\u9762\u53D6\u610F\u6885\u82B1\uFF0C\u680F\u677F\u3001\u989D\u678B\u5F69\u753B\u548C\u5929\u82B1\u4E5F\u80FD\u627E\u5230\u6885\u82B1\u3002","\u9009\u62E9\u6D77\u68E0\u56E2\u9526\u6216\u8D1D\u585E\u5C14\u5F69\u7ED8\uFF0C\u8BA9\u7EB9\u6837\u5DE6\u53F3\u547C\u5E94\u3002\u6816\u971E\u4EAD\u4EE5\u81EA\u7ED8\u5377\u4E91\u4E3A\u4F8B\uFF0C\u56FE\u6848\u53EF\u5728\u5BFC\u51FA\u7684\u5DE5\u7A0B\u91CC\u7EE7\u7EED\u4FEE\u6539\u3002","mei","\u7EB9\u6837\u5BF9\u7167"]},z1={base:"\u5C3A\u5BF8\u6CBF\u7528 Blender \u5DE5\u7A0B\u5355\u4F4D\u3002\u6570\u503C\u6846\u53EF\u4EE5\u76F4\u63A5\u8F93\u5165\u3002",stone:"\u5206\u6BB5\u4E3A 0 \u65F6\u81EA\u52A8\u8BA1\u7B97\u3002\u53EF\u5728\u5168\u8C31\u4E2D\u4E3A\u5404\u7269\u4F53\u6307\u5B9A OBJ\u3002",wood:"\u753B\u6837\u53EF\u7F16\u8F91\u680F\u82AF\u548C\u67F1\u7684\u6BCD\u7EBF\uFF0C\u5168\u8C31\u53EF\u6307\u5B9A\u66FF\u6362\u7F51\u683C\u3002",bracket:"\u8865\u95F4\u53C2\u6570\u7528\u4E8E\u5C42\u53E0\u6311\u6602\u3002\u8F83\u5927\u7684\u51FA\u8DF3\u4E0E\u94FA\u4F5C\u9AD8\u5EA6\u53EF\u80FD\u4EA7\u751F\u4EA4\u53E0\u3002",roof:"\u6BCF\u5761\u74E6\u5217\u4E3A 0 \u65F6\u81EA\u52A8\u6392\u74E6\u3002\u6D41\u7545\u6A21\u5F0F\u964D\u4F4E\u65AD\u9762\u91C7\u6837\uFF0C\u5BFC\u51FA\u65F6\u81EA\u52A8\u6062\u590D\u539F\u59CB\u7CBE\u5EA6\u3002",well:"\u6881\u6570\u4E3A 0 \u65F6\u968F\u4EAD\u5F62\u53D8\u5316\u3002\u7A79\u9876\u74E3\u6570\u4E3A 0 \u65F6\u53D6\u6881\u6570\u7684\u4E24\u500D\u3002",heart:"\u653E\u5C04\u4EFD\u6570\u4E3A 1 \u65F6\u6574\u5E45\u5C45\u4E2D\u3002\u81EA\u7ED8\u66F2\u7EBF\u4F1A\u5199\u5165\u4E0B\u8F7D\u7684 Blender \u6587\u4EF6\u3002",paint:"\u533E\u989D\u6700\u591A 40 \u4E2A\u5B57\u7B26\uFF0C\u5728\u5168\u8C31\u4E2D\u8FD8\u53EF\u4EE5\u9009\u7528\u672C\u673A\u5B57\u4F53\u548C\u6302\u4EF6\u6A21\u578B\u3002"},H1=t=>Math.round(t*100)/100,Cs=t=>JSON.parse(JSON.stringify(t)),Wp=Gd({render:Hp,setup(){let t=En({}),e=En({tab:"base",fields:[],version:"",history:!1,quality:"fast",error:"",notice:"",stopped:!1,offline:!1,busy:!0,ready:!1,saving:!1,stats:"",cam:"front",picked:0,isolated:0,partNames:{},turn:!1,wire:!1,distance:0,dissect:!1,menu:!1,past:[],future:[]}),n=jn(),i=jn(),s=jn(),r=jn(),o,a,l,c=!1,u,h,f=!1,p=!1,y="",v=!1,m=0,d,I=0,T=0,M=wt(()=>gh.find(D=>D[0]===e.tab)),P=wt(()=>V1[e.tab]||mh[Math.max(0,t.style-7)]||mh[2]),R=wt(()=>z1[e.tab]),U=wt(()=>({base:"\u4ECE\u4E0A\u9762\u770B\u5C4B\u810A",wood:"\u5207\u6362\u5230\u56DB\u89D2\u4EAD",roof:"\u63ED\u74E6\u770B\u693D",bracket:"\u8BD5\u7528\u8865\u95F4\u94FA\u4F5C",stone:"\u67E5\u770B\u83B2\u7EB9\u77F3\u680F",paint:"\u67E5\u770B\u5F69\u678B",well:"\u81EA\u7ED8\u4E00\u74E3",heart:"\u7F16\u8F91\u4E95\u5FC3"})[e.tab]),W={twist:()=>t.style===8,flowerCount:()=>t.style===10,flowerArch:()=>t.style===10,diamond:()=>t.style===11,inner:()=>t.bracketType===3,fork:()=>t.bracketType===2,infill:()=>t.bracketType===5,capType:()=>t.style<7,curve:()=>t.heart===3,ink:()=>t.heart===3,petals:()=>t.heart===3,stroke:()=>t.heart===3,plate:()=>[3,4].includes(t.heart),bend:()=>t.heart===3&&t.curve===1,lift:()=>t.heart===3&&t.curve===1,mirror:()=>t.paint===5,pair:()=>t.paint===5,paintLine:()=>t.paint===5,repeat:()=>t.paint>=4,board:()=>t.paint>=4,ratio:()=>t.paint>=4},w=wt(()=>e.fields.filter(D=>D.common&&D.group===e.tab&&(!W[D.id]||W[D.id]())).sort((D,Me)=>["curve","ink"].includes(Me.id)-["curve","ink"].includes(D.id))),S=D=>e.fields.find(Me=>Me.id===D)?.options||[],k=(D,Me)=>Array.from({length:D},(Le,lt)=>[31+Me*Math.cos((2*lt+1)*Math.PI/D),29+Me*Math.sin((2*lt+1)*Math.PI/D)].join(",")).join(" "),K=D=>k(D,24).split(" ").map(Me=>"M31 29L"+Me).join(""),j=D=>{e.notice=D,clearTimeout(h),h=setTimeout(()=>e.notice="",2800)},ce=()=>({...o.known(),design:Cs(t),quality:e.quality});async function ue(D,Me){let Le=await fetch("/api/"+D,{method:"POST",headers:{"Content-Type":"application/json","X-Qixia":a},body:JSON.stringify(Me)});if(!Le.ok){let lt=await Le.json();throw(Le.status===403||Le.status>499)&&(e.offline=!0),Error(lt.error||"\u8BF7\u6C42\u5931\u8D25")}return Le}function ae(D){e.offline=e.offline||/fetch|network/i.test(D.message),e.error=e.offline?"\u65E0\u6CD5\u8FDE\u63A5\u672C\u673A\u670D\u52A1\uFF0C\u8BF7\u91CD\u65B0\u542F\u52A8\u5DE5\u4F5C\u53F0\u540E\u91CD\u8BD5\u3002":D.message,e.busy=!1}async function _e(){if(f||e.stopped||!c)return;let D=ce(),Me=T;f=!0,p=!1,I=0,e.busy=!0;try{let Le=await ue("model",D),lt=await Le.arrayBuffer();if(Me!==T&&e.ready&&(!p||D.design.solo!==t.solo))return;let dt=o.accept(lt,D.design,Me===T?y:"");Me===T&&(y=""),e.ready=!0,e.error="",e.offline=!1,e.cam=o.view,e.picked&&!dt.parts.includes(e.picked)&&We(0),e.stats=dt.parts.length+" \u7EC4\u6784\u4EF6   \xB7   "+H1(dt.triangles/1e4)+" \u4E07\u9762   \xB7   "+dt.ms+" ms",dt.warn.length&&j(dt.warn[0]),Me!==T&&o.preview(t)}catch(Le){Me===T&&(o.preview(null),ae(Le))}finally{f=!1,p||Me!==T?(clearTimeout(u),u=setTimeout(_e,20)):e.busy=!1}}function se(){c&&(T++,p=!0,e.busy=!0,e.error="",o.preview(t),clearTimeout(u),I||(I=performance.now()),u=setTimeout(_e,performance.now()-I>180?0:78))}function we(){if(c){for(let D of["beamCount","flowerCount","tileCols"]){let Me=D==="tileCols"?2:3;if(t[D]>0&&t[D]<Me){t[D]=(d?.[D]||0)>=Me?0:Me;return}}v||(Date.now()-m>470&&d&&(e.past.push(d),e.past.length>(JSON.stringify(d).length>6e4?22:65)&&e.past.shift()),m=Date.now(),e.future=[]),v=!1,d=Cs(t),se()}}Ln(t,we),Ln(()=>e.quality,se),Ln(()=>e.wire,D=>o?.lines(D)),Ln(()=>e.turn,D=>o?.spin(D)),Ln(()=>e.distance,D=>o?.explode(D/100));function Re(D=!1){let Me=D?e.future:e.past,Le=D?e.past:e.future;Me.length&&(Le.push(Cs(t)),v=!0,m=0,Object.assign(t,Me.pop()),ni(()=>v=!1))}function Fe(D){e.tab=D,e.history=!1,b.mode="design",b.codex=!1,ni(()=>{s.value&&(s.value.scrollTop=0)})}function Ye(D){(e.isolated||e.picked)&&We(0),Fe(D),D==="well"||D==="heart"?(!t.roof&&!t.solo&&(t.roof=!0),t.ceiling&&Xe(D==="heart"&&t.style>=7?"heart":"ceiling")):D!=="roof"&&t.solo?(t.solo=!1,y="front",Xe("front")):(["heart","ceiling"].includes(e.cam)||e.cam.startsWith("edit"))&&!t.solo&&Xe("front")}function We(D){e.isolated&&D!==e.isolated&&et(0),e.picked=D,o?.highlight(D),D&&_h[D]&&(b.mode==="history"?(e.tab=_h[D],ye()):Fe(_h[D]))}function et(D){e.isolated=D,o.solo(D),e.cam=o.view}function Xe(D){o&&(e.turn=!1,e.isolated&&We(0),D==="front"&&t.solo&&(t.solo=!1,y="front"),o.look(D),e.cam=o.view)}function he(){o&&(o.look(e.cam),e.cam=o.view)}function V(){b.phase&&Ne(0),e.dissect=!e.dissect,e.distance=e.dissect?54:0,ni(()=>Xe("corner"))}function Z(){b.phase&&Ne(0),b.plates&&Ue(),We(0),t.solo=!t.solo,t.solo?(t.layer=0,y="corner"):y="front"}function pe(D){t.layer=D,y=D===3?"ceiling":"corner"}function le(D){t.roof=!0,t.ceiling=!0,t.style=D+7,e.distance=0,e.dissect=!1,We(0),y="ceiling",Xe("ceiling")}function Te(){let D=e.tab;e.history=!1,b.mode="design",b.codex=!1,We(0),D==="base"&&Xe("top"),D==="wood"&&(t.sides=4,y="front",t.solo=!1,Xe("front")),D==="bracket"&&(t.bracket=!0,t.bracketType=5,t.solo=!1,y="under",Xe("under")),D==="stone"&&(t.solo=!1,t.rail=!0,t.railType=8,y="front",Xe("front")),D==="paint"&&(t.solo=!1,t.paintOn=!0,t.paint=5,y="front",Xe("front")),D==="roof"&&(t.solo=!0,t.frame=!1,pe(1)),(D==="heart"||D==="well")&&(le(Math.max(t.style-7,0)),de("p424"))}function Ie(D,Me){let Le=Me.target.valueAsNumber;Number.isFinite(Le)&&(Le=Math.max(D.lo,Math.min(D.hi,Le)),t[D.id]=D.integer?Math.round(Le):Le),Me.target.value=t[D.id]}function A(){_.beginPen(""),m=0,We(0),Pn(),b.phase&&Ne(0),b.plates&&Ue(),Object.assign(t,Cs(l)),e.distance=0,e.dissect=!1,e.turn=!1,e.wire=!1,y="front",o.look("front"),e.cam="front",j("\u5DF2\u6062\u590D\u6816\u971E\u4EAD\u521D\u503C\uFF0C\u53EF\u64A4\u9500")}function E(){m=0;for(let D of e.fields)D.section===e.tab&&(t[D.id]=Cs(D.value))}let b=En({mode:"design",draw:"p88",codex:!1,search:"",area:"",page:"",plates:!1,phase:0,palette:"",resource:{materials:{},objects:[],fonts:[]},key:"",help:!1}),B=[["\u7B51\u53F0","\u53F0\u660E\u4E0E\u8E0F\u6B65","\u53F0\u57FA\u5B9A\u51FA\u5730\u576A\u548C\u5165\u53E3\uFF0C\u77F3\u680F\u5728\u5F00\u53E3\u5904\u65AD\u5F00\u3002"],["\u7ACB\u67F1","\u67F1\u7840\u4E0E\u6A90\u67F1","\u6309\u5E73\u9762\u653E\u67F1\uFF0C\u67F1\u811A\u843D\u5728\u53F0\u9762\uFF0C\u67F1\u9876\u786E\u5B9A\u6881\u67B6\u6807\u9AD8\u3002"],["\u5B89\u680F","\u5EA7\u51F3\u4E0E\u680F\u82AF","\u5728\u6CA1\u6709\u51FA\u5165\u53E3\u7684\u5F00\u95F4\u5B89\u88C5\u5EA7\u51F3\uFF0C\u89C2\u5BDF\u680F\u82AF\u5206\u683C\u3002"],["\u67B6\u678B","\u989D\u678B\u4E0E\u5F69\u7ED8","\u73AF\u5411\u678B\u6750\u8FDE\u63A5\u67F1\u5217\uFF0C\u678B\u5FC3\u53EF\u53D6\u5BF9\u79F0\u7EB9\u6837\u3002"],["\u94FA\u4F5C","\u6597\u62F1\u4E0E\u51FA\u8DF3","\u4ECE\u6597\u53E3\u5411\u5916\u4F38\u5C55\uFF0C\u89C2\u5BDF\u67F1\u5934\u4E0E\u8865\u95F4\u7684\u533A\u522B\u3002"],["\u7ED3\u4E95","\u6881\u67B6\u4E0E\u85FB\u4E95","\u62AC\u5934\u770B\u5C42\u5C42\u6536\u62E2\u7684\u4E95\u53E3\uFF0C\u518D\u770B\u4E95\u5FC3\u7684\u7EB9\u6837\u3002"],["\u5E03\u693D","\u89D2\u6881\u4E0E\u693D\u5217","\u89D2\u6881\u5B9A\u4E0B\u5761\u754C\uFF0C\u98DE\u693D\u3001\u8FDE\u6A90\u6258\u8D77\u5C4B\u9762\u3002"],["\u8986\u74E6","\u7B52\u74E6\u4E0E\u677F\u74E6","\u6CBF\u5761\u9762\u89C2\u5BDF\u74E6\u5784\u5982\u4F55\u5728\u6512\u5C16\u9644\u8FD1\u6536\u53E3\u3002"],["\u5B89\u9876","\u5B9D\u9876\u4E0E\u60AC\u9970","\u5B9D\u9876\u843D\u5728\u5404\u5761\u4EA4\u6C47\u5904\uFF0C\u6700\u540E\u770B\u6A90\u4E0B\u7684\u98CE\u94CE\u4E0E\u533E\u989D\u3002"]],Y=[...gh.map(D=>[D[0],D[1]]),["color","\u6750\u8D28"]],ie={wood:"p88",roof:"p168",paint:"p435",heart:"p424",well:"p424",stone:"p333"},N=()=>{m=0},G=wt(()=>Object.fromEntries(e.fields.map(D=>[D.id,D]))),re=Yd(t,b,e,de,N,j),J=re.svg,_=En(re),g=wt(()=>e.fields.filter(D=>(!b.area||D.section===b.area)&&(!b.search.trim()||[D.socket,D.label,D.ref,D.panel,D.tip,...D.options||[]].join(" ").toLowerCase().includes(b.search.trim().toLowerCase())))),C=wt(()=>[...new Set(g.value.map(D=>D.panel))]),L=wt(()=>[...new Set(e.fields.filter(D=>D.kind==="material").map(D=>D.panel))]),$=wt(()=>b.mode==="draw"?[["",_.sheet[4].map(D=>G.value[D]).filter(Boolean)]]:b.mode==="color"?L.value.filter(D=>!b.palette||b.palette===D).map(D=>[D,e.fields.filter(Me=>Me.kind==="material"&&Me.panel===D)]):b.codex?C.value.filter(D=>!b.page||b.page===D).map(D=>[D,g.value.filter(Me=>Me.panel===D)]):[["",w.value]]),q=wt(()=>g.value.length),me=wt(()=>Object.fromEntries(e.fields.map(D=>[D.socket,D.id])));function oe(D){b.phase&&Ne(0),b.mode="design",e.history=!1,b.codex=!0,b.page="",b.area="",b.search=D||"",ye()}function ye(){ni(()=>{s.value&&(s.value.scrollTop=0)})}function Ee(D){b.phase&&Ne(0),b.mode=D,e.history=D==="history",b.help=!1,D==="draw"&&de(ie[e.tab]||b.draw),D==="design"&&(b.codex=!1,b.search="",b.area="",b.page=""),ye()}function de(D,Me=!0){if(!e.fields.length)return;m=0,b.draw=D,b.mode="draw",e.history=!1,(e.picked||e.isolated)&&We(0),b.plates&&Ue(),b.phase&&Ne(0),e.dissect&&(e.dissect=!1,e.distance=0);let[Le,lt,dt]=no[D];if(Object.assign(t,dt),D==="p424"&&t.style<7&&(t.style=9),(D==="p284"||D==="p278")&&t.style>=7&&(t.style=0,j("\u5207\u5230\u653E\u5C04\u7A7F\u6881\uFF0C\u53EF\u4ECE\u4EAD\u5185\u770B\u6E05\u96F7\u516C\u67F1\u4E0E\u5782\u9970\u3002")),D==="p195"){let nn=me.value.\u751F\u6210\u7B52\u74E6;nn&&(t[nn]=!0)}D==="p88"&&new Set([t.gate1,t.gate2,t.gate3,t.gate4].filter(nn=>nn>0&&nn<=t.sides)).size===t.sides&&j("\u6BCF\u8FB9\u90FD\u6709\u5165\u53E3\uFF0C\u5173\u95ED\u4E00\u4E2A\u5165\u53E3\u5373\u53EF\u663E\u793A\u5EA7\u680F\u3002"),t.solo=!1,e.tab=G.value[D].section,Me&&(ye(),ni(()=>{_.resetSelection(),xe()}))}function xe(){e.isolated&&We(0);let D=_.sheet[1],Me={15:"heart",12:"ceiling",9:"corner",7:"corner",14:"front",2:"front",13:"front"}[D]||"edit"+D;Xe(Me),y=e.busy?Me:""}function Ue(){b.plates=!b.plates,o?.annotate(b.plates),b.plates&&(b.phase&&Ne(0),t.solo&&(t.solo=!1,y="front"),Xe("front"))}function Ne(D){b.plates&&D&&Ue(),D&&t.solo&&(t.solo=!1,y="corner"),e.dissect&&(e.dissect=!1,e.distance=0),We(0),e.turn=!1,b.phase=D,o?.phase(D),Xe(D===6?"ceiling":D?"corner":"front")}let be=[["\u4E39\u6979\u9EDB\u74E6",["#a54d34","#325554","#dcaf63"],{}],["\u9752\u78A7\u63CF\u91D1",["#18685c","#863e28","#c49852"],{210:"\u677E\u77F3",211:"\u7070\u7EFF",214:"\u78A7\u7389",217:"\u58A8\u9752",218:"\u9752\u74E6",225:"\u54D1\u91D1",226:"\u677E\u77F3",368:"\u6708\u767D\u77F3",409:"\u677E\u77F3",410:"\u7EDB\u7EA2",412:"\u80E1\u6843",413:"\u8D6D\u91D1",414:"\u78A7\u7389",452:"\u6D45\u91D1"}],["\u672C\u8272\u7D20\u6728",["#855c42","#493d32","#c2b9a6"],{210:"\u8D6D\u6728",211:"\u6817\u58F3",212:"\u80E1\u6843",213:"\u6817\u58F3",214:"\u6817\u58F3",215:"\u53E4\u94DC",225:"\u8D6D\u6728",226:"\u80E1\u6843",217:"\u9EDB\u9752",218:"\u70DF\u9752",409:"\u6817\u58F3",410:"\u8D6D\u6728",411:"\u719F\u94DC",371:"\u6708\u767D\u77F3",413:"\u80E1\u6843",414:"\u6989\u6728",451:"\u719F\u94DC",452:"\u719F\u94DC"}],["\u6708\u767D\u9752\u74E6",["#eae1d0","#456368","#bd7855"],{210:"\u6708\u767D\u77F3",211:"\u9752\u7070\u77F3",212:"\u7070\u7EFF",214:"\u9752\u767D\u91C9",216:"\u719F\u94DC",217:"\u9752\u767D\u91C9",218:"\u9752\u74E6",219:"\u9EDB\u9752",225:"\u7070\u7EFF",226:"\u7070\u7EFF",368:"\u6708\u767D\u77F3",409:"\u7070\u7EFF",410:"\u677E\u77F3",411:"\u6D45\u91D1",412:"\u58A8\u9752",414:"\u9752\u767D\u91C9",451:"\u6D45\u91D1",452:"\u767D\u7389\u8272"}]];function Ge(D){N();let Me=be[D];for(let Le of e.fields)if(Le.kind==="material"){let lt=Me[2][Le.id.slice(1)];t[Le.id]=lt&&Object.keys(b.resource.materials).find(dt=>dt.startsWith(lt))||Le.value}j("\u5DF2\u8BBE\u8272 \xB7 "+Me[0]+"\uFF0C\u53EF\u64A4\u9500")}function F(D){b.mode="design",b.codex=!1,b.search="",b.page="",b.area="",b.phase&&Ne(0),Ye(D)}function ge(D){N(),t[D.id]=Cs(D.value)}function Ae(D){return b.codex||b.mode!=="design"?D.lo:Math.min(t[D.id],D.start)}function Oe(D){return b.codex||b.mode!=="design"?D.hi:Math.max(t[D.id],D.end)}function ve(D,Me,Le){let lt=Le.target.valueAsNumber;if(Number.isFinite(lt)){let dt=t[D.id].slice();dt[Me]=Math.max(D.lo,Math.min(D.hi,lt)),t[D.id]=dt}Le.target.value=t[D.id][Me]}let fe=wt(()=>[t.gate1,t.gate2,t.gate3,t.gate4].filter((D,Me,Le)=>D>0&&D<=t.sides&&Le.indexOf(D)===Me)),ke=wt(()=>{let D=t.sides,Me=2*Math.PI/D,Le=(lt,dt)=>[93-Math.sin(lt)*dt,85+Math.cos(lt)*dt];return Array.from({length:D},(lt,dt)=>{let nn=dt*Me;return{i:dt+1,draw:fe.value.includes(dt+1),a:Le(nn-Me/2,54),b:Le(nn+Me/2,54),text:Le(nn,D>10?73:69)}})});function Ke(D){let Me=fe.value.slice();if(Me.includes(D))Me.splice(Me.indexOf(D),1);else if(Me.length<4)Me.push(D);else return j("\u6700\u591A\u56DB\u4E2A\u5165\u53E3\u3002\u518D\u70B9\u4E00\u6B21\u7EA2\u8272\u7F16\u53F7\u53EF\u4EE5\u5173\u95ED\u3002");N();for(let Le=1;Le<=4;Le++)t["gate"+Le]=Me[Le-1]||0}let gt={p317:{rail:!0,cap:5,p319:!1},p320:{rail:!0,p319:!0},p331:{rail:!0,railType:1,p329:3},p334:{rail:!0,railType:5},p336:{rail:!0,railType:0,relief:3},p440:{paintOn:!0,paint:6,p74:!1},p64:{shaft:5},p68:{p52:!0,foot:4},p75:{p74:!0},p89:{seat:!0,p97:!1,seatType:6},p98:{seat:!0,p97:!0},p428:{ceiling:!0,roof:!0,p407:!1,heart:4},p156:{roof:!0,wind:!0,p155:2},p169:{roof:!0,tip:!0,tipType:6},p269:{roof:!0,ceiling:!0,style:5},p279:{roof:!0,ceiling:!0,p275:4,style:0},p285:{roof:!0,ceiling:!0,capType:4,p407:!0,style:0},p206:{roof:!0,tile:!0,valance:3},p346:{plaque:!0,plaqueType:3},p366:{light:!0,lightType:4}};function ct(D){N(),Object.assign(t,gt[D]),t.solo=!1,D==="p428"&&t.style<7&&(t.style=9),D==="p206"&&(t[me.value.\u6A90\u53E3\u74E6\u5F53]=!0);let Me={p428:"heart",p169:"edit10",p89:"edit5",p440:"edit4",p269:"ceiling",p279:"ceiling",p285:"ceiling"}[D]||"front";y=Me,Xe(Me)}function xn(D,Me){N(),t[D.id]=Me}function bn(D,Me,Le){N(),t[D.id]={...t[D.id],[Me]:Le}}async function Bo(D,Me){let Le=D.target.files?.[0];if(Le){D.target.value="";try{if(Le.size>4e6||!Le.name.toLowerCase().endsWith(".obj"))throw Error("\u8BF7\u9009\u62E9 4 MB \u4EE5\u5185\u7684 OBJ");let lt=[],dt=[];for(let Tr of(await Le.text()).split(/\r?\n/)){let x=Tr.split("#")[0].trim();if(!x)continue;let[X,...ee]=x.split(/\s+/);if(X==="v"){let Q=ee.slice(0,3).map(Number);if(Q.length!==3||!Q.every(H=>Number.isFinite(H)&&Math.abs(H)<=1e4))throw Error("\u9876\u70B9\u8D85\u51FA\u8303\u56F4");lt.push(...Q.map(H=>Math.round(H*1e6)/1e6))}else if(X==="f"){let Q=ee.map(H=>{let Se=Number(H.split("/")[0]);return Se<0?lt.length/3+Se:Se-1});if(Q.length<3||Q.some(H=>!Number.isInteger(H)||H<0))throw Error("\u9762\u7D22\u5F15\u65E0\u6548");for(let H=2;H<Q.length;H++){if(dt.length>=3e4)throw Error("\u8BF7\u5C06\u6A21\u578B\u7B80\u5316\u5230 1 \u4E07\u4E2A\u4E09\u89D2\u9762\u4EE5\u5185");dt.push(Q[0],Q[H-1],Q[H])}}if(lt.length>18e3)throw Error("\u8BF7\u5C06\u6A21\u578B\u7B80\u5316\u5230 6000 \u4E2A\u9876\u70B9\u4EE5\u5185")}if(!lt.length||!dt.length||dt.some(Tr=>Tr>=lt.length/3))throw Error("\u9700\u8981\u542B\u9876\u70B9\u4E0E\u9762\u7684 OBJ \u6A21\u578B");let nn=["p317","p320","p331","p334","p336","p68"].includes(Me.id)?"\u6708\u767D\u77F3 \xB7 \u77F3\u680F\u8EAB":["p169","p428","p440","p156","p285"].includes(Me.id)?"\u54D1\u91D1 \xB7 \u52FE\u7EBF":"\u8D6D\u6728 \xB7 \u6881\u67B6",Ni={label:Le.name.slice(0,60),xyz:lt,tri:dt,axis:"Y",material:nn},Ho={...t,[Me.id]:Ni};if(new Blob([JSON.stringify(Ho)]).size>142e4)throw Error("\u6B64\u65B9\u6848\u7684\u7F51\u683C\u603B\u91CF\u8FC7\u5927\uFF0C\u8BF7\u7B80\u5316\u540E\u518D\u8BD5");await ue("prepare",{design:Ho}),xn(Me,Ni),ct(Me.id),j("\u5DF2\u88C5\u914D "+Ni.label+" \xB7 "+dt.length/3+" \u4E2A\u4E09\u89D2\u9762")}catch(lt){j(lt.message)}}}function Pn(){b.mode="design",b.codex=!1,b.search="",e.history=!1,ye()}function Er(D){let Me=D.parameters,Le=D.drawing.outline;return{...l,sides:Me.sides,style:7+["radial","twist","umbrella","lotus","lattice"].indexOf(Me.frame),heart:3,petals:Me.repeat,spin:Me.rotationDeg,text:D.title,curve:1,bend:Le[1][0],lift:100-Le[2][1],ink:Math.max(0,["#f7ce79","#ff9071","#94d7b2","#fff3cf"].indexOf(Me.color))}}async function Vo(D){let Me=D.target,Le=Me.files[0];if(Le)try{if(Le.size>55e5)throw Error("\u53C2\u6570\u6587\u4EF6\u8FC7\u5927");let lt=JSON.parse(await Le.text()),dt=lt.schema==="qixia.draft.v0.1"?Er(lt):["qixia.live.v1","qixia.live.v2"].includes(lt.schema)?lt.design:null;if(!dt||!Object.hasOwn(dt,"height"))throw Error("\u8BF7\u9009\u62E9\u672C\u5DE5\u4F5C\u53F0\u4FDD\u5B58\u7684 JSON \u6587\u4EF6");let Ni=await(await ue("prepare",{design:dt})).json();Pn(),m=0,We(0),b.phase&&Ne(0),y=Ni.solo?"corner":"front",Object.assign(t,Ni),j("\u5DF2\u5BFC\u5165\u8BBE\u8BA1\u53C2\u6570")}catch(lt){j(lt.message)}finally{Me.value=""}}async function zo(D){if(e.menu=!1,_.sel.pen){j("\u8BF7\u5148\u6536\u7B14\u6216\u53D6\u6D88\u8FD9\u7B14\u8349\u7A3F");return}e.saving=!0;try{let Me;D==="json"?Me=new Blob([JSON.stringify({schema:"qixia.live.v2",template:"Qixia-Zaojing",design:t})],{type:"application/json"}):Me=await(await ue(D,{design:t})).blob();let Le=document.createElement("a");Le.href=URL.createObjectURL(Me),Le.download=(t.text||"\u6816\u971E\u4EAD").replace(/[\\/:*?"<>|]/g,"_")+"-\u8BBE\u8BA1."+D,document.body.append(Le),Le.click(),Le.remove(),setTimeout(()=>URL.revokeObjectURL(Le.href),3e4),j("\u5DF2\u751F\u6210 "+D.toUpperCase()+" \u6587\u4EF6")}catch(Me){j(Me.message)}finally{e.saving=!1}}async function Rs(){if(e.menu=!1,!!confirm("\u505C\u6B62\u672C\u673A Blender \u670D\u52A1\uFF1F\u8BF7\u5148\u4FDD\u5B58\u9700\u8981\u7684\u8BBE\u8BA1\u3002"))try{await ue("stop",{}),e.stopped=e.offline=!0,e.error="\u670D\u52A1\u5DF2\u505C\u6B62\u3002\u53CC\u51FB\u542F\u52A8\u6587\u4EF6\u53EF\u518D\u6B21\u4F7F\u7528\u3002"}catch(D){ae(D)}}async function wr(){e.error="",e.busy=!0;try{let D=await fetch("/api/schema"),Me=await D.json();if(a=Me.token,e.version=Me.version,e.partNames=Me.parts,b.resource=Me.resources,l=Object.fromEntries(Me.fields.map(Le=>[Le.id,Le.value])),!o)try{o=zp(n.value,We,()=>{e.turn=!1})}catch{throw Error("\u4E09\u7EF4\u89C6\u56FE\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002")}if(!c){let Le=await fetch("/api/live",{headers:{"X-Qixia":a}});if(!Le.ok)throw Error("\u65E0\u6CD5\u8BFB\u53D6\u5F53\u524D\u8BBE\u8BA1\uFF0C\u8BF7\u91CD\u8BD5\u3002");let lt=await Le.json();Object.assign(t,l,lt.design),t.solo&&(y=t.layer===3?"ceiling":"corner"),await ni(),d=Cs(t),c=!0}e.fields=Me.fields,e.offline=!1,await _e()}catch(D){ae(D)}}return Hc(()=>{window.addEventListener("keydown",D=>{D.key==="Escape"&&(e.menu=!1,We(0),_.beginPen("")),!["INPUT","SELECT","TEXTAREA"].includes(D.target.tagName)&&(D.ctrlKey||D.metaKey)&&D.key.toLowerCase()==="z"&&(D.preventDefault(),Re(D.shiftKey))}),wr()}),{...Oc(e),d:t,icons:Gp,sections:gh,sources:F1,views:k1,files:B1,stories:mh,heading:M,tip:R,controls:w,lessonText:U,story:P,holder:n,file:i,scroll:s,options:S,polygon:k,spokes:K,pick:We,zoom:D=>o?.zoom(D),view:Xe,fit:he,go:Fe,openTab:Ye,isolate:et,setLayer:pe,toggleRoof:Z,toggleExpand:V,restoreSection:E,typeNumber:Ie,showWell:le,learn:Te,ui:b,phases:B,areas:Y,shapeFor:ie,artboard:J,dr:_,volumes:C,folios:L,groupsToShow:$,chapters:q,mode:Ee,bookmark:oe,connect:de,detail:xe,labelMode:Ue,phase:Ne,themes:be,colorTheme:Ge,branch:F,rewind:ge,low:Ae,high:Oe,vector:ve,gates:fe,gateDiagram:ke,toggleGate:Ke,closePanel:Pn,sheets:no,nibs:Xd,up:ye,readOBJ:Bo,setAsset:xn,assetItem:bn,useObject:ct,readFile:Vo,save:zo,reconnect:wr,stop:Rs,reset:A,undo:Re}}});Wp.component("ico",{props:["k"],setup:t=>()=>_a("svg",{class:"ico",viewBox:"0 0 24 24","aria-hidden":"true"},[_a("use",{href:"#ic-"+t.k})])});Wp.mount("#app");
