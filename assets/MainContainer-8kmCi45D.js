const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./WorkPage-PIz3uK92.js","./index-Ctq-lPV9.js","./index-C08mq2P8.css","./lenis-CQKlhC5k.js","./index-SFc2wnMY.js","./lenis-DCpyC5--.css","./WorkPage-s4eW76hi.css","./initialFX-De6Wyekl.js"])))=>i.map(i=>d[i]);
var jh=Object.defineProperty;var Xh=(i,e,t)=>e in i?jh(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var it=(i,e,t)=>Xh(i,typeof e!="symbol"?e+"":e,t);import{i as qh,f as zn,c as fs,a as ld,b as Ua,J as Yh,V as Kh,d as $h,r as ge,s as ud,e as dd,p as hd,v as Zh,g as Jh,h as fd,j as Qh,n as pd,k as ef,l as tf,u as ps,m as md,o as $c,q as Er,M as bc,t as Xa,w as nf,x as rf,y as sf,z as gd,A as af,B as _d,C as of,D as cf,E as lf,F as uf,G as df,H as hf,S as ff,I as pf,K as wa,L as mf,N as gf,O as _f,P as vd,Q as u,R as Ee,T as pt,U as Rt,W as Zc,X as xd,Y as Tc,_ as yd,Z as vf}from"./index-Ctq-lPV9.js";import{g as Vn}from"./index-SFc2wnMY.js";import{u as Fa,A as ms,a as xf,F as yf,W as Mf,G as vt,L as Sf,N as wf,b as Ef,S as bf,c as Tf}from"./lenis-CQKlhC5k.js";const Af=(i,e,t)=>{const n=e-i;return((t-i)%n+n)%n+i};function Md(i,e){return qh(i)?i[Af(0,i.length,e)]:i}class Cf{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let n=0;n<this.animations.length;n++)this.animations[n][e]=t}attachTimeline(e){const t=this.animations.map(n=>n.attachTimeline(e));return()=>{t.forEach((n,r)=>{n&&n(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return Jc(this.animations,"duration")}get iterationDuration(){return Jc(this.animations,"iterationDuration")}runAll(e){this.animations.forEach(t=>t[e]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}function Jc(i,e){let t=0;for(let n=0;n<i.length;n++){const r=i[n][e];r!==null&&r>t&&(t=r)}return t}class Rf extends Cf{then(e,t){return this.finished.finally(e).then(()=>{})}}function Sd(i,e){let t;const n=()=>{const{currentTime:r}=e,a=(r===null?0:r.value)/100;t!==a&&i(a),t=a};return zn.preUpdate(n,!0),()=>fs(n)}function Pf(...i){const e=!Array.isArray(i[0]),t=e?0:-1,n=i[0+t],r=i[1+t],s=i[2+t],a=i[3+t],o=ld(r,s,a);return e?o(n):o}function Lf(i,e,t={}){const n=i.get();let r=null,s=n,a;const o=typeof n=="string"?n.replace(/[\d.-]/g,""):void 0,c=()=>{r&&(r.stop(),r=null),i.animation=void 0},l=()=>{const d=Qc(i.get()),p=Qc(s);if(d===p){c();return}const f=r?r.getGeneratorVelocity():i.getVelocity();c(),r=new Yh({keyframes:[d,p],velocity:f,type:"spring",restDelta:.001,restSpeed:.01,...t,onUpdate:a})},h=()=>{var d;l(),i.animation=r??void 0,(d=i.events.animationStart)==null||d.notify(),r==null||r.then(()=>{var p;i.animation=void 0,(p=i.events.animationComplete)==null||p.notify()})};if(i.attach((d,p)=>{s=d,a=f=>p(qa(f,o)),zn.postRender(h)},c),Ua(e)){let d=t.skipInitialAnimation===!0;const p=e.on("change",_=>{d?(d=!1,i.jump(qa(_,o),!1)):i.set(qa(_,o))}),f=i.on("destroy",p);return()=>{p(),f()}}return c}function qa(i,e){return e?i+e:i}function Qc(i){return typeof i=="number"?i:parseFloat(i)}function Nf(i,e){return i in e}class If extends Kh{constructor(){super(...arguments),this.type="object"}readValueFromInstance(e,t){if(Nf(t,e)){const n=e[t];if(typeof n=="string"||typeof n=="number")return n}}getBaseTargetFromProps(){}removeValueFromRenderState(e,t){delete t.output[e]}measureInstanceViewportBox(){return $h()}build(e,t){Object.assign(e.output,t)}renderInstance(e,{output:t}){Object.assign(e,t)}sortInstanceNodePosition(){return 0}}function Df(i,e,t){ge.useInsertionEffect(()=>i.on(e,t),[i,e,t])}function Ea(i){return typeof window>"u"?!1:i?ud():dd()}const Uf=50,el=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),Ff=()=>({time:0,x:el(),y:el()}),Of={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function tl(i,e,t,n){const r=t[e],{length:s,position:a}=Of[e],o=r.current,c=t.time;r.current=Math.abs(i[`scroll${a}`]),r.scrollLength=i[`scroll${s}`]-i[`client${s}`],r.offset.length=0,r.offset[0]=0,r.offset[1]=r.scrollLength,r.progress=hd(0,r.scrollLength,r.current);const l=n-c;r.velocity=l>Uf?0:Zh(r.current-o,l)}function Bf(i,e,t){tl(i,"x",e,t),tl(i,"y",e,t),e.time=t}function kf(i,e){const t={x:0,y:0};let n=i;for(;n&&n!==e;)if(Jh(n))t.x+=n.offsetLeft,t.y+=n.offsetTop,n=n.offsetParent;else if(n.tagName==="svg"){const r=n.getBoundingClientRect();n=n.parentElement;const s=n.getBoundingClientRect();t.x+=r.left-s.left,t.y+=r.top-s.top}else if(n instanceof SVGGraphicsElement){const{x:r,y:s}=n.getBBox();t.x+=r,t.y+=s;let a=null,o=n.parentNode;for(;!a;)o.tagName==="svg"&&(a=o),o=n.parentNode;n=a}else break;return t}const Io={start:0,center:.5,end:1};function nl(i,e,t=0){let n=0;if(i in Io&&(i=Io[i]),typeof i=="string"){const r=parseFloat(i);i.endsWith("px")?n=r:i.endsWith("%")?i=r/100:i.endsWith("vw")?n=r/100*document.documentElement.clientWidth:i.endsWith("vh")?n=r/100*document.documentElement.clientHeight:i=r}return typeof i=="number"&&(n=e*i),t+n}const zf=[0,0];function Vf(i,e,t,n){let r=Array.isArray(i)?i:zf,s=0,a=0;return typeof i=="number"?r=[i,i]:typeof i=="string"&&(i=i.trim(),i.includes(" ")?r=i.split(" "):r=[i,Io[i]?i:"0"]),s=nl(r[0],t,n),a=nl(r[1],e),s-a}const $r={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]},Hf={x:0,y:0};function Gf(i){return"getBBox"in i&&i.tagName!=="svg"?i.getBBox():{width:i.clientWidth,height:i.clientHeight}}function Wf(i,e,t){const{offset:n=$r.All}=t,{target:r=i,axis:s="y"}=t,a=s==="y"?"height":"width",o=r!==i?kf(r,i):Hf,c=r===i?{width:i.scrollWidth,height:i.scrollHeight}:Gf(r),l={width:i.clientWidth,height:i.clientHeight};e[s].offset.length=0;let h=!e[s].interpolate;const d=n.length;for(let p=0;p<d;p++){const f=Vf(n[p],l[a],c[a],o[s]);!h&&f!==e[s].interpolatorOffsets[p]&&(h=!0),e[s].offset[p]=f}h&&(e[s].interpolate=ld(e[s].offset,fd(n),{clamp:!1}),e[s].interpolatorOffsets=[...e[s].offset]),e[s].progress=Qh(0,1,e[s].interpolate(e[s].current))}function jf(i,e=i,t){if(t.x.targetOffset=0,t.y.targetOffset=0,e!==i){let n=e;for(;n&&n!==i;)t.x.targetOffset+=n.offsetLeft,t.y.targetOffset+=n.offsetTop,n=n.offsetParent}t.x.targetLength=e===i?e.scrollWidth:e.clientWidth,t.y.targetLength=e===i?e.scrollHeight:e.clientHeight,t.x.containerLength=i.clientWidth,t.y.containerLength=i.clientHeight}function Xf(i,e,t,n={}){return{measure:r=>{jf(i,n.target,t),Bf(i,t,r),(n.offset||n.target)&&Wf(i,t,n)},notify:()=>e(t)}}const Ji=new WeakMap,il=new WeakMap,Ya=new WeakMap,rl=new WeakMap,Ts=new WeakMap,sl=i=>i===document.scrollingElement?window:i;function wd(i,{container:e=document.scrollingElement,trackContentSize:t=!1,...n}={}){if(!e)return pd;let r=Ya.get(e);r||(r=new Set,Ya.set(e,r));const s=Ff(),a=Xf(e,i,s,n);if(r.add(a),!Ji.has(e)){const c=()=>{for(const p of r)p.measure(tf.timestamp);zn.preUpdate(l)},l=()=>{for(const p of r)p.notify()},h=()=>zn.read(c);Ji.set(e,h);const d=sl(e);window.addEventListener("resize",h),e!==document.documentElement&&il.set(e,ef(e,h)),d.addEventListener("scroll",h),h()}if(t&&!Ts.has(e)){const c=Ji.get(e),l={width:e.scrollWidth,height:e.scrollHeight};rl.set(e,l);const h=()=>{const p=e.scrollWidth,f=e.scrollHeight;(l.width!==p||l.height!==f)&&(c(),l.width=p,l.height=f)},d=zn.read(h,!0);Ts.set(e,d)}const o=Ji.get(e);return zn.read(o,!1,!0),()=>{var d;fs(o);const c=Ya.get(e);if(!c||(c.delete(a),c.size))return;const l=Ji.get(e);Ji.delete(e),l&&(sl(e).removeEventListener("scroll",l),(d=il.get(e))==null||d(),window.removeEventListener("resize",l));const h=Ts.get(e);h&&(fs(h),Ts.delete(e)),rl.delete(e)}}const qf=[[$r.Enter,"entry"],[$r.Exit,"exit"],[$r.Any,"cover"],[$r.All,"contain"]],al={start:0,end:1};function Yf(i){const e=i.trim().split(/\s+/);if(e.length!==2)return;const t=al[e[0]],n=al[e[1]];if(!(t===void 0||n===void 0))return[t,n]}function Kf(i){if(i.length!==2)return;const e=[];for(const t of i)if(Array.isArray(t))e.push(t);else if(typeof t=="string"){const n=Yf(t);if(!n)return;e.push(n)}else return;return e}function $f(i,e){const t=Kf(i);if(!t)return!1;for(let n=0;n<2;n++){const r=t[n],s=e[n];if(r[0]!==s[0]||r[1]!==s[1])return!1}return!0}function Ac(i){if(!i)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(const[e,t]of qf)if($f(i,e))return{rangeStart:`${t} 0%`,rangeEnd:`${t} 100%`}}const ol=new Map;function cl(i){const e={value:0},t=wd(n=>{e.value=n[i.axis].progress*100},i);return{currentTime:e,cancel:t}}function Ed({source:i,container:e,...t}){const{axis:n}=t;i&&(e=i);let r=ol.get(e);r||(r=new Map,ol.set(e,r));const s=t.target??"self";let a=r.get(s);a||(a={},r.set(s,a));const o=n+(t.offset??[]).join(",");return a[o]||(t.target&&Ea(t.target)?Ac(t.offset)?a[o]=new ViewTimeline({subject:t.target,axis:n}):a[o]=cl({container:e,...t}):Ea()?a[o]=new ScrollTimeline({source:e,axis:n}):a[o]=cl({container:e,...t})),a[o]}function Zf(i,e){const t=Ed(e),n=e.target?Ac(e.offset):void 0,r=e.target?Ea(e.target)&&!!n:Ea();return i.attachTimeline({timeline:r?t:void 0,...n&&r&&{rangeStart:n.rangeStart,rangeEnd:n.rangeEnd},observe:s=>(s.pause(),Sd(a=>{s.time=s.iterationDuration*a},t))})}function Jf(i){return i.length===2}function Qf(i,e){return Jf(i)?wd(t=>{i(t[e.axis].progress,t)},e):Sd(i,Ed(e))}function bd(i,{axis:e="y",container:t=document.scrollingElement,...n}={}){if(!t)return pd;const r={axis:e,container:t,...n};return typeof i=="function"?Qf(i,r):Zf(i,r)}const e0=()=>({scrollX:Er(0),scrollY:Er(0),scrollXProgress:Er(0),scrollYProgress:Er(0)}),As=i=>i?!i.current:!1;function ll(i,e,t,n){return{factory:r=>bd(r,{...e,axis:i,container:(t==null?void 0:t.current)||void 0,target:(n==null?void 0:n.current)||void 0}),times:[0,1],keyframes:[0,1],ease:r=>r,duration:1}}function t0(i,e){return typeof window>"u"?!1:i?ud()&&!!Ac(e):dd()}function Td({container:i,target:e,...t}={}){const n=ps(e0);t0(e,t.offset)&&(n.scrollXProgress.accelerate=ll("x",t,i,e),n.scrollYProgress.accelerate=ll("y",t,i,e));const r=ge.useRef(null),s=ge.useRef(!1),a=ge.useCallback(()=>(r.current=bd((o,{x:c,y:l})=>{n.scrollX.set(c.current),n.scrollXProgress.set(c.progress),n.scrollY.set(l.current),n.scrollYProgress.set(l.progress)},{...t,container:(i==null?void 0:i.current)||void 0,target:(e==null?void 0:e.current)||void 0}),()=>{var o;(o=r.current)==null||o.call(r)}),[i,e,JSON.stringify(t.offset)]);return md(()=>{if(s.current=!1,As(i)||As(e)){s.current=!0;return}else return a()},[a]),ge.useEffect(()=>{if(s.current)return $c(!As(i)),$c(!As(e)),a()},[a]),n}function Cc(i){const e=ps(()=>Er(i)),{isStatic:t}=ge.useContext(bc);if(t){const[,n]=ge.useState(i);ge.useEffect(()=>e.on("change",n),[])}return e}function Ad(i,e){const t=Cc(e()),n=()=>t.set(e());return n(),md(()=>{const r=()=>zn.preRender(n,!1,!0),s=i.map(a=>a.on("change",r));return()=>{s.forEach(a=>a()),fs(n)}}),t}function n0(i){Xa.current=[],i();const e=Ad(Xa.current,i);return Xa.current=void 0,e}function Rc(i,e,t,n){if(typeof i=="function")return n0(i);if(t!==void 0&&!Array.isArray(t)&&typeof e!="function")return i0(i,e,t,n);const a=typeof e=="function"?e:Pf(e,t,n),o=Array.isArray(i)?ul(i,a):ul([i],([l])=>a(l)),c=Array.isArray(i)?void 0:i.accelerate;return c&&!c.isTransformed&&typeof e!="function"&&Array.isArray(t)&&(n==null?void 0:n.clamp)!==!1&&(o.accelerate={...c,times:e,keyframes:t,isTransformed:!0,...n!=null&&n.ease?{ease:n.ease}:{}}),o}function ul(i,e){const t=ps(()=>[]);return Ad(i,()=>{t.length=0;const n=i.length;for(let r=0;r<n;r++)t[r]=i[r].get();return e(t)})}function i0(i,e,t,n){const r=ps(()=>Object.keys(t)),s=ps(()=>({}));for(const a of r)s[a]=Rc(i,e,t[a],n);return s}function r0(i,e={}){const{isStatic:t}=ge.useContext(bc),n=()=>Ua(i)?i.get():i;if(t)return Rc(n);const r=Cc(n());return ge.useInsertionEffect(()=>Lf(r,i,e),[r,JSON.stringify(e)]),r}function Cd(i,e={}){return r0(i,{type:"spring",...e})}function s0(i){const e=ge.useRef(0),{isStatic:t}=ge.useContext(bc);ge.useEffect(()=>{if(t)return;const n=({timestamp:r,delta:s})=>{e.current||(e.current=r),i(r-e.current,s)};return zn.update(n,!0),()=>fs(n)},[i])}function a0(i){const e=Cc(i.getVelocity()),t=()=>{const n=i.getVelocity();e.set(n),n&&zn.update(t)};return Df(i,"change",()=>{zn.update(t,!1,!0)}),e}function Ei(){!nf.current&&rf();const[i]=ge.useState(sf.current);return i}function Pc(i){return typeof i=="object"&&!Array.isArray(i)}function Rd(i,e,t,n){return i==null?[]:typeof i=="string"&&Pc(e)?gd(i,t,n):i instanceof NodeList?Array.from(i):Array.isArray(i)?i.filter(r=>r!=null):[i]}function o0(i,e,t){return i*(e+1)}function dl(i,e,t,n){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,i+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):n.get(e)??i}function c0(i,e,t){for(let n=0;n<i.length;n++){const r=i[n];r.at>e&&r.at<t&&(_d(i,r),n--)}}function l0(i,e,t,n,r,s){c0(i,r,s);for(let a=0;a<e.length;a++)i.push({value:e[a],at:af(r,s,n[a]),easing:Md(t,a)})}function u0(i,e){for(let t=0;t<i.length;t++)i[t]=i[t]/(e+1)}function d0(i,e){return i.at===e.at?i.value===null?1:e.value===null?-1:0:i.at-e.at}const h0="easeInOut";function f0(i,{defaultTransition:e={},...t}={},n,r){const s=e.duration||.3,a=new Map,o=new Map,c={},l=new Map;let h=0,d=0,p=0;for(let f=0;f<i.length;f++){const _=i[f];if(typeof _=="string"){l.set(_,d);continue}else if(!Array.isArray(_)){l.set(_.name,dl(d,_.at,h,l));continue}let[v,g,m={}]=_;m.at!==void 0&&(d=dl(d,m.at,h,l));let A=0;const w=(b,k,C,E=0,I=0)=>{const S=p0(b),{delay:x=0,times:P=fd(S),type:O=e.type||"keyframes",repeat:V,repeatType:W,repeatDelay:Q=0,...X}=k;let{ease:q=e.ease||"easeOut",duration:G}=k;const ue=typeof x=="function"?x(E,I):x,R=S.length,_e=lf(O)?O:r==null?void 0:r[O||"keyframes"];if(R<=2&&_e){let se=100;if(R===2&&_0(S)){const Te=S[1]-S[0];se=Math.abs(Te)}const ve={...e,...X};G!==void 0&&(ve.duration=uf(G));const he=of(ve,se,_e);q=he.ease,G=he.duration}G??(G=s);const Ge=d+ue;P.length===1&&P[0]===0&&(P[1]=1);const Ye=P.length-S.length;if(Ye>0&&cf(P,Ye),S.length===1&&S.unshift(null),V){G=o0(G,V);const se=[...S],ve=[...P];q=Array.isArray(q)?[...q]:[q];const he=[...q];for(let Te=0;Te<V;Te++){S.push(...se);for(let Ae=0;Ae<se.length;Ae++)P.push(ve[Ae]+(Te+1)),q.push(Ae===0?"linear":Md(he,Ae-1))}u0(P,V)}const K=Ge+G;l0(C,S,q,P,Ge,K),A=Math.max(ue+G,A),p=Math.max(K,p)};if(Ua(v)){const b=hl(v,o);w(g,m,fl("default",b))}else{const b=Rd(v,g,n,c),k=b.length;for(let C=0;C<k;C++){g=g,m=m;const E=b[C],I=hl(E,o);for(const S in g)w(g[S],m0(m,S),fl(S,I),C,k)}}h=d,d+=A}return o.forEach((f,_)=>{for(const v in f){const g=f[v];g.sort(d0);const m=[],A=[],w=[];for(let E=0;E<g.length;E++){const{at:I,value:S,easing:x}=g[E];m.push(S),A.push(hd(0,p,I)),w.push(x||"easeOut")}A[0]!==0&&(A.unshift(0),m.unshift(m[0]),w.unshift(h0)),A[A.length-1]!==1&&(A.push(1),m.push(null)),a.has(_)||a.set(_,{keyframes:{},transition:{}});const b=a.get(_);b.keyframes[v]=m;const{type:k,...C}=e;b.transition[v]={...C,duration:p,ease:w,times:A,...t}}}),a}function hl(i,e){return!e.has(i)&&e.set(i,{}),e.get(i)}function fl(i,e){return e[i]||(e[i]=[]),e[i]}function p0(i){return Array.isArray(i)?i:[i]}function m0(i,e){return i&&i[e]?{...i,...i[e]}:{...i}}const g0=i=>typeof i=="number",_0=i=>i.every(g0);function v0(i){const e={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},t=df(i)&&!hf(i)?new ff(e):new pf(e);t.mount(i),wa.set(i,t)}function x0(i){const e={presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}},t=new If(e);t.mount(i),wa.set(i,t)}function y0(i,e){return Ua(i)||typeof i=="number"||typeof i=="string"&&!Pc(e)}function Pd(i,e,t,n){const r=[];if(y0(i,e))r.push(mf(i,Pc(e)&&e.default||e,t&&(t.default||t)));else{if(i==null)return r;const s=Rd(i,e,n),a=s.length;for(let o=0;o<a;o++){const c=s[o],l=c instanceof Element?v0:x0;wa.has(c)||l(c);const h=wa.get(c),d={...t};"delay"in d&&typeof d.delay=="function"&&(d.delay=d.delay(o,a)),r.push(...gf(h,{...e,transition:d},{}))}}return r}function M0(i,e,t){const n=[],r=i.map(a=>{if(Array.isArray(a)&&typeof a[0]=="function"){const o=a[0],c=Er(0);return c.on("change",o),a.length===1?[c,[0,1]]:a.length===2?[c,[0,1],a[1]]:[c,a[1],a[2]]}return a});return f0(r,e,t,{spring:_f}).forEach(({keyframes:a,transition:o},c)=>{n.push(...Pd(c,a,o))}),n}function S0(i){return Array.isArray(i)&&i.some(Array.isArray)}function w0(i={}){const{scope:e,reduceMotion:t}=i;function n(r,s,a){let o=[],c;if(S0(r)){const{onComplete:h,...d}=s||{};typeof h=="function"&&(c=h),o=M0(r,t!==void 0?{reduceMotion:t,...d}:d,e)}else{const{onComplete:h,...d}=a||{};typeof h=="function"&&(c=h),o=Pd(r,s,t!==void 0?{reduceMotion:t,...d}:d,e)}const l=new Rf(o);return c&&l.finished.then(c),e&&(e.animations.push(l),l.finished.then(()=>{_d(e.animations,l)})),l}return n}const E0=w0(),b0={some:0,all:1};function T0(i,e,{root:t,margin:n,amount:r="some"}={}){const s=gd(i),a=new WeakMap,o=l=>{l.forEach(h=>{const d=a.get(h.target);if(h.isIntersecting!==!!d)if(h.isIntersecting){const p=e(h.target,h);typeof p=="function"?a.set(h.target,p):c.unobserve(h.target)}else typeof d=="function"&&(d(h),a.delete(h.target))})},c=new IntersectionObserver(o,{root:t,rootMargin:n,threshold:typeof r=="number"?r:b0[r]});return s.forEach(l=>c.observe(l)),()=>c.disconnect()}function A0(i,{root:e,margin:t,amount:n,once:r=!1,initial:s=!1}={}){const[a,o]=ge.useState(s);return ge.useEffect(()=>{if(!i.current||r&&a)return;const c=()=>(o(!0),r?void 0:()=>o(!1)),l={root:e&&e.current||void 0,margin:t,amount:n};return T0(i.current,c,l)},[e,i,t,r,n]),a}function C0(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function R0(i,e,t){return e&&C0(i.prototype,e),i}/*!
 * Observer 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Yt,da,Mn,_i,vi,Ar,Ld,Ni,Cr,Nd,Jn,In,Id,Dd=function(){return Yt||typeof window<"u"&&(Yt=window.gsap)&&Yt.registerPlugin&&Yt},Ud=1,br=[],st=[],Gn=[],is=Date.now,Do=function(e,t){return t},P0=function(){var e=Cr.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,st),r.push.apply(r,Gn),st=n,Gn=r,Do=function(a,o){return t[a](o)}},xi=function(e,t){return~Gn.indexOf(e)&&Gn[Gn.indexOf(e)+1][t]},rs=function(e){return!!~Nd.indexOf(e)},tn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},en=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Cs="scrollLeft",Rs="scrollTop",Uo=function(){return Jn&&Jn.isPressed||st.cache++},ba=function(e,t){var n=function r(s){if(s||s===0){Ud&&(Mn.history.scrollRestoration="manual");var a=Jn&&Jn.isPressed;s=r.v=Math.round(s)||(Jn&&Jn.iOS?1:0),e(s),r.cacheID=st.cache,a&&Do("ss",s)}else(t||st.cache!==r.cacheID||Do("ref"))&&(r.cacheID=st.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},on={s:Cs,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:ba(function(i){return arguments.length?Mn.scrollTo(i,kt.sc()):Mn.pageXOffset||_i[Cs]||vi[Cs]||Ar[Cs]||0})},kt={s:Rs,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:on,sc:ba(function(i){return arguments.length?Mn.scrollTo(on.sc(),i):Mn.pageYOffset||_i[Rs]||vi[Rs]||Ar[Rs]||0})},ln=function(e,t){return(t&&t._ctx&&t._ctx.selector||Yt.utils.toArray)(e)[0]||(typeof e=="string"&&Yt.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},L0=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Si=function(e,t){var n=t.s,r=t.sc;rs(e)&&(e=_i.scrollingElement||vi);var s=st.indexOf(e),a=r===kt.sc?1:2;!~s&&(s=st.push(e)-1),st[s+a]||tn(e,"scroll",Uo);var o=st[s+a],c=o||(st[s+a]=ba(xi(e,n),!0)||(rs(e)?r:ba(function(l){return arguments.length?e[n]=l:e[n]})));return c.target=e,o||(c.smooth=Yt.getProperty(e,"scrollBehavior")==="smooth"),c},Fo=function(e,t,n){var r=e,s=e,a=is(),o=a,c=t||50,l=Math.max(500,c*3),h=function(_,v){var g=is();v||g-a>c?(s=r,r=_,o=a,a=g):n?r+=_:r=s+(_-s)/(g-o)*(a-o)},d=function(){s=r=n?0:r,o=a=0},p=function(_){var v=o,g=s,m=is();return(_||_===0)&&_!==r&&h(_),a===o||m-o>l?0:(r+(n?g:-g))/((n?m:a)-v)*1e3};return{update:h,reset:d,getVelocity:p}},Vr=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},pl=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Fd=function(){Cr=Yt.core.globals().ScrollTrigger,Cr&&Cr.core&&P0()},Od=function(e){return Yt=e||Dd(),!da&&Yt&&typeof document<"u"&&document.body&&(Mn=window,_i=document,vi=_i.documentElement,Ar=_i.body,Nd=[Mn,_i,vi,Ar],Yt.utils.clamp,Id=Yt.core.context||function(){},Ni="onpointerenter"in Ar?"pointer":"mouse",Ld=Pt.isTouch=Mn.matchMedia&&Mn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Mn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,In=Pt.eventTypes=("ontouchstart"in vi?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in vi?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Ud=0},500),da=1),Cr||Fd(),da};on.op=kt;st.cache=0;var Pt=function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){da||Od(Yt)||console.warn("Please gsap.registerPlugin(Observer)"),Cr||Fd();var r=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,c=n.lineHeight,l=n.debounce,h=n.preventDefault,d=n.onStop,p=n.onStopDelay,f=n.ignore,_=n.wheelSpeed,v=n.event,g=n.onDragStart,m=n.onDragEnd,A=n.onDrag,w=n.onPress,b=n.onRelease,k=n.onRight,C=n.onLeft,E=n.onUp,I=n.onDown,S=n.onChangeX,x=n.onChangeY,P=n.onChange,O=n.onToggleX,V=n.onToggleY,W=n.onHover,Q=n.onHoverEnd,X=n.onMove,q=n.ignoreCheck,G=n.isNormalizer,ue=n.onGestureStart,R=n.onGestureEnd,_e=n.onWheel,Ge=n.onEnable,Ye=n.onDisable,K=n.onClick,se=n.scrollSpeed,ve=n.capture,he=n.allowClicks,Te=n.lockAxis,Ae=n.onLockAxis;this.target=o=ln(o)||vi,this.vars=n,f&&(f=Yt.utils.toArray(f)),r=r||1e-9,s=s||0,_=_||1,se=se||1,a=a||"wheel,touch,pointer",l=l!==!1,c||(c=parseFloat(Mn.getComputedStyle(Ar).lineHeight)||22);var We,$e,L,ae,de,me,re,N=this,Z=0,ie=0,T=n.passive||!h&&n.passive!==!1,y=Si(o,on),B=Si(o,kt),Y=y(),ne=B(),$=~a.indexOf("touch")&&!~a.indexOf("pointer")&&In[0]==="pointerdown",Pe=rs(o),le=o.ownerDocument||_i,fe=[0,0,0],De=[0,0,0],ce=0,Me=function(){return ce=is()},Ie=function(Oe,lt){return(N.event=Oe)&&f&&L0(Oe.target,f)||lt&&$&&Oe.pointerType!=="touch"||q&&q(Oe,lt)},Ue=function(){N._vx.reset(),N._vy.reset(),$e.pause(),d&&d(N)},xe=function(){var Oe=N.deltaX=pl(fe),lt=N.deltaY=pl(De),ye=Math.abs(Oe)>=r,Xe=Math.abs(lt)>=r;P&&(ye||Xe)&&P(N,Oe,lt,fe,De),ye&&(k&&N.deltaX>0&&k(N),C&&N.deltaX<0&&C(N),S&&S(N),O&&N.deltaX<0!=Z<0&&O(N),Z=N.deltaX,fe[0]=fe[1]=fe[2]=0),Xe&&(I&&N.deltaY>0&&I(N),E&&N.deltaY<0&&E(N),x&&x(N),V&&N.deltaY<0!=ie<0&&V(N),ie=N.deltaY,De[0]=De[1]=De[2]=0),(ae||L)&&(X&&X(N),L&&(g&&L===1&&g(N),A&&A(N),L=0),ae=!1),me&&!(me=!1)&&Ae&&Ae(N),de&&(_e(N),de=!1),We=0},Ve=function(Oe,lt,ye){fe[ye]+=Oe,De[ye]+=lt,N._vx.update(Oe),N._vy.update(lt),l?We||(We=requestAnimationFrame(xe)):xe()},je=function(Oe,lt){Te&&!re&&(N.axis=re=Math.abs(Oe)>Math.abs(lt)?"x":"y",me=!0),re!=="y"&&(fe[2]+=Oe,N._vx.update(Oe,!0)),re!=="x"&&(De[2]+=lt,N._vy.update(lt,!0)),l?We||(We=requestAnimationFrame(xe)):xe()},ct=function(Oe){if(!Ie(Oe,1)){Oe=Vr(Oe,h);var lt=Oe.clientX,ye=Oe.clientY,Xe=lt-N.x,ze=ye-N.y,qe=N.isDragging;N.x=lt,N.y=ye,(qe||(Xe||ze)&&(Math.abs(N.startX-lt)>=s||Math.abs(N.startY-ye)>=s))&&(L||(L=qe?2:1),qe||(N.isDragging=!0),je(Xe,ze))}},D=N.onPress=function(He){Ie(He,1)||He&&He.button||(N.axis=re=null,$e.pause(),N.isPressed=!0,He=Vr(He),Z=ie=0,N.startX=N.x=He.clientX,N.startY=N.y=He.clientY,N._vx.reset(),N._vy.reset(),tn(G?o:le,In[1],ct,T,!0),N.deltaX=N.deltaY=0,w&&w(N))},J=N.onRelease=function(He){if(!Ie(He,1)){en(G?o:le,In[1],ct,!0);var Oe=!isNaN(N.y-N.startY),lt=N.isDragging,ye=lt&&(Math.abs(N.x-N.startX)>3||Math.abs(N.y-N.startY)>3),Xe=Vr(He);!ye&&Oe&&(N._vx.reset(),N._vy.reset(),h&&he&&Yt.delayedCall(.08,function(){if(is()-ce>300&&!He.defaultPrevented){if(He.target.click)He.target.click();else if(le.createEvent){var ze=le.createEvent("MouseEvents");ze.initMouseEvent("click",!0,!0,Mn,1,Xe.screenX,Xe.screenY,Xe.clientX,Xe.clientY,!1,!1,!1,!1,0,null),He.target.dispatchEvent(ze)}}})),N.isDragging=N.isGesturing=N.isPressed=!1,d&&lt&&!G&&$e.restart(!0),L&&xe(),m&&lt&&m(N),b&&b(N,ye)}},ee=function(Oe){return Oe.touches&&Oe.touches.length>1&&(N.isGesturing=!0)&&ue(Oe,N.isDragging)},te=function(){return(N.isGesturing=!1)||R(N)},pe=function(Oe){if(!Ie(Oe)){var lt=y(),ye=B();Ve((lt-Y)*se,(ye-ne)*se,1),Y=lt,ne=ye,d&&$e.restart(!0)}},Fe=function(Oe){if(!Ie(Oe)){Oe=Vr(Oe,h),_e&&(de=!0);var lt=(Oe.deltaMode===1?c:Oe.deltaMode===2?Mn.innerHeight:1)*_;Ve(Oe.deltaX*lt,Oe.deltaY*lt,0),d&&!G&&$e.restart(!0)}},Ke=function(Oe){if(!Ie(Oe)){var lt=Oe.clientX,ye=Oe.clientY,Xe=lt-N.x,ze=ye-N.y;N.x=lt,N.y=ye,ae=!0,d&&$e.restart(!0),(Xe||ze)&&je(Xe,ze)}},St=function(Oe){N.event=Oe,W(N)},wt=function(Oe){N.event=Oe,Q(N)},at=function(Oe){return Ie(Oe)||Vr(Oe,h)&&K(N)};$e=N._dc=Yt.delayedCall(p||.25,Ue).pause(),N.deltaX=N.deltaY=0,N._vx=Fo(0,50,!0),N._vy=Fo(0,50,!0),N.scrollX=y,N.scrollY=B,N.isDragging=N.isGesturing=N.isPressed=!1,Id(this),N.enable=function(He){return N.isEnabled||(tn(Pe?le:o,"scroll",Uo),a.indexOf("scroll")>=0&&tn(Pe?le:o,"scroll",pe,T,ve),a.indexOf("wheel")>=0&&tn(o,"wheel",Fe,T,ve),(a.indexOf("touch")>=0&&Ld||a.indexOf("pointer")>=0)&&(tn(o,In[0],D,T,ve),tn(le,In[2],J),tn(le,In[3],J),he&&tn(o,"click",Me,!0,!0),K&&tn(o,"click",at),ue&&tn(le,"gesturestart",ee),R&&tn(le,"gestureend",te),W&&tn(o,Ni+"enter",St),Q&&tn(o,Ni+"leave",wt),X&&tn(o,Ni+"move",Ke)),N.isEnabled=!0,N.isDragging=N.isGesturing=N.isPressed=ae=L=!1,N._vx.reset(),N._vy.reset(),Y=y(),ne=B(),He&&He.type&&D(He),Ge&&Ge(N)),N},N.disable=function(){N.isEnabled&&(br.filter(function(He){return He!==N&&rs(He.target)}).length||en(Pe?le:o,"scroll",Uo),N.isPressed&&(N._vx.reset(),N._vy.reset(),en(G?o:le,In[1],ct,!0)),en(Pe?le:o,"scroll",pe,ve),en(o,"wheel",Fe,ve),en(o,In[0],D,ve),en(le,In[2],J),en(le,In[3],J),en(o,"click",Me,!0),en(o,"click",at),en(le,"gesturestart",ee),en(le,"gestureend",te),en(o,Ni+"enter",St),en(o,Ni+"leave",wt),en(o,Ni+"move",Ke),N.isEnabled=N.isPressed=N.isDragging=!1,Ye&&Ye(N))},N.kill=N.revert=function(){N.disable();var He=br.indexOf(N);He>=0&&br.splice(He,1),Jn===N&&(Jn=0)},br.push(N),G&&rs(o)&&(Jn=N),N.enable(v)},R0(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i}();Pt.version="3.15.0";Pt.create=function(i){return new Pt(i)};Pt.register=Od;Pt.getAll=function(){return br.slice()};Pt.getById=function(i){return br.filter(function(e){return e.vars.id===i})[0]};Dd()&&Yt.registerPlugin(Pt);/*!
 * ScrollTrigger 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Le,Mr,rt,yt,yn,gt,Lc,Ta,gs,ss,Zr,Ps,Zt,Oa,Oo,sn,ml,gl,Sr,Bd,Ka,kd,rn,Bo,zd,Vd,mi,ko,Nc,Rr,Ic,as,zo,$a,Ls=1,Jt=Date.now,Za=Jt(),Cn=0,Jr=0,_l=function(e,t,n){var r=xn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},vl=function(e,t){return t&&(!xn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},N0=function i(){return Jr&&requestAnimationFrame(i)},xl=function(){return Oa=1},yl=function(){return Oa=0},Fn=function(e){return e},Qr=function(e){return Math.round(e*1e5)/1e5||0},Hd=function(){return typeof window<"u"},Gd=function(){return Le||Hd()&&(Le=window.gsap)&&Le.registerPlugin&&Le},Xi=function(e){return!!~Lc.indexOf(e)},Wd=function(e){return(e==="Height"?Ic:rt["inner"+e])||yn["client"+e]||gt["client"+e]},jd=function(e){return xi(e,"getBoundingClientRect")||(Xi(e)?function(){return ga.width=rt.innerWidth,ga.height=Ic,ga}:function(){return $n(e)})},I0=function(e,t,n){var r=n.d,s=n.d2,a=n.a;return(a=xi(e,"getBoundingClientRect"))?function(){return a()[r]}:function(){return(t?Wd(s):e["client"+s])||0}},D0=function(e,t){return!t||~Gn.indexOf(e)?jd(e):function(){return ga}},Hn=function(e,t){var n=t.s,r=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+r)&&(a=xi(e,n))?a()-jd(e)()[s]:Xi(e)?(yn[n]||gt[n])-Wd(r):e[n]-e["offset"+r])},Ns=function(e,t){for(var n=0;n<Sr.length;n+=3)(!t||~t.indexOf(Sr[n+1]))&&e(Sr[n],Sr[n+1],Sr[n+2])},xn=function(e){return typeof e=="string"},Qt=function(e){return typeof e=="function"},es=function(e){return typeof e=="number"},Ii=function(e){return typeof e=="object"},Hr=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Qi=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},er=Math.abs,Xd="left",qd="top",Dc="right",Uc="bottom",Vi="width",Hi="height",os="Right",cs="Left",ls="Top",us="Bottom",It="padding",En="margin",Ir="Width",Fc="Height",Ot="px",bn=function(e){return rt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},U0=function(e){var t=bn(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Ml=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},$n=function(e,t){var n=t&&bn(e)[Oo]!=="matrix(1, 0, 0, 1, 0, 0)"&&Le.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Aa=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Yd=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},F0=function(e){return function(t){return Le.utils.snap(Yd(e),t)}},Oc=function(e){var t=Le.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,a){a===void 0&&(a=.001);var o;if(!s)return t(r);if(s>0){for(r-=a,o=0;o<n.length;o++)if(n[o]>=r)return n[o];return n[o-1]}else for(o=n.length,r+=a;o--;)if(n[o]<=r)return n[o];return n[0]}:function(r,s,a){a===void 0&&(a=.001);var o=t(r);return!s||Math.abs(o-r)<a||o-r<0==s<0?o:t(s<0?r-e:r+e)}},O0=function(e){return function(t,n){return Oc(Yd(e))(t,n.direction)}},Is=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},Wt=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},Gt=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Ds=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Sl={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Us={toggleActions:"play",anticipatePin:0},Ca={top:0,left:0,center:.5,bottom:1,right:1},ha=function(e,t){if(xn(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Ca?Ca[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Fs=function(e,t,n,r,s,a,o,c){var l=s.startColor,h=s.endColor,d=s.fontSize,p=s.indent,f=s.fontWeight,_=yt.createElement("div"),v=Xi(n)||xi(n,"pinType")==="fixed",g=e.indexOf("scroller")!==-1,m=v?gt:n.tagName==="IFRAME"?n.contentDocument.body:n,A=e.indexOf("start")!==-1,w=A?l:h,b="border-color:"+w+";font-size:"+d+";color:"+w+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return b+="position:"+((g||c)&&v?"fixed;":"absolute;"),(g||c||!v)&&(b+=(r===kt?Dc:Uc)+":"+(a+parseFloat(p))+"px;"),o&&(b+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),_._isStart=A,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=b,_.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(_,m.children[0]):m.appendChild(_),_._offset=_["offset"+r.op.d2],fa(_,0,r,A),_},fa=function(e,t,n,r){var s={display:"block"},a=n[r?"os2":"p2"],o=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+a+Ir]=1,s["border"+o+Ir]=0,s[n.p]=t+"px",Le.set(e,s)},tt=[],Vo={},_s,wl=function(){return Jt()-Cn>34&&(_s||(_s=requestAnimationFrame(ni)))},tr=function(){(!rn||!rn.isPressed||rn.startX>gt.clientWidth)&&(st.cache++,rn?_s||(_s=requestAnimationFrame(ni)):ni(),Cn||Yi("scrollStart"),Cn=Jt())},Ja=function(){Vd=rt.innerWidth,zd=rt.innerHeight},ts=function(e){st.cache++,(e===!0||!Zt&&!kd&&!yt.fullscreenElement&&!yt.webkitFullscreenElement&&(!Bo||Vd!==rt.innerWidth||Math.abs(rt.innerHeight-zd)>rt.innerHeight*.25))&&Ta.restart(!0)},qi={},B0=[],Kd=function i(){return Gt(Je,"scrollEnd",i)||Bi(!0)},Yi=function(e){return qi[e]&&qi[e].map(function(t){return t()})||B0},vn=[],$d=function(e){for(var t=0;t<vn.length;t+=5)(!e||vn[t+4]&&vn[t+4].query===e)&&(vn[t].style.cssText=vn[t+1],vn[t].getBBox&&vn[t].setAttribute("transform",vn[t+2]||""),vn[t+3].uncache=1)},Zd=function(){return st.forEach(function(e){return Qt(e)&&++e.cacheID&&(e.rec=e())})},Bc=function(e,t){var n;for(sn=0;sn<tt.length;sn++)n=tt[sn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));as=!0,t&&$d(t),t||Yi("revert")},Jd=function(e,t){st.cache++,(t||!an)&&st.forEach(function(n){return Qt(n)&&n.cacheID++&&(n.rec=0)}),xn(e)&&(rt.history.scrollRestoration=Nc=e)},an,Gi=0,El,k0=function(){if(El!==Gi){var e=El=Gi;requestAnimationFrame(function(){return e===Gi&&Bi(!0)})}},Qd=function(){gt.appendChild(Rr),Ic=!rn&&Rr.offsetHeight||rt.innerHeight,gt.removeChild(Rr)},bl=function(e){return gs(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Bi=function(e,t){if(yn=yt.documentElement,gt=yt.body,Lc=[rt,yt,yn,gt],Cn&&!e&&!as){Wt(Je,"scrollEnd",Kd);return}Qd(),an=Je.isRefreshing=!0,as||Zd();var n=Yi("refreshInit");Bd&&Je.sort(),t||Bc(),st.forEach(function(r){Qt(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),tt.slice(0).forEach(function(r){return r.refresh()}),as=!1,tt.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",a=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-a),r.refresh()}}),zo=1,bl(!0),tt.forEach(function(r){var s=Hn(r.scroller,r._dir),a=r.vars.end==="max"||r._endClamp&&r.end>s,o=r._startClamp&&r.start>=s;(a||o)&&r.setPositions(o?s-1:r.start,a?Math.max(o?s:r.start+1,s):r.end,!0)}),bl(!1),zo=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),st.forEach(function(r){Qt(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),Jd(Nc,1),Ta.pause(),Gi++,an=2,ni(2),tt.forEach(function(r){return Qt(r.vars.onRefresh)&&r.vars.onRefresh(r)}),an=Je.isRefreshing=!1,Yi("refresh")},Ho=0,pa=1,ds,ni=function(e){if(e===2||!an&&!as){Je.isUpdating=!0,ds&&ds.update(0);var t=tt.length,n=Jt(),r=n-Za>=50,s=t&&tt[0].scroll();if(pa=Ho>s?-1:1,an||(Ho=s),r&&(Cn&&!Oa&&n-Cn>200&&(Cn=0,Yi("scrollEnd")),Zr=Za,Za=n),pa<0){for(sn=t;sn-- >0;)tt[sn]&&tt[sn].update(0,r);pa=1}else for(sn=0;sn<t;sn++)tt[sn]&&tt[sn].update(0,r);Je.isUpdating=!1}_s=0},Go=[Xd,qd,Uc,Dc,En+us,En+os,En+ls,En+cs,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ma=Go.concat([Vi,Hi,"boxSizing","max"+Ir,"max"+Fc,"position",En,It,It+ls,It+os,It+us,It+cs]),z0=function(e,t,n){Pr(n);var r=e._gsap;if(r.spacerIsNative)Pr(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Qa=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Go.length,a=t.style,o=e.style,c;s--;)c=Go[s],a[c]=n[c];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Uc]=o[Dc]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Vi]=Aa(e,on)+Ot,a[Hi]=Aa(e,kt)+Ot,a[It]=o[En]=o[qd]=o[Xd]="0",Pr(r),o[Vi]=o["max"+Ir]=n[Vi],o[Hi]=o["max"+Fc]=n[Hi],o[It]=n[It],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},V0=/([A-Z])/g,Pr=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,a;for((e.t._gsap||Le.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],s=e[r],a?t[s]=a:t[s]&&t.removeProperty(s.replace(V0,"-$1").toLowerCase())}},Os=function(e){for(var t=ma.length,n=e.style,r=[],s=0;s<t;s++)r.push(ma[s],n[ma[s]]);return r.t=e,r},H0=function(e,t,n){for(var r=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},ga={left:0,top:0},Tl=function(e,t,n,r,s,a,o,c,l,h,d,p,f,_){Qt(e)&&(e=e(c)),xn(e)&&e.substr(0,3)==="max"&&(e=p+(e.charAt(4)==="="?ha("0"+e.substr(3),n):0));var v=f?f.time():0,g,m,A;if(f&&f.seek(0),isNaN(e)||(e=+e),es(e))f&&(e=Le.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,p,e)),o&&fa(o,n,r,!0);else{Qt(t)&&(t=t(c));var w=(e||"0").split(" "),b,k,C,E;A=ln(t,c)||gt,b=$n(A)||{},(!b||!b.left&&!b.top)&&bn(A).display==="none"&&(E=A.style.display,A.style.display="block",b=$n(A),E?A.style.display=E:A.style.removeProperty("display")),k=ha(w[0],b[r.d]),C=ha(w[1]||"0",n),e=b[r.p]-l[r.p]-h+k+s-C,o&&fa(o,C,r,n-C<20||o._isStart&&C>20),n-=n-C}if(_&&(c[_]=e||-.001,e<0&&(e=0)),a){var I=e+n,S=a._isStart;g="scroll"+r.d2,fa(a,I,r,S&&I>20||!S&&(d?Math.max(gt[g],yn[g]):a.parentNode[g])<=I+1),d&&(l=$n(o),d&&(a.style[r.op.p]=l[r.op.p]-r.op.m-a._offset+Ot))}return f&&A&&(g=$n(A),f.seek(p),m=$n(A),f._caScrollDist=g[r.p]-m[r.p],e=e/f._caScrollDist*p),f&&f.seek(v),f?e:Math.round(e)},G0=/(webkit|moz|length|cssText|inset)/i,Al=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,a,o;if(t===gt){e._stOrig=s.cssText,o=bn(e);for(a in o)!+a&&!G0.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=r}else s.cssText=e._stOrig;Le.core.getCache(e).uncache=1,t.appendChild(e)}},eh=function(e,t,n){var r=t,s=r;return function(a){var o=Math.round(e());return o!==r&&o!==s&&Math.abs(o-r)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=r,r=Math.round(a),r}},Bs=function(e,t,n){var r={};r[t.p]="+="+n,Le.set(e,r)},Cl=function(e,t){var n=Si(e,t),r="_scroll"+t.p2,s=function a(o,c,l,h,d){var p=a.tween,f=c.onComplete,_={};l=l||n();var v=eh(n,l,function(){p.kill(),a.tween=0});return d=h&&d||0,h=h||o-l,p&&p.kill(),c[r]=o,c.inherit=!1,c.modifiers=_,_[r]=function(){return v(l+h*p.ratio+d*p.ratio*p.ratio)},c.onUpdate=function(){st.cache++,a.tween&&ni()},c.onComplete=function(){a.tween=0,f&&f.call(p)},p=a.tween=Le.to(e,c),p};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Wt(e,"wheel",n.wheelHandler),Je.isTouch&&Wt(e,"touchmove",n.wheelHandler),s},Je=function(){function i(t,n){Mr||i.register(Le)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ko(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Jr){this.update=this.refresh=this.kill=Fn;return}n=Ml(xn(n)||es(n)||n.nodeType?{trigger:n}:n,Us);var s=n,a=s.onUpdate,o=s.toggleClass,c=s.id,l=s.onToggle,h=s.onRefresh,d=s.scrub,p=s.trigger,f=s.pin,_=s.pinSpacing,v=s.invalidateOnRefresh,g=s.anticipatePin,m=s.onScrubComplete,A=s.onSnapComplete,w=s.once,b=s.snap,k=s.pinReparent,C=s.pinSpacer,E=s.containerAnimation,I=s.fastScrollEnd,S=s.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?on:kt,P=!d&&d!==0,O=ln(n.scroller||rt),V=Le.core.getCache(O),W=Xi(O),Q=("pinType"in n?n.pinType:xi(O,"pinType")||W&&"fixed")==="fixed",X=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],q=P&&n.toggleActions.split(" "),G="markers"in n?n.markers:Us.markers,ue=W?0:parseFloat(bn(O)["border"+x.p2+Ir])||0,R=this,_e=n.onRefreshInit&&function(){return n.onRefreshInit(R)},Ge=I0(O,W,x),Ye=D0(O,W),K=0,se=0,ve=0,he=Si(O,x),Te,Ae,We,$e,L,ae,de,me,re,N,Z,ie,T,y,B,Y,ne,$,Pe,le,fe,De,ce,Me,Ie,Ue,xe,Ve,je,ct,D,J,ee,te,pe,Fe,Ke,St,wt;if(R._startClamp=R._endClamp=!1,R._dir=x,g*=45,R.scroller=O,R.scroll=E?E.time.bind(E):he,$e=he(),R.vars=n,r=r||n.animation,"refreshPriority"in n&&(Bd=1,n.refreshPriority===-9999&&(ds=R)),V.tweenScroll=V.tweenScroll||{top:Cl(O,kt),left:Cl(O,on)},R.tweenTo=Te=V.tweenScroll[x.p],R.scrubDuration=function(ye){ee=es(ye)&&ye,ee?J?J.duration(ye):J=Le.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ee,paused:!0,onComplete:function(){return m&&m(R)}}):(J&&J.progress(1).kill(),J=0)},r&&(r.vars.lazy=!1,r._initted&&!R.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),R.animation=r.pause(),r.scrollTrigger=R,R.scrubDuration(d),ct=0,c||(c=r.vars.id)),b&&((!Ii(b)||b.push)&&(b={snapTo:b}),"scrollBehavior"in gt.style&&Le.set(W?[gt,yn]:O,{scrollBehavior:"auto"}),st.forEach(function(ye){return Qt(ye)&&ye.target===(W?yt.scrollingElement||yn:O)&&(ye.smooth=!1)}),We=Qt(b.snapTo)?b.snapTo:b.snapTo==="labels"?F0(r):b.snapTo==="labelsDirectional"?O0(r):b.directional!==!1?function(ye,Xe){return Oc(b.snapTo)(ye,Jt()-se<500?0:Xe.direction)}:Le.utils.snap(b.snapTo),te=b.duration||{min:.1,max:2},te=Ii(te)?ss(te.min,te.max):ss(te,te),pe=Le.delayedCall(b.delay||ee/2||.1,function(){var ye=he(),Xe=Jt()-se<500,ze=Te.tween;if((Xe||Math.abs(R.getVelocity())<10)&&!ze&&!Oa&&K!==ye){var qe=(ye-ae)/y,Ct=r&&!P?r.totalProgress():qe,nt=Xe?0:(Ct-D)/(Jt()-Zr)*1e3||0,Et=Le.utils.clamp(-qe,1-qe,er(nt/2)*nt/.185),Ut=qe+(b.inertia===!1?0:Et),Tt,bt,xt=b,pn=xt.onStart,M=xt.onInterrupt,U=xt.onComplete;if(Tt=We(Ut,R),es(Tt)||(Tt=Ut),bt=Math.max(0,Math.round(ae+Tt*y)),ye<=de&&ye>=ae&&bt!==ye){if(ze&&!ze._initted&&ze.data<=er(bt-ye))return;b.inertia===!1&&(Et=Tt-qe),Te(bt,{duration:te(er(Math.max(er(Ut-Ct),er(Tt-Ct))*.185/nt/.05||0)),ease:b.ease||"power3",data:er(bt-ye),onInterrupt:function(){return pe.restart(!0)&&M&&Qi(R,M)},onComplete:function(){R.update(),K=he(),r&&!P&&(J?J.resetTo("totalProgress",Tt,r._tTime/r._tDur):r.progress(Tt)),ct=D=r&&!P?r.totalProgress():R.progress,A&&A(R),U&&Qi(R,U)}},ye,Et*y,bt-ye-Et*y),pn&&Qi(R,pn,Te.tween)}}else R.isActive&&K!==ye&&pe.restart(!0)}).pause()),c&&(Vo[c]=R),p=R.trigger=ln(p||f!==!0&&f),wt=p&&p._gsap&&p._gsap.stRevert,wt&&(wt=wt(R)),f=f===!0?p:ln(f),xn(o)&&(o={targets:p,className:o}),f&&(_===!1||_===En||(_=!_&&f.parentNode&&f.parentNode.style&&bn(f.parentNode).display==="flex"?!1:It),R.pin=f,Ae=Le.core.getCache(f),Ae.spacer?B=Ae.pinState:(C&&(C=ln(C),C&&!C.nodeType&&(C=C.current||C.nativeElement),Ae.spacerIsNative=!!C,C&&(Ae.spacerState=Os(C))),Ae.spacer=$=C||yt.createElement("div"),$.classList.add("pin-spacer"),c&&$.classList.add("pin-spacer-"+c),Ae.pinState=B=Os(f)),n.force3D!==!1&&Le.set(f,{force3D:!0}),R.spacer=$=Ae.spacer,je=bn(f),Me=je[_+x.os2],le=Le.getProperty(f),fe=Le.quickSetter(f,x.a,Ot),Qa(f,$,je),ne=Os(f)),G){ie=Ii(G)?Ml(G,Sl):Sl,N=Fs("scroller-start",c,O,x,ie,0),Z=Fs("scroller-end",c,O,x,ie,0,N),Pe=N["offset"+x.op.d2];var at=ln(xi(O,"content")||O);me=this.markerStart=Fs("start",c,at,x,ie,Pe,0,E),re=this.markerEnd=Fs("end",c,at,x,ie,Pe,0,E),E&&(St=Le.quickSetter([me,re],x.a,Ot)),!Q&&!(Gn.length&&xi(O,"fixedMarkers")===!0)&&(U0(W?gt:O),Le.set([N,Z],{force3D:!0}),Ue=Le.quickSetter(N,x.a,Ot),Ve=Le.quickSetter(Z,x.a,Ot))}if(E){var He=E.vars.onUpdate,Oe=E.vars.onUpdateParams;E.eventCallback("onUpdate",function(){R.update(0,0,1),He&&He.apply(E,Oe||[])})}if(R.previous=function(){return tt[tt.indexOf(R)-1]},R.next=function(){return tt[tt.indexOf(R)+1]},R.revert=function(ye,Xe){if(!Xe)return R.kill(!0);var ze=ye!==!1||!R.enabled,qe=Zt;ze!==R.isReverted&&(ze&&(Fe=Math.max(he(),R.scroll.rec||0),ve=R.progress,Ke=r&&r.progress()),me&&[me,re,N,Z].forEach(function(Ct){return Ct.style.display=ze?"none":"block"}),ze&&(Zt=R,R.update(ze)),f&&(!k||!R.isActive)&&(ze?z0(f,$,B):Qa(f,$,bn(f),Ie)),ze||R.update(ze),Zt=qe,R.isReverted=ze)},R.refresh=function(ye,Xe,ze,qe){if(!((Zt||!R.enabled)&&!Xe)){if(f&&ye&&Cn){Wt(i,"scrollEnd",Kd);return}!an&&_e&&_e(R),Zt=R,Te.tween&&!ze&&(Te.tween.kill(),Te.tween=0),J&&J.pause(),v&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(Ne){return Ne.vars.immediateRender&&Ne.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var Ct=Ge(),nt=Ye(),Et=E?E.duration():Hn(O,x),Ut=y<=.01||!y,Tt=0,bt=qe||0,xt=Ii(ze)?ze.end:n.end,pn=n.endTrigger||p,M=Ii(ze)?ze.start:n.start||(n.start===0||!p?0:f?"0 0":"0 100%"),U=R.pinnedContainer=n.pinnedContainer&&ln(n.pinnedContainer,R),H=p&&Math.max(0,tt.indexOf(R))||0,z=H,F,oe,we,Re,Se,Ce,ke,Be,ut,Mt,dt,Ft,ot;for(G&&Ii(ze)&&(Ft=Le.getProperty(N,x.p),ot=Le.getProperty(Z,x.p));z-- >0;)Ce=tt[z],Ce.end||Ce.refresh(0,1)||(Zt=R),ke=Ce.pin,ke&&(ke===p||ke===f||ke===U)&&!Ce.isReverted&&(Mt||(Mt=[]),Mt.unshift(Ce),Ce.revert(!0,!0)),Ce!==tt[z]&&(H--,z--);for(Qt(M)&&(M=M(R)),M=_l(M,"start",R),ae=Tl(M,p,Ct,x,he(),me,N,R,nt,ue,Q,Et,E,R._startClamp&&"_startClamp")||(f?-.001:0),Qt(xt)&&(xt=xt(R)),xn(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(xn(M)?M.split(" ")[0]:"")+xt:(Tt=ha(xt.substr(2),Ct),xt=xn(M)?M:(E?Le.utils.mapRange(0,E.duration(),E.scrollTrigger.start,E.scrollTrigger.end,ae):ae)+Tt,pn=p)),xt=_l(xt,"end",R),de=Math.max(ae,Tl(xt||(pn?"100% 0":Et),pn,Ct,x,he()+Tt,re,Z,R,nt,ue,Q,Et,E,R._endClamp&&"_endClamp"))||-.001,Tt=0,z=H;z--;)Ce=tt[z]||{},ke=Ce.pin,ke&&Ce.start-Ce._pinPush<=ae&&!E&&Ce.end>0&&(F=Ce.end-(R._startClamp?Math.max(0,Ce.start):Ce.start),(ke===p&&Ce.start-Ce._pinPush<ae||ke===U)&&isNaN(M)&&(Tt+=F*(1-Ce.progress)),ke===f&&(bt+=F));if(ae+=Tt,de+=Tt,R._startClamp&&(R._startClamp+=Tt),R._endClamp&&!an&&(R._endClamp=de||-.001,de=Math.min(de,Hn(O,x))),y=de-ae||(ae-=.01)&&.001,Ut&&(ve=Le.utils.clamp(0,1,Le.utils.normalize(ae,de,Fe))),R._pinPush=bt,me&&Tt&&(F={},F[x.a]="+="+Tt,U&&(F[x.p]="-="+he()),Le.set([me,re],F)),f&&!(zo&&R.end>=Hn(O,x)))F=bn(f),Re=x===kt,we=he(),De=parseFloat(le(x.a))+bt,!Et&&de>1&&(dt=(W?yt.scrollingElement||yn:O).style,dt={style:dt,value:dt["overflow"+x.a.toUpperCase()]},W&&bn(gt)["overflow"+x.a.toUpperCase()]!=="scroll"&&(dt.style["overflow"+x.a.toUpperCase()]="scroll")),Qa(f,$,F),ne=Os(f),oe=$n(f,!0),Be=Q&&Si(O,Re?on:kt)(),_?(Ie=[_+x.os2,y+bt+Ot],Ie.t=$,z=_===It?Aa(f,x)+y+bt:0,z&&(Ie.push(x.d,z+Ot),$.style.flexBasis!=="auto"&&($.style.flexBasis=z+Ot)),Pr(Ie),U&&tt.forEach(function(Ne){Ne.pin===U&&Ne.vars.pinSpacing!==!1&&(Ne._subPinOffset=!0)}),Q&&he(Fe)):(z=Aa(f,x),z&&$.style.flexBasis!=="auto"&&($.style.flexBasis=z+Ot)),Q&&(Se={top:oe.top+(Re?we-ae:Be)+Ot,left:oe.left+(Re?Be:we-ae)+Ot,boxSizing:"border-box",position:"fixed"},Se[Vi]=Se["max"+Ir]=Math.ceil(oe.width)+Ot,Se[Hi]=Se["max"+Fc]=Math.ceil(oe.height)+Ot,Se[En]=Se[En+ls]=Se[En+os]=Se[En+us]=Se[En+cs]="0",Se[It]=F[It],Se[It+ls]=F[It+ls],Se[It+os]=F[It+os],Se[It+us]=F[It+us],Se[It+cs]=F[It+cs],Y=H0(B,Se,k),an&&he(0)),r?(ut=r._initted,Ka(1),r.render(r.duration(),!0,!0),ce=le(x.a)-De+y+bt,xe=Math.abs(y-ce)>1,Q&&xe&&Y.splice(Y.length-2,2),r.render(0,!0,!0),ut||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),Ka(0)):ce=y,dt&&(dt.value?dt.style["overflow"+x.a.toUpperCase()]=dt.value:dt.style.removeProperty("overflow-"+x.a));else if(p&&he()&&!E)for(oe=p.parentNode;oe&&oe!==gt;)oe._pinOffset&&(ae-=oe._pinOffset,de-=oe._pinOffset),oe=oe.parentNode;Mt&&Mt.forEach(function(Ne){return Ne.revert(!1,!0)}),R.start=ae,R.end=de,$e=L=an?Fe:he(),!E&&!an&&($e<Fe&&he(Fe),R.scroll.rec=0),R.revert(!1,!0),se=Jt(),pe&&(K=-1,pe.restart(!0)),Zt=0,r&&P&&(r._initted||Ke)&&r.progress()!==Ke&&r.progress(Ke||0,!0).render(r.time(),!0,!0),(Ut||ve!==R.progress||E||v||r&&!r._initted)&&(r&&!P&&(r._initted||ve||r.vars.immediateRender!==!1)&&r.totalProgress(E&&ae<-.001&&!ve?Le.utils.normalize(ae,de,0):ve,!0),R.progress=Ut||($e-ae)/y===ve?0:ve),f&&_&&($._pinOffset=Math.round(R.progress*ce)),J&&J.invalidate(),isNaN(Ft)||(Ft-=Le.getProperty(N,x.p),ot-=Le.getProperty(Z,x.p),Bs(N,x,Ft),Bs(me,x,Ft-(qe||0)),Bs(Z,x,ot),Bs(re,x,ot-(qe||0))),Ut&&!an&&R.update(),h&&!an&&!T&&(T=!0,h(R),T=!1)}},R.getVelocity=function(){return(he()-L)/(Jt()-Zr)*1e3||0},R.endAnimation=function(){Hr(R.callbackAnimation),r&&(J?J.progress(1):r.paused()?P||Hr(r,R.direction<0,1):Hr(r,r.reversed()))},R.labelToScroll=function(ye){return r&&r.labels&&(ae||R.refresh()||ae)+r.labels[ye]/r.duration()*y||0},R.getTrailing=function(ye){var Xe=tt.indexOf(R),ze=R.direction>0?tt.slice(0,Xe).reverse():tt.slice(Xe+1);return(xn(ye)?ze.filter(function(qe){return qe.vars.preventOverlaps===ye}):ze).filter(function(qe){return R.direction>0?qe.end<=ae:qe.start>=de})},R.update=function(ye,Xe,ze){if(!(E&&!ze&&!ye)){var qe=an===!0?Fe:R.scroll(),Ct=ye?0:(qe-ae)/y,nt=Ct<0?0:Ct>1?1:Ct||0,Et=R.progress,Ut,Tt,bt,xt,pn,M,U,H;if(Xe&&(L=$e,$e=E?he():qe,b&&(D=ct,ct=r&&!P?r.totalProgress():nt)),g&&f&&!Zt&&!Ls&&Cn&&(!nt&&ae<qe+(qe-L)/(Jt()-Zr)*g?nt=1e-4:nt===1&&de>qe+(qe-L)/(Jt()-Zr)*g&&(nt=.9999)),nt!==Et&&R.enabled){if(Ut=R.isActive=!!nt&&nt<1,Tt=!!Et&&Et<1,M=Ut!==Tt,pn=M||!!nt!=!!Et,R.direction=nt>Et?1:-1,R.progress=nt,pn&&!Zt&&(bt=nt&&!Et?0:nt===1?1:Et===1?2:3,P&&(xt=!M&&q[bt+1]!=="none"&&q[bt+1]||q[bt],H=r&&(xt==="complete"||xt==="reset"||xt in r))),S&&(M||H)&&(H||d||!r)&&(Qt(S)?S(R):R.getTrailing(S).forEach(function(we){return we.endAnimation()})),P||(J&&!Zt&&!Ls?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo("totalProgress",nt,r._tTime/r._tDur):(J.vars.totalProgress=nt,J.invalidate().restart())):r&&r.totalProgress(nt,!!(Zt&&(se||ye)))),f){if(ye&&_&&($.style[_+x.os2]=Me),!Q)fe(Qr(De+ce*nt));else if(pn){if(U=!ye&&nt>Et&&de+1>qe&&qe+1>=Hn(O,x),k)if(!ye&&(Ut||U)){var z=$n(f,!0),F=qe-ae;Al(f,gt,z.top+(x===kt?F:0)+Ot,z.left+(x===kt?0:F)+Ot)}else Al(f,$);Pr(Ut||U?Y:ne),xe&&nt<1&&Ut||fe(De+(nt===1&&!U?ce:0))}}b&&!Te.tween&&!Zt&&!Ls&&pe.restart(!0),o&&(M||w&&nt&&(nt<1||!$a))&&gs(o.targets).forEach(function(we){return we.classList[Ut||w?"add":"remove"](o.className)}),a&&!P&&!ye&&a(R),pn&&!Zt?(P&&(H&&(xt==="complete"?r.pause().totalProgress(1):xt==="reset"?r.restart(!0).pause():xt==="restart"?r.restart(!0):r[xt]()),a&&a(R)),(M||!$a)&&(l&&M&&Qi(R,l),X[bt]&&Qi(R,X[bt]),w&&(nt===1?R.kill(!1,1):X[bt]=0),M||(bt=nt===1?1:3,X[bt]&&Qi(R,X[bt]))),I&&!Ut&&Math.abs(R.getVelocity())>(es(I)?I:2500)&&(Hr(R.callbackAnimation),J?J.progress(1):Hr(r,xt==="reverse"?1:!nt,1))):P&&a&&!Zt&&a(R)}if(Ve){var oe=E?qe/E.duration()*(E._caScrollDist||0):qe;Ue(oe+(N._isFlipped?1:0)),Ve(oe)}St&&St(-qe/E.duration()*(E._caScrollDist||0))}},R.enable=function(ye,Xe){R.enabled||(R.enabled=!0,Wt(O,"resize",ts),W||Wt(O,"scroll",tr),_e&&Wt(i,"refreshInit",_e),ye!==!1&&(R.progress=ve=0,$e=L=K=he()),Xe!==!1&&R.refresh())},R.getTween=function(ye){return ye&&Te?Te.tween:J},R.setPositions=function(ye,Xe,ze,qe){if(E){var Ct=E.scrollTrigger,nt=E.duration(),Et=Ct.end-Ct.start;ye=Ct.start+Et*ye/nt,Xe=Ct.start+Et*Xe/nt}R.refresh(!1,!1,{start:vl(ye,ze&&!!R._startClamp),end:vl(Xe,ze&&!!R._endClamp)},qe),R.update()},R.adjustPinSpacing=function(ye){if(Ie&&ye){var Xe=Ie.indexOf(x.d)+1;Ie[Xe]=parseFloat(Ie[Xe])+ye+Ot,Ie[1]=parseFloat(Ie[1])+ye+Ot,Pr(Ie)}},R.disable=function(ye,Xe){if(ye!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,Xe||J&&J.pause(),Fe=0,Ae&&(Ae.uncache=1),_e&&Gt(i,"refreshInit",_e),pe&&(pe.pause(),Te.tween&&Te.tween.kill()&&(Te.tween=0)),!W)){for(var ze=tt.length;ze--;)if(tt[ze].scroller===O&&tt[ze]!==R)return;Gt(O,"resize",ts),W||Gt(O,"scroll",tr)}},R.kill=function(ye,Xe){R.disable(ye,Xe),J&&!Xe&&J.kill(),c&&delete Vo[c];var ze=tt.indexOf(R);ze>=0&&tt.splice(ze,1),ze===sn&&pa>0&&sn--,ze=0,tt.forEach(function(qe){return qe.scroller===R.scroller&&(ze=1)}),ze||an||(R.scroll.rec=0),r&&(r.scrollTrigger=null,ye&&r.revert({kill:!1}),Xe||r.kill()),me&&[me,re,N,Z].forEach(function(qe){return qe.parentNode&&qe.parentNode.removeChild(qe)}),ds===R&&(ds=0),f&&(Ae&&(Ae.uncache=1),ze=0,tt.forEach(function(qe){return qe.pin===f&&ze++}),ze||(Ae.spacer=0)),n.onKill&&n.onKill(R)},tt.push(R),R.enable(!1,!1),wt&&wt(R),r&&r.add&&!y){var lt=R.update;R.update=function(){R.update=lt,st.cache++,ae||de||R.refresh()},Le.delayedCall(.01,R.update),y=.01,ae=de=0}else R.refresh();f&&k0()},i.register=function(n){return Mr||(Le=n||Gd(),Hd()&&window.document&&i.enable(),Mr=Jr),Mr},i.defaults=function(n){if(n)for(var r in n)Us[r]=n[r];return Us},i.disable=function(n,r){Jr=0,tt.forEach(function(a){return a[r?"kill":"disable"](n)}),Gt(rt,"wheel",tr),Gt(yt,"scroll",tr),clearInterval(Ps),Gt(yt,"touchcancel",Fn),Gt(gt,"touchstart",Fn),Is(Gt,yt,"pointerdown,touchstart,mousedown",xl),Is(Gt,yt,"pointerup,touchend,mouseup",yl),Ta.kill(),Ns(Gt);for(var s=0;s<st.length;s+=3)Ds(Gt,st[s],st[s+1]),Ds(Gt,st[s],st[s+2])},i.enable=function(){if(rt=window,yt=document,yn=yt.documentElement,gt=yt.body,Le){if(gs=Le.utils.toArray,ss=Le.utils.clamp,ko=Le.core.context||Fn,Ka=Le.core.suppressOverwrites||Fn,Nc=rt.history.scrollRestoration||"auto",Ho=rt.pageYOffset||0,Le.core.globals("ScrollTrigger",i),gt){Jr=1,Rr=document.createElement("div"),Rr.style.height="100vh",Rr.style.position="absolute",Qd(),N0(),Pt.register(Le),i.isTouch=Pt.isTouch,mi=Pt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Bo=Pt.isTouch===1,Wt(rt,"wheel",tr),Lc=[rt,yt,yn,gt],Le.matchMedia?(i.matchMedia=function(h){var d=Le.matchMedia(),p;for(p in h)d.add(p,h[p]);return d},Le.addEventListener("matchMediaInit",function(){Zd(),Bc()}),Le.addEventListener("matchMediaRevert",function(){return $d()}),Le.addEventListener("matchMedia",function(){Bi(0,1),Yi("matchMedia")}),Le.matchMedia().add("(orientation: portrait)",function(){return Ja(),Ja})):console.warn("Requires GSAP 3.11.0 or later"),Ja(),Wt(yt,"scroll",tr);var n=gt.hasAttribute("style"),r=gt.style,s=r.borderTopStyle,a=Le.core.Animation.prototype,o,c;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",o=$n(gt),kt.m=Math.round(o.top+kt.sc())||0,on.m=Math.round(o.left+on.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(gt.setAttribute("style",""),gt.removeAttribute("style")),Ps=setInterval(wl,250),Le.delayedCall(.5,function(){return Ls=0}),Wt(yt,"touchcancel",Fn),Wt(gt,"touchstart",Fn),Is(Wt,yt,"pointerdown,touchstart,mousedown",xl),Is(Wt,yt,"pointerup,touchend,mouseup",yl),Oo=Le.utils.checkPrefix("transform"),ma.push(Oo),Mr=Jt(),Ta=Le.delayedCall(.2,Bi).pause(),Sr=[yt,"visibilitychange",function(){var h=rt.innerWidth,d=rt.innerHeight;yt.hidden?(ml=h,gl=d):(ml!==h||gl!==d)&&ts()},yt,"DOMContentLoaded",Bi,rt,"load",Bi,rt,"resize",ts],Ns(Wt),tt.forEach(function(h){return h.enable(0,1)}),c=0;c<st.length;c+=3)Ds(Gt,st[c],st[c+1]),Ds(Gt,st[c],st[c+2])}else if(yt){var l=function h(){i.enable(),yt.removeEventListener("DOMContentLoaded",h)};yt.addEventListener("DOMContentLoaded",l)}}},i.config=function(n){"limitCallbacks"in n&&($a=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(Ps)||(Ps=r)&&setInterval(wl,r),"ignoreMobileResize"in n&&(Bo=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Ns(Gt)||Ns(Wt,n.autoRefreshEvents||"none"),kd=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=ln(n),a=st.indexOf(s),o=Xi(s);~a&&st.splice(a,o?6:2),r&&(o?Gn.unshift(rt,r,gt,r,yn,r):Gn.unshift(s,r))},i.clearMatchMedia=function(n){tt.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var a=(xn(n)?ln(n):n).getBoundingClientRect(),o=a[s?Vi:Hi]*r||0;return s?a.right-o>0&&a.left+o<rt.innerWidth:a.bottom-o>0&&a.top+o<rt.innerHeight},i.positionInViewport=function(n,r,s){xn(n)&&(n=ln(n));var a=n.getBoundingClientRect(),o=a[s?Vi:Hi],c=r==null?o/2:r in Ca?Ca[r]*o:~r.indexOf("%")?parseFloat(r)*o/100:parseFloat(r)||0;return s?(a.left+c)/rt.innerWidth:(a.top+c)/rt.innerHeight},i.killAll=function(n){if(tt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=qi.killAll||[];qi={},r.forEach(function(s){return s()})}},i}();Je.version="3.15.0";Je.saveStyles=function(i){return i?gs(i).forEach(function(e){if(e&&e.style){var t=vn.indexOf(e);t>=0&&vn.splice(t,5),vn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Le.core.getCache(e),ko())}}):vn};Je.revert=function(i,e){return Bc(!i,e)};Je.create=function(i,e){return new Je(i,e)};Je.refresh=function(i){return i?ts(!0):(Mr||Je.register())&&Bi(!0)};Je.update=function(i){return++st.cache&&ni(i===!0?2:0)};Je.clearScrollMemory=Jd;Je.maxScroll=function(i,e){return Hn(i,e?on:kt)};Je.getScrollFunc=function(i,e){return Si(ln(i),e?on:kt)};Je.getById=function(i){return Vo[i]};Je.getAll=function(){return tt.filter(function(i){return i.vars.id!=="ScrollSmoother"})};Je.isScrolling=function(){return!!Cn};Je.snapDirectional=Oc;Je.addEventListener=function(i,e){var t=qi[i]||(qi[i]=[]);~t.indexOf(e)||t.push(e)};Je.removeEventListener=function(i,e){var t=qi[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Je.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,a=function(l,h){var d=[],p=[],f=Le.delayedCall(r,function(){h(d,p),d=[],p=[]}).pause();return function(_){d.length||f.restart(!0),d.push(_.trigger),p.push(_),s<=d.length&&f.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Qt(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Qt(s)&&(s=s(),Wt(Je,"refresh",function(){return s=e.batchMax()})),gs(i).forEach(function(c){var l={};for(o in n)l[o]=n[o];l.trigger=c,t.push(Je.create(l))}),t};var Rl=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},eo=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Pt.isTouch?" pinch-zoom":""):"none",e===yn&&i(gt,t)},ks={auto:1,scroll:1},W0=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Le.core.getCache(s),o=Jt(),c;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==gt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(ks[(c=bn(s)).overflowY]||ks[c.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!Xi(s)&&(ks[(c=bn(s)).overflowY]||ks[c.overflowX]),a._isScrollT=o}(a._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},th=function(e,t,n,r){return Pt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&W0,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&Wt(yt,Pt.eventTypes[0],Ll,!1,!0)},onDisable:function(){return Gt(yt,Pt.eventTypes[0],Ll,!0)}})},j0=/(input|label|select|textarea)/i,Pl,Ll=function(e){var t=j0.test(e.target.tagName);(t||Pl)&&(e._gsapAllow=!0,Pl=t)},X0=function(e){Ii(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,c,l=ln(e.target)||yn,h=Le.core.globals().ScrollSmoother,d=h&&h.get(),p=mi&&(e.content&&ln(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),f=Si(l,kt),_=Si(l,on),v=1,g=(Pt.isTouch&&rt.visualViewport?rt.visualViewport.scale*rt.visualViewport.width:rt.outerWidth)/rt.innerWidth,m=0,A=Qt(r)?function(){return r(o)}:function(){return r||2.8},w,b,k=th(l,e.type,!0,s),C=function(){return b=!1},E=Fn,I=Fn,S=function(){c=Hn(l,kt),I=ss(mi?1:0,c),n&&(E=ss(0,Hn(l,on))),w=Gi},x=function(){p._gsap.y=Qr(parseFloat(p._gsap.y)+f.offset)+"px",p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(p._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},P=function(){if(b){requestAnimationFrame(C);var G=Qr(o.deltaY/2),ue=I(f.v-G);if(p&&ue!==f.v+f.offset){f.offset=ue-f.v;var R=Qr((parseFloat(p&&p._gsap.y)||0)-f.offset);p.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",p._gsap.y=R+"px",f.cacheID=st.cache,ni()}return!0}f.offset&&x(),b=!0},O,V,W,Q,X=function(){S(),O.isActive()&&O.vars.scrollY>c&&(f()>c?O.progress(1)&&f(c):O.resetTo("scrollY",c))};return p&&Le.set(p,{y:"+=0"}),e.ignoreCheck=function(q){return mi&&q.type==="touchmove"&&P()||v>1.05&&q.type!=="touchstart"||o.isGesturing||q.touches&&q.touches.length>1},e.onPress=function(){b=!1;var q=v;v=Qr((rt.visualViewport&&rt.visualViewport.scale||1)/g),O.pause(),q!==v&&eo(l,v>1.01?!0:n?!1:"x"),V=_(),W=f(),S(),w=Gi},e.onRelease=e.onGestureStart=function(q,G){if(f.offset&&x(),!G)Q.restart(!0);else{st.cache++;var ue=A(),R,_e;n&&(R=_(),_e=R+ue*.05*-q.velocityX/.227,ue*=Rl(_,R,_e,Hn(l,on)),O.vars.scrollX=E(_e)),R=f(),_e=R+ue*.05*-q.velocityY/.227,ue*=Rl(f,R,_e,Hn(l,kt)),O.vars.scrollY=I(_e),O.invalidate().duration(ue).play(.01),(mi&&O.vars.scrollY>=c||R>=c-1)&&Le.to({},{onUpdate:X,duration:ue})}a&&a(q)},e.onWheel=function(){O._ts&&O.pause(),Jt()-m>1e3&&(w=0,m=Jt())},e.onChange=function(q,G,ue,R,_e){if(Gi!==w&&S(),G&&n&&_(E(R[2]===G?V+(q.startX-q.x):_()+G-R[1])),ue){f.offset&&x();var Ge=_e[2]===ue,Ye=Ge?W+q.startY-q.y:f()+ue-_e[1],K=I(Ye);Ge&&Ye!==K&&(W+=K-Ye),f(K)}(ue||G)&&ni()},e.onEnable=function(){eo(l,n?!1:"x"),Je.addEventListener("refresh",X),Wt(rt,"resize",X),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=_.smooth=!1),k.enable()},e.onDisable=function(){eo(l,!0),Gt(rt,"resize",X),Je.removeEventListener("refresh",X),k.kill()},e.lockAxis=e.lockAxis!==!1,o=new Pt(e),o.iOS=mi,mi&&!f()&&f(1),mi&&Le.ticker.add(Fn),Q=o._dc,O=Le.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:eh(f,f(),function(){return O.pause()})},onUpdate:ni,onComplete:Q.vars.onComplete}),o};Je.sort=function(i){if(Qt(i))return tt.sort(i);var e=rt.pageYOffset||0;return Je.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+rt.innerHeight}),tt.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Je.observe=function(i){return new Pt(i)};Je.normalizeScroll=function(i){if(typeof i>"u")return rn;if(i===!0&&rn)return rn.enable();if(i===!1){rn&&rn.kill(),rn=i;return}var e=i instanceof Pt?i:X0(i);return rn&&rn.target===e.target&&rn.kill(),Xi(e.target)&&(rn=e),e};Je.core={_getVelocityProp:Fo,_inputObserver:th,_scrollers:st,_proxies:Gn,bridge:{ss:function(){Cn||Yi("scrollStart"),Cn=Jt()},ref:function(){return Zt}}};Gd()&&Le.registerPlugin(Je);Vn.registerPlugin(Je);const Nl=[{text:"An"},{text:"AI/ML"},{text:"and"},{text:"full-stack"},{text:"engineer"},{text:"with"},{text:"2+"},{text:"years"},{text:"turning"},{text:"applied"},{text:"research"},{text:"into"},{text:"live"},{text:"products."},{text:"Blending"},{text:"agentic"},{text:"intelligence,"},{text:"clean"},{text:"APIs,"},{text:"and"},{text:"modern"},{text:"interfaces,"},{text:"committed",accent:!0},{text:"to"},{text:"building"},{text:"software"},{text:"for"},{text:"real"},{text:"impact."}],q0=()=>{const i=ge.useRef(null),e=ge.useRef(null),{isLoading:t}=vd();return ge.useEffect(()=>{if(t)return;const n=i.current,r=e.current;if(!n||!r)return;const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=Array.from(r.querySelectorAll(".about-word"));if(!a.length)return;if(s){a.forEach(l=>{l.style.opacity="1"});return}const o=Vn.context(()=>{Vn.fromTo(a,{opacity:(l,h)=>h.dataset.accent==="true"?.58:.3},{opacity:1,ease:"none",stagger:.08,scrollTrigger:{trigger:r,start:"top 86%",end:"bottom 54%",scrub:.35,invalidateOnRefresh:!0}})},n),c=window.requestAnimationFrame(()=>{Je.refresh()});return()=>{window.cancelAnimationFrame(c),o.revert()}},[t]),u.jsx("section",{ref:i,className:"about-section",id:"about","aria-label":"About me",children:u.jsxs("div",{className:"about-inner",children:[u.jsxs("div",{className:"about-eyebrow",children:[u.jsx("span",{className:"about-eyebrow-index",children:"(01)"}),u.jsx("span",{className:"about-eyebrow-line","aria-hidden":"true"}),u.jsx("span",{className:"about-eyebrow-label",children:"GET TO KNOW ME"})]}),u.jsx("p",{ref:e,className:"about-statement",children:Nl.map((n,r)=>u.jsxs("span",{children:[n.accent?u.jsx("em",{className:"about-word about-word--accent","data-accent":"true",children:n.text}):u.jsx("span",{className:"about-word",children:n.text}),r<Nl.length-1?" ":""]},`${n.text}-${r}`))})]})})},Il=()=>u.jsx("span",{className:"career-lordicon-wrap","aria-hidden":"true",children:u.jsxs("svg",{className:"career-lordicon-svg",viewBox:"-44 -44 88 102",fill:"none",children:[u.jsxs("g",{className:"career-lordicon-ground",children:[u.jsx("line",{x1:"0",y1:"50.2",x2:"-38",y2:"50.2",stroke:"currentColor",strokeWidth:"4.5",strokeLinecap:"round"}),u.jsx("line",{x1:"0",y1:"50.2",x2:"38",y2:"50.2",stroke:"currentColor",strokeWidth:"4.5",strokeLinecap:"round"})]}),u.jsxs("g",{className:"career-lordicon-pin",children:[u.jsx("path",{className:"career-lordicon-body",d:"M-31.669,6.468 C-32.746,3.135 -33.377,-0.409 -33.377,-4.105 C-33.377,-23.266 -17.227,-38.656 2.215,-37.404 C18.698,-36.343 32.098,-23.040 33.285,-6.566 C33.595,-2.266 33.050,1.865 31.902,5.720 C26.544,23.707 0.003,50.200 0.003,50.200 C0.003,50.200 -24.979,27.166 -31.669,6.468 Z",stroke:"currentColor",strokeWidth:"5.8",strokeLinecap:"round",strokeLinejoin:"round"}),u.jsx("circle",{className:"career-lordicon-core",cx:"0",cy:"-4.103",r:"15.704",stroke:"currentColor",strokeWidth:"5.8"})]})]})}),Y0=()=>{const i=ge.useRef(null);return Fa(i),u.jsx("section",{id:"career",className:"career-section",children:u.jsxs("div",{className:"career-container",children:[u.jsxs("div",{className:"career-header",ref:i,children:[u.jsx("div",{className:"career-tag-mask",children:u.jsxs("div",{className:"title-reveal-line career-tag",children:[u.jsx("span",{className:"career-tag-num",children:"(03)"}),u.jsx("span",{className:"career-tag-line","aria-hidden":"true"}),u.jsx("span",{className:"career-tag-label",children:"PROFESSIONAL JOURNEY"})]})}),u.jsxs("h2",{className:"career-title",children:[u.jsx("span",{className:"career-reveal-mask",children:u.jsx("span",{className:"title-reveal-line",children:"From Code to"})}),u.jsx("span",{className:"career-reveal-mask",children:u.jsxs("span",{className:"title-reveal-line",children:[u.jsx("span",{className:"career-title-accent",children:"Intelligence"}),u.jsx("span",{className:"career-title-dot",children:"."})]})})]}),u.jsx("div",{className:"career-desc-mask",children:u.jsx(Ee.p,{className:"career-intro-desc",initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.65,delay:.12,ease:pt},children:"An overview of my professional journey, from software development to engineering intelligent AI systems, autonomous agents, and scalable solutions."})})]}),u.jsxs("div",{className:"career-info",children:[u.jsx("div",{className:"career-timeline",children:u.jsx("div",{className:"career-dot","aria-hidden":"true"})}),u.jsxs("div",{className:"career-info-box",children:[u.jsxs(Ee.div,{className:"career-info-in",initial:{y:20},whileInView:{y:0},viewport:Rt,transition:{duration:.6,ease:pt},children:[u.jsxs("div",{className:"career-role",children:[u.jsx("h4",{className:"career-role-title",children:"AI Engineer"}),u.jsxs("div",{className:"career-company-badge",children:[u.jsx("span",{className:"career-company",children:"Drytis.ai"}),u.jsxs("span",{className:"career-location",children:[u.jsx(Il,{}),u.jsx("span",{className:"career-location-text",children:"Remote"})]})]})]}),u.jsx("h3",{className:"career-year",children:"2026"})]}),u.jsx(Ee.p,{className:"career-desc",initial:{y:20},whileInView:{y:0},viewport:Rt,transition:{duration:.65,delay:.08,ease:pt},children:"Working as an AI Engineer designing, building, and optimizing production-grade AI/ML pipelines and model integrations. Developing voice-based AI chatbots, conversational agents, and intelligent automation workflows to streamline business processes. Collaborating with cross-functional teams utilizing LLMs, RAG pipelines, and modern AI/ML frameworks to deliver scalable, high-performance solutions."})]}),u.jsxs("div",{className:"career-info-box",children:[u.jsxs(Ee.div,{className:"career-info-in",initial:{y:20},whileInView:{y:0},viewport:Rt,transition:{duration:.6,ease:pt},children:[u.jsxs("div",{className:"career-role",children:[u.jsx("h4",{className:"career-role-title",children:"Software Developer – Python & AI/ML"}),u.jsxs("div",{className:"career-company-badge",children:[u.jsx("span",{className:"career-company",children:"Stackyzer Technologies"}),u.jsxs("span",{className:"career-location",children:[u.jsx(Il,{}),u.jsx("span",{className:"career-location-text",children:"Ahmedabad"})]})]})]}),u.jsx("h3",{className:"career-year",children:"2024"})]}),u.jsx(Ee.p,{className:"career-desc",initial:{y:20},whileInView:{y:0},viewport:Rt,transition:{duration:.65,delay:.08,ease:pt},children:"Gained 1+ year of hands-on experience in Python & AI/ML product development. Built Lumina — an AI-powered RAG conversational assistant, the FirststepAI Crate Tracker (full-stack, real-time), and Testio — an AI exam & interview test platform with PDF/prompt paper generation. Deployed ML models on NVIDIA Jetson edge hardware for real-time inference. Participated in agile sprints delivering scalable AI/ML solutions."})]})]})]})})},K0=[{label:"Engineering",variant:"outline"},{label:"AI",variant:"solid"},{label:"Design",variant:"accent"},{label:"Automation",variant:"outline"},{label:"RAG",variant:"solid"},{label:"Full-Stack",variant:"accent"},{label:"Agents",variant:"outline"},{label:"Edge AI",variant:"solid"},{label:"Vision",variant:"accent"}],$0=[{label:"Design",variant:"solid"},{label:"Automation",variant:"accent"},{label:"AI",variant:"outline"},{label:"Vision",variant:"solid"},{label:"Engineering",variant:"accent"},{label:"Agents",variant:"outline"},{label:"Full-Stack",variant:"solid"},{label:"RAG",variant:"accent"},{label:"Edge AI",variant:"outline"}],Z0=()=>u.jsx("svg",{className:"dm-sparkle",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:u.jsx("path",{d:"M12 0.5Q13.5 10.5 23.5 12Q13.5 13.5 12 23.5Q10.5 13.5 0.5 12Q10.5 10.5 12 0.5Z"})});function J0(i,e){let t=i%e;return t>0&&(t-=e),t<=-e&&(t+=e),t}const Dl=({items:i,direction:e,baseSpeed:t=52,isSectionInView:n,prefersReducedMotion:r,smoothVelocity:s})=>{const a=ge.useRef(null),o=ge.useRef(null),c=ge.useRef(0),l=ge.useRef(0),h=ge.useRef(typeof window<"u"?window.innerWidth:1024),d=ge.useRef(0),p=[...i,...i];ge.useEffect(()=>{const _=o.current;if(!_)return;const v=()=>{h.current=window.innerWidth;const m=_.getBoundingClientRect().width;m>0&&(c.current=m,l.current===0&&e===1&&(l.current=-m*.5))};v(),document.fonts&&document.fonts.ready.then(v);const g=new ResizeObserver(v);return g.observe(_),window.addEventListener("resize",v,{passive:!0}),()=>{g.disconnect(),window.removeEventListener("resize",v)}},[e]),s0((_,v)=>{var I;const g=a.current,m=c.current;if(!g||m<=0||!n||r)return;const A=Math.min(v,48)/1e3,w=Math.abs(((I=window.__lenisInstance)==null?void 0:I.velocity)??0)*58,b=Math.max(Math.abs(s.get()),w),k=h.current<=767;let C=t,E;if(k){C=t*.45;const S=Math.min(2.8,b/320),x=S>d.current?10:4.5;d.current+=(S-d.current)*Math.min(1,A*x),E=1+d.current}else d.current=0,E=1+Math.min(10,b/120);l.current=J0(l.current+e*C*E*A,m),g.style.transform=`translate3d(${l.current.toFixed(2)}px, 0, 0)`});const f=_=>u.jsx("div",{ref:_?void 0:o,className:"dm-marquee-set","aria-hidden":_,children:p.map((v,g)=>u.jsxs("span",{className:"dm-marquee-token",children:[u.jsx("span",{className:`dm-word dm-word--${v.variant}`,children:v.label}),u.jsx(Z0,{})]},`${v.label}-${g}`))});return u.jsx("div",{className:"dm-marquee-viewport","aria-hidden":"true",children:u.jsxs("div",{ref:a,className:"dm-marquee-track",children:[f(!1),f(!0)]})})},Q0=()=>{const i=ge.useRef(null),[e,t]=ge.useState(!0),[n,r]=ge.useState(!1),{scrollY:s}=Td(),a=a0(s),o=Cd(a,{damping:40,stiffness:300,mass:.4});ge.useEffect(()=>{const l=window.matchMedia("(prefers-reduced-motion: reduce)");r(l.matches);const h=d=>r(d.matches);return l.addEventListener("change",h),()=>l.removeEventListener("change",h)},[]),ge.useEffect(()=>{const l=i.current;if(!l)return;const h=new IntersectionObserver(([d])=>t(d.isIntersecting),{threshold:0,rootMargin:"120px 0px"});return h.observe(l),()=>h.disconnect()},[]);const c=()=>{const l=window.__lenisInstance,h=document.getElementById("whatido");if(l&&h){l.scrollTo(h,{offset:0,immediate:!1});return}h==null||h.scrollIntoView({behavior:"smooth",block:"start"})};return u.jsxs("section",{ref:i,className:"dm-section","aria-label":"Core engineering disciplines",children:[u.jsx("div",{className:"dm-header-bar",children:u.jsxs("div",{className:"dm-header-inner",children:[u.jsxs("div",{className:"dm-header-copy",children:[u.jsx("h3",{className:"dm-header-title",children:"Bring the part of your product you want to build smarter."}),u.jsx("p",{className:"dm-header-sub",children:"Explore core capabilities across AI agents, RAG systems, edge vision, and full-stack software."})]}),u.jsx("button",{type:"button",className:"dm-header-btn",onClick:c,"data-cursor":"disable",children:u.jsx("span",{className:"dm-header-btn__text",children:"Why work with me?"})})]})}),u.jsxs("div",{className:"dm-stage",children:[u.jsx(Dl,{items:K0,direction:-1,baseSpeed:185,isSectionInView:e,prefersReducedMotion:n,smoothVelocity:o}),u.jsx(Dl,{items:$0,direction:1,baseSpeed:185,isSectionInView:e,prefersReducedMotion:n,smoothVelocity:o})]})]})};class xs{constructor(e=0,t="Network Error"){this.status=e,this.text=t}}const ep=()=>{if(!(typeof localStorage>"u"))return{get:i=>Promise.resolve(localStorage.getItem(i)),set:(i,e)=>Promise.resolve(localStorage.setItem(i,e)),remove:i=>Promise.resolve(localStorage.removeItem(i))}},qt={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:ep()},kc=i=>i?typeof i=="string"?{publicKey:i}:i.toString()==="[object Object]"?i:{}:{},tp=(i,e="https://api.emailjs.com")=>{if(!i)return;const t=kc(i);qt.publicKey=t.publicKey,qt.blockHeadless=t.blockHeadless,qt.storageProvider=t.storageProvider,qt.blockList=t.blockList,qt.limitRate=t.limitRate,qt.origin=t.origin||e},nh=async(i,e,t={})=>{const n=await fetch(qt.origin+i,{method:"POST",headers:t,body:e}),r=await n.text(),s=new xs(n.status,r);if(n.ok)return s;throw s},ih=(i,e,t)=>{if(!i||typeof i!="string")throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!e||typeof e!="string")throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!t||typeof t!="string")throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"},np=i=>{if(i&&i.toString()!=="[object Object]")throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"},rh=i=>i.webdriver||!i.languages||i.languages.length===0,sh=()=>new xs(451,"Unavailable For Headless Browser"),ip=(i,e)=>{if(!Array.isArray(i))throw"The BlockList list has to be an array";if(typeof e!="string")throw"The BlockList watchVariable has to be a string"},rp=i=>{var e;return!((e=i.list)!=null&&e.length)||!i.watchVariable},sp=(i,e)=>i instanceof FormData?i.get(e):i[e],ah=(i,e)=>{if(rp(i))return!1;ip(i.list,i.watchVariable);const t=sp(e,i.watchVariable);return typeof t!="string"?!1:i.list.includes(t)},oh=()=>new xs(403,"Forbidden"),ap=(i,e)=>{if(typeof i!="number"||i<0)throw"The LimitRate throttle has to be a positive number";if(e&&typeof e!="string")throw"The LimitRate ID has to be a non-empty string"},op=async(i,e,t)=>{const n=Number(await t.get(i)||0);return e-Date.now()+n},ch=async(i,e,t)=>{if(!e.throttle||!t)return!1;ap(e.throttle,e.id);const n=e.id||i;return await op(n,e.throttle,t)>0?!0:(await t.set(n,Date.now().toString()),!1)},lh=()=>new xs(429,"Too Many Requests"),cp=async(i,e,t,n)=>{const r=kc(n),s=r.publicKey||qt.publicKey,a=r.blockHeadless||qt.blockHeadless,o=r.storageProvider||qt.storageProvider,c={...qt.blockList,...r.blockList},l={...qt.limitRate,...r.limitRate};return a&&rh(navigator)?Promise.reject(sh()):(ih(s,i,e),np(t),t&&ah(c,t)?Promise.reject(oh()):await ch(location.pathname,l,o)?Promise.reject(lh()):nh("/api/v1.0/email/send",JSON.stringify({lib_version:"4.4.1",user_id:s,service_id:i,template_id:e,template_params:t}),{"Content-type":"application/json"}))},lp=i=>{if(!i||i.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"},up=i=>typeof i=="string"?document.querySelector(i):i,dp=async(i,e,t,n)=>{const r=kc(n),s=r.publicKey||qt.publicKey,a=r.blockHeadless||qt.blockHeadless,o=qt.storageProvider||r.storageProvider,c={...qt.blockList,...r.blockList},l={...qt.limitRate,...r.limitRate};if(a&&rh(navigator))return Promise.reject(sh());const h=up(t);ih(s,i,e),lp(h);const d=new FormData(h);return ah(c,d)?Promise.reject(oh()):await ch(location.pathname,l,o)?Promise.reject(lh()):(d.append("lib_version","4.4.1"),d.append("service_id",i),d.append("template_id",e),d.append("user_id",s),nh("/api/v1.0/email/send-form",d))},Ul={init:tp,send:cp,sendForm:dp,EmailJSResponseStatus:xs},hp=[{code:"+91",country:"IN",name:"India"},{code:"+1",country:"US",name:"USA"},{code:"+44",country:"GB",name:"UK"},{code:"+61",country:"AU",name:"Australia"},{code:"+1",country:"CA",name:"Canada"},{code:"+971",country:"AE",name:"UAE"},{code:"+49",country:"DE",name:"Germany"},{code:"+33",country:"FR",name:"France"},{code:"+81",country:"JP",name:"Japan"},{code:"+65",country:"SG",name:"Singapore"},{code:"+82",country:"KR",name:"South Korea"},{code:"+7",country:"RU",name:"Russia"},{code:"+86",country:"CN",name:"China"},{code:"+55",country:"BR",name:"Brazil"},{code:"+52",country:"MX",name:"Mexico"},{code:"+39",country:"IT",name:"Italy"},{code:"+34",country:"ES",name:"Spain"},{code:"+31",country:"NL",name:"Netherlands"},{code:"+41",country:"CH",name:"Switzerland"},{code:"+46",country:"SE",name:"Sweden"},{code:"+47",country:"NO",name:"Norway"},{code:"+45",country:"DK",name:"Denmark"},{code:"+353",country:"IE",name:"Ireland"},{code:"+64",country:"NZ",name:"New Zealand"},{code:"+27",country:"ZA",name:"South Africa"},{code:"+20",country:"EG",name:"Egypt"},{code:"+234",country:"NG",name:"Nigeria"},{code:"+254",country:"KE",name:"Kenya"},{code:"+212",country:"MA",name:"Morocco"},{code:"+966",country:"SA",name:"Saudi Arabia"},{code:"+974",country:"QA",name:"Qatar"},{code:"+965",country:"KW",name:"Kuwait"},{code:"+968",country:"OM",name:"Oman"},{code:"+973",country:"BH",name:"Bahrain"},{code:"+90",country:"TR",name:"Turkey"},{code:"+972",country:"IL",name:"Israel"},{code:"+60",country:"MY",name:"Malaysia"},{code:"+66",country:"TH",name:"Thailand"},{code:"+62",country:"ID",name:"Indonesia"},{code:"+84",country:"VN",name:"Vietnam"},{code:"+63",country:"PH",name:"Philippines"},{code:"+92",country:"PK",name:"Pakistan"},{code:"+880",country:"BD",name:"Bangladesh"},{code:"+94",country:"LK",name:"Sri Lanka"},{code:"+977",country:"NP",name:"Nepal"},{code:"+54",country:"AR",name:"Argentina"},{code:"+56",country:"CL",name:"Chile"},{code:"+57",country:"CO",name:"Colombia"},{code:"+51",country:"PE",name:"Peru"},{code:"+48",country:"PL",name:"Poland"},{code:"+36",country:"HU",name:"Hungary"},{code:"+420",country:"CZ",name:"Czech Republic"},{code:"+43",country:"AT",name:"Austria"},{code:"+32",country:"BE",name:"Belgium"},{code:"+351",country:"PT",name:"Portugal"},{code:"+30",country:"GR",name:"Greece"},{code:"+358",country:"FI",name:"Finland"},{code:"+376",country:"AD",name:"Andorra"},{code:"+244",country:"AO",name:"Angola"},{code:"+374",country:"AM",name:"Armenia"},{code:"+994",country:"AZ",name:"Azerbaijan"},{code:"+357",country:"CY",name:"Cyprus"},{code:"+372",country:"EE",name:"Estonia"},{code:"+350",country:"GI",name:"Gibraltar"},{code:"+354",country:"IS",name:"Iceland"},{code:"+962",country:"JO",name:"Jordan"},{code:"+996",country:"KG",name:"Kyrgyzstan"},{code:"+371",country:"LV",name:"Latvia"},{code:"+352",country:"LU",name:"Luxembourg"},{code:"+356",country:"MT",name:"Malta"},{code:"+377",country:"MC",name:"Monaco"},{code:"+40",country:"RO",name:"Romania"},{code:"+381",country:"RS",name:"Serbia"},{code:"+421",country:"SK",name:"Slovakia"},{code:"+386",country:"SI",name:"Slovenia"},{code:"+380",country:"UA",name:"Ukraine"},{code:"+598",country:"UY",name:"Uruguay"},{code:"+998",country:"UZ",name:"Uzbekistan"},{code:"+852",country:"HK",name:"Hong Kong"},{code:"+886",country:"TW",name:"Taiwan"},{code:"+853",country:"MO",name:"Macau"},{code:"+93",country:"AF",name:"Afghanistan"},{code:"+355",country:"AL",name:"Albania"},{code:"+213",country:"DZ",name:"Algeria"},{code:"+1684",country:"AS",name:"American Samoa"},{code:"+1264",country:"AI",name:"Anguilla"},{code:"+1268",country:"AG",name:"Antigua and Barbuda"},{code:"+297",country:"AW",name:"Aruba"},{code:"+1242",country:"BS",name:"Bahamas"},{code:"+1246",country:"BB",name:"Barbados"},{code:"+375",country:"BY",name:"Belarus"},{code:"+501",country:"BZ",name:"Belize"},{code:"+229",country:"BJ",name:"Benin"},{code:"+1441",country:"BM",name:"Bermuda"},{code:"+975",country:"BT",name:"Bhutan"},{code:"+591",country:"BO",name:"Bolivia"},{code:"+387",country:"BA",name:"Bosnia and Herzegovina"},{code:"+267",country:"BW",name:"Botswana"},{code:"+673",country:"BN",name:"Brunei"},{code:"+359",country:"BG",name:"Bulgaria"},{code:"+226",country:"BF",name:"Burkina Faso"},{code:"+257",country:"BI",name:"Burundi"},{code:"+238",country:"CV",name:"Cabo Verde"},{code:"+855",country:"KH",name:"Cambodia"},{code:"+237",country:"CM",name:"Cameroon"},{code:"+236",country:"CF",name:"Central African Republic"},{code:"+235",country:"TD",name:"Chad"},{code:"+269",country:"KM",name:"Comoros"},{code:"+242",country:"CG",name:"Congo"},{code:"+243",country:"CD",name:"Congo (DRC)"},{code:"+682",country:"CK",name:"Cook Islands"},{code:"+506",country:"CR",name:"Costa Rica"},{code:"+225",country:"CI",name:"Côte d’Ivoire"},{code:"+385",country:"HR",name:"Croatia"},{code:"+53",country:"CU",name:"Cuba"},{code:"+253",country:"DJ",name:"Djibouti"},{code:"+1767",country:"DM",name:"Dominica"},{code:"+1809",country:"DO",name:"Dominican Republic"},{code:"+593",country:"EC",name:"Ecuador"},{code:"+503",country:"SV",name:"El Salvador"},{code:"+240",country:"GQ",name:"Equatorial Guinea"},{code:"+291",country:"ER",name:"Eritrea"},{code:"+251",country:"ET",name:"Ethiopia"},{code:"+679",country:"FJ",name:"Fiji"},{code:"+241",country:"GA",name:"Gabon"},{code:"+220",country:"GM",name:"Gambia"},{code:"+995",country:"GE",name:"Georgia"},{code:"+233",country:"GH",name:"Ghana"},{code:"+299",country:"GL",name:"Greenland"},{code:"+1473",country:"GD",name:"Grenada"},{code:"+1671",country:"GU",name:"Guam"},{code:"+502",country:"GT",name:"Guatemala"},{code:"+224",country:"GN",name:"Guinea"},{code:"+245",country:"GW",name:"Guinea-Bissau"},{code:"+592",country:"GY",name:"Guyana"},{code:"+509",country:"HT",name:"Haiti"},{code:"+504",country:"HN",name:"Honduras"},{code:"+964",country:"IQ",name:"Iraq"},{code:"+1876",country:"JM",name:"Jamaica"},{code:"+7",country:"KZ",name:"Kazakhstan"},{code:"+686",country:"KI",name:"Kiribati"},{code:"+850",country:"KP",name:"North Korea"},{code:"+961",country:"LB",name:"Lebanon"},{code:"+266",country:"LS",name:"Lesotho"},{code:"+231",country:"LR",name:"Liberia"},{code:"+218",country:"LY",name:"Libya"},{code:"+370",country:"LT",name:"Lithuania"},{code:"+261",country:"MG",name:"Madagascar"},{code:"+265",country:"MW",name:"Malawi"},{code:"+960",country:"MV",name:"Maldives"},{code:"+223",country:"ML",name:"Mali"},{code:"+692",country:"MH",name:"Marshall Islands"},{code:"+222",country:"MR",name:"Mauritania"},{code:"+230",country:"MU",name:"Mauritius"},{code:"+691",country:"FM",name:"Micronesia"},{code:"+373",country:"MD",name:"Moldova"},{code:"+976",country:"MN",name:"Mongolia"},{code:"+382",country:"ME",name:"Montenegro"},{code:"+1664",country:"MS",name:"Montserrat"},{code:"+258",country:"MZ",name:"Mozambique"},{code:"+95",country:"MM",name:"Myanmar"},{code:"+264",country:"NA",name:"Namibia"},{code:"+674",country:"NR",name:"Nauru"},{code:"+505",country:"NI",name:"Nicaragua"},{code:"+227",country:"NE",name:"Niger"},{code:"+683",country:"NU",name:"Niue"},{code:"+389",country:"MK",name:"North Macedonia"},{code:"+1670",country:"MP",name:"Northern Mariana Islands"},{code:"+680",country:"PW",name:"Palau"},{code:"+970",country:"PS",name:"Palestine"},{code:"+507",country:"PA",name:"Panama"},{code:"+675",country:"PG",name:"Papua New Guinea"},{code:"+595",country:"PY",name:"Paraguay"},{code:"+1787",country:"PR",name:"Puerto Rico"},{code:"+250",country:"RW",name:"Rwanda"},{code:"+1869",country:"KN",name:"Saint Kitts and Nevis"},{code:"+1758",country:"LC",name:"Saint Lucia"},{code:"+1784",country:"VC",name:"Saint Vincent and the Grenadines"},{code:"+685",country:"WS",name:"Samoa"},{code:"+378",country:"SM",name:"San Marino"},{code:"+239",country:"ST",name:"São Tomé and Príncipe"},{code:"+221",country:"SN",name:"Senegal"},{code:"+248",country:"SC",name:"Seychelles"},{code:"+232",country:"SL",name:"Sierra Leone"},{code:"+677",country:"SB",name:"Solomon Islands"},{code:"+252",country:"SO",name:"Somalia"},{code:"+211",country:"SS",name:"South Sudan"},{code:"+249",country:"SD",name:"Sudan"},{code:"+597",country:"SR",name:"Suriname"},{code:"+268",country:"SZ",name:"Eswatini"},{code:"+963",country:"SY",name:"Syria"},{code:"+992",country:"TJ",name:"Tajikistan"},{code:"+255",country:"TZ",name:"Tanzania"},{code:"+670",country:"TL",name:"Timor-Leste"},{code:"+228",country:"TG",name:"Togo"},{code:"+690",country:"TK",name:"Tokelau"},{code:"+676",country:"TO",name:"Tonga"},{code:"+1868",country:"TT",name:"Trinidad and Tobago"},{code:"+216",country:"TN",name:"Tunisia"},{code:"+993",country:"TM",name:"Turkmenistan"},{code:"+1649",country:"TC",name:"Turks and Caicos Islands"},{code:"+688",country:"TV",name:"Tuvalu"},{code:"+256",country:"UG",name:"Uganda"},{code:"+678",country:"VU",name:"Vanuatu"},{code:"+379",country:"VA",name:"Vatican City"},{code:"+58",country:"VE",name:"Venezuela"},{code:"+1284",country:"VG",name:"British Virgin Islands"},{code:"+1340",country:"VI",name:"U.S. Virgin Islands"},{code:"+681",country:"WF",name:"Wallis and Futuna"},{code:"+967",country:"YE",name:"Yemen"},{code:"+260",country:"ZM",name:"Zambia"},{code:"+263",country:"ZW",name:"Zimbabwe"}],Fl="service_7r8sogn",fp="template_crlpuuq",to="template_p6o34fj",Ol="SCJ1HUNy62TP_tBBi",pp=()=>{const i=ge.useRef(null),e=ge.useRef(null),t=ge.useRef(null),[n,r]=ge.useState({type:"idle"}),[s,a]=ge.useState(!1),[o,c]=ge.useState(null),[l,h]=ge.useState(""),[d,p]=ge.useState({from_name:"",from_email:"",mobile:"",message:""});Fa(t),ge.useEffect(()=>{const m=A=>{e.current&&!e.current.contains(A.target)&&a(!1)};return document.addEventListener("mousedown",m),()=>document.removeEventListener("mousedown",m)},[]);const f=m=>{const{name:A,value:w}=m.target;p(b=>({...b,[A]:w}))},_=async m=>{if(m.preventDefault(),!(!d.from_name||!d.from_email)){r({type:"loading"});try{await Ul.sendForm(Fl,fp,i.current,Ol),to&&!to.includes("YOUR_")&&await Ul.sendForm(Fl,to,i.current,Ol).catch(()=>{}),r({type:"success"}),p({from_name:"",from_email:"",mobile:"",message:""})}catch(A){console.error("EmailJS Error:",A),r({type:"error",message:(A==null?void 0:A.text)||"Unable to send your message. Please check your internet connection and try again."})}}},v=()=>{r({type:"idle"})},g=hp.filter(m=>m.name.toLowerCase().includes(l.toLowerCase())||m.code.includes(l)||m.country.toLowerCase().includes(l.toLowerCase()));return u.jsxs("section",{className:"nf-book-section",id:"contact-form",children:[u.jsx("div",{className:"nf-book-top-border","aria-hidden":"true"}),u.jsx("div",{className:"nf-book-container",children:u.jsxs("div",{className:"nf-book-grid",children:[u.jsxs("div",{className:"nf-book-left",ref:t,children:[u.jsx("div",{className:"nf-book-tag-mask",children:u.jsxs("div",{className:"title-reveal-line nf-book-tag",children:[u.jsx("span",{className:"nf-book-tag-num",children:"(07)"}),u.jsx("span",{className:"nf-book-tag-line","aria-hidden":"true"}),u.jsx("span",{className:"nf-book-tag-label",children:"BOOK AN APPOINTMENT"})]})}),u.jsxs("h2",{className:"nf-book-title",children:[u.jsx("span",{className:"title-reveal-mask",children:u.jsx("span",{className:"title-reveal-line",children:"Tell us what"})}),u.jsx("span",{className:"title-reveal-mask",children:u.jsxs("span",{className:"title-reveal-line",children:["you're ",u.jsx("em",{className:"nf-title-serif",children:"building"}),u.jsx("span",{className:"nf-title-dot",children:"."})]})})]}),u.jsx(Ee.p,{className:"nf-book-subtitle",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.6,delay:.14,ease:pt},children:"Share a few details about your idea and I will get back to you soon."})]}),u.jsx("div",{className:"nf-book-right",children:u.jsx(ms,{mode:"wait",initial:!1,children:n.type==="success"?u.jsxs(Ee.div,{className:"nf-state-screen nf-state-screen--success",initial:{opacity:0,y:18,scale:.98},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:-12,scale:.98},transition:{duration:.42,ease:pt},children:[u.jsx(Ee.div,{className:"nf-state-badge",initial:{scale:.6,opacity:0},animate:{scale:1,opacity:1},transition:{...Zc,delay:.08},children:u.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"#ffffff",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:u.jsx("polyline",{points:"20 6 9 17 4 12"})})}),u.jsx("h3",{className:"nf-state-title",children:"Message sent!"}),u.jsx("p",{className:"nf-state-desc",children:"Thank you for reaching out. I have received your message and will get back to you soon."}),u.jsx("button",{type:"button",className:"nf-state-action",onClick:v,"data-cursor":"disable",children:"SEND ANOTHER MESSAGE"})]},"success"):n.type==="error"?u.jsxs(Ee.div,{className:"nf-state-screen nf-state-screen--error",initial:{opacity:0,y:18,scale:.98},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:-12,scale:.98},transition:{duration:.42,ease:pt},children:[u.jsx(Ee.div,{className:"nf-state-badge",initial:{scale:.6,opacity:0},animate:{scale:1,opacity:1},transition:{...Zc,delay:.08},children:u.jsx("span",{className:"nf-state-badge__exclamation",children:"!"})}),u.jsx("h3",{className:"nf-state-title",children:"Connection error"}),u.jsx("p",{className:"nf-state-desc",children:"Unable to send your message. Please check your internet connection and try again."}),u.jsx("button",{type:"button",className:"nf-state-action",onClick:v,"data-cursor":"disable",children:"TRY AGAIN"})]},"error"):u.jsxs(Ee.form,{ref:i,onSubmit:_,className:"nf-book-form",autoComplete:"off","data-cursor":"disable",initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},transition:{duration:.35,ease:pt},children:[u.jsxs(Ee.div,{className:"nf-form-row",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.55,ease:pt},children:[u.jsxs("div",{className:`nf-input-group ${d.from_name?"is-filled":""}`,children:[u.jsxs("label",{htmlFor:"nf-name",className:"nf-input-label",children:[u.jsx("span",{className:"nf-label-rest",children:"Full name"}),u.jsx("span",{className:"nf-label-float",children:"FULL NAME"})]}),u.jsx("input",{id:"nf-name",type:"text",name:"from_name",placeholder:" ",value:d.from_name,onChange:f,required:!0,className:"nf-text-input","data-cursor":"disable"})]}),u.jsxs("div",{className:`nf-input-group ${d.from_email?"is-filled":""}`,children:[u.jsxs("label",{htmlFor:"nf-email",className:"nf-input-label",children:[u.jsx("span",{className:"nf-label-rest",children:"Email address"}),u.jsx("span",{className:"nf-label-float",children:"EMAIL ADDRESS"})]}),u.jsx("input",{id:"nf-email",type:"email",name:"from_email",placeholder:" ",value:d.from_email,onChange:f,required:!0,className:"nf-text-input","data-cursor":"disable"})]})]}),u.jsxs(Ee.div,{className:"nf-form-row nf-form-row--phone",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.55,delay:.06,ease:pt},children:[u.jsxs("div",{className:"nf-code-group",ref:e,children:[u.jsx("span",{className:"nf-accent-label",children:"CODE"}),u.jsxs("div",{className:`nf-code-trigger ${s?"is-open":""}`,onClick:()=>a(m=>!m),role:"button",tabIndex:0,"data-cursor":"disable",children:[u.jsx("span",{className:"nf-code-trigger__text",children:o?`${o.code}`:"Select"}),u.jsx("svg",{className:`nf-code-chevron ${s?"is-flipped":""}`,width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:u.jsx("path",{d:"M6 9l6 6 6-6"})})]}),u.jsx(ms,{children:s&&u.jsxs(Ee.div,{className:"nf-country-dropdown","data-lenis-prevent":"true",initial:{opacity:0,y:-8,scale:.97},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:-8,scale:.97},style:{transformOrigin:"top left"},transition:{duration:.22,ease:pt},children:[u.jsx("div",{className:"nf-country-search-wrap",children:u.jsx("input",{type:"text",className:"nf-country-search",placeholder:"Search country or code...",value:l,onChange:m=>h(m.target.value),autoFocus:!0,onClick:m=>m.stopPropagation(),"data-cursor":"disable"})}),u.jsx("div",{className:"nf-country-list",children:g.length>0?g.map(m=>u.jsxs("div",{className:`nf-country-item ${(o==null?void 0:o.country)===m.country?"is-selected":""}`,onClick:()=>{c(m),a(!1),h("")},"data-cursor":"disable",children:[u.jsx("span",{className:"nf-country-item__flag",children:m.country}),u.jsx("span",{className:"nf-country-item__name",children:m.name}),u.jsx("span",{className:"nf-country-item__code",children:m.code})]},`${m.country}-${m.code}-${m.name}`)):u.jsx("div",{className:"nf-country-empty",children:"No results found"})})]},"country-dropdown")})]}),u.jsxs("div",{className:`nf-input-group nf-input-group--phone ${d.mobile?"is-filled":""}`,children:[u.jsxs("label",{htmlFor:"nf-phone",className:"nf-input-label",children:[u.jsx("span",{className:"nf-label-rest",children:"WhatsApp number"}),u.jsx("span",{className:"nf-label-float",children:"WHATSAPP NUMBER"})]}),u.jsx("input",{id:"nf-phone",type:"tel",name:"mobile",placeholder:" ",value:d.mobile,onChange:f,className:"nf-text-input","data-cursor":"disable"})]})]}),u.jsx(Ee.div,{className:"nf-form-row nf-form-row--full",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.55,delay:.12,ease:pt},children:u.jsxs("div",{className:`nf-input-group ${d.message?"is-filled":""}`,children:[u.jsxs("label",{htmlFor:"nf-message",className:"nf-input-label",children:[u.jsx("span",{className:"nf-label-rest",children:"Tell us about your project"}),u.jsx("span",{className:"nf-label-float",children:"TELL US ABOUT YOUR PROJECT"})]}),u.jsx("textarea",{id:"nf-message",name:"message",rows:3,placeholder:" ",value:d.message,onChange:f,className:"nf-text-input nf-textarea","data-cursor":"disable"})]})}),u.jsx("input",{type:"hidden",name:"full_mobile",value:o?`${o.code} ${d.mobile}`:d.mobile}),u.jsx("input",{type:"hidden",name:"country_code",value:(o==null?void 0:o.code)||""}),u.jsx("input",{type:"hidden",name:"country_name",value:(o==null?void 0:o.name)||""}),u.jsx("input",{type:"hidden",name:"location",value:o?`${o.name} (${o.code})`:"General"}),u.jsxs(Ee.div,{className:"nf-form-footer",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.55,delay:.16,ease:pt},children:[u.jsx("p",{className:"nf-privacy-note",children:"Your details are handled under our privacy policy."}),u.jsx("button",{type:"submit",className:`nf-submit-btn ${n.type==="loading"?"is-loading":""}`,disabled:n.type==="loading","data-cursor":"disable",children:n.type==="loading"?u.jsx("span",{className:"nf-spinner"}):u.jsxs(u.Fragment,{children:[u.jsx("span",{className:"nf-submit-btn__text",children:"Send message"}),u.jsx("span",{className:"nf-submit-btn__icon","aria-hidden":"true",children:u.jsxs("span",{className:"nf-arrow-track",children:[u.jsxs("svg",{className:"nf-arrow nf-arrow--front",width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.8",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),u.jsx("polyline",{points:"12 5 19 12 12 19"})]}),u.jsxs("svg",{className:"nf-arrow nf-arrow--back",width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.8",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),u.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})})]})})]})]},"form")})})]})})]})},mp=[{question:"What kind of projects do you work on?",answer:"I build full-stack web applications, AI/ML solutions, mobile apps, and SaaS products. My stack spans React, Next.js, Node.js, Python, and AI tools like LangChain, OpenAI, and custom LLM pipelines. Whether it's a sleek frontend or a smart backend, I bring it end-to-end."},{question:"Do you work with clients remotely?",answer:"Yes — 100% remote, anywhere in the world. I'm comfortable with async communication across time zones and use tools like Slack, Notion, Loom, and GitHub to keep things moving efficiently."},{question:"How does a project typically work?",answer:"We start with a discovery call to scope your idea, then I deliver a clear proposal with milestones, timeline, and pricing. After kickoff, I work in short sprints with regular updates and demos so you're never in the dark."},{question:"What is your approach to AI and ML projects?",answer:"I focus on practical AI — things that actually work in production. This means building clean data pipelines, selecting the right model for the task, integrating APIs like OpenAI or Gemini, and testing rigorously before deployment. No hype, just real results."},{question:"How much does a project cost?",answer:"Every project is different. Simple landing pages start from a few hundred dollars; complex AI applications or full SaaS platforms can range much higher. After our initial call, I'll give you a transparent estimate with no surprises."},{question:"How do I start a project with you?",answer:"Just fill out the form below or send me an email at ashishdabhi2003@gmail.com. Tell me what you're building, your timeline, and any relevant details. I'll get back to you within 24 hours to set up a call."}],gp=({item:i,index:e,isOpen:t,onToggle:n})=>u.jsxs(Ee.div,{className:`faq-item${t?" faq-item--open":""}`,initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.55,delay:xd(e,.045,.25),ease:pt},children:[u.jsxs("button",{className:"faq-question",onClick:n,"aria-expanded":t,"data-cursor":"disable",children:[u.jsx("span",{className:"faq-question-text",children:i.question}),u.jsx("span",{className:"faq-toggle","aria-hidden":"true",children:u.jsxs(Ee.svg,{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",animate:{rotate:t?180:0},transition:{duration:.35,ease:pt},children:[u.jsx("line",{x1:"2",y1:"8",x2:"14",y2:"8",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}),u.jsx(Ee.line,{x1:"8",y1:"2",x2:"8",y2:"14",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",initial:!1,animate:{opacity:t?0:1,scaleY:t?0:1},style:{originX:"8px",originY:"8px"},transition:{duration:.22,ease:pt}})]})})]}),u.jsx(ms,{initial:!1,children:t&&u.jsx(Ee.div,{className:"faq-answer-wrap",initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},transition:{height:{duration:.42,ease:pt},opacity:{duration:.26,ease:"easeOut"}},style:{overflow:"hidden"},children:u.jsx("p",{className:"faq-answer",children:i.answer})},"faq-answer")}),u.jsx("div",{className:"faq-divider","aria-hidden":"true"})]}),_p=()=>{const[i,e]=ge.useState(null),t=ge.useRef(null);return Fa(t),u.jsxs("section",{className:"faq-section",children:[u.jsx("div",{className:"faq-top-border","aria-hidden":"true"}),u.jsx("div",{className:"faq-container",children:u.jsxs("div",{className:"faq-grid",children:[u.jsxs("div",{className:"faq-left",ref:t,children:[u.jsx("div",{className:"faq-eyebrow-mask",children:u.jsxs("div",{className:"title-reveal-line faq-eyebrow",children:[u.jsx("span",{className:"faq-eyebrow-num",children:"(06)"}),u.jsx("span",{className:"faq-eyebrow-line","aria-hidden":"true"}),u.jsx("span",{className:"faq-eyebrow-label",children:"FAQ"})]})}),u.jsxs("h2",{className:"faq-heading",children:[u.jsx("span",{className:"faq-reveal-mask",children:u.jsx("span",{className:"title-reveal-line",children:"Questions,"})}),u.jsx("span",{className:"faq-reveal-mask",children:u.jsxs("span",{className:"title-reveal-line",children:[u.jsx("em",{className:"faq-heading-serif",children:"answered"}),u.jsx("span",{className:"faq-heading-dot",children:"."})]})})]})]}),u.jsx("div",{className:"faq-right",children:mp.map((n,r)=>u.jsx(gp,{item:n,index:r,isOpen:i===r,onToggle:()=>e(s=>s===r?null:r)},r))})]})})]})},vp=[{number:"01",title:"Discover",description:"Workshops, data audit, and technical scoping to understand your constraints, workflows, and AI feasibility."},{number:"02",title:"Design",description:"Selecting optimal foundation models, designing modular RAG & agentic pipelines, and interactive UX prototyping."},{number:"03",title:"Engineer",description:"Clean, tested code, prompt engineering, vector database indexing, and scalable APIs shipped in short iterations."},{number:"04",title:"Launch",description:"Rigorous LLM evals, hallucination mitigation, latency benchmarks, security audits, and a calm, monitored release."},{number:"05",title:"Evolve",description:"Continuous telemetry, model cost reduction, caching layers, and a roadmap that keeps your product improving."}],xp=()=>{const i=ge.useRef(null),e=ge.useRef(null),t=ge.useRef(null),n=ge.useRef([]);return Fa(i),ge.useEffect(()=>{const r=e.current,s=t.current;if(!r||!s)return;let a=96,o=22.4,c=[],l=[],h=!1;const d=()=>{var b;const m=n.current;if(!h){for(let k=0;k<m.length;k++)(b=m[k])==null||b.classList.remove("is-stack-sticky");return}const A=window.innerHeight||document.documentElement.clientHeight,w=r.getBoundingClientRect();for(let k=0;k<m.length;k++){const C=m[k];if(!C)continue;const E=l[k]||270,I=a+k*o,S=w.top+(c[k]||0),P=I+E<A-65&&S<=I+70&&w.bottom>0;C.classList.toggle("is-stack-sticky",P)}},p=()=>{const m=window.innerWidth,A=window.innerHeight||document.documentElement.clientHeight;if(h=m<=1024&&A>500,!h){d();return}const w=getComputedStyle(s);a=parseFloat(w.top)||96,o=parseFloat(w.height)||22.4;const b=n.current,k=[],C=[];let E=0;for(let I=0;I<b.length;I++){const S=b[I];if(!S)continue;k[I]=E;const x=S.getBoundingClientRect().height;C[I]=x;const P=parseFloat(getComputedStyle(S).marginBottom)||0;E+=x+P}c=k,l=C,d()};p();const f=typeof ResizeObserver<"u"?new ResizeObserver(p):null;f==null||f.observe(r),window.addEventListener("scroll",d,{passive:!0}),window.addEventListener("resize",p,{passive:!0});let _;const g=requestAnimationFrame(()=>{const m=window.__lenisInstance||window.lenis;m&&typeof m.on=="function"&&(m.on("scroll",d),_=()=>{var A;return(A=m.off)==null?void 0:A.call(m,"scroll",d)})});return()=>{cancelAnimationFrame(g),f==null||f.disconnect(),window.removeEventListener("scroll",d),window.removeEventListener("resize",p),_==null||_()}},[]),u.jsxs("section",{className:"process-section",id:"process",children:[u.jsx("div",{className:"process-top-border","aria-hidden":"true"}),u.jsxs("div",{className:"process-container",children:[u.jsxs("div",{className:"process-header",children:[u.jsxs("div",{className:"process-header-left",ref:i,children:[u.jsx("div",{className:"process-tag-mask",children:u.jsxs("div",{className:"title-reveal-line process-tag",children:[u.jsx("span",{className:"process-tag-num",children:"(05)"}),u.jsx("span",{className:"process-tag-line","aria-hidden":"true"}),u.jsx("span",{className:"process-tag-label",children:"HOW I WORK"})]})}),u.jsxs("h2",{className:"process-heading",children:[u.jsx("span",{className:"process-reveal-mask",children:u.jsx("span",{className:"title-reveal-line",children:"A process built"})}),u.jsx("span",{className:"process-reveal-mask",children:u.jsxs("span",{className:"title-reveal-line",children:["for ",u.jsx("em",{className:"process-heading-serif",children:"momentum"}),u.jsx("span",{className:"process-heading-dot",children:"."})]})})]})]}),u.jsx("div",{className:"process-header-right",children:u.jsx(Ee.p,{className:"process-subtitle",initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.65,delay:.14,ease:pt},children:"Clear milestones, honest estimates, and production-ready code shipped in short sprints — you always know exactly where your build stands."})})]}),u.jsxs("div",{className:"process-cards-container",ref:e,children:[u.jsx("div",{className:"process-stack-probe",ref:t,"aria-hidden":"true"}),vp.map((r,s)=>u.jsx("div",{ref:a=>{n.current[s]=a},className:"process-card",style:{"--card-index":s,"--stack-offset":s},children:u.jsxs("div",{className:"process-card-inner",children:[u.jsxs(Ee.div,{className:"process-card-left",initial:{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.55,delay:.04,ease:pt},children:[u.jsx("span",{className:"process-card-num",children:r.number}),u.jsx("h3",{className:"process-card-title",children:r.title})]}),u.jsx(Ee.div,{className:"process-card-right",initial:{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.55,delay:.12,ease:pt},children:u.jsx("p",{className:"process-card-desc",children:r.description})})]})},r.number))]})]})]})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zc="168",yp=0,Bl=1,Mp=2,uh=1,Sp=2,Kn=3,wi=0,dn=1,Zn=2,yi=0,Wi=1,kl=2,zl=3,Vl=4,wp=5,Fi=100,Ep=101,bp=102,Tp=103,Ap=104,Cp=200,Rp=201,Pp=202,Lp=203,Wo=204,jo=205,Np=206,Ip=207,Dp=208,Up=209,Fp=210,Op=211,Bp=212,kp=213,zp=214,Vp=0,Hp=1,Gp=2,Ra=3,Wp=4,jp=5,Xp=6,qp=7,dh=0,Yp=1,Kp=2,Mi=0,$p=1,Zp=2,Jp=3,Qp=4,em=5,tm=6,nm=7,hh=300,Dr=301,Ur=302,Xo=303,qo=304,Ba=306,Yo=1e3,ki=1001,Ko=1002,An=1003,im=1004,zs=1005,Dn=1006,no=1007,zi=1008,ii=1009,fh=1010,ph=1011,vs=1012,Vc=1013,Ki=1014,Qn=1015,ys=1016,Hc=1017,Gc=1018,Fr=1020,mh=35902,gh=1021,_h=1022,Un=1023,vh=1024,xh=1025,Lr=1026,Or=1027,yh=1028,Wc=1029,Mh=1030,jc=1031,Xc=1033,_a=33776,va=33777,xa=33778,ya=33779,$o=35840,Zo=35841,Jo=35842,Qo=35843,ec=36196,tc=37492,nc=37496,ic=37808,rc=37809,sc=37810,ac=37811,oc=37812,cc=37813,lc=37814,uc=37815,dc=37816,hc=37817,fc=37818,pc=37819,mc=37820,gc=37821,Ma=36492,_c=36494,vc=36495,Sh=36283,xc=36284,yc=36285,Mc=36286,rm=3200,sm=3201,am=0,om=1,gi="",On="srgb",bi="srgb-linear",qc="display-p3",ka="display-p3-linear",Pa="linear",At="srgb",La="rec709",Na="p3",nr=7680,Hl=519,cm=512,lm=513,um=514,wh=515,dm=516,hm=517,fm=518,pm=519,Gl=35044,Wl="300 es",ei=2e3,Ia=2001;class kr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],io=Math.PI/180,Sc=180/Math.PI;function Ms(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function un(i,e,t){return Math.max(e,Math.min(t,i))}function mm(i,e){return(i%e+e)%e}function ro(i,e,t){return(1-t)*i+t*e}function Gr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ft{constructor(e=0,t=0){ft.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e,t,n,r,s,a,o,c,l){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],f=n[5],_=n[8],v=r[0],g=r[3],m=r[6],A=r[1],w=r[4],b=r[7],k=r[2],C=r[5],E=r[8];return s[0]=a*v+o*A+c*k,s[3]=a*g+o*w+c*C,s[6]=a*m+o*b+c*E,s[1]=l*v+h*A+d*k,s[4]=l*g+h*w+d*C,s[7]=l*m+h*b+d*E,s[2]=p*v+f*A+_*k,s[5]=p*g+f*w+_*C,s[8]=p*m+f*b+_*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,p=o*c-h*s,f=l*s-a*c,_=t*d+n*p+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=d*v,e[1]=(r*l-h*n)*v,e[2]=(o*n-r*a)*v,e[3]=p*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(so.makeScale(e,t)),this}rotate(e){return this.premultiply(so.makeRotation(-e)),this}translate(e,t){return this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const so=new et;function Eh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gm(){const i=Da("canvas");return i.style.display="block",i}const jl={};function hs(i){i in jl||(jl[i]=!0,console.warn(i))}function _m(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Xl=new et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ql=new et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Wr={[bi]:{transfer:Pa,primaries:La,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[On]:{transfer:At,primaries:La,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ka]:{transfer:Pa,primaries:Na,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(ql),fromReference:i=>i.applyMatrix3(Xl)},[qc]:{transfer:At,primaries:Na,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(ql),fromReference:i=>i.applyMatrix3(Xl).convertLinearToSRGB()}},vm=new Set([bi,ka]),_t={enabled:!0,_workingColorSpace:bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!vm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Wr[e].toReference,r=Wr[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Wr[i].primaries},getTransfer:function(i){return i===gi?Pa:Wr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Wr[e].luminanceCoefficients)}};function Nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ir;class xm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ir===void 0&&(ir=Da("canvas")),ir.width=e.width,ir.height=e.height;const n=ir.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ir}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Da("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Nr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nr(t[n]/255)*255):t[n]=Nr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ym=0;class bh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(oo(r[a].image)):s.push(oo(r[a]))}else s=oo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mm=0;class hn extends kr{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,n=ki,r=ki,s=Dn,a=zi,o=Un,c=ii,l=hn.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Ms(),this.name="",this.source=new bh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yo:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yo:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=hh;hn.DEFAULT_ANISOTROPY=1;class jt{constructor(e=0,t=0,n=0,r=1){jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],h=c[4],d=c[8],p=c[1],f=c[5],_=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(_+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(l+1)/2,b=(f+1)/2,k=(m+1)/2,C=(h+p)/4,E=(d+v)/4,I=(_+g)/4;return w>b&&w>k?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=C/n,s=E/n):b>k?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=C/r,s=I/r):k<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(k),n=E/s,r=I/s),this.set(n,r,s,t),this}let A=Math.sqrt((g-_)*(g-_)+(d-v)*(d-v)+(p-h)*(p-h));return Math.abs(A)<.001&&(A=1),this.x=(g-_)/A,this.y=(d-v)/A,this.z=(p-h)/A,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sm extends kr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new hn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new bh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends Sm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Th extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wm extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],d=n[r+3];const p=s[a+0],f=s[a+1],_=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=_,e[t+3]=v;return}if(d!==v||c!==p||l!==f||h!==_){let g=1-o;const m=c*p+l*f+h*_+d*v,A=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const k=Math.sqrt(w),C=Math.atan2(k,m*A);g=Math.sin(g*C)/k,o=Math.sin(o*C)/k}const b=o*A;if(c=c*g+p*b,l=l*g+f*b,h=h*g+_*b,d=d*g+v*b,g===1-o){const k=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=k,l*=k,h*=k,d*=k}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],d=s[a],p=s[a+1],f=s[a+2],_=s[a+3];return e[t]=o*_+h*d+c*f-l*p,e[t+1]=c*_+h*p+l*d-o*f,e[t+2]=l*_+h*f+o*p-c*d,e[t+3]=h*_-o*d-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),d=o(s/2),p=c(n/2),f=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=p*h*d+l*f*_,this._y=l*f*d-p*h*_,this._z=l*h*_+p*f*d,this._w=l*h*d-p*f*_;break;case"YXZ":this._x=p*h*d+l*f*_,this._y=l*f*d-p*h*_,this._z=l*h*_-p*f*d,this._w=l*h*d+p*f*_;break;case"ZXY":this._x=p*h*d-l*f*_,this._y=l*f*d+p*h*_,this._z=l*h*_+p*f*d,this._w=l*h*d-p*f*_;break;case"ZYX":this._x=p*h*d-l*f*_,this._y=l*f*d+p*h*_,this._z=l*h*_-p*f*d,this._w=l*h*d+p*f*_;break;case"YZX":this._x=p*h*d+l*f*_,this._y=l*f*d+p*h*_,this._z=l*h*_-p*f*d,this._w=l*h*d-p*f*_;break;case"XZY":this._x=p*h*d-l*f*_,this._y=l*f*d-p*h*_,this._z=l*h*_+p*f*d,this._w=l*h*d+p*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],p=n+o+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(e=0,t=0,n=0){j.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=r+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new j,Yl=new Ss;class ws{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(s,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),Hs.subVectors(this.max,jr),rr.subVectors(e.a,jr),sr.subVectors(e.b,jr),ar.subVectors(e.c,jr),ci.subVectors(sr,rr),li.subVectors(ar,sr),Ti.subVectors(rr,ar);let t=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ti.z,Ti.y,ci.z,0,-ci.x,li.z,0,-li.x,Ti.z,0,-Ti.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ti.y,Ti.x,0];return!lo(t,rr,sr,ar,Hs)||(t=[1,0,0,0,1,0,0,0,1],!lo(t,rr,sr,ar,Hs))?!1:(Gs.crossVectors(ci,li),t=[Gs.x,Gs.y,Gs.z],lo(t,rr,sr,ar,Hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Wn=[new j,new j,new j,new j,new j,new j,new j,new j],Pn=new j,Vs=new ws,rr=new j,sr=new j,ar=new j,ci=new j,li=new j,Ti=new j,jr=new j,Hs=new j,Gs=new j,Ai=new j;function lo(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ai.fromArray(i,s);const o=r.x*Math.abs(Ai.x)+r.y*Math.abs(Ai.y)+r.z*Math.abs(Ai.z),c=e.dot(Ai),l=t.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Em=new ws,Xr=new j,uo=new j;class za{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Em.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);const t=Xr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Xr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(uo)),this.expandByPoint(Xr.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jn=new j,ho=new j,Ws=new j,ui=new j,fo=new j,js=new j,po=new j;class Ah{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ho.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(ho);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ws),o=ui.dot(this.direction),c=-ui.dot(Ws),l=ui.lengthSq(),h=Math.abs(1-a*a);let d,p,f,_;if(h>0)if(d=a*c-o,p=a*o-c,_=s*h,d>=0)if(p>=-_)if(p<=_){const v=1/h;d*=v,p*=v,f=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=s,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;else p<=-_?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+p*(p+2*c)+l):p<=_?(d=0,p=Math.min(Math.max(-s,-c),s),f=p*(p+2*c)+l):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+p*(p+2*c)+l);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ho).addScaledVector(Ws,p),f}intersectSphere(e,t){jn.subVectors(e.center,this.origin);const n=jn.dot(this.direction),r=jn.dot(jn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,r,s){fo.subVectors(t,e),js.subVectors(n,e),po.crossVectors(fo,js);let a=this.direction.dot(po),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,e);const c=o*this.direction.dot(js.crossVectors(ui,js));if(c<0)return null;const l=o*this.direction.dot(fo.cross(ui));if(l<0||c+l>a)return null;const h=-o*ui.dot(po);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,t,n,r,s,a,o,c,l,h,d,p,f,_,v,g){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,d,p,f,_,v,g)}set(e,t,n,r,s,a,o,c,l,h,d,p,f,_,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=p,m[3]=f,m[7]=_,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),s=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const p=a*h,f=a*d,_=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+_*l,t[5]=p-v*l,t[9]=-o*c,t[2]=v-p*l,t[6]=_+f*l,t[10]=a*c}else if(e.order==="YXZ"){const p=c*h,f=c*d,_=l*h,v=l*d;t[0]=p+v*o,t[4]=_*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=v+p*o,t[10]=a*c}else if(e.order==="ZXY"){const p=c*h,f=c*d,_=l*h,v=l*d;t[0]=p-v*o,t[4]=-a*d,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=v-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const p=a*h,f=a*d,_=o*h,v=o*d;t[0]=c*h,t[4]=_*l-f,t[8]=p*l+v,t[1]=c*d,t[5]=v*l+p,t[9]=f*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const p=a*c,f=a*l,_=o*c,v=o*l;t[0]=c*h,t[4]=v-p*d,t[8]=_*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+_,t[10]=p-v*d}else if(e.order==="XZY"){const p=a*c,f=a*l,_=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=p*d+v,t[5]=a*h,t[9]=f*d-_,t[2]=_*d-f,t[6]=o*h,t[10]=v*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,Tm)}lookAt(e,t,n){const r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),di.crossVectors(n,gn),di.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),di.crossVectors(n,gn)),di.normalize(),Xs.crossVectors(gn,di),r[0]=di.x,r[4]=Xs.x,r[8]=gn.x,r[1]=di.y,r[5]=Xs.y,r[9]=gn.y,r[2]=di.z,r[6]=Xs.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],f=n[13],_=n[2],v=n[6],g=n[10],m=n[14],A=n[3],w=n[7],b=n[11],k=n[15],C=r[0],E=r[4],I=r[8],S=r[12],x=r[1],P=r[5],O=r[9],V=r[13],W=r[2],Q=r[6],X=r[10],q=r[14],G=r[3],ue=r[7],R=r[11],_e=r[15];return s[0]=a*C+o*x+c*W+l*G,s[4]=a*E+o*P+c*Q+l*ue,s[8]=a*I+o*O+c*X+l*R,s[12]=a*S+o*V+c*q+l*_e,s[1]=h*C+d*x+p*W+f*G,s[5]=h*E+d*P+p*Q+f*ue,s[9]=h*I+d*O+p*X+f*R,s[13]=h*S+d*V+p*q+f*_e,s[2]=_*C+v*x+g*W+m*G,s[6]=_*E+v*P+g*Q+m*ue,s[10]=_*I+v*O+g*X+m*R,s[14]=_*S+v*V+g*q+m*_e,s[3]=A*C+w*x+b*W+k*G,s[7]=A*E+w*P+b*Q+k*ue,s[11]=A*I+w*O+b*X+k*R,s[15]=A*S+w*V+b*q+k*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],p=e[10],f=e[14],_=e[3],v=e[7],g=e[11],m=e[15];return _*(+s*c*d-r*l*d-s*o*p+n*l*p+r*o*f-n*c*f)+v*(+t*c*f-t*l*p+s*a*p-r*a*f+r*l*h-s*c*h)+g*(+t*l*d-t*o*f-s*a*d+n*a*f+s*o*h-n*l*h)+m*(-r*o*h-t*c*d+t*o*p+r*a*d-n*a*p+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],p=e[10],f=e[11],_=e[12],v=e[13],g=e[14],m=e[15],A=d*g*l-v*p*l+v*c*f-o*g*f-d*c*m+o*p*m,w=_*p*l-h*g*l-_*c*f+a*g*f+h*c*m-a*p*m,b=h*v*l-_*d*l+_*o*f-a*v*f-h*o*m+a*d*m,k=_*d*c-h*v*c-_*o*p+a*v*p+h*o*g-a*d*g,C=t*A+n*w+r*b+s*k;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/C;return e[0]=A*E,e[1]=(v*p*s-d*g*s-v*r*f+n*g*f+d*r*m-n*p*m)*E,e[2]=(o*g*s-v*c*s+v*r*l-n*g*l-o*r*m+n*c*m)*E,e[3]=(d*c*s-o*p*s-d*r*l+n*p*l+o*r*f-n*c*f)*E,e[4]=w*E,e[5]=(h*g*s-_*p*s+_*r*f-t*g*f-h*r*m+t*p*m)*E,e[6]=(_*c*s-a*g*s-_*r*l+t*g*l+a*r*m-t*c*m)*E,e[7]=(a*p*s-h*c*s+h*r*l-t*p*l-a*r*f+t*c*f)*E,e[8]=b*E,e[9]=(_*d*s-h*v*s-_*n*f+t*v*f+h*n*m-t*d*m)*E,e[10]=(a*v*s-_*o*s+_*n*l-t*v*l-a*n*m+t*o*m)*E,e[11]=(h*o*s-a*d*s-h*n*l+t*d*l+a*n*f-t*o*f)*E,e[12]=k*E,e[13]=(h*v*r-_*d*r+_*n*p-t*v*p-h*n*g+t*d*g)*E,e[14]=(_*o*r-a*v*r-_*n*c+t*v*c+a*n*g-t*o*g)*E,e[15]=(a*d*r-h*o*r+h*n*c-t*d*c-a*n*p+t*o*p)*E,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,p=s*l,f=s*h,_=s*d,v=a*h,g=a*d,m=o*d,A=c*l,w=c*h,b=c*d,k=n.x,C=n.y,E=n.z;return r[0]=(1-(v+m))*k,r[1]=(f+b)*k,r[2]=(_-w)*k,r[3]=0,r[4]=(f-b)*C,r[5]=(1-(p+m))*C,r[6]=(g+A)*C,r[7]=0,r[8]=(_+w)*E,r[9]=(g-A)*E,r[10]=(1-(p+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=or.set(r[0],r[1],r[2]).length();const a=or.set(r[4],r[5],r[6]).length(),o=or.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ln.copy(this);const l=1/s,h=1/a,d=1/o;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,t.setFromRotationMatrix(Ln),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=ei){const c=this.elements,l=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r);let f,_;if(o===ei)f=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Ia)f=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ei){const c=this.elements,l=1/(t-e),h=1/(n-r),d=1/(a-s),p=(t+e)*l,f=(n+r)*h;let _,v;if(o===ei)_=(a+s)*d,v=-2*d;else if(o===Ia)_=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const or=new j,Ln=new Dt,bm=new j(0,0,0),Tm=new j(1,1,1),di=new j,Xs=new j,gn=new j,Kl=new Dt,$l=new Ss;class ri{constructor(e=0,t=0,n=0,r=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],d=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(un(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-un(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $l.setFromEuler(this),this.setFromQuaternion($l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Ch{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Am=0;const Zl=new j,cr=new Ss,Xn=new Dt,qs=new j,qr=new j,Cm=new j,Rm=new Ss,Jl=new j(1,0,0),Ql=new j(0,1,0),eu=new j(0,0,1),tu={type:"added"},Pm={type:"removed"},lr={type:"childadded",child:null},mo={type:"childremoved",child:null};class fn extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new j,t=new ri,n=new Ss,r=new j(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new et}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.multiply(cr),this}rotateOnWorldAxis(e,t){return cr.setFromAxisAngle(e,t),this.quaternion.premultiply(cr),this}rotateX(e){return this.rotateOnAxis(Jl,e)}rotateY(e){return this.rotateOnAxis(Ql,e)}rotateZ(e){return this.rotateOnAxis(eu,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jl,e)}translateY(e){return this.translateOnAxis(Ql,e)}translateZ(e){return this.translateOnAxis(eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qs.copy(e):qs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(qr,qs,this.up):Xn.lookAt(qs,qr,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),cr.setFromRotationMatrix(Xn),this.quaternion.premultiply(cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tu),lr.child=e,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pm),mo.child=e,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tu),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,Cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),p=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}fn.DEFAULT_UP=new j(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nn=new j,qn=new j,go=new j,Yn=new j,ur=new j,dr=new j,nu=new j,_o=new j,vo=new j,xo=new j;class kn{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Nn.subVectors(e,t),r.cross(Nn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Nn.subVectors(r,t),qn.subVectors(n,t),go.subVectors(e,t);const a=Nn.dot(Nn),o=Nn.dot(qn),c=Nn.dot(go),l=qn.dot(qn),h=qn.dot(go),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const p=1/d,f=(l*c-o*h)*p,_=(a*h-o*c)*p;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yn.x),c.addScaledVector(a,Yn.y),c.addScaledVector(o,Yn.z),c)}static isFrontFacing(e,t,n,r){return Nn.subVectors(n,t),qn.subVectors(e,t),Nn.cross(qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Nn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return kn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;ur.subVectors(r,n),dr.subVectors(s,n),_o.subVectors(e,n);const c=ur.dot(_o),l=dr.dot(_o);if(c<=0&&l<=0)return t.copy(n);vo.subVectors(e,r);const h=ur.dot(vo),d=dr.dot(vo);if(h>=0&&d<=h)return t.copy(r);const p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ur,a);xo.subVectors(e,s);const f=ur.dot(xo),_=dr.dot(xo);if(_>=0&&f<=_)return t.copy(s);const v=f*l-c*_;if(v<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(dr,o);const g=h*_-f*d;if(g<=0&&d-h>=0&&f-_>=0)return nu.subVectors(s,r),o=(d-h)/(d-h+(f-_)),t.copy(r).addScaledVector(nu,o);const m=1/(g+v+p);return a=v*m,o=p*m,t.copy(n).addScaledVector(ur,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function yo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=_t.workingColorSpace){if(e=mm(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=yo(a,s,e+1/3),this.g=yo(a,s,e),this.b=yo(a,s,e-1/3)}return _t.toWorkingColorSpace(this,r),this}setStyle(e,t=On){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){const n=Rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return _t.fromWorkingColorSpace($t.copy(this),e),Math.round(un($t.r*255,0,255))*65536+Math.round(un($t.g*255,0,255))*256+Math.round(un($t.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace($t.copy(this),t);const n=$t.r,r=$t.g,s=$t.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=On){_t.fromWorkingColorSpace($t.copy(this),e);const t=$t.r,n=$t.g,r=$t.b;return e!==On?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Ys);const n=ro(hi.h,Ys.h,t),r=ro(hi.s,Ys.s,t),s=ro(hi.l,Ys.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new Ze;Ze.NAMES=Rh;let Lm=0;class Es extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Wi,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=jo,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ra&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ph extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new j,Ks=new ft;class Bt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return hs("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}}class Lh extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nh extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ji extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Nm=0;const wn=new Dt,Mo=new fn,hr=new j,_n=new ws,Yr=new ws,Ht=new j;class ai extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eh(e)?Nh:Lh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Mo.lookAt(e),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ji(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new za);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(_n.min,Yr.min),_n.expandByPoint(Ht),Ht.addVectors(_n.max,Yr.max),_n.expandByPoint(Ht)):(_n.expandByPoint(Yr.min),_n.expandByPoint(Yr.max))}_n.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ht));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ht.fromBufferAttribute(o,l),c&&(hr.fromBufferAttribute(e,l),Ht.add(hr)),r=Math.max(r,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new j,c[I]=new j;const l=new j,h=new j,d=new j,p=new ft,f=new ft,_=new ft,v=new j,g=new j;function m(I,S,x){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,x),p.fromBufferAttribute(s,I),f.fromBufferAttribute(s,S),_.fromBufferAttribute(s,x),h.sub(l),d.sub(l),f.sub(p),_.sub(p);const P=1/(f.x*_.y-_.x*f.y);isFinite(P)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(P),o[I].add(v),o[S].add(v),o[x].add(v),c[I].add(g),c[S].add(g),c[x].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,S=A.length;I<S;++I){const x=A[I],P=x.start,O=x.count;for(let V=P,W=P+O;V<W;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const w=new j,b=new j,k=new j,C=new j;function E(I){k.fromBufferAttribute(r,I),C.copy(k);const S=o[I];w.copy(S),w.sub(k.multiplyScalar(k.dot(S))).normalize(),b.crossVectors(C,S);const P=b.dot(c[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,P)}for(let I=0,S=A.length;I<S;++I){const x=A[I],P=x.start,O=x.count;for(let V=P,W=P+O;V<W;V+=3)E(e.getX(V+0)),E(e.getX(V+1)),E(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);const r=new j,s=new j,a=new j,o=new j,c=new j,l=new j,h=new j,d=new j;if(e)for(let p=0,f=e.count;p<f;p+=3){const _=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,p=new l.constructor(c.length*h);let f=0,_=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let m=0;m<h;m++)p[_++]=l[f++]}return new Bt(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ai,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){const p=l[h],f=e(p,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],d=s[l];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const iu=new Dt,Ci=new Ah,$s=new za,ru=new j,fr=new j,pr=new j,mr=new j,So=new j,Zs=new j,Js=new ft,Qs=new ft,ea=new ft,su=new j,au=new j,ou=new j,ta=new j,na=new j;class ti extends fn{constructor(e=new ai,t=new Ph){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Zs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],d=s[c];h!==0&&(So.fromBufferAttribute(d,e),a?Zs.addScaledVector(So,h):Zs.addScaledVector(So.sub(t),h))}t.add(Zs)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),Ci.copy(e.ray).recast(e.near),!($s.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere($s,ru)===null||Ci.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(iu.copy(s).invert(),Ci.copy(e.ray).applyMatrix4(iu),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=p.length;_<v;_++){const g=p[_],m=a[g.materialIndex],A=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=A,k=w;b<k;b+=3){const C=o.getX(b),E=o.getX(b+1),I=o.getX(b+2);r=ia(this,m,e,n,l,h,d,C,E,I),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=_,m=v;g<m;g+=3){const A=o.getX(g),w=o.getX(g+1),b=o.getX(g+2);r=ia(this,a,e,n,l,h,d,A,w,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,v=p.length;_<v;_++){const g=p[_],m=a[g.materialIndex],A=Math.max(g.start,f.start),w=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=A,k=w;b<k;b+=3){const C=b,E=b+1,I=b+2;r=ia(this,m,e,n,l,h,d,C,E,I),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=_,m=v;g<m;g+=3){const A=g,w=g+1,b=g+2;r=ia(this,a,e,n,l,h,d,A,w,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Im(i,e,t,n,r,s,a,o){let c;if(e.side===dn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===wi,o),c===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(na);return l<t.near||l>t.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,fr),i.getVertexPosition(c,pr),i.getVertexPosition(l,mr);const h=Im(i,e,t,n,fr,pr,mr,ta);if(h){r&&(Js.fromBufferAttribute(r,o),Qs.fromBufferAttribute(r,c),ea.fromBufferAttribute(r,l),h.uv=kn.getInterpolation(ta,fr,pr,mr,Js,Qs,ea,new ft)),s&&(Js.fromBufferAttribute(s,o),Qs.fromBufferAttribute(s,c),ea.fromBufferAttribute(s,l),h.uv1=kn.getInterpolation(ta,fr,pr,mr,Js,Qs,ea,new ft)),a&&(su.fromBufferAttribute(a,o),au.fromBufferAttribute(a,c),ou.fromBufferAttribute(a,l),h.normal=kn.getInterpolation(ta,fr,pr,mr,su,au,ou,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new j,materialIndex:0};kn.getNormal(fr,pr,mr,d.normal),h.face=d}return h}class bs extends ai{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],d=[];let p=0,f=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ji(l,3)),this.setAttribute("normal",new ji(h,3)),this.setAttribute("uv",new ji(d,2));function _(v,g,m,A,w,b,k,C,E,I,S){const x=b/E,P=k/I,O=b/2,V=k/2,W=C/2,Q=E+1,X=I+1;let q=0,G=0;const ue=new j;for(let R=0;R<X;R++){const _e=R*P-V;for(let Ge=0;Ge<Q;Ge++){const Ye=Ge*x-O;ue[v]=Ye*A,ue[g]=_e*w,ue[m]=W,l.push(ue.x,ue.y,ue.z),ue[v]=0,ue[g]=0,ue[m]=C>0?1:-1,h.push(ue.x,ue.y,ue.z),d.push(Ge/E),d.push(1-R/I),q+=1}}for(let R=0;R<I;R++)for(let _e=0;_e<E;_e++){const Ge=p+_e+Q*R,Ye=p+_e+Q*(R+1),K=p+(_e+1)+Q*(R+1),se=p+(_e+1)+Q*R;c.push(Ge,Ye,se),c.push(Ye,K,se),G+=6}o.addGroup(f,G,S),f+=G,p+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Br(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function nn(i){const e={};for(let t=0;t<i.length;t++){const n=Br(i[t]);for(const r in n)e[r]=n[r]}return e}function Dm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ih(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const Um={clone:Br,merge:nn};var Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Br(e.uniforms),this.uniformsGroups=Dm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Dh extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new j,cu=new ft,lu=new ft;class Tn extends Dh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,cu,lu),t.subVectors(lu,cu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(io*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const gr=-90,_r=1;class Bm extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Tn(gr,_r,e,t);r.layers=this.layers,this.add(r);const s=new Tn(gr,_r,e,t);s.layers=this.layers,this.add(s);const a=new Tn(gr,_r,e,t);a.layers=this.layers,this.add(a);const o=new Tn(gr,_r,e,t);o.layers=this.layers,this.add(o);const c=new Tn(gr,_r,e,t);c.layers=this.layers,this.add(c);const l=new Tn(gr,_r,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,p,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Uh extends hn{constructor(e,t,n,r,s,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Dr,super(e,t,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class km extends $i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Uh(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bs(5,5,5),s=new si({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:yi});s.uniforms.tEquirect.value=t;const a=new ti(r,s),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=Dn),new Bm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const wo=new j,zm=new j,Vm=new et;class Di{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=wo.subVectors(n,t).cross(zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(wo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Vm.getNormalMatrix(e),r=this.coplanarPoint(wo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new za,ra=new j;class Fh{constructor(e=new Di,t=new Di,n=new Di,r=new Di,s=new Di,a=new Di){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],h=r[5],d=r[6],p=r[7],f=r[8],_=r[9],v=r[10],g=r[11],m=r[12],A=r[13],w=r[14],b=r[15];if(n[0].setComponents(c-s,p-l,g-f,b-m).normalize(),n[1].setComponents(c+s,p+l,g+f,b+m).normalize(),n[2].setComponents(c+a,p+h,g+_,b+A).normalize(),n[3].setComponents(c-a,p-h,g-_,b-A).normalize(),n[4].setComponents(c-o,p-d,g-v,b-w).normalize(),t===ei)n[5].setComponents(c+o,p+d,g+v,b+w).normalize();else if(t===Ia)n[5].setComponents(o,d,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ra.x=r.normal.x>0?e.max.x:e.min.x,ra.y=r.normal.y>0?e.max.y:e.min.y,ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Oh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Hm(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c._updateRange,p=c.updateRanges;if(i.bindBuffer(l,o),d.count===-1&&p.length===0&&i.bufferSubData(l,0,h),p.length!==0){for(let f=0,_=p.length;f<_;f++){const v=p[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}d.count!==-1&&(i.bufferSubData(l,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count),d.count=-1),c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}class Va extends ai{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,d=e/o,p=t/c,f=[],_=[],v=[],g=[];for(let m=0;m<h;m++){const A=m*p-a;for(let w=0;w<l;w++){const b=w*d-s;_.push(b,-A,0),v.push(0,0,1),g.push(w/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let A=0;A<o;A++){const w=A+l*m,b=A+l*(m+1),k=A+1+l*(m+1),C=A+1+l*m;f.push(w,b,C),f.push(b,k,C)}this.setIndex(f),this.setAttribute("position",new ji(_,3)),this.setAttribute("normal",new ji(v,3)),this.setAttribute("uv",new ji(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.width,e.height,e.widthSegments,e.heightSegments)}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n1=`#ifdef USE_IRIDESCENCE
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
#endif`,i1=`#ifdef USE_BUMPMAP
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h1=`#define PI 3.141592653589793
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
} // validated`,f1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p1=`vec3 transformedNormal = objectNormal;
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
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x1="gl_FragColor = linearToOutputTexel( gl_FragColor );",y1=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P1=`#ifdef USE_GRADIENTMAP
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
}`,L1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D1=`uniform bool receiveShadow;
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
#endif`,U1=`#ifdef USE_ENVMAP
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
#endif`,F1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z1=`PhysicalMaterial material;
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
#endif`,V1=`struct PhysicalMaterial {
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
}`,H1=`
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
#endif`,G1=`#if defined( RE_IndirectDiffuse )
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J1=`#if defined( USE_POINTS_UV )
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
#endif`,Q1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`uniform float scale;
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
}`,t2=`uniform vec3 diffuse;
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
}`,n2=`#include <common>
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
}`,i2=`uniform vec3 diffuse;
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
}`,r2=`#define LAMBERT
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
}`,s2=`#define LAMBERT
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
}`,a2=`#define MATCAP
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
}`,o2=`#define MATCAP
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
}`,c2=`#define NORMAL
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
}`,l2=`#define NORMAL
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
}`,u2=`#define PHONG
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
}`,d2=`#define PHONG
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
}`,h2=`#define STANDARD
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
}`,f2=`#define STANDARD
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
}`,p2=`#define TOON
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
}`,m2=`#define TOON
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
}`,g2=`uniform float size;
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
}`,_2=`uniform vec3 diffuse;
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
}`,v2=`#include <common>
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
}`,x2=`uniform vec3 color;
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
}`,y2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,M2=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Gm,alphahash_pars_fragment:Wm,alphamap_fragment:jm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Km,aomap_pars_fragment:$m,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:Qm,beginnormal_vertex:e1,bsdfs:t1,iridescence_fragment:n1,bumpmap_pars_fragment:i1,clipping_planes_fragment:r1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:a1,clipping_planes_vertex:o1,color_fragment:c1,color_pars_fragment:l1,color_pars_vertex:u1,color_vertex:d1,common:h1,cube_uv_reflection_fragment:f1,defaultnormal_vertex:p1,displacementmap_pars_vertex:m1,displacementmap_vertex:g1,emissivemap_fragment:_1,emissivemap_pars_fragment:v1,colorspace_fragment:x1,colorspace_pars_fragment:y1,envmap_fragment:M1,envmap_common_pars_fragment:S1,envmap_pars_fragment:w1,envmap_pars_vertex:E1,envmap_physical_pars_fragment:U1,envmap_vertex:b1,fog_vertex:T1,fog_pars_vertex:A1,fog_fragment:C1,fog_pars_fragment:R1,gradientmap_pars_fragment:P1,lightmap_pars_fragment:L1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:I1,lights_pars_begin:D1,lights_toon_fragment:F1,lights_toon_pars_fragment:O1,lights_phong_fragment:B1,lights_phong_pars_fragment:k1,lights_physical_fragment:z1,lights_physical_pars_fragment:V1,lights_fragment_begin:H1,lights_fragment_maps:G1,lights_fragment_end:W1,logdepthbuf_fragment:j1,logdepthbuf_pars_fragment:X1,logdepthbuf_pars_vertex:q1,logdepthbuf_vertex:Y1,map_fragment:K1,map_pars_fragment:$1,map_particle_fragment:Z1,map_particle_pars_fragment:J1,metalnessmap_fragment:Q1,metalnessmap_pars_fragment:eg,morphinstance_vertex:tg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:rg,morphtarget_vertex:sg,normal_fragment_begin:ag,normal_fragment_maps:og,normal_pars_fragment:cg,normal_pars_vertex:lg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:_g,premultiplied_alpha_fragment:vg,project_vertex:xg,dithering_fragment:yg,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:bg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Cg,skinning_pars_vertex:Rg,skinning_vertex:Pg,skinnormal_vertex:Lg,specularmap_fragment:Ng,specularmap_pars_fragment:Ig,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ug,transmission_fragment:Fg,transmission_pars_fragment:Og,uv_pars_fragment:Bg,uv_pars_vertex:kg,uv_vertex:zg,worldpos_vertex:Vg,background_vert:Hg,background_frag:Gg,backgroundCube_vert:Wg,backgroundCube_frag:jg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:Kg,distanceRGBA_vert:$g,distanceRGBA_frag:Zg,equirect_vert:Jg,equirect_frag:Qg,linedashed_vert:e2,linedashed_frag:t2,meshbasic_vert:n2,meshbasic_frag:i2,meshlambert_vert:r2,meshlambert_frag:s2,meshmatcap_vert:a2,meshmatcap_frag:o2,meshnormal_vert:c2,meshnormal_frag:l2,meshphong_vert:u2,meshphong_frag:d2,meshphysical_vert:h2,meshphysical_frag:f2,meshtoon_vert:p2,meshtoon_frag:m2,points_vert:g2,points_frag:_2,shadow_vert:v2,shadow_frag:x2,sprite_vert:y2,sprite_frag:M2},be={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Bn={basic:{uniforms:nn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:nn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:nn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:nn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:nn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:nn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:nn([be.points,be.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:nn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:nn([be.common,be.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:nn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:nn([be.sprite,be.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:nn([be.common,be.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:nn([be.lights,be.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Bn.physical={uniforms:nn([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const sa={r:0,b:0,g:0},Pi=new ri,S2=new Dt;function w2(i,e,t,n,r,s,a){const o=new Ze(0);let c=s===!0?0:1,l,h,d=null,p=0,f=null;function _(A){let w=A.isScene===!0?A.background:null;return w&&w.isTexture&&(w=(A.backgroundBlurriness>0?t:e).get(w)),w}function v(A){let w=!1;const b=_(A);b===null?m(o,c):b&&b.isColor&&(m(b,1),w=!0);const k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,w){const b=_(w);b&&(b.isCubeTexture||b.mapping===Ba)?(h===void 0&&(h=new ti(new bs(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Br(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Pi.copy(w.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S2.makeRotationFromEuler(Pi)),h.material.toneMapped=_t.getTransfer(b.colorSpace)!==At,(d!==b||p!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=b,p=b.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ti(new Va(2,2),new si({name:"BackgroundMaterial",uniforms:Br(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=_t.getTransfer(b.colorSpace)!==At,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||p!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,p=b.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function m(A,w){A.getRGB(sa,Ih(i)),n.buffers.color.setClear(sa.r,sa.g,sa.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),c=w,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,m(o,c)},render:v,addToRenderList:g}}function E2(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let s=r,a=!1;function o(x,P,O,V,W){let Q=!1;const X=d(V,O,P);s!==X&&(s=X,l(s.object)),Q=f(x,V,O,W),Q&&_(x,V,O,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(x,P,O,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,P,O){const V=O.wireframe===!0;let W=n[x.id];W===void 0&&(W={},n[x.id]=W);let Q=W[P.id];Q===void 0&&(Q={},W[P.id]=Q);let X=Q[V];return X===void 0&&(X=p(c()),Q[V]=X),X}function p(x){const P=[],O=[],V=[];for(let W=0;W<t;W++)P[W]=0,O[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:V,object:x,attributes:{},index:null}}function f(x,P,O,V){const W=s.attributes,Q=P.attributes;let X=0;const q=O.getAttributes();for(const G in q)if(q[G].location>=0){const R=W[G];let _e=Q[G];if(_e===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(_e=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(_e=x.instanceColor)),R===void 0||R.attribute!==_e||_e&&R.data!==_e.data)return!0;X++}return s.attributesNum!==X||s.index!==V}function _(x,P,O,V){const W={},Q=P.attributes;let X=0;const q=O.getAttributes();for(const G in q)if(q[G].location>=0){let R=Q[G];R===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(R=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(R=x.instanceColor));const _e={};_e.attribute=R,R&&R.data&&(_e.data=R.data),W[G]=_e,X++}s.attributes=W,s.attributesNum=X,s.index=V}function v(){const x=s.newAttributes;for(let P=0,O=x.length;P<O;P++)x[P]=0}function g(x){m(x,0)}function m(x,P){const O=s.newAttributes,V=s.enabledAttributes,W=s.attributeDivisors;O[x]=1,V[x]===0&&(i.enableVertexAttribArray(x),V[x]=1),W[x]!==P&&(i.vertexAttribDivisor(x,P),W[x]=P)}function A(){const x=s.newAttributes,P=s.enabledAttributes;for(let O=0,V=P.length;O<V;O++)P[O]!==x[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function w(x,P,O,V,W,Q,X){X===!0?i.vertexAttribIPointer(x,P,O,W,Q):i.vertexAttribPointer(x,P,O,V,W,Q)}function b(x,P,O,V){v();const W=V.attributes,Q=O.getAttributes(),X=P.defaultAttributeValues;for(const q in Q){const G=Q[q];if(G.location>=0){let ue=W[q];if(ue===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(ue=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(ue=x.instanceColor)),ue!==void 0){const R=ue.normalized,_e=ue.itemSize,Ge=e.get(ue);if(Ge===void 0)continue;const Ye=Ge.buffer,K=Ge.type,se=Ge.bytesPerElement,ve=K===i.INT||K===i.UNSIGNED_INT||ue.gpuType===Vc;if(ue.isInterleavedBufferAttribute){const he=ue.data,Te=he.stride,Ae=ue.offset;if(he.isInstancedInterleavedBuffer){for(let We=0;We<G.locationSize;We++)m(G.location+We,he.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let We=0;We<G.locationSize;We++)g(G.location+We);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let We=0;We<G.locationSize;We++)w(G.location+We,_e/G.locationSize,K,R,Te*se,(Ae+_e/G.locationSize*We)*se,ve)}else{if(ue.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)m(G.location+he,ue.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let he=0;he<G.locationSize;he++)g(G.location+he);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let he=0;he<G.locationSize;he++)w(G.location+he,_e/G.locationSize,K,R,_e*se,_e/G.locationSize*he*se,ve)}}else if(X!==void 0){const R=X[q];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(G.location,R);break;case 3:i.vertexAttrib3fv(G.location,R);break;case 4:i.vertexAttrib4fv(G.location,R);break;default:i.vertexAttrib1fv(G.location,R)}}}}A()}function k(){I();for(const x in n){const P=n[x];for(const O in P){const V=P[O];for(const W in V)h(V[W].object),delete V[W];delete P[O]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const O in P){const V=P[O];for(const W in V)h(V[W].object),delete V[W];delete P[O]}delete n[x.id]}function E(x){for(const P in n){const O=n[P];if(O[x.id]===void 0)continue;const V=O[x.id];for(const W in V)h(V[W].object),delete V[W];delete O[x.id]}}function I(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:k,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:A}}function b2(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let _=0;_<d;_++)f+=h[_];t.update(f,n,1)}function c(l,h,d,p){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<l.length;_++)a(l[_],h[_],p[_]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,d);let _=0;for(let v=0;v<d;v++)_+=h[v];for(let v=0;v<p.length;v++)t.update(_,n,p[v])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function T2(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==Un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const E=C===ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ii&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Qn&&!E)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=f>0,k=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:m,maxVaryings:A,maxFragmentUniforms:w,vertexTextures:b,maxSamples:k}}function A2(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Di,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||n!==0||r;return r=p,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,f){const _=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!r||_===null||_.length===0||s&&!g)s?h(null):l();else{const A=s?0:n,w=A*4;let b=m.clippingState||null;c.value=b,b=h(_,p,w,f);for(let k=0;k!==w;++k)b[k]=t[k];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,p,f,_){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,_!==!0||g===null){const m=f+v*4,A=p.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,b=f;w!==v;++w,b+=4)a.copy(d[w]).applyMatrix4(A,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function C2(i){let e=new WeakMap;function t(a,o){return o===Xo?a.mapping=Dr:o===qo&&(a.mapping=Ur),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Xo||o===qo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new km(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class R2 extends Dh{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Tr=4,uu=[.125,.215,.35,.446,.526,.582],Oi=20,Eo=new R2,du=new Ze;let bo=null,To=0,Ao=0,Co=!1;const Ui=(1+Math.sqrt(5))/2,vr=1/Ui,hu=[new j(-Ui,vr,0),new j(Ui,vr,0),new j(-vr,0,Ui),new j(vr,0,Ui),new j(0,Ui,-vr),new j(0,Ui,vr),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)];class fu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){bo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bo,To,Ao),this._renderer.xr.enabled=Co,e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Dr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:ys,format:Un,colorSpace:bi,depthBuffer:!1},r=pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P2(s)),this._blurMaterial=L2(s,e,t)}return r}_compileMaterial(e){const t=new ti(this._lodPlanes[0],e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,n,r){const o=new Tn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(du),h.toneMapping=Mi,h.autoClear=!1;const f=new Ph({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),_=new ti(new bs,f);let v=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(du),v=!0);for(let m=0;m<6;m++){const A=m%3;A===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):A===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const w=this._cubeSize;aa(r,A*w,m>2?w:0,w,w),h.setRenderTarget(r),v&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Dr||e.mapping===Ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ti(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;aa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Eo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=hu[(r-s-1)%hu.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ti(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),v=s/_,g=isFinite(s)?1+Math.floor(h*v):Oi;g>Oi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);const m=[];let A=0;for(let E=0;E<Oi;++E){const I=E/v,S=Math.exp(-I*I/2);m.push(S),E===0?A+=S:E<g&&(A+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/A;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:w}=this;p.dTheta.value=_,p.mipInt.value=w-n;const b=this._sizeLods[r],k=3*b*(r>w-Tr?r-w+Tr:0),C=4*(this._cubeSize-b);aa(t,k,C,3*b,2*b),c.setRenderTarget(t),c.render(d,Eo)}}function P2(i){const e=[],t=[],n=[];let r=i;const s=i-Tr+1+uu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>i-Tr?c=uu[a-i+Tr-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,_=6,v=3,g=2,m=1,A=new Float32Array(v*_*f),w=new Float32Array(g*_*f),b=new Float32Array(m*_*f);for(let C=0;C<f;C++){const E=C%3*2/3-1,I=C>2?0:-1,S=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];A.set(S,v*_*C),w.set(p,g*_*C);const x=[C,C,C,C,C,C];b.set(x,m*_*C)}const k=new ai;k.setAttribute("position",new Bt(A,v)),k.setAttribute("uv",new Bt(w,g)),k.setAttribute("faceIndex",new Bt(b,m)),e.push(k),r>Tr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pu(i,e,t){const n=new $i(i,e,t);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function L2(i,e,t){const n=new Float32Array(Oi),r=new j(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function mu(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function gu(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function N2(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Xo||c===qo,h=c===Dr||c===Ur;if(l||h){let d=e.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new fu(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new fu(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function I2(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&hs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function D2(i,e,t,n){const r={},s=new WeakMap;function a(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);for(const _ in p.morphAttributes){const v=p.morphAttributes[_];for(let g=0,m=v.length;g<m;g++)e.remove(v[g])}p.removeEventListener("dispose",a),delete r[p.id];const f=s.get(p);f&&(e.remove(f),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(d,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function c(d){const p=d.attributes;for(const _ in p)e.update(p[_],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const _ in f){const v=f[_];for(let g=0,m=v.length;g<m;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(d){const p=[],f=d.index,_=d.attributes.position;let v=0;if(f!==null){const A=f.array;v=f.version;for(let w=0,b=A.length;w<b;w+=3){const k=A[w+0],C=A[w+1],E=A[w+2];p.push(k,C,C,E,E,k)}}else if(_!==void 0){const A=_.array;v=_.version;for(let w=0,b=A.length/3-1;w<b;w+=3){const k=w+0,C=w+1,E=w+2;p.push(k,C,C,E,E,k)}}else return;const g=new(Eh(p)?Nh:Lh)(p,1);g.version=v;const m=s.get(d);m&&e.remove(m),s.set(d,g)}function h(d){const p=s.get(d);if(p){const f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function U2(i,e,t){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,f){i.drawElements(n,f,s,p*a),t.update(f,n,1)}function l(p,f,_){_!==0&&(i.drawElementsInstanced(n,f,s,p*a,_),t.update(f,n,_))}function h(p,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,_);let g=0;for(let m=0;m<_;m++)g+=f[m];t.update(g,n,1)}function d(p,f,_,v){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)l(p[m]/a,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,p,0,v,0,_);let m=0;for(let A=0;A<_;A++)m+=f[A];for(let A=0;A<v.length;A++)t.update(m,n,v[A])}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function F2(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function O2(i,e,t){const n=new WeakMap,r=new jt;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let p=n.get(o);if(p===void 0||p.count!==d){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let b=o.attributes.position.count*w,k=1;b>e.maxTextureSize&&(k=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const C=new Float32Array(b*k*4*d),E=new Th(C,b,k,d);E.type=Qn,E.needsUpdate=!0;const I=w*4;for(let x=0;x<d;x++){const P=g[x],O=m[x],V=A[x],W=b*k*4*x;for(let Q=0;Q<P.count;Q++){const X=Q*I;f===!0&&(r.fromBufferAttribute(P,Q),C[W+X+0]=r.x,C[W+X+1]=r.y,C[W+X+2]=r.z,C[W+X+3]=0),_===!0&&(r.fromBufferAttribute(O,Q),C[W+X+4]=r.x,C[W+X+5]=r.y,C[W+X+6]=r.z,C[W+X+7]=0),v===!0&&(r.fromBufferAttribute(V,Q),C[W+X+8]=r.x,C[W+X+9]=r.y,C[W+X+10]=r.z,C[W+X+11]=V.itemSize===4?r.w:1)}}p={count:d,texture:E,size:new ft(b,k)},n.set(o,p),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function B2(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return d}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}class Bh extends hn{constructor(e,t,n,r,s,a,o,c,l,h=Lr){if(h!==Lr&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Lr&&(n=Ki),n===void 0&&h===Or&&(n=Fr),super(null,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:An,this.minFilter=c!==void 0?c:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const kh=new hn,_u=new Bh(1,1),zh=new Th,Vh=new wm,Hh=new Uh,vu=[],xu=[],yu=new Float32Array(16),Mu=new Float32Array(9),Su=new Float32Array(4);function zr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=vu[r];if(s===void 0&&(s=new Float32Array(r),vu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ha(i,e){let t=xu[e];t===void 0&&(t=new Int32Array(e),xu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function k2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function z2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function V2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function H2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function G2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Su.set(n),i.uniformMatrix2fv(this.addr,!1,Su),Vt(t,n)}}function W2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),Vt(t,n)}}function j2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(zt(t,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,!1,yu),Vt(t,n)}}function X2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function q2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Y2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function K2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function $2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Z2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function J2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Q2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function e_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(_u.compareFunction=wh,s=_u):s=kh,t.setTexture2D(e||s,r)}function t_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Vh,r)}function n_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Hh,r)}function i_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||zh,r)}function r_(i){switch(i){case 5126:return k2;case 35664:return z2;case 35665:return V2;case 35666:return H2;case 35674:return G2;case 35675:return W2;case 35676:return j2;case 5124:case 35670:return X2;case 35667:case 35671:return q2;case 35668:case 35672:return Y2;case 35669:case 35673:return K2;case 5125:return $2;case 36294:return Z2;case 36295:return J2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function s_(i,e){i.uniform1fv(this.addr,e)}function a_(i,e){const t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function o_(i,e){const t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function c_(i,e){const t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function l_(i,e){const t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u_(i,e){const t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d_(i,e){const t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h_(i,e){i.uniform1iv(this.addr,e)}function f_(i,e){i.uniform2iv(this.addr,e)}function p_(i,e){i.uniform3iv(this.addr,e)}function m_(i,e){i.uniform4iv(this.addr,e)}function g_(i,e){i.uniform1uiv(this.addr,e)}function __(i,e){i.uniform2uiv(this.addr,e)}function v_(i,e){i.uniform3uiv(this.addr,e)}function x_(i,e){i.uniform4uiv(this.addr,e)}function y_(i,e,t){const n=this.cache,r=e.length,s=Ha(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||kh,s[a])}function M_(i,e,t){const n=this.cache,r=e.length,s=Ha(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Vh,s[a])}function S_(i,e,t){const n=this.cache,r=e.length,s=Ha(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Hh,s[a])}function w_(i,e,t){const n=this.cache,r=e.length,s=Ha(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||zh,s[a])}function E_(i){switch(i){case 5126:return s_;case 35664:return a_;case 35665:return o_;case 35666:return c_;case 35674:return l_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return h_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return __;case 36295:return v_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return w_}}class b_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r_(t.type)}}class T_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E_(t.type)}}class A_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function wu(i,e){i.seq.push(e),i.map[e.id]=e}function C_(i,e,t){const n=i.name,r=n.length;for(Ro.lastIndex=0;;){const s=Ro.exec(n),a=Ro.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){wu(t,l===void 0?new b_(o,i,e):new T_(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new A_(o),wu(t,d)),t=d}}}class Sa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);C_(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Eu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const R_=37297;let P_=0;function L_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function N_(i){const e=_t.getPrimaries(_t.workingColorSpace),t=_t.getPrimaries(i);let n;switch(e===t?n="":e===Na&&t===La?n="LinearDisplayP3ToLinearSRGB":e===La&&t===Na&&(n="LinearSRGBToLinearDisplayP3"),i){case bi:case ka:return[n,"LinearTransferOETF"];case On:case qc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function bu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+L_(i.getShaderSource(e),a)}else return r}function I_(i,e){const t=N_(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function D_(i,e){let t;switch(e){case $p:t="Linear";break;case Zp:t="Reinhard";break;case Jp:t="Cineon";break;case Qp:t="ACESFilmic";break;case tm:t="AgX";break;case nm:t="Neutral";break;case em:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oa=new j;function U_(){_t.getLuminanceCoefficients(oa);const i=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function O_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ns(i){return i!==""}function Tu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Au(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const k_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(i){return i.replace(k_,V_)}const z_=new Map;function V_(i,e){let t=Qe[e];if(t===void 0){const n=z_.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wc(t)}const H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(H_,G_)}function G_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ru(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function W_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function j_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Dr:case Ur:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function X_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ur:e="ENVMAP_MODE_REFRACTION";break}return e}function q_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Yp:e="ENVMAP_BLENDING_MIX";break;case Kp:e="ENVMAP_BLENDING_ADD";break}return e}function Y_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function K_(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=W_(t),l=j_(t),h=X_(t),d=q_(t),p=Y_(t),f=F_(t),_=O_(s),v=r.createProgram();let g,m,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ns).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ns).join(`
`),m.length>0&&(m+=`
`)):(g=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),m=[Ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Mi?D_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),U_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ns).join(`
`)),a=wc(a),a=Tu(a,t),a=Au(a,t),o=wc(o),o=Tu(o,t),o=Au(o,t),a=Cu(a),o=Cu(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=A+g+a,b=A+m+o,k=Eu(r,r.VERTEX_SHADER,w),C=Eu(r,r.FRAGMENT_SHADER,b);r.attachShader(v,k),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(P){if(i.debug.checkShaderErrors){const O=r.getProgramInfoLog(v).trim(),V=r.getShaderInfoLog(k).trim(),W=r.getShaderInfoLog(C).trim();let Q=!0,X=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,k,C);else{const q=bu(r,k,"vertex"),G=bu(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+q+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||W==="")&&(X=!1);X&&(P.diagnostics={runnable:Q,programLog:O,vertexShader:{log:V,prefix:g},fragmentShader:{log:W,prefix:m}})}r.deleteShader(k),r.deleteShader(C),I=new Sa(r,v),S=B_(r,v)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(v,R_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=k,this.fragmentShader=C,this}let $_=0;class Z_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new J_(e),t.set(e,n)),n}}class J_{constructor(e){this.id=$_++,this.code=e,this.usedTimes=0}}function Q_(i,e,t,n,r,s,a){const o=new Ch,c=new Z_,l=new Set,h=[],d=r.logarithmicDepthBuffer,p=r.vertexTextures;let f=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,x,P,O,V){const W=O.fog,Q=V.geometry,X=S.isMeshStandardMaterial?O.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),G=q&&q.mapping===Ba?q.image.height:null,ue=_[S.type];S.precision!==null&&(f=r.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const R=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,_e=R!==void 0?R.length:0;let Ge=0;Q.morphAttributes.position!==void 0&&(Ge=1),Q.morphAttributes.normal!==void 0&&(Ge=2),Q.morphAttributes.color!==void 0&&(Ge=3);let Ye,K,se,ve;if(ue){const at=Bn[ue];Ye=at.vertexShader,K=at.fragmentShader}else Ye=S.vertexShader,K=S.fragmentShader,c.update(S),se=c.getVertexShaderID(S),ve=c.getFragmentShaderID(S);const he=i.getRenderTarget(),Te=V.isInstancedMesh===!0,Ae=V.isBatchedMesh===!0,We=!!S.map,$e=!!S.matcap,L=!!q,ae=!!S.aoMap,de=!!S.lightMap,me=!!S.bumpMap,re=!!S.normalMap,N=!!S.displacementMap,Z=!!S.emissiveMap,ie=!!S.metalnessMap,T=!!S.roughnessMap,y=S.anisotropy>0,B=S.clearcoat>0,Y=S.dispersion>0,ne=S.iridescence>0,$=S.sheen>0,Pe=S.transmission>0,le=y&&!!S.anisotropyMap,fe=B&&!!S.clearcoatMap,De=B&&!!S.clearcoatNormalMap,ce=B&&!!S.clearcoatRoughnessMap,Me=ne&&!!S.iridescenceMap,Ie=ne&&!!S.iridescenceThicknessMap,Ue=$&&!!S.sheenColorMap,xe=$&&!!S.sheenRoughnessMap,Ve=!!S.specularMap,je=!!S.specularColorMap,ct=!!S.specularIntensityMap,D=Pe&&!!S.transmissionMap,J=Pe&&!!S.thicknessMap,ee=!!S.gradientMap,te=!!S.alphaMap,pe=S.alphaTest>0,Fe=!!S.alphaHash,Ke=!!S.extensions;let St=Mi;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(St=i.toneMapping);const wt={shaderID:ue,shaderType:S.type,shaderName:S.name,vertexShader:Ye,fragmentShader:K,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:ve,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&V._colorsTexture!==null,instancing:Te,instancingColor:Te&&V.instanceColor!==null,instancingMorph:Te&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:bi,alphaToCoverage:!!S.alphaToCoverage,map:We,matcap:$e,envMap:L,envMapMode:L&&q.mapping,envMapCubeUVHeight:G,aoMap:ae,lightMap:de,bumpMap:me,normalMap:re,displacementMap:p&&N,emissiveMap:Z,normalMapObjectSpace:re&&S.normalMapType===om,normalMapTangentSpace:re&&S.normalMapType===am,metalnessMap:ie,roughnessMap:T,anisotropy:y,anisotropyMap:le,clearcoat:B,clearcoatMap:fe,clearcoatNormalMap:De,clearcoatRoughnessMap:ce,dispersion:Y,iridescence:ne,iridescenceMap:Me,iridescenceThicknessMap:Ie,sheen:$,sheenColorMap:Ue,sheenRoughnessMap:xe,specularMap:Ve,specularColorMap:je,specularIntensityMap:ct,transmission:Pe,transmissionMap:D,thicknessMap:J,gradientMap:ee,opaque:S.transparent===!1&&S.blending===Wi&&S.alphaToCoverage===!1,alphaMap:te,alphaTest:pe,alphaHash:Fe,combine:S.combine,mapUv:We&&v(S.map.channel),aoMapUv:ae&&v(S.aoMap.channel),lightMapUv:de&&v(S.lightMap.channel),bumpMapUv:me&&v(S.bumpMap.channel),normalMapUv:re&&v(S.normalMap.channel),displacementMapUv:N&&v(S.displacementMap.channel),emissiveMapUv:Z&&v(S.emissiveMap.channel),metalnessMapUv:ie&&v(S.metalnessMap.channel),roughnessMapUv:T&&v(S.roughnessMap.channel),anisotropyMapUv:le&&v(S.anisotropyMap.channel),clearcoatMapUv:fe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:De&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(S.sheenRoughnessMap.channel),specularMapUv:Ve&&v(S.specularMap.channel),specularColorMapUv:je&&v(S.specularColorMap.channel),specularIntensityMapUv:ct&&v(S.specularIntensityMap.channel),transmissionMapUv:D&&v(S.transmissionMap.channel),thicknessMapUv:J&&v(S.thicknessMap.channel),alphaMapUv:te&&v(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(re||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(We||te),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ge,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:We&&S.map.isVideoTexture===!0&&_t.getTransfer(S.map.colorSpace)===At,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zn,flipSided:S.side===dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ke&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&S.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function m(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)x.push(P),x.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(A(x,S),w(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function A(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function w(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.skinning&&o.enable(4),x.morphTargets&&o.enable(5),x.morphNormals&&o.enable(6),x.morphColors&&o.enable(7),x.premultipliedAlpha&&o.enable(8),x.shadowMapEnabled&&o.enable(9),x.doubleSided&&o.enable(10),x.flipSided&&o.enable(11),x.useDepthPacking&&o.enable(12),x.dithering&&o.enable(13),x.transmission&&o.enable(14),x.sheen&&o.enable(15),x.opaque&&o.enable(16),x.pointsUvs&&o.enable(17),x.decodeVideoTexture&&o.enable(18),x.alphaToCoverage&&o.enable(19),S.push(o.mask)}function b(S){const x=_[S.type];let P;if(x){const O=Bn[x];P=Um.clone(O.uniforms)}else P=S.uniforms;return P}function k(S,x){let P;for(let O=0,V=h.length;O<V;O++){const W=h[O];if(W.cacheKey===x){P=W,++P.usedTimes;break}}return P===void 0&&(P=new K_(i,x,S,s),h.push(P)),P}function C(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function E(S){c.remove(S)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:k,releaseProgram:C,releaseShaderCache:E,programs:h,dispose:I}}function ev(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lu(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,p,f,_,v,g){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:p,material:f,groupOrder:_,renderOrder:d.renderOrder,z:v,group:g},i[e]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=f,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=v,m.group=g),e++,m}function o(d,p,f,_,v,g){const m=a(d,p,f,_,v,g);f.transmission>0?n.push(m):f.transparent===!0?r.push(m):t.push(m)}function c(d,p,f,_,v,g){const m=a(d,p,f,_,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function l(d,p){t.length>1&&t.sort(d||tv),n.length>1&&n.sort(p||Pu),r.length>1&&r.sort(p||Pu)}function h(){for(let d=e,p=i.length;d<p;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function nv(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Lu,i.set(n,[a])):r>=s.length?(a=new Lu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function iv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new Ze};break;case"SpotLight":t={position:new j,direction:new j,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function rv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let sv=0;function av(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ov(i){const e=new iv,t=rv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);const r=new j,s=new Dt,a=new Dt;function o(l){let h=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,_=0,v=0,g=0,m=0,A=0,w=0,b=0,k=0,C=0,E=0;l.sort(av);for(let S=0,x=l.length;S<x;S++){const P=l[S],O=P.color,V=P.intensity,W=P.distance,Q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*V,d+=O.g*V,p+=O.b*V;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],V);E++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,G=t.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=Q,n.directionalShadowMatrix[f]=P.shadow.matrix,A++}n.directional[f]=X,f++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(O).multiplyScalar(V),X.distance=W,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[v]=X;const q=P.shadow;if(P.map&&(n.spotLightMap[k]=P.map,k++,q.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=q.matrix,P.castShadow){const G=t.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=Q,b++}v++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(O).multiplyScalar(V),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=X,g++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const q=P.shadow,G=t.get(P);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=Q,n.pointShadowMatrix[_]=P.shadow.matrix,w++}n.point[_]=X,_++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(V),X.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[m]=X,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;const I=n.hash;(I.directionalLength!==f||I.pointLength!==_||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==A||I.numPointShadows!==w||I.numSpotShadows!==b||I.numSpotMaps!==k||I.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+k-C,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,I.directionalLength=f,I.pointLength=_,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=A,I.numPointShadows=w,I.numSpotShadows=b,I.numSpotMaps=k,I.numLightProbes=E,n.version=sv++)}function c(l,h){let d=0,p=0,f=0,_=0,v=0;const g=h.matrixWorldInverse;for(let m=0,A=l.length;m<A;m++){const w=l[m];if(w.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),d++}else if(w.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),f++}else if(w.isRectAreaLight){const b=n.rectArea[_];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),a.identity(),s.copy(w.matrixWorld),s.premultiply(g),a.extractRotation(s),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){const b=n.point[p];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function Nu(i){const e=new ov(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function cv(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Nu(i),e.set(r,[o])):s>=a.length?(o=new Nu(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class lv extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uv extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`;function fv(i,e,t){let n=new Fh;const r=new ft,s=new ft,a=new jt,o=new lv({depthPacking:sm}),c=new uv,l={},h=t.maxTextureSize,d={[wi]:dn,[dn]:wi,[Zn]:Zn},p=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:dv,fragmentShader:hv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const _=new ai;_.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ti(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let m=this.type;this.render=function(C,E,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(yi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=m!==Kn&&this.type===Kn,W=m===Kn&&this.type!==Kn;for(let Q=0,X=C.length;Q<X;Q++){const q=C[Q],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ue=G.getFrameExtents();if(r.multiply(ue),s.copy(G.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ue.x),r.x=s.x*ue.x,G.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ue.y),r.y=s.y*ue.y,G.mapSize.y=s.y)),G.map===null||V===!0||W===!0){const _e=this.type!==Kn?{minFilter:An,magFilter:An}:{};G.map!==null&&G.map.dispose(),G.map=new $i(r.x,r.y,_e),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const R=G.getViewportCount();for(let _e=0;_e<R;_e++){const Ge=G.getViewport(_e);a.set(s.x*Ge.x,s.y*Ge.y,s.x*Ge.z,s.y*Ge.w),O.viewport(a),G.updateMatrices(q,_e),n=G.getFrustum(),b(E,I,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Kn&&A(G,I),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,x,P)};function A(C,E){const I=e.update(v);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new $i(r.x,r.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(E,null,I,p,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(E,null,I,f,v,null)}function w(C,E,I,S){let x=null;const P=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)x=P;else if(x=I.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const O=x.uuid,V=E.uuid;let W=l[O];W===void 0&&(W={},l[O]=W);let Q=W[V];Q===void 0&&(Q=x.clone(),W[V]=Q,E.addEventListener("dispose",k)),x=Q}if(x.visible=E.visible,x.wireframe=E.wireframe,S===Kn?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:d[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const O=i.properties.get(x);O.light=I}return x}function b(C,E,I,S,x){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===Kn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const V=e.update(C),W=C.material;if(Array.isArray(W)){const Q=V.groups;for(let X=0,q=Q.length;X<q;X++){const G=Q[X],ue=W[G.materialIndex];if(ue&&ue.visible){const R=w(C,ue,S,x);C.onBeforeShadow(i,C,E,I,V,R,G),i.renderBufferDirect(I,null,V,R,C,G),C.onAfterShadow(i,C,E,I,V,R,G)}}}else if(W.visible){const Q=w(C,W,S,x);C.onBeforeShadow(i,C,E,I,V,Q,null),i.renderBufferDirect(I,null,V,Q,C,null),C.onAfterShadow(i,C,E,I,V,Q,null)}}const O=C.children;for(let V=0,W=O.length;V<W;V++)b(O[V],E,I,S,x)}function k(C){C.target.removeEventListener("dispose",k);for(const I in l){const S=l[I],x=C.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}function pv(i){function e(){let D=!1;const J=new jt;let ee=null;const te=new jt(0,0,0,0);return{setMask:function(pe){ee!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),ee=pe)},setLocked:function(pe){D=pe},setClear:function(pe,Fe,Ke,St,wt){wt===!0&&(pe*=St,Fe*=St,Ke*=St),J.set(pe,Fe,Ke,St),te.equals(J)===!1&&(i.clearColor(pe,Fe,Ke,St),te.copy(J))},reset:function(){D=!1,ee=null,te.set(-1,0,0,0)}}}function t(){let D=!1,J=null,ee=null,te=null;return{setTest:function(pe){pe?ve(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(pe){J!==pe&&!D&&(i.depthMask(pe),J=pe)},setFunc:function(pe){if(ee!==pe){switch(pe){case Vp:i.depthFunc(i.NEVER);break;case Hp:i.depthFunc(i.ALWAYS);break;case Gp:i.depthFunc(i.LESS);break;case Ra:i.depthFunc(i.LEQUAL);break;case Wp:i.depthFunc(i.EQUAL);break;case jp:i.depthFunc(i.GEQUAL);break;case Xp:i.depthFunc(i.GREATER);break;case qp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=pe}},setLocked:function(pe){D=pe},setClear:function(pe){te!==pe&&(i.clearDepth(pe),te=pe)},reset:function(){D=!1,J=null,ee=null,te=null}}}function n(){let D=!1,J=null,ee=null,te=null,pe=null,Fe=null,Ke=null,St=null,wt=null;return{setTest:function(at){D||(at?ve(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(at){J!==at&&!D&&(i.stencilMask(at),J=at)},setFunc:function(at,He,Oe){(ee!==at||te!==He||pe!==Oe)&&(i.stencilFunc(at,He,Oe),ee=at,te=He,pe=Oe)},setOp:function(at,He,Oe){(Fe!==at||Ke!==He||St!==Oe)&&(i.stencilOp(at,He,Oe),Fe=at,Ke=He,St=Oe)},setLocked:function(at){D=at},setClear:function(at){wt!==at&&(i.clearStencil(at),wt=at)},reset:function(){D=!1,J=null,ee=null,te=null,pe=null,Fe=null,Ke=null,St=null,wt=null}}}const r=new e,s=new t,a=new n,o=new WeakMap,c=new WeakMap;let l={},h={},d=new WeakMap,p=[],f=null,_=!1,v=null,g=null,m=null,A=null,w=null,b=null,k=null,C=new Ze(0,0,0),E=0,I=!1,S=null,x=null,P=null,O=null,V=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,X=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(q)[1]),Q=X>=1):q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Q=X>=2);let G=null,ue={};const R=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),Ge=new jt().fromArray(R),Ye=new jt().fromArray(_e);function K(D,J,ee,te){const pe=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(D,Fe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<ee;Ke++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(J+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return Fe}const se={};se[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),s.setFunc(Ra),me(!1),re(Bl),ve(i.CULL_FACE),ae(yi);function ve(D){l[D]!==!0&&(i.enable(D),l[D]=!0)}function he(D){l[D]!==!1&&(i.disable(D),l[D]=!1)}function Te(D,J){return h[D]!==J?(i.bindFramebuffer(D,J),h[D]=J,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=J),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Ae(D,J){let ee=p,te=!1;if(D){ee=d.get(J),ee===void 0&&(ee=[],d.set(J,ee));const pe=D.textures;if(ee.length!==pe.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,Ke=pe.length;Fe<Ke;Fe++)ee[Fe]=i.COLOR_ATTACHMENT0+Fe;ee.length=pe.length,te=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,te=!0);te&&i.drawBuffers(ee)}function We(D){return f!==D?(i.useProgram(D),f=D,!0):!1}const $e={[Fi]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};$e[Tp]=i.MIN,$e[Ap]=i.MAX;const L={[Cp]:i.ZERO,[Rp]:i.ONE,[Pp]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[Fp]:i.SRC_ALPHA_SATURATE,[Dp]:i.DST_COLOR,[Np]:i.DST_ALPHA,[Lp]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[Up]:i.ONE_MINUS_DST_COLOR,[Ip]:i.ONE_MINUS_DST_ALPHA,[Op]:i.CONSTANT_COLOR,[Bp]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(D,J,ee,te,pe,Fe,Ke,St,wt,at){if(D===yi){_===!0&&(he(i.BLEND),_=!1);return}if(_===!1&&(ve(i.BLEND),_=!0),D!==wp){if(D!==v||at!==I){if((g!==Fi||w!==Fi)&&(i.blendEquation(i.FUNC_ADD),g=Fi,w=Fi),at)switch(D){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}m=null,A=null,b=null,k=null,C.set(0,0,0),E=0,v=D,I=at}return}pe=pe||J,Fe=Fe||ee,Ke=Ke||te,(J!==g||pe!==w)&&(i.blendEquationSeparate($e[J],$e[pe]),g=J,w=pe),(ee!==m||te!==A||Fe!==b||Ke!==k)&&(i.blendFuncSeparate(L[ee],L[te],L[Fe],L[Ke]),m=ee,A=te,b=Fe,k=Ke),(St.equals(C)===!1||wt!==E)&&(i.blendColor(St.r,St.g,St.b,wt),C.copy(St),E=wt),v=D,I=!1}function de(D,J){D.side===Zn?he(i.CULL_FACE):ve(i.CULL_FACE);let ee=D.side===dn;J&&(ee=!ee),me(ee),D.blending===Wi&&D.transparent===!1?ae(yi):ae(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),r.setMask(D.colorWrite);const te=D.stencilWrite;a.setTest(te),te&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Z(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function re(D){D!==yp?(ve(i.CULL_FACE),D!==x&&(D===Bl?i.cullFace(i.BACK):D===Mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),x=D}function N(D){D!==P&&(Q&&i.lineWidth(D),P=D)}function Z(D,J,ee){D?(ve(i.POLYGON_OFFSET_FILL),(O!==J||V!==ee)&&(i.polygonOffset(J,ee),O=J,V=ee)):he(i.POLYGON_OFFSET_FILL)}function ie(D){D?ve(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function T(D){D===void 0&&(D=i.TEXTURE0+W-1),G!==D&&(i.activeTexture(D),G=D)}function y(D,J,ee){ee===void 0&&(G===null?ee=i.TEXTURE0+W-1:ee=G);let te=ue[ee];te===void 0&&(te={type:void 0,texture:void 0},ue[ee]=te),(te.type!==D||te.texture!==J)&&(G!==ee&&(i.activeTexture(ee),G=ee),i.bindTexture(D,J||se[D]),te.type=D,te.texture=J)}function B(){const D=ue[G];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(D){Ge.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ge.copy(D))}function xe(D){Ye.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ye.copy(D))}function Ve(D,J){let ee=c.get(J);ee===void 0&&(ee=new WeakMap,c.set(J,ee));let te=ee.get(D);te===void 0&&(te=i.getUniformBlockIndex(J,D.name),ee.set(D,te))}function je(D,J){const te=c.get(J).get(D);o.get(J)!==te&&(i.uniformBlockBinding(J,te,D.__bindingPointIndex),o.set(J,te))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},G=null,ue={},h={},d=new WeakMap,p=[],f=null,_=!1,v=null,g=null,m=null,A=null,w=null,b=null,k=null,C=new Ze(0,0,0),E=0,I=!1,S=null,x=null,P=null,O=null,V=null,Ge.set(0,0,i.canvas.width,i.canvas.height),Ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:ve,disable:he,bindFramebuffer:Te,drawBuffers:Ae,useProgram:We,setBlending:ae,setMaterial:de,setFlipSided:me,setCullFace:re,setLineWidth:N,setPolygonOffset:Z,setScissorTest:ie,activeTexture:T,bindTexture:y,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:ne,texImage2D:Me,texImage3D:Ie,updateUBOMapping:Ve,uniformBlockBinding:je,texStorage2D:De,texStorage3D:ce,texSubImage2D:$,texSubImage3D:Pe,compressedTexSubImage2D:le,compressedTexSubImage3D:fe,scissor:Ue,viewport:xe,reset:ct}}function Iu(i,e,t,n){const r=mv(n);switch(t){case gh:return i*e;case vh:return i*e;case xh:return i*e*2;case yh:return i*e/r.components*r.byteLength;case Wc:return i*e/r.components*r.byteLength;case Mh:return i*e*2/r.components*r.byteLength;case jc:return i*e*2/r.components*r.byteLength;case _h:return i*e*3/r.components*r.byteLength;case Un:return i*e*4/r.components*r.byteLength;case Xc:return i*e*4/r.components*r.byteLength;case _a:case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xa:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Qo:return Math.max(i,16)*Math.max(e,8)/4;case $o:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ma:case _c:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sh:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mv(i){switch(i){case ii:case fh:return{byteLength:1,components:1};case vs:case ph:case ys:return{byteLength:2,components:1};case Hc:case Gc:return{byteLength:2,components:4};case Ki:case Vc:case Qn:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gv(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,y){return f?new OffscreenCanvas(T,y):Da("canvas")}function v(T,y,B){let Y=1;const ne=ie(T);if((ne.width>B||ne.height>B)&&(Y=B/Math.max(ne.width,ne.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(Y*ne.width),Pe=Math.floor(Y*ne.height);d===void 0&&(d=_($,Pe));const le=y?_($,Pe):d;return le.width=$,le.height=Pe,le.getContext("2d").drawImage(T,0,0,$,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+$+"x"+Pe+")."),le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function g(T){return T.generateMipmaps&&T.minFilter!==An&&T.minFilter!==Dn}function m(T){i.generateMipmap(T)}function A(T,y,B,Y,ne=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=y;if(y===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),y===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),y===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),y===i.RGBA){const Pe=ne?Pa:_t.getTransfer(Y);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=Pe===At?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function w(T,y){let B;return T?y===null||y===Ki||y===Fr?B=i.DEPTH24_STENCIL8:y===Qn?B=i.DEPTH32F_STENCIL8:y===vs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ki||y===Fr?B=i.DEPTH_COMPONENT24:y===Qn?B=i.DEPTH_COMPONENT32F:y===vs&&(B=i.DEPTH_COMPONENT16),B}function b(T,y){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==An&&T.minFilter!==Dn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function k(T){const y=T.target;y.removeEventListener("dispose",k),E(y),y.isVideoTexture&&h.delete(y)}function C(T){const y=T.target;y.removeEventListener("dispose",C),S(y)}function E(T){const y=n.get(T);if(y.__webglInit===void 0)return;const B=T.source,Y=p.get(B);if(Y){const ne=Y[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&I(T),Object.keys(Y).length===0&&p.delete(B)}n.remove(T)}function I(T){const y=n.get(T);i.deleteTexture(y.__webglTexture);const B=T.source,Y=p.get(B);delete Y[y.__cacheKey],a.memory.textures--}function S(T){const y=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let ne=0;ne<y.__webglFramebuffer[Y].length;ne++)i.deleteFramebuffer(y.__webglFramebuffer[Y][ne]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const B=T.textures;for(let Y=0,ne=B.length;Y<ne;Y++){const $=n.get(B[Y]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(B[Y])}n.remove(T)}let x=0;function P(){x=0}function O(){const T=x;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),x+=1,T}function V(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function W(T,y){const B=n.get(T);if(T.isVideoTexture&&N(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){const Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ye(B,T,y);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function Q(T,y){const B=n.get(T);if(T.version>0&&B.__version!==T.version){Ye(B,T,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function X(T,y){const B=n.get(T);if(T.version>0&&B.__version!==T.version){Ye(B,T,y);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function q(T,y){const B=n.get(T);if(T.version>0&&B.__version!==T.version){K(B,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}const G={[Yo]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},ue={[An]:i.NEAREST,[im]:i.NEAREST_MIPMAP_NEAREST,[zs]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},R={[cm]:i.NEVER,[pm]:i.ALWAYS,[lm]:i.LESS,[wh]:i.LEQUAL,[um]:i.EQUAL,[fm]:i.GEQUAL,[dm]:i.GREATER,[hm]:i.NOTEQUAL};function _e(T,y){if(y.type===Qn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Dn||y.magFilter===no||y.magFilter===zs||y.magFilter===zi||y.minFilter===Dn||y.minFilter===no||y.minFilter===zs||y.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,G[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,G[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,G[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ue[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ue[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,R[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===An||y.minFilter!==zs&&y.minFilter!==zi||y.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ge(T,y){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",k));const Y=y.source;let ne=p.get(Y);ne===void 0&&(ne={},p.set(Y,ne));const $=V(y);if($!==T.__cacheKey){ne[$]===void 0&&(ne[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ne[$].usedTimes++;const Pe=ne[T.__cacheKey];Pe!==void 0&&(ne[T.__cacheKey].usedTimes--,Pe.usedTimes===0&&I(y)),T.__cacheKey=$,T.__webglTexture=ne[$].texture}return B}function Ye(T,y,B){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);const ne=Ge(T,y),$=y.source;t.bindTexture(Y,T.__webglTexture,i.TEXTURE0+B);const Pe=n.get($);if($.version!==Pe.__version||ne===!0){t.activeTexture(i.TEXTURE0+B);const le=_t.getPrimaries(_t.workingColorSpace),fe=y.colorSpace===gi?null:_t.getPrimaries(y.colorSpace),De=y.colorSpace===gi||le===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ce=v(y.image,!1,r.maxTextureSize);ce=Z(y,ce);const Me=s.convert(y.format,y.colorSpace),Ie=s.convert(y.type);let Ue=A(y.internalFormat,Me,Ie,y.colorSpace,y.isVideoTexture);_e(Y,y);let xe;const Ve=y.mipmaps,je=y.isVideoTexture!==!0,ct=Pe.__version===void 0||ne===!0,D=$.dataReady,J=b(y,ce);if(y.isDepthTexture)Ue=w(y.format===Or,y.type),ct&&(je?t.texStorage2D(i.TEXTURE_2D,1,Ue,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,Me,Ie,null));else if(y.isDataTexture)if(Ve.length>0){je&&ct&&t.texStorage2D(i.TEXTURE_2D,J,Ue,Ve[0].width,Ve[0].height);for(let ee=0,te=Ve.length;ee<te;ee++)xe=Ve[ee],je?D&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,xe.width,xe.height,Me,Ie,xe.data):t.texImage2D(i.TEXTURE_2D,ee,Ue,xe.width,xe.height,0,Me,Ie,xe.data);y.generateMipmaps=!1}else je?(ct&&t.texStorage2D(i.TEXTURE_2D,J,Ue,ce.width,ce.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,Me,Ie,ce.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,Me,Ie,ce.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){je&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,Ue,Ve[0].width,Ve[0].height,ce.depth);for(let ee=0,te=Ve.length;ee<te;ee++)if(xe=Ve[ee],y.format!==Un)if(Me!==null)if(je){if(D)if(y.layerUpdates.size>0){const pe=Iu(xe.width,xe.height,y.format,y.type);for(const Fe of y.layerUpdates){const Ke=xe.data.subarray(Fe*pe/xe.data.BYTES_PER_ELEMENT,(Fe+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Fe,xe.width,xe.height,1,Me,Ke,0,0)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,xe.width,xe.height,ce.depth,Me,xe.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Ue,xe.width,xe.height,ce.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,xe.width,xe.height,ce.depth,Me,Ie,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Ue,xe.width,xe.height,ce.depth,0,Me,Ie,xe.data)}else{je&&ct&&t.texStorage2D(i.TEXTURE_2D,J,Ue,Ve[0].width,Ve[0].height);for(let ee=0,te=Ve.length;ee<te;ee++)xe=Ve[ee],y.format!==Un?Me!==null?je?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Ue,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?D&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,xe.width,xe.height,Me,Ie,xe.data):t.texImage2D(i.TEXTURE_2D,ee,Ue,xe.width,xe.height,0,Me,Ie,xe.data)}else if(y.isDataArrayTexture)if(je){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,Ue,ce.width,ce.height,ce.depth),D)if(y.layerUpdates.size>0){const ee=Iu(ce.width,ce.height,y.format,y.type);for(const te of y.layerUpdates){const pe=ce.data.subarray(te*ee/ce.data.BYTES_PER_ELEMENT,(te+1)*ee/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ce.width,ce.height,1,Me,Ie,pe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Me,Ie,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ce.width,ce.height,ce.depth,0,Me,Ie,ce.data);else if(y.isData3DTexture)je?(ct&&t.texStorage3D(i.TEXTURE_3D,J,Ue,ce.width,ce.height,ce.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Me,Ie,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ce.width,ce.height,ce.depth,0,Me,Ie,ce.data);else if(y.isFramebufferTexture){if(ct)if(je)t.texStorage2D(i.TEXTURE_2D,J,Ue,ce.width,ce.height);else{let ee=ce.width,te=ce.height;for(let pe=0;pe<J;pe++)t.texImage2D(i.TEXTURE_2D,pe,Ue,ee,te,0,Me,Ie,null),ee>>=1,te>>=1}}else if(Ve.length>0){if(je&&ct){const ee=ie(Ve[0]);t.texStorage2D(i.TEXTURE_2D,J,Ue,ee.width,ee.height)}for(let ee=0,te=Ve.length;ee<te;ee++)xe=Ve[ee],je?D&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Me,Ie,xe):t.texImage2D(i.TEXTURE_2D,ee,Ue,Me,Ie,xe);y.generateMipmaps=!1}else if(je){if(ct){const ee=ie(ce);t.texStorage2D(i.TEXTURE_2D,J,Ue,ee.width,ee.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ie,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ue,Me,Ie,ce);g(y)&&m(Y),Pe.__version=$.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function K(T,y,B){if(y.image.length!==6)return;const Y=Ge(T,y),ne=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);const $=n.get(ne);if(ne.version!==$.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);const Pe=_t.getPrimaries(_t.workingColorSpace),le=y.colorSpace===gi?null:_t.getPrimaries(y.colorSpace),fe=y.colorSpace===gi||Pe===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const De=y.isCompressedTexture||y.image[0].isCompressedTexture,ce=y.image[0]&&y.image[0].isDataTexture,Me=[];for(let te=0;te<6;te++)!De&&!ce?Me[te]=v(y.image[te],!0,r.maxCubemapSize):Me[te]=ce?y.image[te].image:y.image[te],Me[te]=Z(y,Me[te]);const Ie=Me[0],Ue=s.convert(y.format,y.colorSpace),xe=s.convert(y.type),Ve=A(y.internalFormat,Ue,xe,y.colorSpace),je=y.isVideoTexture!==!0,ct=$.__version===void 0||Y===!0,D=ne.dataReady;let J=b(y,Ie);_e(i.TEXTURE_CUBE_MAP,y);let ee;if(De){je&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,J,Ve,Ie.width,Ie.height);for(let te=0;te<6;te++){ee=Me[te].mipmaps;for(let pe=0;pe<ee.length;pe++){const Fe=ee[pe];y.format!==Un?Ue!==null?je?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,0,0,Fe.width,Fe.height,Ue,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,Ve,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,0,0,Fe.width,Fe.height,Ue,xe,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe,Ve,Fe.width,Fe.height,0,Ue,xe,Fe.data)}}}else{if(ee=y.mipmaps,je&&ct){ee.length>0&&J++;const te=ie(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,J,Ve,te.width,te.height)}for(let te=0;te<6;te++)if(ce){je?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Me[te].width,Me[te].height,Ue,xe,Me[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ve,Me[te].width,Me[te].height,0,Ue,xe,Me[te].data);for(let pe=0;pe<ee.length;pe++){const Ke=ee[pe].image[te].image;je?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,0,0,Ke.width,Ke.height,Ue,xe,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,Ve,Ke.width,Ke.height,0,Ue,xe,Ke.data)}}else{je?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ue,xe,Me[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ve,Ue,xe,Me[te]);for(let pe=0;pe<ee.length;pe++){const Fe=ee[pe];je?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,0,0,Ue,xe,Fe.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,pe+1,Ve,Ue,xe,Fe.image[te])}}}g(y)&&m(i.TEXTURE_CUBE_MAP),$.__version=ne.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function se(T,y,B,Y,ne,$){const Pe=s.convert(B.format,B.colorSpace),le=s.convert(B.type),fe=A(B.internalFormat,Pe,le,B.colorSpace);if(!n.get(y).__hasExternalTextures){const ce=Math.max(1,y.width>>$),Me=Math.max(1,y.height>>$);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,$,fe,ce,Me,y.depth,0,Pe,le,null):t.texImage2D(ne,$,fe,ce,Me,0,Pe,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ne,n.get(B).__webglTexture,0,me(y)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ne,n.get(B).__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(T,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){const Y=y.depthTexture,ne=Y&&Y.isDepthTexture?Y.type:null,$=w(y.stencilBuffer,ne),Pe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=me(y);re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,$,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,T)}else{const Y=y.textures;for(let ne=0;ne<Y.length;ne++){const $=Y[ne],Pe=s.convert($.format,$.colorSpace),le=s.convert($.type),fe=A($.internalFormat,Pe,le,$.colorSpace),De=me(y);B&&re(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,fe,y.width,y.height):re(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,fe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,fe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);const Y=n.get(y.depthTexture).__webglTexture,ne=me(y);if(y.depthTexture.format===Lr)re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(y.depthTexture.format===Or)re(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Te(T){const y=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const Y=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",ne)};Y.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=Y}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");he(y.__webglFramebuffer,T)}else if(B){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),ve(y.__webglDepthbuffer[Y],T,!1);else{const ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ve(y.__webglDepthbuffer,T,!1);else{const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(T,y,B){const Y=n.get(T);y!==void 0&&se(Y.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Te(T)}function We(T){const y=T.texture,B=n.get(T),Y=n.get(y);T.addEventListener("dispose",C);const ne=T.textures,$=T.isWebGLCubeRenderTarget===!0,Pe=ne.length>1;if(Pe||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,a.memory.textures++),$){B.__webglFramebuffer=[];for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[le]=[];for(let fe=0;fe<y.mipmaps.length;fe++)B.__webglFramebuffer[le][fe]=i.createFramebuffer()}else B.__webglFramebuffer[le]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)B.__webglFramebuffer[le]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let le=0,fe=ne.length;le<fe;le++){const De=n.get(ne[le]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&re(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let le=0;le<ne.length;le++){const fe=ne[le];B.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[le]);const De=s.convert(fe.format,fe.colorSpace),ce=s.convert(fe.type),Me=A(fe.internalFormat,De,ce,fe.colorSpace,T.isXRRenderTarget===!0),Ie=me(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,B.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),_e(i.TEXTURE_CUBE_MAP,y);for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)se(B.__webglFramebuffer[le][fe],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,fe);else se(B.__webglFramebuffer[le],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);g(y)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let le=0,fe=ne.length;le<fe;le++){const De=ne[le],ce=n.get(De);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),_e(i.TEXTURE_2D,De),se(B.__webglFramebuffer,T,De,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),g(De)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Y.__webglTexture),_e(le,y),y.mipmaps&&y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)se(B.__webglFramebuffer[fe],T,y,i.COLOR_ATTACHMENT0,le,fe);else se(B.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,le,0);g(y)&&m(le),t.unbindTexture()}T.depthBuffer&&Te(T)}function $e(T){const y=T.textures;for(let B=0,Y=y.length;B<Y;B++){const ne=y[B];if(g(ne)){const $=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Pe=n.get(ne).__webglTexture;t.bindTexture($,Pe),m($),t.unbindTexture()}}}const L=[],ae=[];function de(T){if(T.samples>0){if(re(T)===!1){const y=T.textures,B=T.width,Y=T.height;let ne=i.COLOR_BUFFER_BIT;const $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(T),le=y.length>1;if(le)for(let fe=0;fe<y.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let fe=0;fe<y.length;fe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[fe]);const De=n.get(y[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,ne,i.NEAREST),c===!0&&(L.length=0,ae.length=0,L.push(i.COLOR_ATTACHMENT0+fe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(L.push($),ae.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let fe=0;fe<y.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[fe]);const De=n.get(y[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function me(T){return Math.min(r.maxSamples,T.samples)}function re(T){const y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function N(T){const y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Z(T,y){const B=T.colorSpace,Y=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==bi&&B!==gi&&(_t.getTransfer(B)===At?(Y!==Un||ne!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function ie(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=P,this.setTexture2D=W,this.setTexture2DArray=Q,this.setTexture3D=X,this.setTextureCube=q,this.rebindTextures=Ae,this.setupRenderTarget=We,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=se,this.useMultisampledRTT=re}function _v(i,e){function t(n,r=gi){let s;const a=_t.getTransfer(r);if(n===ii)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.BYTE;if(n===ph)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===ys)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===_h)return i.RGB;if(n===Un)return i.RGBA;if(n===vh)return i.LUMINANCE;if(n===xh)return i.LUMINANCE_ALPHA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Or)return i.DEPTH_STENCIL;if(n===yh)return i.RED;if(n===Wc)return i.RED_INTEGER;if(n===Mh)return i.RG;if(n===jc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===_a||n===va||n===xa||n===ya)if(a===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Zo||n===Jo||n===Qo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$o)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===tc||n===nc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ec||n===tc)return a===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ic||n===rc||n===sc||n===ac||n===oc||n===cc||n===lc||n===uc||n===dc||n===hc||n===fc||n===pc||n===mc||n===gc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ic)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ma||n===_c||n===vc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ma)return a===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sh||n===xc||n===yc||n===Mc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ma)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class vv extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ca extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xv={type:"move"};class Po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ca,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ca,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ca,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,_=.005;l.inputState.pinching&&p>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xv)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ca;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`;class Sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new hn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new si({vertexShader:yv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new Va(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wv extends kr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,p=null,f=null,_=null;const v=new Sv,g=t.getContextAttributes();let m=null,A=null;const w=[],b=[],k=new ft;let C=null;const E=new Tn;E.layers.enable(1),E.viewport=new jt;const I=new Tn;I.layers.enable(2),I.viewport=new jt;const S=[E,I],x=new vv;x.layers.enable(1),x.layers.enable(2);let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=w[K];return se===void 0&&(se=new Po,w[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=w[K];return se===void 0&&(se=new Po,w[K]=se),se.getGripSpace()},this.getHand=function(K){let se=w[K];return se===void 0&&(se=new Po,w[K]=se),se.getHandSpace()};function V(K){const se=b.indexOf(K.inputSource);if(se===-1)return;const ve=w[se];ve!==void 0&&(ve.update(K.inputSource,K.frame,l||a),ve.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",Q);for(let K=0;K<w.length;K++){const se=b[K];se!==null&&(b[K]=null,w[K].disconnect(se))}P=null,O=null,v.reset(),e.setRenderTarget(m),f=null,p=null,d=null,r=null,A=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",W),r.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(k),r.renderState.layers===void 0){const se={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new $i(f.framebufferWidth,f.framebufferHeight,{format:Un,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let se=null,ve=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=g.stencil?Or:Lr,ve=g.stencil?Fr:Ki);const Te={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=new XRWebGLBinding(r,t),p=d.createProjectionLayer(Te),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),A=new $i(p.textureWidth,p.textureHeight,{format:Un,type:ii,depthTexture:new Bh(p.textureWidth,p.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ye.setContext(r),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(K){for(let se=0;se<K.removed.length;se++){const ve=K.removed[se],he=b.indexOf(ve);he>=0&&(b[he]=null,w[he].disconnect(ve))}for(let se=0;se<K.added.length;se++){const ve=K.added[se];let he=b.indexOf(ve);if(he===-1){for(let Ae=0;Ae<w.length;Ae++)if(Ae>=b.length){b.push(ve),he=Ae;break}else if(b[Ae]===null){b[Ae]=ve,he=Ae;break}if(he===-1)break}const Te=w[he];Te&&Te.connect(ve)}}const X=new j,q=new j;function G(K,se,ve){X.setFromMatrixPosition(se.matrixWorld),q.setFromMatrixPosition(ve.matrixWorld);const he=X.distanceTo(q),Te=se.projectionMatrix.elements,Ae=ve.projectionMatrix.elements,We=Te[14]/(Te[10]-1),$e=Te[14]/(Te[10]+1),L=(Te[9]+1)/Te[5],ae=(Te[9]-1)/Te[5],de=(Te[8]-1)/Te[0],me=(Ae[8]+1)/Ae[0],re=We*de,N=We*me,Z=he/(-de+me),ie=Z*-de;if(se.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ie),K.translateZ(Z),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Te[10]===-1)K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const T=We+Z,y=$e+Z,B=re-ie,Y=N+(he-ie),ne=L*$e/y*T,$=ae*$e/y*T;K.projectionMatrix.makePerspective(B,Y,ne,$,T,y),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ue(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let se=K.near,ve=K.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),x.near=I.near=E.near=se,x.far=I.far=E.far=ve,(P!==x.near||O!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,O=x.far);const he=K.parent,Te=x.cameras;ue(x,he);for(let Ae=0;Ae<Te.length;Ae++)ue(Te[Ae],he);Te.length===2?G(x,E,I):x.projectionMatrix.copy(E.projectionMatrix),R(K,x,he)};function R(K,se,ve){ve===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Sc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let _e=null;function Ge(K,se){if(h=se.getViewerPose(l||a),_=se,h!==null){const ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let he=!1;ve.length!==x.cameras.length&&(x.cameras.length=0,he=!0);for(let Ae=0;Ae<ve.length;Ae++){const We=ve[Ae];let $e=null;if(f!==null)$e=f.getViewport(We);else{const ae=d.getViewSubImage(p,We);$e=ae.viewport,Ae===0&&(e.setRenderTargetTextures(A,ae.colorTexture,p.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(A))}let L=S[Ae];L===void 0&&(L=new Tn,L.layers.enable(Ae),L.viewport=new jt,S[Ae]=L),L.matrix.fromArray(We.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(We.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set($e.x,$e.y,$e.width,$e.height),Ae===0&&(x.matrix.copy(L.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),he===!0&&x.cameras.push(L)}const Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Ae=d.getDepthInformation(ve[0]);Ae&&Ae.isValid&&Ae.texture&&v.init(e,Ae,r.renderState)}}for(let ve=0;ve<w.length;ve++){const he=b[ve],Te=w[ve];he!==null&&Te!==void 0&&Te.update(he,se,l||a)}_e&&_e(K,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),_=null}const Ye=new Oh;Ye.setAnimationLoop(Ge),this.setAnimationLoop=function(K){_e=K},this.dispose=function(){}}}const Li=new ri,Ev=new Dt;function bv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ih(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,A,w,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),p(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),_(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,A,w):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const A=e.get(m),w=A.envMap,b=A.envMapRotation;w&&(g.envMap.value=w,Li.copy(b),Li.x*=-1,Li.y*=-1,Li.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),g.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(Li)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,A,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*A,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,A){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const A=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Tv(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,w){const b=w.program;n.uniformBlockBinding(A,b)}function l(A,w){let b=r[A.id];b===void 0&&(_(A),b=h(A),r[A.id]=b,A.addEventListener("dispose",g));const k=w.program;n.updateUBOMapping(A,k);const C=e.render.frame;s[A.id]!==C&&(p(A),s[A.id]=C)}function h(A){const w=d();A.__bindingPointIndex=w;const b=i.createBuffer(),k=A.__size,C=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,k,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function d(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){const w=r[A.id],b=A.uniforms,k=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,E=b.length;C<E;C++){const I=Array.isArray(b[C])?b[C]:[b[C]];for(let S=0,x=I.length;S<x;S++){const P=I[S];if(f(P,C,S,k)===!0){const O=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let Q=0;Q<V.length;Q++){const X=V[Q],q=v(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+W,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,W),W+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,w,b,k){const C=A.value,E=w+"_"+b;if(k[E]===void 0)return typeof C=="number"||typeof C=="boolean"?k[E]=C:k[E]=C.clone(),!0;{const I=k[E];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return k[E]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function _(A){const w=A.uniforms;let b=0;const k=16;for(let E=0,I=w.length;E<I;E++){const S=Array.isArray(w[E])?w[E]:[w[E]];for(let x=0,P=S.length;x<P;x++){const O=S[x],V=Array.isArray(O.value)?O.value:[O.value];for(let W=0,Q=V.length;W<Q;W++){const X=V[W],q=v(X),G=b%k,ue=G%q.boundary,R=G+ue;b+=ue,R!==0&&k-R<q.storage&&(b+=k-R),O.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=q.storage}}}const C=b%k;return C>0&&(b+=k-C),A.__size=b,A.__cache={},this}function v(A){const w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function g(A){const w=A.target;w.removeEventListener("dispose",g);const b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(const A in r)i.deleteBuffer(r[A]);a=[],r={},s={}}return{bind:c,update:l,dispose:m}}class Av{constructor(e={}){const{canvas:t=gm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const f=new Uint32Array(4),_=new Int32Array(4);let v=null,g=null;const m=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=On,this.toneMapping=Mi,this.toneMappingExposure=1;const w=this;let b=!1,k=0,C=0,E=null,I=-1,S=null;const x=new jt,P=new jt;let O=null;const V=new Ze(0);let W=0,Q=t.width,X=t.height,q=1,G=null,ue=null;const R=new jt(0,0,Q,X),_e=new jt(0,0,Q,X);let Ge=!1;const Ye=new Fh;let K=!1,se=!1;const ve=new Dt,he=new j,Te=new jt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function $e(){return E===null?q:1}let L=n;function ae(M,U){return t.getContext(M,U)}try{const M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zc}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",te,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){const U="webgl2";if(L=ae(U,M),L===null)throw ae(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let de,me,re,N,Z,ie,T,y,B,Y,ne,$,Pe,le,fe,De,ce,Me,Ie,Ue,xe,Ve,je,ct;function D(){de=new I2(L),de.init(),Ve=new _v(L,de),me=new T2(L,de,e,Ve),re=new pv(L),N=new F2(L),Z=new ev,ie=new gv(L,de,re,Z,me,Ve,N),T=new C2(w),y=new N2(w),B=new Hm(L),je=new E2(L,B),Y=new D2(L,B,N,je),ne=new B2(L,Y,B,N),Ie=new O2(L,me,ie),De=new A2(Z),$=new Q_(w,T,y,de,me,je,De),Pe=new bv(w,Z),le=new nv,fe=new cv(de),Me=new w2(w,T,y,re,ne,p,c),ce=new fv(w,ne,me),ct=new Tv(L,N,me,re),Ue=new b2(L,de,N),xe=new U2(L,de,N),N.programs=$.programs,w.capabilities=me,w.extensions=de,w.properties=Z,w.renderLists=le,w.shadowMap=ce,w.state=re,w.info=N}D();const J=new wv(w,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const M=de.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=de.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(M){M!==void 0&&(q=M,this.setSize(Q,X,!1))},this.getSize=function(M){return M.set(Q,X)},this.setSize=function(M,U,H=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=M,X=U,t.width=Math.floor(M*q),t.height=Math.floor(U*q),H===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Q*q,X*q).floor()},this.setDrawingBufferSize=function(M,U,H){Q=M,X=U,q=H,t.width=Math.floor(M*H),t.height=Math.floor(U*H),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(x)},this.getViewport=function(M){return M.copy(R)},this.setViewport=function(M,U,H,z){M.isVector4?R.set(M.x,M.y,M.z,M.w):R.set(M,U,H,z),re.viewport(x.copy(R).multiplyScalar(q).round())},this.getScissor=function(M){return M.copy(_e)},this.setScissor=function(M,U,H,z){M.isVector4?_e.set(M.x,M.y,M.z,M.w):_e.set(M,U,H,z),re.scissor(P.copy(_e).multiplyScalar(q).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(M){re.setScissorTest(Ge=M)},this.setOpaqueSort=function(M){G=M},this.setTransparentSort=function(M){ue=M},this.getClearColor=function(M){return M.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(M=!0,U=!0,H=!0){let z=0;if(M){let F=!1;if(E!==null){const oe=E.texture.format;F=oe===Xc||oe===jc||oe===Wc}if(F){const oe=E.texture.type,we=oe===ii||oe===Ki||oe===vs||oe===Fr||oe===Hc||oe===Gc,Re=Me.getClearColor(),Se=Me.getClearAlpha(),Ce=Re.r,ke=Re.g,Be=Re.b;we?(f[0]=Ce,f[1]=ke,f[2]=Be,f[3]=Se,L.clearBufferuiv(L.COLOR,0,f)):(_[0]=Ce,_[1]=ke,_[2]=Be,_[3]=Se,L.clearBufferiv(L.COLOR,0,_))}else z|=L.COLOR_BUFFER_BIT}U&&(z|=L.DEPTH_BUFFER_BIT),H&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",te,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),le.dispose(),fe.dispose(),Z.dispose(),T.dispose(),y.dispose(),ne.dispose(),je.dispose(),ct.dispose(),$.dispose(),J.dispose(),J.removeEventListener("sessionstart",Oe),J.removeEventListener("sessionend",lt),ye.stop()};function ee(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function te(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const M=N.autoReset,U=ce.enabled,H=ce.autoUpdate,z=ce.needsUpdate,F=ce.type;D(),N.autoReset=M,ce.enabled=U,ce.autoUpdate=H,ce.needsUpdate=z,ce.type=F}function pe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Fe(M){const U=M.target;U.removeEventListener("dispose",Fe),Ke(U)}function Ke(M){St(M),Z.remove(M)}function St(M){const U=Z.get(M).programs;U!==void 0&&(U.forEach(function(H){$.releaseProgram(H)}),M.isShaderMaterial&&$.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,H,z,F,oe){U===null&&(U=Ae);const we=F.isMesh&&F.matrixWorld.determinant()<0,Re=bt(M,U,H,z,F);re.setMaterial(z,we);let Se=H.index,Ce=1;if(z.wireframe===!0){if(Se=Y.getWireframeAttribute(H),Se===void 0)return;Ce=2}const ke=H.drawRange,Be=H.attributes.position;let ut=ke.start*Ce,Mt=(ke.start+ke.count)*Ce;oe!==null&&(ut=Math.max(ut,oe.start*Ce),Mt=Math.min(Mt,(oe.start+oe.count)*Ce)),Se!==null?(ut=Math.max(ut,0),Mt=Math.min(Mt,Se.count)):Be!=null&&(ut=Math.max(ut,0),Mt=Math.min(Mt,Be.count));const dt=Mt-ut;if(dt<0||dt===1/0)return;je.setup(F,z,Re,H,Se);let Ft,ot=Ue;if(Se!==null&&(Ft=B.get(Se),ot=xe,ot.setIndex(Ft)),F.isMesh)z.wireframe===!0?(re.setLineWidth(z.wireframeLinewidth*$e()),ot.setMode(L.LINES)):ot.setMode(L.TRIANGLES);else if(F.isLine){let Ne=z.linewidth;Ne===void 0&&(Ne=1),re.setLineWidth(Ne*$e()),F.isLineSegments?ot.setMode(L.LINES):F.isLineLoop?ot.setMode(L.LINE_LOOP):ot.setMode(L.LINE_STRIP)}else F.isPoints?ot.setMode(L.POINTS):F.isSprite&&ot.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ot.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))ot.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ne=F._multiDrawStarts,Xt=F._multiDrawCounts,mt=F._multiDrawCount,Rn=Se?B.get(Se).bytesPerElement:1,Zi=Z.get(z).currentProgram.getUniforms();for(let mn=0;mn<mt;mn++)Zi.setValue(L,"_gl_DrawID",mn),ot.render(Ne[mn]/Rn,Xt[mn])}else if(F.isInstancedMesh)ot.renderInstances(ut,dt,F.count);else if(H.isInstancedBufferGeometry){const Ne=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Xt=Math.min(H.instanceCount,Ne);ot.renderInstances(ut,dt,Xt)}else ot.render(ut,dt)};function wt(M,U,H){M.transparent===!0&&M.side===Zn&&M.forceSinglePass===!1?(M.side=dn,M.needsUpdate=!0,Et(M,U,H),M.side=wi,M.needsUpdate=!0,Et(M,U,H),M.side=Zn):Et(M,U,H)}this.compile=function(M,U,H=null){H===null&&(H=M),g=fe.get(H),g.init(U),A.push(g),H.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(g.pushLight(F),F.castShadow&&g.pushShadow(F))}),M!==H&&M.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(g.pushLight(F),F.castShadow&&g.pushShadow(F))}),g.setupLights();const z=new Set;return M.traverse(function(F){const oe=F.material;if(oe)if(Array.isArray(oe))for(let we=0;we<oe.length;we++){const Re=oe[we];wt(Re,H,F),z.add(Re)}else wt(oe,H,F),z.add(oe)}),A.pop(),g=null,z},this.compileAsync=function(M,U,H=null){const z=this.compile(M,U,H);return new Promise(F=>{function oe(){if(z.forEach(function(we){Z.get(we).currentProgram.isReady()&&z.delete(we)}),z.size===0){F(M);return}setTimeout(oe,10)}de.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let at=null;function He(M){at&&at(M)}function Oe(){ye.stop()}function lt(){ye.start()}const ye=new Oh;ye.setAnimationLoop(He),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(M){at=M,J.setAnimationLoop(M),M===null?ye.stop():ye.start()},J.addEventListener("sessionstart",Oe),J.addEventListener("sessionend",lt),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(U),U=J.getCamera()),M.isScene===!0&&M.onBeforeRender(w,M,U,E),g=fe.get(M,A.length),g.init(U),A.push(g),ve.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ye.setFromProjectionMatrix(ve),se=this.localClippingEnabled,K=De.init(this.clippingPlanes,se),v=le.get(M,m.length),v.init(),m.push(v),J.enabled===!0&&J.isPresenting===!0){const oe=w.xr.getDepthSensingMesh();oe!==null&&Xe(oe,U,-1/0,w.sortObjects)}Xe(M,U,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(G,ue),We=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,We&&Me.addToRenderList(v,M),this.info.render.frame++,K===!0&&De.beginShadows();const H=g.state.shadowsArray;ce.render(H,M,U),K===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=v.opaque,F=v.transmissive;if(g.setupLights(),U.isArrayCamera){const oe=U.cameras;if(F.length>0)for(let we=0,Re=oe.length;we<Re;we++){const Se=oe[we];qe(z,F,M,Se)}We&&Me.render(M);for(let we=0,Re=oe.length;we<Re;we++){const Se=oe[we];ze(v,M,Se,Se.viewport)}}else F.length>0&&qe(z,F,M,U),We&&Me.render(M),ze(v,M,U);E!==null&&(ie.updateMultisampleRenderTarget(E),ie.updateRenderTargetMipmap(E)),M.isScene===!0&&M.onAfterRender(w,M,U),je.resetDefaultState(),I=-1,S=null,A.pop(),A.length>0?(g=A[A.length-1],K===!0&&De.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Xe(M,U,H,z){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)g.pushLight(M),M.castShadow&&g.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ye.intersectsSprite(M)){z&&Te.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ve);const we=ne.update(M),Re=M.material;Re.visible&&v.push(M,we,Re,H,Te.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ye.intersectsObject(M))){const we=ne.update(M),Re=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Te.copy(M.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Te.copy(we.boundingSphere.center)),Te.applyMatrix4(M.matrixWorld).applyMatrix4(ve)),Array.isArray(Re)){const Se=we.groups;for(let Ce=0,ke=Se.length;Ce<ke;Ce++){const Be=Se[Ce],ut=Re[Be.materialIndex];ut&&ut.visible&&v.push(M,we,ut,H,Te.z,Be)}}else Re.visible&&v.push(M,we,Re,H,Te.z,null)}}const oe=M.children;for(let we=0,Re=oe.length;we<Re;we++)Xe(oe[we],U,H,z)}function ze(M,U,H,z){const F=M.opaque,oe=M.transmissive,we=M.transparent;g.setupLightsView(H),K===!0&&De.setGlobalState(w.clippingPlanes,H),z&&re.viewport(x.copy(z)),F.length>0&&Ct(F,U,H),oe.length>0&&Ct(oe,U,H),we.length>0&&Ct(we,U,H),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function qe(M,U,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[z.id]===void 0&&(g.state.transmissionRenderTarget[z.id]=new $i(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?ys:ii,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const oe=g.state.transmissionRenderTarget[z.id],we=z.viewport||x;oe.setSize(we.z,we.w);const Re=w.getRenderTarget();w.setRenderTarget(oe),w.getClearColor(V),W=w.getClearAlpha(),W<1&&w.setClearColor(16777215,.5),w.clear(),We&&Me.render(H);const Se=w.toneMapping;w.toneMapping=Mi;const Ce=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),g.setupLightsView(z),K===!0&&De.setGlobalState(w.clippingPlanes,z),Ct(M,H,z),ie.updateMultisampleRenderTarget(oe),ie.updateRenderTargetMipmap(oe),de.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Be=0,ut=U.length;Be<ut;Be++){const Mt=U[Be],dt=Mt.object,Ft=Mt.geometry,ot=Mt.material,Ne=Mt.group;if(ot.side===Zn&&dt.layers.test(z.layers)){const Xt=ot.side;ot.side=dn,ot.needsUpdate=!0,nt(dt,H,z,Ft,ot,Ne),ot.side=Xt,ot.needsUpdate=!0,ke=!0}}ke===!0&&(ie.updateMultisampleRenderTarget(oe),ie.updateRenderTargetMipmap(oe))}w.setRenderTarget(Re),w.setClearColor(V,W),Ce!==void 0&&(z.viewport=Ce),w.toneMapping=Se}function Ct(M,U,H){const z=U.isScene===!0?U.overrideMaterial:null;for(let F=0,oe=M.length;F<oe;F++){const we=M[F],Re=we.object,Se=we.geometry,Ce=z===null?we.material:z,ke=we.group;Re.layers.test(H.layers)&&nt(Re,U,H,Se,Ce,ke)}}function nt(M,U,H,z,F,oe){M.onBeforeRender(w,U,H,z,F,oe),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(w,U,H,z,M,oe),F.transparent===!0&&F.side===Zn&&F.forceSinglePass===!1?(F.side=dn,F.needsUpdate=!0,w.renderBufferDirect(H,U,z,F,M,oe),F.side=wi,F.needsUpdate=!0,w.renderBufferDirect(H,U,z,F,M,oe),F.side=Zn):w.renderBufferDirect(H,U,z,F,M,oe),M.onAfterRender(w,U,H,z,F,oe)}function Et(M,U,H){U.isScene!==!0&&(U=Ae);const z=Z.get(M),F=g.state.lights,oe=g.state.shadowsArray,we=F.state.version,Re=$.getParameters(M,F.state,oe,U,H),Se=$.getProgramCacheKey(Re);let Ce=z.programs;z.environment=M.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(M.isMeshStandardMaterial?y:T).get(M.envMap||z.environment),z.envMapRotation=z.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ce===void 0&&(M.addEventListener("dispose",Fe),Ce=new Map,z.programs=Ce);let ke=Ce.get(Se);if(ke!==void 0){if(z.currentProgram===ke&&z.lightsStateVersion===we)return Tt(M,Re),ke}else Re.uniforms=$.getUniforms(M),M.onBeforeCompile(Re,w),ke=$.acquireProgram(Re,Se),Ce.set(Se,ke),z.uniforms=Re.uniforms;const Be=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=De.uniform),Tt(M,Re),z.needsLights=pn(M),z.lightsStateVersion=we,z.needsLights&&(Be.ambientLightColor.value=F.state.ambient,Be.lightProbe.value=F.state.probe,Be.directionalLights.value=F.state.directional,Be.directionalLightShadows.value=F.state.directionalShadow,Be.spotLights.value=F.state.spot,Be.spotLightShadows.value=F.state.spotShadow,Be.rectAreaLights.value=F.state.rectArea,Be.ltc_1.value=F.state.rectAreaLTC1,Be.ltc_2.value=F.state.rectAreaLTC2,Be.pointLights.value=F.state.point,Be.pointLightShadows.value=F.state.pointShadow,Be.hemisphereLights.value=F.state.hemi,Be.directionalShadowMap.value=F.state.directionalShadowMap,Be.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Be.spotShadowMap.value=F.state.spotShadowMap,Be.spotLightMatrix.value=F.state.spotLightMatrix,Be.spotLightMap.value=F.state.spotLightMap,Be.pointShadowMap.value=F.state.pointShadowMap,Be.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=ke,z.uniformsList=null,ke}function Ut(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=Sa.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Tt(M,U){const H=Z.get(M);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function bt(M,U,H,z,F){U.isScene!==!0&&(U=Ae),ie.resetTextureUnits();const oe=U.fog,we=z.isMeshStandardMaterial?U.environment:null,Re=E===null?w.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:bi,Se=(z.isMeshStandardMaterial?y:T).get(z.envMap||we),Ce=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ke=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Be=!!H.morphAttributes.position,ut=!!H.morphAttributes.normal,Mt=!!H.morphAttributes.color;let dt=Mi;z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(dt=w.toneMapping);const Ft=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ot=Ft!==void 0?Ft.length:0,Ne=Z.get(z),Xt=g.state.lights;if(K===!0&&(se===!0||M!==S)){const Sn=M===S&&z.id===I;De.setState(z,M,Sn)}let mt=!1;z.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Xt.state.version||Ne.outputColorSpace!==Re||F.isBatchedMesh&&Ne.batching===!1||!F.isBatchedMesh&&Ne.batching===!0||F.isBatchedMesh&&Ne.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ne.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ne.instancing===!1||!F.isInstancedMesh&&Ne.instancing===!0||F.isSkinnedMesh&&Ne.skinning===!1||!F.isSkinnedMesh&&Ne.skinning===!0||F.isInstancedMesh&&Ne.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ne.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ne.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ne.instancingMorph===!1&&F.morphTexture!==null||Ne.envMap!==Se||z.fog===!0&&Ne.fog!==oe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==De.numPlanes||Ne.numIntersection!==De.numIntersection)||Ne.vertexAlphas!==Ce||Ne.vertexTangents!==ke||Ne.morphTargets!==Be||Ne.morphNormals!==ut||Ne.morphColors!==Mt||Ne.toneMapping!==dt||Ne.morphTargetsCount!==ot)&&(mt=!0):(mt=!0,Ne.__version=z.version);let Rn=Ne.currentProgram;mt===!0&&(Rn=Et(z,U,F));let Zi=!1,mn=!1,Ga=!1;const Lt=Rn.getUniforms(),oi=Ne.uniforms;if(re.useProgram(Rn.program)&&(Zi=!0,mn=!0,Ga=!0),z.id!==I&&(I=z.id,mn=!0),Zi||S!==M){Lt.setValue(L,"projectionMatrix",M.projectionMatrix),Lt.setValue(L,"viewMatrix",M.matrixWorldInverse);const Sn=Lt.map.cameraPosition;Sn!==void 0&&Sn.setValue(L,he.setFromMatrixPosition(M.matrixWorld)),me.logarithmicDepthBuffer&&Lt.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Lt.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,mn=!0,Ga=!0)}if(F.isSkinnedMesh){Lt.setOptional(L,F,"bindMatrix"),Lt.setOptional(L,F,"bindMatrixInverse");const Sn=F.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Lt.setValue(L,"boneTexture",Sn.boneTexture,ie))}F.isBatchedMesh&&(Lt.setOptional(L,F,"batchingTexture"),Lt.setValue(L,"batchingTexture",F._matricesTexture,ie),Lt.setOptional(L,F,"batchingIdTexture"),Lt.setValue(L,"batchingIdTexture",F._indirectTexture,ie),Lt.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&Lt.setValue(L,"batchingColorTexture",F._colorsTexture,ie));const Wa=H.morphAttributes;if((Wa.position!==void 0||Wa.normal!==void 0||Wa.color!==void 0)&&Ie.update(F,H,Rn),(mn||Ne.receiveShadow!==F.receiveShadow)&&(Ne.receiveShadow=F.receiveShadow,Lt.setValue(L,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(oi.envMap.value=Se,oi.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(oi.envMapIntensity.value=U.environmentIntensity),mn&&(Lt.setValue(L,"toneMappingExposure",w.toneMappingExposure),Ne.needsLights&&xt(oi,Ga),oe&&z.fog===!0&&Pe.refreshFogUniforms(oi,oe),Pe.refreshMaterialUniforms(oi,z,q,X,g.state.transmissionRenderTarget[M.id]),Sa.upload(L,Ut(Ne),oi,ie)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Sa.upload(L,Ut(Ne),oi,ie),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Lt.setValue(L,"center",F.center),Lt.setValue(L,"modelViewMatrix",F.modelViewMatrix),Lt.setValue(L,"normalMatrix",F.normalMatrix),Lt.setValue(L,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Sn=z.uniformsGroups;for(let ja=0,Wh=Sn.length;ja<Wh;ja++){const Kc=Sn[ja];ct.update(Kc,Rn),ct.bind(Kc,Rn)}}return Rn}function xt(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function pn(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(M,U,H){Z.get(M.texture).__webglTexture=U,Z.get(M.depthTexture).__webglTexture=H;const z=Z.get(M);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=H===void 0,z.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){const H=Z.get(M);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,H=0){E=M,k=U,C=H;let z=!0,F=null,oe=!1,we=!1;if(M){const Se=Z.get(M);if(Se.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(L.FRAMEBUFFER,null),z=!1;else if(Se.__webglFramebuffer===void 0)ie.setupRenderTarget(M);else if(Se.__hasExternalTextures)ie.rebindTextures(M,Z.get(M.texture).__webglTexture,Z.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Be=M.depthTexture;if(Se.__boundDepthTexture!==Be){if(Be!==null&&Z.has(Be)&&(M.width!==Be.image.width||M.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(M)}}const Ce=M.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(we=!0);const ke=Z.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?F=ke[U][H]:F=ke[U],oe=!0):M.samples>0&&ie.useMultisampledRTT(M)===!1?F=Z.get(M).__webglMultisampledFramebuffer:Array.isArray(ke)?F=ke[H]:F=ke,x.copy(M.viewport),P.copy(M.scissor),O=M.scissorTest}else x.copy(R).multiplyScalar(q).floor(),P.copy(_e).multiplyScalar(q).floor(),O=Ge;if(re.bindFramebuffer(L.FRAMEBUFFER,F)&&z&&re.drawBuffers(M,F),re.viewport(x),re.scissor(P),re.setScissorTest(O),oe){const Se=Z.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,H)}else if(we){const Se=Z.get(M.texture),Ce=U||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.__webglTexture,H||0,Ce)}I=-1},this.readRenderTargetPixels=function(M,U,H,z,F,oe,we){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Z.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re){re.bindFramebuffer(L.FRAMEBUFFER,Re);try{const Se=M.texture,Ce=Se.format,ke=Se.type;if(!me.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-z&&H>=0&&H<=M.height-F&&L.readPixels(U,H,z,F,Ve.convert(Ce),Ve.convert(ke),oe)}finally{const Se=E!==null?Z.get(E).__webglFramebuffer:null;re.bindFramebuffer(L.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(M,U,H,z,F,oe,we){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Z.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re){re.bindFramebuffer(L.FRAMEBUFFER,Re);try{const Se=M.texture,Ce=Se.format,ke=Se.type;if(!me.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-z&&H>=0&&H<=M.height-F){const Be=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Be),L.bufferData(L.PIXEL_PACK_BUFFER,oe.byteLength,L.STREAM_READ),L.readPixels(U,H,z,F,Ve.convert(Ce),Ve.convert(ke),0),L.flush();const ut=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);await _m(L,ut,4);try{L.bindBuffer(L.PIXEL_PACK_BUFFER,Be),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,oe)}finally{L.deleteBuffer(Be),L.deleteSync(ut)}return oe}}finally{const Se=E!==null?Z.get(E).__webglFramebuffer:null;re.bindFramebuffer(L.FRAMEBUFFER,Se)}}},this.copyFramebufferToTexture=function(M,U=null,H=0){M.isTexture!==!0&&(hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);const z=Math.pow(2,-H),F=Math.floor(M.image.width*z),oe=Math.floor(M.image.height*z),we=U!==null?U.x:0,Re=U!==null?U.y:0;ie.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,we,Re,F,oe),re.unbindTexture()},this.copyTextureToTexture=function(M,U,H=null,z=null,F=0){M.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,M=arguments[1],U=arguments[2],F=arguments[3]||0,H=null);let oe,we,Re,Se,Ce,ke;H!==null?(oe=H.max.x-H.min.x,we=H.max.y-H.min.y,Re=H.min.x,Se=H.min.y):(oe=M.image.width,we=M.image.height,Re=0,Se=0),z!==null?(Ce=z.x,ke=z.y):(Ce=0,ke=0);const Be=Ve.convert(U.format),ut=Ve.convert(U.type);ie.setTexture2D(U,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const Mt=L.getParameter(L.UNPACK_ROW_LENGTH),dt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ft=L.getParameter(L.UNPACK_SKIP_PIXELS),ot=L.getParameter(L.UNPACK_SKIP_ROWS),Ne=L.getParameter(L.UNPACK_SKIP_IMAGES),Xt=M.isCompressedTexture?M.mipmaps[F]:M.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Xt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Re),L.pixelStorei(L.UNPACK_SKIP_ROWS,Se),M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,F,Ce,ke,oe,we,Be,ut,Xt.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,F,Ce,ke,Xt.width,Xt.height,Be,Xt.data):L.texSubImage2D(L.TEXTURE_2D,F,Ce,ke,oe,we,Be,ut,Xt),L.pixelStorei(L.UNPACK_ROW_LENGTH,Mt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ft),L.pixelStorei(L.UNPACK_SKIP_ROWS,ot),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ne),F===0&&U.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),re.unbindTexture()},this.copyTextureToTexture3D=function(M,U,H=null,z=null,F=0){M.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,z=arguments[1]||null,M=arguments[2],U=arguments[3],F=arguments[4]||0);let oe,we,Re,Se,Ce,ke,Be,ut,Mt;const dt=M.isCompressedTexture?M.mipmaps[F]:M.image;H!==null?(oe=H.max.x-H.min.x,we=H.max.y-H.min.y,Re=H.max.z-H.min.z,Se=H.min.x,Ce=H.min.y,ke=H.min.z):(oe=dt.width,we=dt.height,Re=dt.depth,Se=0,Ce=0,ke=0),z!==null?(Be=z.x,ut=z.y,Mt=z.z):(Be=0,ut=0,Mt=0);const Ft=Ve.convert(U.format),ot=Ve.convert(U.type);let Ne;if(U.isData3DTexture)ie.setTexture3D(U,0),Ne=L.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)ie.setTexture2DArray(U,0),Ne=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const Xt=L.getParameter(L.UNPACK_ROW_LENGTH),mt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Rn=L.getParameter(L.UNPACK_SKIP_PIXELS),Zi=L.getParameter(L.UNPACK_SKIP_ROWS),mn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Se),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ce),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke),M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Ne,F,Be,ut,Mt,oe,we,Re,Ft,ot,dt.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Ne,F,Be,ut,Mt,oe,we,Re,Ft,dt.data):L.texSubImage3D(Ne,F,Be,ut,Mt,oe,we,Re,Ft,ot,dt),L.pixelStorei(L.UNPACK_ROW_LENGTH,Xt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,mn),F===0&&U.generateMipmaps&&L.generateMipmap(Ne),re.unbindTexture()},this.initRenderTarget=function(M){Z.get(M).__webglFramebuffer===void 0&&ie.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ie.setTextureCube(M,0):M.isData3DTexture?ie.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ie.setTexture2DArray(M,0):ie.setTexture2D(M,0),re.unbindTexture()},this.resetState=function(){k=0,C=0,E=null,re.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===qc?"display-p3":"srgb",t.unpackColorSpace=_t.workingColorSpace===ka?"display-p3":"srgb"}}class Cv extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Rv extends Es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Du=new Dt,Ec=new Ah,la=new za,ua=new j;class Pv extends fn{constructor(e=new ai,t=new Rv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),la.radius+=s,e.ray.intersectsSphere(la)===!1)return;Du.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Du);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const p=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let _=p,v=f;_<v;_++){const g=l.getX(_);ua.fromBufferAttribute(d,g),Uu(ua,g,c,r,e,t,this)}}else{const p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let _=p,v=f;_<v;_++)ua.fromBufferAttribute(d,_),Uu(ua,_,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Uu(i,e,t,n,r,s,a){const o=Ec.distanceSqToPoint(i);if(o<t){const c=new j;Ec.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);const Lv=`uniform float uTime;
uniform float uFormation;
uniform float uShapeA;
uniform float uShapeB;
uniform float uMorphT;
uniform float uPixelRatio;
uniform float uBaseScale;
uniform float uMouseStrength;
uniform float uReducedMotion;
uniform float uMobileFactor;
uniform float uIsLightTheme;
uniform vec3 uMouseWorld;
uniform vec3 uCenterOffset;

attribute vec3 aShape1;
attribute vec3 aShape2;
attribute vec3 aShape3;
attribute vec3 aShape4;
attribute vec3 aStartPosition;
attribute vec4 aRandom;
attribute float aSize;
attribute float aDensityZone;

varying vec4 vRandom;
varying float vDepth;
varying float vDensityZone;
varying float vFormationAlpha;
varying float vLeftFade;
varying float vHoverGlow;

vec3 selectShape(float indexVal) {
  if (indexVal < 0.5) return position;
  if (indexVal < 1.5) return aShape1;
  if (indexVal < 2.5) return aShape2;
  if (indexVal < 3.5) return aShape3;
  return aShape4;
}

// Smooth Euler rotation helper
vec3 rotateEuler(vec3 p, float rx, float ry, float rz) {
  float cy = cos(ry);
  float sy = sin(ry);
  p = vec3(p.x * cy - p.z * sy, p.y, p.x * sy + p.z * cy);

  float cx = cos(rx);
  float sx = sin(rx);
  p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);

  float cz = cos(rz);
  float sz = sin(rz);
  return vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);
}

void main() {
  float animFactor = 1.0 - uReducedMotion;
  float phase = aRandom.x;
  float freq = aRandom.y;
  float driftAmount = step(0.85, aDensityZone);

  // Staggered GPU morphing between current shape A and next shape B
  vec3 posA = selectShape(uShapeA);
  vec3 posB = selectShape(uShapeB);

  float morphDelay = clamp(aRandom.z * 0.3 + driftAmount * 0.12, 0.0, 0.42);
  float localMorph = clamp((uMorphT - morphDelay) / max(0.01, 1.0 - morphDelay), 0.0, 1.0);
  float easedMorph = localMorph * localMorph * (3.0 - 2.0 * localMorph);

  // Liquid swirl & gentle outward dispersion at mid-transition
  float morphBurst = sin(easedMorph * 3.14159265) * animFactor;
  vec3 morphedPos = mix(posA, posB, easedMorph);
  morphedPos = rotateEuler(
    morphedPos,
    morphBurst * (0.14 * sin(phase)),
    morphBurst * (0.36 + aRandom.w * 0.2),
    morphBurst * (0.12 * cos(phase))
  );
  morphedPos += normalize(morphedPos + vec3(0.0001)) * morphBurst * 0.16;

  // Staggered cubic ease-out for initial dispersed -> assembled formation
  float formDelay = clamp(aRandom.z * 0.28 + driftAmount * 0.12, 0.0, 0.4);
  float localForm = clamp((uFormation - formDelay) / max(0.01, 1.0 - formDelay), 0.0, 1.0);
  float easedForm = 1.0 - pow(1.0 - localForm, 3.0);

  float swirlAngle = (1.0 - easedForm) * (0.85 + aRandom.z * 0.7);
  vec3 startSwirled = rotateEuler(aStartPosition, 0.0, swirlAngle, swirlAngle * 0.35);

  // Gentle volumetric breathing
  float breathScale = 1.0 + sin(uTime * 0.42) * 0.032 * animFactor;
  vec3 targetPos = morphedPos * breathScale;

  // Tight organic floating around anchors so spherical node balls stay razor sharp
  float t = uTime * animFactor;
  float amp = (0.009 + aDensityZone * 0.018 + driftAmount * 0.06) * animFactor;
  vec3 floatOffset = vec3(
    sin(t * (0.45 * freq) + phase) * 0.65 + cos(t * (0.95 * freq) + phase * 1.7) * 0.35,
    cos(t * (0.52 * freq) + phase * 1.3) * 0.65 + sin(t * (0.88 * freq) + phase * 0.6) * 0.35,
    sin(t * (0.39 * freq) + phase * 2.1) * 0.65 + cos(t * (0.76 * freq) + phase * 1.1) * 0.35
  ) * amp;

  // Subtle autonomous ambient orbit for outer sparse particles
  float ambientSpin = t * 0.075 * driftAmount;
  targetPos = rotateEuler(targetPos, 0.0, ambientSpin, ambientSpin * 0.3) + floatOffset;

  vec3 pos = mix(startSwirled, targetPos, easedForm);

  // Subtle inward gaze compensation on desktop + gentle balanced sway (keeps figures facing viewer, never away right)
  float desktopInwardYaw = 0.1 * (1.0 - uMobileFactor);
  pos = rotateEuler(
    pos,
    sin(t * 0.19) * 0.075,
    desktopInwardYaw + sin(t * 0.22) * 0.11,
    cos(t * 0.15) * 0.035
  );

  // Shift sculpture toward right visual zone on desktop, balanced on mobile
  pos += uCenterOffset;

  // Smooth GPU proximity repulsion around damped mouse point
  vec3 toParticle = pos - uMouseWorld;
  vec3 weightedDelta = vec3(toParticle.x, toParticle.y, toParticle.z * 0.55);
  float dist = length(weightedDelta);
  float radius = mix(1.42, 0.95, uMobileFactor);
  float proximity = smoothstep(radius, 0.0, dist) * uMouseStrength * animFactor;
  vec3 repulseDir = dist > 0.0001 ? normalize(weightedDelta) : vec3(0.0, 1.0, 0.0);
  vec3 tangent = vec3(-repulseDir.y, repulseDir.x, repulseDir.z * 0.4) * 0.28;
  pos += (repulseDir + tangent) * proximity * 0.38;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  // Perspective projection depth attenuation & varied particle size
  float viewDist = max(1.8, -mvPosition.z);
  float perspectiveSize = aSize * uPixelRatio * uBaseScale * (4.85 / viewDist);
  gl_PointSize = clamp(perspectiveSize, 1.0, 11.5 * uPixelRatio);

  // Attenuate density softly behind left hero copy on desktop, keep evenly balanced behind centered portrait/mobile
  float ndcX = gl_Position.x / max(0.0001, gl_Position.w);
  float desktopFade = smoothstep(-0.88, -0.05, ndcX);
  float portraitFade = uIsLightTheme > 0.5 ? 0.94 : 0.82;
  vLeftFade = mix(desktopFade, portraitFade, uMobileFactor);

  vDepth = clamp((viewDist - 3.6) / 3.2, 0.0, 1.0);
  vRandom = aRandom;
  vDensityZone = aDensityZone;
  vFormationAlpha = smoothstep(0.0, 0.35, easedForm);
  vHoverGlow = proximity;
}
`,Nv=`uniform vec3 uColorPrimary;
uniform vec3 uColorRust;
uniform vec3 uColorBrown;
uniform vec3 uColorGrey;
uniform vec3 uColorPeach;
uniform float uIsLightTheme;
uniform float uTime;

varying vec4 vRandom;
varying float vDepth;
varying float vDensityZone;
varying float vFormationAlpha;
varying float vLeftFade;
varying float vHoverGlow;

void main() {
  // Distance from point center for crisp circular anti-aliased physical grain
  vec2 centered = gl_PointCoord - vec2(0.5);
  float dist = length(centered);
  if (dist > 0.5) discard;

  // Tight sharp inner dot with luminous core pinpoint
  float shapeMask = smoothstep(0.5, uIsLightTheme > 0.5 ? 0.12 : 0.18, dist);
  float coreIntensity = smoothstep(0.32, 0.0, dist);

  float stratum = vRandom.z;
  float toneWeight = vRandom.w;

  // Multi-stratum warm color palette blending deep structural tones with bright highlights
  vec3 color;
  if (stratum < 0.22) {
    color = mix(uColorBrown, uColorGrey, toneWeight * 0.58);
  } else if (stratum < 0.48) {
    color = mix(uColorRust, uColorBrown, toneWeight * 0.35);
  } else if (stratum < 0.82) {
    color = mix(uColorPrimary, uColorRust, toneWeight * 0.32);
  } else {
    color = mix(uColorPrimary, uColorPeach, 0.48 + toneWeight * 0.52);
  }

  // Theme-aware luminance & depth atmospheric curve
  if (uIsLightTheme > 0.5) {
    // Rich dark-ink & saturated terracotta-accent contrast on warm #F5F1EE canvas (no cream wash-out)
    color = mix(color * 0.98, color * 0.72, vDepth * 0.32);
  } else {
    // Crisp high-energy bright accent dots across foreground and deep strata on Dark (#07080B)
    color = mix(color * 1.38, color * 0.78, vDepth * 0.45);
    color += uColorPrimary * coreIntensity * 0.38;
    color = mix(color, uColorPeach, coreIntensity * 0.28 * stratum);
  }

  // Warm luminous pulse when cursor deflects particles
  color = mix(color, uColorPeach, vHoverGlow * (uIsLightTheme > 0.5 ? 0.26 : 0.42));

  // Crisp bright alpha distribution without dull muted haze
  float baseAlpha = uIsLightTheme > 0.5
    ? mix(0.76, 1.0, toneWeight * (1.0 - vDepth * 0.16))
    : mix(0.68, 1.0, toneWeight * (1.0 - vDepth * 0.28));

  if (vDensityZone > 0.84) {
    baseAlpha *= uIsLightTheme > 0.5 ? 0.72 : 0.62;
  }

  float alpha = shapeMask * baseAlpha * vFormationAlpha * mix(uIsLightTheme > 0.5 ? 0.32 : 0.24, 1.0, vLeftFade);
  alpha += coreIntensity * 0.18 * vFormationAlpha * vLeftFade;
  alpha = clamp(alpha, 0.0, 1.0);

  if (alpha < 0.01) discard;

  gl_FragColor = vec4(color, alpha);
}
`,xr=5;function Fu(i){return i<=767?"mobile":i<=1024?"tablet":"desktop"}function Ou(i){return i==="mobile"?2e3:i==="tablet"?5e3:(typeof navigator<"u"&&navigator.hardwareConcurrency||8)<=4?10500:13200}function Iv(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Dv(i,e){const t=i.trim();try{if(t)return new Ze(t)}catch{}return new Ze(e)}function pi(i,e,t,n,r,s){const a=Math.cos(r),o=Math.sin(r),c=i*a-t*o,l=i*o+t*a,h=Math.cos(n),d=Math.sin(n),p=e*h-l*d,f=e*d+l*h,_=Math.cos(s),v=Math.sin(s);return[c*_-p*v,c*v+p*_,f]}function Bu(i){const e=Iv(90731),t=new Float32Array(i*3),n=new Float32Array(i*3),r=new Float32Array(i*3),s=new Float32Array(i*3),a=new Float32Array(i*3),o=new Float32Array(i*3),c=new Float32Array(i*4),l=new Float32Array(i),h=new Float32Array(i),d=Math.PI*(3-Math.sqrt(5)),p=.05,f=.16,_=.02,v=[],g=(1+Math.sqrt(5))/2;for(let E=0;E<18;E++){const I=2*Math.PI*E/g,S=Math.acos(1-2*(E+.5)/18),x=1.46+(e()-.5)*.22;v.push({pos:[Math.sin(S)*Math.cos(I)*x*1.15,Math.cos(S)*x*.96,Math.sin(S)*Math.sin(I)*x*.95],radius:.15+(e()-.5)*.025})}for(let E=0;E<5;E++){const I=2*Math.PI*E/g+.55,S=Math.acos(1-2*(E+.5)/5),x=.72+(e()-.5)*.14;v.push({pos:[Math.sin(S)*Math.cos(I)*x*1.12,Math.cos(S)*x*.92,Math.sin(S)*Math.sin(I)*x],radius:.145+(e()-.5)*.02})}v.push({pos:[.05,.04,.16],radius:.155});const m=.9;for(let E=0;E<10;E++)for(let I=0;I<v.length;I++)for(let S=I+1;S<v.length;S++){const x=v[S].pos[0]-v[I].pos[0],P=v[S].pos[1]-v[I].pos[1],O=v[S].pos[2]-v[I].pos[2],V=Math.hypot(x,P,O)||.001;if(V<m){const W=(m-V)/V*.4;v[I].pos[0]-=x*W,v[I].pos[1]-=P*W,v[I].pos[2]-=O*W,v[S].pos[0]+=x*W,v[S].pos[1]+=P*W,v[S].pos[2]+=O*W}}const A=[],w=new Set;for(let E=0;E<v.length;E++){const I=[];for(let x=0;x<v.length;x++){if(E===x)continue;const P=Math.hypot(v[E].pos[0]-v[x].pos[0],v[E].pos[1]-v[x].pos[1],v[E].pos[2]-v[x].pos[2]);I.push({idx:x,dist:P})}I.sort((x,P)=>x.dist-P.dist);const S=E<18?3:4;for(let x=0;x<Math.min(S,I.length);x++){const P=I[x].idx,O=Math.min(E,P),V=Math.max(E,P),W=`${O}-${V}`;w.has(W)||(w.add(W),A.push([v[E].pos,v[P].pos]))}}const b=[],k=8;for(let E=0;E<4;E++)for(let I=0;I<k;I++){const S=(I-(k-1)/2)*.125,x=S*2.15,P=.56,O=.94+I%2*.08,V=1.44+(I+E)%3*.18,W=(I%3-1)*.035,Q=[[P,S,W],[O,S,W],[O+Math.abs(x-S)*.85,x,W],[V,x,W]],X=E*Math.PI/2,q=Math.cos(X),G=Math.sin(X),ue=Q.map(([R,_e,Ge])=>[R*q-_e*G,R*G+_e*q,Ge]);b.push({pts:ue,pad:ue[ue.length-1]})}for(let E=0;E<i;E++){const I=E*3,S=E*4,x=e();let P=1,O=.25,V=e(),W=e(),Q=0,X=0,q=0;if(x>.93){const ae=e()*Math.PI*2,de=Math.acos(2*e()-1),me=1.72+e()*.95;Q=Math.sin(de)*Math.cos(ae)*me*1.12,X=Math.cos(de)*me*.88+.06,q=Math.sin(de)*Math.sin(ae)*me*.92,P=.42+e()*.65,O=.9+e()*.1,W=.25+e()*.45}else if(x>.85){const ae=e()*Math.PI*1.15-.15,de=.62+(e()-.5)*.14,me=(e()-.5)*.22,re=-Math.cos(ae)*de*1.15-.06,N=Math.sin(ae)*de*.72+.08+me,Z=(e()-.5)*.42;[Q,X,q]=pi(re,N,Z,p,f,_),V=.68+e()*.32,P=.48+e()*.95,O=.32+e()*.3,W=.55+e()*.45}else if(x>.72){if(e()<.68){const ae=e()*Math.PI*2,de=Math.acos(2*e()-1),me=e()>.18?.9+e()*.1:.45+e()*.45,re=Math.sin(de)*Math.cos(ae),N=Math.cos(de),Z=Math.sin(de)*Math.sin(ae),ie=Math.sin(N*34+re*4.5),T=ie*.042,y=.64+re*(.44+T)*me,B=-.44+N*(.28+T)*me,Y=Z*(.5+T)*me;[Q,X,q]=pi(y,B,Y,p,f,_),V=ie>.1?.58+e()*.42:.08+e()*.28}else{const ae=e(),de=e()*Math.PI*2,me=Math.exp(-Math.pow((ae-.18)/.16,2))*.085,re=(.145-ae*.055+me)*(e()>.22?.92:e()),N=.08+ae*.24-me*.55+Math.cos(de)*re,Z=-.42-ae*.78,ie=Math.sin(de)*re;[Q,X,q]=pi(N,Z,ie,p,f,_),V=e()>.45?.42+e()*.48:.14+e()*.3}P=.56+Math.pow(e(),1.65)*1.18,O=.44+e()*.3,W=.58+e()*.42}else{const ae=e()>.5?1:-1,de=(E+e()*.5)*d,me=1-2*(E%2560/2560+e()*(1/2560)),re=Math.sqrt(Math.max(0,1-me*me)),N=re*Math.cos(de),Z=me;let ie=re*Math.sin(de);ie*ae<0&&(ie*=.14);const T=e()>.14?.93+e()*.07:.62+e()*.3;let y=N*1.46*T,B=Z*.98*T+.18,Y=ie*.88*T+ae*.055;if(N<-.1){const fe=Math.min(1,(-N-.1)/.9);if(Y*=1-fe*.24,Z<.08){const De=Math.exp(-Math.pow((N+.52)/.44,2))*.28;B+=De}}if(N>.45){const fe=Math.min(1,(N-.45)/.55);Y*=1-fe*.28,Z<-.08&&(B+=fe*.22)}const ne=Math.hypot(N+.08,Z+.34);if(ne<.62&&Math.abs(ie)>.24){const fe=Math.pow(1-ne/.62,1.4)*.24;B-=fe*.82,Y+=Math.sign(Y)*fe*.65}const $=-.02+(y+.28)*.27,Pe=Math.abs(B-$);if(y>-.78&&y<.52&&Math.abs(Y)>.34&&Pe<.115){const fe=(1-Pe/.115)*.135;Y-=Math.sign(Y)*fe,B-=fe*.25,V=.04+e()*.18}else{const fe=y+Math.sin(B*3.5+Y*2.9)*.24,De=B+Math.cos(y*3.3-Y*2.6)*.22,ce=Y+Math.sin(y*3+B*3.2)*.2,Me=Math.abs(Math.sin(fe*5.6+De*4.2)),Ie=Math.abs(Math.cos(De*5.9-ce*4.5)),Ue=Math.min(Me,Ie);if(Ue<.24){const xe=(.24-Ue)/.24*.08;y-=N*xe,B-=Z*xe,Y-=ie*xe,V=.04+e()*.22}else{const xe=Math.sqrt(Math.max(0,Ue-.24))*.055;y+=N*xe,B+=Z*xe,Y+=ie*xe,V=Ue>.58?.64+e()*.36:.36+e()*.42}}[Q,X,q]=pi(y,B,Y,p,f,_),P=.44+Math.pow(e(),1.85)*1.32,O=Math.min(.84,.18+e()*.42),W=Math.min(1,Math.max(.28,.6+(e()-.5)*.38))}t[I]=Q,t[I+1]=X,t[I+2]=q;let G=0,ue=0,R=0;{let ae=0,de=0,me=0;if(x>.93){const re=e()*Math.PI*2,N=Math.acos(2*e()-1),Z=1.6+e()*.95;ae=Math.sin(N)*Math.cos(re)*Z*1.12,de=Math.cos(N)*Z*.96,me=Math.sin(N)*Math.sin(re)*Z}else if(x<.61){const re=v[Math.floor(e()*v.length)],N=e()*Math.PI*2,Z=Math.acos(2*e()-1),T=e()<.68?.66+e()*.34:Math.pow(e(),.45)*.66,y=re.radius*T;ae=re.pos[0]+Math.sin(Z)*Math.cos(N)*y,de=re.pos[1]+Math.cos(Z)*y,me=re.pos[2]+Math.sin(Z)*Math.sin(N)*y}else{const re=A[Math.floor(e()*A.length)],N=re[0],Z=re[1],ie=.08+e()*.84,T=.0045;ae=N[0]+(Z[0]-N[0])*ie+(e()-.5)*T,de=N[1]+(Z[1]-N[1])*ie+(e()-.5)*T,me=N[2]+(Z[2]-N[2])*ie+(e()-.5)*T}[G,ue,R]=pi(ae,de,me,.08,.16,.02)}n[I]=G,n[I+1]=ue,n[I+2]=R;let _e=0,Ge=0,Ye=0;{let ae=0,de=0,me=0;if(x>.92){const N=e()*Math.PI*2,Z=Math.acos(2*e()-1),ie=1.65+e()*1.1;ae=Math.sin(Z)*Math.cos(N)*ie,de=Math.cos(Z)*ie,me=Math.sin(Z)*Math.sin(N)*ie}else if(x<.22){const N=e()>.5?1:-1,Z=e()*Math.PI*2,ie=Math.acos(2*e()-1),T=e()>.35?.72+e()*.28:e()*.72;ae=N*.32+Math.sin(ie)*Math.cos(Z)*.1*T,de=-.02+Math.cos(ie)*.21*T,me=.36+Math.sin(ie)*Math.sin(Z)*.08*T}else if(x<.32)if(e()<.62){const N=e()*Math.PI*2,Z=Math.acos(2*e()-1),ie=Math.pow(e(),.45)*.14;ae=Math.sin(Z)*Math.cos(N)*ie,de=1.24+Math.cos(Z)*ie,me=Math.sin(Z)*Math.sin(N)*ie}else{const N=e(),Z=e()*Math.PI*2,ie=(.045-N*.015)*e();ae=Math.cos(Z)*ie,de=.72+N*.42,me=Math.sin(Z)*ie}else if(x<.44){const N=e()>.5?1:-1,Z=e()*Math.PI*2,ie=Math.acos(2*e()-1),T=e()>.3?.75+e()*.25:e()*.75;ae=N*(1.02+Math.abs(Math.sin(ie)*Math.cos(Z))*.16*T),de=-.02+Math.cos(ie)*.31*T,me=Math.sin(ie)*Math.sin(Z)*.22*T}else if(x<.54){const N=e()*Math.PI*2,Z=Math.cos(N),ie=Math.sin(N),T=3.2,y=Math.pow(Math.pow(Math.abs(Z),T)+Math.pow(Math.abs(ie),T),-1/T);ae=Z*y*.74,de=ie*y*.5-.02,me=.31+(e()-.5)*.04}else{const N=e()*Math.PI*2,Z=Math.cos(N),ie=Math.sin(N),T=3.2,y=Math.pow(Math.pow(Math.abs(Z),T)+Math.pow(Math.abs(ie),T),-1/T),B=.76+e()*.24,Y=(e()*2-1)*.38*Math.sqrt(Math.max(.1,1-Math.pow((B-.88)/.18,2)));ae=Z*y*1.02*B,de=ie*y*.74*B-.02,me=Y}const re=1.25;[_e,Ge,Ye]=pi(ae*re,(de-.08)*re,me*re,.06,.16,-.02)}r[I]=_e,r[I+1]=Ge,r[I+2]=Ye;let K=0,se=0,ve=0;{let ae=0,de=0,me=0;if(x>.92){const re=e()*Math.PI*2,N=1.65+e()*1.25;ae=Math.cos(re)*N,de=Math.sin(re)*N,me=(e()-.5)*.65}else if(x<.38){const re=e();if(re<.34){const N=Math.floor(e()*4),Z=(e()*2-1)*.56,ie=.54+(e()-.5)*.035;ae=N===0?ie:N===1?-ie:Z,de=N===2?ie:N===3?-ie:Z,me=(e()-.5)*.06}else if(re<.82){const N=Math.floor(e()*10),Z=Math.floor(e()*10),ie=e()*.018,T=e()*Math.PI*2;ae=-.405+N*.09+Math.cos(T)*ie,de=-.405+Z*.09+Math.sin(T)*ie,me=.02+(e()-.5)*.02}else ae=(e()*2-1)*.16,de=(e()*2-1)*.16,me=.045+(e()-.5)*.02}else{const re=b[Math.floor(e()*b.length)];if(e()<.22){const N=e()*Math.PI*2,Z=.042+(e()-.5)*.014;ae=re.pad[0]+Math.cos(N)*Z,de=re.pad[1]+Math.sin(N)*Z,me=re.pad[2]+(e()-.5)*.015}else{const N=Math.floor(e()*(re.pts.length-1)),Z=re.pts[N],ie=re.pts[N+1],T=e(),y=.008;ae=Z[0]+(ie[0]-Z[0])*T+(e()-.5)*y,de=Z[1]+(ie[1]-Z[1])*T+(e()-.5)*y,me=Z[2]+(ie[2]-Z[2])*T+(e()-.5)*y}}[K,se,ve]=pi(ae,de,me,-.58,.26,-.22)}s[I]=K,s[I+1]=se,s[I+2]=ve;let he=0,Te=0,Ae=0;if(x>.91){const ae=e()*Math.PI*2,de=Math.acos(2*e()-1),me=1.65+e()*1.15;he=Math.sin(de)*Math.cos(ae)*me,Te=Math.cos(de)*me*.85,Ae=Math.sin(de)*Math.sin(ae)*me}else{const ae=e()*Math.PI*2,de=e()*2-1,N=Math.sign(de)*Math.pow(Math.abs(de),.76)*.34,Z=1.56,ie=.58,T=.68,y=Z*Math.cos(ae),B=ie*Math.sin(2*ae),Y=T*Math.sin(ae),ne=-Z*Math.sin(ae),$=2*ie*Math.cos(2*ae),Pe=T*Math.cos(ae),le=Math.hypot(ne,$,Pe)||1,fe=ne/le,De=$/le,ce=Pe/le;let Me=-ce;const Ie=0;let Ue=fe;const xe=Math.hypot(Me,Ie,Ue)||1;Me/=xe,Ue/=xe;const Ve=De*Ue-ce*Ie,je=ce*Me-fe*Ue,ct=fe*Ie-De*Me,D=ae*.5+.4,J=Math.cos(D)*Me+Math.sin(D)*Ve,ee=Math.cos(D)*Ie+Math.sin(D)*je,te=Math.cos(D)*Ue+Math.sin(D)*ct,pe=y+N*J+(e()-.5)*.02,Fe=B+N*ee+(e()-.5)*.02,Ke=Y+N*te+(e()-.5)*.02;[he,Te,Ae]=pi(pe,Fe,Ke,.26,.18,.12)}a[I]=he,a[I+1]=Te,a[I+2]=Ae;const We=e()*Math.PI*2,$e=Math.acos(2*e()-1),L=3.6+e()*4.2;o[I]=Math.sin($e)*Math.cos(We)*L,o[I+1]=Math.cos($e)*L*.78,o[I+2]=Math.sin($e)*Math.sin(We)*L,c[S]=e()*Math.PI*2,c[S+1]=.55+e()*1.05,c[S+2]=V,c[S+3]=W,l[E]=P,h[E]=O}const C=new ai;return C.setAttribute("position",new Bt(t,3)),C.setAttribute("aShape1",new Bt(n,3)),C.setAttribute("aShape2",new Bt(r,3)),C.setAttribute("aShape3",new Bt(s,3)),C.setAttribute("aShape4",new Bt(a,3)),C.setAttribute("aStartPosition",new Bt(o,3)),C.setAttribute("aRandom",new Bt(c,4)),C.setAttribute("aSize",new Bt(l,1)),C.setAttribute("aDensityZone",new Bt(h,1)),C.computeBoundingSphere(),C}class Uv{constructor(e){it(this,"container");it(this,"onWebGLError");it(this,"renderer",null);it(this,"scene",null);it(this,"camera",null);it(this,"geometry",null);it(this,"material",null);it(this,"points",null);it(this,"tier");it(this,"rafId",0);it(this,"isInViewport",!0);it(this,"isDestroyed",!1);it(this,"isContextLost",!1);it(this,"prefersReducedMotion",!1);it(this,"startTime",performance.now());it(this,"lastTime",performance.now());it(this,"formationProgress",0);it(this,"shapeA",0);it(this,"shapeB",0);it(this,"morphT",1);it(this,"targetPointerNdc",new ft(0,0));it(this,"smoothPointerNdc",new ft(0,0));it(this,"pointerStrengthTarget",0);it(this,"pointerStrengthSmooth",0);it(this,"mouseWorldSmooth",new j(1.5,0,0));it(this,"resizeObserver",null);it(this,"intersectionObserver",null);it(this,"themeObserver",null);it(this,"motionQuery",null);it(this,"syncThemeUniforms",()=>{if(!this.material)return;const e=this.computeThemePalette();this.material.uniforms.uColorPrimary.value.copy(e.primary),this.material.uniforms.uColorRust.value.copy(e.rust),this.material.uniforms.uColorBrown.value.copy(e.brown),this.material.uniforms.uColorGrey.value.copy(e.grey),this.material.uniforms.uColorPeach.value.copy(e.peach),this.material.uniforms.uIsLightTheme.value=e.isLight?1:0,this.prefersReducedMotion&&this.renderOnce()});it(this,"handleResize",()=>{var o;if(!this.renderer||!this.camera||!this.material||this.isDestroyed)return;const e=this.container.getBoundingClientRect(),t=Math.max(1,e.width||window.innerWidth),n=Math.max(1,e.height||window.innerHeight),r=Math.min(window.devicePixelRatio||1,2),s=Fu(window.innerWidth),a=t/n;if(s!==this.tier&&this.points){this.tier=s;const c=Bu(Ou(s));(o=this.geometry)==null||o.dispose(),this.geometry=c,this.points.geometry=c}this.material.uniforms.uMobileFactor.value=this.tier==="mobile"||a<1.02?1:0,this.material.uniforms.uCenterOffset.value.copy(this.getCenterOffset(this.tier,a)),this.camera.position.z=this.getCameraDistance(this.tier,a),this.camera.aspect=a,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(r),this.renderer.setSize(t,n,!1),this.material.uniforms.uPixelRatio.value=r,this.material.uniforms.uBaseScale.value=this.getBasePointScale(this.tier,n),this.prefersReducedMotion&&this.renderOnce()});it(this,"handlePointerMove",e=>{const t=this.container.getBoundingClientRect();if(t.width===0||t.height===0)return;const n=(e.clientX-t.left)/t.width*2-1,r=-((e.clientY-t.top)/t.height)*2+1;this.targetPointerNdc.set(Math.max(-1.2,Math.min(1.2,n)),Math.max(-1.2,Math.min(1.2,r)));const s=e.clientX>=t.left&&e.clientX<=t.right&&e.clientY>=t.top&&e.clientY<=t.bottom;this.pointerStrengthTarget=s?1:0});it(this,"handlePointerLeave",()=>{this.pointerStrengthTarget=0});it(this,"handleContextLost",e=>{e.preventDefault(),this.isContextLost=!0,this.stopLoop()});it(this,"handleContextRestored",()=>{this.isContextLost=!1,this.syncThemeUniforms(),this.handleResize(),this.prefersReducedMotion?this.renderOnce():this.startLoop()});it(this,"handleVisibilityChange",()=>{document.hidden?this.stopLoop():this.isInViewport&&!this.prefersReducedMotion&&!this.isContextLost&&(this.lastTime=performance.now(),this.startLoop())});it(this,"handleMotionPreferenceChange",e=>{this.prefersReducedMotion=e.matches,this.material&&(this.material.uniforms.uReducedMotion.value=this.prefersReducedMotion?1:0,this.prefersReducedMotion?(this.formationProgress=1,this.morphT=1,this.shapeA=this.shapeB,this.material.uniforms.uFormation.value=1,this.material.uniforms.uShapeA.value=this.shapeB,this.material.uniforms.uMorphT.value=1,this.stopLoop(),this.renderOnce()):this.isInViewport&&!document.hidden&&!this.isContextLost&&(this.lastTime=performance.now(),this.startLoop()))});this.container=e.container,this.onWebGLError=e.onWebGLError;const t=((e.initialShapeIndex??0)%xr+xr)%xr;this.shapeA=t,this.shapeB=t,this.morphT=1,this.tier=Fu(typeof window<"u"?window.innerWidth:1440),this.init()}setActiveShapeIndex(e){const t=(e%xr+xr)%xr;if(t!==this.shapeB){if(this.prefersReducedMotion){this.shapeA=t,this.shapeB=t,this.morphT=1,this.material&&(this.material.uniforms.uShapeA.value=t,this.material.uniforms.uShapeB.value=t,this.material.uniforms.uMorphT.value=1,this.renderOnce());return}this.shapeA=this.shapeB,this.shapeB=t,this.morphT=0,this.material&&(this.material.uniforms.uShapeA.value=this.shapeA,this.material.uniforms.uShapeB.value=this.shapeB,this.material.uniforms.uMorphT.value=0)}}init(){var e,t;try{const n=this.container.getBoundingClientRect(),r=Math.max(1,n.width||window.innerWidth),s=Math.max(1,n.height||window.innerHeight),a=Math.min(window.devicePixelRatio||1,2);this.prefersReducedMotion=typeof window<"u"&&((e=window.matchMedia)==null?void 0:e.call(window,"(prefers-reduced-motion: reduce)").matches),this.prefersReducedMotion&&(this.formationProgress=1);const o=new Av({alpha:!0,antialias:!0,powerPreference:"high-performance",stencil:!1,depth:!1});o.setPixelRatio(a),o.setSize(r,s,!1),o.setClearColor(0,0),o.domElement.className="particle-bg-canvas",o.domElement.setAttribute("aria-hidden","true"),this.container.appendChild(o.domElement),this.renderer=o;const c=new Cv;this.scene=c;const l=r/s,h=new Tn(42,l,.1,40);h.position.set(0,0,this.getCameraDistance(this.tier,l)),this.camera=h;const d=Ou(this.tier),p=Bu(d);this.geometry=p;const f=this.computeThemePalette(),_=this.getCenterOffset(this.tier,l),v=new si({vertexShader:Lv,fragmentShader:Nv,transparent:!0,depthWrite:!1,blending:Wi,uniforms:{uTime:{value:0},uFormation:{value:this.formationProgress},uShapeA:{value:this.shapeA},uShapeB:{value:this.shapeB},uMorphT:{value:this.morphT},uPixelRatio:{value:a},uBaseScale:{value:this.getBasePointScale(this.tier,s)},uMouseWorld:{value:this.mouseWorldSmooth.clone()},uMouseStrength:{value:0},uReducedMotion:{value:this.prefersReducedMotion?1:0},uMobileFactor:{value:this.tier==="mobile"||l<1.02?1:0},uCenterOffset:{value:_},uColorPrimary:{value:f.primary},uColorRust:{value:f.rust},uColorBrown:{value:f.brown},uColorGrey:{value:f.grey},uColorPeach:{value:f.peach},uIsLightTheme:{value:f.isLight?1:0}}});this.material=v;const g=new Pv(p,v);g.frustumCulled=!1,c.add(g),this.points=g,this.bindEvents(),this.prefersReducedMotion?this.renderOnce():this.startLoop()}catch{this.cleanupGpu(),(t=this.onWebGLError)==null||t.call(this)}}getCameraDistance(e,t){return e==="mobile"||t<.72?6.75:e==="tablet"||t<1.05?5.65:5.2}getCenterOffset(e,t){return e==="mobile"||t<.72?new j(.02,-.02,0):e==="tablet"||t<1.05?new j(.08,-.02,0):new j(1.46,-.1,0)}getBasePointScale(e,t){const n=Math.min(1.25,Math.max(.75,t/900));return e==="mobile"?3.45*n:e==="tablet"?3.35*n:3.45*n}computeThemePalette(){const e=document.documentElement,t=e.getAttribute("data-theme")!=="dark",n=getComputedStyle(e).getPropertyValue("--accentColor").trim()||"#F97316",r=n.toLowerCase()==="#f97316"||n.toLowerCase()==="#ff713d",s=Dv(n,"#FF713D");if(t){const d=r?new Ze("#EA580C"):s.clone().multiplyScalar(.86),p=r?new Ze("#9A3412"):d.clone().lerp(new Ze("#291712"),.45),f=new Ze("#1E1816"),_=new Ze("#443C39"),v=r?new Ze("#FB7138"):d.clone().lerp(new Ze("#FED7AA"),.2);return{isLight:t,primary:d,rust:p,brown:f,grey:_,peach:v}}const a=r?new Ze("#FF732E"):s.clone(),o=a.clone().multiplyScalar(.84),c=a.clone().multiplyScalar(.62),l=a.clone().lerp(new Ze("#FFB27D"),r?.38:.22),h=r?new Ze("#FFBD78"):a.clone().lerp(new Ze("#FFFFFF"),.34);return{isLight:t,primary:a,rust:o,brown:c,grey:l,peach:h}}bindEvents(){this.resizeObserver=new ResizeObserver(this.handleResize),this.resizeObserver.observe(this.container),this.intersectionObserver=new IntersectionObserver(([e])=>{this.isInViewport=e.isIntersecting,this.isInViewport?!this.prefersReducedMotion&&!document.hidden&&!this.isContextLost&&(this.lastTime=performance.now(),this.startLoop()):this.stopLoop()},{threshold:.02}),this.intersectionObserver.observe(this.container),this.themeObserver=new MutationObserver(this.syncThemeUniforms),this.themeObserver.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","style","class"]}),window.addEventListener("accentColorChange",this.syncThemeUniforms),window.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),window.addEventListener("pointerleave",this.handlePointerLeave),document.addEventListener("visibilitychange",this.handleVisibilityChange),this.renderer&&(this.renderer.domElement.addEventListener("webglcontextlost",this.handleContextLost,!1),this.renderer.domElement.addEventListener("webglcontextrestored",this.handleContextRestored,!1)),this.motionQuery=window.matchMedia("(prefers-reduced-motion: reduce)"),this.motionQuery.addEventListener("change",this.handleMotionPreferenceChange)}renderOnce(){!this.renderer||!this.scene||!this.camera||this.isContextLost||this.renderer.render(this.scene,this.camera)}startLoop(){if(this.rafId||this.isDestroyed)return;const e=t=>{if(this.isDestroyed||this.isContextLost||(this.rafId=window.requestAnimationFrame(e),!this.isInViewport||document.hidden||!this.material||!this.camera||!this.renderer||!this.scene))return;const n=Math.min(.05,Math.max(.001,(t-this.lastTime)/1e3));this.lastTime=t;const r=(t-this.startTime)/1e3;this.formationProgress<1&&(this.formationProgress=Math.min(1,this.formationProgress+n/2.1),this.material.uniforms.uFormation.value=this.formationProgress),this.morphT<1&&(this.morphT=Math.min(1,this.morphT+n/1.9),this.material.uniforms.uMorphT.value=this.morphT,this.morphT>=1&&(this.shapeA=this.shapeB,this.material.uniforms.uShapeA.value=this.shapeB));const s=1-Math.exp(-n*5.2);this.smoothPointerNdc.lerp(this.targetPointerNdc,s),this.pointerStrengthSmooth+=(this.pointerStrengthTarget-this.pointerStrengthSmooth)*(1-Math.exp(-n*4.2));const o=new j(this.smoothPointerNdc.x,this.smoothPointerNdc.y,.5).unproject(this.camera).sub(this.camera.position).normalize(),c=-this.camera.position.z/(o.z||-1),l=this.camera.position.clone().add(o.multiplyScalar(c));this.mouseWorldSmooth.lerp(l,s);const h=this.smoothPointerNdc.x*.22,d=this.smoothPointerNdc.y*.14;this.camera.position.x+=(h-this.camera.position.x)*s,this.camera.position.y+=(d-this.camera.position.y)*s,this.camera.lookAt(0,0,0),this.material.uniforms.uTime.value=r,this.material.uniforms.uMouseWorld.value.copy(this.mouseWorldSmooth),this.material.uniforms.uMouseStrength.value=this.pointerStrengthSmooth,this.renderer.render(this.scene,this.camera)};this.rafId=window.requestAnimationFrame(e)}stopLoop(){this.rafId&&(window.cancelAnimationFrame(this.rafId),this.rafId=0)}cleanupGpu(){var e,t;this.stopLoop(),(e=this.geometry)==null||e.dispose(),(t=this.material)==null||t.dispose(),this.renderer&&(this.renderer.domElement.removeEventListener("webglcontextlost",this.handleContextLost),this.renderer.domElement.removeEventListener("webglcontextrestored",this.handleContextRestored),this.renderer.dispose(),this.renderer.domElement.remove()),this.geometry=null,this.material=null,this.points=null,this.renderer=null,this.scene=null,this.camera=null}destroy(){var e,t,n,r;this.isDestroyed||(this.isDestroyed=!0,(e=this.resizeObserver)==null||e.disconnect(),(t=this.intersectionObserver)==null||t.disconnect(),(n=this.themeObserver)==null||n.disconnect(),(r=this.motionQuery)==null||r.removeEventListener("change",this.handleMotionPreferenceChange),window.removeEventListener("accentColorChange",this.syncThemeUniforms),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerleave",this.handlePointerLeave),document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.cleanupGpu())}}function Fv(){const i=[],e=["#FF713D","#A63D2F","#4A2B24","#8B8582","#FFB494"];let t=4219;const n=()=>{t=t+1831565813|0;let r=Math.imul(t^t>>>15,1|t);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296};for(let r=0;r<240;r++){const s=n()*Math.PI*2,a=Math.pow(n(),.55)*210,o=Math.sin(s*3)*26;i.push({cx:300+Math.cos(s)*(a+o)*1.08,cy:280+Math.sin(s)*(a-o*.6)*.85,r:1.1+n()*2.2,fill:e[Math.floor(n()*e.length)],opacity:.35+n()*.55})}return i}const Ov=Fv(),Bv=()=>u.jsx("svg",{className:"particle-bg-fallback",viewBox:"0 0 600 560","aria-hidden":"true",focusable:"false",children:Ov.map((i,e)=>u.jsx("circle",{cx:i.cx,cy:i.cy,r:i.r,fill:i.fill,fillOpacity:i.opacity},e))}),kv=({activeShapeIndex:i=0})=>{const e=ge.useRef(null),t=ge.useRef(null),n=ge.useRef(i),[r,s]=ge.useState(!1);return ge.useEffect(()=>{const a=e.current;if(!a)return;const o=window.requestAnimationFrame(()=>{t.current=new Uv({container:a,initialShapeIndex:n.current,onWebGLError:()=>s(!0)})});return()=>{var c;window.cancelAnimationFrame(o),(c=t.current)==null||c.destroy(),t.current=null}},[]),ge.useEffect(()=>{var a;(a=t.current)==null||a.setActiveShapeIndex(i)},[i]),u.jsxs("div",{ref:e,className:"particle-bg-layer hero-visual-stage","aria-hidden":"true",children:[u.jsx("div",{className:"particle-bg-dots"}),u.jsx("div",{className:"particle-bg-aura"}),r&&u.jsx(Bv,{})]})},Lo=["intelligent","connected","autonomous","scalable","adaptive"],zv=()=>{const i=Tc(),[e,t]=ge.useState(0);ge.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const c=window.setInterval(()=>{t(l=>(l+1)%(Lo.length*2))},3800);return()=>window.clearInterval(c)},[]);const n=Lo[e%Lo.length],r=Math.floor(e/2),s=()=>{const o=window.__lenisInstance,c=document.getElementById("contact-form");if(o&&c){o.scrollTo(c,{offset:0,immediate:!1});return}c==null||c.scrollIntoView({behavior:"smooth",block:"start"})},a=()=>{i("/work")};return u.jsxs("section",{className:"landing-section",id:"landingDiv",children:[u.jsx(kv,{activeShapeIndex:r}),u.jsx("div",{className:"landing-inner",children:u.jsxs("div",{className:"landing-main-block",children:[u.jsxs("div",{className:"landing-eyebrow hero-stagger",children:[u.jsx("span",{className:"landing-eyebrow-dot","aria-hidden":"true"}),u.jsx("span",{className:"landing-eyebrow-text",children:"ASHISH DABHI · AI / ML & FULL-STACK ENGINEER"})]}),u.jsxs("h1",{className:"landing-headline hero-stagger",children:[u.jsx("span",{className:"landing-headline-top",children:"Building"}),u.jsxs("span",{className:"landing-headline-bottom",children:[u.jsx("span",{className:"landing-word-slot",children:u.jsx(ms,{mode:"popLayout",initial:!1,children:u.jsx(Ee.span,{className:"landing-word-italic",initial:{opacity:0,y:12},animate:{opacity:1,y:0},exit:{opacity:0,y:-12},transition:{duration:.24,ease:[.22,1,.36,1]},children:n},n)})}),u.jsx(Ee.span,{layout:"position",className:"landing-word-solid",children:"systems."})]})]}),u.jsx("p",{className:"landing-lead hero-stagger",children:"I help teams turn ambitious AI concepts into dependable software. From custom agents and RAG pipelines to edge vision and full-stack platforms, I build products engineered to ship faster and run smoothly."}),u.jsxs("div",{className:"landing-actions hero-stagger",children:[u.jsxs("button",{type:"button",className:"landing-cta-primary",onClick:s,"data-cursor":"disable",children:[u.jsx("span",{className:"landing-cta-primary__text",children:"Get in touch"}),u.jsx("span",{className:"landing-cta-primary__icon","aria-hidden":"true",children:u.jsxs("span",{className:"landing-cta-arrow-track",children:[u.jsxs("svg",{className:"landing-cta-arrow landing-cta-arrow--front",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),u.jsx("polyline",{points:"12 5 19 12 12 19"})]}),u.jsxs("svg",{className:"landing-cta-arrow landing-cta-arrow--back",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),u.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})})]}),u.jsx("button",{type:"button",className:"landing-cta-secondary",onClick:a,"data-cursor":"disable",children:u.jsx("span",{className:"landing-cta-secondary__text",children:"View projects"})})]})]})})]})};function yr(i,e,t,n,r=8){const s=Math.max(r*6,72),a=[],o=[],c=[0];for(let f=0;f<=s;f++){const _=f/s,v=1-_,g=v*v,m=_*_,A=g*v*i[0]+3*g*_*e[0]+3*v*m*t[0]+m*_*n[0],w=g*v*i[1]+3*g*_*e[1]+3*v*m*t[1]+m*_*n[1];a.push(A),o.push(w),f>0&&c.push(c[f-1]+Math.hypot(A-a[f-1],w-o[f-1]))}const l=c[c.length-1]||1,h=[],d=[];let p=0;for(let f=0;f<=r;f++){const _=f/r*l;for(;p<s-1&&c[p+1]<_;)p++;const v=c[p+1]-c[p],g=v>1e-6?(_-c[p])/v:0,m=a[p]+(a[p+1]-a[p])*g,A=o[p]+(o[p+1]-o[p])*g;h.push(Number(m.toFixed(1))),d.push(Number(A.toFixed(1)))}return{cx:h,cy:d}}function Vv(i,e=28){if(i.length===0)return{cx:[],cy:[]};if(i.length===1)return{cx:[i[0].x],cy:[i[0].y]};const t=[0];for(let o=1;o<i.length;o++)t.push(t[o-1]+Math.hypot(i[o].x-i[o-1].x,i[o].y-i[o-1].y));const n=t[t.length-1]||1,r=[],s=[];let a=0;for(let o=0;o<=e;o++){const c=o/e*n;for(;a<i.length-2&&t[a+1]<c;)a++;const l=t[a+1]-t[a],h=l>1e-6?(c-t[a])/l:0;r.push(Number((i[a].x+(i[a+1].x-i[a].x)*h).toFixed(1))),s.push(Number((i[a].y+(i[a+1].y-i[a].y)*h).toFixed(1)))}return{cx:r,cy:s}}const Hv=()=>{const i=Ei(),e={duration:5.6,repeat:1/0,ease:"easeInOut"},t=[{w:"34%",indent:0,cls:"wid-code-bar--accent"},{w:"52%",indent:11,cls:""},{w:"38%",indent:11,cls:"wid-code-bar--accent-soft"},{w:"46%",indent:22,cls:"wid-code-bar--soft"},{w:"26%",indent:22,cls:"wid-code-bar--coral"},{w:"44%",indent:11,cls:""},{w:"22%",indent:0,cls:"wid-code-bar--accent",caret:!0}],n=[{cls:"wid-skel--accent",times:[0,.2,.34,.84,.94,1]},{cls:"wid-skel--soft-accent",times:[0,.28,.42,.84,.94,1]}];return u.jsx("div",{className:"wid-visual-center",children:u.jsxs("div",{className:"wid-ide-window",children:[u.jsxs("div",{className:"wid-ide-bar",children:[u.jsxs("div",{className:"wid-ide-dots","aria-hidden":"true",children:[u.jsx("span",{className:"wid-dot wid-dot--accent"}),u.jsx("span",{className:"wid-dot"}),u.jsx("span",{className:"wid-dot"})]}),u.jsxs("div",{className:"wid-ide-address",children:[u.jsx("span",{className:"wid-ide-address-dot"}),u.jsx(Ee.span,{className:"wid-ide-address-bar",style:{transformOrigin:"left center"},animate:i?void 0:{scaleX:[.35,1,1,.35,.35]},transition:{...e,times:[0,.56,.84,.94,1]}})]})]}),u.jsxs("div",{className:"wid-ide-body",children:[u.jsx("div",{className:"wid-ide-pane wid-ide-pane--code",children:t.map((r,s)=>u.jsxs("div",{className:"wid-code-row",children:[u.jsx("span",{className:"wid-code-num",children:s+1}),u.jsx(Ee.span,{className:`wid-code-bar${r.cls?` ${r.cls}`:""}`,style:{width:r.w,marginLeft:r.indent,transformOrigin:"left center"},animate:i?void 0:{scaleX:[.84,1,.84],opacity:[.72,1,.72]},transition:{duration:2.3+s*.2,delay:s*.18,repeat:1/0,ease:"easeInOut"}}),r.caret&&u.jsx(Ee.span,{className:"wid-code-cursor",animate:i?void 0:{opacity:[1,.12,1]},transition:{duration:.95,repeat:1/0}})]},s))}),u.jsxs("div",{className:"wid-ide-pane wid-ide-pane--preview",children:[u.jsxs(Ee.div,{className:"wid-preview-hero",initial:i?{opacity:1,y:0}:{opacity:0,y:8,scale:.96},animate:i?{opacity:1,y:0}:{opacity:[0,0,1,1,0,0],y:[8,8,0,0,5,8],scale:[.96,.96,1,1,.96,.96]},transition:{...e,times:[0,.08,.22,.84,.94,1]},children:[u.jsxs("div",{className:"wid-preview-lines",children:[u.jsx("span",{className:"wid-skel wid-skel--dark",style:{width:"68%"}}),u.jsx("span",{className:"wid-skel wid-skel--hero-sub",style:{width:"44%"}})]}),u.jsx("span",{className:"wid-preview-badge"})]}),u.jsx("div",{className:"wid-preview-cards",children:n.map((r,s)=>u.jsx(Ee.div,{className:"wid-mini-card",initial:i?{opacity:1,y:0}:{opacity:0,y:8,scale:.95},animate:i?{opacity:1,y:0}:{opacity:[0,0,1,1,0,0],y:[8,8,0,0,5,8],scale:[.95,.95,1,1,.95,.95]},transition:{...e,times:r.times},children:u.jsx("span",{className:`wid-skel ${r.cls}`,style:{width:"42%"}})},s))}),u.jsxs("div",{className:"wid-preview-bottom",children:[u.jsx(Ee.div,{className:"wid-preview-footer-pill",initial:i?{opacity:1,y:0}:{opacity:0,y:6},animate:i?{opacity:1,y:0}:{opacity:[0,0,1,1,0,0],y:[6,6,0,0,4,6]},transition:{...e,times:[0,.36,.48,.84,.94,1]}}),u.jsx("div",{className:"wid-check-fab",children:u.jsxs("svg",{viewBox:"0 0 28 28",fill:"none","aria-hidden":"true",children:[u.jsx("circle",{cx:"14",cy:"14",r:"11.5",stroke:"var(--wid-line-muted)",strokeWidth:"1.9"}),u.jsx(Ee.circle,{cx:"14",cy:"14",r:"11.5",stroke:"var(--accentColor, #F97316)",strokeWidth:"2.1",strokeLinecap:"round",transform:"rotate(-90 14 14)",initial:i?{pathLength:1}:{pathLength:0,opacity:0},animate:i?{pathLength:1,opacity:1}:{pathLength:[0,0,1,1,0,0],opacity:[0,0,1,1,0,0]},transition:{...e,times:[0,.42,.62,.84,.94,1]}}),u.jsx(Ee.path,{d:"M 9.6 14.3 L 12.6 17.3 L 18.6 11.1",stroke:"var(--wid-ink)",strokeWidth:"2.1",strokeLinecap:"round",strokeLinejoin:"round",initial:i?{pathLength:1}:{pathLength:0,opacity:0},animate:i?{pathLength:1,opacity:1}:{pathLength:[0,0,1,1,0,0],opacity:[0,0,1,1,0,0]},transition:{...e,times:[0,.56,.67,.84,.94,1]}})]})})]})]})]})]})})},Gv=()=>{const i=Ei(),e=[[{x:46,y:52},{x:46,y:103},{x:46,y:154,active:!0}],[{x:142,y:28,active:!0},{x:142,y:78,active:!0},{x:142,y:128},{x:142,y:178}],[{x:240,y:28,active:!0},{x:240,y:78,active:!0},{x:240,y:128,active:!0},{x:240,y:178,active:!0}],[{x:334,y:72},{x:334,y:134}]],t=28,r=[{pts:[e[0][0],e[1][0],e[2][1],e[3][0]],dur:4.1,delay:0,r:2.9},{pts:[e[0][1],e[1][1],e[2][0],e[3][0]],dur:3.9,delay:.4,r:2.6},{pts:[e[0][2],e[1][3],e[2][2],e[3][1]],dur:4.3,delay:.8,r:2.9},{pts:[e[0][1],e[1][2],e[2][3],e[3][1]],dur:4,delay:1.2,r:2.6},{pts:[e[0][0],e[1][1],e[2][2],e[3][0]],dur:4.2,delay:1.6,r:2.9},{pts:[e[0][2],e[1][1],e[2][1],e[3][1]],dur:4.1,delay:2,r:2.6},{pts:[e[0][1],e[1][0],e[2][0],e[3][0]],dur:3.95,delay:2.4,r:2.9},{pts:[e[0][2],e[1][2],e[2][1],e[3][1]],dur:4.25,delay:2.8,r:2.6},{pts:[e[0][0],e[1][3],e[2][2],e[3][1]],dur:4.35,delay:3.2,r:2.9},{pts:[e[0][2],e[1][0],e[2][2],e[3][0]],dur:4.15,delay:3.6,r:2.6},{pts:[e[0][1],e[1][2],e[2][0],e[3][1]],dur:4.05,delay:3.95,r:2.8}].map(a=>({...a,path:Vv(a.pts,t)})),s=Array.from({length:t+1},(a,o)=>o===0||o===t?0:o===1||o===t-1?.4:o===2||o===t-2?.88:1);return u.jsx("div",{className:"wid-visual-center",children:u.jsxs("div",{className:"wid-svg-wrap",children:[u.jsxs(Ee.div,{className:"wid-float-chip wid-float-chip--top-right",animate:i?void 0:{y:[-2,2.5,-2]},transition:{duration:3.4,repeat:1/0,ease:"easeInOut"},children:[u.jsx("span",{className:"wid-chip-dot"}),u.jsx("span",{children:"agent.run()"})]}),u.jsxs("svg",{className:"wid-svg",viewBox:"0 0 380 206",fill:"none","aria-hidden":"true",children:[e.slice(0,-1).map((a,o)=>a.map((c,l)=>e[o+1].map((h,d)=>u.jsx("line",{x1:c.x,y1:c.y,x2:h.x,y2:h.y,stroke:"var(--wid-line-muted)",strokeWidth:"1"},`e-${o}-${l}-${d}`)))),!i&&r.map((a,o)=>u.jsx(Ee.circle,{r:a.r,fill:"var(--accentColor, #F97316)",animate:{cx:a.path.cx,cy:a.path.cy,opacity:s},transition:{duration:a.dur,delay:a.delay,repeat:1/0,ease:"linear"}},`pulse-${o}`)),e.flat().map((a,o)=>u.jsxs("g",{children:[u.jsx(Ee.circle,{cx:a.x,cy:a.y,fill:"var(--wid-accent-tint)",animate:i?{r:a.active?22:12,opacity:a.active?.6:.2}:{r:a.active?[17,25,17]:[10,15,10],opacity:a.active?[.48,.9,.48]:[.14,.36,.14]},transition:{duration:2.6,delay:o%5*.32,repeat:1/0,ease:"easeInOut"}}),u.jsx("circle",{cx:a.x,cy:a.y,r:"7.4",fill:"var(--wid-node-fill)",stroke:"var(--accentColor, #F97316)",strokeWidth:"1.7"}),u.jsx("circle",{cx:a.x,cy:a.y,r:"3.6",fill:"var(--wid-neural-core)"})]},`n-${o}`))]})]})})},Wv=()=>{const i=Ei(),e=[{full:34,min:10},{full:21,min:4},{full:43,min:7},{full:27,min:5},{full:52,min:8},{full:38,min:5},{full:64,min:11},{full:54,min:10},{full:68,min:13},{full:76,min:18}],t=166,n=14,r=14,s={duration:4.6,repeat:1/0,ease:"easeInOut"};return u.jsx("div",{className:"wid-visual-center",children:u.jsxs("div",{className:"wid-svg-wrap",children:[u.jsxs(Ee.div,{className:"wid-float-chip wid-float-chip--forecast",animate:i?void 0:{y:[-2,2,-2]},transition:{duration:3.1,repeat:1/0,ease:"easeInOut"},children:[u.jsx("svg",{width:"13",height:"10",viewBox:"0 0 14 10",fill:"none","aria-hidden":"true",children:u.jsx("path",{d:"M1 8.5L5.2 4.5L8.2 6.8L13 1.5",stroke:"var(--accentColor, #F97316)",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})}),u.jsx("span",{children:"Precision 98.4% ↑"})]}),u.jsxs("svg",{className:"wid-svg",viewBox:"0 0 326 184",fill:"none","aria-hidden":"true",children:[u.jsxs("defs",{children:[u.jsxs("linearGradient",{id:"widMlArea",x1:"42",y1:"158",x2:"294",y2:"42",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:"0%",stopColor:"var(--accentColor, #F97316)",stopOpacity:"0.035"}),u.jsx("stop",{offset:"48%",stopColor:"var(--accentColor, #F97316)",stopOpacity:"0.14"}),u.jsx("stop",{offset:"100%",stopColor:"var(--accentColor, #F97316)",stopOpacity:"0.3"})]}),u.jsxs("linearGradient",{id:"widMlPeakBar",x1:"0",y1:"90",x2:"0",y2:"166",gradientUnits:"userSpaceOnUse",children:[u.jsx("stop",{offset:"0%",stopColor:"var(--accentColor, #F97316)",stopOpacity:"0.54"}),u.jsx("stop",{offset:"100%",stopColor:"var(--accentColor, #F97316)",stopOpacity:"0.18"})]})]}),[66,94,122,150].map(a=>u.jsx("line",{x1:"22",y1:a,x2:"306",y2:a,stroke:"var(--wid-line-muted)",strokeWidth:"0.9",strokeDasharray:"1.8 3.2",opacity:"0.32"},a)),u.jsx("path",{d:"M 28 136 C 84 130, 156 118, 203 86 C 238 62, 266 51, 294 42 L 294 166 L 28 166 Z",fill:"url(#widMlArea)"}),e.map((a,o)=>{const c=28+o*(n+r),l=t-a.full,h=t-a.min,d=o===e.length-1,p=.02+o*.03,f=p+.16,_=.56+o*.028,v=_+.16;return u.jsx(Ee.rect,{x:c,width:n,rx:"3.5",fill:d?"url(#widMlPeakBar)":"var(--wid-bar-muted)",initial:i?{y:l,height:a.full}:{y:h,height:a.min},animate:i?{y:l,height:a.full}:{y:[h,h,l,l,h,h],height:[a.min,a.min,a.full,a.full,a.min,a.min]},transition:{...s,times:[0,p,f,_,v,1]}},o)}),u.jsx(Ee.path,{d:"M 28 136 C 84 130, 156 118, 203 86 C 238 62, 266 51, 294 42",stroke:"var(--accentColor, #F97316)",strokeWidth:"2.15",strokeLinecap:"round",initial:i?{pathLength:1,pathOffset:0,opacity:1}:{pathLength:0,pathOffset:0,opacity:.95},animate:i?{pathLength:1,pathOffset:0,opacity:1}:{pathLength:[0,0,1,1,0,0],pathOffset:[0,0,0,0,1,1],opacity:[.95,1,1,1,.9,0]},transition:{...s,times:[0,.02,.45,.56,.94,1]}}),u.jsx("circle",{cx:"28",cy:"136",r:"1.9",fill:"var(--accentColor, #F97316)"}),[{x:118.9,y:120.8,delay:0},{x:203,y:86,delay:.55},{x:294,y:42,delay:1.1}].map((a,o)=>u.jsxs("g",{children:[u.jsx(Ee.circle,{cx:a.x,cy:a.y,fill:"var(--wid-accent-tint)",animate:i?{r:10,opacity:.72}:{r:[8.5,13,8.5],opacity:[.45,.92,.45]},transition:{duration:2.4,delay:a.delay,repeat:1/0,ease:"easeInOut"}}),u.jsx("circle",{cx:a.x,cy:a.y,r:"3.2",fill:"var(--accentColor, #F97316)",stroke:"var(--wid-node-fill)",strokeWidth:"1.5"})]},o))]})]})})},jv=()=>{const i=Ei(),[e,t]=ge.useState(!0);ge.useEffect(()=>{if(i)return;const s=window.setInterval(()=>{t(a=>!a)},3300);return()=>window.clearInterval(s)},[i]);const n=[{w1:"72%",w2:"46%",accent:!0},{w1:"84%",w2:"56%",accent:!1},{w1:"64%",w2:"42%",accent:!0},{w1:"78%",w2:"50%",accent:!1},{w1:"70%",w2:"48%",accent:!0},{w1:"82%",w2:"54%",accent:!1},{w1:"74%",w2:"46%",accent:!0}],r=!i&&e;return u.jsx("div",{className:"wid-visual-center",children:u.jsxs("div",{className:"wid-app-stage",children:[u.jsxs(Ee.div,{className:"wid-app-toggle",animate:i?void 0:{y:[-2,2.5,-2]},transition:{duration:3.4,repeat:1/0,ease:"easeInOut"},children:[u.jsx("span",{className:"wid-toggle-track",children:u.jsx(Ee.span,{className:"wid-toggle-dot",animate:{x:r?0:11},transition:{duration:.95,ease:[.22,1,.36,1]}})}),u.jsx("span",{className:"wid-skel wid-skel--dark",style:{width:"16px"}})]}),u.jsx("div",{className:"wid-phone-frame",children:u.jsxs("div",{className:"wid-phone-screen",children:[u.jsx("div",{className:"wid-phone-notch","aria-hidden":"true"}),u.jsxs(Ee.div,{className:"wid-phone-toast",style:{transformOrigin:"center top"},initial:!1,animate:i?{y:0,scale:1,opacity:1}:r?{y:0,scale:1,opacity:1}:{y:-36,scale:.88,opacity:0},transition:r?{type:"spring",stiffness:260,damping:25,mass:.95}:{duration:.85,ease:[.22,1,.36,1]},children:[u.jsx("span",{className:"wid-phone-status-dot"}),u.jsxs("span",{className:"wid-phone-header-lines",children:[u.jsx("span",{className:"wid-skel wid-skel--white",style:{width:"80%"}}),u.jsx("span",{className:"wid-skel wid-skel--white-soft",style:{width:"48%"}})]})]}),u.jsxs(Ee.div,{className:"wid-phone-feed-track",initial:!1,animate:{y:r?-30:0},transition:r?{duration:1.15,ease:[.22,1,.36,1]}:{duration:1.25,ease:[.22,1,.36,1]},children:[u.jsxs("div",{className:"wid-phone-hero",children:[u.jsxs("div",{className:"wid-phone-hero-top",children:[u.jsx("span",{className:"wid-phone-hero-dot"}),u.jsxs("div",{className:"wid-phone-hero-lines",children:[u.jsx("span",{className:"wid-skel wid-skel--dark",style:{width:"80%"}}),u.jsx("span",{className:"wid-skel wid-skel--soft-dark",style:{width:"48%"}})]})]}),u.jsx("span",{className:"wid-skel wid-skel--soft-dark",style:{width:"78%"}})]}),n.map((s,a)=>u.jsxs("div",{className:"wid-phone-row",children:[u.jsx("span",{className:`wid-phone-sq ${s.accent?"wid-phone-sq--accent":"wid-phone-sq--soft"}`}),u.jsxs("div",{className:"wid-phone-lines",children:[u.jsx("span",{className:"wid-skel wid-skel--dark",style:{width:s.w1}}),u.jsx("span",{className:"wid-skel wid-skel--phone-sub",style:{width:s.w2}})]})]},a))]})]})}),u.jsx(Ee.div,{className:"wid-app-heart",animate:i?void 0:{scale:[1,1.1,1],y:[0,-2.5,0]},transition:{duration:2.7,repeat:1/0,ease:"easeInOut"},children:u.jsx("svg",{viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:u.jsx("path",{d:"M8 13.7 C7.7 13.7 2.2 10.1 2.2 6.0 C2.2 4.1 3.7 2.7 5.5 2.7 C6.6 2.7 7.5 3.3 8 4.1 C8.5 3.3 9.4 2.7 10.5 2.7 C12.3 2.7 13.8 4.1 13.8 6.0 C13.8 10.1 8.3 13.7 8 13.7 Z",fill:"#111216"})})}),u.jsx(Ee.div,{className:"wid-app-stars",animate:i?void 0:{y:[2,-2,2]},transition:{duration:3.1,repeat:1/0,ease:"easeInOut"},children:[0,1,2,3,4].map(s=>{const a=s===4;return u.jsx(Ee.svg,{className:a?"wid-star-icon wid-star-muted":"wid-star-icon",viewBox:"0 0 16 16",fill:"none",animate:i||a?void 0:{opacity:[.76,1,.76]},transition:i||a?void 0:{duration:1.8,delay:s*.25,repeat:1/0},"aria-hidden":"true",children:u.jsx("path",{d:"M8 1.2 L9.9 5.4 L14.5 5.9 L11.1 9.0 L12.0 13.5 L8 11.2 L4.0 13.5 L4.9 9.0 L1.5 5.9 L6.1 5.4 Z",fill:"currentColor"})},s)})})]})})},Xv=()=>{const i=Ei(),e={duration:5.2,repeat:1/0,ease:"easeInOut"},t=[[68,70],[166,70],[68,138],[166,138]],n=[{cx:250,fill:"var(--accentColor, #F97316)"},{cx:268,fill:"color-mix(in srgb, var(--accentColor, #F97316) 52%, var(--wid-mock-surface))"},{cx:286,fill:"var(--wid-ink)"}];return u.jsx("div",{className:"wid-visual-center",children:u.jsx("div",{className:"wid-svg-wrap",children:u.jsxs("svg",{className:"wid-svg wid-rag-svg",viewBox:"0 0 360 206",fill:"none","aria-hidden":"true",children:[u.jsx("defs",{children:u.jsx("filter",{id:"widRagShadow",x:"-12%",y:"-12%",width:"124%",height:"132%",children:u.jsx("feDropShadow",{dx:"0",dy:"8",stdDeviation:"8",floodColor:"#000000",floodOpacity:"0.1"})})}),u.jsx("rect",{x:"108",y:"14",width:"182",height:"132",rx:"14",fill:"var(--wid-rag-board-back)",stroke:"var(--wid-mock-border)",strokeWidth:"1.2",opacity:"0.5"}),u.jsx("rect",{x:"82",y:"29",width:"182",height:"132",rx:"14",fill:"var(--wid-rag-board-back)",stroke:"var(--wid-mock-border)",strokeWidth:"1.2",opacity:"0.78"}),u.jsx("rect",{x:"56",y:"44",width:"182",height:"132",rx:"14",fill:"var(--wid-rag-board)",stroke:"var(--wid-mock-border)",strokeWidth:"1.25",filter:"url(#widRagShadow)"}),u.jsx("rect",{x:"68",y:"54",width:"158",height:"9",rx:"4.5",fill:"var(--wid-bar-muted)"}),u.jsxs(Ee.g,{animate:i?void 0:{scale:[1,1,1.03,1.03,1,1]},transition:{...e,times:[0,.16,.34,.62,.78,1]},style:{transformOrigin:"68px 70px"},children:[u.jsx("rect",{x:"68",y:"70",width:"98",height:"68",rx:"6",fill:"var(--wid-accent-tint)"}),u.jsxs(Ee.g,{initial:i?{opacity:1}:{opacity:0},animate:i?{opacity:1}:{opacity:[0,0,1,1,0,0]},transition:{...e,times:[0,.16,.28,.64,.78,1]},children:[u.jsx("rect",{x:"68",y:"70",width:"98",height:"68",rx:"3",fill:"none",stroke:"var(--accentColor, #F97316)",strokeWidth:"1.25",strokeDasharray:"4 4"}),t.map(([r,s],a)=>u.jsx("rect",{x:r-3,y:s-3,width:"6",height:"6",rx:"1",fill:"var(--wid-node-fill)",stroke:"var(--accentColor, #F97316)",strokeWidth:"1.35"},`hdl-${a}`))]})]}),u.jsx("rect",{x:"176",y:"72",width:"48",height:"6.5",rx:"3.25",fill:"var(--wid-bar-muted)"}),u.jsx("rect",{x:"176",y:"84",width:"35",height:"6.5",rx:"3.25",fill:"var(--wid-bar-muted)"}),u.jsx("rect",{x:"176",y:"96",width:"43",height:"6.5",rx:"3.25",fill:"var(--wid-bar-muted)"}),!i&&u.jsx(Ee.rect,{x:"176",y:"114",width:"36",height:"14",rx:"7",fill:"none",stroke:"var(--accentColor, #F97316)",strokeWidth:"1.5",animate:{scale:[.85,1.45,1.7,.85,.85],opacity:[0,.72,0,0,0]},transition:{...e,times:[0,.08,.18,.24,1]},style:{transformOrigin:"194px 121px"}}),u.jsxs(Ee.g,{animate:i?void 0:{scale:[1,.9,1.04,1,1]},transition:{...e,times:[0,.06,.14,.22,1]},style:{transformOrigin:"194px 121px"},children:[u.jsx("rect",{x:"176",y:"114",width:"36",height:"14",rx:"7",fill:"var(--accentColor, #F97316)"}),u.jsx("rect",{x:"190.75",y:"117.75",width:"6.5",height:"6.5",rx:"1.2",fill:"var(--wid-node-fill)",stroke:"var(--accentColor, #F97316)",strokeWidth:"1.1"})]}),u.jsx("rect",{x:"68",y:"147",width:"158",height:"17",rx:"5",fill:"var(--wid-bar-muted)"}),n.map((r,s)=>u.jsx("circle",{cx:r.cx,cy:"141",r:"7.2",fill:r.fill},`sw-${s}`)),u.jsxs(Ee.g,{animate:i?{opacity:.78}:{opacity:[.7,.7,.95,.95,.7,.7]},transition:{...e,times:[0,.16,.36,.62,.84,1]},children:[u.jsx("line",{x1:"170",y1:"141",x2:"218",y2:"101",stroke:"var(--wid-muted)",strokeWidth:"1.2",strokeDasharray:"3.5 3.5"}),u.jsx("circle",{cx:"170",cy:"141",r:"2.8",fill:"var(--wid-muted)"}),u.jsx("circle",{cx:"218",cy:"101",r:"2.8",fill:"var(--wid-muted)"})]}),u.jsx(Ee.path,{d:"M 30 164 C 48 140, 68 135, 94 142 C 126 150, 165 145, 194 121 C 223 97, 246 64, 274 64 C 300 64, 314 78, 326 95",stroke:"var(--wid-rag-curve)",strokeWidth:"1.9",strokeLinecap:"round",initial:i?{pathLength:1,opacity:1}:{pathLength:0,pathOffset:0,opacity:0},animate:i?{pathLength:1,opacity:1}:{pathLength:[0,0,1,1,0,0],pathOffset:[0,0,0,0,1,1],opacity:[0,.92,1,1,.9,0]},transition:{...e,times:[0,.16,.42,.64,.84,1]}}),u.jsx(Ee.rect,{x:"26.5",y:"160.5",width:"7",height:"7",rx:"1.2",fill:"var(--wid-node-fill)",stroke:"var(--wid-rag-curve)",strokeWidth:"1.45",animate:i?void 0:{scale:[.95,1.12,1,.95,.95],opacity:[.8,1,1,.8,.8]},transition:{...e,times:[0,.22,.62,.84,1]},style:{transformOrigin:"30px 164px"}}),u.jsx(Ee.rect,{x:"322.5",y:"91.5",width:"7",height:"7",rx:"1.2",fill:"var(--wid-node-fill)",stroke:"var(--wid-rag-curve)",strokeWidth:"1.45",animate:i?void 0:{scale:[.95,.95,1.12,1,.95],opacity:[.8,.8,1,.95,.8]},transition:{...e,times:[0,.34,.46,.84,1]},style:{transformOrigin:"326px 95px"}}),u.jsxs(Ee.g,{animate:i?{x:244,y:98}:{x:[186,186,166,244,244,186,186],y:[124,124,136,98,98,124,124]},transition:{...e,times:[0,.14,.28,.44,.66,.84,1]},children:[u.jsx(Ee.g,{animate:i?void 0:{scale:[1,.84,1,.94,1,1]},transition:{...e,times:[0,.06,.16,.28,.44,1]},style:{transformOrigin:"0px 0px"},children:u.jsx("path",{d:"M 0 0 L 11.5 7.4 L 6.2 8.7 L 3.8 13.8 Z",fill:"var(--wid-ink)",stroke:"var(--wid-node-fill)",strokeWidth:"1.35",strokeLinejoin:"round"})}),u.jsxs("g",{transform:"translate(10, 11)",children:[u.jsx("rect",{x:"0",y:"0",width:"24",height:"11.5",rx:"5.75",fill:"var(--accentColor, #F97316)"}),u.jsx("text",{x:"12",y:"8.1",textAnchor:"middle",fill:"#0b0c10",fontSize:"6.8",fontFamily:"Geist, -apple-system, sans-serif",fontWeight:"700",children:"You"})]})]})]})})})},qv=()=>{const i=Ei(),e=[40,103,166],t=[{y:40,label:"JETSON"},{y:102,label:"API"},{y:164,label:"CLOUD"}],n=28,r=["M 114 40 C 184 40, 204 104, 267 104","M 114 103 C 178 103, 212 104, 267 104","M 114 166 C 184 166, 204 104, 267 104","M 355 105 C 418 105, 434 40, 496 40","M 355 105 C 415 105, 440 102, 496 102","M 355 105 C 418 105, 434 164, 496 164"],s=yr([114,40],[184,40],[204,104],[267,104],n),a=yr([114,103],[178,103],[212,104],[267,104],n),o=yr([114,166],[184,166],[204,104],[267,104],n),c=yr([355,105],[418,105],[434,40],[496,40],n),l=yr([355,105],[415,105],[440,102],[496,102],n),h=yr([355,105],[418,105],[434,164],[496,164],n),d=[{path:s,delay:0,dur:2.65,r:3},{path:a,delay:.9,dur:2.45,r:2.8},{path:o,delay:1.75,dur:2.65,r:3},{path:c,delay:1.3,dur:2.65,r:3},{path:l,delay:.45,dur:2.45,r:2.8},{path:h,delay:2.05,dur:2.65,r:3}],p=Array.from({length:n+1},(f,_)=>_<=1||_>=n-1?0:_===2||_===n-2?.4:_===3||_===n-3?.82:1);return u.jsx("div",{className:"wid-edge-stage",children:u.jsxs("svg",{className:"wid-edge-svg",viewBox:"0 0 580 206",fill:"none","aria-hidden":"true",children:[u.jsxs("defs",{children:[u.jsxs("radialGradient",{id:"widCloudHalo",cx:"50%",cy:"50%",r:"50%",children:[u.jsx("stop",{offset:"0%",stopColor:"var(--accentColor, #F97316)",stopOpacity:"0.38"}),u.jsx("stop",{offset:"55%",stopColor:"var(--accentColor, #F97316)",stopOpacity:"0.15"}),u.jsx("stop",{offset:"100%",stopColor:"var(--accentColor, #F97316)",stopOpacity:"0"})]}),u.jsxs("linearGradient",{id:"widCloudFill",x1:"20%",y1:"0%",x2:"80%",y2:"100%",children:[u.jsx("stop",{offset:"0%",stopColor:"var(--wid-mock-surface)"}),u.jsx("stop",{offset:"100%",stopColor:"var(--wid-mock-inner)"})]}),u.jsx("filter",{id:"widCloudShadow",x:"-20%",y:"-25%",width:"140%",height:"165%",children:u.jsx("feDropShadow",{dx:"0",dy:"4",stdDeviation:"6",floodColor:"#F97316",floodOpacity:"0.18"})})]}),e.map((f,_)=>u.jsxs("g",{children:[u.jsx("rect",{x:"18",y:f-18,width:"96",height:"36",rx:"9",fill:"var(--wid-mock-surface)",stroke:"var(--wid-mock-border)",strokeWidth:"1.2"}),u.jsx("rect",{x:"31",y:f-7,width:"38",height:"5",rx:"2.5",fill:"var(--wid-bar-dark)"}),u.jsx("rect",{x:"31",y:f+2,width:"24",height:"4.5",rx:"2.2",fill:"var(--wid-bar-muted)"}),u.jsx(Ee.circle,{cx:"99",cy:f,fill:"var(--accentColor, #F97316)",animate:i?{r:3.5,opacity:.9}:{r:[3,4.2,3],opacity:[.45,1,.45]},transition:{duration:1.9,delay:_*.42,repeat:1/0}})]},`srv-${_}`)),r.map((f,_)=>u.jsxs("g",{children:[u.jsx("path",{d:f,stroke:"var(--wid-line-muted)",strokeWidth:"1.05",opacity:"0.7"}),u.jsx(Ee.path,{d:f,stroke:"var(--wid-accent-bar-mid)",strokeWidth:"1.25",strokeDasharray:"6 9",strokeLinecap:"round",animate:i?void 0:{strokeDashoffset:[0,-30]},transition:{duration:2.5,repeat:1/0,ease:"linear"}})]},`lane-${_}`)),!i&&d.map((f,_)=>u.jsx(Ee.circle,{r:f.r,fill:"var(--accentColor, #F97316)",animate:{cx:f.path.cx,cy:f.path.cy,opacity:p},transition:{duration:f.dur,delay:f.delay,repeat:1/0,repeatDelay:.45,ease:"linear"}},`ep-${_}`)),u.jsx(Ee.circle,{cx:"311",cy:"96",fill:"url(#widCloudHalo)",animate:i?{r:66}:{r:[58,76,58],opacity:[.76,1,.76]},transition:{duration:2.8,repeat:1/0,ease:"easeInOut"}}),u.jsx(Ee.circle,{cx:"311",cy:"107",r:"32",fill:"none",stroke:"var(--wid-accent-bar-mid)",strokeWidth:"1.2",strokeDasharray:"2 5",animate:i?void 0:{rotate:360},transition:{duration:18,repeat:1/0,ease:"linear"},style:{transformOrigin:"311px 107px"}}),u.jsx("path",{d:"M 282.84 119.56 A 15.84 15.84 0 0 1 276.29 89.3 A 12.67 12.67 0 0 1 292.9 80.17 A 22 22 0 0 1 335.36 91.45 A 14.52 14.52 0 1 1 340.48 119.56 Z",fill:"url(#widCloudFill)",stroke:"var(--accentColor, #F97316)",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",filter:"url(#widCloudShadow)"}),!i&&u.jsx(Ee.path,{d:"M 164 176 H 264 L 274 162 L 283 190 L 293 154 L 302 184 L 311 176 H 442",stroke:"var(--accentColor, #F97316)",strokeWidth:"1.75",strokeLinecap:"round",strokeLinejoin:"round",initial:{pathLength:0,pathOffset:0,opacity:0},animate:{pathLength:[0,1,1,0,0],pathOffset:[0,0,0,1,1],opacity:[.92,1,1,.9,0]},transition:{duration:3.1,times:[0,.36,.56,.9,1],repeat:1/0,repeatDelay:.4,ease:"easeInOut"}}),t.map((f,_)=>u.jsxs("g",{children:[u.jsx(Ee.circle,{cx:"514",cy:f.y,fill:"none",stroke:"var(--wid-accent-bar-mid)",strokeWidth:"1",animate:i?{r:24,opacity:.4}:{r:[18,28,18],opacity:[.58,.14,.58]},transition:{duration:2.5,delay:_*.45,repeat:1/0}}),u.jsx("circle",{cx:"514",cy:f.y,r:"18",fill:"var(--wid-node-fill)",stroke:"var(--wid-line-muted)",strokeWidth:"1.4"}),u.jsx("text",{x:"514",y:f.y+3.2,textAnchor:"middle",fill:"var(--wid-ink)",fontSize:"7.5",fontFamily:"Geist Mono, monospace",fontWeight:"600",letterSpacing:"0.06em",children:f.label})]},f.label))]})})},ku=({variant:i})=>{switch(i){case"software":return u.jsx(Hv,{});case"agents":return u.jsx(Gv,{});case"ml":return u.jsx(Wv,{});case"apps":return u.jsx(jv,{});case"rag":return u.jsx(Xv,{});case"edge":return u.jsx(qv,{})}},Yv=[{num:"01",tag:"FULL-STACK",title:"Full-Stack Software & APIs",description:"Production backends, real-time tracking platforms, and scalable REST APIs built with Python, FastAPI, Django, React, Node.js, PostgreSQL, and MongoDB.",visual:"software",span:7},{num:"02",tag:"AI AGENTS",title:`AI Agents
& Automation`,description:"Autonomous conversational assistants, voice AI chatbots, and multi-agent N8N & LangGraph workflows engineered to reason and automate real work.",visual:"agents",span:5},{num:"03",tag:"ML & VISION",title:"Computer Vision & ML",description:"YOLOv8 detection, OpenCV inspection pipelines, and scikit-learn predictive models delivering up to 98.4% precision across industrial camera feeds.",visual:"ml",span:4},{num:"04",tag:"WEB APPS",title:"Interactive Web Platforms",description:"Responsive React & TypeScript web apps and live operator dashboards built cleanly for speed, intuitive UX, and seamless cross-device usability.",visual:"apps",span:4},{num:"05",tag:"RAG & NLP",title:`RAG & NLP
Systems`,description:"Custom retrieval-augmented pipelines using LangChain, Hugging Face, and OpenAI to turn complex PDFs and policies into accurate instant answers.",visual:"rag",span:4},{num:"06",tag:"EDGE & DEVOPS",title:"Edge AI & Deployment",description:"Deploying optimized inference models directly onto NVIDIA Jetson edge hardware and cloud containers so intelligent systems run fast and reliably.",visual:"edge",span:12}],Kv=()=>{const i=Tc(),e=()=>{i("/work")};return u.jsx("section",{id:"whatido",className:"whatido-section","aria-label":"What I do — Core capabilities",children:u.jsxs("div",{className:"whatido-container",children:[u.jsxs(Ee.div,{className:"whatido-eyebrow",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.55,ease:pt},children:[u.jsx("span",{className:"whatido-eyebrow-num",children:"(02)"}),u.jsx("span",{className:"whatido-eyebrow-line","aria-hidden":"true"}),u.jsx("span",{className:"whatido-eyebrow-label",children:"WHAT I DO"})]}),u.jsxs("div",{className:"whatido-header",children:[u.jsxs(Ee.h2,{className:"whatido-heading",initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.65,delay:.05,ease:pt},children:[u.jsx("span",{className:"whatido-heading-line",children:"AI & Software,"}),u.jsxs("span",{className:"whatido-heading-line",children:["built to ",u.jsx("em",{className:"whatido-heading-serif",children:"scale"}),u.jsx("span",{className:"whatido-heading-dot",children:"."})]})]}),u.jsx(Ee.p,{className:"whatido-summary",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.65,delay:.12,ease:pt},children:"Autonomous AI agents, RAG pipelines, edge computer vision, and full-stack platforms — six specialized capabilities engineered from architecture to production."})]}),u.jsx("div",{className:"whatido-bento-grid",children:Yv.map((t,n)=>{const r=t.span===12;return u.jsx(Ee.article,{className:`wid-card wid-card--span-${t.span}${r?" wid-card--wide":""}`,onClick:e,role:"button",tabIndex:0,onKeyDown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),e())},"data-cursor":"disable",initial:{opacity:0,y:36,scale:.985},whileInView:{opacity:1,y:0,scale:1},viewport:Rt,transition:{duration:.68,delay:xd(n,.08,.36),ease:pt},children:r?u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"wid-card-body wid-card-body--wide",children:[u.jsxs("div",{className:"wid-card-meta",children:[u.jsx("span",{className:"wid-card-pill",children:t.tag}),u.jsx("span",{className:"wid-card-num",children:t.num})]}),u.jsxs("div",{className:"wid-card-title-row",children:[u.jsx("h3",{className:"wid-card-title",children:t.title}),u.jsx("span",{className:"wid-card-arrow","aria-hidden":"true",children:"→"})]}),u.jsx("p",{className:"wid-card-desc",children:t.description})]}),u.jsxs("div",{className:"wid-card-visual wid-card-visual--wide",children:[u.jsx("div",{className:"wid-card-grid-bg","aria-hidden":"true"}),u.jsx(ku,{variant:t.visual})]})]}):u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"wid-card-visual",children:[u.jsx("div",{className:"wid-card-grid-bg","aria-hidden":"true"}),u.jsx(ku,{variant:t.visual})]}),u.jsxs("div",{className:"wid-card-body",children:[u.jsxs("div",{className:"wid-card-meta",children:[u.jsx("span",{className:"wid-card-pill",children:t.tag}),u.jsx("span",{className:"wid-card-num",children:t.num})]}),u.jsxs("div",{className:"wid-card-title-row",children:[u.jsx("h3",{className:"wid-card-title",children:t.title}),u.jsx("span",{className:"wid-card-arrow","aria-hidden":"true",children:"→"})]}),u.jsx("p",{className:"wid-card-desc",children:t.description})]})]})},t.num)})}),u.jsx(Ee.div,{className:"whatido-footer-cta",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.6,delay:.14,ease:pt},children:u.jsxs("button",{type:"button",className:"wid-all-btn",onClick:e,"data-cursor":"disable",children:[u.jsxs("span",{className:"wid-all-btn__text",children:["All ",xf.length," projects"]}),u.jsx("span",{className:"wid-all-btn__icon","aria-hidden":"true",children:u.jsxs("span",{className:"wid-all-btn__track",children:[u.jsxs("svg",{className:"wid-all-arrow wid-all-arrow--front",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),u.jsx("polyline",{points:"12 5 19 12 12 19"})]}),u.jsxs("svg",{className:"wid-all-arrow wid-all-arrow--back",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round",children:[u.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),u.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})})]})})]})})},$v=yf,Zv=()=>{const i=Tc();ge.useEffect(()=>{const v=window.setTimeout(()=>{yd(()=>import("./WorkPage-PIz3uK92.js"),__vite__mapDeps([0,1,2,3,4,5,6]),import.meta.url)},500);return()=>window.clearTimeout(v)},[]);const e=ge.useRef(null),t=ge.useRef(null),n=ge.useRef(null),[r,s]=ge.useState(0),[a,o]=ge.useState(typeof window<"u"?window.innerHeight:900),c=ge.useCallback(()=>{if(typeof window>"u")return!0;const v=window.innerHeight>window.innerWidth;return!(window.innerWidth<1024||v&&window.innerWidth<=1050)},[]),[l,h]=ge.useState(c),d=ge.useCallback(()=>{if(t.current?o(t.current.offsetHeight||window.innerHeight):typeof window<"u"&&o(window.innerHeight),!c()){s(0);return}if(n.current){const v=Math.max(0,n.current.scrollWidth-window.innerWidth);s(v)}},[c]);ge.useEffect(()=>{const v=()=>{h(c()),d()};d(),window.addEventListener("resize",v),document.fonts&&document.fonts.ready.then(d);const g=setTimeout(d,150),m=setTimeout(d,500);return()=>{window.removeEventListener("resize",v),clearTimeout(g),clearTimeout(m)}},[c,d]);const{scrollYProgress:p}=Td({target:e,offset:["start start","end end"]}),f=Cd(p,{stiffness:220,damping:34,mass:.08,restDelta:1e-4}),_=Rc(f,[0,.9],[0,-r],{clamp:!0});return u.jsx("section",{className:"work-section",id:"work",ref:e,style:{height:l&&r>0?`${Math.round(r*1.14)+a}px`:void 0},children:u.jsx("div",{className:"work-pin-stage",ref:t,children:u.jsxs(Ee.div,{className:"work-horizontal-track",ref:n,style:l?{x:_}:void 0,children:[u.jsxs("div",{className:"work-intro-block",children:[u.jsxs("div",{className:"work-tag",children:[u.jsx("span",{className:"work-tag-num",children:"(03)"}),u.jsx("span",{className:"work-tag-line","aria-hidden":"true"}),u.jsx("span",{className:"work-tag-label",children:"SELECTED WORK"})]}),u.jsxs("h2",{className:"work-heading",children:[u.jsxs("span",{className:"work-heading-desktop",children:["Work that",u.jsx("br",{}),u.jsx("span",{className:"work-heading-accent",children:"moves"})," the",u.jsx("br",{}),"needle."]}),u.jsxs("span",{className:"work-heading-mobile",children:[u.jsxs("span",{className:"work-heading-m-line1",children:["Work that ",u.jsx("span",{className:"work-heading-accent",children:"moves"})]}),u.jsx("span",{className:"work-heading-m-line2",children:"the needle."})]})]}),u.jsxs("p",{className:"work-desc",children:[u.jsx("span",{className:"work-desc-brands",children:"A few of the brands I've designed, built and grown with."}),u.jsx("span",{className:"work-desc-scroll",children:"Scroll to explore."})]})]}),$v.map((v,g)=>u.jsxs(Ee.div,{className:"work-card",initial:l?void 0:{opacity:0,y:30},whileInView:l?void 0:{opacity:1,y:0},viewport:l?void 0:{once:!0,margin:"-40px"},transition:l?void 0:{duration:.55,ease:[.16,1,.3,1]},children:[u.jsxs("div",{className:"work-card-bg",children:[v.mockup?u.jsx(Mf,{variant:v.mockup}):u.jsx("img",{src:v.image,alt:v.title,className:"work-card-img",loading:"lazy",draggable:!1,onLoad:d}),u.jsx("div",{className:"work-card-overlay","aria-hidden":"true"})]}),u.jsx("span",{className:"work-card-number","aria-hidden":"true",children:String(g+1).padStart(2,"0")}),u.jsxs("div",{className:"work-card-bottom",children:[u.jsxs("div",{className:"work-card-meta",children:[u.jsx("span",{className:"work-card-meta-category",children:v.category}),u.jsx("h3",{className:"work-card-title",children:v.title})]}),u.jsx("p",{className:"work-card-tagline",children:v.tagline}),u.jsx("div",{className:"work-card-tools",children:v.tools.map(m=>u.jsx("span",{className:"work-card-tool-tag",children:m},m))})]})]},v.title)),u.jsxs(Ee.div,{className:"work-card work-card--view-all",role:"link",tabIndex:0,"data-cursor":"pointer","aria-label":"View all work",onClick:()=>i("/work"),onKeyDown:v=>{(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),i("/work"))},initial:l?void 0:{opacity:0,y:30},whileInView:l?void 0:{opacity:1,y:0},viewport:l?void 0:{once:!0,margin:"-40px"},transition:l?void 0:{duration:.55,ease:[.16,1,.3,1]},children:[u.jsx("div",{className:"work-view-all-circle","aria-hidden":"true",children:u.jsx("span",{className:"work-view-all-arrow",children:"→"})}),u.jsx("span",{className:"work-view-all-text",children:"View all work"})]})]})})})},Jv=[{value:12,suffix:"+",label:"PROJECTS DELIVERED"},{value:25,suffix:"+",label:"CORE TECHNOLOGIES"},{value:2,suffix:"+",label:"YEARS EXPERIENCE"},{value:98.4,decimals:1,suffix:"%",label:"PEAK MODEL PRECISION"}];function Kr(i,e){return e>0?i.toFixed(e):String(Math.round(i))}function Qv({value:i,decimals:e=0,suffix:t="",active:n,delay:r=0}){const s=Ei(),[a,o]=ge.useState(()=>Kr(s?i:0,e)),c=ge.useRef(!1);return ge.useEffect(()=>{if(s){o(Kr(i,e));return}if(!n||c.current)return;c.current=!0;const l=E0(0,i,{duration:1.9,delay:r,ease:[.25,.46,.45,.94],onUpdate:h=>{o(Kr(h,e))},onComplete:()=>{o(Kr(i,e))}});return()=>l.stop()},[n,i,e,r,s]),u.jsxs("span",{className:"work-stats-value",children:[a,t&&u.jsx("span",{className:"work-stats-suffix",children:t})]})}const ex=()=>{const i=ge.useRef(null),e=A0(i,{once:!0,amount:.15});return u.jsx("section",{className:"work-stats-section","aria-label":"Engineering metrics",children:u.jsx("div",{className:"work-stats-inner",children:u.jsx("div",{className:"work-stats-grid",ref:i,children:Jv.map((t,n)=>u.jsxs(Ee.div,{className:"work-stats-cell",initial:{opacity:0,y:24},animate:e?{opacity:1,y:0}:{opacity:0,y:24},transition:{duration:.75,delay:n*.06,ease:pt},children:[u.jsx(Qv,{value:t.value,decimals:t.decimals,suffix:t.suffix,active:e,delay:n*.06}),u.jsx(Ee.span,{className:"work-stats-label",initial:{opacity:0,y:10},animate:e?{opacity:1,y:0}:{opacity:0,y:10},transition:{duration:.7,delay:n*.06+.1,ease:pt},children:t.label})]},t.label))})})})};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=(...i)=>i.filter((e,t,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nx=i=>i.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase());/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=i=>{const e=nx(i);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var No={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ix=i=>{for(const e in i)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1},rx=ge.createContext({}),sx=()=>ge.useContext(rx),ax=ge.forwardRef(({color:i,size:e,strokeWidth:t,absoluteStrokeWidth:n,className:r="",children:s,iconNode:a,...o},c)=>{const{size:l=24,strokeWidth:h=2,absoluteStrokeWidth:d=!1,color:p="currentColor",className:f=""}=sx()??{},_=n??d?Number(t??h)*24/Number(e??l):t??h;return ge.createElement("svg",{ref:c,...No,width:e??l??No.width,height:e??l??No.height,stroke:i??p,strokeWidth:_,className:Gh("lucide",f,r),...!s&&!ix(o)&&{"aria-hidden":"true"},...o},[...a.map(([v,g])=>ge.createElement(v,g)),...Array.isArray(s)?s:[s]])});/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=(i,e)=>{const t=ge.forwardRef(({className:n,...r},s)=>ge.createElement(ax,{ref:s,iconNode:e,className:Gh(`lucide-${tx(zu(i))}`,`lucide-${i}`,n),...r}));return t.displayName=zu(i),t};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2",key:"by2w9f"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4",key:"xkn7yn"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2",key:"1cgmvn"}]],Vu=ox("workflow",cx);function Hu(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M18.25 0c-3.05 0-5.52 2.477-5.52 5.523 0 3.842-3.125 6.967-6.972 6.967-1.506 0-2.894-.46-4.03-1.26 1.105 1.98 2.765 3.6 4.759 4.67v2.51c0 3.04 2.428 5.56 5.463 5.59 3.07 0 5.58-2.46 5.58-5.52V15.9c3.64-1.96 6.16-5.8 6.23-10.208v-.165C23.76 2.477 21.28 0 18.25 0ZM5.758.0002C2.715.0002.2399 2.477.2399 5.523c0 3.044 2.4751 5.517 5.5181 5.517 3.044 0 5.512-2.473 5.512-5.517 0-3.046-2.468-5.5228-5.512-5.5228Z"},child:[]}]})(i)}function lx(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"m12 1.608 12 20.784H0Z"},child:[]}]})(i)}function Gu(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"},child:[]}]})(i)}function ux(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-6.168 3.564.015-5.31zm21.43 5.311l-.014-5.31L12.46 0v24l4.095-2.378V14.87l3.092 1.788-.018-4.618-3.074-1.756V7.603l6.168 3.564z"},child:[]}]})(i)}function Wu(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"},child:[]}]})(i)}function dx(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M15.601 5.53c-1.91.035-3.981.91-5.63 2.56-2.93 2.93-2.083 8.53-1.088 9.525.805.804 6.595 1.843 9.526-1.088a9.74 9.74 0 0 0 .584-.643c.043-.292.205-.66.489-1.106a1.848 1.848 0 0 1-.537.176c-.144.265-.37.55-.676.855-.354.335-.607.554-.76.656a.795.795 0 0 1-.437.152c-.35 0-.514-.308-.494-.924-.22.316-.425.549-.612.7a.914.914 0 0 1-.578.224c-.194 0-.36-.09-.496-.273a1.03 1.03 0 0 1-.193-.507 4.016 4.016 0 0 1-.726.583c-.224.132-.47.197-.74.197-.3 0-.543-.096-.727-.288a.978.978 0 0 1-.257-.524v.004c-.3.276-.564.48-.79.611a1.295 1.295 0 0 1-.649.197.693.693 0 0 1-.571-.275c-.145-.183-.218-.43-.218-.739 0-.464.101-1.02.302-1.67.201-.65.445-1.25.733-1.797l.842-.312a.21.21 0 0 1 .06-.013c.063 0 .116.047.157.14.04.095.061.221.061.38 0 .451-.104.888-.312 1.31-.207.422-.532.873-.974 1.352-.018.23-.027.388-.027.474 0 .193.036.345.106.458.071.113.165.169.282.169a.71.71 0 0 0 .382-.13c.132-.084.333-.26.602-.523.028-.418.187-.798.482-1.142.324-.38.685-.569 1.08-.569.206 0 .37.054.494.16a.524.524 0 0 1 .186.417c0 .458-.486.829-1.459 1.114.088.43.32.646.693.646a.807.807 0 0 0 .417-.117c.129-.076.321-.243.575-.497.032-.252.118-.495.259-.728.182-.3.416-.544.701-.73.285-.185.537-.278.756-.278.276 0 .47.127.58.381l.677-.374h.186l-.292.971c-.15.488-.226.823-.226 1.004 0 .19.067.285.202.285.086 0 .181-.045.285-.137.104-.092.25-.232.437-.42v.001c.143-.155.274-.32.392-.494-.19-.084-.285-.21-.285-.375 0-.17.058-.352.174-.545.116-.194.275-.29.479-.29.172 0 .258.088.258.265 0 .139-.05.338-.149.596.367-.04.687-.32.961-.842l.228-.01c1.059-2.438.828-5.075-.83-6.732-1.019-1.02-2.408-1.5-3.895-1.471zm4.725 8.203a8.938 8.938 0 0 1-1.333 2.151 1.09 1.09 0 0 0-.012.147c0 .168.047.309.14.423.092.113.206.17.34.17.296 0 .714-.264 1.254-.787-.001.04-.003.08-.003.121 0 .146.012.368.036.666l.733-.172c0-.2.003-.357.01-.474.01-.157.033-.33.066-.517.02-.11.07-.216.152-.315l.186-.216a5.276 5.276 0 0 1 .378-.397c.062-.055.116-.099.162-.13a.26.26 0 0 1 .123-.046c.055 0 .083.035.083.106 0 .07-.052.236-.156.497-.194.486-.292.848-.292 1.084 0 .175.046.314.136.418a.45.45 0 0 0 .358.155c.365 0 .803-.269 1.313-.808v-.381c-.361.426-.623.64-.784.64-.109 0-.163-.067-.163-.2 0-.1.065-.316.195-.65.19-.486.285-.836.285-1.048a.464.464 0 0 0-.112-.319.36.36 0 0 0-.282-.127c-.165 0-.354.077-.567.233-.213.156-.5.436-.863.84.053-.262.165-.622.335-1.08l-.809.156a6.54 6.54 0 0 0-.399 1.074c-.04.156-.07.316-.092.48a7.447 7.447 0 0 1-.49.45.38.38 0 0 1-.229.08.208.208 0 0 1-.174-.082.352.352 0 0 1-.064-.222c0-.1.019-.214.056-.343.038-.13.12-.373.249-.731l.308-.849zm-17.21-2.927c-.863-.016-1.67.263-2.261.854-1.352 1.352-1.07 3.827.631 5.527 1.7 1.701 4.95 1.21 5.527.632.467-.466 1.07-3.827-.631-5.527-.957-.957-2.158-1.465-3.267-1.486zm12.285.358h.166v.21H15.4zm.427 0h.166v.865l.46-.455h.195l-.364.362.428.684h-.198l-.357-.575-.164.166v.41h-.166zm1.016 0h.166v.21h-.166zm.481.122h.166v.288h.172v.135h-.172v.717c0 .037.006.062.02.075.012.013.037.02.074.02a.23.23 0 0 0 .078-.01v.141a.802.802 0 0 1-.136.014.23.23 0 0 1-.15-.043.15.15 0 0 1-.052-.123v-.79h-.141v-.136h.141zm-3.562.258c.081 0 .15.012.207.038.057.024.1.061.13.11s.045.106.045.173h-.176c-.006-.111-.075-.167-.208-.167a.285.285 0 0 0-.164.041.134.134 0 0 0-.06.117c0 .035.015.065.045.088.03.024.08.044.15.06l.16.039a.47.47 0 0 1 .224.105c.047.046.07.108.07.186a.3.3 0 0 1-.052.175.327.327 0 0 1-.152.116.585.585 0 0 1-.226.041c-.136 0-.24-.03-.309-.088-.069-.059-.105-.149-.109-.269h.176c.004.037.01.065.017.084a.166.166 0 0 0 .034.054c.044.043.112.065.204.065a.31.31 0 0 0 .177-.045.139.139 0 0 0 .067-.119.116.116 0 0 0-.038-.09.287.287 0 0 0-.124-.055l-.156-.038a1.248 1.248 0 0 1-.159-.05.359.359 0 0 1-.098-.061.22.22 0 0 1-.058-.083.32.32 0 0 1-.016-.108c0-.096.036-.174.109-.232a.45.45 0 0 1 .29-.087zm1.035 0a.46.46 0 0 1 .202.043.351.351 0 0 1 .187.212.577.577 0 0 1 .023.126h-.168a.256.256 0 0 0-.078-.168.242.242 0 0 0-.17-.06.248.248 0 0 0-.155.05.306.306 0 0 0-.1.144.662.662 0 0 0-.034.224.58.58 0 0 0 .035.214.299.299 0 0 0 .101.135.261.261 0 0 0 .157.048c.142 0 .227-.084.256-.252h.167a.519.519 0 0 1-.065.22.35.35 0 0 1-.146.138.464.464 0 0 1-.216.048.448.448 0 0 1-.246-.066.441.441 0 0 1-.161-.192.703.703 0 0 1-.057-.293c0-.085.01-.163.032-.233a.522.522 0 0 1 .095-.182.403.403 0 0 1 .15-.117.453.453 0 0 1 .191-.04zm.603.03h.166v1.046H15.4zm1.443 0h.166v1.046h-.166zm-5.05.618c-.08 0-.2.204-.356.611-.155.407-.308.977-.459 1.71.281-.312.509-.662.683-1.05.175-.387.262-.72.262-.999a.455.455 0 0 0-.036-.197c-.025-.05-.056-.075-.093-.075zm4.662 1.797c-.221 0-.431.188-.629.563-.197.376-.296.722-.296 1.038 0 .12.029.216.088.29a.273.273 0 0 0 .223.111c.221 0 .43-.188.625-.565.196-.377.294-.725.294-1.043a.457.457 0 0 0-.083-.29.269.269 0 0 0-.222-.104zm-2.848.007c-.146 0-.285.11-.417.333-.133.222-.2.51-.2.866.566-.159.849-.452.849-.881 0-.212-.077-.318-.232-.318Z"},child:[]}]})(i)}function ju(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z"},child:[]}]})(i)}function Xu(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12.005 0L4.952 7.053a9.865 9.865 0 000 14.022 9.866 9.866 0 0014.022 0c3.984-3.9 3.986-10.205.085-14.023l-1.744 1.743c2.904 2.905 2.904 7.634 0 10.538s-7.634 2.904-10.538 0-2.904-7.634 0-10.538l4.647-4.646.582-.665zm3.568 3.899a1.327 1.327 0 00-1.327 1.327 1.327 1.327 0 001.327 1.328A1.327 1.327 0 0016.9 5.226 1.327 1.327 0 0015.573 3.9z"},child:[]}]})(i)}function qu(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"},child:[]}]})(i)}function Yu(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z"},child:[]}]})(i)}function Ku(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M11.8992.8525C8.735.8525 6.17 3.4175 6.17 6.5817c0 2.102 1.1321 3.9398 2.8198 4.9366l1.6412-2.7849c.0411-.0699.0176-.1593-.0495-.2048-.6233-.4227-1.0328-1.137-1.0328-1.947 0-1.298 1.0524-2.3504 2.3505-2.3504 1.2981 0 2.3505 1.0524 2.3505 2.3505 0 .8098-.4095 1.5242-1.0328 1.947-.0671.0454-.0907.1348-.0495.2047l1.6414 2.785c1.6878-.9969 2.8199-2.8346 2.8199-4.9367 0-3.1642-2.5653-5.7292-5.7295-5.7292zm-6.17 10.8366C2.565 11.6891 0 14.2541 0 17.4183c0 3.1642 2.565 5.7292 5.7292 5.7292 3.1798 0 5.8074-2.6995 5.7275-5.8762H8.2313c-.0847 0-.1513.0717-.1519.1564-.0082 1.266-1.0644 2.3411-2.3502 2.3411-1.2981 0-2.3505-1.0524-2.3505-2.3505 0-1.2982 1.0524-2.3505 2.3505-2.3505.34 0 .663.0724.9547.2022.0713.0318.1566.0077.1962-.0595l1.6464-2.7935c-.8273-.4636-1.7815-.7279-2.7973-.7279zm15.4424.7614l-1.6366 2.7878c-.041.07-.0172.1594.05.2048.624.4217 1.0348 1.1354 1.0363 1.9452.0022 1.298-1.0483 2.352-2.3465 2.3542-1.298.0023-2.3523-1.0482-2.3545-2.3462-.0015-.8098.4068-1.5248 1.0294-1.9486.067-.0457.0905-.1353.0492-.2051l-1.6464-2.7818c-1.6859.9998-2.8146 2.8394-2.811 4.9415.0056 3.1641 2.575 5.7248 5.7393 5.7192 3.1641-.0054 5.7246-2.575 5.7192-5.7392-.0037-2.1022-1.139-3.938-2.8284-4.9318z"},child:[]}]})(i)}function $u(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"},child:[]}]})(i)}function Zu(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M16.361 10.26a.894.894 0 0 0-.558.47l-.072.148.001.207c0 .193.004.217.059.353.076.193.152.312.291.448.24.238.51.3.872.205a.86.86 0 0 0 .517-.436.752.752 0 0 0 .08-.498c-.064-.453-.33-.782-.724-.897a1.06 1.06 0 0 0-.466 0zm-9.203.005c-.305.096-.533.32-.65.639a1.187 1.187 0 0 0-.06.52c.057.309.31.59.598.667.362.095.632.033.872-.205.14-.136.215-.255.291-.448.055-.136.059-.16.059-.353l.001-.207-.072-.148a.894.894 0 0 0-.565-.472 1.02 1.02 0 0 0-.474.007Zm4.184 2c-.131.071-.223.25-.195.383.031.143.157.288.353.407.105.063.112.072.117.136.004.038-.01.146-.029.243-.02.094-.036.194-.036.222.002.074.07.195.143.253.064.052.076.054.255.059.164.005.198.001.264-.03.169-.082.212-.234.15-.525-.052-.243-.042-.28.087-.355.137-.08.281-.219.324-.314a.365.365 0 0 0-.175-.48.394.394 0 0 0-.181-.033c-.126 0-.207.03-.355.124l-.085.053-.053-.032c-.219-.13-.259-.145-.391-.143a.396.396 0 0 0-.193.032zm.39-2.195c-.373.036-.475.05-.654.086-.291.06-.68.195-.951.328-.94.46-1.589 1.226-1.787 2.114-.04.176-.045.234-.045.53 0 .294.005.357.043.524.264 1.16 1.332 2.017 2.714 2.173.3.033 1.596.033 1.896 0 1.11-.125 2.064-.727 2.493-1.571.114-.226.169-.372.22-.602.039-.167.044-.23.044-.523 0-.297-.005-.355-.045-.531-.288-1.29-1.539-2.304-3.072-2.497a6.873 6.873 0 0 0-.855-.031zm.645.937a3.283 3.283 0 0 1 1.44.514c.223.148.537.458.671.662.166.251.26.508.303.82.02.143.01.251-.043.482-.08.345-.332.705-.672.957a3.115 3.115 0 0 1-.689.348c-.382.122-.632.144-1.525.138-.582-.006-.686-.01-.853-.042-.57-.107-1.022-.334-1.35-.68-.264-.28-.385-.535-.45-.946-.03-.192.025-.509.137-.776.136-.326.488-.73.836-.963.403-.269.934-.46 1.422-.512.187-.02.586-.02.773-.002zm-5.503-11a1.653 1.653 0 0 0-.683.298C5.617.74 5.173 1.666 4.985 2.819c-.07.436-.119 1.04-.119 1.503 0 .544.064 1.24.155 1.721.02.107.031.202.023.208a8.12 8.12 0 0 1-.187.152 5.324 5.324 0 0 0-.949 1.02 5.49 5.49 0 0 0-.94 2.339 6.625 6.625 0 0 0-.023 1.357c.091.78.325 1.438.727 2.04l.13.195-.037.064c-.269.452-.498 1.105-.605 1.732-.084.496-.095.629-.095 1.294 0 .67.009.803.088 1.266.095.555.288 1.143.503 1.534.071.128.243.393.264.407.007.003-.014.067-.046.141a7.405 7.405 0 0 0-.548 1.873c-.062.417-.071.552-.071.991 0 .56.031.832.148 1.279L3.42 24h1.478l-.05-.091c-.297-.552-.325-1.575-.068-2.597.117-.472.25-.819.498-1.296l.148-.29v-.177c0-.165-.003-.184-.057-.293a.915.915 0 0 0-.194-.25 1.74 1.74 0 0 1-.385-.543c-.424-.92-.506-2.286-.208-3.451.124-.486.329-.918.544-1.154a.787.787 0 0 0 .223-.531c0-.195-.07-.355-.224-.522a3.136 3.136 0 0 1-.817-1.729c-.14-.96.114-2.005.69-2.834.563-.814 1.353-1.336 2.237-1.475.199-.033.57-.028.776.01.226.04.367.028.512-.041.179-.085.268-.19.374-.431.093-.215.165-.333.36-.576.234-.29.46-.489.822-.729.413-.27.884-.467 1.352-.561.17-.035.25-.04.569-.04.319 0 .398.005.569.04a4.07 4.07 0 0 1 1.914.997c.117.109.398.457.488.602.034.057.095.177.132.267.105.241.195.346.374.43.14.068.286.082.503.045.343-.058.607-.053.943.016 1.144.23 2.14 1.173 2.581 2.437.385 1.108.276 2.267-.296 3.153-.097.15-.193.27-.333.419-.301.322-.301.722-.001 1.053.493.539.801 1.866.708 3.036-.062.772-.26 1.463-.533 1.854a2.096 2.096 0 0 1-.224.258.916.916 0 0 0-.194.25c-.054.109-.057.128-.057.293v.178l.148.29c.248.476.38.823.498 1.295.253 1.008.231 2.01-.059 2.581a.845.845 0 0 0-.044.098c0 .006.329.009.732.009h.73l.02-.074.036-.134c.019-.076.057-.3.088-.516.029-.217.029-1.016 0-1.258-.11-.875-.295-1.57-.597-2.226-.032-.074-.053-.138-.046-.141.008-.005.057-.074.108-.152.376-.569.607-1.284.724-2.228.031-.26.031-1.378 0-1.628-.083-.645-.182-1.082-.348-1.525a6.083 6.083 0 0 0-.329-.7l-.038-.064.131-.194c.402-.604.636-1.262.727-2.04a6.625 6.625 0 0 0-.024-1.358 5.512 5.512 0 0 0-.939-2.339 5.325 5.325 0 0 0-.95-1.02 8.097 8.097 0 0 1-.186-.152.692.692 0 0 1 .023-.208c.208-1.087.201-2.443-.017-3.503-.19-.924-.535-1.658-.98-2.082-.354-.338-.716-.482-1.15-.455-.996.059-1.8 1.205-2.116 3.01a6.805 6.805 0 0 0-.097.726c0 .036-.007.066-.015.066a.96.96 0 0 1-.149-.078A4.857 4.857 0 0 0 12 3.03c-.832 0-1.687.243-2.456.698a.958.958 0 0 1-.148.078c-.008 0-.015-.03-.015-.066a6.71 6.71 0 0 0-.097-.725C8.997 1.392 8.337.319 7.46.048a2.096 2.096 0 0 0-.585-.041Zm.293 1.402c.248.197.523.759.682 1.388.03.113.06.244.069.292.007.047.026.152.041.233.067.365.098.76.102 1.24l.002.475-.12.175-.118.178h-.278c-.324 0-.646.041-.954.124l-.238.06c-.033.007-.038-.003-.057-.144a8.438 8.438 0 0 1 .016-2.323c.124-.788.413-1.501.696-1.711.067-.05.079-.049.157.013zm9.825-.012c.17.126.358.46.498.888.28.854.36 2.028.212 3.145-.019.14-.024.151-.057.144l-.238-.06a3.693 3.693 0 0 0-.954-.124h-.278l-.119-.178-.119-.175.002-.474c.004-.669.066-1.19.214-1.772.157-.623.434-1.185.68-1.382.078-.062.09-.063.159-.012z"},child:[]}]})(i)}function Ju(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z"},child:[]}]})(i)}function hx(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z"},child:[]}]})(i)}function Qu(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z"},child:[]}]})(i)}function ed(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z"},child:[]}]})(i)}function td(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z"},child:[]}]})(i)}function nd(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M6.0988 5.9175C2.7359 5.9175 0 8.6462 0 12s2.736 6.0825 6.0988 6.0825h11.8024C21.2641 18.0825 24 15.3538 24 12s-2.736-6.0825-6.0988-6.0825ZM5.9774 7.851c.493.0124 1.02.2496 1.273.6228.3673.4592.4778 1.0668.8944 1.4932.5604.6118 1.199 1.1505 1.7161 1.802.4892.5954.8386 1.2937 1.1436 1.9975.1244.2335.1257.5202.31.7197.0908.1204.5346.4483.4383.5645.0555.1204.4702.286.3263.4027-.1944.04-.4129.0476-.5616-.1074-.0549.126-.183.0596-.2819.0432a4 4 0 0 0-.025.0736c-.3288.0219-.5754-.3126-.732-.565-.3111-.168-.6642-.2702-.982-.446-.0182.2895.0452.6485-.231.8353-.014.5565.8436.0656.9222.4804-.061.0067-.1286-.0095-.1774.0373-.2239.2172-.4805-.1645-.7385-.007-.3464.174-.3808.3161-.8096.352-.0237-.0359-.0143-.0592.0059-.0811.1207-.1399.1295-.3046.3356-.3643-.2122-.0334-.3899.0833-.5686.1757-.2323.095-.2304-.2141-.5878.0164-.0396-.0322-.0208-.0615.0018-.0864.0908-.1107.2102-.127.345-.1208-.663-.3686-.9751.4507-1.2813.0432-.092.0243-.1265.1068-.1845.1652-.05-.0548-.0123-.1212-.0099-.1857-.0598-.028-.1356-.041-.1179-.1366-.1171-.0395-.1988.0295-.286.0952-.0787-.0608.0532-.1492.0776-.2125.0702-.1216.23-.025.3111-.1126.2306-.1308.552.0814.8155.0455.203.0255.4544-.1825.3526-.39-.2171-.2767-.179-.6386-.1839-.9695-.0268-.1929-.491-.4382-.6252-.6462-.1659-.1873-.295-.4047-.4243-.6182-.4666-.9008-.3198-2.0584-.9077-2.8947-.266.1466-.6125.0774-.8418-.119-.1238.1125-.1292.2598-.139.4161-.297-.2962-.2593-.8559-.022-1.1855.0969-.1302.2127-.2373.342-.3316.0292-.0213.0391-.0419.0385-.0747.1174-.5267.5764-.7391 1.0694-.7267m12.4071.46c.5575 0 1.0806.2159 1.474.6082s.61.9145.61 1.4704c0 .556-.2167 1.078-.61 1.4698v.0006l-.902.8995a2.08 2.08 0 0 1-.8597.5166l-.0164.0047-.0058.0164a2.05 2.05 0 0 1-.474.7308l-.9018.8995c-.3934.3924-.917.6083-1.4745.6083s-1.0806-.216-1.474-.6083c-.813-.8107-.813-2.1294 0-2.9402l.9019-.8995a2.056 2.056 0 0 1 .858-.5143l.017-.0053.0058-.0158a2.07 2.07 0 0 1 .4752-.7337l.9018-.8995c.3934-.3924.9171-.6083 1.4745-.6083zm0 .8965a1.18 1.18 0 0 0-.8388.3462l-.9018.8995a1.181 1.181 0 0 0-.3427.9252l.0053.0572c.0323.2652.149.5044.3374.6917.13.1296.2733.2114.4471.2686a.9.9 0 0 1 .014.1582.884.884 0 0 1-.2609.6304l-.0554.0554c-.3013-.1028-.5525-.253-.7794-.4792a2.06 2.06 0 0 1-.5761-1.0968l-.0099-.0578-.0461.0368a1.1 1.1 0 0 0-.0876.0794l-.9024.8995c-.4623.461-.4623 1.212 0 1.673.2311.2305.535.346.8394.3461.3043 0 .6077-.1156.8388-.3462l.9019-.8995c.4623-.461.4623-1.2113 0-1.673a1.17 1.17 0 0 0-.4367-.2749 1 1 0 0 1-.014-.1611c0-.2591.1023-.505.2901-.6923.3019.1028.57.2694.7962.495.3007.2999.4994.679.5756 1.0968l.0105.0578.0455-.0373a1.1 1.1 0 0 0 .0887-.0794l.902-.8996c.4622-.461.4628-1.2124 0-1.6735a1.18 1.18 0 0 0-.8395-.3462Zm-9.973 5.1567-.0006.0006c-.0793.3078-.1048.8318-.506.847-.033.1776.1228.2445.2655.1874.141-.0645.2081.0508.2557.1657.2177.0317.5394-.0725.5516-.3298-.325-.1867-.4253-.5418-.5662-.8709"},child:[]}]})(i)}function fx(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"},child:[]}]})(i)}function px(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12.025 1.13c-5.77 0-10.449 4.647-10.449 10.378 0 1.112.178 2.181.503 3.185.064-.222.203-.444.416-.577a.96.96 0 0 1 .524-.15c.293 0 .584.124.84.284.278.173.48.408.71.694.226.282.458.611.684.951v-.014c.017-.324.106-.622.264-.874s.403-.487.762-.543c.3-.047.596.06.787.203s.31.313.4.467c.15.257.212.468.233.542.01.026.653 1.552 1.657 2.54.616.605 1.01 1.223 1.082 1.912.055.537-.096 1.059-.38 1.572.637.121 1.294.187 1.967.187.657 0 1.298-.063 1.921-.178-.287-.517-.44-1.041-.384-1.581.07-.69.465-1.307 1.081-1.913 1.004-.987 1.647-2.513 1.657-2.539.021-.074.083-.285.233-.542.09-.154.208-.323.4-.467a1.08 1.08 0 0 1 .787-.203c.359.056.604.29.762.543s.247.55.265.874v.015c.225-.34.457-.67.683-.952.23-.286.432-.52.71-.694.257-.16.547-.284.84-.285a.97.97 0 0 1 .524.151c.228.143.373.388.43.625l.006.04a10.3 10.3 0 0 0 .534-3.273c0-5.731-4.678-10.378-10.449-10.378M8.327 6.583a1.5 1.5 0 0 1 .713.174 1.487 1.487 0 0 1 .617 2.013c-.183.343-.762-.214-1.102-.094-.38.134-.532.914-.917.71a1.487 1.487 0 0 1 .69-2.803m7.486 0a1.487 1.487 0 0 1 .689 2.803c-.385.204-.536-.576-.916-.71-.34-.12-.92.437-1.103.094a1.487 1.487 0 0 1 .617-2.013 1.5 1.5 0 0 1 .713-.174m-10.68 1.55a.96.96 0 1 1 0 1.921.96.96 0 0 1 0-1.92m13.838 0a.96.96 0 1 1 0 1.92.96.96 0 0 1 0-1.92M8.489 11.458c.588.01 1.965 1.157 3.572 1.164 1.607-.007 2.984-1.155 3.572-1.164.196-.003.305.12.305.454 0 .886-.424 2.328-1.563 3.202-.22-.756-1.396-1.366-1.63-1.32q-.011.001-.02.006l-.044.026-.01.008-.03.024q-.018.017-.035.036l-.032.04a1 1 0 0 0-.058.09l-.014.025q-.049.088-.11.19a1 1 0 0 1-.083.116 1.2 1.2 0 0 1-.173.18q-.035.029-.075.058a1.3 1.3 0 0 1-.251-.243 1 1 0 0 1-.076-.107c-.124-.193-.177-.363-.337-.444-.034-.016-.104-.008-.2.022q-.094.03-.216.087-.06.028-.125.063l-.13.074q-.067.04-.136.086a3 3 0 0 0-.135.096 3 3 0 0 0-.26.219 2 2 0 0 0-.12.121 2 2 0 0 0-.106.128l-.002.002a2 2 0 0 0-.09.132l-.001.001a1.2 1.2 0 0 0-.105.212q-.013.036-.024.073c-1.139-.875-1.563-2.317-1.563-3.203 0-.334.109-.457.305-.454m.836 10.354c.824-1.19.766-2.082-.365-3.194-1.13-1.112-1.789-2.738-1.789-2.738s-.246-.945-.806-.858-.97 1.499.202 2.362c1.173.864-.233 1.45-.685.64-.45-.812-1.683-2.896-2.322-3.295s-1.089-.175-.938.647 2.822 2.813 2.562 3.244-1.176-.506-1.176-.506-2.866-2.567-3.49-1.898.473 1.23 2.037 2.16c1.564.932 1.686 1.178 1.464 1.53s-3.675-2.511-4-1.297c-.323 1.214 3.524 1.567 3.287 2.405-.238.839-2.71-1.587-3.216-.642-.506.946 3.49 2.056 3.522 2.064 1.29.33 4.568 1.028 5.713-.624m5.349 0c-.824-1.19-.766-2.082.365-3.194 1.13-1.112 1.789-2.738 1.789-2.738s.246-.945.806-.858.97 1.499-.202 2.362c-1.173.864.233 1.45.685.64.451-.812 1.683-2.896 2.322-3.295s1.089-.175.938.647-2.822 2.813-2.562 3.244 1.176-.506 1.176-.506 2.866-2.567 3.49-1.898-.473 1.23-2.037 2.16c-1.564.932-1.686 1.178-1.464 1.53s3.675-2.511 4-1.297c.323 1.214-3.524 1.567-3.287 2.405.238.839 2.71-1.587 3.216-.642.506.946-3.49 2.056-3.522 2.064-1.29.33-4.568 1.028-5.713-.624"},child:[]}]})(i)}function mx(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81"},child:[]}]})(i)}function id(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"},child:[]}]})(i)}function gx(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"},child:[]}]})(i)}function _x(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"},child:[]}]})(i)}function vx(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004.106.062.127.128.13.327Zm.68 7c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.35 19.35 0 0 1-1.81-2.83l8.24-3.689Zm12.432 8.786h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178 2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.302.302 0 0 1 .342.086l.748-.288a.306.306 0 0 1 .341.086l.583.89Z"},child:[]}]})(i)}function rd(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12 .0387C5.3729.0384.0003 5.3931 0 11.9988c-.001 6.6066 5.372 11.9628 12 11.9625 6.628.0003 12.001-5.3559 12-11.9625-.0003-6.6057-5.3729-11.9604-12-11.96m-.829 5.4153h7.55l-7.5805 5.3284h5.1828L5.279 18.5436q2.9466-6.5444 5.892-13.0896"},child:[]}]})(i)}function sd(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z"},child:[]}]})(i)}function ad(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M11.146 0h3.924v18.166c-2.013.382-3.491.535-5.096.535-4.791 0-7.288-2.166-7.288-6.32 0-4.002 2.65-6.6 6.753-6.6.637 0 1.121.05 1.707.203zm0 9.143a3.894 3.894 0 00-1.325-.204c-1.988 0-3.134 1.223-3.134 3.365 0 2.09 1.096 3.236 3.109 3.236.433 0 .79-.025 1.35-.102V9.142zM21.314 6.06v9.098c0 3.134-.229 4.638-.917 5.937-.637 1.249-1.478 2.039-3.211 2.905l-3.644-1.733c1.733-.815 2.574-1.53 3.109-2.625.561-1.121.739-2.421.739-5.835V6.059h3.924zM17.39.021h3.924v4.026H17.39z"},child:[]}]})(i)}function od(i){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z"},child:[]}]})(i)}const ht=[{top:24,left:22},{top:18,left:52},{top:30,left:80},{top:58,left:24},{top:52,left:54},{top:70,left:78},{top:84,left:46}],xx=[{left:"0%",top:"0%"},{left:"100%",top:"0%"},{left:"0%",top:"100%"},{left:"100%",top:"100%"}],yx=[{left:"30%",top:"30%",duration:"3s",delay:"0s"},{left:"70%",top:"40%",duration:"3.4s",delay:"0.7s"},{left:"45%",top:"70%",duration:"3.8s",delay:"1.4s"},{left:"75%",top:"78%",duration:"4.2s",delay:"2.1s"},{left:"20%",top:"75%",duration:"4.6s",delay:"2.8s"}],wr=[{id:"frontend",code:"L05",title:"Frontend & UI",shortLabel:"Frontend & UI",floorIndex:4,description:"Responsive React & TypeScript interfaces, live dashboards, and fluid micro-interactions people love to use.",summaryIcons:[ju,Qu,Gu,Wu],chips:["REACT","NEXT.JS","TYPESCRIPT","TAILWIND CSS","FRAMER MOTION","JAVASCRIPT"],plateTiles:[{label:"React",Icon:ju,brandColor:"#61DAFB",pos:ht[0]},{label:"Next.js",Icon:Qu,brandColor:"var(--es-ink)",pos:ht[1]},{label:"TypeScript",Icon:Gu,brandColor:"#3178C6",pos:ht[2]},{label:"Tailwind CSS",Icon:Wu,brandColor:"#06B6D4",pos:ht[3]},{label:"Framer Motion",Icon:_x,brandColor:"#8B5CF6",pos:ht[4]},{label:"JavaScript",Icon:fx,brandColor:"#EAB308",pos:ht[5]}]},{id:"agents",code:"L04",title:"Agents & LLMs",shortLabel:"Agents & LLMs",floorIndex:3,description:"Autonomous multi-agent workflows, offline FAISS RAG pipelines, and local or frontier LLM orchestration.",summaryIcons:[nd,$u,od,Zu],chips:["LANGCHAIN","LANGGRAPH","OLLAMA","OPENAI API","CLAUDE API","GEMINI","N8N","HUGGING FACE"],plateTiles:[{label:"LangChain",Icon:nd,brandColor:"#10B981",pos:ht[0]},{label:"OpenAI",Icon:$u,brandColor:"var(--es-ink)",pos:ht[1]},{label:"Claude",Icon:od,brandColor:"#D97757",pos:ht[2]},{label:"Gemini",Icon:mx,brandColor:"#4285F4",pos:ht[3]},{label:"Ollama",Icon:Zu,brandColor:"var(--es-ink)",pos:ht[4]},{label:"Hugging Face",Icon:px,brandColor:"#F59E0B",pos:ht[5]},{label:"n8n Agents",Icon:Vu,brandColor:"#F97316",pos:ht[6]}]},{id:"ml-vision",code:"L03",title:"Vision, ML & Voice",shortLabel:"Vision, ML & Voice",floorIndex:2,description:"Industrial YOLOv8 detection, OpenCV camera inspection, scikit-learn models, and LiveKit/Whisper voice AI.",summaryIcons:[qu,Hu,Ku,Xu],chips:["PYTHON","YOLOV8","OPENCV","PYTORCH","TENSORFLOW","SCIKIT-LEARN","LIVEKIT","WHISPER"],plateTiles:[{label:"Python",Icon:qu,brandColor:"#3776AB",pos:ht[0]},{label:"YOLOv8",Icon:Hu,brandColor:"#0B64F4",pos:ht[1]},{label:"OpenCV",Icon:Ku,brandColor:"#5C3EE8",pos:ht[2]},{label:"PyTorch",Icon:Xu,brandColor:"#EE4C2C",pos:ht[3]},{label:"TensorFlow",Icon:ux,brandColor:"#FF6F00",pos:ht[4]},{label:"scikit-learn",Icon:dx,brandColor:"#F7931E",pos:ht[5]}]},{id:"data-api",code:"L02",title:"APIs & Data Systems",shortLabel:"APIs & Data",floorIndex:1,description:"FastAPI & Django REST backends, FAISS & ChromaDB vector stores, live MQTT telemetry, and relational databases.",summaryIcons:[rd,ad,Yu,ed],chips:["FASTAPI","DJANGO","FLASK","NODE.JS","POSTGRESQL","MONGODB","FAISS","CHROMADB"],plateTiles:[{label:"FastAPI",Icon:rd,brandColor:"#009688",pos:ht[0]},{label:"Django",Icon:ad,brandColor:"#10B981",pos:ht[1]},{label:"Flask",Icon:vx,brandColor:"var(--es-ink)",pos:ht[2]},{label:"Node.js",Icon:hx,brandColor:"#5FA04E",pos:ht[3]},{label:"PostgreSQL",Icon:Yu,brandColor:"#4169E1",pos:ht[4]},{label:"MongoDB",Icon:ed,brandColor:"#47A248",pos:ht[5]}]},{id:"infra",code:"L01",title:"Edge & Infrastructure",shortLabel:"Edge & DevOps",floorIndex:0,description:"Quantized LoRA & vision models deployed on NVIDIA Jetson edge hardware, Docker containers, and CI/CD pipelines.",summaryIcons:[Ju,sd,td,id],chips:["NVIDIA JETSON","DOCKER","LINUX","GITHUB","VERCEL","MQTT / IOT","REST APIS"],plateTiles:[{label:"NVIDIA Jetson",Icon:Ju,brandColor:"#76B900",pos:ht[0]},{label:"Docker",Icon:sd,brandColor:"#2496ED",pos:ht[1]},{label:"Linux",Icon:td,brandColor:"#F59E0B",pos:ht[2]},{label:"n8n Automation",Icon:Vu,brandColor:"#F97316",pos:ht[3]},{label:"Vercel",Icon:lx,brandColor:"var(--es-ink)",pos:ht[4]},{label:"Git",Icon:gx,brandColor:"#F05032",pos:ht[5]},{label:"GitHub",Icon:id,brandColor:"var(--es-ink)",pos:ht[6]}]}],Mx=[...wr].reverse(),cd=3200,Sx=()=>{var h;const i=Ei(),[e,t]=ge.useState(0),[n,r]=ge.useState(!1),[s,a]=ge.useState(0);ge.useEffect(()=>{if(!i||n)return;const d=window.setInterval(()=>{t(p=>(p+1)%wr.length)},cd);return()=>window.clearInterval(d)},[i,n,s]);const o=d=>{t(d),a(p=>p+1)},c=()=>{t(d=>(d+1)%wr.length)},l=(h=wr[e])==null?void 0:h.id;return u.jsxs("div",{className:"es-section",children:[u.jsx("div",{className:"es-side-glow","aria-hidden":"true"}),u.jsx("div",{className:"es-side-glow-secondary","aria-hidden":"true"}),u.jsx("div",{className:"es-container",children:u.jsxs("div",{className:"es-grid",onPointerEnter:d=>{d.pointerType==="mouse"&&r(!0)},onPointerLeave:d=>{d.pointerType==="mouse"&&r(!1)},children:[u.jsxs("div",{className:"es-left-col",children:[u.jsxs(Ee.div,{className:"es-eyebrow",initial:{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.5,ease:pt},children:[u.jsx("span",{className:"es-eyebrow-num",children:"(04)"}),u.jsx("span",{className:"es-eyebrow-line","aria-hidden":"true"}),u.jsx("span",{className:"es-eyebrow-label",children:"ENGINEERING TOOLKIT"})]}),u.jsxs(Ee.div,{className:"es-header",initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:Rt,transition:{duration:.65,ease:pt},children:[u.jsxs("h2",{className:"es-heading",children:[u.jsx("span",{className:"es-heading-line",children:"Modern"}),u.jsx("span",{className:"es-heading-line",children:"AI stacks,"}),u.jsxs("span",{className:"es-heading-line",children:[u.jsx("em",{className:"es-heading-serif",children:"mastered"}),u.jsx("span",{className:"es-heading-dot",children:"."})]})]}),u.jsx("p",{className:"es-subtitle",children:"Battle-tested frameworks, edge vision runtimes, and full-stack tools selected so every product runs fast today and scales effortlessly tomorrow."})]}),u.jsx("div",{className:"es-accordion",role:"list",children:wr.map((d,p)=>{const f=p===e;return u.jsxs("div",{role:"listitem",className:`es-row${f?" is-active":""}`,onPointerEnter:_=>{_.pointerType==="mouse"&&o(p)},children:[u.jsxs("button",{type:"button",className:"es-row-trigger","aria-expanded":f,onClick:()=>o(p),"data-cursor":"disable",children:[u.jsxs("span",{className:"es-row-left",children:[u.jsx("span",{className:"es-row-code",children:d.code}),u.jsx("span",{className:"es-row-title",children:d.title})]}),u.jsx("span",{className:"es-row-icons","aria-hidden":"true",children:d.summaryIcons.map((_,v)=>u.jsx("span",{className:"es-row-icon-badge",children:u.jsx(_,{})},v))})]}),u.jsx(ms,{initial:!1,children:f&&u.jsx(Ee.div,{className:"es-row-drawer",initial:i?{height:"auto",opacity:1}:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},transition:{height:{duration:.34,ease:pt},opacity:{duration:.24,ease:"easeOut"}},children:u.jsxs("div",{className:"es-row-content",children:[u.jsx("p",{className:"es-row-desc",children:d.description}),u.jsx("div",{className:"es-chip-list",children:d.chips.map(_=>u.jsx("span",{className:"es-chip",children:_},_))})]})},"drawer")}),f&&!i&&u.jsx("span",{className:"es-row-progress",style:{animationDuration:`${cd}ms`,animationPlayState:n?"paused":"running"},onAnimationEnd:c,"aria-hidden":"true"},`prog-${e}-${s}`),f&&i&&u.jsx("span",{className:"es-row-progress is-static","aria-hidden":"true"})]},d.id)})})]}),u.jsx("div",{className:"es-right-col","aria-hidden":"true",children:u.jsx("div",{className:"es-iso-container",children:u.jsx("div",{className:"es-stage-3d",children:u.jsxs("div",{className:"es-assembly-3d",children:[xx.map((d,p)=>u.jsx("span",{"data-pillar":"true",className:"es-pillar-3d",style:{left:d.left,top:d.top}},p)),!i&&u.jsx("div",{"data-packets":"true",className:"es-packets-3d",children:yx.map((d,p)=>u.jsx("span",{className:"es-packet-dot",style:{left:d.left,top:d.top,animation:`es-stack-rise ${d.duration} cubic-bezier(0.45, 0, 0.55, 1) ${d.delay} infinite both`}},p))}),Mx.map(d=>{const p=d.id===l,f=wr.findIndex(_=>_.id===d.id);return u.jsx("div",{"data-floor":"true",className:"es-floor-3d",style:{transform:`translateZ(${d.floorIndex*14}cqw)`},onClick:()=>o(f),onPointerEnter:_=>{_.pointerType==="mouse"&&o(f)},children:u.jsxs("div",{className:`es-plate-3d${p?" is-active":""}`,children:[u.jsx("span",{className:"es-plate-grid"}),u.jsxs("span",{className:"es-plate-label",children:[d.code," · ",d.shortLabel]}),d.plateTiles.map((_,v)=>{const g=_.Icon;return u.jsxs("div",{className:"es-tile-3d",style:{left:`${_.pos.left}%`,top:`${_.pos.top}%`},children:[u.jsx("span",{className:`es-tile-pad${p?" is-active":""}`,children:u.jsx(g,{})}),u.jsx("span",{"data-unspin":"true",className:"es-unspin",children:u.jsx("span",{className:`es-unspin-inner${p?" is-active":""}`,style:{transitionDelay:p?`${v*60}ms`:"0ms"},children:u.jsx("span",{className:"es-pop-face",style:{color:_.brandColor},title:_.label,children:u.jsx(g,{})})})})]},_.label)})]})},d.id)})]})})})})]})})]})};Vn.registerPlugin(Je);function wx(){Vn.timeline({scrollTrigger:{trigger:".career-section",start:"top 30%",end:"100% center",scrub:!0,invalidateOnRefresh:!0}}).fromTo(".career-timeline",{maxHeight:"10%"},{maxHeight:"100%",duration:.5},0).fromTo(".career-timeline",{opacity:0},{opacity:1,duration:.1},0).fromTo(".career-info-box",{opacity:0},{opacity:1,stagger:.1,duration:.5},0).fromTo(".career-dot",{animationIterationCount:"infinite"},{animationIterationCount:"1",delay:.3,duration:.1},0).fromTo(".career-section",{y:0},{y:0,duration:.5,delay:.2},0)}Vn.registerPlugin(Je);const Cx=()=>{const{isLoading:i}=vd(),e=vf(),t=ge.useRef(i);return ge.useEffect(()=>{const n=new Sf({duration:1.35,easing:s=>Math.min(1,1.001-Math.pow(2,-10*s)),orientation:"vertical",gestureOrientation:"vertical",smoothWheel:!0,wheelMultiplier:.9,touchMultiplier:1.8});window.__lenisInstance=n,window.lenis=n,i&&(n.stop(),n.scrollTo(0,{immediate:!0})),n.on("scroll",Je.update);const r=s=>{n.raf(s*1e3)};return Vn.ticker.add(r),Vn.ticker.lagSmoothing(0),()=>{window.__lenisInstance=null,window.lenis=null,n.destroy(),Vn.ticker.remove(r)}},[]),ge.useEffect(()=>{if(i)return;const n=Vn.context(()=>{wx()});return Je.refresh(),()=>n.revert()},[i]),ge.useEffect(()=>{const n=window.__lenisInstance||window.lenis;if(!n)return;const r=e.state,s=(r==null?void 0:r.scrollTo)||(typeof window<"u"?window.location.hash:"");if(i){n.stop(),n.scrollTo(0,{immediate:!0});return}let a;return t.current||(t.current=!0,yd(()=>import("./initialFX-De6Wyekl.js"),__vite__mapDeps([7,4]),import.meta.url).then(o=>{var c;(c=o.initialFX)==null||c.call(o,{preserveScroll:!!s})})),n.start(),s?a=window.setTimeout(()=>{const o=document.querySelector(s);o&&n.scrollTo(o,{duration:1.1,offset:s==="#contact-form"?0:-80})},180):n.scrollTo(0,{immediate:!0}),()=>{a!==void 0&&window.clearTimeout(a)}},[i,e.state]),u.jsxs("div",{className:"container-main",children:[u.jsx(wf,{}),u.jsx(Ef,{}),u.jsx(bf,{}),u.jsxs("div",{className:"container-main",children:[u.jsx(zv,{}),u.jsx(q0,{}),u.jsx(Q0,{}),u.jsx(Kv,{}),u.jsx(Y0,{}),u.jsx(Zv,{}),u.jsx(ex,{}),u.jsx("section",{id:"techstack","aria-label":"Engineering Toolkit and Tech Stack",style:{position:"relative",margin:0,padding:0},children:u.jsx(Sx,{})}),u.jsx(xp,{}),u.jsx(_p,{}),u.jsx(pp,{}),u.jsx(Tf,{})]})]})};export{Cx as default};
