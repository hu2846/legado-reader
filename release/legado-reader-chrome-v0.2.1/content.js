"use strict";(()=>{var Ue,y,dt,vr,J,it,ft,gt,We,Re,he,_t,Ve,Be,$e,xr,Ae={},Me=[],yr=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,He=Array.isArray;function B(t,e){for(var r in e)t[r]=e[r];return t}function je(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function wr(t,e,r){var n,a,o,u={};for(o in e)o=="key"?n=e[o]:o=="ref"?a=e[o]:u[o]=e[o];if(arguments.length>2&&(u.children=arguments.length>3?Ue.call(arguments,2):r),typeof t=="function"&&t.defaultProps!=null)for(o in t.defaultProps)u[o]===void 0&&(u[o]=t.defaultProps[o]);return Le(t,u,n,a,null)}function Le(t,e,r,n,a){var o={type:t,props:e,key:r,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++dt,__i:-1,__u:0};return a==null&&y.vnode!=null&&y.vnode(o),o}function K(t){return t.children}function De(t,e){this.props=t,this.context=e}function ee(t,e){if(e==null)return t.__?ee(t.__,t.__i+1):null;for(var r;e<t.__k.length;e++)if((r=t.__k[e])!=null&&r.__e!=null)return r.__e;return typeof t.type=="function"?ee(t):null}function Tr(t){if(t.__P&&t.__d){var e=t.__v,r=e.__e,n=[],a=[],o=B({},e);o.__v=e.__v+1,y.vnode&&y.vnode(o),Xe(t.__P,o,e,t.__n,t.__P.namespaceURI,32&e.__u?[r]:null,n,r??ee(e),!!(32&e.__u),a),o.__v=e.__v,o.__.__k[o.__i]=o,xt(n,o,a),e.__e=e.__=null,o.__e!=r&&mt(o)}}function mt(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(e){if(e!=null&&e.__e!=null)return t.__e=t.__c.base=e.__e}),mt(t)}function ct(t){(!t.__d&&(t.__d=!0)&&J.push(t)&&!Ne.__r++||it!=y.debounceRendering)&&((it=y.debounceRendering)||ft)(Ne)}function Ne(){try{for(var t,e=1;J.length;)J.length>e&&J.sort(gt),t=J.shift(),e=J.length,Tr(t)}finally{J.length=Ne.__r=0}}function ht(t,e,r,n,a,o,u,p,i,c,_){var v,l,m,x,E,T,g=n&&n.__k||Me,b=e.length;for(i=kr(r,e,g,i,b),v=0;v<b;v++)(m=r.__k[v])!=null&&(l=m.__i!=-1&&g[m.__i]||Ae,m.__i=v,T=Xe(t,m,l,a,o,u,p,i,c,_),x=m.__e,m.ref&&l.ref!=m.ref&&(l.ref&&Je(l.ref,null,m),_.push(m.ref,m.__c||x,m)),E==null&&x!=null&&(E=x),4&m.__u?(i=bt(m,i,t),l.__e&&(l.__e=null)):typeof m.type=="function"&&T!==void 0?i=T:x&&(i=x.nextSibling),m.__u&=-7);return r.__e=E,i}function kr(t,e,r,n,a){var o,u,p,i,c,_=r.length,v=_,l=0;for(t.__k=new Array(a),o=0;o<a;o++)(u=e[o])!=null&&typeof u!="boolean"&&typeof u!="function"?(typeof u=="string"||typeof u=="number"||typeof u=="bigint"||u.constructor==String?u=t.__k[o]=Le(null,u,null,null,null):He(u)?u=t.__k[o]=Le(K,{children:u},null,null,null):u.constructor===void 0&&u.__b>0?u=t.__k[o]=Le(u.type,u.props,u.key,u.ref?u.ref:null,u.__v):t.__k[o]=u,i=o+l,u.__=t,u.__b=t.__b+1,p=null,(c=u.__i=Cr(u,r,i,v))!=-1&&(v--,(p=r[c])&&(p.__u|=2)),p==null||p.__v==null?(c==-1&&(a>_?l--:a<_&&l++),typeof u.type!="function"&&(u.__u|=4)):c!=i&&(c==i-1?l--:c==i+1?l++:(c>i?l--:l++,u.__u|=4))):t.__k[o]=null;if(v)for(o=0;o<_;o++)(p=r[o])!=null&&(2&p.__u)==0&&(p.__e==n&&(n=ee(p)),wt(p,p));return n}function bt(t,e,r){var n,a;if(typeof t.type=="function"){for(n=t.__k,a=0;n&&a<n.length;a++)n[a]&&(n[a].__=t,e=bt(n[a],e,r));return e}t.__e!=e&&(e&&t.type&&!e.parentNode&&(e=ee(t)),e=r.insertBefore(t.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function Cr(t,e,r,n){var a,o,u,p=t.key,i=t.type,c=e[r],_=c!=null&&(2&c.__u)==0;if(c===null&&p==null||_&&p==c.key&&i==c.type)return r;if(n>(_?1:0)){for(a=r-1,o=r+1;a>=0||o<e.length;)if((c=e[u=a>=0?a--:o++])!=null&&(2&c.__u)==0&&p==c.key&&i==c.type)return u}return-1}function ut(t,e,r){e[0]=="-"?t.setProperty(e,r??""):t[e]=r==null?"":typeof r!="number"||yr.test(e)?r:r+"px"}function Pe(t,e,r,n,a){var o,u;e:if(e=="style")if(typeof r=="string")t.style.cssText=r;else{if(typeof n=="string"&&(t.style.cssText=n=""),n)for(e in n)r&&e in r||ut(t.style,e,"");if(r)for(e in r)n&&r[e]==n[e]||ut(t.style,e,r[e])}else if(e[0]=="o"&&e[1]=="n")o=e!=(e=e.replace(_t,"$1")),u=e.toLowerCase(),e=u in t||e=="onFocusOut"||e=="onFocusIn"?u.slice(2):e.slice(2),t.l||(t.l={}),t.l[e+o]=r,r?n?r[he]=n[he]:(r[he]=Ve,t.addEventListener(e,o?$e:Be,o)):t.removeEventListener(e,o?$e:Be,o);else{if(a=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{t[e]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&r==1?"":r))}}function pt(t){return function(e){if(this.l){var r=this.l[e.type+t];if(e[Re]==null)e[Re]=Ve++;else if(e[Re]<r[he])return;return r(y.event?y.event(e):e)}}}function Xe(t,e,r,n,a,o,u,p,i,c){var _,v,l,m,x,E,T,g,b,P,$,F,Y,Ce,ae,se,U=e.type;if(e.constructor!==void 0)return null;128&r.__u&&(i=!!(32&r.__u),o=[p=e.__e=r.__e]),(_=y.__b)&&_(e);e:if(typeof U=="function"){v=u.length;try{if(b=e.props,P=U.prototype&&U.prototype.render,$=(_=U.contextType)&&n[_.__c],F=_?$?$.props.value:_.__:n,r.__c?g=(l=e.__c=r.__c).__=l.__E:(P?e.__c=l=new U(b,F):(e.__c=l=new De(b,F),l.constructor=U,l.render=Er),$&&$.sub(l),l.state||(l.state={}),l.__n=n,m=l.__d=!0,l.__h=[],l._sb=[]),P&&l.__s==null&&(l.__s=l.state),P&&U.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=B({},l.__s)),B(l.__s,U.getDerivedStateFromProps(b,l.__s))),x=l.props,E=l.state,l.__v=e,m)P&&U.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),P&&l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(P&&U.getDerivedStateFromProps==null&&b!==x&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps(b,F),e.__v==r.__v||!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate(b,l.__s,F)===!1){e.__v!=r.__v&&(l.props=b,l.state=l.__s,l.__d=!1),e.__e=r.__e,e.__k=r.__k,e.__k.some(function(A){A&&(A.__=e)}),Me.push.apply(l.__h,l._sb),l._sb=[],l.__h.length&&u.push(l),p=ee(r);break e}l.componentWillUpdate!=null&&l.componentWillUpdate(b,l.__s,F),P&&l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(x,E,T)})}if(l.context=F,l.props=b,l.__P=t,l.__e=!1,Y=y.__r,Ce=0,P)l.state=l.__s,l.__d=!1,Y&&Y(e),_=l.render(l.props,l.state,l.context),Me.push.apply(l.__h,l._sb),l._sb=[];else do l.__d=!1,Y&&Y(e),_=l.render(l.props,l.state,l.context),l.state=l.__s;while(l.__d&&++Ce<25);l.state=l.__s,l.getChildContext!=null&&(n=B(B({},n),l.getChildContext())),P&&!m&&l.getSnapshotBeforeUpdate!=null&&(T=l.getSnapshotBeforeUpdate(x,E)),ae=_!=null&&_.type===K&&_.key==null?yt(_.props.children):_,p=ht(t,He(ae)?ae:[ae],e,r,n,a,o,u,p,i,c),l.base=e.__e,e.__u&=-161,l.__h.length&&u.push(l),g&&(l.__E=l.__=null)}catch(A){if(u.length=v,e.__v=null,i||o!=null){if(A.then){for(e.__u|=i?160:128;p&&p.nodeType==8&&p.nextSibling;)p=p.nextSibling;o!=null&&(o[o.indexOf(p)]=null),e.__e=p}else if(o!=null)for(se=o.length;se--;)je(o[se])}else e.__e=r.__e;e.__k==null&&(e.__k=r.__k||[]),A.then||vt(e),y.__e(A,e,r)}}else o==null&&e.__v==r.__v?(e.__k=r.__k,e.__e=r.__e):p=e.__e=Sr(r.__e,e,r,n,a,o,u,i,c);return(_=y.diffed)&&_(e),128&e.__u?void 0:p}function vt(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(vt))}function xt(t,e,r){for(var n=0;n<r.length;n++)Je(r[n],r[++n],r[++n]);y.__c&&y.__c(e,t),t.some(function(a){try{t=a.__h,a.__h=[],t.some(function(o){o.call(a)})}catch(o){y.__e(o,a.__v)}})}function yt(t){return typeof t!="object"||t==null||t.__b>0?t:He(t)?t.map(yt):t.constructor!==void 0?null:B({},t)}function Sr(t,e,r,n,a,o,u,p,i){var c,_,v,l,m,x,E,T=r.props||Ae,g=e.props,b=e.type;if(b=="svg"?a="http://www.w3.org/2000/svg":b=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o!=null){for(c=0;c<o.length;c++)if((m=o[c])&&"setAttribute"in m==!!b&&(b?m.localName==b:m.nodeType==3)){t=m,o[c]=null;break}}if(t==null){if(b==null)return document.createTextNode(g);t=document.createElementNS(a,b,g.is&&g),p&&(y.__m&&y.__m(e,o),p=!1),o=null}if(b==null)T===g||p&&t.data==g||(t.data=g);else{if(o=b=="textarea"&&g.defaultValue!=null?null:o&&Ue.call(t.childNodes),!p&&o!=null)for(T={},c=0;c<t.attributes.length;c++)T[(m=t.attributes[c]).name]=m.value;for(c in T)m=T[c],c=="dangerouslySetInnerHTML"?v=m:c=="children"||c in g||c=="value"&&"defaultValue"in g||c=="checked"&&"defaultChecked"in g||Pe(t,c,null,m,a);for(c in g)m=g[c],c=="children"?l=m:c=="dangerouslySetInnerHTML"?_=m:c=="value"?x=m:c=="checked"?E=m:p&&typeof m!="function"||T[c]===m||Pe(t,c,m,T[c],a);if(_)p||v&&(_.__html==v.__html||_.__html==t.innerHTML)||(t.innerHTML=_.__html),e.__k=[];else if(v&&(t.innerHTML=""),ht(e.type=="template"?t.content:t,He(l)?l:[l],e,r,n,b=="foreignObject"?"http://www.w3.org/1999/xhtml":a,o,u,o?o[0]:r.__k&&ee(r,0),p,i),o!=null)for(c=o.length;c--;)je(o[c]);p&&b!="textarea"||(c="value",b=="progress"&&x==null?t.removeAttribute("value"):x!=null&&(x!==t[c]||b=="progress"&&!x||b=="option"&&x!=T[c])&&Pe(t,c,x,T[c],a),c="checked",E!=null&&E!=t[c]&&Pe(t,c,E,T[c],a))}return t}function Je(t,e,r){try{if(typeof t=="function"){var n=typeof t.__u=="function";n&&t.__u(),n&&e==null||(t.__u=t(e))}else t.current=e}catch(a){y.__e(a,r)}}function wt(t,e,r){var n,a;if(y.unmount&&y.unmount(t),(n=t.ref)&&(n.current&&n.current!=t.__e||Je(n,null,e)),(n=t.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(o){y.__e(o,e)}n.base=n.__P=n.__n=null}if(n=t.__k)for(a=0;a<n.length;a++)n[a]&&wt(n[a],e,r||typeof t.type!="function");r||je(t.__e),t.__c=t.__=t.__e=void 0}function Er(t,e,r){return this.constructor(t,r)}function Tt(t,e,r){var n,a,o,u;e==document&&(e=document.documentElement),y.__&&y.__(t,e),a=(n=typeof r=="function")?null:r&&r.__k||e.__k,o=[],u=[],Xe(e,t=(!n&&r||e).__k=wr(K,null,[t]),a||Ae,Ae,e.namespaceURI,!n&&r?[r]:a?null:e.firstChild?Ue.call(e.childNodes):null,o,!n&&r?r:a?a.__e:e.firstChild,n,u),xt(o,t,u),t.props.children=null}Ue=Me.slice,y={__e:function(t,e,r,n){for(var a,o,u;e=e.__;)if((a=e.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(t)),u=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(t,n||{}),u=a.__d),u)return a.__E=a}catch(p){t=p}throw t}},dt=0,vr=function(t){return t!=null&&t.constructor===void 0},De.prototype.setState=function(t,e){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=B({},this.state),typeof t=="function"&&(t=t(B({},r),this.props)),t&&B(r,t),t!=null&&this.__v&&(e&&this._sb.push(e),ct(this))},De.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),ct(this))},De.prototype.render=K,J=[],ft=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,gt=function(t,e){return t.__v.__b-e.__v.__b},Ne.__r=0,We=Math.random().toString(8),Re="__d"+We,he="__a"+We,_t=/(PointerCapture)$|Capture$/i,Ve=0,Be=pt(!1),$e=pt(!0),xr=0;var kt=`.lr-root,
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
}

.lr-float:hover {
  transform: scale(1.06);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.34);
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
`;var be,k,Ke,Ct,ve=0,Mt=[],S=y,St=S.__b,Et=S.__r,Pt=S.diffed,Rt=S.__c,Lt=S.unmount,Dt=S.__;function Ye(t,e){S.__h&&S.__h(k,t,ve||e),ve=0;var r=k.__H||(k.__H={__:[],__h:[]});return t>=r.__.length&&r.__.push({}),r.__[t]}function D(t){return ve=1,Rr(Ht,t)}function Rr(t,e,r){var n=Ye(be++,2);if(n.t=t,!n.__c&&(n.__=[r?r(e):Ht(void 0,e),function(p){var i=n.__N?n.__N[0]:n.__[0],c=n.t(i,p);i!==c&&(n.__N=[c,n.__[1]],n.__c.setState({}))}],n.__c=k,!k.__f)){var a=function(p,i,c){if(!n.__c.__H)return!0;var _=!1,v=n.__c.props!==p;if(n.__c.__H.__.some(function(m){if(m.__N){_=!0;var x=m.__[0];m.__=m.__N,m.__N=void 0,x!==m.__[0]&&(v=!0)}}),o){var l=o.call(this,p,i,c);return _?l||v:l}return!_||v};k.__f=!0;var o=k.shouldComponentUpdate,u=k.componentWillUpdate;k.componentWillUpdate=function(p,i,c){if(this.__e){var _=o;o=void 0,a(p,i,c),o=_}u&&u.call(this,p,i,c)},k.shouldComponentUpdate=a}return n.__N||n.__}function I(t,e){var r=Ye(be++,3);!S.__s&&Ut(r.__H,e)&&(r.__=t,r.u=e,k.__H.__h.push(r))}function M(t){return ve=5,Nt(function(){return{current:t}},[])}function Nt(t,e){var r=Ye(be++,7);return Ut(r.__H,e)&&(r.__=t(),r.__H=e,r.__h=t),r.__}function N(t,e){return ve=8,Nt(function(){return t},e)}function Lr(){for(var t;t=Mt.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(Fe),e.__h.some(Ge),e.__h=[]}catch(r){e.__h=[],S.__e(r,t.__v)}}}S.__b=function(t){k=null,St&&St(t)},S.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),Dt&&Dt(t,e)},S.__r=function(t){Et&&Et(t),be=0;var e=(k=t.__c).__H;e&&(Ke===k?(e.__h=[],k.__h=[],e.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})):(e.__h.some(Fe),e.__h.some(Ge),e.__h=[],be=0)),Ke=k},S.diffed=function(t){Pt&&Pt(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&(Mt.push(e)!==1&&Ct===S.requestAnimationFrame||((Ct=S.requestAnimationFrame)||Dr)(Lr)),e.__H.__.some(function(r){r.u&&(r.__H=r.u,r.u=void 0)})),Ke=k=null},S.__c=function(t,e){e.some(function(r){try{r.__h.some(Fe),r.__h=r.__h.filter(function(n){return!n.__||Ge(n)})}catch(n){e.some(function(a){a.__h&&(a.__h=[])}),e=[],S.__e(n,r.__v)}}),Rt&&Rt(t,e)},S.unmount=function(t){Lt&&Lt(t);var e,r=t.__c;r&&r.__H&&(r.__H.__.some(function(n){try{Fe(n)}catch(a){e=a}}),r.__H=void 0,e&&S.__e(e,r.__v))};var At=typeof requestAnimationFrame=="function";function Dr(t){var e,r=function(){clearTimeout(n),At&&cancelAnimationFrame(e),setTimeout(t)},n=setTimeout(r,35);At&&(e=requestAnimationFrame(r))}function Fe(t){var e=k,r=t.__c;typeof r=="function"&&(t.__c=void 0,r()),k=e}function Ge(t){var e=k;t.__c=t.__(),k=e}function Ut(t,e){return!t||t.length!==e.length||e.some(function(r,n){return r!==t[n]})}function Ht(t,e){return typeof e=="function"?e(t):e}var Ft=[{name:"\u9ED8\u8BA4\u7EB8\u5F20",bg:"#ede7da",text:"#3e3d3b",accent:"#e53935",barBg:"#fffaf0",barText:"#3a3835",border:"#d8d8d8",night:!1,dot:"rgba(250,245,235,0.9)"},{name:"\u6696\u9EC4",bg:"#f5eacc",text:"#3e3d3b",accent:"#e53935",barBg:"#fbf3dd",barText:"#3a3835",border:"#ded0aa",night:!1,dot:"rgba(245,234,204,0.9)"},{name:"\u62A4\u773C\u7EFF",bg:"#e6f2e6",text:"#2f3d2f",accent:"#d94a43",barBg:"#f1f9f1",barText:"#2f3d2f",border:"#c9dfc9",night:!1,dot:"rgba(230,242,230,0.9)"},{name:"\u6E05\u65B0\u84DD",bg:"#e4f1f5",text:"#2f3a3d",accent:"#d94a43",barBg:"#f1f9fb",barText:"#2f3a3d",border:"#c7dfe6",night:!1,dot:"rgba(228,241,245,0.9)"},{name:"\u6A31\u7C89",bg:"#f5e4e4",text:"#3e3d3b",accent:"#e53935",barBg:"#fbf0ef",barText:"#3a3835",border:"#e4caca",night:!1,dot:"rgba(245,228,228,0.9)"},{name:"\u7D20\u7070",bg:"#e0e0e0",text:"#333333",accent:"#e53935",barBg:"#eeeeee",barText:"#333333",border:"#cccccc",night:!1,dot:"rgba(224,224,224,0.9)"},{name:"\u591C\u95F4",bg:"#000000",text:"#adadad",accent:"#fe4d55",barBg:"#1b1b1b",barText:"#adadad",border:"#3a3a3a",night:!0,dot:"rgba(0,0,0,0.85)"}],qe=['"Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", sans-serif','"PingFang SC", "SimSun", "Songti SC", "Noto Serif CJK SC", serif','"KaiTi", "Kaiti SC", "STKaiti", "KaiTi_GB2312", serif'],Ar=["script","style","noscript","iframe","ins","nav","header","footer","aside","form","button","select",'[class*="ad-"]','[class*="advert"]','[class*="recommend"]','[class*="related"]','[class*="comment"]','[class*="pagination"]','[class*="breadcrumb"]'].join(`
`);function Ie(){return{name:"\u9ED8\u8BA4",theme:0,font:0,customFontName:"",customFontUrl:"",fontSize:18,readWidth:800,spacing:{letter:0,line:.8,paragraph:1},paragraphIndent:"\u3000\u3000",textFullJustify:!0,textBottomJustify:!0,hangingPunctuation:!1,bgAlpha:100,padding:{top:24,bottom:24,left:20,right:20,topBottomLinked:!1},customTheme:ue()}}function ue(){return{bg:"#ede7da",text:"#3e3d3b",accent:"#e53935",barBg:"#fffaf0",barText:"#3a3835",border:"#d8d8d8",night:!1}}function It(t){if(t.theme===7){let e={...ue(),...t.customTheme||{}};return{name:"\u81EA\u5B9A\u4E49",bg:e.bg,text:e.text,accent:e.accent,barBg:e.barBg,barText:e.barText,border:e.border,night:e.night,dot:e.bg}}return Ft[t.theme]??Ft[0]}function Mr(){return{enabled:!0,removeSelectors:Ar,replaceRules:""}}function Nr(){return{url:"",username:"",password:"",remotePath:"legado-reader/settings.json"}}function Ur(){return{styleIndex:0,readStyleIndex:0,shareLayout:!1,brightnessDay:100,brightnessNight:100,showFloatingButton:!0,purify:Mr(),autoReadSpeed:10,chineseConverter:0}}function te(){return{readConfigs:[Ie()],prefs:Ur(),webdav:Nr()}}function Ot(t){let e=t.prefs.styleIndex;return t.readConfigs[e]??t.readConfigs[0]??Ie()}function re(t){return JSON.parse(JSON.stringify(t))}var R=globalThis.browser??globalThis.chrome??void 0;function zt(){return!!R?.runtime?.id}function xe(t){return new Promise((e,r)=>{if(!R?.runtime?.sendMessage){r(new Error("extension runtime unavailable"));return}if(typeof globalThis.browser<"u"){try{let n=R.runtime.sendMessage(t);n&&typeof n.then=="function"?n.then(e).catch(r):e(n)}catch(n){r(n)}return}try{R.runtime.sendMessage(t,n=>{let a=R.runtime.lastError;a?r(new Error(a.message||String(a))):e(n)})}catch(n){r(n)}})}function ne(t,e,r){return Math.min(Math.max(t,e),r)}function O(t){return(t||"").replace(/\s+/g," ").trim()}var Hr=["script","style","noscript","iframe","ins","svg","canvas","template","form","input","textarea","button","select","[hidden]",'[aria-hidden="true"]'],Fr=["#content","#chaptercontent","#chapter-content","#chapterContent","#htmlContent","#BookText","#nr1","#txtContent","#read-content",".content",".chapter-content",".chapter_content",".read-content",".article-content",".entry-content",".showtxt",".booktext",".novel-content",".txtnav","article","main",'[id*="content"]','[id*="chapter"]','[id*="read"]','[id*="txt"]','[class*="content"]','[class*="chapter"]','[class*="article"]','[class*="read"]','[class*="txt"]'],Ir=new Set(["P","DIV","SECTION","ARTICLE","LI","UL","OL","DL","DD","DT","H1","H2","H3","H4","H5","H6","BLOCKQUOTE","PRE","TR","TABLE","FIGURE","FIGCAPTION"]),Or=/(上一章|上一页|前一章|前页|上页|prev(ious)?)/i,zr=/(下一章|下一页|后一章|下页|next)/i,Wr=/(目录|章节目录|章节列表|返回目录|全部章节|目录列表)/i,Br=/(第\s*[0-9零一二三四五六七八九十百千万两]+\s*[章节回卷]|chapter\s*\d+|^\d{1,5}\s*[.、])/i,$r=/请收藏本站|请记住本书|最新网址|首发域名|手机用户请浏览|本章未完.{0,12}下一页|点击下一页继续阅读|加入书签|投推荐票|推荐票|月票|天才一秒记住|笔趣阁|全文字更新|无弹窗|免费阅读|最新章节.{0,8}(?:请|更新|地址)/,Vr=/^(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错)([\s·|｜/]+(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错))*$/;function z(t,e){try{return Array.from(t.querySelectorAll(e))}catch{return[]}}function Qe(t,e){try{let r=new URL(t,e);return r.protocol!=="http:"&&r.protocol!=="https:"?"":(r.hash="",r.href)}catch{return""}}function jr(t){return(t.removeSelectors||"").split(/\r?\n/).map(e=>e.trim()).filter(e=>e&&!e.startsWith("#"))}function Xr(t){let e=[];for(let r of(t||"").split(/\r?\n/)){let n=r.trim();if(!n||n.startsWith("#"))continue;let a=n.indexOf("=>");if(a<0)continue;let o=n.slice(0,a).trim(),u=n.slice(a+2).trim();if(o)try{e.push({pattern:new RegExp(o,"g"),replacement:u})}catch{}}return e}function Jr(t,e){let r=t;for(let n of e)n.pattern.lastIndex=0,r=r.replace(n.pattern,n.replacement);return O(r)}function Kr(t,e){for(let r of Hr)z(t,r).forEach(n=>n.remove());if(e.enabled)for(let r of jr(e))z(t,r).forEach(n=>n.remove());z(t,"*").forEach(r=>{let n=(r.getAttribute("style")||"").toLowerCase();/display\s*:\s*none|visibility\s*:\s*hidden/.test(n)&&r.remove()})}function Wt(t,e){let r=t.cloneNode(!0);return Kr(r,e),r}function Bt(t){let e=O(t.textContent||"");if(!e)return 0;let r=0,n=z(t,"a");return n.forEach(a=>{r+=O(a.textContent||"").length}),e.length-r*2-n.length*12}function Gr(t,e){let r=t.body||t.documentElement;if(!r)return null;let n=new Set,a=[];for(let i of Fr)for(let c of z(t,i))c===r||c===t.documentElement||n.has(c)||(n.add(c),a.push(c));let o=Wt(r,e),u=Bt(o),p=null;for(let i of a){let c=Wt(i,e),_=Bt(c);_>80&&(!p||_>p.score)&&(p={cleaned:c,score:_})}return p&&p.score>=u*.55?p.cleaned:o}function Yr(t){let e=t.ownerDocument,r=t.cloneNode(!0);z(r,"br").forEach(p=>{let i=p.ownerDocument||e;i&&p.replaceWith(i.createTextNode(`
`))});let n=[],a="",o=()=>{let p=a.replace(/[ \t\u00a0]+/g," ").trim();p&&n.push(p),a=""},u=p=>{if(p.nodeType===3){(p.textContent||"").split(/\r?\n/).forEach((l,m)=>{m>0&&o(),a+=l});return}if(p.nodeType!==1)return;let i=p,c=(i.tagName||"").toUpperCase();if(c==="BR"){o();return}let _=Ir.has(c);_&&o(),Array.from(i.childNodes||[]).forEach(u),_&&o()};return u(r),o(),n}function qr(t,e){let r=["h1",".chapter-title",".chapter_title",".read-title",".title h1","#chapter-title",".bookname h1",".bookname",".title"];for(let a of r)for(let o of z(t,a)){let u=O(o.textContent||"");if(u&&u.length<=80)return u}let n=e.split(/[_|｜\-—–]/)[0].trim();return n&&n.length<=60?n:e||"\u6B63\u6587"}function jt(t,e){let r=[];for(let n of z(t,"a[href]")){let a=O(n.textContent||"");if(!a)continue;let o=Qe(n.getAttribute("href")||"",e);o&&r.push({text:a,url:o,rel:(n.getAttribute("rel")||"").toLowerCase(),el:n})}return r}function $t(t,e){if(t.length>24)return 0;let r=Or.test(t),n=zr.test(t);return e==="prev"&&(!r||n)||e==="next"&&(!n||r)?0:/章/.test(t)?3:/页/.test(t)?2:1}function Qr(t,e){let r=jt(t,e),n="",a=0,o="",u=0,p="";for(let i of r){let c=$t(i.text,"prev");c>a&&(a=c,n=i.url);let _=$t(i.text,"next");_>u&&(u=_,o=i.url),!p&&i.text.length<=16&&Wr.test(i.text)&&(p=i.url),!n&&i.rel.includes("prev")&&(n=i.url),!o&&i.rel.includes("next")&&(o=i.url)}return{prevUrl:n,nextUrl:o,catalogUrl:p}}function Vt(t){return!t||t.length>80?!1:Br.test(t)}function Xt(t,e){let n=jt(t,e).filter(i=>i.url!==e).filter(i=>Vt(i.text)),a=new Map;for(let i of n){let c=i.el.parentElement;if(!c)continue;let _=a.get(c)||[];_.push(i),a.set(c,_)}let o=[];for(let i of a.values())i.length>o.length&&(o=i);if(o.length<3&&(o=n),o.length<3){let i=["#list a",".chapter-list a",".listmain a",".catalog a",".mulu a",".volume a","dl a"],c=[];for(let _ of i){for(let v of z(t,_)){let l=O(v.textContent||""),m=Qe(v.getAttribute("href")||"",e);l&&m&&l.length<=80&&c.push({text:l,url:m,rel:"",el:v})}if(c.length>=3)break}c.length>=3&&(o=c)}let u=[],p=new Set;for(let i of o)p.has(i.url)||(p.add(i.url),u.push({title:i.text,url:i.url}));for(let i of z(t,"select option")){let c=O(i.textContent||""),_=i.getAttribute("value")||"",v=Qe(_,e);!v||p.has(v)||!c||c.length>80||!Vt(c)&&!/^\d+$/.test(_)||(p.add(v),u.push({title:c,url:v}))}return u.slice(0,1e3)}function ye(t,e,r){let n=O(t.title||""),a=qr(t,n),o=Gr(t,r),u=o?Yr(o):[],p=r.enabled?Xr(r.replaceRules):[],i=[],c="";for(let m of u){let x=O(m);x&&(r.enabled&&(x=Jr(x,p),!x||x.length<120&&$r.test(x)||Vr.test(x))||(x===a||x===n)&&i.length<2||x!==c&&(c=x,i.push(x)))}let _=Qr(t,e),v=Xt(t,e),l="";try{l=new URL(e).host}catch{}return{url:e,host:l,pageTitle:n,chapterTitle:a,paragraphs:i,prevUrl:_.prevUrl,nextUrl:_.nextUrl,catalogUrl:_.catalogUrl,catalogLinks:v}}function Jt(t,e){return Xt(t,e)}var we="legado.progress.v1";async function Gt(){try{if(R?.storage?.local)return(await R.storage.local.get(we))?.[we]||{};if(typeof localStorage<"u"){let t=localStorage.getItem(we);if(t)return JSON.parse(t)}}catch(t){console.warn("[progress] load failed",t)}return{}}async function Yt(t){return(await Gt())[t]}async function qt(t,e){try{let r=await Gt();r[t]=e;let n=Object.entries(r);n.length>300?(n.sort((a,o)=>(o[1].updatedAt||0)-(a[1].updatedAt||0)),await Kt(Object.fromEntries(n.slice(0,300)))):await Kt(r)}catch(r){console.warn("[progress] save failed",r)}}async function Kt(t){R?.storage?.local?await R.storage.local.set({[we]:t}):typeof localStorage<"u"&&localStorage.setItem(we,JSON.stringify(t))}var G="legado.settings.v2",Ze=()=>!!R?.storage?.local;function oe(t,e){if(Array.isArray(t))return Array.isArray(e)?t.length>0&&t[0]&&typeof t[0]=="object"&&!Array.isArray(t[0])?e.map(r=>oe(t[0],r)):e:t;if(t&&typeof t=="object"){if(!e||typeof e!="object")return t;let r={...t};for(let[n,a]of Object.entries(e)){let o=t[n];r[n]=o&&typeof o=="object"&&!Array.isArray(o)?oe(o,a):a}return r}return e===void 0?t:e}async function Qt(){let t=te();try{if(Ze()){let r=(await R.storage.local.get(G))?.[G];if(r)return oe(t,r)}else if(typeof localStorage<"u"){let e=localStorage.getItem(G);if(e)return oe(t,JSON.parse(e))}}catch(e){console.warn("[settings] load failed, fallback to defaults",e)}return t}var Te=new Set;function Zt(t){return Te.add(t),()=>Te.delete(t)}function Zr(t){Te.forEach(e=>e(t))}async function pe(t){let e=re(t);try{Ze()?await R.storage.local.set({[G]:e}):typeof localStorage<"u"&&localStorage.setItem(G,JSON.stringify(e))}catch(r){console.error("[settings] save failed",r)}Zr(e)}async function er(t){let e=oe(te(),t);return await pe(e),e}Ze()?R.storage.onChanged.addListener((t,e)=>{if(e!=="local"||!t[G])return;let r=oe(te(),t[G].newValue);Te.forEach(n=>n(r))}):typeof window<"u"&&window.addEventListener("storage",t=>{if(!(t.key!==G||!t.newValue))try{let e=oe(te(),JSON.parse(t.newValue));Te.forEach(r=>r(e))}catch{}});var en=0;function s(t,e,r,n,a,o){e||(e={});var u,p,i=e;if("ref"in i)for(p in i={},e)p=="ref"?u=e[p]:i[p]=e[p];var c={type:t,props:i,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--en,__i:-1,__u:0,__source:a,__self:o};if(typeof t=="function"&&(u=t.defaultProps))for(p in u)i[p]===void 0&&(i[p]=u[p]);return y.vnode&&y.vnode(c),c}function tr({links:t,currentUrl:e,loading:r,onSelect:n,onClose:a}){let o=M(null);return I(()=>{o.current?.querySelector(".lr-catalog-current")?.scrollIntoView({block:"center"})},[t]),s("div",{class:"lr-mask",onClick:a,children:s("aside",{class:"lr-drawer lr-catalog-drawer",onClick:u=>u.stopPropagation(),children:[s("div",{class:"lr-drawer-head",children:[s("h3",{children:"\u76EE\u5F55"}),s("span",{class:"lr-drawer-count",children:t.length?`${t.length} \u7AE0`:""}),s("button",{class:"lr-icon-btn",onClick:a,"aria-label":"\u5173\u95ED\u76EE\u5F55",children:"\xD7"})]}),s("div",{class:"lr-catalog-list",ref:o,children:[r&&s("div",{class:"lr-drawer-empty",children:"\u6B63\u5728\u83B7\u53D6\u76EE\u5F55\u2026"}),!r&&t.length===0&&s("div",{class:"lr-drawer-empty",children:"\u672A\u8BC6\u522B\u5230\u76EE\u5F55\u94FE\u63A5\u3002\u53EF\u5148\u6253\u5F00\u7F51\u7AD9\u81EA\u5E26\u7684\u300C\u76EE\u5F55\u300D\u9875\uFF0C\u518D\u70B9\u51FB\u60AC\u6D6E\u6309\u94AE\u8FDB\u5165\u9605\u8BFB\u5668\u3002"}),t.map((u,p)=>s("button",{class:`lr-catalog-item ${u.url===e?"lr-catalog-current":""}`,onClick:()=>n(u.url),title:u.title,children:[s("span",{class:"lr-catalog-index",children:p+1}),s("span",{class:"lr-catalog-title",children:u.title})]},`${u.url}-${p}`))]})]})})}function ke({label:t,value:e,onMinus:r,onPlus:n}){return s("div",{class:"lr-setting-row",children:[s("span",{class:"lr-setting-label",children:t}),s("div",{class:"lr-stepper",children:[s("button",{class:"lr-icon-btn lr-step-btn",onClick:r,"aria-label":`${t}\u51CF\u5C11`,children:"\u2212"}),s("span",{class:"lr-step-value",children:e}),s("button",{class:"lr-icon-btn lr-step-btn",onClick:n,"aria-label":`${t}\u589E\u52A0`,children:"+"})]})]})}function Oe({label:t,checked:e,onChange:r}){return s("label",{class:"lr-toggle-row",children:[s("span",{children:t}),s("input",{type:"checkbox",checked:e,onChange:n=>r(n.target.checked)})]})}function rr({settings:t,config:e,onConfig:r,onPrefs:n,onWebDav:a,onApplyPurify:o,onWebDavAction:u,webdavBusy:p,webdavStatus:i,onClose:c}){let _=t.prefs,v=e.theme===6,l=v?_.brightnessNight:_.brightnessDay,m=Math.max(640,Math.min(1400,window.innerWidth-60)),x=g=>{n(b=>{v?b.brightnessNight=g:b.brightnessDay=g})},E=g=>{n(b=>{b.purify={...b.purify,...g}})},T=g=>{r({customTheme:{...ue(),...e.customTheme||{},...g}})};return s("div",{class:"lr-mask lr-settings-mask",onClick:c,children:s("aside",{class:"lr-drawer lr-settings-drawer",onClick:g=>g.stopPropagation(),children:[s("div",{class:"lr-drawer-head",children:[s("h3",{children:"\u9605\u8BFB\u8BBE\u7F6E"}),s("button",{class:"lr-icon-btn",onClick:c,"aria-label":"\u5173\u95ED\u8BBE\u7F6E",children:"\xD7"})]}),s("div",{class:"lr-settings-body",children:[s("section",{class:"lr-setting-group",children:[s("div",{class:"lr-group-title",children:"\u9605\u8BFB\u4E3B\u9898"}),s("div",{class:"lr-theme-dots",children:[0,1,2,3,4,5,6,7].map(g=>s("button",{class:`lr-theme-dot ${e.theme===g?"selected":""}`,style:{background:g===7?`linear-gradient(135deg, ${e.customTheme?.bg||"#ede7da"} 0 50%, ${e.customTheme?.accent||"#e53935"} 50% 100%)`:g===6?"#111":["#faf5eb","#f5eacc","#e6f2e6","#e4f1f5","#f5e4e4","#e0e0e0"][g]},title:["\u9ED8\u8BA4\u7EB8\u5F20","\u6696\u9EC4","\u62A4\u773C\u7EFF","\u6E05\u65B0\u84DD","\u6A31\u7C89","\u7D20\u7070","\u591C\u95F4","\u81EA\u5B9A\u4E49\u4E3B\u9898"][g],onClick:()=>r({theme:g})},g))}),e.theme===7&&s("div",{class:"lr-custom-theme",children:[[["\u80CC\u666F\u8272","bg"],["\u6587\u5B57\u8272","text"],["\u5F3A\u8C03\u8272","accent"],["\u5DE5\u5177\u680F\u80CC\u666F","barBg"],["\u5DE5\u5177\u680F\u6587\u5B57","barText"],["\u8FB9\u6846/\u5206\u9694\u7EBF","border"]].map(([g,b])=>s("label",{class:"lr-color-row",children:[s("span",{children:g}),s("input",{type:"color","aria-label":`\u81EA\u5B9A\u4E49\u4E3B\u9898${g}`,value:e.customTheme?.[b]||ue()[b],onInput:P=>T({[b]:P.target.value})})]},b)),s(Oe,{label:"\u591C\u95F4\u6A21\u5F0F\uFF08\u5F71\u54CD\u4EAE\u5EA6\u4E0E\u6DF1\u8272\u6837\u5F0F\uFF09",checked:!!e.customTheme?.night,onChange:g=>T({night:g})}),s("button",{class:"lr-btn lr-reset-custom",onClick:()=>r({customTheme:ue()}),children:"\u6062\u590D\u9ED8\u8BA4\u81EA\u5B9A\u4E49\u914D\u8272"})]})]}),s("section",{class:"lr-setting-group",children:[s("div",{class:"lr-group-title",children:"\u6B63\u6587\u5B57\u4F53"}),s("div",{class:"lr-font-chips",children:[["\u96C5\u9ED1","\u5B8B\u4F53","\u6977\u4E66"].map((g,b)=>s("button",{class:e.font===b?"selected":"",onClick:()=>r({font:b}),children:g},g)),s("button",{class:e.font===-1?"selected":"",onClick:()=>r({font:-1}),children:"\u81EA\u5B9A\u4E49"})]}),e.font===-1&&s("div",{class:"lr-custom-font",children:[s("input",{type:"text",placeholder:"\u5B57\u4F53\u540D\u79F0\uFF0C\u5982 LXGW WenKai",value:e.customFontName,onInput:g=>r({customFontName:g.target.value})}),s("input",{type:"url",placeholder:"\u53EF\u9009\uFF1A\u5B57\u4F53 URL\uFF08https://\u2026\uFF09",value:e.customFontUrl,onInput:g=>r({customFontUrl:g.target.value})})]})]}),s("section",{class:"lr-setting-group",children:[s("div",{class:"lr-group-title",children:"\u6392\u7248"}),s(ke,{label:"\u5B57\u4F53\u5927\u5C0F",value:`${e.fontSize}px`,onMinus:()=>r({fontSize:ne(e.fontSize-2,12,48)}),onPlus:()=>r({fontSize:ne(e.fontSize+2,12,48)})}),s(ke,{label:"\u5B57\u8DDD",value:e.spacing.letter.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,letter:Number((e.spacing.letter-.01).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,letter:Number((e.spacing.letter+.01).toFixed(2))}})}),s(ke,{label:"\u884C\u8DDD",value:e.spacing.line.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,line:Number((e.spacing.line-.1).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,line:Number((e.spacing.line+.1).toFixed(2))}})}),s(ke,{label:"\u6BB5\u8DDD",value:e.spacing.paragraph.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,paragraph:Number((e.spacing.paragraph-.1).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,paragraph:Number((e.spacing.paragraph+.1).toFixed(2))}})}),s(ke,{label:"\u9875\u9762\u5BBD\u5EA6",value:`${e.readWidth}px`,onMinus:()=>r({readWidth:ne(e.readWidth-160,640,m)}),onPlus:()=>r({readWidth:ne(e.readWidth+160,640,m)})}),s(Oe,{label:"\u4E24\u7AEF\u5BF9\u9F50",checked:e.textFullJustify,onChange:g=>r({textFullJustify:g})}),s("div",{class:"lr-setting-row",children:[s("span",{class:"lr-setting-label",children:"\u4EAE\u5EA6"}),s("input",{type:"range",min:"20",max:"100",value:l,onInput:g=>x(Number(g.target.value))}),s("span",{class:"lr-step-value",children:[l,"%"]})]})]}),s("section",{class:"lr-setting-group",children:[s("div",{class:"lr-group-title",children:"\u6B63\u6587\u51C0\u5316"}),s(Oe,{label:"\u542F\u7528\u51C0\u5316\uFF08\u53BB\u5E7F\u544A/\u7AD9\u70B9\u566A\u58F0\uFF09",checked:_.purify.enabled,onChange:g=>E({enabled:g})}),s("div",{class:"lr-field-label",children:"\u79FB\u9664\u9009\u62E9\u5668\uFF08\u6BCF\u884C\u4E00\u4E2A CSS \u9009\u62E9\u5668\uFF09"}),s("textarea",{class:"lr-textarea",rows:4,value:_.purify.removeSelectors,onInput:g=>E({removeSelectors:g.target.value})}),s("div",{class:"lr-field-label",children:"\u81EA\u5B9A\u4E49\u66FF\u6362\u89C4\u5219\uFF08\u6BCF\u884C\u4E00\u6761\uFF1A\u6B63\u5219=>\u66FF\u6362\u6587\u672C\uFF0C\u4F8B\u5982\uFF1A\u4ECA\u5929.{0,4}\u66F4\u65B0=>\uFF09"}),s("textarea",{class:"lr-textarea",rows:3,placeholder:`\u5E7F\u544A\u8BCD=>
\u7B2C\\d+\u7AE0.*\u5E7F\u544A=>`,value:_.purify.replaceRules,onInput:g=>E({replaceRules:g.target.value})}),s("div",{class:"lr-btn-row",children:[s("button",{class:"lr-btn lr-btn-primary",onClick:o,children:"\u5E94\u7528\u51C0\u5316\u89C4\u5219"}),s(Oe,{label:"\u663E\u793A\u7F51\u9875\u60AC\u6D6E\u5165\u53E3",checked:_.showFloatingButton,onChange:g=>n(b=>{b.showFloatingButton=g})})]})]}),s("section",{class:"lr-setting-group",children:[s("div",{class:"lr-group-title",children:"WebDAV \u8BBE\u7F6E\u5907\u4EFD / \u6062\u590D"}),s("div",{class:"lr-field-label",children:"WebDAV \u5730\u5740\uFF08\u5982 https://dav.example.com \uFF09"}),s("input",{class:"lr-input",type:"url","aria-label":"WebDAV \u5730\u5740",placeholder:"https://dav.example.com ",value:t.webdav.url,onInput:g=>a({url:g.target.value})}),s("div",{class:"lr-two-cols",children:[s("div",{children:[s("div",{class:"lr-field-label",children:"\u8D26\u53F7"}),s("input",{class:"lr-input",type:"text","aria-label":"WebDAV \u8D26\u53F7",value:t.webdav.username,onInput:g=>a({username:g.target.value})})]}),s("div",{children:[s("div",{class:"lr-field-label",children:"\u5BC6\u7801 / \u5E94\u7528\u5BC6\u7801"}),s("input",{class:"lr-input",type:"password","aria-label":"WebDAV \u5BC6\u7801",value:t.webdav.password,onInput:g=>a({password:g.target.value})})]})]}),s("div",{class:"lr-field-label",children:"\u8FDC\u7A0B\u8DEF\u5F84\uFF08\u6587\u4EF6\uFF09"}),s("input",{class:"lr-input",type:"text","aria-label":"WebDAV \u8FDC\u7A0B\u8DEF\u5F84",value:t.webdav.remotePath,onInput:g=>a({remotePath:g.target.value})}),s("div",{class:"lr-btn-row",children:[s("button",{class:"lr-btn",disabled:p,onClick:()=>u("test"),children:"\u6D4B\u8BD5\u8FDE\u63A5"}),s("button",{class:"lr-btn lr-btn-primary",disabled:p,onClick:()=>u("upload"),children:"\u4E0A\u4F20\u8BBE\u7F6E"}),s("button",{class:"lr-btn",disabled:p,onClick:()=>u("download"),children:"\u6062\u590D\u8BBE\u7F6E"})]}),i&&s("div",{class:"lr-webdav-status",children:i})]}),s("button",{class:"lr-btn",onClick:()=>r(Ie()),children:"\u6062\u590D\u9ED8\u8BA4\u6392\u7248"}),s("p",{class:"lr-settings-note",children:"\u6240\u6709\u8BBE\u7F6E\u4FEE\u6539\u540E\u7ACB\u5373\u751F\u6548\u5E76\u81EA\u52A8\u4FDD\u5B58\u5230 chrome.storage.local\uFF0C\u4E0B\u6B21\u8FDB\u5165\u9605\u8BFB\u6A21\u5F0F\u65F6\u81EA\u52A8\u5E94\u7528\u3002"})]})]})})}var tt="legadoReader.autoOpen",tn=3e3;async function rt(t){if(zt())try{let e=await xe({type:"FETCH_HTML",url:t});if(e?.ok&&e.html||e&&!e.ok)return e}catch(e){console.warn("[legado-reader] background fetch failed, trying direct fetch",e)}try{let e=await fetch(t,{credentials:"include"});return e.ok?{ok:!0,html:await e.text(),finalUrl:e.url,status:e.status}:{ok:!1,status:e.status,error:`HTTP ${e.status}`}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}function nr(){let[t,e]=D(te()),[r,n]=D(!1),[a,o]=D(!1),[u,p]=D(!1),[i,c]=D(null),[_,v]=D(!1),[l,m]=D(!1),[x,E]=D([]),[T,g]=D(!1),[b,P]=D(!1),[$,F]=D(""),[Y,Ce]=D(!1),[ae,se]=D(!1),[U,A]=D(""),de=M(null),L=M(t),H=M(null),ze=M(!1),le=M(null),fe=M(null),q=M(null),ge=M(0),sr=M(0),nt=M(!1);L.current=t,H.current=i,ze.current=a,nt.current=u;let C=Ot(t),V=It(C),lr=(100-(V.night?t.prefs.brightnessNight:t.prefs.brightnessDay))/100*.72,Q=N(d=>{F(d),fe.current&&window.clearTimeout(fe.current),fe.current=window.setTimeout(()=>F(""),2400)},[]),Se=N(()=>{q.current!==null&&(window.clearTimeout(q.current),q.current=null)},[]),Ee=N(()=>{Se(),p(!1)},[Se]),ie=N((d=tn)=>{p(!0),Se(),q.current=window.setTimeout(()=>{q.current=null,p(!1)},d)},[Se]),Z=N(d=>{H.current=d,c(d),E(d.catalogLinks)},[]),j=N(()=>{let d=H.current,f=de.current;if(!d||!f)return;let h=Math.max(1,f.scrollHeight-f.clientHeight);qt(d.url,{scrollTop:f.scrollTop,scrollRatio:ne(f.scrollTop/h,0,1),updatedAt:Date.now(),chapterTitle:d.chapterTitle})},[]),ce=N(async d=>{try{let f=await Yt(d);requestAnimationFrame(()=>{let h=de.current;!h||!H.current||H.current.url!==d||(f&&(h.scrollTop=f.scrollRatio>0?Math.round(f.scrollRatio*Math.max(0,h.scrollHeight-h.clientHeight)):f.scrollTop),ge.current=h.scrollTop)})}catch{}},[]),_e=N(()=>{let d=ye(document,location.href,L.current.prefs.purify);Z(d),ge.current=0,o(!0),ie(),m(!1),P(!1),ce(d.url)},[Z,ce,ie]),me=N(()=>{j(),o(!1),Ee(),m(!1),P(!1)},[Ee,j]),ot=N(async(d=L.current.prefs.purify)=>{let f=H.current;if(!f)return;if(f.url===location.href){let w=ye(document,location.href,d);Z(w),Q("\u5DF2\u91CD\u65B0\u51C0\u5316\u5F53\u524D\u9875");return}let h=await rt(f.url);if(h.ok&&h.html){let w=new DOMParser().parseFromString(h.html,"text/html"),W=ye(w,h.finalUrl||f.url,d);if(W.paragraphs.length>0){Z(W),Q("\u5DF2\u91CD\u65B0\u51C0\u5316\u5F53\u524D\u7AE0");return}}Q("\u91CD\u65B0\u51C0\u5316\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")},[Z,Q]),X=N(async d=>{if(!d)return;let f=H.current;if(f&&f.url===d)return;j(),v(!0),m(!1);let h=await rt(d);if(h.ok&&h.html){let w=new DOMParser().parseFromString(h.html,"text/html"),W=ye(w,h.finalUrl||d,L.current.prefs.purify);if(W.paragraphs.length>0){Z(W),ge.current=0,ie(),v(!1),ce(W.url);return}}v(!1);try{sessionStorage.setItem(tt,"1")}catch{}location.href=d},[Z,j,ce,ie]),at=N(()=>{ze.current?me():_e()},[me,_e]);I(()=>{let d=!1;Qt().then(h=>{if(d)return;L.current=h,e(h),n(!0),Ce((document.body?.innerText||"").trim().length>150);let w=!1;try{w=sessionStorage.getItem(tt)==="1",w&&sessionStorage.removeItem(tt)}catch{}w&&_e()});let f=Zt(h=>{d||(L.current=h,e(h))});return()=>{d=!0,f()}},[_e]),I(()=>{let d=()=>at();return window.addEventListener("legado-reader-toggle",d),()=>window.removeEventListener("legado-reader-toggle",d)},[at]),I(()=>{let d=()=>{document.visibilityState==="hidden"&&j()},f=()=>j();return document.addEventListener("visibilitychange",d),window.addEventListener("pagehide",f),()=>{document.removeEventListener("visibilitychange",d),window.removeEventListener("pagehide",f),le.current&&window.clearTimeout(le.current),fe.current&&window.clearTimeout(fe.current),q.current!==null&&window.clearTimeout(q.current)}},[j]),I(()=>{if(!a)return;let d=document.documentElement.style.overflow;return document.documentElement.style.overflow="hidden",()=>{document.documentElement.style.overflow=d}},[a]),I(()=>{if(!a||!i)return;let d=requestAnimationFrame(()=>{ce(i.url)});return()=>cancelAnimationFrame(d)},[a,i?.url,ce]),I(()=>{if(C.font!==-1||!C.customFontUrl||typeof FontFace!="function")return;let d=C.customFontName||"LegadoCustom";try{let f=new FontFace(d,`url("${C.customFontUrl}")`);document.fonts.add(f),f.load().catch(h=>console.warn("[legado-reader] custom font load failed",h))}catch(f){console.warn("[legado-reader] custom font error",f)}},[C.font,C.customFontName,C.customFontUrl]),I(()=>{let d=f=>{if(!ze.current)return;let h=f.target;if(!(h&&/INPUT|TEXTAREA|SELECT/.test(h.tagName))){if(f.key==="Escape")b?P(!1):l?m(!1):me();else if(f.key==="ArrowLeft"){let w=H.current;w?.prevUrl&&(f.preventDefault(),X(w.prevUrl))}else if(f.key==="ArrowRight"){let w=H.current;w?.nextUrl&&(f.preventDefault(),X(w.nextUrl))}}};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[l,me,X,b]);let ir=()=>{le.current&&window.clearTimeout(le.current),le.current=window.setTimeout(()=>{le.current=null,j()},420)},cr=()=>{let d=de.current;if(d){let f=d.scrollTop,h=f-ge.current;ge.current=f,Math.abs(h)>.5&&(h>.5?Ee():ie());let w=Math.max(1,d.scrollHeight-d.clientHeight);sr.current=Math.round(f/w*100)}ir()},st=d=>{let f=de.current;f&&f.scrollBy({top:d*Math.max(120,f.clientHeight*.86),behavior:"smooth"})},ur=d=>{if(d.target.closest("button, a, input, textarea, select, label"))return;let h=d.currentTarget.getBoundingClientRect(),w=(d.clientX-h.left)/Math.max(1,h.width);w<1/3?st(-1):w>2/3?st(1):nt.current?Ee():ie()},lt=async()=>{m(!0),g(!0);let d=H.current?.catalogLinks?.length?H.current.catalogLinks:[],f=H.current?.catalogUrl;if(d.length<3&&f){let h=await rt(f);if(h.ok&&h.html){let w=new DOMParser().parseFromString(h.html,"text/html"),W=Jt(w,h.finalUrl||f);W.length>0&&(d=W)}}E(d),g(!1)},pr=d=>{let f=re(L.current),h=f.prefs.styleIndex;f.readConfigs[h]={...f.readConfigs[h],...d},L.current=f,e(f),pe(f)},dr=d=>{let f=re(L.current);d(f.prefs),L.current=f,e(f),pe(f)},fr=d=>{let f=re(L.current);f.webdav={...f.webdav,...d},L.current=f,e(f),pe(f)},gr=()=>{let d=re(L.current);d.prefs.purify.enabled=!d.prefs.purify.enabled,L.current=d,e(d),pe(d),Q(d.prefs.purify.enabled?"\u51C0\u5316\u5DF2\u5F00\u542F":"\u51C0\u5316\u5DF2\u5173\u95ED"),ot(d.prefs.purify)},_r=async d=>{se(!0),A(d==="test"?"\u6B63\u5728\u6D4B\u8BD5\u8FDE\u63A5\u2026":d==="upload"?"\u6B63\u5728\u4E0A\u4F20\u8BBE\u7F6E\u2026":"\u6B63\u5728\u6062\u590D\u8BBE\u7F6E\u2026");try{let f=L.current,h;if(d==="upload"?h=await xe({type:"WEBDAV_UPLOAD",config:f.webdav,settings:f}):d==="download"?h=await xe({type:"WEBDAV_DOWNLOAD",config:f.webdav}):h=await xe({type:"WEBDAV_TEST",config:f.webdav}),!h?.ok){A(`\u5931\u8D25\uFF1A${h?.error||"\u672A\u77E5\u9519\u8BEF"}`);return}if(d==="download"&&h.settings){let w=await er(h.settings);L.current=w,e(w),A("\u5DF2\u4ECE WebDAV \u6062\u590D\u8BBE\u7F6E\u5E76\u4FDD\u5B58"),Q("\u5DF2\u6062\u590D WebDAV \u8BBE\u7F6E")}else d==="test"?A(`\u8FDE\u63A5\u6210\u529F\uFF08HTTP ${h.status}\uFF09`):(A(`\u4E0A\u4F20\u6210\u529F\uFF08HTTP ${h.status}\uFF09`),Q("\u8BBE\u7F6E\u5DF2\u4E0A\u4F20\u5230 WebDAV"))}catch(f){A(`\u5931\u8D25\uFF1A${f instanceof Error?f.message:String(f)}`)}finally{se(!1)}},mr=C.font===-1?`"${C.customFontName||"LegadoCustom"}", "Microsoft YaHei", sans-serif`:qe[C.font]||qe[0],hr={"--lr-bg":V.bg,"--lr-text":V.text,"--lr-accent":V.accent,"--lr-bar-bg":V.barBg,"--lr-bar-text":V.barText,"--lr-border":V.border,"--lr-font-size":`${C.fontSize}px`,"--lr-font-family":mr,"--lr-letter-spacing":`${C.spacing.letter}em`,"--lr-line-height":String(1+C.spacing.line),"--lr-para-margin":`${C.spacing.paragraph}em`,"--lr-read-width":`${C.readWidth}px`,"--lr-text-align":C.textFullJustify?"justify":"left"},br=r&&t.prefs.showFloatingButton&&Y&&!a;return s(K,{children:[br&&s("button",{class:"lr-float",title:"\u8FDB\u5165 Legado \u9605\u8BFB\u6A21\u5F0F","aria-label":"\u8FDB\u5165 Legado \u9605\u8BFB\u6A21\u5F0F",onMouseDown:d=>d.stopPropagation(),onClick:d=>{d.preventDefault(),d.stopPropagation(),_e()},children:s("span",{class:"lr-float-mark",children:"\u9605"})}),a&&s("div",{class:`lr-overlay ${V.night?"lr-night":"lr-day"} ${u?"lr-menu-open":""}`,style:hr,children:[s("div",{class:"lr-brightness",style:{opacity:lr}}),s("header",{class:`lr-topbar ${u?"open":""}`,children:[s("button",{class:"lr-bar-btn lr-ghost",onClick:me,children:"\u2190 \u9000\u51FA"}),s("div",{class:"lr-bar-title",children:[s("strong",{children:i?.chapterTitle||"\u9605\u8BFB\u6A21\u5F0F"}),s("span",{children:i?.host||location.host})]}),s("div",{class:"lr-bar-actions",children:[s("button",{class:`lr-bar-btn ${t.prefs.purify.enabled?"lr-active":""}`,onClick:gr,title:"\u5207\u6362\u6B63\u6587\u51C0\u5316",children:["\u51C0\u5316",t.prefs.purify.enabled?"\xB7\u5F00":"\xB7\u5173"]}),s("button",{class:"lr-bar-btn",onClick:()=>{lt()},children:"\u76EE\u5F55"}),s("button",{class:"lr-bar-btn",onClick:()=>P(!0),children:"\u8BBE\u7F6E"})]})]}),s("main",{class:"lr-main",ref:de,onScroll:cr,onClick:ur,children:_?s("div",{class:"lr-loading",children:"\u6B63\u5728\u52A0\u8F7D\u7AE0\u8282\u2026"}):i?s("article",{class:"lr-article",children:[s("h1",{class:"lr-title",children:i.chapterTitle}),i.paragraphs.length===0?s("div",{class:"lr-empty",children:"\u672A\u8BC6\u522B\u5230\u6B63\u6587\u3002\u8BF7\u786E\u8BA4\u5F53\u524D\u9875\u9762\u662F\u5C0F\u8BF4\u7AE0\u8282\u9875\uFF0C\u6216\u5728\u8BBE\u7F6E\u91CC\u8C03\u6574\u51C0\u5316\u9009\u62E9\u5668\u3002"}):i.paragraphs.map((d,f)=>s("p",{class:"lr-para",children:C.paragraphIndent?C.paragraphIndent+d:d},f)),s("div",{class:"lr-end-mark",children:"\xB7 \u672C\u7AE0\u5B8C \xB7"}),s("div",{class:"lr-chapter-nav",children:[s("button",{class:"lr-btn",disabled:!i.prevUrl,onClick:()=>{X(i.prevUrl)},children:"\u4E0A\u4E00\u7AE0"}),s("button",{class:"lr-btn",disabled:!i.nextUrl,onClick:()=>{X(i.nextUrl)},children:"\u4E0B\u4E00\u7AE0"})]})]}):null}),s("footer",{class:`lr-bottombar ${u?"open":""}`,children:[s("button",{class:"lr-bar-btn",disabled:!i?.prevUrl,onClick:()=>i?.prevUrl&&void X(i.prevUrl),children:"\u4E0A\u4E00\u7AE0"}),s("div",{class:"lr-bottom-title",children:i?.chapterTitle||""}),s("button",{class:"lr-bar-btn",disabled:!i?.nextUrl,onClick:()=>i?.nextUrl&&void X(i.nextUrl),children:"\u4E0B\u4E00\u7AE0"}),s("button",{class:"lr-bar-btn lr-bottom-extra",onClick:()=>{lt()},children:"\u76EE\u5F55"}),s("button",{class:"lr-bar-btn lr-bottom-extra",onClick:()=>P(!0),children:"\u8BBE\u7F6E"})]}),l&&s(tr,{links:x,currentUrl:i?.url||"",loading:T,onSelect:d=>{m(!1),X(d)},onClose:()=>m(!1)}),b&&s(rr,{settings:t,config:C,onConfig:pr,onPrefs:dr,onWebDav:fr,onApplyPurify:()=>{ot()},onWebDavAction:d=>{_r(d)},webdavBusy:ae,webdavStatus:U,onClose:()=>P(!1)}),$&&s("div",{class:"lr-toast",children:$})]})]})}var or="legado-reader-root";function ar(){if(document.getElementById(or)||window.top!==window.self||!/^https?:$/.test(location.protocol))return;let t=document.createElement("div");t.id=or,t.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646;";let e=t.attachShadow({mode:"open"}),r=document.createElement("style");r.textContent=kt,e.appendChild(r);let n=document.createElement("div");n.className="lr-root",e.appendChild(n),document.documentElement.appendChild(t),Tt(s(nr,{}),n)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ar,{once:!0}):ar();R?.runtime?.onMessage?.addListener((t,e,r)=>{if(t?.type==="LEGADO_TOGGLE_READER"){window.dispatchEvent(new CustomEvent("legado-reader-toggle"));try{r?.({ok:!0})}catch{}return!1}return!1});})();
