"use strict";(()=>{var Be,y,Lt,jr,Z,Ct,Dt,At,Ze,He,Se,Mt,tt,Qe,et,qr,We={},ze=[],Jr=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Ve=Array.isArray;function B(t,e){for(var r in e)t[r]=e[r];return t}function rt(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function Kr(t,e,r){var n,a,o,u={};for(o in e)o=="key"?n=e[o]:o=="ref"?a=e[o]:u[o]=e[o];if(arguments.length>2&&(u.children=arguments.length>3?Be.call(arguments,2):r),typeof t=="function"&&t.defaultProps!=null)for(o in t.defaultProps)u[o]===void 0&&(u[o]=t.defaultProps[o]);return Ue(t,u,n,a,null)}function Ue(t,e,r,n,a){var o={type:t,props:e,key:r,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Lt,__i:-1,__u:0};return a==null&&y.vnode!=null&&y.vnode(o),o}function Q(t){return t.children}function Oe(t,e){this.props=t,this.context=e}function se(t,e){if(e==null)return t.__?se(t.__,t.__i+1):null;for(var r;e<t.__k.length;e++)if((r=t.__k[e])!=null&&r.__e!=null)return r.__e;return typeof t.type=="function"?se(t):null}function Gr(t){if(t.__P&&t.__d){var e=t.__v,r=e.__e,n=[],a=[],o=B({},e);o.__v=e.__v+1,y.vnode&&y.vnode(o),nt(t.__P,o,e,t.__n,t.__P.namespaceURI,32&e.__u?[r]:null,n,r??se(e),!!(32&e.__u),a),o.__v=e.__v,o.__.__k[o.__i]=o,Ut(n,o,a),e.__e=e.__=null,o.__e!=r&&Ft(o)}}function Ft(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(e){if(e!=null&&e.__e!=null)return t.__e=t.__c.base=e.__e}),Ft(t)}function Et(t){(!t.__d&&(t.__d=!0)&&Z.push(t)&&!$e.__r++||Ct!=y.debounceRendering)&&((Ct=y.debounceRendering)||Dt)($e)}function $e(){try{for(var t,e=1;Z.length;)Z.length>e&&Z.sort(At),t=Z.shift(),e=Z.length,Gr(t)}finally{Z.length=$e.__r=0}}function Nt(t,e,r,n,a,o,u,p,f,s,d){var b,i,h,x,E,S,_=n&&n.__k||ze,v=e.length;for(f=Zr(r,e,_,f,v),b=0;b<v;b++)(h=r.__k[b])!=null&&(i=h.__i!=-1&&_[h.__i]||We,h.__i=b,S=nt(t,h,i,a,o,u,p,f,s,d),x=h.__e,h.ref&&i.ref!=h.ref&&(i.ref&&ot(i.ref,null,h),d.push(h.ref,h.__c||x,h)),E==null&&x!=null&&(E=x),4&h.__u?(f=It(h,f,t),i.__e&&(i.__e=null)):typeof h.type=="function"&&S!==void 0?f=S:x&&(f=x.nextSibling),h.__u&=-7);return r.__e=E,f}function Zr(t,e,r,n,a){var o,u,p,f,s,d=r.length,b=d,i=0;for(t.__k=new Array(a),o=0;o<a;o++)(u=e[o])!=null&&typeof u!="boolean"&&typeof u!="function"?(typeof u=="string"||typeof u=="number"||typeof u=="bigint"||u.constructor==String?u=t.__k[o]=Ue(null,u,null,null,null):Ve(u)?u=t.__k[o]=Ue(Q,{children:u},null,null,null):u.constructor===void 0&&u.__b>0?u=t.__k[o]=Ue(u.type,u.props,u.key,u.ref?u.ref:null,u.__v):t.__k[o]=u,f=o+i,u.__=t,u.__b=t.__b+1,p=null,(s=u.__i=Qr(u,r,f,b))!=-1&&(b--,(p=r[s])&&(p.__u|=2)),p==null||p.__v==null?(s==-1&&(a>d?i--:a<d&&i++),typeof u.type!="function"&&(u.__u|=4)):s!=f&&(s==f-1?i--:s==f+1?i++:(s>f?i--:i++,u.__u|=4))):t.__k[o]=null;if(b)for(o=0;o<d;o++)(p=r[o])!=null&&(2&p.__u)==0&&(p.__e==n&&(n=se(p)),Wt(p,p));return n}function It(t,e,r){var n,a;if(typeof t.type=="function"){for(n=t.__k,a=0;n&&a<n.length;a++)n[a]&&(n[a].__=t,e=It(n[a],e,r));return e}t.__e!=e&&(e&&t.type&&!e.parentNode&&(e=se(t)),e=r.insertBefore(t.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function Qr(t,e,r,n){var a,o,u,p=t.key,f=t.type,s=e[r],d=s!=null&&(2&s.__u)==0;if(s===null&&p==null||d&&p==s.key&&f==s.type)return r;if(n>(d?1:0)){for(a=r-1,o=r+1;a>=0||o<e.length;)if((s=e[u=a>=0?a--:o++])!=null&&(2&s.__u)==0&&p==s.key&&f==s.type)return u}return-1}function Pt(t,e,r){e[0]=="-"?t.setProperty(e,r??""):t[e]=r==null?"":typeof r!="number"||Jr.test(e)?r:r+"px"}function Ie(t,e,r,n,a){var o,u;e:if(e=="style")if(typeof r=="string")t.style.cssText=r;else{if(typeof n=="string"&&(t.style.cssText=n=""),n)for(e in n)r&&e in r||Pt(t.style,e,"");if(r)for(e in r)n&&r[e]==n[e]||Pt(t.style,e,r[e])}else if(e[0]=="o"&&e[1]=="n")o=e!=(e=e.replace(Mt,"$1")),u=e.toLowerCase(),e=u in t||e=="onFocusOut"||e=="onFocusIn"?u.slice(2):e.slice(2),t.l||(t.l={}),t.l[e+o]=r,r?n?r[Se]=n[Se]:(r[Se]=tt,t.addEventListener(e,o?et:Qe,o)):t.removeEventListener(e,o?et:Qe,o);else{if(a=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{t[e]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&r==1?"":r))}}function Rt(t){return function(e){if(this.l){var r=this.l[e.type+t];if(e[He]==null)e[He]=tt++;else if(e[He]<r[Se])return;return r(y.event?y.event(e):e)}}}function nt(t,e,r,n,a,o,u,p,f,s){var d,b,i,h,x,E,S,_,v,P,Y,W,re,Ae,j,z,I=e.type;if(e.constructor!==void 0)return null;128&r.__u&&(f=!!(32&r.__u),o=[p=e.__e=r.__e]),(d=y.__b)&&d(e);e:if(typeof I=="function"){b=u.length;try{if(v=e.props,P=I.prototype&&I.prototype.render,Y=(d=I.contextType)&&n[d.__c],W=d?Y?Y.props.value:d.__:n,r.__c?_=(i=e.__c=r.__c).__=i.__E:(P?e.__c=i=new I(v,W):(e.__c=i=new Oe(v,W),i.constructor=I,i.render=tn),Y&&Y.sub(i),i.state||(i.state={}),i.__n=n,h=i.__d=!0,i.__h=[],i._sb=[]),P&&i.__s==null&&(i.__s=i.state),P&&I.getDerivedStateFromProps!=null&&(i.__s==i.state&&(i.__s=B({},i.__s)),B(i.__s,I.getDerivedStateFromProps(v,i.__s))),x=i.props,E=i.state,i.__v=e,h)P&&I.getDerivedStateFromProps==null&&i.componentWillMount!=null&&i.componentWillMount(),P&&i.componentDidMount!=null&&i.__h.push(i.componentDidMount);else{if(P&&I.getDerivedStateFromProps==null&&v!==x&&i.componentWillReceiveProps!=null&&i.componentWillReceiveProps(v,W),e.__v==r.__v||!i.__e&&i.shouldComponentUpdate!=null&&i.shouldComponentUpdate(v,i.__s,W)===!1){e.__v!=r.__v&&(i.props=v,i.state=i.__s,i.__d=!1),e.__e=r.__e,e.__k=r.__k,e.__k.some(function($){$&&($.__=e)}),ze.push.apply(i.__h,i._sb),i._sb=[],i.__h.length&&u.push(i),p=se(r);break e}i.componentWillUpdate!=null&&i.componentWillUpdate(v,i.__s,W),P&&i.componentDidUpdate!=null&&i.__h.push(function(){i.componentDidUpdate(x,E,S)})}if(i.context=W,i.props=v,i.__P=t,i.__e=!1,re=y.__r,Ae=0,P)i.state=i.__s,i.__d=!1,re&&re(e),d=i.render(i.props,i.state,i.context),ze.push.apply(i.__h,i._sb),i._sb=[];else do i.__d=!1,re&&re(e),d=i.render(i.props,i.state,i.context),i.state=i.__s;while(i.__d&&++Ae<25);i.state=i.__s,i.getChildContext!=null&&(n=B(B({},n),i.getChildContext())),P&&!h&&i.getSnapshotBeforeUpdate!=null&&(S=i.getSnapshotBeforeUpdate(x,E)),j=d!=null&&d.type===Q&&d.key==null?Ot(d.props.children):d,p=Nt(t,Ve(j)?j:[j],e,r,n,a,o,u,p,f,s),i.base=e.__e,e.__u&=-161,i.__h.length&&u.push(i),_&&(i.__E=i.__=null)}catch($){if(u.length=b,e.__v=null,f||o!=null){if($.then){for(e.__u|=f?160:128;p&&p.nodeType==8&&p.nextSibling;)p=p.nextSibling;o!=null&&(o[o.indexOf(p)]=null),e.__e=p}else if(o!=null)for(z=o.length;z--;)rt(o[z])}else e.__e=r.__e;e.__k==null&&(e.__k=r.__k||[]),$.then||Ht(e),y.__e($,e,r)}}else o==null&&e.__v==r.__v?(e.__k=r.__k,e.__e=r.__e):p=e.__e=en(r.__e,e,r,n,a,o,u,f,s);return(d=y.diffed)&&d(e),128&e.__u?void 0:p}function Ht(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(Ht))}function Ut(t,e,r){for(var n=0;n<r.length;n++)ot(r[n],r[++n],r[++n]);y.__c&&y.__c(e,t),t.some(function(a){try{t=a.__h,a.__h=[],t.some(function(o){o.call(a)})}catch(o){y.__e(o,a.__v)}})}function Ot(t){return typeof t!="object"||t==null||t.__b>0?t:Ve(t)?t.map(Ot):t.constructor!==void 0?null:B({},t)}function en(t,e,r,n,a,o,u,p,f){var s,d,b,i,h,x,E,S=r.props||We,_=e.props,v=e.type;if(v=="svg"?a="http://www.w3.org/2000/svg":v=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o!=null){for(s=0;s<o.length;s++)if((h=o[s])&&"setAttribute"in h==!!v&&(v?h.localName==v:h.nodeType==3)){t=h,o[s]=null;break}}if(t==null){if(v==null)return document.createTextNode(_);t=document.createElementNS(a,v,_.is&&_),p&&(y.__m&&y.__m(e,o),p=!1),o=null}if(v==null)S===_||p&&t.data==_||(t.data=_);else{if(o=v=="textarea"&&_.defaultValue!=null?null:o&&Be.call(t.childNodes),!p&&o!=null)for(S={},s=0;s<t.attributes.length;s++)S[(h=t.attributes[s]).name]=h.value;for(s in S)h=S[s],s=="dangerouslySetInnerHTML"?b=h:s=="children"||s in _||s=="value"&&"defaultValue"in _||s=="checked"&&"defaultChecked"in _||Ie(t,s,null,h,a);for(s in _)h=_[s],s=="children"?i=h:s=="dangerouslySetInnerHTML"?d=h:s=="value"?x=h:s=="checked"?E=h:p&&typeof h!="function"||S[s]===h||Ie(t,s,h,S[s],a);if(d)p||b&&(d.__html==b.__html||d.__html==t.innerHTML)||(t.innerHTML=d.__html),e.__k=[];else if(b&&(t.innerHTML=""),Nt(e.type=="template"?t.content:t,Ve(i)?i:[i],e,r,n,v=="foreignObject"?"http://www.w3.org/1999/xhtml":a,o,u,o?o[0]:r.__k&&se(r,0),p,f),o!=null)for(s=o.length;s--;)rt(o[s]);p&&v!="textarea"||(s="value",v=="progress"&&x==null?t.removeAttribute("value"):x!=null&&(x!==t[s]||v=="progress"&&!x||v=="option"&&x!=S[s])&&Ie(t,s,x,S[s],a),s="checked",E!=null&&E!=t[s]&&Ie(t,s,E,S[s],a))}return t}function ot(t,e,r){try{if(typeof t=="function"){var n=typeof t.__u=="function";n&&t.__u(),n&&e==null||(t.__u=t(e))}else t.current=e}catch(a){y.__e(a,r)}}function Wt(t,e,r){var n,a;if(y.unmount&&y.unmount(t),(n=t.ref)&&(n.current&&n.current!=t.__e||ot(n,null,e)),(n=t.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(o){y.__e(o,e)}n.base=n.__P=n.__n=null}if(n=t.__k)for(a=0;a<n.length;a++)n[a]&&Wt(n[a],e,r||typeof t.type!="function");r||rt(t.__e),t.__c=t.__=t.__e=void 0}function tn(t,e,r){return this.constructor(t,r)}function zt(t,e,r){var n,a,o,u;e==document&&(e=document.documentElement),y.__&&y.__(t,e),a=(n=typeof r=="function")?null:r&&r.__k||e.__k,o=[],u=[],nt(e,t=(!n&&r||e).__k=Kr(Q,null,[t]),a||We,We,e.namespaceURI,!n&&r?[r]:a?null:e.firstChild?Be.call(e.childNodes):null,o,!n&&r?r:a?a.__e:e.firstChild,n,u),Ut(o,t,u),t.props.children=null}Be=ze.slice,y={__e:function(t,e,r,n){for(var a,o,u;e=e.__;)if((a=e.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(t)),u=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(t,n||{}),u=a.__d),u)return a.__E=a}catch(p){t=p}throw t}},Lt=0,jr=function(t){return t!=null&&t.constructor===void 0},Oe.prototype.setState=function(t,e){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=B({},this.state),typeof t=="function"&&(t=t(B({},r),this.props)),t&&B(r,t),t!=null&&this.__v&&(e&&this._sb.push(e),Et(this))},Oe.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),Et(this))},Oe.prototype.render=Q,Z=[],Dt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,At=function(t,e){return t.__v.__b-e.__v.__b},$e.__r=0,Ze=Math.random().toString(8),He="__d"+Ze,Se="__a"+Ze,Mt=/(PointerCapture)$|Capture$/i,tt=0,Qe=Rt(!1),et=Rt(!0),qr=0;var $t=`.lr-root,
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
`;var ke,k,at,Bt,Te=0,Gt=[],C=y,Vt=C.__b,Xt=C.__r,Yt=C.diffed,jt=C.__c,qt=C.unmount,Jt=C.__;function it(t,e){C.__h&&C.__h(k,t,Te||e),Te=0;var r=k.__H||(k.__H={__:[],__h:[]});return t>=r.__.length&&r.__.push({}),r.__[t]}function D(t){return Te=1,nn(er,t)}function nn(t,e,r){var n=it(ke++,2);if(n.t=t,!n.__c&&(n.__=[r?r(e):er(void 0,e),function(p){var f=n.__N?n.__N[0]:n.__[0],s=n.t(f,p);f!==s&&(n.__N=[s,n.__[1]],n.__c.setState({}))}],n.__c=k,!k.__f)){var a=function(p,f,s){if(!n.__c.__H)return!0;var d=!1,b=n.__c.props!==p;if(n.__c.__H.__.some(function(h){if(h.__N){d=!0;var x=h.__[0];h.__=h.__N,h.__N=void 0,x!==h.__[0]&&(b=!0)}}),o){var i=o.call(this,p,f,s);return d?i||b:i}return!d||b};k.__f=!0;var o=k.shouldComponentUpdate,u=k.componentWillUpdate;k.componentWillUpdate=function(p,f,s){if(this.__e){var d=o;o=void 0,a(p,f,s),o=d}u&&u.call(this,p,f,s)},k.shouldComponentUpdate=a}return n.__N||n.__}function O(t,e){var r=it(ke++,3);!C.__s&&Qt(r.__H,e)&&(r.__=t,r.u=e,k.__H.__h.push(r))}function A(t){return Te=5,Zt(function(){return{current:t}},[])}function Zt(t,e){var r=it(ke++,7);return Qt(r.__H,e)&&(r.__=t(),r.__H=e,r.__h=t),r.__}function N(t,e){return Te=8,Zt(function(){return t},e)}function on(){for(var t;t=Gt.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(Xe),e.__h.some(st),e.__h=[]}catch(r){e.__h=[],C.__e(r,t.__v)}}}C.__b=function(t){k=null,Vt&&Vt(t)},C.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),Jt&&Jt(t,e)},C.__r=function(t){Xt&&Xt(t),ke=0;var e=(k=t.__c).__H;e&&(at===k?(e.__h=[],k.__h=[],e.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})):(e.__h.some(Xe),e.__h.some(st),e.__h=[],ke=0)),at=k},C.diffed=function(t){Yt&&Yt(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&(Gt.push(e)!==1&&Bt===C.requestAnimationFrame||((Bt=C.requestAnimationFrame)||an)(on)),e.__H.__.some(function(r){r.u&&(r.__H=r.u,r.u=void 0)})),at=k=null},C.__c=function(t,e){e.some(function(r){try{r.__h.some(Xe),r.__h=r.__h.filter(function(n){return!n.__||st(n)})}catch(n){e.some(function(a){a.__h&&(a.__h=[])}),e=[],C.__e(n,r.__v)}}),jt&&jt(t,e)},C.unmount=function(t){qt&&qt(t);var e,r=t.__c;r&&r.__H&&(r.__H.__.some(function(n){try{Xe(n)}catch(a){e=a}}),r.__H=void 0,e&&C.__e(e,r.__v))};var Kt=typeof requestAnimationFrame=="function";function an(t){var e,r=function(){clearTimeout(n),Kt&&cancelAnimationFrame(e),setTimeout(t)},n=setTimeout(r,35);Kt&&(e=requestAnimationFrame(r))}function Xe(t){var e=k,r=t.__c;typeof r=="function"&&(t.__c=void 0,r()),k=e}function st(t){var e=k;t.__c=t.__(),k=e}function Qt(t,e){return!t||t.length!==e.length||e.some(function(r,n){return r!==t[n]})}function er(t,e){return typeof e=="function"?e(t):e}var tr=[{name:"\u9ED8\u8BA4\u7EB8\u5F20",bg:"#ede7da",text:"#3e3d3b",accent:"#e53935",barBg:"#fffaf0",barText:"#3a3835",border:"#d8d8d8",night:!1,dot:"rgba(250,245,235,0.9)"},{name:"\u6696\u9EC4",bg:"#f5eacc",text:"#3e3d3b",accent:"#e53935",barBg:"#fbf3dd",barText:"#3a3835",border:"#ded0aa",night:!1,dot:"rgba(245,234,204,0.9)"},{name:"\u62A4\u773C\u7EFF",bg:"#e6f2e6",text:"#2f3d2f",accent:"#d94a43",barBg:"#f1f9f1",barText:"#2f3d2f",border:"#c9dfc9",night:!1,dot:"rgba(230,242,230,0.9)"},{name:"\u6E05\u65B0\u84DD",bg:"#e4f1f5",text:"#2f3a3d",accent:"#d94a43",barBg:"#f1f9fb",barText:"#2f3a3d",border:"#c7dfe6",night:!1,dot:"rgba(228,241,245,0.9)"},{name:"\u6A31\u7C89",bg:"#f5e4e4",text:"#3e3d3b",accent:"#e53935",barBg:"#fbf0ef",barText:"#3a3835",border:"#e4caca",night:!1,dot:"rgba(245,228,228,0.9)"},{name:"\u7D20\u7070",bg:"#e0e0e0",text:"#333333",accent:"#e53935",barBg:"#eeeeee",barText:"#333333",border:"#cccccc",night:!1,dot:"rgba(224,224,224,0.9)"},{name:"\u591C\u95F4",bg:"#000000",text:"#adadad",accent:"#fe4d55",barBg:"#1b1b1b",barText:"#adadad",border:"#3a3a3a",night:!0,dot:"rgba(0,0,0,0.85)"}],lt=['"Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", sans-serif','"PingFang SC", "SimSun", "Songti SC", "Noto Serif CJK SC", serif','"KaiTi", "Kaiti SC", "STKaiti", "KaiTi_GB2312", serif'],sn=["script","style","noscript","iframe","ins","nav","header","footer","aside","form","button","select",'[class*="ad-"]','[class*="advert"]','[class*="recommend"]','[class*="related"]','[class*="comment"]','[class*="pagination"]','[class*="breadcrumb"]',".seriesbox",".seriesmeta",".serieslist-ul","fieldset.series-container",".series-nav-left",".series-nav-right",".bb-likes",".bb-fav",".clear-me",'[class*="entity-placement"]','[class*="before-end-of-content"]','[id^="stage-"]','[id^="zhaoz-"]',".author-words",".check-my-bookmark",".pay-me-yeah",".related-post",".author-info",".entry-footer",".post-navigation"].join(`
`);function Ye(){return{name:"\u9ED8\u8BA4",theme:0,font:0,customFontName:"",customFontUrl:"",fontSize:18,readWidth:800,spacing:{letter:0,line:.8,paragraph:1},paragraphIndent:"\u3000\u3000",textFullJustify:!0,textBottomJustify:!0,hangingPunctuation:!1,bgAlpha:100,padding:{top:24,bottom:24,left:20,right:20,topBottomLinked:!1},customTheme:ge()}}function ge(){return{bg:"#ede7da",text:"#3e3d3b",accent:"#e53935",barBg:"#fffaf0",barText:"#3a3835",border:"#d8d8d8",night:!1}}function rr(t){if(t.theme===7){let e={...ge(),...t.customTheme||{}};return{name:"\u81EA\u5B9A\u4E49",bg:e.bg,text:e.text,accent:e.accent,barBg:e.barBg,barText:e.barText,border:e.border,night:e.night,dot:e.bg}}return tr[t.theme]??tr[0]}function ln(){return{enabled:!0,removeSelectors:sn,replaceRules:""}}function cn(){return{url:"",username:"",password:"",remotePath:"legado-reader/settings.json",autoSync:!0}}function un(){return{styleIndex:0,readStyleIndex:0,shareLayout:!1,brightnessDay:100,brightnessNight:100,showFloatingButton:!0,floatPos:null,purify:ln(),autoReadSpeed:10,chineseConverter:0}}function ie(){return{readConfigs:[Ye()],prefs:un(),webdav:cn()}}function nr(t){let e=t.prefs.styleIndex;return t.readConfigs[e]??t.readConfigs[0]??Ye()}function V(t){return JSON.parse(JSON.stringify(t))}var L=globalThis.browser??globalThis.chrome??void 0;function je(){return!!L?.runtime?.id}function le(t){return new Promise((e,r)=>{if(!L?.runtime?.sendMessage){r(new Error("extension runtime unavailable"));return}if(typeof globalThis.browser<"u"){try{let n=L.runtime.sendMessage(t);n&&typeof n.then=="function"?n.then(e).catch(r):e(n)}catch(n){r(n)}return}try{L.runtime.sendMessage(t,n=>{let a=L.runtime.lastError;a?r(new Error(a.message||String(a))):e(n)})}catch(n){r(n)}})}function X(t,e,r){return Math.min(Math.max(t,e),r)}function M(t){return(t||"").replace(/\s+/g," ").trim()}function _e(t,e,r,n,a=46,o=4){let u=Math.max(o,r-a-o),p=Math.max(o,n-a-o);return{x:X(t,o,u),y:X(e,o,p)}}var pn=["script","style","noscript","iframe","ins","svg","canvas","template","form","input","textarea","button","select","[hidden]",'[aria-hidden="true"]'],dn=[".seriesbox",".seriesmeta","#series-part-data",".serieslist-ul","fieldset.series-container",".series-container",".series-nav-left",".series-nav-right",".bb-likes",".bb-fav",".clear-me",'[class*="entity-placement"]','[class*="before-end-of-content"]','[id^="stage-"]','[id^="zhaoz-"]',".author-words",".check-my-bookmark",".pay-me-yeah",".related-post",".author-info",".entry-footer",".entry-header",".post-navigation",".yarpp-related",".advads",'[class*="advads"]','[id*="advads"]','[class*="advanced-ads"]','[id*="advanced-ads"]','[class*="advanced_ads"]','[id*="advanced_ads"]'],fn=["#content","#chaptercontent","#chapter-content","#chapterContent","#htmlContent","#BookText","#nr1","#txtContent","#read-content",".content",".chapter-content",".chapter_content",".read-content",".article-content",".entry-content",".showtxt",".booktext",".novel-content",".txtnav","article","main",'[id*="content"]','[id*="chapter"]','[id*="read"]','[id*="txt"]','[class*="content"]','[class*="chapter"]','[class*="article"]','[class*="read"]','[class*="txt"]'],gn=new Set(["P","DIV","SECTION","ARTICLE","LI","UL","OL","DL","DD","DT","H1","H2","H3","H4","H5","H6","BLOCKQUOTE","PRE","TR","TABLE","FIGURE","FIGCAPTION"]),_n=/(上一章|上一页|前一章|前页|上页|prev(ious)?)/i,mn=/(下一章|下一页|后一章|下页|next)/i,or=/(目录|章节目录|章节列表|返回目录|全部章节|目录列表)/i,hn=/(第\s*[0-9零一二三四五六七八九十百千万两]+\s*[章节回卷]|chapter\s*\d+|^\d{1,5}\s*[.、])/i,bn=/请收藏本站|请记住本书|最新网址|首发域名|手机用户请浏览|本章未完.{0,12}下一页|点击下一页继续阅读|加入书签|投推荐票|推荐票|月票|天才一秒记住|笔趣阁|全文字更新|无弹窗|免费阅读|最新章节.{0,8}(?:请|更新|地址)/,vn=/^(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错)([\s·|｜/]+(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错))*$/;function F(t,e){try{return Array.from(t.querySelectorAll(e))}catch{return[]}}function ee(t,e){try{let r=new URL(t,e);return r.protocol!=="http:"&&r.protocol!=="https:"?"":(r.hash="",r.href)}catch{return""}}function xn(t){return(t.removeSelectors||"").split(/\r?\n/).map(e=>e.trim()).filter(e=>e&&!e.startsWith("#"))}function yn(t){let e=[];for(let r of(t||"").split(/\r?\n/)){let n=r.trim();if(!n||n.startsWith("#"))continue;let a=n.indexOf("=>");if(a<0)continue;let o=n.slice(0,a).trim(),u=n.slice(a+2).trim();if(o)try{e.push({pattern:new RegExp(o,"g"),replacement:u})}catch{}}return e}function wn(t,e){let r=t;for(let n of e)n.pattern.lastIndex=0,r=r.replace(n.pattern,n.replacement);return M(r)}var Sn=[/\b(?:window|document|globalThis)\.[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*\s*=/,/\b(?:window|document|globalThis)\.(?:readyState|addEventListener|removeEventListener|write|writeln|getElementById|querySelector|querySelectorAll|createElement|createTextNode|currentScript|body|head|location|cookie|domain)\b/,/\baddEventListener\s*\(/,/[A-Za-z_$][\w$]*\s*=\s*function\s*\(/,/^\s*=\s*function\s*\(/,/^\(?\s*function\s*\(/,/\bfunction\s*\([^)]*\)\s*\{/,/\b(?:var|const)\s+[A-Za-z_$][\w$]*\s*=/,/\breadyState\b/,/\b(?:adsbygoogle|googletag|atOptions|advanced_ads_ready|ads_ready|googletagmanager|dataLayer|pbjs)\b/i,/\bnew\s+(?:Date|Image|XMLHttpRequest|MutationObserver|IntersectionObserver|Function)\s*\(/,/=>\s*(?:\{|\(|[A-Za-z_$])/,/&lt;\/?script\b|<\/?script\b/i];function ut(t){let e=M(t);if(!e)return!1;if(Sn.some(u=>u.test(e)))return!0;let r=e.replace(/\s+/g,"");if(r.length>=2&&/^[{}()[\];,.]+$/.test(r)||/^(?:return|throw|break|continue)\b/.test(e)&&e.length<160)return!0;let n=(e.match(/[{}()[\]=<>!&|;]/g)||[]).length,a=e.match(/\b(?:var|const|function|return|typeof|instanceof|undefined|async|await|try|catch|throw|new)\b/g)||[],o=e.match(/(["'])(?:\\.|(?!\1).){0,200}\1/g)||[];return!!(n>=3&&(a.length>=1||o.length>=1)||n>=6&&/[=;{}]/.test(e)||a.length>=3&&n>=2||o.length>=2&&n>=2)}function kn(t,e){for(let n of dn)F(t,n).forEach(a=>a.remove());for(let n of pn)F(t,n).forEach(a=>a.remove());if(e.enabled)for(let n of xn(e))F(t,n).forEach(a=>a.remove());F(t,"*").forEach(n=>{let a=(n.getAttribute("style")||"").toLowerCase();/display\s*:\s*none|visibility\s*:\s*hidden/.test(a)&&n.remove()});let r=F(t,"p, div, pre, code, span, section, article, blockquote, li, td, h1, h2, h3, h4, h5, h6");for(let n of r)n.children.length>0||ut(n.textContent||"")&&n.remove()}function ar(t,e){let r=t.cloneNode(!0);return kn(r,e),r}function sr(t){let e=M(t.textContent||"");if(!e)return 0;let r=0,n=F(t,"a");return n.forEach(a=>{r+=M(a.textContent||"").length}),e.length-r*2-n.length*12}function Tn(t,e){let r=t.body||t.documentElement;if(!r)return null;let n=new Set,a=[];for(let f of fn)for(let s of F(t,f))s===r||s===t.documentElement||n.has(s)||(n.add(s),a.push(s));let o=ar(r,e),u=sr(o),p=null;for(let f of a){let s=ar(f,e),d=sr(s);d>80&&(!p||d>p.score)&&(p={cleaned:s,score:d})}return p&&p.score>=u*.55?p.cleaned:o}function Cn(t){let e=t.ownerDocument,r=t.cloneNode(!0);F(r,"br").forEach(p=>{let f=p.ownerDocument||e;f&&p.replaceWith(f.createTextNode(`
`))});let n=[],a="",o=()=>{let p=a.replace(/[ \t\u00a0]+/g," ").trim();p&&n.push(p),a=""},u=p=>{if(p.nodeType===3){(p.textContent||"").split(/\r?\n/).forEach((i,h)=>{h>0&&o(),a+=i});return}if(p.nodeType!==1)return;let f=p,s=(f.tagName||"").toUpperCase();if(s==="BR"){o();return}let d=gn.has(s);d&&o(),Array.from(f.childNodes||[]).forEach(u),d&&o()};return u(r),o(),n}function cr(t,e){let r=["h1",".chapter-title",".chapter_title",".read-title",".title h1","#chapter-title",".bookname h1",".bookname",".title"];for(let a of r)for(let o of F(t,a)){let u=M(o.textContent||"");if(u&&u.length<=80)return u}let n=e.split(/[_|｜\-—–]/)[0].trim();return n&&n.length<=60?n:e||"\u6B63\u6587"}function pt(t,e){let r=[];for(let n of F(t,"a[href]")){let a=M(n.textContent||"");if(!a)continue;let o=ee(n.getAttribute("href")||"",e);o&&r.push({text:a,url:o,rel:(n.getAttribute("rel")||"").toLowerCase(),el:n})}return r}function ir(t,e){if(t.length>24)return 0;let r=_n.test(t),n=mn.test(t);return e==="prev"&&(!r||n)||e==="next"&&(!n||r)?0:/章/.test(t)?3:/页/.test(t)?2:1}function ur(t,e){let r=t.querySelector("fieldset.series-container")||t.querySelector(".series-container")||t.querySelector(".series-nav-left, .series-nav-right")?.parentElement;if(!r)return null;let n=r.querySelector(".series-nav-left a[href]"),a=r.querySelector(".series-nav-right a[href]"),o=n?ee(n.getAttribute("href")||"",e):"",u=a?ee(a.getAttribute("href")||"",e):"";return{prevUrl:o,nextUrl:u}}function ct(t){try{if(typeof t.closest=="function")return!!t.closest(".post-navigation, nav.navigation, .nav-links")}catch{}return!1}function En(t,e){let r=ur(t,e);if(r){let s="";for(let d of pt(t,e))if(d.text.length<=16&&or.test(d.text)){s=d.url;break}return{...r,catalogUrl:s}}let n=pt(t,e),a="",o=0,u="",p=0,f="";for(let s of n){if(ct(s.el))continue;let d=ir(s.text,"prev");d>o&&(o=d,a=s.url);let b=ir(s.text,"next");b>p&&(p=b,u=s.url),!f&&s.text.length<=16&&or.test(s.text)&&(f=s.url);let i=/上一篇|下一篇|上篇文章|下篇文章/.test(s.text);!a&&s.rel.includes("prev")&&!i&&(a=s.url),!u&&s.rel.includes("next")&&!i&&(u=s.url)}if(!a)for(let s of F(t,'a[rel="prev"]')){if(ct(s)||/上一篇|上篇文章/.test(M(s.textContent||"")))continue;let d=ee(s.getAttribute("href")||"",e);if(d){a=d;break}}if(!u)for(let s of F(t,'a[rel="next"]')){if(ct(s)||/下一篇|下篇文章/.test(M(s.textContent||"")))continue;let d=ee(s.getAttribute("href")||"",e);if(d){u=d;break}}return{prevUrl:a,nextUrl:u,catalogUrl:f}}function lr(t){return!t||t.length>80?!1:hn.test(t)}function Pn(t,e){let r=t.querySelector(".seriesbox")||t.querySelector(".serieslist-ul");if(!r)return[];let n=[],a=new Set;for(let d of F(r,"a[href]")){let b=ee(d.getAttribute("href")||"",e);if(!b)continue;let i=M(d.getAttribute("title")||d.textContent||"");!i||i.length>80||a.has(b)||(a.add(b),n.push({title:i,url:b}))}if(n.length===0)return[];let o=ur(t,e),p={title:cr(t,M(t.title||"")),url:e};if(n.some(d=>d.url===e))return n;let f=0;if(o?.prevUrl){let d=n.findIndex(b=>b.url===o.prevUrl);f=d>=0?d+1:0}else if(o?.nextUrl){let d=n.findIndex(b=>b.url===o.nextUrl);f=d>=0?d:0}else f=n.length;let s=n.slice();return s.splice(f,0,p),s}function pr(t,e){let r=Pn(t,e);if(r.length>=2)return r;let a=pt(t,e).filter(s=>s.url!==e).filter(s=>lr(s.text)),o=new Map;for(let s of a){let d=s.el.parentElement;if(!d)continue;let b=o.get(d)||[];b.push(s),o.set(d,b)}let u=[];for(let s of o.values())s.length>u.length&&(u=s);if(u.length<3&&(u=a),u.length<3){let s=["#list a",".chapter-list a",".listmain a",".catalog a",".mulu a",".volume a","dl a"],d=[];for(let b of s){for(let i of F(t,b)){let h=M(i.textContent||""),x=ee(i.getAttribute("href")||"",e);h&&x&&h.length<=80&&d.push({text:h,url:x,rel:"",el:i})}if(d.length>=3)break}d.length>=3&&(u=d)}let p=[],f=new Set;for(let s of u)f.has(s.url)||(f.add(s.url),p.push({title:s.text,url:s.url}));for(let s of F(t,"select option")){let d=M(s.textContent||""),b=s.getAttribute("value")||"",i=ee(b,e);!i||f.has(i)||!d||d.length>80||!lr(d)&&!/^\d+$/.test(b)||(f.add(i),p.push({title:d,url:i}))}return p.slice(0,1e3)}function Ce(t,e,r){let n=M(t.title||""),a=cr(t,n),o=Tn(t,r),u=o?Cn(o):[],p=r.enabled?yn(r.replaceRules):[],f=[],s="";for(let h of u){let x=M(h);x&&(ut(x)||r.enabled&&(x=wn(x,p),!x||ut(x)||x.length<120&&bn.test(x)||vn.test(x))||(x===a||x===n)&&f.length<2||x!==s&&(s=x,f.push(x)))}let d=En(t,e),b=pr(t,e),i="";try{i=new URL(e).host}catch{}return{url:e,host:i,pageTitle:n,chapterTitle:a,paragraphs:f,prevUrl:d.prevUrl,nextUrl:d.nextUrl,catalogUrl:d.catalogUrl,catalogLinks:b}}function dr(t,e){return pr(t,e)}var Ee="legado.progress.v1";async function gr(){try{if(L?.storage?.local)return(await L.storage.local.get(Ee))?.[Ee]||{};if(typeof localStorage<"u"){let t=localStorage.getItem(Ee);if(t)return JSON.parse(t)}}catch(t){console.warn("[progress] load failed",t)}return{}}async function _r(t){return(await gr())[t]}async function mr(t,e){try{let r=await gr();r[t]=e;let n=Object.entries(r);n.length>300?(n.sort((a,o)=>(o[1].updatedAt||0)-(a[1].updatedAt||0)),await fr(Object.fromEntries(n.slice(0,300)))):await fr(r)}catch(r){console.warn("[progress] save failed",r)}}async function fr(t){L?.storage?.local?await L.storage.local.set({[Ee]:t}):typeof localStorage<"u"&&localStorage.setItem(Ee,JSON.stringify(t))}var te="legado.settings.v2",Rn=700,gt=()=>!!L?.storage?.local;function ue(t,e){if(Array.isArray(t))return Array.isArray(e)?t.length>0&&t[0]&&typeof t[0]=="object"&&!Array.isArray(t[0])?e.map(r=>ue(t[0],r)):e:t;if(t&&typeof t=="object"){if(!e||typeof e!="object")return t;let r={...t};for(let[n,a]of Object.entries(e)){let o=t[n];r[n]=o&&typeof o=="object"&&!Array.isArray(o)?ue(o,a):a}return r}return e===void 0?t:e}async function br(){let t=ie();try{if(gt()){let r=(await L.storage.local.get(te))?.[te];if(r)return ue(t,r)}else if(typeof localStorage<"u"){let e=localStorage.getItem(te);if(e)return ue(t,JSON.parse(e))}}catch(e){console.warn("[settings] load failed, fallback to defaults",e)}return t}var Re=new Set;function vr(t){return Re.add(t),()=>Re.delete(t)}function Ln(t){Re.forEach(e=>e(t))}var ft=new Set,hr={status:"idle",message:"",at:0};function xr(t){return ft.add(t),()=>ft.delete(t)}function qe(t,e){hr={status:t,message:e,at:Date.now()},ft.forEach(r=>r(hr))}var ce=null,Pe=null,dt=!1,me=0;function _t(){ce&&(clearTimeout(ce),ce=null)}function mt(){me+=1,_t(),Pe=null}async function yr(t){if(t!==me||dt)return;let e=Pe;if(Pe=null,!e)return;let r=e.webdav;if(!(!r?.url?.trim()||!r.autoSync)){dt=!0,qe("syncing","\u6B63\u5728\u81EA\u52A8\u540C\u6B65\u8BBE\u7F6E\u5230\u4E91\u7AEF\u2026");try{let n=await le({type:"WEBDAV_UPLOAD",config:r,settings:e});if(t!==me)return;n?.ok?qe("ok",`\u4E91\u7AEF\u5DF2\u540C\u6B65\uFF08HTTP ${n.status??200}\uFF09`):qe("error",`\u81EA\u52A8\u540C\u6B65\u5931\u8D25\uFF1A${n?.error||"\u672A\u77E5\u9519\u8BEF"}`)}catch(n){t===me&&qe("error",`\u81EA\u52A8\u540C\u6B65\u5931\u8D25\uFF1A${n instanceof Error?n.message:String(n)}`)}finally{dt=!1,t===me&&Pe&&(_t(),ce=setTimeout(()=>{ce=null,yr(t)},150))}}}function Dn(t){let e=t.webdav;if(!e?.autoSync||!e.url?.trim()||!je())return;Pe=V(t),_t();let r=me;ce=setTimeout(()=>{ce=null,yr(r)},Rn)}async function wr(t){let e=V(t);try{gt()?await L.storage.local.set({[te]:e}):typeof localStorage<"u"&&localStorage.setItem(te,JSON.stringify(e))}catch(r){console.error("[settings] save failed",r)}Ln(e)}async function he(t){await wr(t),Dn(t)}async function Sr(t){let e=ue(ie(),t);return mt(),await wr(e),e}gt()?L.storage.onChanged.addListener((t,e)=>{if(e!=="local"||!t[te])return;let r=ue(ie(),t[te].newValue);Re.forEach(n=>n(r))}):typeof window<"u"&&window.addEventListener("storage",t=>{if(!(t.key!==te||!t.newValue))try{let e=ue(ie(),JSON.parse(t.newValue));Re.forEach(r=>r(e))}catch{}});var An=0;function l(t,e,r,n,a,o){e||(e={});var u,p,f=e;if("ref"in f)for(p in f={},e)p=="ref"?u=e[p]:f[p]=e[p];var s={type:t,props:f,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--An,__i:-1,__u:0,__source:a,__self:o};if(typeof t=="function"&&(u=t.defaultProps))for(p in u)f[p]===void 0&&(f[p]=u[p]);return y.vnode&&y.vnode(s),s}function kr({links:t,currentUrl:e,loading:r,onSelect:n,onClose:a}){let o=A(null);return O(()=>{o.current?.querySelector(".lr-catalog-current")?.scrollIntoView({block:"center"})},[t]),l("div",{class:"lr-mask",onClick:a,children:l("aside",{class:"lr-drawer lr-catalog-drawer",onClick:u=>u.stopPropagation(),children:[l("div",{class:"lr-drawer-head",children:[l("h3",{children:"\u76EE\u5F55"}),l("span",{class:"lr-drawer-count",children:t.length?`${t.length} \u7AE0`:""}),l("button",{class:"lr-icon-btn",onClick:a,"aria-label":"\u5173\u95ED\u76EE\u5F55",children:"\xD7"})]}),l("div",{class:"lr-catalog-list",ref:o,children:[r&&l("div",{class:"lr-drawer-empty",children:"\u6B63\u5728\u83B7\u53D6\u76EE\u5F55\u2026"}),!r&&t.length===0&&l("div",{class:"lr-drawer-empty",children:"\u672A\u8BC6\u522B\u5230\u76EE\u5F55\u94FE\u63A5\u3002\u53EF\u5148\u6253\u5F00\u7F51\u7AD9\u81EA\u5E26\u7684\u300C\u76EE\u5F55\u300D\u9875\uFF0C\u518D\u70B9\u51FB\u60AC\u6D6E\u6309\u94AE\u8FDB\u5165\u9605\u8BFB\u5668\u3002"}),t.map((u,p)=>l("button",{class:`lr-catalog-item ${u.url===e?"lr-catalog-current":""}`,onClick:()=>n(u.url),title:u.title,children:[l("span",{class:"lr-catalog-index",children:p+1}),l("span",{class:"lr-catalog-title",children:u.title})]},`${u.url}-${p}`))]})]})})}function Le({label:t,value:e,onMinus:r,onPlus:n}){return l("div",{class:"lr-setting-row",children:[l("span",{class:"lr-setting-label",children:t}),l("div",{class:"lr-stepper",children:[l("button",{class:"lr-icon-btn lr-step-btn",onClick:r,"aria-label":`${t}\u51CF\u5C11`,children:"\u2212"}),l("span",{class:"lr-step-value",children:e}),l("button",{class:"lr-icon-btn lr-step-btn",onClick:n,"aria-label":`${t}\u589E\u52A0`,children:"+"})]})]})}function De({label:t,checked:e,onChange:r}){return l("label",{class:"lr-toggle-row",children:[l("span",{children:t}),l("input",{type:"checkbox",checked:e,onChange:n=>r(n.target.checked)})]})}function Tr({settings:t,config:e,onConfig:r,onPrefs:n,onWebDav:a,onApplyPurify:o,onWebDavAction:u,webdavBusy:p,webdavStatus:f,onClose:s}){let d=t.prefs,b=e.theme===6,i=b?d.brightnessNight:d.brightnessDay,h=Math.max(640,Math.min(1400,window.innerWidth-60)),x=_=>{n(v=>{b?v.brightnessNight=_:v.brightnessDay=_})},E=_=>{n(v=>{v.purify={...v.purify,..._}})},S=_=>{r({customTheme:{...ge(),...e.customTheme||{},..._}})};return l("div",{class:"lr-mask lr-settings-mask",onClick:s,children:l("aside",{class:"lr-drawer lr-settings-drawer",onClick:_=>_.stopPropagation(),children:[l("div",{class:"lr-drawer-head",children:[l("h3",{children:"\u9605\u8BFB\u8BBE\u7F6E"}),l("button",{class:"lr-icon-btn",onClick:s,"aria-label":"\u5173\u95ED\u8BBE\u7F6E",children:"\xD7"})]}),l("div",{class:"lr-settings-body",children:[l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"\u9605\u8BFB\u4E3B\u9898"}),l("div",{class:"lr-theme-dots",children:[0,1,2,3,4,5,6,7].map(_=>l("button",{class:`lr-theme-dot ${e.theme===_?"selected":""}`,style:{background:_===7?`linear-gradient(135deg, ${e.customTheme?.bg||"#ede7da"} 0 50%, ${e.customTheme?.accent||"#e53935"} 50% 100%)`:_===6?"#111":["#faf5eb","#f5eacc","#e6f2e6","#e4f1f5","#f5e4e4","#e0e0e0"][_]},title:["\u9ED8\u8BA4\u7EB8\u5F20","\u6696\u9EC4","\u62A4\u773C\u7EFF","\u6E05\u65B0\u84DD","\u6A31\u7C89","\u7D20\u7070","\u591C\u95F4","\u81EA\u5B9A\u4E49\u4E3B\u9898"][_],onClick:()=>r({theme:_})},_))}),e.theme===7&&l("div",{class:"lr-custom-theme",children:[[["\u80CC\u666F\u8272","bg"],["\u6587\u5B57\u8272","text"],["\u5F3A\u8C03\u8272","accent"],["\u5DE5\u5177\u680F\u80CC\u666F","barBg"],["\u5DE5\u5177\u680F\u6587\u5B57","barText"],["\u8FB9\u6846/\u5206\u9694\u7EBF","border"]].map(([_,v])=>l("label",{class:"lr-color-row",children:[l("span",{children:_}),l("input",{type:"color","aria-label":`\u81EA\u5B9A\u4E49\u4E3B\u9898${_}`,value:e.customTheme?.[v]||ge()[v],onInput:P=>S({[v]:P.target.value})})]},v)),l(De,{label:"\u591C\u95F4\u6A21\u5F0F\uFF08\u5F71\u54CD\u4EAE\u5EA6\u4E0E\u6DF1\u8272\u6837\u5F0F\uFF09",checked:!!e.customTheme?.night,onChange:_=>S({night:_})}),l("button",{class:"lr-btn lr-reset-custom",onClick:()=>r({customTheme:ge()}),children:"\u6062\u590D\u9ED8\u8BA4\u81EA\u5B9A\u4E49\u914D\u8272"})]})]}),l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"\u6B63\u6587\u5B57\u4F53"}),l("div",{class:"lr-font-chips",children:[["\u96C5\u9ED1","\u5B8B\u4F53","\u6977\u4E66"].map((_,v)=>l("button",{class:e.font===v?"selected":"",onClick:()=>r({font:v}),children:_},_)),l("button",{class:e.font===-1?"selected":"",onClick:()=>r({font:-1}),children:"\u81EA\u5B9A\u4E49"})]}),e.font===-1&&l("div",{class:"lr-custom-font",children:[l("input",{type:"text",placeholder:"\u5B57\u4F53\u540D\u79F0\uFF0C\u5982 LXGW WenKai",value:e.customFontName,onInput:_=>r({customFontName:_.target.value})}),l("input",{type:"url",placeholder:"\u53EF\u9009\uFF1A\u5B57\u4F53 URL\uFF08https://\u2026\uFF09",value:e.customFontUrl,onInput:_=>r({customFontUrl:_.target.value})})]})]}),l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"\u6392\u7248"}),l(Le,{label:"\u5B57\u4F53\u5927\u5C0F",value:`${e.fontSize}px`,onMinus:()=>r({fontSize:X(e.fontSize-2,12,48)}),onPlus:()=>r({fontSize:X(e.fontSize+2,12,48)})}),l(Le,{label:"\u5B57\u8DDD",value:e.spacing.letter.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,letter:Number((e.spacing.letter-.01).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,letter:Number((e.spacing.letter+.01).toFixed(2))}})}),l(Le,{label:"\u884C\u8DDD",value:e.spacing.line.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,line:Number((e.spacing.line-.1).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,line:Number((e.spacing.line+.1).toFixed(2))}})}),l(Le,{label:"\u6BB5\u8DDD",value:e.spacing.paragraph.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,paragraph:Number((e.spacing.paragraph-.1).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,paragraph:Number((e.spacing.paragraph+.1).toFixed(2))}})}),l(Le,{label:"\u9875\u9762\u5BBD\u5EA6",value:`${e.readWidth}px`,onMinus:()=>r({readWidth:X(e.readWidth-160,640,h)}),onPlus:()=>r({readWidth:X(e.readWidth+160,640,h)})}),l(De,{label:"\u4E24\u7AEF\u5BF9\u9F50",checked:e.textFullJustify,onChange:_=>r({textFullJustify:_})}),l("div",{class:"lr-setting-row",children:[l("span",{class:"lr-setting-label",children:"\u4EAE\u5EA6"}),l("input",{type:"range",min:"20",max:"100",value:i,onInput:_=>x(Number(_.target.value))}),l("span",{class:"lr-step-value",children:[i,"%"]})]})]}),l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"\u9875\u9762\u60AC\u6D6E\u7403"}),l(De,{label:"\u663E\u793A\u7F51\u9875\u60AC\u6D6E\u5165\u53E3\u300C\u9605\u300D\uFF08\u9000\u51FA\u9605\u8BFB\u6A21\u5F0F\u540E\u751F\u6548\uFF09",checked:d.showFloatingButton,onChange:_=>n(v=>{v.showFloatingButton=_})})]}),l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"\u6B63\u6587\u51C0\u5316"}),l(De,{label:"\u542F\u7528\u51C0\u5316\uFF08\u53BB\u5E7F\u544A/\u7AD9\u70B9\u566A\u58F0\uFF09",checked:d.purify.enabled,onChange:_=>E({enabled:_})}),l("div",{class:"lr-field-label",children:"\u79FB\u9664\u9009\u62E9\u5668\uFF08\u6BCF\u884C\u4E00\u4E2A CSS \u9009\u62E9\u5668\uFF09"}),l("textarea",{class:"lr-textarea",rows:4,value:d.purify.removeSelectors,onInput:_=>E({removeSelectors:_.target.value})}),l("div",{class:"lr-field-label",children:"\u81EA\u5B9A\u4E49\u66FF\u6362\u89C4\u5219\uFF08\u6BCF\u884C\u4E00\u6761\uFF1A\u6B63\u5219=>\u66FF\u6362\u6587\u672C\uFF0C\u4F8B\u5982\uFF1A\u4ECA\u5929.{0,4}\u66F4\u65B0=>\uFF09"}),l("textarea",{class:"lr-textarea",rows:3,placeholder:`\u5E7F\u544A\u8BCD=>
\u7B2C\\d+\u7AE0.*\u5E7F\u544A=>`,value:d.purify.replaceRules,onInput:_=>E({replaceRules:_.target.value})}),l("div",{class:"lr-btn-row",children:l("button",{class:"lr-btn lr-btn-primary",onClick:o,children:"\u5E94\u7528\u51C0\u5316\u89C4\u5219"})})]}),l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"WebDAV \u8BBE\u7F6E\u5907\u4EFD / \u5B9E\u65F6\u540C\u6B65"}),l(De,{label:"\u81EA\u52A8\u540C\u6B65\uFF08\u8BBE\u7F6E\u4FDD\u5B58\u540E\u5B9E\u65F6\u4E0A\u4F20\u5230\u4E91\u7AEF\uFF09",checked:!!t.webdav.autoSync,onChange:_=>a({autoSync:_})}),l("div",{class:"lr-field-label",children:"WebDAV \u5730\u5740\uFF08\u5982 https://dav.example.com \uFF09"}),l("input",{class:"lr-input",type:"url","aria-label":"WebDAV \u5730\u5740",placeholder:"https://dav.example.com ",value:t.webdav.url,onInput:_=>a({url:_.target.value})}),l("div",{class:"lr-two-cols",children:[l("div",{children:[l("div",{class:"lr-field-label",children:"\u8D26\u53F7"}),l("input",{class:"lr-input",type:"text","aria-label":"WebDAV \u8D26\u53F7",value:t.webdav.username,onInput:_=>a({username:_.target.value})})]}),l("div",{children:[l("div",{class:"lr-field-label",children:"\u5BC6\u7801 / \u5E94\u7528\u5BC6\u7801"}),l("input",{class:"lr-input",type:"password","aria-label":"WebDAV \u5BC6\u7801",value:t.webdav.password,onInput:_=>a({password:_.target.value})})]})]}),l("div",{class:"lr-field-label",children:"\u8FDC\u7A0B\u8DEF\u5F84\uFF08\u6587\u4EF6\uFF09"}),l("input",{class:"lr-input",type:"text","aria-label":"WebDAV \u8FDC\u7A0B\u8DEF\u5F84",value:t.webdav.remotePath,onInput:_=>a({remotePath:_.target.value})}),l("div",{class:"lr-btn-row",children:[l("button",{class:"lr-btn",disabled:p,onClick:()=>u("test"),children:"\u6D4B\u8BD5\u8FDE\u63A5"}),l("button",{class:"lr-btn lr-btn-primary",disabled:p,onClick:()=>u("upload"),children:"\u4E0A\u4F20\u8BBE\u7F6E"}),l("button",{class:"lr-btn",disabled:p,onClick:()=>u("download"),children:"\u6062\u590D\u8BBE\u7F6E"})]}),f&&l("div",{class:"lr-webdav-status",children:f})]}),l("button",{class:"lr-btn",onClick:()=>r(Ye()),children:"\u6062\u590D\u9ED8\u8BA4\u6392\u7248"}),l("p",{class:"lr-settings-note",children:"\u6240\u6709\u8BBE\u7F6E\u4FEE\u6539\u540E\u7ACB\u5373\u751F\u6548\u5E76\u81EA\u52A8\u4FDD\u5B58\u5230 chrome.storage.local\uFF1B\u914D\u7F6E WebDAV \u5E76\u5F00\u542F\u81EA\u52A8\u540C\u6B65\u540E\uFF0C\u4FDD\u5B58\u65F6\u4F1A\u5B9E\u65F6\u4E0A\u4F20\u5230\u4E91\u7AEF\uFF0C\u4ECE\u4E91\u7AEF\u8BFB\u53D6\u540E\u4F1A\u7ACB\u5373\u5E94\u7528\u3002"})]})]})})}var bt="legadoReader.autoOpen",Mn=3e3;async function vt(t){if(je())try{let e=await le({type:"FETCH_HTML",url:t});if(e?.ok&&e.html||e&&!e.ok)return e}catch(e){console.warn("[legado-reader] background fetch failed, trying direct fetch",e)}try{let e=await fetch(t,{credentials:"include"});return e.ok?{ok:!0,html:await e.text(),finalUrl:e.url,status:e.status}:{ok:!1,status:e.status,error:`HTTP ${e.status}`}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}function Cr(){let[t,e]=D(ie()),[r,n]=D(!1),[a,o]=D(!1),[u,p]=D(!1),[f,s]=D(null),[d,b]=D(!1),[i,h]=D(!1),[x,E]=D([]),[S,_]=D(!1),[v,P]=D(!1),[Y,W]=D(""),[re,Ae]=D(!1),[j,z]=D(null),[I,$]=D(!1),[Rr,ne]=D(""),Me=A(null),R=A(t),H=A(null),Je=A(!1),pe=A(null),be=A(null),oe=A(null),ve=A(0),Lr=A(0),xt=A(!1),Ke=A(!1),xe=A(null),Ge=A(!1);R.current=t,H.current=f,Je.current=a,xt.current=u;let T=nr(t),q=rr(T),Dr=(100-(q.night?t.prefs.brightnessNight:t.prefs.brightnessDay))/100*.72,J=N(c=>{W(c),be.current&&window.clearTimeout(be.current),be.current=window.setTimeout(()=>W(""),2400)},[]),Fe=N(()=>{oe.current!==null&&(window.clearTimeout(oe.current),oe.current=null)},[]),Ne=N(()=>{Fe(),p(!1)},[Fe]),de=N((c=Mn)=>{p(!0),Fe(),oe.current=window.setTimeout(()=>{oe.current=null,p(!1)},c)},[Fe]),ae=N(c=>{H.current=c,s(c),E(c.catalogLinks)},[]),K=N(()=>{let c=H.current,g=Me.current;if(!c||!g)return;let m=Math.max(1,g.scrollHeight-g.clientHeight);mr(c.url,{scrollTop:g.scrollTop,scrollRatio:X(g.scrollTop/m,0,1),updatedAt:Date.now(),chapterTitle:c.chapterTitle})},[]),fe=N(async c=>{try{let g=await _r(c);requestAnimationFrame(()=>{let m=Me.current;!m||!H.current||H.current.url!==c||(g&&(m.scrollTop=g.scrollRatio>0?Math.round(g.scrollRatio*Math.max(0,m.scrollHeight-m.clientHeight)):g.scrollTop),ve.current=m.scrollTop)})}catch{}},[]),ye=N(()=>{let c=Ce(document,location.href,R.current.prefs.purify);ae(c),ve.current=0,o(!0),de(),h(!1),P(!1),fe(c.url)},[ae,fe,de]),we=N(()=>{K(),o(!1),Ne(),h(!1),P(!1)},[Ne,K]),yt=N(async(c=R.current.prefs.purify)=>{let g=H.current;if(!g)return;if(g.url===location.href){let w=Ce(document,location.href,c);ae(w),J("\u5DF2\u91CD\u65B0\u51C0\u5316\u5F53\u524D\u9875");return}let m=await vt(g.url);if(m.ok&&m.html){let w=new DOMParser().parseFromString(m.html,"text/html"),U=Ce(w,m.finalUrl||g.url,c);if(U.paragraphs.length>0){ae(U),J("\u5DF2\u91CD\u65B0\u51C0\u5316\u5F53\u524D\u7AE0");return}}J("\u91CD\u65B0\u51C0\u5316\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")},[ae,J]),G=N(async c=>{if(!c)return;let g=H.current;if(g&&g.url===c)return;K(),b(!0),h(!1);let m=await vt(c);if(m.ok&&m.html){let w=new DOMParser().parseFromString(m.html,"text/html"),U=Ce(w,m.finalUrl||c,R.current.prefs.purify);if(U.paragraphs.length>0){ae(U),ve.current=0,de(),b(!1),fe(U.url);return}}b(!1);try{sessionStorage.setItem(bt,"1")}catch{}location.href=c},[ae,K,fe,de]),wt=N(()=>{Je.current?we():ye()},[we,ye]);O(()=>{let c=!1;br().then(m=>{if(c)return;R.current=m,e(m),n(!0),z(m.prefs.floatPos?_e(m.prefs.floatPos.x,m.prefs.floatPos.y,window.innerWidth,window.innerHeight):null),Ae((document.body?.innerText||"").trim().length>150);let w=!1;try{w=sessionStorage.getItem(bt)==="1",w&&sessionStorage.removeItem(bt)}catch{}w&&ye()});let g=vr(m=>{c||(R.current=m,e(m),xe.current||z(m.prefs.floatPos?_e(m.prefs.floatPos.x,m.prefs.floatPos.y,window.innerWidth,window.innerHeight):null))});return()=>{c=!0,g()}},[ye]),O(()=>{let c=()=>{z(g=>g&&_e(g.x,g.y,window.innerWidth,window.innerHeight))};return window.addEventListener("resize",c),()=>window.removeEventListener("resize",c)},[]),O(()=>{let c=()=>wt();return window.addEventListener("legado-reader-toggle",c),()=>window.removeEventListener("legado-reader-toggle",c)},[wt]),O(()=>xr(c=>{Ke.current||!c.message||ne(c.message)}),[]),O(()=>{let c=()=>{document.visibilityState==="hidden"&&K()},g=()=>K();return document.addEventListener("visibilitychange",c),window.addEventListener("pagehide",g),()=>{document.removeEventListener("visibilitychange",c),window.removeEventListener("pagehide",g),pe.current&&window.clearTimeout(pe.current),be.current&&window.clearTimeout(be.current),oe.current!==null&&window.clearTimeout(oe.current)}},[K]),O(()=>{if(!a)return;let c=document.documentElement.style.overflow;return document.documentElement.style.overflow="hidden",()=>{document.documentElement.style.overflow=c}},[a]),O(()=>{if(!a||!f)return;let c=requestAnimationFrame(()=>{fe(f.url)});return()=>cancelAnimationFrame(c)},[a,f?.url,fe]),O(()=>{if(T.font!==-1||!T.customFontUrl||typeof FontFace!="function")return;let c=T.customFontName||"LegadoCustom";try{let g=new FontFace(c,`url("${T.customFontUrl}")`);document.fonts.add(g),g.load().catch(m=>console.warn("[legado-reader] custom font load failed",m))}catch(g){console.warn("[legado-reader] custom font error",g)}},[T.font,T.customFontName,T.customFontUrl]),O(()=>{let c=g=>{if(!Je.current)return;let m=g.target;if(!(m&&/INPUT|TEXTAREA|SELECT/.test(m.tagName))){if(g.key==="Escape")v?P(!1):i?h(!1):we();else if(g.key==="ArrowLeft"){let w=H.current;w?.prevUrl&&(g.preventDefault(),G(w.prevUrl))}else if(g.key==="ArrowRight"){let w=H.current;w?.nextUrl&&(g.preventDefault(),G(w.nextUrl))}}};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[i,we,G,v]);let Ar=()=>{pe.current&&window.clearTimeout(pe.current),pe.current=window.setTimeout(()=>{pe.current=null,K()},420)},Mr=()=>{let c=Me.current;if(c){let g=c.scrollTop,m=g-ve.current;ve.current=g,Math.abs(m)>.5&&(m>.5?Ne():de());let w=Math.max(1,c.scrollHeight-c.clientHeight);Lr.current=Math.round(g/w*100)}Ar()},Fr=c=>{c.target.closest("button, a, input, textarea, select, label")||(xt.current?Ne():de())},St=async()=>{h(!0),_(!0);let c=H.current?.catalogLinks?.length?H.current.catalogLinks:[],g=H.current?.catalogUrl;if(c.length<3&&g){let m=await vt(g);if(m.ok&&m.html){let w=new DOMParser().parseFromString(m.html,"text/html"),U=dr(w,m.finalUrl||g);U.length>0&&(c=U)}}E(c),_(!1)},Nr=c=>{let g=V(R.current),m=g.prefs.styleIndex;g.readConfigs[m]={...g.readConfigs[m],...c},R.current=g,e(g),he(g)},kt=c=>{let g=V(R.current);c(g.prefs),R.current=g,e(g),he(g)},Ir=c=>{let g=V(R.current);g.webdav={...g.webdav,...c},R.current=g,e(g),he(g)},Hr=()=>{let c=V(R.current);c.prefs.showFloatingButton=!c.prefs.showFloatingButton,R.current=c,e(c),he(c),J(c.prefs.showFloatingButton?"\u60AC\u6D6E\u7403\u5DF2\u663E\u793A\uFF08\u9000\u51FA\u9605\u8BFB\u6A21\u5F0F\u540E\u53EF\u89C1\uFF09":"\u60AC\u6D6E\u7403\u5DF2\u9690\u85CF")},Ur=c=>{if(c.pointerType==="mouse"&&c.button!==0)return;let g=c.currentTarget,m=g.getBoundingClientRect();xe.current={pointerId:c.pointerId,startX:c.clientX,startY:c.clientY,origX:m.left,origY:m.top,moved:!1};try{g.setPointerCapture(c.pointerId)}catch{}c.preventDefault(),c.stopPropagation()},Or=c=>{let g=xe.current;if(!g||g.pointerId!==c.pointerId)return;let m=c.clientX-g.startX,w=c.clientY-g.startY;!g.moved&&Math.hypot(m,w)<4||(g.moved=!0,z(_e(g.origX+m,g.origY+w,window.innerWidth,window.innerHeight)),c.preventDefault())},Tt=(c,g)=>{let m=xe.current;if(!m||m.pointerId!==c.pointerId)return;let w=c.currentTarget;try{w.releasePointerCapture(c.pointerId)}catch{}if(xe.current=null,!m.moved||g)return;Ge.current=!0;let U=_e(m.origX+(c.clientX-m.startX),m.origY+(c.clientY-m.startY),window.innerWidth,window.innerHeight);z(U),kt(Yr=>{Yr.floatPos=U})},Wr=()=>{let c=V(R.current);c.prefs.purify.enabled=!c.prefs.purify.enabled,R.current=c,e(c),he(c),J(c.prefs.purify.enabled?"\u51C0\u5316\u5DF2\u5F00\u542F":"\u51C0\u5316\u5DF2\u5173\u95ED"),yt(c.prefs.purify)},zr=async c=>{c==="download"&&mt(),Ke.current=!0,$(!0),ne(c==="test"?"\u6B63\u5728\u6D4B\u8BD5\u8FDE\u63A5\u2026":c==="upload"?"\u6B63\u5728\u4E0A\u4F20\u8BBE\u7F6E\u2026":"\u6B63\u5728\u6062\u590D\u8BBE\u7F6E\u2026");try{let g=R.current,m;if(c==="upload"?m=await le({type:"WEBDAV_UPLOAD",config:g.webdav,settings:g}):c==="download"?m=await le({type:"WEBDAV_DOWNLOAD",config:g.webdav}):m=await le({type:"WEBDAV_TEST",config:g.webdav}),!m?.ok){ne(`\u5931\u8D25\uFF1A${m?.error||"\u672A\u77E5\u9519\u8BEF"}`);return}if(c==="download"&&m.settings){let w=await Sr(m.settings);R.current=w,e(w),ne("\u5DF2\u4ECE WebDAV \u6062\u590D\u8BBE\u7F6E\u5E76\u4FDD\u5B58"),J("\u5DF2\u6062\u590D WebDAV \u8BBE\u7F6E")}else c==="test"?ne(`\u8FDE\u63A5\u6210\u529F\uFF08HTTP ${m.status}\uFF09`):(ne(`\u4E0A\u4F20\u6210\u529F\uFF08HTTP ${m.status}\uFF09`),J("\u8BBE\u7F6E\u5DF2\u4E0A\u4F20\u5230 WebDAV"))}catch(g){ne(`\u5931\u8D25\uFF1A${g instanceof Error?g.message:String(g)}`)}finally{Ke.current=!1,$(!1)}},$r=T.font===-1?`"${T.customFontName||"LegadoCustom"}", "Microsoft YaHei", sans-serif`:lt[T.font]||lt[0],Br={"--lr-bg":q.bg,"--lr-text":q.text,"--lr-accent":q.accent,"--lr-bar-bg":q.barBg,"--lr-bar-text":q.barText,"--lr-border":q.border,"--lr-font-size":`${T.fontSize}px`,"--lr-font-family":$r,"--lr-letter-spacing":`${T.spacing.letter}em`,"--lr-line-height":String(1+T.spacing.line),"--lr-para-margin":`${T.spacing.paragraph}em`,"--lr-read-width":`${T.readWidth}px`,"--lr-text-align":T.textFullJustify?"justify":"left"},Vr=r&&t.prefs.showFloatingButton&&re&&!a,Xr=j?{left:`${j.x}px`,top:`${j.y}px`,right:"auto",bottom:"auto"}:void 0;return l(Q,{children:[Vr&&l("button",{class:"lr-float",style:Xr,title:"\u8FDB\u5165 Legado \u9605\u8BFB\u6A21\u5F0F","aria-label":"\u8FDB\u5165 Legado \u9605\u8BFB\u6A21\u5F0F",onMouseDown:c=>c.stopPropagation(),onPointerDown:Ur,onPointerMove:Or,onPointerUp:c=>Tt(c,!1),onPointerCancel:c=>Tt(c,!0),onClick:c=>{if(c.preventDefault(),c.stopPropagation(),Ge.current){Ge.current=!1;return}ye()},children:l("span",{class:"lr-float-mark",children:"\u9605"})}),a&&l("div",{class:`lr-overlay ${q.night?"lr-night":"lr-day"} ${u?"lr-menu-open":""}`,style:Br,children:[l("div",{class:"lr-brightness",style:{opacity:Dr}}),l("header",{class:`lr-topbar ${u?"open":""}`,children:[l("button",{class:"lr-bar-btn lr-ghost",onClick:we,children:"\u2190 \u9000\u51FA"}),l("div",{class:"lr-bar-title",children:[l("strong",{children:f?.chapterTitle||"\u9605\u8BFB\u6A21\u5F0F"}),l("span",{children:f?.host||location.host})]}),l("div",{class:"lr-bar-actions",children:[l("button",{class:`lr-bar-btn ${t.prefs.purify.enabled?"lr-active":""}`,onClick:Wr,title:"\u5207\u6362\u6B63\u6587\u51C0\u5316",children:["\u51C0\u5316",t.prefs.purify.enabled?"\xB7\u5F00":"\xB7\u5173"]}),l("button",{class:`lr-bar-btn ${t.prefs.showFloatingButton?"lr-active":""}`,onClick:Hr,"aria-label":"\u5207\u6362\u7F51\u9875\u60AC\u6D6E\u7403\u663E\u793A","aria-pressed":t.prefs.showFloatingButton,title:t.prefs.showFloatingButton?"\u9690\u85CF\u7F51\u9875\u60AC\u6D6E\u7403":"\u663E\u793A\u7F51\u9875\u60AC\u6D6E\u7403",children:"\u60AC\u6D6E"}),l("button",{class:"lr-bar-btn",onClick:()=>{St()},children:"\u76EE\u5F55"}),l("button",{class:"lr-bar-btn",onClick:()=>P(!0),children:"\u8BBE\u7F6E"})]})]}),l("main",{class:"lr-main",ref:Me,onScroll:Mr,onClick:Fr,children:d?l("div",{class:"lr-loading",children:"\u6B63\u5728\u52A0\u8F7D\u7AE0\u8282\u2026"}):f?l("article",{class:"lr-article",children:[l("h1",{class:"lr-title",children:f.chapterTitle}),f.paragraphs.length===0?l("div",{class:"lr-empty",children:"\u672A\u8BC6\u522B\u5230\u6B63\u6587\u3002\u8BF7\u786E\u8BA4\u5F53\u524D\u9875\u9762\u662F\u5C0F\u8BF4\u7AE0\u8282\u9875\uFF0C\u6216\u5728\u8BBE\u7F6E\u91CC\u8C03\u6574\u51C0\u5316\u9009\u62E9\u5668\u3002"}):f.paragraphs.map((c,g)=>l("p",{class:"lr-para",children:T.paragraphIndent?T.paragraphIndent+c:c},g)),l("div",{class:"lr-end-mark",children:"\xB7 \u672C\u7AE0\u5B8C \xB7"}),l("div",{class:"lr-chapter-nav",children:[l("button",{class:"lr-btn",disabled:!f.prevUrl,onClick:()=>{G(f.prevUrl)},children:"\u4E0A\u4E00\u7AE0"}),l("button",{class:"lr-btn",disabled:!f.nextUrl,onClick:()=>{G(f.nextUrl)},children:"\u4E0B\u4E00\u7AE0"})]})]}):null}),l("footer",{class:`lr-bottombar ${u?"open":""}`,children:[l("button",{class:"lr-bar-btn",disabled:!f?.prevUrl,onClick:()=>f?.prevUrl&&void G(f.prevUrl),children:"\u4E0A\u4E00\u7AE0"}),l("div",{class:"lr-bottom-title",children:f?.chapterTitle||""}),l("button",{class:"lr-bar-btn",disabled:!f?.nextUrl,onClick:()=>f?.nextUrl&&void G(f.nextUrl),children:"\u4E0B\u4E00\u7AE0"}),l("button",{class:"lr-bar-btn lr-bottom-extra",onClick:()=>{St()},children:"\u76EE\u5F55"}),l("button",{class:"lr-bar-btn lr-bottom-extra",onClick:()=>P(!0),children:"\u8BBE\u7F6E"})]}),i&&l(kr,{links:x,currentUrl:f?.url||"",loading:S,onSelect:c=>{h(!1),G(c)},onClose:()=>h(!1)}),v&&l(Tr,{settings:t,config:T,onConfig:Nr,onPrefs:kt,onWebDav:Ir,onApplyPurify:()=>{yt()},onWebDavAction:c=>{zr(c)},webdavBusy:I,webdavStatus:Rr,onClose:()=>P(!1)}),Y&&l("div",{class:"lr-toast",children:Y})]})]})}var Er="legado-reader-root";function Pr(){if(document.getElementById(Er)||window.top!==window.self||!/^https?:$/.test(location.protocol))return;let t=document.createElement("div");t.id=Er,t.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646;";let e=t.attachShadow({mode:"open"}),r=document.createElement("style");r.textContent=$t,e.appendChild(r);let n=document.createElement("div");n.className="lr-root",e.appendChild(n),document.documentElement.appendChild(t),zt(l(Cr,{}),n)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Pr,{once:!0}):Pr();L?.runtime?.onMessage?.addListener((t,e,r)=>{if(t?.type==="LEGADO_TOGGLE_READER"){window.dispatchEvent(new CustomEvent("legado-reader-toggle"));try{r?.({ok:!0})}catch{}return!1}return!1});})();
