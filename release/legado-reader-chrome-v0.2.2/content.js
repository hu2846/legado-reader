"use strict";(()=>{var Ie,w,bt,Rr,G,gt,vt,xt,Xe,Me,xe,yt,Je,Ye,je,Lr,Fe={},Ne=[],Dr=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Oe=Array.isArray;function $(t,e){for(var r in e)t[r]=e[r];return t}function Ke(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function Mr(t,e,r){var n,a,o,u={};for(o in e)o=="key"?n=e[o]:o=="ref"?a=e[o]:u[o]=e[o];if(arguments.length>2&&(u.children=arguments.length>3?Ie.call(arguments,2):r),typeof t=="function"&&t.defaultProps!=null)for(o in t.defaultProps)u[o]===void 0&&(u[o]=t.defaultProps[o]);return Ae(t,u,n,a,null)}function Ae(t,e,r,n,a){var o={type:t,props:e,key:r,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++bt,__i:-1,__u:0};return a==null&&w.vnode!=null&&w.vnode(o),o}function q(t){return t.children}function He(t,e){this.props=t,this.context=e}function ne(t,e){if(e==null)return t.__?ne(t.__,t.__i+1):null;for(var r;e<t.__k.length;e++)if((r=t.__k[e])!=null&&r.__e!=null)return r.__e;return typeof t.type=="function"?ne(t):null}function Ar(t){if(t.__P&&t.__d){var e=t.__v,r=e.__e,n=[],a=[],o=$({},e);o.__v=e.__v+1,w.vnode&&w.vnode(o),Ge(t.__P,o,e,t.__n,t.__P.namespaceURI,32&e.__u?[r]:null,n,r??ne(e),!!(32&e.__u),a),o.__v=e.__v,o.__.__k[o.__i]=o,St(n,o,a),e.__e=e.__=null,o.__e!=r&&wt(o)}}function wt(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(e){if(e!=null&&e.__e!=null)return t.__e=t.__c.base=e.__e}),wt(t)}function _t(t){(!t.__d&&(t.__d=!0)&&G.push(t)&&!Ue.__r++||gt!=w.debounceRendering)&&((gt=w.debounceRendering)||vt)(Ue)}function Ue(){try{for(var t,e=1;G.length;)G.length>e&&G.sort(xt),t=G.shift(),e=G.length,Ar(t)}finally{G.length=Ue.__r=0}}function Tt(t,e,r,n,a,o,u,d,c,p,m){var v,l,h,x,E,T,_=n&&n.__k||Ne,b=e.length;for(c=Hr(r,e,_,c,b),v=0;v<b;v++)(h=r.__k[v])!=null&&(l=h.__i!=-1&&_[h.__i]||Fe,h.__i=v,T=Ge(t,h,l,a,o,u,d,c,p,m),x=h.__e,h.ref&&l.ref!=h.ref&&(l.ref&&qe(l.ref,null,h),m.push(h.ref,h.__c||x,h)),E==null&&x!=null&&(E=x),4&h.__u?(c=kt(h,c,t),l.__e&&(l.__e=null)):typeof h.type=="function"&&T!==void 0?c=T:x&&(c=x.nextSibling),h.__u&=-7);return r.__e=E,c}function Hr(t,e,r,n,a){var o,u,d,c,p,m=r.length,v=m,l=0;for(t.__k=new Array(a),o=0;o<a;o++)(u=e[o])!=null&&typeof u!="boolean"&&typeof u!="function"?(typeof u=="string"||typeof u=="number"||typeof u=="bigint"||u.constructor==String?u=t.__k[o]=Ae(null,u,null,null,null):Oe(u)?u=t.__k[o]=Ae(q,{children:u},null,null,null):u.constructor===void 0&&u.__b>0?u=t.__k[o]=Ae(u.type,u.props,u.key,u.ref?u.ref:null,u.__v):t.__k[o]=u,c=o+l,u.__=t,u.__b=t.__b+1,d=null,(p=u.__i=Fr(u,r,c,v))!=-1&&(v--,(d=r[p])&&(d.__u|=2)),d==null||d.__v==null?(p==-1&&(a>m?l--:a<m&&l++),typeof u.type!="function"&&(u.__u|=4)):p!=c&&(p==c-1?l--:p==c+1?l++:(p>c?l--:l++,u.__u|=4))):t.__k[o]=null;if(v)for(o=0;o<m;o++)(d=r[o])!=null&&(2&d.__u)==0&&(d.__e==n&&(n=ne(d)),Pt(d,d));return n}function kt(t,e,r){var n,a;if(typeof t.type=="function"){for(n=t.__k,a=0;n&&a<n.length;a++)n[a]&&(n[a].__=t,e=kt(n[a],e,r));return e}t.__e!=e&&(e&&t.type&&!e.parentNode&&(e=ne(t)),e=r.insertBefore(t.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function Fr(t,e,r,n){var a,o,u,d=t.key,c=t.type,p=e[r],m=p!=null&&(2&p.__u)==0;if(p===null&&d==null||m&&d==p.key&&c==p.type)return r;if(n>(m?1:0)){for(a=r-1,o=r+1;a>=0||o<e.length;)if((p=e[u=a>=0?a--:o++])!=null&&(2&p.__u)==0&&d==p.key&&c==p.type)return u}return-1}function mt(t,e,r){e[0]=="-"?t.setProperty(e,r??""):t[e]=r==null?"":typeof r!="number"||Dr.test(e)?r:r+"px"}function De(t,e,r,n,a){var o,u;e:if(e=="style")if(typeof r=="string")t.style.cssText=r;else{if(typeof n=="string"&&(t.style.cssText=n=""),n)for(e in n)r&&e in r||mt(t.style,e,"");if(r)for(e in r)n&&r[e]==n[e]||mt(t.style,e,r[e])}else if(e[0]=="o"&&e[1]=="n")o=e!=(e=e.replace(yt,"$1")),u=e.toLowerCase(),e=u in t||e=="onFocusOut"||e=="onFocusIn"?u.slice(2):e.slice(2),t.l||(t.l={}),t.l[e+o]=r,r?n?r[xe]=n[xe]:(r[xe]=Je,t.addEventListener(e,o?je:Ye,o)):t.removeEventListener(e,o?je:Ye,o);else{if(a=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{t[e]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&r==1?"":r))}}function ht(t){return function(e){if(this.l){var r=this.l[e.type+t];if(e[Me]==null)e[Me]=Je++;else if(e[Me]<r[xe])return;return r(w.event?w.event(e):e)}}}function Ge(t,e,r,n,a,o,u,d,c,p){var m,v,l,h,x,E,T,_,b,P,X,I,Z,Pe,Y,W,H=e.type;if(e.constructor!==void 0)return null;128&r.__u&&(c=!!(32&r.__u),o=[d=e.__e=r.__e]),(m=w.__b)&&m(e);e:if(typeof H=="function"){v=u.length;try{if(b=e.props,P=H.prototype&&H.prototype.render,X=(m=H.contextType)&&n[m.__c],I=m?X?X.props.value:m.__:n,r.__c?_=(l=e.__c=r.__c).__=l.__E:(P?e.__c=l=new H(b,I):(e.__c=l=new He(b,I),l.constructor=H,l.render=Ur),X&&X.sub(l),l.state||(l.state={}),l.__n=n,h=l.__d=!0,l.__h=[],l._sb=[]),P&&l.__s==null&&(l.__s=l.state),P&&H.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=$({},l.__s)),$(l.__s,H.getDerivedStateFromProps(b,l.__s))),x=l.props,E=l.state,l.__v=e,h)P&&H.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),P&&l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(P&&H.getDerivedStateFromProps==null&&b!==x&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps(b,I),e.__v==r.__v||!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate(b,l.__s,I)===!1){e.__v!=r.__v&&(l.props=b,l.state=l.__s,l.__d=!1),e.__e=r.__e,e.__k=r.__k,e.__k.some(function(B){B&&(B.__=e)}),Ne.push.apply(l.__h,l._sb),l._sb=[],l.__h.length&&u.push(l),d=ne(r);break e}l.componentWillUpdate!=null&&l.componentWillUpdate(b,l.__s,I),P&&l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(x,E,T)})}if(l.context=I,l.props=b,l.__P=t,l.__e=!1,Z=w.__r,Pe=0,P)l.state=l.__s,l.__d=!1,Z&&Z(e),m=l.render(l.props,l.state,l.context),Ne.push.apply(l.__h,l._sb),l._sb=[];else do l.__d=!1,Z&&Z(e),m=l.render(l.props,l.state,l.context),l.state=l.__s;while(l.__d&&++Pe<25);l.state=l.__s,l.getChildContext!=null&&(n=$($({},n),l.getChildContext())),P&&!h&&l.getSnapshotBeforeUpdate!=null&&(T=l.getSnapshotBeforeUpdate(x,E)),Y=m!=null&&m.type===q&&m.key==null?Et(m.props.children):m,d=Tt(t,Oe(Y)?Y:[Y],e,r,n,a,o,u,d,c,p),l.base=e.__e,e.__u&=-161,l.__h.length&&u.push(l),_&&(l.__E=l.__=null)}catch(B){if(u.length=v,e.__v=null,c||o!=null){if(B.then){for(e.__u|=c?160:128;d&&d.nodeType==8&&d.nextSibling;)d=d.nextSibling;o!=null&&(o[o.indexOf(d)]=null),e.__e=d}else if(o!=null)for(W=o.length;W--;)Ke(o[W])}else e.__e=r.__e;e.__k==null&&(e.__k=r.__k||[]),B.then||Ct(e),w.__e(B,e,r)}}else o==null&&e.__v==r.__v?(e.__k=r.__k,e.__e=r.__e):d=e.__e=Nr(r.__e,e,r,n,a,o,u,c,p);return(m=w.diffed)&&m(e),128&e.__u?void 0:d}function Ct(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(Ct))}function St(t,e,r){for(var n=0;n<r.length;n++)qe(r[n],r[++n],r[++n]);w.__c&&w.__c(e,t),t.some(function(a){try{t=a.__h,a.__h=[],t.some(function(o){o.call(a)})}catch(o){w.__e(o,a.__v)}})}function Et(t){return typeof t!="object"||t==null||t.__b>0?t:Oe(t)?t.map(Et):t.constructor!==void 0?null:$({},t)}function Nr(t,e,r,n,a,o,u,d,c){var p,m,v,l,h,x,E,T=r.props||Fe,_=e.props,b=e.type;if(b=="svg"?a="http://www.w3.org/2000/svg":b=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o!=null){for(p=0;p<o.length;p++)if((h=o[p])&&"setAttribute"in h==!!b&&(b?h.localName==b:h.nodeType==3)){t=h,o[p]=null;break}}if(t==null){if(b==null)return document.createTextNode(_);t=document.createElementNS(a,b,_.is&&_),d&&(w.__m&&w.__m(e,o),d=!1),o=null}if(b==null)T===_||d&&t.data==_||(t.data=_);else{if(o=b=="textarea"&&_.defaultValue!=null?null:o&&Ie.call(t.childNodes),!d&&o!=null)for(T={},p=0;p<t.attributes.length;p++)T[(h=t.attributes[p]).name]=h.value;for(p in T)h=T[p],p=="dangerouslySetInnerHTML"?v=h:p=="children"||p in _||p=="value"&&"defaultValue"in _||p=="checked"&&"defaultChecked"in _||De(t,p,null,h,a);for(p in _)h=_[p],p=="children"?l=h:p=="dangerouslySetInnerHTML"?m=h:p=="value"?x=h:p=="checked"?E=h:d&&typeof h!="function"||T[p]===h||De(t,p,h,T[p],a);if(m)d||v&&(m.__html==v.__html||m.__html==t.innerHTML)||(t.innerHTML=m.__html),e.__k=[];else if(v&&(t.innerHTML=""),Tt(e.type=="template"?t.content:t,Oe(l)?l:[l],e,r,n,b=="foreignObject"?"http://www.w3.org/1999/xhtml":a,o,u,o?o[0]:r.__k&&ne(r,0),d,c),o!=null)for(p=o.length;p--;)Ke(o[p]);d&&b!="textarea"||(p="value",b=="progress"&&x==null?t.removeAttribute("value"):x!=null&&(x!==t[p]||b=="progress"&&!x||b=="option"&&x!=T[p])&&De(t,p,x,T[p],a),p="checked",E!=null&&E!=t[p]&&De(t,p,E,T[p],a))}return t}function qe(t,e,r){try{if(typeof t=="function"){var n=typeof t.__u=="function";n&&t.__u(),n&&e==null||(t.__u=t(e))}else t.current=e}catch(a){w.__e(a,r)}}function Pt(t,e,r){var n,a;if(w.unmount&&w.unmount(t),(n=t.ref)&&(n.current&&n.current!=t.__e||qe(n,null,e)),(n=t.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(o){w.__e(o,e)}n.base=n.__P=n.__n=null}if(n=t.__k)for(a=0;a<n.length;a++)n[a]&&Pt(n[a],e,r||typeof t.type!="function");r||Ke(t.__e),t.__c=t.__=t.__e=void 0}function Ur(t,e,r){return this.constructor(t,r)}function Rt(t,e,r){var n,a,o,u;e==document&&(e=document.documentElement),w.__&&w.__(t,e),a=(n=typeof r=="function")?null:r&&r.__k||e.__k,o=[],u=[],Ge(e,t=(!n&&r||e).__k=Mr(q,null,[t]),a||Fe,Fe,e.namespaceURI,!n&&r?[r]:a?null:e.firstChild?Ie.call(e.childNodes):null,o,!n&&r?r:a?a.__e:e.firstChild,n,u),St(o,t,u),t.props.children=null}Ie=Ne.slice,w={__e:function(t,e,r,n){for(var a,o,u;e=e.__;)if((a=e.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(t)),u=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(t,n||{}),u=a.__d),u)return a.__E=a}catch(d){t=d}throw t}},bt=0,Rr=function(t){return t!=null&&t.constructor===void 0},He.prototype.setState=function(t,e){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=$({},this.state),typeof t=="function"&&(t=t($({},r),this.props)),t&&$(r,t),t!=null&&this.__v&&(e&&this._sb.push(e),_t(this))},He.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),_t(this))},He.prototype.render=q,G=[],vt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,xt=function(t,e){return t.__v.__b-e.__v.__b},Ue.__r=0,Xe=Math.random().toString(8),Me="__d"+Xe,xe="__a"+Xe,yt=/(PointerCapture)$|Capture$/i,Je=0,Ye=ht(!1),je=ht(!0),Lr=0;var Lt=`.lr-root,
.lr-root * {
  box-sizing: border-box;
}

.lr-float {
  position: fixed;
  right: 18px;
  bottom: 96px;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: none;
  background: linear-gradient(135deg, #ed4259, #c92f47);
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.28);
  pointer-events: auto;
  z-index: 2147483646;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  cursor: grab;
}

.lr-float:hover {
  transform: scale(1.06);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.34);
}

.lr-float:active {
  cursor: grabbing;
}

.lr-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483645;
  background: var(--lr-bg);
  color: var(--lr-text);
  overflow: hidden;
  pointer-events: auto;
  font-family: "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", sans-serif;
  font-size: 14px;
  line-height: 1.5;
  text-align: left;
  -webkit-font-smoothing: antialiased;
}

.lr-overlay button,
.lr-overlay input,
.lr-overlay select,
.lr-overlay textarea {
  font-family: inherit;
}

.lr-brightness {
  position: absolute;
  inset: 0;
  background: #000;
  pointer-events: none;
  z-index: 4;
  transition: opacity 0.15s linear;
}

.lr-main {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 22px 18px 42px;
  padding-top: calc(22px + env(safe-area-inset-top, 0px));
  padding-bottom: calc(42px + env(safe-area-inset-bottom, 0px));
  overscroll-behavior: contain;
  transition: padding 0.2s ease;
  scrollbar-width: thin;
}

.lr-overlay.lr-menu-open .lr-main {
  padding-top: calc(68px + env(safe-area-inset-top, 0px));
  padding-bottom: calc(74px + env(safe-area-inset-bottom, 0px));
}

.lr-article {
  width: min(100%, var(--lr-read-width));
  margin: 0 auto;
}

.lr-title {
  font-size: 1.52em;
  line-height: 1.4;
  font-weight: 600;
  margin: 0.35em 0 1.1em;
  color: var(--lr-text);
  font-family: var(--lr-font-family);
}

.lr-para {
  font-size: var(--lr-font-size);
  font-family: var(--lr-font-family);
  letter-spacing: var(--lr-letter-spacing);
  line-height: var(--lr-line-height);
  margin: var(--lr-para-margin) 0;
  text-align: var(--lr-text-align);
  overflow-wrap: break-word;
  word-break: break-word;
  white-space: pre-wrap;
  color: var(--lr-text);
}

.lr-end-mark {
  text-align: center;
  opacity: 0.45;
  font-size: 12px;
  margin: 28px 0 14px;
  color: var(--lr-text);
}

.lr-chapter-nav {
  display: flex;
  gap: 10px;
  justify-content: center;
  padding: 6px 0 18px;
}

.lr-chapter-nav .lr-btn {
  min-width: 96px;
  padding: 8px 16px;
}

.lr-loading,
.lr-empty {
  padding: 70px 20px;
  text-align: center;
  opacity: 0.72;
  color: var(--lr-text);
  font-size: 14px;
  line-height: 1.8;
}

/* ---------- \u9876\u680F / \u5E95\u680F ---------- */
.lr-topbar,
.lr-bottombar {
  position: absolute;
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--lr-bar-bg);
  color: var(--lr-bar-text);
  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.08);
  transition: transform 0.22s ease;
}

.lr-topbar {
  top: 0;
  padding: 10px 14px;
  padding-top: calc(10px + env(safe-area-inset-top, 0px));
  border-bottom: 1px solid var(--lr-border);
  transform: translateY(-110%);
}

.lr-bottombar {
  bottom: 0;
  padding: 10px 14px;
  padding-bottom: calc(10px + env(safe-area-inset-bottom, 0px));
  border-top: 1px solid var(--lr-border);
  transform: translateY(110%);
}

.lr-topbar.open,
.lr-bottombar.open {
  transform: translateY(0);
}

.lr-bar-btn {
  border: 1px solid var(--lr-border);
  background: transparent;
  color: var(--lr-bar-text);
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.lr-bar-btn:hover:not(:disabled) {
  color: var(--lr-accent);
  border-color: var(--lr-accent);
}

.lr-bar-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.lr-bar-btn.lr-ghost {
  border-color: transparent;
}

.lr-bar-btn.lr-active {
  color: var(--lr-accent);
  border-color: var(--lr-accent);
}

.lr-bar-title {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.lr-bar-title strong {
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lr-bar-title span {
  font-size: 11px;
  opacity: 0.6;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lr-bar-actions {
  display: flex;
  gap: 6px;
  align-items: center;
}

.lr-bottom-title {
  flex: 1;
  min-width: 0;
  text-align: center;
  font-size: 12px;
  opacity: 0.7;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ---------- \u62BD\u5C49 ---------- */
.lr-mask {
  position: absolute;
  inset: 0;
  z-index: 20;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  pointer-events: auto;
}

.lr-drawer {
  height: 100%;
  background: var(--lr-bar-bg);
  color: var(--lr-bar-text);
  display: flex;
  flex-direction: column;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.3);
}

.lr-catalog-drawer {
  width: min(340px, 86vw);
  animation: lr-slide-left 0.2s ease;
}

.lr-settings-mask {
  justify-content: flex-end;
}

.lr-settings-drawer {
  width: min(410px, 92vw);
  animation: lr-slide-right 0.2s ease;
}

.lr-drawer-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 16px 12px;
  padding-top: calc(16px + env(safe-area-inset-top, 0px));
  border-bottom: 1px solid var(--lr-border);
}

.lr-drawer-head h3 {
  margin: 0;
  flex: 1;
  font-size: 16px;
}

.lr-drawer-count {
  font-size: 12px;
  opacity: 0.6;
}

.lr-icon-btn {
  width: 32px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--lr-border);
  background: transparent;
  color: inherit;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
  padding: 0;
}

.lr-icon-btn:hover {
  color: var(--lr-accent);
  border-color: var(--lr-accent);
}

.lr-catalog-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lr-catalog-item {
  display: flex;
  align-items: center;
  gap: 10px;
  border: none;
  background: transparent;
  color: inherit;
  text-align: left;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13.5px;
}

.lr-catalog-item:hover {
  background: rgba(128, 128, 128, 0.12);
}

.lr-catalog-item.lr-catalog-current {
  color: var(--lr-accent);
  background: rgba(237, 66, 89, 0.1);
  font-weight: 600;
}

.lr-catalog-index {
  font-size: 11px;
  opacity: 0.5;
  min-width: 26px;
}

.lr-catalog-title {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lr-drawer-empty {
  padding: 28px 18px;
  text-align: center;
  font-size: 13px;
  opacity: 0.65;
  line-height: 1.7;
}

.lr-settings-body {
  flex: 1;
  overflow-y: auto;
  padding: 14px 18px 40px;
  padding-bottom: calc(40px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.lr-setting-group {
  border-bottom: 1px solid var(--lr-border);
  padding-bottom: 12px;
}

.lr-group-title {
  font-size: 13px;
  font-weight: 600;
  opacity: 0.72;
  margin-bottom: 10px;
}

.lr-setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 5px 0;
  font-size: 13px;
}

.lr-setting-label {
  font-size: 13px;
}

.lr-stepper {
  display: flex;
  align-items: center;
  gap: 6px;
}

.lr-step-btn {
  width: 30px;
  height: 30px;
}

.lr-step-value {
  min-width: 56px;
  text-align: center;
  font-size: 12.5px;
  opacity: 0.85;
}

.lr-theme-dots {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.lr-theme-dot {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid rgba(128, 128, 128, 0.35);
  padding: 0;
  cursor: pointer;
}

.lr-theme-dot.selected {
  border-color: var(--lr-accent);
  box-shadow: 0 0 0 3px rgba(237, 66, 89, 0.22);
}

.lr-custom-theme {
  margin-top: 12px;
  padding: 10px 12px;
  border: 1px solid var(--lr-border);
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.lr-color-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
}

.lr-color-row input[type='color'] {
  width: 46px;
  height: 28px;
  padding: 2px;
  border: 1px solid var(--lr-border);
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
}

.lr-reset-custom {
  align-self: flex-start;
  margin-top: 2px;
}

.lr-font-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.lr-font-chips button {
  padding: 6px 12px;
  background: transparent;
  color: inherit;
  border: 1px solid var(--lr-border);
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
}

.lr-font-chips button.selected {
  color: var(--lr-accent);
  border-color: var(--lr-accent);
  background: rgba(237, 66, 89, 0.08);
}

.lr-custom-font {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
}

.lr-input,
.lr-textarea,
.lr-custom-font input {
  width: 100%;
  background: transparent;
  color: inherit;
  border: 1px solid var(--lr-border);
  border-radius: 8px;
  padding: 7px 9px;
  font-size: 13px;
  outline: none;
}

.lr-input:focus,
.lr-textarea:focus,
.lr-custom-font input:focus {
  border-color: var(--lr-accent);
}

.lr-textarea {
  resize: vertical;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 12px;
  line-height: 1.5;
}

.lr-field-label {
  font-size: 11.5px;
  opacity: 0.62;
  margin: 8px 0 4px;
}

.lr-two-cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.lr-toggle-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  font-size: 13px;
  cursor: pointer;
}

.lr-toggle-row input {
  accent-color: var(--lr-accent);
  width: 16px;
  height: 16px;
}

.lr-btn-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 8px;
}

.lr-btn {
  border: 1px solid var(--lr-border);
  background: transparent;
  color: var(--lr-text);
  border-radius: 8px;
  padding: 7px 12px;
  font-size: 13px;
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease, filter 0.15s ease;
}

.lr-btn:hover:not(:disabled) {
  color: var(--lr-accent);
  border-color: var(--lr-accent);
}

.lr-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.lr-btn-primary {
  background: var(--lr-accent);
  border-color: var(--lr-accent);
  color: #fff;
}

.lr-btn-primary:hover:not(:disabled) {
  color: #fff;
  filter: brightness(1.06);
}

.lr-webdav-status {
  margin-top: 8px;
  font-size: 12px;
  color: var(--lr-accent);
  line-height: 1.5;
  word-break: break-word;
}

.lr-settings-note {
  font-size: 11.5px;
  opacity: 0.6;
  line-height: 1.6;
  margin: 0;
}

.lr-toast {
  position: absolute;
  left: 50%;
  bottom: 86px;
  transform: translateX(-50%);
  background: rgba(24, 24, 24, 0.92);
  color: #fff;
  padding: 9px 16px;
  border-radius: 999px;
  font-size: 13px;
  z-index: 30;
  pointer-events: none;
  white-space: nowrap;
  max-width: 90vw;
  overflow: hidden;
  text-overflow: ellipsis;
}

@keyframes lr-slide-left {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

@keyframes lr-slide-right {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}

@keyframes lr-slide-bottom {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

@media (max-width: 776px) {
  .lr-float {
    right: 12px;
    bottom: 92px;
    width: 44px;
    height: 44px;
  }
  .lr-main {
    padding: 16px 14px 30px;
    padding-top: calc(16px + env(safe-area-inset-top, 0px));
    padding-bottom: calc(30px + env(safe-area-inset-bottom, 0px));
  }
  .lr-overlay.lr-menu-open .lr-main {
    padding-top: calc(60px + env(safe-area-inset-top, 0px));
    padding-bottom: calc(66px + env(safe-area-inset-bottom, 0px));
  }
  .lr-topbar {
    padding: 8px 10px;
    padding-top: calc(8px + env(safe-area-inset-top, 0px));
    gap: 6px;
  }
  .lr-bottombar {
    padding: 8px 10px;
    padding-bottom: calc(8px + env(safe-area-inset-bottom, 0px));
    gap: 6px;
  }
  .lr-bar-btn {
    padding: 5px 7px;
    font-size: 12px;
  }
  .lr-bar-title span {
    display: none;
  }
  .lr-bar-title strong {
    font-size: 13px;
  }
  .lr-bottom-title {
    display: none;
  }
  .lr-bottom-extra {
    display: none;
  }
  .lr-settings-mask {
    align-items: flex-end;
  }
  .lr-settings-drawer {
    width: 100%;
    height: min(84vh, 760px);
    border-radius: 16px 16px 0 0;
    animation: lr-slide-bottom 0.22s ease;
  }
  .lr-settings-body {
    padding: 14px 16px calc(36px + env(safe-area-inset-bottom, 0px));
  }
  .lr-two-cols {
    grid-template-columns: 1fr;
  }
}
`;var ye,k,Qe,Dt,we=0,Ot=[],S=w,Mt=S.__b,At=S.__r,Ht=S.diffed,Ft=S.__c,Nt=S.unmount,Ut=S.__;function et(t,e){S.__h&&S.__h(k,t,we||e),we=0;var r=k.__H||(k.__H={__:[],__h:[]});return t>=r.__.length&&r.__.push({}),r.__[t]}function D(t){return we=1,Or(Bt,t)}function Or(t,e,r){var n=et(ye++,2);if(n.t=t,!n.__c&&(n.__=[r?r(e):Bt(void 0,e),function(d){var c=n.__N?n.__N[0]:n.__[0],p=n.t(c,d);c!==p&&(n.__N=[p,n.__[1]],n.__c.setState({}))}],n.__c=k,!k.__f)){var a=function(d,c,p){if(!n.__c.__H)return!0;var m=!1,v=n.__c.props!==d;if(n.__c.__H.__.some(function(h){if(h.__N){m=!0;var x=h.__[0];h.__=h.__N,h.__N=void 0,x!==h.__[0]&&(v=!0)}}),o){var l=o.call(this,d,c,p);return m?l||v:l}return!m||v};k.__f=!0;var o=k.shouldComponentUpdate,u=k.componentWillUpdate;k.componentWillUpdate=function(d,c,p){if(this.__e){var m=o;o=void 0,a(d,c,p),o=m}u&&u.call(this,d,c,p)},k.shouldComponentUpdate=a}return n.__N||n.__}function U(t,e){var r=et(ye++,3);!S.__s&&Wt(r.__H,e)&&(r.__=t,r.u=e,k.__H.__h.push(r))}function M(t){return we=5,zt(function(){return{current:t}},[])}function zt(t,e){var r=et(ye++,7);return Wt(r.__H,e)&&(r.__=t(),r.__H=e,r.__h=t),r.__}function A(t,e){return we=8,zt(function(){return t},e)}function zr(){for(var t;t=Ot.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(ze),e.__h.some(Ze),e.__h=[]}catch(r){e.__h=[],S.__e(r,t.__v)}}}S.__b=function(t){k=null,Mt&&Mt(t)},S.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),Ut&&Ut(t,e)},S.__r=function(t){At&&At(t),ye=0;var e=(k=t.__c).__H;e&&(Qe===k?(e.__h=[],k.__h=[],e.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})):(e.__h.some(ze),e.__h.some(Ze),e.__h=[],ye=0)),Qe=k},S.diffed=function(t){Ht&&Ht(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&(Ot.push(e)!==1&&Dt===S.requestAnimationFrame||((Dt=S.requestAnimationFrame)||Wr)(zr)),e.__H.__.some(function(r){r.u&&(r.__H=r.u,r.u=void 0)})),Qe=k=null},S.__c=function(t,e){e.some(function(r){try{r.__h.some(ze),r.__h=r.__h.filter(function(n){return!n.__||Ze(n)})}catch(n){e.some(function(a){a.__h&&(a.__h=[])}),e=[],S.__e(n,r.__v)}}),Ft&&Ft(t,e)},S.unmount=function(t){Nt&&Nt(t);var e,r=t.__c;r&&r.__H&&(r.__H.__.some(function(n){try{ze(n)}catch(a){e=a}}),r.__H=void 0,e&&S.__e(e,r.__v))};var It=typeof requestAnimationFrame=="function";function Wr(t){var e,r=function(){clearTimeout(n),It&&cancelAnimationFrame(e),setTimeout(t)},n=setTimeout(r,35);It&&(e=requestAnimationFrame(r))}function ze(t){var e=k,r=t.__c;typeof r=="function"&&(t.__c=void 0,r()),k=e}function Ze(t){var e=k;t.__c=t.__(),k=e}function Wt(t,e){return!t||t.length!==e.length||e.some(function(r,n){return r!==t[n]})}function Bt(t,e){return typeof e=="function"?e(t):e}var $t=[{name:"\u9ED8\u8BA4\u7EB8\u5F20",bg:"#ede7da",text:"#3e3d3b",accent:"#e53935",barBg:"#fffaf0",barText:"#3a3835",border:"#d8d8d8",night:!1,dot:"rgba(250,245,235,0.9)"},{name:"\u6696\u9EC4",bg:"#f5eacc",text:"#3e3d3b",accent:"#e53935",barBg:"#fbf3dd",barText:"#3a3835",border:"#ded0aa",night:!1,dot:"rgba(245,234,204,0.9)"},{name:"\u62A4\u773C\u7EFF",bg:"#e6f2e6",text:"#2f3d2f",accent:"#d94a43",barBg:"#f1f9f1",barText:"#2f3d2f",border:"#c9dfc9",night:!1,dot:"rgba(230,242,230,0.9)"},{name:"\u6E05\u65B0\u84DD",bg:"#e4f1f5",text:"#2f3a3d",accent:"#d94a43",barBg:"#f1f9fb",barText:"#2f3a3d",border:"#c7dfe6",night:!1,dot:"rgba(228,241,245,0.9)"},{name:"\u6A31\u7C89",bg:"#f5e4e4",text:"#3e3d3b",accent:"#e53935",barBg:"#fbf0ef",barText:"#3a3835",border:"#e4caca",night:!1,dot:"rgba(245,228,228,0.9)"},{name:"\u7D20\u7070",bg:"#e0e0e0",text:"#333333",accent:"#e53935",barBg:"#eeeeee",barText:"#333333",border:"#cccccc",night:!1,dot:"rgba(224,224,224,0.9)"},{name:"\u591C\u95F4",bg:"#000000",text:"#adadad",accent:"#fe4d55",barBg:"#1b1b1b",barText:"#adadad",border:"#3a3a3a",night:!0,dot:"rgba(0,0,0,0.85)"}],tt=['"Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", sans-serif','"PingFang SC", "SimSun", "Songti SC", "Noto Serif CJK SC", serif','"KaiTi", "Kaiti SC", "STKaiti", "KaiTi_GB2312", serif'],Br=["script","style","noscript","iframe","ins","nav","header","footer","aside","form","button","select",'[class*="ad-"]','[class*="advert"]','[class*="recommend"]','[class*="related"]','[class*="comment"]','[class*="pagination"]','[class*="breadcrumb"]'].join(`
`);function We(){return{name:"\u9ED8\u8BA4",theme:0,font:0,customFontName:"",customFontUrl:"",fontSize:18,readWidth:800,spacing:{letter:0,line:.8,paragraph:1},paragraphIndent:"\u3000\u3000",textFullJustify:!0,textBottomJustify:!0,hangingPunctuation:!1,bgAlpha:100,padding:{top:24,bottom:24,left:20,right:20,topBottomLinked:!1},customTheme:pe()}}function pe(){return{bg:"#ede7da",text:"#3e3d3b",accent:"#e53935",barBg:"#fffaf0",barText:"#3a3835",border:"#d8d8d8",night:!1}}function Vt(t){if(t.theme===7){let e={...pe(),...t.customTheme||{}};return{name:"\u81EA\u5B9A\u4E49",bg:e.bg,text:e.text,accent:e.accent,barBg:e.barBg,barText:e.barText,border:e.border,night:e.night,dot:e.bg}}return $t[t.theme]??$t[0]}function $r(){return{enabled:!0,removeSelectors:Br,replaceRules:""}}function Vr(){return{url:"",username:"",password:"",remotePath:"legado-reader/settings.json"}}function Xr(){return{styleIndex:0,readStyleIndex:0,shareLayout:!1,brightnessDay:100,brightnessNight:100,showFloatingButton:!0,floatPos:null,purify:$r(),autoReadSpeed:10,chineseConverter:0}}function oe(){return{readConfigs:[We()],prefs:Xr(),webdav:Vr()}}function Xt(t){let e=t.prefs.styleIndex;return t.readConfigs[e]??t.readConfigs[0]??We()}function ae(t){return JSON.parse(JSON.stringify(t))}var R=globalThis.browser??globalThis.chrome??void 0;function Yt(){return!!R?.runtime?.id}function Te(t){return new Promise((e,r)=>{if(!R?.runtime?.sendMessage){r(new Error("extension runtime unavailable"));return}if(typeof globalThis.browser<"u"){try{let n=R.runtime.sendMessage(t);n&&typeof n.then=="function"?n.then(e).catch(r):e(n)}catch(n){r(n)}return}try{R.runtime.sendMessage(t,n=>{let a=R.runtime.lastError;a?r(new Error(a.message||String(a))):e(n)})}catch(n){r(n)}})}function V(t,e,r){return Math.min(Math.max(t,e),r)}function O(t){return(t||"").replace(/\s+/g," ").trim()}function de(t,e,r,n,a=46,o=4){let u=Math.max(o,r-a-o),d=Math.max(o,n-a-o);return{x:V(t,o,u),y:V(e,o,d)}}var Yr=["script","style","noscript","iframe","ins","svg","canvas","template","form","input","textarea","button","select","[hidden]",'[aria-hidden="true"]'],jr=["#content","#chaptercontent","#chapter-content","#chapterContent","#htmlContent","#BookText","#nr1","#txtContent","#read-content",".content",".chapter-content",".chapter_content",".read-content",".article-content",".entry-content",".showtxt",".booktext",".novel-content",".txtnav","article","main",'[id*="content"]','[id*="chapter"]','[id*="read"]','[id*="txt"]','[class*="content"]','[class*="chapter"]','[class*="article"]','[class*="read"]','[class*="txt"]'],Jr=new Set(["P","DIV","SECTION","ARTICLE","LI","UL","OL","DL","DD","DT","H1","H2","H3","H4","H5","H6","BLOCKQUOTE","PRE","TR","TABLE","FIGURE","FIGCAPTION"]),Kr=/(上一章|上一页|前一章|前页|上页|prev(ious)?)/i,Gr=/(下一章|下一页|后一章|下页|next)/i,qr=/(目录|章节目录|章节列表|返回目录|全部章节|目录列表)/i,Qr=/(第\s*[0-9零一二三四五六七八九十百千万两]+\s*[章节回卷]|chapter\s*\d+|^\d{1,5}\s*[.、])/i,Zr=/请收藏本站|请记住本书|最新网址|首发域名|手机用户请浏览|本章未完.{0,12}下一页|点击下一页继续阅读|加入书签|投推荐票|推荐票|月票|天才一秒记住|笔趣阁|全文字更新|无弹窗|免费阅读|最新章节.{0,8}(?:请|更新|地址)/,en=/^(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错)([\s·|｜/]+(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错))*$/;function z(t,e){try{return Array.from(t.querySelectorAll(e))}catch{return[]}}function rt(t,e){try{let r=new URL(t,e);return r.protocol!=="http:"&&r.protocol!=="https:"?"":(r.hash="",r.href)}catch{return""}}function tn(t){return(t.removeSelectors||"").split(/\r?\n/).map(e=>e.trim()).filter(e=>e&&!e.startsWith("#"))}function rn(t){let e=[];for(let r of(t||"").split(/\r?\n/)){let n=r.trim();if(!n||n.startsWith("#"))continue;let a=n.indexOf("=>");if(a<0)continue;let o=n.slice(0,a).trim(),u=n.slice(a+2).trim();if(o)try{e.push({pattern:new RegExp(o,"g"),replacement:u})}catch{}}return e}function nn(t,e){let r=t;for(let n of e)n.pattern.lastIndex=0,r=r.replace(n.pattern,n.replacement);return O(r)}function on(t,e){for(let r of Yr)z(t,r).forEach(n=>n.remove());if(e.enabled)for(let r of tn(e))z(t,r).forEach(n=>n.remove());z(t,"*").forEach(r=>{let n=(r.getAttribute("style")||"").toLowerCase();/display\s*:\s*none|visibility\s*:\s*hidden/.test(n)&&r.remove()})}function jt(t,e){let r=t.cloneNode(!0);return on(r,e),r}function Jt(t){let e=O(t.textContent||"");if(!e)return 0;let r=0,n=z(t,"a");return n.forEach(a=>{r+=O(a.textContent||"").length}),e.length-r*2-n.length*12}function an(t,e){let r=t.body||t.documentElement;if(!r)return null;let n=new Set,a=[];for(let c of jr)for(let p of z(t,c))p===r||p===t.documentElement||n.has(p)||(n.add(p),a.push(p));let o=jt(r,e),u=Jt(o),d=null;for(let c of a){let p=jt(c,e),m=Jt(p);m>80&&(!d||m>d.score)&&(d={cleaned:p,score:m})}return d&&d.score>=u*.55?d.cleaned:o}function sn(t){let e=t.ownerDocument,r=t.cloneNode(!0);z(r,"br").forEach(d=>{let c=d.ownerDocument||e;c&&d.replaceWith(c.createTextNode(`
`))});let n=[],a="",o=()=>{let d=a.replace(/[ \t\u00a0]+/g," ").trim();d&&n.push(d),a=""},u=d=>{if(d.nodeType===3){(d.textContent||"").split(/\r?\n/).forEach((l,h)=>{h>0&&o(),a+=l});return}if(d.nodeType!==1)return;let c=d,p=(c.tagName||"").toUpperCase();if(p==="BR"){o();return}let m=Jr.has(p);m&&o(),Array.from(c.childNodes||[]).forEach(u),m&&o()};return u(r),o(),n}function ln(t,e){let r=["h1",".chapter-title",".chapter_title",".read-title",".title h1","#chapter-title",".bookname h1",".bookname",".title"];for(let a of r)for(let o of z(t,a)){let u=O(o.textContent||"");if(u&&u.length<=80)return u}let n=e.split(/[_|｜\-—–]/)[0].trim();return n&&n.length<=60?n:e||"\u6B63\u6587"}function qt(t,e){let r=[];for(let n of z(t,"a[href]")){let a=O(n.textContent||"");if(!a)continue;let o=rt(n.getAttribute("href")||"",e);o&&r.push({text:a,url:o,rel:(n.getAttribute("rel")||"").toLowerCase(),el:n})}return r}function Kt(t,e){if(t.length>24)return 0;let r=Kr.test(t),n=Gr.test(t);return e==="prev"&&(!r||n)||e==="next"&&(!n||r)?0:/章/.test(t)?3:/页/.test(t)?2:1}function cn(t,e){let r=qt(t,e),n="",a=0,o="",u=0,d="";for(let c of r){let p=Kt(c.text,"prev");p>a&&(a=p,n=c.url);let m=Kt(c.text,"next");m>u&&(u=m,o=c.url),!d&&c.text.length<=16&&qr.test(c.text)&&(d=c.url),!n&&c.rel.includes("prev")&&(n=c.url),!o&&c.rel.includes("next")&&(o=c.url)}return{prevUrl:n,nextUrl:o,catalogUrl:d}}function Gt(t){return!t||t.length>80?!1:Qr.test(t)}function Qt(t,e){let n=qt(t,e).filter(c=>c.url!==e).filter(c=>Gt(c.text)),a=new Map;for(let c of n){let p=c.el.parentElement;if(!p)continue;let m=a.get(p)||[];m.push(c),a.set(p,m)}let o=[];for(let c of a.values())c.length>o.length&&(o=c);if(o.length<3&&(o=n),o.length<3){let c=["#list a",".chapter-list a",".listmain a",".catalog a",".mulu a",".volume a","dl a"],p=[];for(let m of c){for(let v of z(t,m)){let l=O(v.textContent||""),h=rt(v.getAttribute("href")||"",e);l&&h&&l.length<=80&&p.push({text:l,url:h,rel:"",el:v})}if(p.length>=3)break}p.length>=3&&(o=p)}let u=[],d=new Set;for(let c of o)d.has(c.url)||(d.add(c.url),u.push({title:c.text,url:c.url}));for(let c of z(t,"select option")){let p=O(c.textContent||""),m=c.getAttribute("value")||"",v=rt(m,e);!v||d.has(v)||!p||p.length>80||!Gt(p)&&!/^\d+$/.test(m)||(d.add(v),u.push({title:p,url:v}))}return u.slice(0,1e3)}function ke(t,e,r){let n=O(t.title||""),a=ln(t,n),o=an(t,r),u=o?sn(o):[],d=r.enabled?rn(r.replaceRules):[],c=[],p="";for(let h of u){let x=O(h);x&&(r.enabled&&(x=nn(x,d),!x||x.length<120&&Zr.test(x)||en.test(x))||(x===a||x===n)&&c.length<2||x!==p&&(p=x,c.push(x)))}let m=cn(t,e),v=Qt(t,e),l="";try{l=new URL(e).host}catch{}return{url:e,host:l,pageTitle:n,chapterTitle:a,paragraphs:c,prevUrl:m.prevUrl,nextUrl:m.nextUrl,catalogUrl:m.catalogUrl,catalogLinks:v}}function Zt(t,e){return Qt(t,e)}var Ce="legado.progress.v1";async function tr(){try{if(R?.storage?.local)return(await R.storage.local.get(Ce))?.[Ce]||{};if(typeof localStorage<"u"){let t=localStorage.getItem(Ce);if(t)return JSON.parse(t)}}catch(t){console.warn("[progress] load failed",t)}return{}}async function rr(t){return(await tr())[t]}async function nr(t,e){try{let r=await tr();r[t]=e;let n=Object.entries(r);n.length>300?(n.sort((a,o)=>(o[1].updatedAt||0)-(a[1].updatedAt||0)),await er(Object.fromEntries(n.slice(0,300)))):await er(r)}catch(r){console.warn("[progress] save failed",r)}}async function er(t){R?.storage?.local?await R.storage.local.set({[Ce]:t}):typeof localStorage<"u"&&localStorage.setItem(Ce,JSON.stringify(t))}var Q="legado.settings.v2",nt=()=>!!R?.storage?.local;function se(t,e){if(Array.isArray(t))return Array.isArray(e)?t.length>0&&t[0]&&typeof t[0]=="object"&&!Array.isArray(t[0])?e.map(r=>se(t[0],r)):e:t;if(t&&typeof t=="object"){if(!e||typeof e!="object")return t;let r={...t};for(let[n,a]of Object.entries(e)){let o=t[n];r[n]=o&&typeof o=="object"&&!Array.isArray(o)?se(o,a):a}return r}return e===void 0?t:e}async function or(){let t=oe();try{if(nt()){let r=(await R.storage.local.get(Q))?.[Q];if(r)return se(t,r)}else if(typeof localStorage<"u"){let e=localStorage.getItem(Q);if(e)return se(t,JSON.parse(e))}}catch(e){console.warn("[settings] load failed, fallback to defaults",e)}return t}var Se=new Set;function ar(t){return Se.add(t),()=>Se.delete(t)}function un(t){Se.forEach(e=>e(t))}async function fe(t){let e=ae(t);try{nt()?await R.storage.local.set({[Q]:e}):typeof localStorage<"u"&&localStorage.setItem(Q,JSON.stringify(e))}catch(r){console.error("[settings] save failed",r)}un(e)}async function sr(t){let e=se(oe(),t);return await fe(e),e}nt()?R.storage.onChanged.addListener((t,e)=>{if(e!=="local"||!t[Q])return;let r=se(oe(),t[Q].newValue);Se.forEach(n=>n(r))}):typeof window<"u"&&window.addEventListener("storage",t=>{if(!(t.key!==Q||!t.newValue))try{let e=se(oe(),JSON.parse(t.newValue));Se.forEach(r=>r(e))}catch{}});var pn=0;function s(t,e,r,n,a,o){e||(e={});var u,d,c=e;if("ref"in c)for(d in c={},e)d=="ref"?u=e[d]:c[d]=e[d];var p={type:t,props:c,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--pn,__i:-1,__u:0,__source:a,__self:o};if(typeof t=="function"&&(u=t.defaultProps))for(d in u)c[d]===void 0&&(c[d]=u[d]);return w.vnode&&w.vnode(p),p}function lr({links:t,currentUrl:e,loading:r,onSelect:n,onClose:a}){let o=M(null);return U(()=>{o.current?.querySelector(".lr-catalog-current")?.scrollIntoView({block:"center"})},[t]),s("div",{class:"lr-mask",onClick:a,children:s("aside",{class:"lr-drawer lr-catalog-drawer",onClick:u=>u.stopPropagation(),children:[s("div",{class:"lr-drawer-head",children:[s("h3",{children:"\u76EE\u5F55"}),s("span",{class:"lr-drawer-count",children:t.length?`${t.length} \u7AE0`:""}),s("button",{class:"lr-icon-btn",onClick:a,"aria-label":"\u5173\u95ED\u76EE\u5F55",children:"\xD7"})]}),s("div",{class:"lr-catalog-list",ref:o,children:[r&&s("div",{class:"lr-drawer-empty",children:"\u6B63\u5728\u83B7\u53D6\u76EE\u5F55\u2026"}),!r&&t.length===0&&s("div",{class:"lr-drawer-empty",children:"\u672A\u8BC6\u522B\u5230\u76EE\u5F55\u94FE\u63A5\u3002\u53EF\u5148\u6253\u5F00\u7F51\u7AD9\u81EA\u5E26\u7684\u300C\u76EE\u5F55\u300D\u9875\uFF0C\u518D\u70B9\u51FB\u60AC\u6D6E\u6309\u94AE\u8FDB\u5165\u9605\u8BFB\u5668\u3002"}),t.map((u,d)=>s("button",{class:`lr-catalog-item ${u.url===e?"lr-catalog-current":""}`,onClick:()=>n(u.url),title:u.title,children:[s("span",{class:"lr-catalog-index",children:d+1}),s("span",{class:"lr-catalog-title",children:u.title})]},`${u.url}-${d}`))]})]})})}function Ee({label:t,value:e,onMinus:r,onPlus:n}){return s("div",{class:"lr-setting-row",children:[s("span",{class:"lr-setting-label",children:t}),s("div",{class:"lr-stepper",children:[s("button",{class:"lr-icon-btn lr-step-btn",onClick:r,"aria-label":`${t}\u51CF\u5C11`,children:"\u2212"}),s("span",{class:"lr-step-value",children:e}),s("button",{class:"lr-icon-btn lr-step-btn",onClick:n,"aria-label":`${t}\u589E\u52A0`,children:"+"})]})]})}function Be({label:t,checked:e,onChange:r}){return s("label",{class:"lr-toggle-row",children:[s("span",{children:t}),s("input",{type:"checkbox",checked:e,onChange:n=>r(n.target.checked)})]})}function ir({settings:t,config:e,onConfig:r,onPrefs:n,onWebDav:a,onApplyPurify:o,onWebDavAction:u,webdavBusy:d,webdavStatus:c,onClose:p}){let m=t.prefs,v=e.theme===6,l=v?m.brightnessNight:m.brightnessDay,h=Math.max(640,Math.min(1400,window.innerWidth-60)),x=_=>{n(b=>{v?b.brightnessNight=_:b.brightnessDay=_})},E=_=>{n(b=>{b.purify={...b.purify,..._}})},T=_=>{r({customTheme:{...pe(),...e.customTheme||{},..._}})};return s("div",{class:"lr-mask lr-settings-mask",onClick:p,children:s("aside",{class:"lr-drawer lr-settings-drawer",onClick:_=>_.stopPropagation(),children:[s("div",{class:"lr-drawer-head",children:[s("h3",{children:"\u9605\u8BFB\u8BBE\u7F6E"}),s("button",{class:"lr-icon-btn",onClick:p,"aria-label":"\u5173\u95ED\u8BBE\u7F6E",children:"\xD7"})]}),s("div",{class:"lr-settings-body",children:[s("section",{class:"lr-setting-group",children:[s("div",{class:"lr-group-title",children:"\u9605\u8BFB\u4E3B\u9898"}),s("div",{class:"lr-theme-dots",children:[0,1,2,3,4,5,6,7].map(_=>s("button",{class:`lr-theme-dot ${e.theme===_?"selected":""}`,style:{background:_===7?`linear-gradient(135deg, ${e.customTheme?.bg||"#ede7da"} 0 50%, ${e.customTheme?.accent||"#e53935"} 50% 100%)`:_===6?"#111":["#faf5eb","#f5eacc","#e6f2e6","#e4f1f5","#f5e4e4","#e0e0e0"][_]},title:["\u9ED8\u8BA4\u7EB8\u5F20","\u6696\u9EC4","\u62A4\u773C\u7EFF","\u6E05\u65B0\u84DD","\u6A31\u7C89","\u7D20\u7070","\u591C\u95F4","\u81EA\u5B9A\u4E49\u4E3B\u9898"][_],onClick:()=>r({theme:_})},_))}),e.theme===7&&s("div",{class:"lr-custom-theme",children:[[["\u80CC\u666F\u8272","bg"],["\u6587\u5B57\u8272","text"],["\u5F3A\u8C03\u8272","accent"],["\u5DE5\u5177\u680F\u80CC\u666F","barBg"],["\u5DE5\u5177\u680F\u6587\u5B57","barText"],["\u8FB9\u6846/\u5206\u9694\u7EBF","border"]].map(([_,b])=>s("label",{class:"lr-color-row",children:[s("span",{children:_}),s("input",{type:"color","aria-label":`\u81EA\u5B9A\u4E49\u4E3B\u9898${_}`,value:e.customTheme?.[b]||pe()[b],onInput:P=>T({[b]:P.target.value})})]},b)),s(Be,{label:"\u591C\u95F4\u6A21\u5F0F\uFF08\u5F71\u54CD\u4EAE\u5EA6\u4E0E\u6DF1\u8272\u6837\u5F0F\uFF09",checked:!!e.customTheme?.night,onChange:_=>T({night:_})}),s("button",{class:"lr-btn lr-reset-custom",onClick:()=>r({customTheme:pe()}),children:"\u6062\u590D\u9ED8\u8BA4\u81EA\u5B9A\u4E49\u914D\u8272"})]})]}),s("section",{class:"lr-setting-group",children:[s("div",{class:"lr-group-title",children:"\u6B63\u6587\u5B57\u4F53"}),s("div",{class:"lr-font-chips",children:[["\u96C5\u9ED1","\u5B8B\u4F53","\u6977\u4E66"].map((_,b)=>s("button",{class:e.font===b?"selected":"",onClick:()=>r({font:b}),children:_},_)),s("button",{class:e.font===-1?"selected":"",onClick:()=>r({font:-1}),children:"\u81EA\u5B9A\u4E49"})]}),e.font===-1&&s("div",{class:"lr-custom-font",children:[s("input",{type:"text",placeholder:"\u5B57\u4F53\u540D\u79F0\uFF0C\u5982 LXGW WenKai",value:e.customFontName,onInput:_=>r({customFontName:_.target.value})}),s("input",{type:"url",placeholder:"\u53EF\u9009\uFF1A\u5B57\u4F53 URL\uFF08https://\u2026\uFF09",value:e.customFontUrl,onInput:_=>r({customFontUrl:_.target.value})})]})]}),s("section",{class:"lr-setting-group",children:[s("div",{class:"lr-group-title",children:"\u6392\u7248"}),s(Ee,{label:"\u5B57\u4F53\u5927\u5C0F",value:`${e.fontSize}px`,onMinus:()=>r({fontSize:V(e.fontSize-2,12,48)}),onPlus:()=>r({fontSize:V(e.fontSize+2,12,48)})}),s(Ee,{label:"\u5B57\u8DDD",value:e.spacing.letter.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,letter:Number((e.spacing.letter-.01).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,letter:Number((e.spacing.letter+.01).toFixed(2))}})}),s(Ee,{label:"\u884C\u8DDD",value:e.spacing.line.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,line:Number((e.spacing.line-.1).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,line:Number((e.spacing.line+.1).toFixed(2))}})}),s(Ee,{label:"\u6BB5\u8DDD",value:e.spacing.paragraph.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,paragraph:Number((e.spacing.paragraph-.1).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,paragraph:Number((e.spacing.paragraph+.1).toFixed(2))}})}),s(Ee,{label:"\u9875\u9762\u5BBD\u5EA6",value:`${e.readWidth}px`,onMinus:()=>r({readWidth:V(e.readWidth-160,640,h)}),onPlus:()=>r({readWidth:V(e.readWidth+160,640,h)})}),s(Be,{label:"\u4E24\u7AEF\u5BF9\u9F50",checked:e.textFullJustify,onChange:_=>r({textFullJustify:_})}),s("div",{class:"lr-setting-row",children:[s("span",{class:"lr-setting-label",children:"\u4EAE\u5EA6"}),s("input",{type:"range",min:"20",max:"100",value:l,onInput:_=>x(Number(_.target.value))}),s("span",{class:"lr-step-value",children:[l,"%"]})]})]}),s("section",{class:"lr-setting-group",children:[s("div",{class:"lr-group-title",children:"\u6B63\u6587\u51C0\u5316"}),s(Be,{label:"\u542F\u7528\u51C0\u5316\uFF08\u53BB\u5E7F\u544A/\u7AD9\u70B9\u566A\u58F0\uFF09",checked:m.purify.enabled,onChange:_=>E({enabled:_})}),s("div",{class:"lr-field-label",children:"\u79FB\u9664\u9009\u62E9\u5668\uFF08\u6BCF\u884C\u4E00\u4E2A CSS \u9009\u62E9\u5668\uFF09"}),s("textarea",{class:"lr-textarea",rows:4,value:m.purify.removeSelectors,onInput:_=>E({removeSelectors:_.target.value})}),s("div",{class:"lr-field-label",children:"\u81EA\u5B9A\u4E49\u66FF\u6362\u89C4\u5219\uFF08\u6BCF\u884C\u4E00\u6761\uFF1A\u6B63\u5219=>\u66FF\u6362\u6587\u672C\uFF0C\u4F8B\u5982\uFF1A\u4ECA\u5929.{0,4}\u66F4\u65B0=>\uFF09"}),s("textarea",{class:"lr-textarea",rows:3,placeholder:`\u5E7F\u544A\u8BCD=>
\u7B2C\\d+\u7AE0.*\u5E7F\u544A=>`,value:m.purify.replaceRules,onInput:_=>E({replaceRules:_.target.value})}),s("div",{class:"lr-btn-row",children:[s("button",{class:"lr-btn lr-btn-primary",onClick:o,children:"\u5E94\u7528\u51C0\u5316\u89C4\u5219"}),s(Be,{label:"\u663E\u793A\u7F51\u9875\u60AC\u6D6E\u5165\u53E3",checked:m.showFloatingButton,onChange:_=>n(b=>{b.showFloatingButton=_})})]})]}),s("section",{class:"lr-setting-group",children:[s("div",{class:"lr-group-title",children:"WebDAV \u8BBE\u7F6E\u5907\u4EFD / \u6062\u590D"}),s("div",{class:"lr-field-label",children:"WebDAV \u5730\u5740\uFF08\u5982 https://dav.example.com \uFF09"}),s("input",{class:"lr-input",type:"url","aria-label":"WebDAV \u5730\u5740",placeholder:"https://dav.example.com ",value:t.webdav.url,onInput:_=>a({url:_.target.value})}),s("div",{class:"lr-two-cols",children:[s("div",{children:[s("div",{class:"lr-field-label",children:"\u8D26\u53F7"}),s("input",{class:"lr-input",type:"text","aria-label":"WebDAV \u8D26\u53F7",value:t.webdav.username,onInput:_=>a({username:_.target.value})})]}),s("div",{children:[s("div",{class:"lr-field-label",children:"\u5BC6\u7801 / \u5E94\u7528\u5BC6\u7801"}),s("input",{class:"lr-input",type:"password","aria-label":"WebDAV \u5BC6\u7801",value:t.webdav.password,onInput:_=>a({password:_.target.value})})]})]}),s("div",{class:"lr-field-label",children:"\u8FDC\u7A0B\u8DEF\u5F84\uFF08\u6587\u4EF6\uFF09"}),s("input",{class:"lr-input",type:"text","aria-label":"WebDAV \u8FDC\u7A0B\u8DEF\u5F84",value:t.webdav.remotePath,onInput:_=>a({remotePath:_.target.value})}),s("div",{class:"lr-btn-row",children:[s("button",{class:"lr-btn",disabled:d,onClick:()=>u("test"),children:"\u6D4B\u8BD5\u8FDE\u63A5"}),s("button",{class:"lr-btn lr-btn-primary",disabled:d,onClick:()=>u("upload"),children:"\u4E0A\u4F20\u8BBE\u7F6E"}),s("button",{class:"lr-btn",disabled:d,onClick:()=>u("download"),children:"\u6062\u590D\u8BBE\u7F6E"})]}),c&&s("div",{class:"lr-webdav-status",children:c})]}),s("button",{class:"lr-btn",onClick:()=>r(We()),children:"\u6062\u590D\u9ED8\u8BA4\u6392\u7248"}),s("p",{class:"lr-settings-note",children:"\u6240\u6709\u8BBE\u7F6E\u4FEE\u6539\u540E\u7ACB\u5373\u751F\u6548\u5E76\u81EA\u52A8\u4FDD\u5B58\u5230 chrome.storage.local\uFF0C\u4E0B\u6B21\u8FDB\u5165\u9605\u8BFB\u6A21\u5F0F\u65F6\u81EA\u52A8\u5E94\u7528\u3002"})]})]})})}var at="legadoReader.autoOpen",dn=3e3;async function st(t){if(Yt())try{let e=await Te({type:"FETCH_HTML",url:t});if(e?.ok&&e.html||e&&!e.ok)return e}catch(e){console.warn("[legado-reader] background fetch failed, trying direct fetch",e)}try{let e=await fetch(t,{credentials:"include"});return e.ok?{ok:!0,html:await e.text(),finalUrl:e.url,status:e.status}:{ok:!1,status:e.status,error:`HTTP ${e.status}`}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}function cr(){let[t,e]=D(oe()),[r,n]=D(!1),[a,o]=D(!1),[u,d]=D(!1),[c,p]=D(null),[m,v]=D(!1),[l,h]=D(!1),[x,E]=D([]),[T,_]=D(!1),[b,P]=D(!1),[X,I]=D(""),[Z,Pe]=D(!1),[Y,W]=D(null),[H,B]=D(!1),[dr,le]=D(""),ge=M(null),L=M(t),F=M(null),$e=M(!1),ie=M(null),_e=M(null),ee=M(null),me=M(0),fr=M(0),lt=M(!1),he=M(null),Ve=M(!1);L.current=t,F.current=c,$e.current=a,lt.current=u;let C=Xt(t),j=Vt(C),gr=(100-(j.night?t.prefs.brightnessNight:t.prefs.brightnessDay))/100*.72,te=A(i=>{I(i),_e.current&&window.clearTimeout(_e.current),_e.current=window.setTimeout(()=>I(""),2400)},[]),Re=A(()=>{ee.current!==null&&(window.clearTimeout(ee.current),ee.current=null)},[]),Le=A(()=>{Re(),d(!1)},[Re]),ce=A((i=dn)=>{d(!0),Re(),ee.current=window.setTimeout(()=>{ee.current=null,d(!1)},i)},[Re]),re=A(i=>{F.current=i,p(i),E(i.catalogLinks)},[]),J=A(()=>{let i=F.current,f=ge.current;if(!i||!f)return;let g=Math.max(1,f.scrollHeight-f.clientHeight);nr(i.url,{scrollTop:f.scrollTop,scrollRatio:V(f.scrollTop/g,0,1),updatedAt:Date.now(),chapterTitle:i.chapterTitle})},[]),ue=A(async i=>{try{let f=await rr(i);requestAnimationFrame(()=>{let g=ge.current;!g||!F.current||F.current.url!==i||(f&&(g.scrollTop=f.scrollRatio>0?Math.round(f.scrollRatio*Math.max(0,g.scrollHeight-g.clientHeight)):f.scrollTop),me.current=g.scrollTop)})}catch{}},[]),be=A(()=>{let i=ke(document,location.href,L.current.prefs.purify);re(i),me.current=0,o(!0),ce(),h(!1),P(!1),ue(i.url)},[re,ue,ce]),ve=A(()=>{J(),o(!1),Le(),h(!1),P(!1)},[Le,J]),it=A(async(i=L.current.prefs.purify)=>{let f=F.current;if(!f)return;if(f.url===location.href){let y=ke(document,location.href,i);re(y),te("\u5DF2\u91CD\u65B0\u51C0\u5316\u5F53\u524D\u9875");return}let g=await st(f.url);if(g.ok&&g.html){let y=new DOMParser().parseFromString(g.html,"text/html"),N=ke(y,g.finalUrl||f.url,i);if(N.paragraphs.length>0){re(N),te("\u5DF2\u91CD\u65B0\u51C0\u5316\u5F53\u524D\u7AE0");return}}te("\u91CD\u65B0\u51C0\u5316\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")},[re,te]),K=A(async i=>{if(!i)return;let f=F.current;if(f&&f.url===i)return;J(),v(!0),h(!1);let g=await st(i);if(g.ok&&g.html){let y=new DOMParser().parseFromString(g.html,"text/html"),N=ke(y,g.finalUrl||i,L.current.prefs.purify);if(N.paragraphs.length>0){re(N),me.current=0,ce(),v(!1),ue(N.url);return}}v(!1);try{sessionStorage.setItem(at,"1")}catch{}location.href=i},[re,J,ue,ce]),ct=A(()=>{$e.current?ve():be()},[ve,be]);U(()=>{let i=!1;or().then(g=>{if(i)return;L.current=g,e(g),n(!0),W(g.prefs.floatPos?de(g.prefs.floatPos.x,g.prefs.floatPos.y,window.innerWidth,window.innerHeight):null),Pe((document.body?.innerText||"").trim().length>150);let y=!1;try{y=sessionStorage.getItem(at)==="1",y&&sessionStorage.removeItem(at)}catch{}y&&be()});let f=ar(g=>{i||(L.current=g,e(g),he.current||W(g.prefs.floatPos?de(g.prefs.floatPos.x,g.prefs.floatPos.y,window.innerWidth,window.innerHeight):null))});return()=>{i=!0,f()}},[be]),U(()=>{let i=()=>{W(f=>f&&de(f.x,f.y,window.innerWidth,window.innerHeight))};return window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[]),U(()=>{let i=()=>ct();return window.addEventListener("legado-reader-toggle",i),()=>window.removeEventListener("legado-reader-toggle",i)},[ct]),U(()=>{let i=()=>{document.visibilityState==="hidden"&&J()},f=()=>J();return document.addEventListener("visibilitychange",i),window.addEventListener("pagehide",f),()=>{document.removeEventListener("visibilitychange",i),window.removeEventListener("pagehide",f),ie.current&&window.clearTimeout(ie.current),_e.current&&window.clearTimeout(_e.current),ee.current!==null&&window.clearTimeout(ee.current)}},[J]),U(()=>{if(!a)return;let i=document.documentElement.style.overflow;return document.documentElement.style.overflow="hidden",()=>{document.documentElement.style.overflow=i}},[a]),U(()=>{if(!a||!c)return;let i=requestAnimationFrame(()=>{ue(c.url)});return()=>cancelAnimationFrame(i)},[a,c?.url,ue]),U(()=>{if(C.font!==-1||!C.customFontUrl||typeof FontFace!="function")return;let i=C.customFontName||"LegadoCustom";try{let f=new FontFace(i,`url("${C.customFontUrl}")`);document.fonts.add(f),f.load().catch(g=>console.warn("[legado-reader] custom font load failed",g))}catch(f){console.warn("[legado-reader] custom font error",f)}},[C.font,C.customFontName,C.customFontUrl]),U(()=>{let i=f=>{if(!$e.current)return;let g=f.target;if(!(g&&/INPUT|TEXTAREA|SELECT/.test(g.tagName))){if(f.key==="Escape")b?P(!1):l?h(!1):ve();else if(f.key==="ArrowLeft"){let y=F.current;y?.prevUrl&&(f.preventDefault(),K(y.prevUrl))}else if(f.key==="ArrowRight"){let y=F.current;y?.nextUrl&&(f.preventDefault(),K(y.nextUrl))}}};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[l,ve,K,b]);let _r=()=>{ie.current&&window.clearTimeout(ie.current),ie.current=window.setTimeout(()=>{ie.current=null,J()},420)},mr=()=>{let i=ge.current;if(i){let f=i.scrollTop,g=f-me.current;me.current=f,Math.abs(g)>.5&&(g>.5?Le():ce());let y=Math.max(1,i.scrollHeight-i.clientHeight);fr.current=Math.round(f/y*100)}_r()},ut=i=>{let f=ge.current;f&&f.scrollBy({top:i*Math.max(120,f.clientHeight*.86),behavior:"smooth"})},hr=i=>{if(i.target.closest("button, a, input, textarea, select, label"))return;let g=i.currentTarget.getBoundingClientRect(),y=(i.clientX-g.left)/Math.max(1,g.width);y<1/3?ut(-1):y>2/3?ut(1):lt.current?Le():ce()},pt=async()=>{h(!0),_(!0);let i=F.current?.catalogLinks?.length?F.current.catalogLinks:[],f=F.current?.catalogUrl;if(i.length<3&&f){let g=await st(f);if(g.ok&&g.html){let y=new DOMParser().parseFromString(g.html,"text/html"),N=Zt(y,g.finalUrl||f);N.length>0&&(i=N)}}E(i),_(!1)},br=i=>{let f=ae(L.current),g=f.prefs.styleIndex;f.readConfigs[g]={...f.readConfigs[g],...i},L.current=f,e(f),fe(f)},dt=i=>{let f=ae(L.current);i(f.prefs),L.current=f,e(f),fe(f)},vr=i=>{let f=ae(L.current);f.webdav={...f.webdav,...i},L.current=f,e(f),fe(f)},xr=i=>{if(i.pointerType==="mouse"&&i.button!==0)return;let f=i.currentTarget,g=f.getBoundingClientRect();he.current={pointerId:i.pointerId,startX:i.clientX,startY:i.clientY,origX:g.left,origY:g.top,moved:!1};try{f.setPointerCapture(i.pointerId)}catch{}i.preventDefault(),i.stopPropagation()},yr=i=>{let f=he.current;if(!f||f.pointerId!==i.pointerId)return;let g=i.clientX-f.startX,y=i.clientY-f.startY;!f.moved&&Math.hypot(g,y)<4||(f.moved=!0,W(de(f.origX+g,f.origY+y,window.innerWidth,window.innerHeight)),i.preventDefault())},ft=(i,f)=>{let g=he.current;if(!g||g.pointerId!==i.pointerId)return;let y=i.currentTarget;try{y.releasePointerCapture(i.pointerId)}catch{}if(he.current=null,!g.moved||f)return;Ve.current=!0;let N=de(g.origX+(i.clientX-g.startX),g.origY+(i.clientY-g.startY),window.innerWidth,window.innerHeight);W(N),dt(Pr=>{Pr.floatPos=N})},wr=()=>{let i=ae(L.current);i.prefs.purify.enabled=!i.prefs.purify.enabled,L.current=i,e(i),fe(i),te(i.prefs.purify.enabled?"\u51C0\u5316\u5DF2\u5F00\u542F":"\u51C0\u5316\u5DF2\u5173\u95ED"),it(i.prefs.purify)},Tr=async i=>{B(!0),le(i==="test"?"\u6B63\u5728\u6D4B\u8BD5\u8FDE\u63A5\u2026":i==="upload"?"\u6B63\u5728\u4E0A\u4F20\u8BBE\u7F6E\u2026":"\u6B63\u5728\u6062\u590D\u8BBE\u7F6E\u2026");try{let f=L.current,g;if(i==="upload"?g=await Te({type:"WEBDAV_UPLOAD",config:f.webdav,settings:f}):i==="download"?g=await Te({type:"WEBDAV_DOWNLOAD",config:f.webdav}):g=await Te({type:"WEBDAV_TEST",config:f.webdav}),!g?.ok){le(`\u5931\u8D25\uFF1A${g?.error||"\u672A\u77E5\u9519\u8BEF"}`);return}if(i==="download"&&g.settings){let y=await sr(g.settings);L.current=y,e(y),le("\u5DF2\u4ECE WebDAV \u6062\u590D\u8BBE\u7F6E\u5E76\u4FDD\u5B58"),te("\u5DF2\u6062\u590D WebDAV \u8BBE\u7F6E")}else i==="test"?le(`\u8FDE\u63A5\u6210\u529F\uFF08HTTP ${g.status}\uFF09`):(le(`\u4E0A\u4F20\u6210\u529F\uFF08HTTP ${g.status}\uFF09`),te("\u8BBE\u7F6E\u5DF2\u4E0A\u4F20\u5230 WebDAV"))}catch(f){le(`\u5931\u8D25\uFF1A${f instanceof Error?f.message:String(f)}`)}finally{B(!1)}},kr=C.font===-1?`"${C.customFontName||"LegadoCustom"}", "Microsoft YaHei", sans-serif`:tt[C.font]||tt[0],Cr={"--lr-bg":j.bg,"--lr-text":j.text,"--lr-accent":j.accent,"--lr-bar-bg":j.barBg,"--lr-bar-text":j.barText,"--lr-border":j.border,"--lr-font-size":`${C.fontSize}px`,"--lr-font-family":kr,"--lr-letter-spacing":`${C.spacing.letter}em`,"--lr-line-height":String(1+C.spacing.line),"--lr-para-margin":`${C.spacing.paragraph}em`,"--lr-read-width":`${C.readWidth}px`,"--lr-text-align":C.textFullJustify?"justify":"left"},Sr=r&&t.prefs.showFloatingButton&&Z&&!a,Er=Y?{left:`${Y.x}px`,top:`${Y.y}px`,right:"auto",bottom:"auto"}:void 0;return s(q,{children:[Sr&&s("button",{class:"lr-float",style:Er,title:"\u8FDB\u5165 Legado \u9605\u8BFB\u6A21\u5F0F","aria-label":"\u8FDB\u5165 Legado \u9605\u8BFB\u6A21\u5F0F",onMouseDown:i=>i.stopPropagation(),onPointerDown:xr,onPointerMove:yr,onPointerUp:i=>ft(i,!1),onPointerCancel:i=>ft(i,!0),onClick:i=>{if(i.preventDefault(),i.stopPropagation(),Ve.current){Ve.current=!1;return}be()},children:s("span",{class:"lr-float-mark",children:"\u9605"})}),a&&s("div",{class:`lr-overlay ${j.night?"lr-night":"lr-day"} ${u?"lr-menu-open":""}`,style:Cr,children:[s("div",{class:"lr-brightness",style:{opacity:gr}}),s("header",{class:`lr-topbar ${u?"open":""}`,children:[s("button",{class:"lr-bar-btn lr-ghost",onClick:ve,children:"\u2190 \u9000\u51FA"}),s("div",{class:"lr-bar-title",children:[s("strong",{children:c?.chapterTitle||"\u9605\u8BFB\u6A21\u5F0F"}),s("span",{children:c?.host||location.host})]}),s("div",{class:"lr-bar-actions",children:[s("button",{class:`lr-bar-btn ${t.prefs.purify.enabled?"lr-active":""}`,onClick:wr,title:"\u5207\u6362\u6B63\u6587\u51C0\u5316",children:["\u51C0\u5316",t.prefs.purify.enabled?"\xB7\u5F00":"\xB7\u5173"]}),s("button",{class:"lr-bar-btn",onClick:()=>{pt()},children:"\u76EE\u5F55"}),s("button",{class:"lr-bar-btn",onClick:()=>P(!0),children:"\u8BBE\u7F6E"})]})]}),s("main",{class:"lr-main",ref:ge,onScroll:mr,onClick:hr,children:m?s("div",{class:"lr-loading",children:"\u6B63\u5728\u52A0\u8F7D\u7AE0\u8282\u2026"}):c?s("article",{class:"lr-article",children:[s("h1",{class:"lr-title",children:c.chapterTitle}),c.paragraphs.length===0?s("div",{class:"lr-empty",children:"\u672A\u8BC6\u522B\u5230\u6B63\u6587\u3002\u8BF7\u786E\u8BA4\u5F53\u524D\u9875\u9762\u662F\u5C0F\u8BF4\u7AE0\u8282\u9875\uFF0C\u6216\u5728\u8BBE\u7F6E\u91CC\u8C03\u6574\u51C0\u5316\u9009\u62E9\u5668\u3002"}):c.paragraphs.map((i,f)=>s("p",{class:"lr-para",children:C.paragraphIndent?C.paragraphIndent+i:i},f)),s("div",{class:"lr-end-mark",children:"\xB7 \u672C\u7AE0\u5B8C \xB7"}),s("div",{class:"lr-chapter-nav",children:[s("button",{class:"lr-btn",disabled:!c.prevUrl,onClick:()=>{K(c.prevUrl)},children:"\u4E0A\u4E00\u7AE0"}),s("button",{class:"lr-btn",disabled:!c.nextUrl,onClick:()=>{K(c.nextUrl)},children:"\u4E0B\u4E00\u7AE0"})]})]}):null}),s("footer",{class:`lr-bottombar ${u?"open":""}`,children:[s("button",{class:"lr-bar-btn",disabled:!c?.prevUrl,onClick:()=>c?.prevUrl&&void K(c.prevUrl),children:"\u4E0A\u4E00\u7AE0"}),s("div",{class:"lr-bottom-title",children:c?.chapterTitle||""}),s("button",{class:"lr-bar-btn",disabled:!c?.nextUrl,onClick:()=>c?.nextUrl&&void K(c.nextUrl),children:"\u4E0B\u4E00\u7AE0"}),s("button",{class:"lr-bar-btn lr-bottom-extra",onClick:()=>{pt()},children:"\u76EE\u5F55"}),s("button",{class:"lr-bar-btn lr-bottom-extra",onClick:()=>P(!0),children:"\u8BBE\u7F6E"})]}),l&&s(lr,{links:x,currentUrl:c?.url||"",loading:T,onSelect:i=>{h(!1),K(i)},onClose:()=>h(!1)}),b&&s(ir,{settings:t,config:C,onConfig:br,onPrefs:dt,onWebDav:vr,onApplyPurify:()=>{it()},onWebDavAction:i=>{Tr(i)},webdavBusy:H,webdavStatus:dr,onClose:()=>P(!1)}),X&&s("div",{class:"lr-toast",children:X})]})]})}var ur="legado-reader-root";function pr(){if(document.getElementById(ur)||window.top!==window.self||!/^https?:$/.test(location.protocol))return;let t=document.createElement("div");t.id=ur,t.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646;";let e=t.attachShadow({mode:"open"}),r=document.createElement("style");r.textContent=Lt,e.appendChild(r);let n=document.createElement("div");n.className="lr-root",e.appendChild(n),document.documentElement.appendChild(t),Rt(s(cr,{}),n)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",pr,{once:!0}):pr();R?.runtime?.onMessage?.addListener((t,e,r)=>{if(t?.type==="LEGADO_TOGGLE_READER"){window.dispatchEvent(new CustomEvent("legado-reader-toggle"));try{r?.({ok:!0})}catch{}return!1}return!1});})();
