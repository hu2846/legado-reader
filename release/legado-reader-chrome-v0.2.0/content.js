"use strict";(()=>{var Re,w,at,ur,K,tt,st,lt,Ne,ke,fe,it,He,Ue,Fe,pr,Ee={},Te=[],dr=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Le=Array.isArray;function B(t,e){for(var r in e)t[r]=e[r];return t}function Ie(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function fr(t,e,r){var n,a,o,u={};for(o in e)o=="key"?n=e[o]:o=="ref"?a=e[o]:u[o]=e[o];if(arguments.length>2&&(u.children=arguments.length>3?Re.call(arguments,2):r),typeof t=="function"&&t.defaultProps!=null)for(o in t.defaultProps)u[o]===void 0&&(u[o]=t.defaultProps[o]);return Se(t,u,n,a,null)}function Se(t,e,r,n,a){var o={type:t,props:e,key:r,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++at,__i:-1,__u:0};return a==null&&w.vnode!=null&&w.vnode(o),o}function X(t){return t.children}function Ce(t,e){this.props=t,this.context=e}function Z(t,e){if(e==null)return t.__?Z(t.__,t.__i+1):null;for(var r;e<t.__k.length;e++)if((r=t.__k[e])!=null&&r.__e!=null)return r.__e;return typeof t.type=="function"?Z(t):null}function gr(t){if(t.__P&&t.__d){var e=t.__v,r=e.__e,n=[],a=[],o=B({},e);o.__v=e.__v+1,w.vnode&&w.vnode(o),Oe(t.__P,o,e,t.__n,t.__P.namespaceURI,32&e.__u?[r]:null,n,r??Z(e),!!(32&e.__u),a),o.__v=e.__v,o.__.__k[o.__i]=o,ft(n,o,a),e.__e=e.__=null,o.__e!=r&&ct(o)}}function ct(t){if((t=t.__)!=null&&t.__c!=null)return t.__e=t.__c.base=null,t.__k.some(function(e){if(e!=null&&e.__e!=null)return t.__e=t.__c.base=e.__e}),ct(t)}function rt(t){(!t.__d&&(t.__d=!0)&&K.push(t)&&!Pe.__r++||tt!=w.debounceRendering)&&((tt=w.debounceRendering)||st)(Pe)}function Pe(){try{for(var t,e=1;K.length;)K.length>e&&K.sort(lt),t=K.shift(),e=K.length,gr(t)}finally{K.length=Pe.__r=0}}function ut(t,e,r,n,a,o,u,p,i,c,g){var b,s,_,v,T,m,x=n&&n.__k||Te,y=e.length;for(i=_r(r,e,x,i,y),b=0;b<y;b++)(_=r.__k[b])!=null&&(s=_.__i!=-1&&x[_.__i]||Ee,_.__i=b,m=Oe(t,_,s,a,o,u,p,i,c,g),v=_.__e,_.ref&&s.ref!=_.ref&&(s.ref&&ze(s.ref,null,_),g.push(_.ref,_.__c||v,_)),T==null&&v!=null&&(T=v),4&_.__u?(i=pt(_,i,t),s.__e&&(s.__e=null)):typeof _.type=="function"&&m!==void 0?i=m:v&&(i=v.nextSibling),_.__u&=-7);return r.__e=T,i}function _r(t,e,r,n,a){var o,u,p,i,c,g=r.length,b=g,s=0;for(t.__k=new Array(a),o=0;o<a;o++)(u=e[o])!=null&&typeof u!="boolean"&&typeof u!="function"?(typeof u=="string"||typeof u=="number"||typeof u=="bigint"||u.constructor==String?u=t.__k[o]=Se(null,u,null,null,null):Le(u)?u=t.__k[o]=Se(X,{children:u},null,null,null):u.constructor===void 0&&u.__b>0?u=t.__k[o]=Se(u.type,u.props,u.key,u.ref?u.ref:null,u.__v):t.__k[o]=u,i=o+s,u.__=t,u.__b=t.__b+1,p=null,(c=u.__i=mr(u,r,i,b))!=-1&&(b--,(p=r[c])&&(p.__u|=2)),p==null||p.__v==null?(c==-1&&(a>g?s--:a<g&&s++),typeof u.type!="function"&&(u.__u|=4)):c!=i&&(c==i-1?s--:c==i+1?s++:(c>i?s--:s++,u.__u|=4))):t.__k[o]=null;if(b)for(o=0;o<g;o++)(p=r[o])!=null&&(2&p.__u)==0&&(p.__e==n&&(n=Z(p)),_t(p,p));return n}function pt(t,e,r){var n,a;if(typeof t.type=="function"){for(n=t.__k,a=0;n&&a<n.length;a++)n[a]&&(n[a].__=t,e=pt(n[a],e,r));return e}t.__e!=e&&(e&&t.type&&!e.parentNode&&(e=Z(t)),e=r.insertBefore(t.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function mr(t,e,r,n){var a,o,u,p=t.key,i=t.type,c=e[r],g=c!=null&&(2&c.__u)==0;if(c===null&&p==null||g&&p==c.key&&i==c.type)return r;if(n>(g?1:0)){for(a=r-1,o=r+1;a>=0||o<e.length;)if((c=e[u=a>=0?a--:o++])!=null&&(2&c.__u)==0&&p==c.key&&i==c.type)return u}return-1}function nt(t,e,r){e[0]=="-"?t.setProperty(e,r??""):t[e]=r==null?"":typeof r!="number"||dr.test(e)?r:r+"px"}function we(t,e,r,n,a){var o,u;e:if(e=="style")if(typeof r=="string")t.style.cssText=r;else{if(typeof n=="string"&&(t.style.cssText=n=""),n)for(e in n)r&&e in r||nt(t.style,e,"");if(r)for(e in r)n&&r[e]==n[e]||nt(t.style,e,r[e])}else if(e[0]=="o"&&e[1]=="n")o=e!=(e=e.replace(it,"$1")),u=e.toLowerCase(),e=u in t||e=="onFocusOut"||e=="onFocusIn"?u.slice(2):e.slice(2),t.l||(t.l={}),t.l[e+o]=r,r?n?r[fe]=n[fe]:(r[fe]=He,t.addEventListener(e,o?Fe:Ue,o)):t.removeEventListener(e,o?Fe:Ue,o);else{if(a=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{t[e]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&r==1?"":r))}}function ot(t){return function(e){if(this.l){var r=this.l[e.type+t];if(e[ke]==null)e[ke]=He++;else if(e[ke]<r[fe])return;return r(w.event?w.event(e):e)}}}function Oe(t,e,r,n,a,o,u,p,i,c){var g,b,s,_,v,T,m,x,y,P,$,F,Y,ye,oe,ae,M=e.type;if(e.constructor!==void 0)return null;128&r.__u&&(i=!!(32&r.__u),o=[p=e.__e=r.__e]),(g=w.__b)&&g(e);e:if(typeof M=="function"){b=u.length;try{if(y=e.props,P=M.prototype&&M.prototype.render,$=(g=M.contextType)&&n[g.__c],F=g?$?$.props.value:g.__:n,r.__c?x=(s=e.__c=r.__c).__=s.__E:(P?e.__c=s=new M(y,F):(e.__c=s=new Ce(y,F),s.constructor=M,s.render=br),$&&$.sub(s),s.state||(s.state={}),s.__n=n,_=s.__d=!0,s.__h=[],s._sb=[]),P&&s.__s==null&&(s.__s=s.state),P&&M.getDerivedStateFromProps!=null&&(s.__s==s.state&&(s.__s=B({},s.__s)),B(s.__s,M.getDerivedStateFromProps(y,s.__s))),v=s.props,T=s.state,s.__v=e,_)P&&M.getDerivedStateFromProps==null&&s.componentWillMount!=null&&s.componentWillMount(),P&&s.componentDidMount!=null&&s.__h.push(s.componentDidMount);else{if(P&&M.getDerivedStateFromProps==null&&y!==v&&s.componentWillReceiveProps!=null&&s.componentWillReceiveProps(y,F),e.__v==r.__v||!s.__e&&s.shouldComponentUpdate!=null&&s.shouldComponentUpdate(y,s.__s,F)===!1){e.__v!=r.__v&&(s.props=y,s.state=s.__s,s.__d=!1),e.__e=r.__e,e.__k=r.__k,e.__k.some(function(D){D&&(D.__=e)}),Te.push.apply(s.__h,s._sb),s._sb=[],s.__h.length&&u.push(s),p=Z(r);break e}s.componentWillUpdate!=null&&s.componentWillUpdate(y,s.__s,F),P&&s.componentDidUpdate!=null&&s.__h.push(function(){s.componentDidUpdate(v,T,m)})}if(s.context=F,s.props=y,s.__P=t,s.__e=!1,Y=w.__r,ye=0,P)s.state=s.__s,s.__d=!1,Y&&Y(e),g=s.render(s.props,s.state,s.context),Te.push.apply(s.__h,s._sb),s._sb=[];else do s.__d=!1,Y&&Y(e),g=s.render(s.props,s.state,s.context),s.state=s.__s;while(s.__d&&++ye<25);s.state=s.__s,s.getChildContext!=null&&(n=B(B({},n),s.getChildContext())),P&&!_&&s.getSnapshotBeforeUpdate!=null&&(m=s.getSnapshotBeforeUpdate(v,T)),oe=g!=null&&g.type===X&&g.key==null?gt(g.props.children):g,p=ut(t,Le(oe)?oe:[oe],e,r,n,a,o,u,p,i,c),s.base=e.__e,e.__u&=-161,s.__h.length&&u.push(s),x&&(s.__E=s.__=null)}catch(D){if(u.length=b,e.__v=null,i||o!=null){if(D.then){for(e.__u|=i?160:128;p&&p.nodeType==8&&p.nextSibling;)p=p.nextSibling;o!=null&&(o[o.indexOf(p)]=null),e.__e=p}else if(o!=null)for(ae=o.length;ae--;)Ie(o[ae])}else e.__e=r.__e;e.__k==null&&(e.__k=r.__k||[]),D.then||dt(e),w.__e(D,e,r)}}else o==null&&e.__v==r.__v?(e.__k=r.__k,e.__e=r.__e):p=e.__e=hr(r.__e,e,r,n,a,o,u,i,c);return(g=w.diffed)&&g(e),128&e.__u?void 0:p}function dt(t){t&&(t.__c&&(t.__c.__e=!0),t.__k&&t.__k.some(dt))}function ft(t,e,r){for(var n=0;n<r.length;n++)ze(r[n],r[++n],r[++n]);w.__c&&w.__c(e,t),t.some(function(a){try{t=a.__h,a.__h=[],t.some(function(o){o.call(a)})}catch(o){w.__e(o,a.__v)}})}function gt(t){return typeof t!="object"||t==null||t.__b>0?t:Le(t)?t.map(gt):t.constructor!==void 0?null:B({},t)}function hr(t,e,r,n,a,o,u,p,i){var c,g,b,s,_,v,T,m=r.props||Ee,x=e.props,y=e.type;if(y=="svg"?a="http://www.w3.org/2000/svg":y=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),o!=null){for(c=0;c<o.length;c++)if((_=o[c])&&"setAttribute"in _==!!y&&(y?_.localName==y:_.nodeType==3)){t=_,o[c]=null;break}}if(t==null){if(y==null)return document.createTextNode(x);t=document.createElementNS(a,y,x.is&&x),p&&(w.__m&&w.__m(e,o),p=!1),o=null}if(y==null)m===x||p&&t.data==x||(t.data=x);else{if(o=y=="textarea"&&x.defaultValue!=null?null:o&&Re.call(t.childNodes),!p&&o!=null)for(m={},c=0;c<t.attributes.length;c++)m[(_=t.attributes[c]).name]=_.value;for(c in m)_=m[c],c=="dangerouslySetInnerHTML"?b=_:c=="children"||c in x||c=="value"&&"defaultValue"in x||c=="checked"&&"defaultChecked"in x||we(t,c,null,_,a);for(c in x)_=x[c],c=="children"?s=_:c=="dangerouslySetInnerHTML"?g=_:c=="value"?v=_:c=="checked"?T=_:p&&typeof _!="function"||m[c]===_||we(t,c,_,m[c],a);if(g)p||b&&(g.__html==b.__html||g.__html==t.innerHTML)||(t.innerHTML=g.__html),e.__k=[];else if(b&&(t.innerHTML=""),ut(e.type=="template"?t.content:t,Le(s)?s:[s],e,r,n,y=="foreignObject"?"http://www.w3.org/1999/xhtml":a,o,u,o?o[0]:r.__k&&Z(r,0),p,i),o!=null)for(c=o.length;c--;)Ie(o[c]);p&&y!="textarea"||(c="value",y=="progress"&&v==null?t.removeAttribute("value"):v!=null&&(v!==t[c]||y=="progress"&&!v||y=="option"&&v!=m[c])&&we(t,c,v,m[c],a),c="checked",T!=null&&T!=t[c]&&we(t,c,T,m[c],a))}return t}function ze(t,e,r){try{if(typeof t=="function"){var n=typeof t.__u=="function";n&&t.__u(),n&&e==null||(t.__u=t(e))}else t.current=e}catch(a){w.__e(a,r)}}function _t(t,e,r){var n,a;if(w.unmount&&w.unmount(t),(n=t.ref)&&(n.current&&n.current!=t.__e||ze(n,null,e)),(n=t.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(o){w.__e(o,e)}n.base=n.__P=n.__n=null}if(n=t.__k)for(a=0;a<n.length;a++)n[a]&&_t(n[a],e,r||typeof t.type!="function");r||Ie(t.__e),t.__c=t.__=t.__e=void 0}function br(t,e,r){return this.constructor(t,r)}function mt(t,e,r){var n,a,o,u;e==document&&(e=document.documentElement),w.__&&w.__(t,e),a=(n=typeof r=="function")?null:r&&r.__k||e.__k,o=[],u=[],Oe(e,t=(!n&&r||e).__k=fr(X,null,[t]),a||Ee,Ee,e.namespaceURI,!n&&r?[r]:a?null:e.firstChild?Re.call(e.childNodes):null,o,!n&&r?r:a?a.__e:e.firstChild,n,u),ft(o,t,u),t.props.children=null}Re=Te.slice,w={__e:function(t,e,r,n){for(var a,o,u;e=e.__;)if((a=e.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(t)),u=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(t,n||{}),u=a.__d),u)return a.__E=a}catch(p){t=p}throw t}},at=0,ur=function(t){return t!=null&&t.constructor===void 0},Ce.prototype.setState=function(t,e){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=B({},this.state),typeof t=="function"&&(t=t(B({},r),this.props)),t&&B(r,t),t!=null&&this.__v&&(e&&this._sb.push(e),rt(this))},Ce.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),rt(this))},Ce.prototype.render=X,K=[],st=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,lt=function(t,e){return t.__v.__b-e.__v.__b},Pe.__r=0,Ne=Math.random().toString(8),ke="__d"+Ne,fe="__a"+Ne,it=/(PointerCapture)$|Capture$/i,He=0,Ue=ot(!1),Fe=ot(!0),pr=0;var ht=`.lr-root,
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
`;var ge,S,We,bt,_e=0,Et=[],E=w,vt=E.__b,xt=E.__r,yt=E.diffed,wt=E.__c,kt=E.unmount,St=E.__;function $e(t,e){E.__h&&E.__h(S,t,_e||e),_e=0;var r=S.__H||(S.__H={__:[],__h:[]});return t>=r.__.length&&r.__.push({}),r.__[t]}function A(t){return _e=1,xr(Rt,t)}function xr(t,e,r){var n=$e(ge++,2);if(n.t=t,!n.__c&&(n.__=[r?r(e):Rt(void 0,e),function(p){var i=n.__N?n.__N[0]:n.__[0],c=n.t(i,p);i!==c&&(n.__N=[c,n.__[1]],n.__c.setState({}))}],n.__c=S,!S.__f)){var a=function(p,i,c){if(!n.__c.__H)return!0;var g=!1,b=n.__c.props!==p;if(n.__c.__H.__.some(function(_){if(_.__N){g=!0;var v=_.__[0];_.__=_.__N,_.__N=void 0,v!==_.__[0]&&(b=!0)}}),o){var s=o.call(this,p,i,c);return g?s||b:s}return!g||b};S.__f=!0;var o=S.shouldComponentUpdate,u=S.componentWillUpdate;S.componentWillUpdate=function(p,i,c){if(this.__e){var g=o;o=void 0,a(p,i,c),o=g}u&&u.call(this,p,i,c)},S.shouldComponentUpdate=a}return n.__N||n.__}function H(t,e){var r=$e(ge++,3);!E.__s&&Pt(r.__H,e)&&(r.__=t,r.u=e,S.__H.__h.push(r))}function I(t){return _e=5,Tt(function(){return{current:t}},[])}function Tt(t,e){var r=$e(ge++,7);return Pt(r.__H,e)&&(r.__=t(),r.__H=e,r.__h=t),r.__}function O(t,e){return _e=8,Tt(function(){return t},e)}function yr(){for(var t;t=Et.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(Ae),e.__h.some(Be),e.__h=[]}catch(r){e.__h=[],E.__e(r,t.__v)}}}E.__b=function(t){S=null,vt&&vt(t)},E.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),St&&St(t,e)},E.__r=function(t){xt&&xt(t),ge=0;var e=(S=t.__c).__H;e&&(We===S?(e.__h=[],S.__h=[],e.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})):(e.__h.some(Ae),e.__h.some(Be),e.__h=[],ge=0)),We=S},E.diffed=function(t){yt&&yt(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&(Et.push(e)!==1&&bt===E.requestAnimationFrame||((bt=E.requestAnimationFrame)||wr)(yr)),e.__H.__.some(function(r){r.u&&(r.__H=r.u,r.u=void 0)})),We=S=null},E.__c=function(t,e){e.some(function(r){try{r.__h.some(Ae),r.__h=r.__h.filter(function(n){return!n.__||Be(n)})}catch(n){e.some(function(a){a.__h&&(a.__h=[])}),e=[],E.__e(n,r.__v)}}),wt&&wt(t,e)},E.unmount=function(t){kt&&kt(t);var e,r=t.__c;r&&r.__H&&(r.__H.__.some(function(n){try{Ae(n)}catch(a){e=a}}),r.__H=void 0,e&&E.__e(e,r.__v))};var Ct=typeof requestAnimationFrame=="function";function wr(t){var e,r=function(){clearTimeout(n),Ct&&cancelAnimationFrame(e),setTimeout(t)},n=setTimeout(r,35);Ct&&(e=requestAnimationFrame(r))}function Ae(t){var e=S,r=t.__c;typeof r=="function"&&(t.__c=void 0,r()),S=e}function Be(t){var e=S;t.__c=t.__(),S=e}function Pt(t,e){return!t||t.length!==e.length||e.some(function(r,n){return r!==t[n]})}function Rt(t,e){return typeof e=="function"?e(t):e}var Ve=[{name:"\u9ED8\u8BA4\u7EB8\u5F20",bg:"#ede7da",text:"#3e3d3b",accent:"#e53935",barBg:"#fffaf0",barText:"#3a3835",border:"#d8d8d8",night:!1,dot:"rgba(250,245,235,0.9)"},{name:"\u6696\u9EC4",bg:"#f5eacc",text:"#3e3d3b",accent:"#e53935",barBg:"#fbf3dd",barText:"#3a3835",border:"#ded0aa",night:!1,dot:"rgba(245,234,204,0.9)"},{name:"\u62A4\u773C\u7EFF",bg:"#e6f2e6",text:"#2f3d2f",accent:"#d94a43",barBg:"#f1f9f1",barText:"#2f3d2f",border:"#c9dfc9",night:!1,dot:"rgba(230,242,230,0.9)"},{name:"\u6E05\u65B0\u84DD",bg:"#e4f1f5",text:"#2f3a3d",accent:"#d94a43",barBg:"#f1f9fb",barText:"#2f3a3d",border:"#c7dfe6",night:!1,dot:"rgba(228,241,245,0.9)"},{name:"\u6A31\u7C89",bg:"#f5e4e4",text:"#3e3d3b",accent:"#e53935",barBg:"#fbf0ef",barText:"#3a3835",border:"#e4caca",night:!1,dot:"rgba(245,228,228,0.9)"},{name:"\u7D20\u7070",bg:"#e0e0e0",text:"#333333",accent:"#e53935",barBg:"#eeeeee",barText:"#333333",border:"#cccccc",night:!1,dot:"rgba(224,224,224,0.9)"},{name:"\u591C\u95F4",bg:"#000000",text:"#adadad",accent:"#fe4d55",barBg:"#1b1b1b",barText:"#adadad",border:"#3a3a3a",night:!0,dot:"rgba(0,0,0,0.85)"}],je=['"Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", sans-serif','"PingFang SC", "SimSun", "Songti SC", "Noto Serif CJK SC", serif','"KaiTi", "Kaiti SC", "STKaiti", "KaiTi_GB2312", serif'],kr=["script","style","noscript","iframe","ins","nav","header","footer","aside","form","button","select",'[class*="ad-"]','[class*="advert"]','[class*="recommend"]','[class*="related"]','[class*="comment"]','[class*="pagination"]','[class*="breadcrumb"]'].join(`
`);function De(){return{name:"\u9ED8\u8BA4",theme:0,font:0,customFontName:"",customFontUrl:"",fontSize:18,readWidth:800,spacing:{letter:0,line:.8,paragraph:1},paragraphIndent:"\u3000\u3000",textFullJustify:!0,textBottomJustify:!0,hangingPunctuation:!1,bgAlpha:100,padding:{top:24,bottom:24,left:20,right:20,topBottomLinked:!1}}}function Sr(){return{enabled:!0,removeSelectors:kr,replaceRules:""}}function Cr(){return{url:"",username:"",password:"",remotePath:"legado-reader/settings.json"}}function Er(){return{styleIndex:0,readStyleIndex:0,shareLayout:!1,brightnessDay:100,brightnessNight:100,showFloatingButton:!0,purify:Sr(),autoReadSpeed:10,chineseConverter:0}}function ee(){return{readConfigs:[De()],prefs:Er(),webdav:Cr()}}function Lt(t){let e=t.prefs.styleIndex;return t.readConfigs[e]??t.readConfigs[0]??De()}function te(t){return JSON.parse(JSON.stringify(t))}var R=globalThis.browser??globalThis.chrome??void 0;function At(){return!!R?.runtime?.id}function me(t){return new Promise((e,r)=>{if(!R?.runtime?.sendMessage){r(new Error("extension runtime unavailable"));return}if(typeof globalThis.browser<"u"){try{let n=R.runtime.sendMessage(t);n&&typeof n.then=="function"?n.then(e).catch(r):e(n)}catch(n){r(n)}return}try{R.runtime.sendMessage(t,n=>{let a=R.runtime.lastError;a?r(new Error(a.message||String(a))):e(n)})}catch(n){r(n)}})}function re(t,e,r){return Math.min(Math.max(t,e),r)}function z(t){return(t||"").replace(/\s+/g," ").trim()}var Tr=["script","style","noscript","iframe","ins","svg","canvas","template","form","input","textarea","button","select","[hidden]",'[aria-hidden="true"]'],Pr=["#content","#chaptercontent","#chapter-content","#chapterContent","#htmlContent","#BookText","#nr1","#txtContent","#read-content",".content",".chapter-content",".chapter_content",".read-content",".article-content",".entry-content",".showtxt",".booktext",".novel-content",".txtnav","article","main",'[id*="content"]','[id*="chapter"]','[id*="read"]','[id*="txt"]','[class*="content"]','[class*="chapter"]','[class*="article"]','[class*="read"]','[class*="txt"]'],Rr=new Set(["P","DIV","SECTION","ARTICLE","LI","UL","OL","DL","DD","DT","H1","H2","H3","H4","H5","H6","BLOCKQUOTE","PRE","TR","TABLE","FIGURE","FIGCAPTION"]),Lr=/(上一章|上一页|前一章|前页|上页|prev(ious)?)/i,Ar=/(下一章|下一页|后一章|下页|next)/i,Dr=/(目录|章节目录|章节列表|返回目录|全部章节|目录列表)/i,Mr=/(第\s*[0-9零一二三四五六七八九十百千万两]+\s*[章节回卷]|chapter\s*\d+|^\d{1,5}\s*[.、])/i,Nr=/请收藏本站|请记住本书|最新网址|首发域名|手机用户请浏览|本章未完.{0,12}下一页|点击下一页继续阅读|加入书签|投推荐票|推荐票|月票|天才一秒记住|笔趣阁|全文字更新|无弹窗|免费阅读|最新章节.{0,8}(?:请|更新|地址)/,Ur=/^(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错)([\s·|｜/]+(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错))*$/;function W(t,e){try{return Array.from(t.querySelectorAll(e))}catch{return[]}}function Je(t,e){try{let r=new URL(t,e);return r.protocol!=="http:"&&r.protocol!=="https:"?"":(r.hash="",r.href)}catch{return""}}function Fr(t){return(t.removeSelectors||"").split(/\r?\n/).map(e=>e.trim()).filter(e=>e&&!e.startsWith("#"))}function Hr(t){let e=[];for(let r of(t||"").split(/\r?\n/)){let n=r.trim();if(!n||n.startsWith("#"))continue;let a=n.indexOf("=>");if(a<0)continue;let o=n.slice(0,a).trim(),u=n.slice(a+2).trim();if(o)try{e.push({pattern:new RegExp(o,"g"),replacement:u})}catch{}}return e}function Ir(t,e){let r=t;for(let n of e)n.pattern.lastIndex=0,r=r.replace(n.pattern,n.replacement);return z(r)}function Or(t,e){for(let r of Tr)W(t,r).forEach(n=>n.remove());if(e.enabled)for(let r of Fr(e))W(t,r).forEach(n=>n.remove());W(t,"*").forEach(r=>{let n=(r.getAttribute("style")||"").toLowerCase();/display\s*:\s*none|visibility\s*:\s*hidden/.test(n)&&r.remove()})}function Dt(t,e){let r=t.cloneNode(!0);return Or(r,e),r}function Mt(t){let e=z(t.textContent||"");if(!e)return 0;let r=0,n=W(t,"a");return n.forEach(a=>{r+=z(a.textContent||"").length}),e.length-r*2-n.length*12}function zr(t,e){let r=t.body||t.documentElement;if(!r)return null;let n=new Set,a=[];for(let i of Pr)for(let c of W(t,i))c===r||c===t.documentElement||n.has(c)||(n.add(c),a.push(c));let o=Dt(r,e),u=Mt(o),p=null;for(let i of a){let c=Dt(i,e),g=Mt(c);g>80&&(!p||g>p.score)&&(p={cleaned:c,score:g})}return p&&p.score>=u*.55?p.cleaned:o}function Wr(t){let e=t.ownerDocument,r=t.cloneNode(!0);W(r,"br").forEach(p=>{let i=p.ownerDocument||e;i&&p.replaceWith(i.createTextNode(`
`))});let n=[],a="",o=()=>{let p=a.replace(/[ \t\u00a0]+/g," ").trim();p&&n.push(p),a=""},u=p=>{if(p.nodeType===3){(p.textContent||"").split(/\r?\n/).forEach((s,_)=>{_>0&&o(),a+=s});return}if(p.nodeType!==1)return;let i=p,c=(i.tagName||"").toUpperCase();if(c==="BR"){o();return}let g=Rr.has(c);g&&o(),Array.from(i.childNodes||[]).forEach(u),g&&o()};return u(r),o(),n}function Br(t,e){let r=["h1",".chapter-title",".chapter_title",".read-title",".title h1","#chapter-title",".bookname h1",".bookname",".title"];for(let a of r)for(let o of W(t,a)){let u=z(o.textContent||"");if(u&&u.length<=80)return u}let n=e.split(/[_|｜\-—–]/)[0].trim();return n&&n.length<=60?n:e||"\u6B63\u6587"}function Ft(t,e){let r=[];for(let n of W(t,"a[href]")){let a=z(n.textContent||"");if(!a)continue;let o=Je(n.getAttribute("href")||"",e);o&&r.push({text:a,url:o,rel:(n.getAttribute("rel")||"").toLowerCase(),el:n})}return r}function Nt(t,e){if(t.length>24)return 0;let r=Lr.test(t),n=Ar.test(t);return e==="prev"&&(!r||n)||e==="next"&&(!n||r)?0:/章/.test(t)?3:/页/.test(t)?2:1}function $r(t,e){let r=Ft(t,e),n="",a=0,o="",u=0,p="";for(let i of r){let c=Nt(i.text,"prev");c>a&&(a=c,n=i.url);let g=Nt(i.text,"next");g>u&&(u=g,o=i.url),!p&&i.text.length<=16&&Dr.test(i.text)&&(p=i.url),!n&&i.rel.includes("prev")&&(n=i.url),!o&&i.rel.includes("next")&&(o=i.url)}return{prevUrl:n,nextUrl:o,catalogUrl:p}}function Ut(t){return!t||t.length>80?!1:Mr.test(t)}function Ht(t,e){let n=Ft(t,e).filter(i=>i.url!==e).filter(i=>Ut(i.text)),a=new Map;for(let i of n){let c=i.el.parentElement;if(!c)continue;let g=a.get(c)||[];g.push(i),a.set(c,g)}let o=[];for(let i of a.values())i.length>o.length&&(o=i);if(o.length<3&&(o=n),o.length<3){let i=["#list a",".chapter-list a",".listmain a",".catalog a",".mulu a",".volume a","dl a"],c=[];for(let g of i){for(let b of W(t,g)){let s=z(b.textContent||""),_=Je(b.getAttribute("href")||"",e);s&&_&&s.length<=80&&c.push({text:s,url:_,rel:"",el:b})}if(c.length>=3)break}c.length>=3&&(o=c)}let u=[],p=new Set;for(let i of o)p.has(i.url)||(p.add(i.url),u.push({title:i.text,url:i.url}));for(let i of W(t,"select option")){let c=z(i.textContent||""),g=i.getAttribute("value")||"",b=Je(g,e);!b||p.has(b)||!c||c.length>80||!Ut(c)&&!/^\d+$/.test(g)||(p.add(b),u.push({title:c,url:b}))}return u.slice(0,1e3)}function he(t,e,r){let n=z(t.title||""),a=Br(t,n),o=zr(t,r),u=o?Wr(o):[],p=r.enabled?Hr(r.replaceRules):[],i=[],c="";for(let _ of u){let v=z(_);v&&(r.enabled&&(v=Ir(v,p),!v||v.length<120&&Nr.test(v)||Ur.test(v))||(v===a||v===n)&&i.length<2||v!==c&&(c=v,i.push(v)))}let g=$r(t,e),b=Ht(t,e),s="";try{s=new URL(e).host}catch{}return{url:e,host:s,pageTitle:n,chapterTitle:a,paragraphs:i,prevUrl:g.prevUrl,nextUrl:g.nextUrl,catalogUrl:g.catalogUrl,catalogLinks:b}}function It(t,e){return Ht(t,e)}var be="legado.progress.v1";async function zt(){try{if(R?.storage?.local)return(await R.storage.local.get(be))?.[be]||{};if(typeof localStorage<"u"){let t=localStorage.getItem(be);if(t)return JSON.parse(t)}}catch(t){console.warn("[progress] load failed",t)}return{}}async function Wt(t){return(await zt())[t]}async function Bt(t,e){try{let r=await zt();r[t]=e;let n=Object.entries(r);n.length>300?(n.sort((a,o)=>(o[1].updatedAt||0)-(a[1].updatedAt||0)),await Ot(Object.fromEntries(n.slice(0,300)))):await Ot(r)}catch(r){console.warn("[progress] save failed",r)}}async function Ot(t){R?.storage?.local?await R.storage.local.set({[be]:t}):typeof localStorage<"u"&&localStorage.setItem(be,JSON.stringify(t))}var G="legado.settings.v2",Ke=()=>!!R?.storage?.local;function ne(t,e){if(Array.isArray(t))return Array.isArray(e)?t.length>0&&t[0]&&typeof t[0]=="object"&&!Array.isArray(t[0])?e.map(r=>ne(t[0],r)):e:t;if(t&&typeof t=="object"){if(!e||typeof e!="object")return t;let r={...t};for(let[n,a]of Object.entries(e)){let o=t[n];r[n]=o&&typeof o=="object"&&!Array.isArray(o)?ne(o,a):a}return r}return e===void 0?t:e}async function $t(){let t=ee();try{if(Ke()){let r=(await R.storage.local.get(G))?.[G];if(r)return ne(t,r)}else if(typeof localStorage<"u"){let e=localStorage.getItem(G);if(e)return ne(t,JSON.parse(e))}}catch(e){console.warn("[settings] load failed, fallback to defaults",e)}return t}var ve=new Set;function Vt(t){return ve.add(t),()=>ve.delete(t)}function Vr(t){ve.forEach(e=>e(t))}async function ie(t){let e=te(t);try{Ke()?await R.storage.local.set({[G]:e}):typeof localStorage<"u"&&localStorage.setItem(G,JSON.stringify(e))}catch(r){console.error("[settings] save failed",r)}Vr(e)}async function jt(t){let e=ne(ee(),t);return await ie(e),e}Ke()?R.storage.onChanged.addListener((t,e)=>{if(e!=="local"||!t[G])return;let r=ne(ee(),t[G].newValue);ve.forEach(n=>n(r))}):typeof window<"u"&&window.addEventListener("storage",t=>{if(!(t.key!==G||!t.newValue))try{let e=ne(ee(),JSON.parse(t.newValue));ve.forEach(r=>r(e))}catch{}});var jr=0;function l(t,e,r,n,a,o){e||(e={});var u,p,i=e;if("ref"in i)for(p in i={},e)p=="ref"?u=e[p]:i[p]=e[p];var c={type:t,props:i,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--jr,__i:-1,__u:0,__source:a,__self:o};if(typeof t=="function"&&(u=t.defaultProps))for(p in u)i[p]===void 0&&(i[p]=u[p]);return w.vnode&&w.vnode(c),c}function Jt({links:t,currentUrl:e,loading:r,onSelect:n,onClose:a}){let o=I(null);return H(()=>{o.current?.querySelector(".lr-catalog-current")?.scrollIntoView({block:"center"})},[t]),l("div",{class:"lr-mask",onClick:a,children:l("aside",{class:"lr-drawer lr-catalog-drawer",onClick:u=>u.stopPropagation(),children:[l("div",{class:"lr-drawer-head",children:[l("h3",{children:"\u76EE\u5F55"}),l("span",{class:"lr-drawer-count",children:t.length?`${t.length} \u7AE0`:""}),l("button",{class:"lr-icon-btn",onClick:a,"aria-label":"\u5173\u95ED\u76EE\u5F55",children:"\xD7"})]}),l("div",{class:"lr-catalog-list",ref:o,children:[r&&l("div",{class:"lr-drawer-empty",children:"\u6B63\u5728\u83B7\u53D6\u76EE\u5F55\u2026"}),!r&&t.length===0&&l("div",{class:"lr-drawer-empty",children:"\u672A\u8BC6\u522B\u5230\u76EE\u5F55\u94FE\u63A5\u3002\u53EF\u5148\u6253\u5F00\u7F51\u7AD9\u81EA\u5E26\u7684\u300C\u76EE\u5F55\u300D\u9875\uFF0C\u518D\u70B9\u51FB\u60AC\u6D6E\u6309\u94AE\u8FDB\u5165\u9605\u8BFB\u5668\u3002"}),t.map((u,p)=>l("button",{class:`lr-catalog-item ${u.url===e?"lr-catalog-current":""}`,onClick:()=>n(u.url),title:u.title,children:[l("span",{class:"lr-catalog-index",children:p+1}),l("span",{class:"lr-catalog-title",children:u.title})]},`${u.url}-${p}`))]})]})})}function xe({label:t,value:e,onMinus:r,onPlus:n}){return l("div",{class:"lr-setting-row",children:[l("span",{class:"lr-setting-label",children:t}),l("div",{class:"lr-stepper",children:[l("button",{class:"lr-icon-btn lr-step-btn",onClick:r,"aria-label":`${t}\u51CF\u5C11`,children:"\u2212"}),l("span",{class:"lr-step-value",children:e}),l("button",{class:"lr-icon-btn lr-step-btn",onClick:n,"aria-label":`${t}\u589E\u52A0`,children:"+"})]})]})}function Xe({label:t,checked:e,onChange:r}){return l("label",{class:"lr-toggle-row",children:[l("span",{children:t}),l("input",{type:"checkbox",checked:e,onChange:n=>r(n.target.checked)})]})}function Kt({settings:t,config:e,onConfig:r,onPrefs:n,onWebDav:a,onApplyPurify:o,onWebDavAction:u,webdavBusy:p,webdavStatus:i,onClose:c}){let g=t.prefs,b=e.theme===6,s=b?g.brightnessNight:g.brightnessDay,_=Math.max(640,Math.min(1400,window.innerWidth-60)),v=m=>{n(x=>{b?x.brightnessNight=m:x.brightnessDay=m})},T=m=>{n(x=>{x.purify={...x.purify,...m}})};return l("div",{class:"lr-mask lr-settings-mask",onClick:c,children:l("aside",{class:"lr-drawer lr-settings-drawer",onClick:m=>m.stopPropagation(),children:[l("div",{class:"lr-drawer-head",children:[l("h3",{children:"\u9605\u8BFB\u8BBE\u7F6E"}),l("button",{class:"lr-icon-btn",onClick:c,"aria-label":"\u5173\u95ED\u8BBE\u7F6E",children:"\xD7"})]}),l("div",{class:"lr-settings-body",children:[l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"\u9605\u8BFB\u4E3B\u9898"}),l("div",{class:"lr-theme-dots",children:[0,1,2,3,4,5,6].map(m=>l("button",{class:`lr-theme-dot ${e.theme===m?"selected":""}`,style:{background:m===6?"#111":["#faf5eb","#f5eacc","#e6f2e6","#e4f1f5","#f5e4e4","#e0e0e0"][m]},title:["\u9ED8\u8BA4\u7EB8\u5F20","\u6696\u9EC4","\u62A4\u773C\u7EFF","\u6E05\u65B0\u84DD","\u6A31\u7C89","\u7D20\u7070","\u591C\u95F4"][m],onClick:()=>r({theme:m})},m))})]}),l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"\u6B63\u6587\u5B57\u4F53"}),l("div",{class:"lr-font-chips",children:[["\u96C5\u9ED1","\u5B8B\u4F53","\u6977\u4E66"].map((m,x)=>l("button",{class:e.font===x?"selected":"",onClick:()=>r({font:x}),children:m},m)),l("button",{class:e.font===-1?"selected":"",onClick:()=>r({font:-1}),children:"\u81EA\u5B9A\u4E49"})]}),e.font===-1&&l("div",{class:"lr-custom-font",children:[l("input",{type:"text",placeholder:"\u5B57\u4F53\u540D\u79F0\uFF0C\u5982 LXGW WenKai",value:e.customFontName,onInput:m=>r({customFontName:m.target.value})}),l("input",{type:"url",placeholder:"\u53EF\u9009\uFF1A\u5B57\u4F53 URL\uFF08https://\u2026\uFF09",value:e.customFontUrl,onInput:m=>r({customFontUrl:m.target.value})})]})]}),l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"\u6392\u7248"}),l(xe,{label:"\u5B57\u4F53\u5927\u5C0F",value:`${e.fontSize}px`,onMinus:()=>r({fontSize:re(e.fontSize-2,12,48)}),onPlus:()=>r({fontSize:re(e.fontSize+2,12,48)})}),l(xe,{label:"\u5B57\u8DDD",value:e.spacing.letter.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,letter:Number((e.spacing.letter-.01).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,letter:Number((e.spacing.letter+.01).toFixed(2))}})}),l(xe,{label:"\u884C\u8DDD",value:e.spacing.line.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,line:Number((e.spacing.line-.1).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,line:Number((e.spacing.line+.1).toFixed(2))}})}),l(xe,{label:"\u6BB5\u8DDD",value:e.spacing.paragraph.toFixed(2),onMinus:()=>r({spacing:{...e.spacing,paragraph:Number((e.spacing.paragraph-.1).toFixed(2))}}),onPlus:()=>r({spacing:{...e.spacing,paragraph:Number((e.spacing.paragraph+.1).toFixed(2))}})}),l(xe,{label:"\u9875\u9762\u5BBD\u5EA6",value:`${e.readWidth}px`,onMinus:()=>r({readWidth:re(e.readWidth-160,640,_)}),onPlus:()=>r({readWidth:re(e.readWidth+160,640,_)})}),l(Xe,{label:"\u4E24\u7AEF\u5BF9\u9F50",checked:e.textFullJustify,onChange:m=>r({textFullJustify:m})}),l("div",{class:"lr-setting-row",children:[l("span",{class:"lr-setting-label",children:"\u4EAE\u5EA6"}),l("input",{type:"range",min:"20",max:"100",value:s,onInput:m=>v(Number(m.target.value))}),l("span",{class:"lr-step-value",children:[s,"%"]})]})]}),l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"\u6B63\u6587\u51C0\u5316"}),l(Xe,{label:"\u542F\u7528\u51C0\u5316\uFF08\u53BB\u5E7F\u544A/\u7AD9\u70B9\u566A\u58F0\uFF09",checked:g.purify.enabled,onChange:m=>T({enabled:m})}),l("div",{class:"lr-field-label",children:"\u79FB\u9664\u9009\u62E9\u5668\uFF08\u6BCF\u884C\u4E00\u4E2A CSS \u9009\u62E9\u5668\uFF09"}),l("textarea",{class:"lr-textarea",rows:4,value:g.purify.removeSelectors,onInput:m=>T({removeSelectors:m.target.value})}),l("div",{class:"lr-field-label",children:"\u81EA\u5B9A\u4E49\u66FF\u6362\u89C4\u5219\uFF08\u6BCF\u884C\u4E00\u6761\uFF1A\u6B63\u5219=>\u66FF\u6362\u6587\u672C\uFF0C\u4F8B\u5982\uFF1A\u4ECA\u5929.{0,4}\u66F4\u65B0=>\uFF09"}),l("textarea",{class:"lr-textarea",rows:3,placeholder:`\u5E7F\u544A\u8BCD=>
\u7B2C\\d+\u7AE0.*\u5E7F\u544A=>`,value:g.purify.replaceRules,onInput:m=>T({replaceRules:m.target.value})}),l("div",{class:"lr-btn-row",children:[l("button",{class:"lr-btn lr-btn-primary",onClick:o,children:"\u5E94\u7528\u51C0\u5316\u89C4\u5219"}),l(Xe,{label:"\u663E\u793A\u7F51\u9875\u60AC\u6D6E\u5165\u53E3",checked:g.showFloatingButton,onChange:m=>n(x=>{x.showFloatingButton=m})})]})]}),l("section",{class:"lr-setting-group",children:[l("div",{class:"lr-group-title",children:"WebDAV \u8BBE\u7F6E\u5907\u4EFD / \u6062\u590D"}),l("div",{class:"lr-field-label",children:"WebDAV \u5730\u5740\uFF08\u5982 https://dav.example.com \uFF09"}),l("input",{class:"lr-input",type:"url","aria-label":"WebDAV \u5730\u5740",placeholder:"https://dav.example.com ",value:t.webdav.url,onInput:m=>a({url:m.target.value})}),l("div",{class:"lr-two-cols",children:[l("div",{children:[l("div",{class:"lr-field-label",children:"\u8D26\u53F7"}),l("input",{class:"lr-input",type:"text","aria-label":"WebDAV \u8D26\u53F7",value:t.webdav.username,onInput:m=>a({username:m.target.value})})]}),l("div",{children:[l("div",{class:"lr-field-label",children:"\u5BC6\u7801 / \u5E94\u7528\u5BC6\u7801"}),l("input",{class:"lr-input",type:"password","aria-label":"WebDAV \u5BC6\u7801",value:t.webdav.password,onInput:m=>a({password:m.target.value})})]})]}),l("div",{class:"lr-field-label",children:"\u8FDC\u7A0B\u8DEF\u5F84\uFF08\u6587\u4EF6\uFF09"}),l("input",{class:"lr-input",type:"text","aria-label":"WebDAV \u8FDC\u7A0B\u8DEF\u5F84",value:t.webdav.remotePath,onInput:m=>a({remotePath:m.target.value})}),l("div",{class:"lr-btn-row",children:[l("button",{class:"lr-btn",disabled:p,onClick:()=>u("test"),children:"\u6D4B\u8BD5\u8FDE\u63A5"}),l("button",{class:"lr-btn lr-btn-primary",disabled:p,onClick:()=>u("upload"),children:"\u4E0A\u4F20\u8BBE\u7F6E"}),l("button",{class:"lr-btn",disabled:p,onClick:()=>u("download"),children:"\u6062\u590D\u8BBE\u7F6E"})]}),i&&l("div",{class:"lr-webdav-status",children:i})]}),l("button",{class:"lr-btn",onClick:()=>r(De()),children:"\u6062\u590D\u9ED8\u8BA4\u6392\u7248"}),l("p",{class:"lr-settings-note",children:"\u6240\u6709\u8BBE\u7F6E\u4FEE\u6539\u540E\u7ACB\u5373\u751F\u6548\u5E76\u81EA\u52A8\u4FDD\u5B58\u5230 chrome.storage.local\uFF0C\u4E0B\u6B21\u8FDB\u5165\u9605\u8BFB\u6A21\u5F0F\u65F6\u81EA\u52A8\u5E94\u7528\u3002"})]})]})})}var Ge="legadoReader.autoOpen";async function Ye(t){if(At())try{let e=await me({type:"FETCH_HTML",url:t});if(e?.ok&&e.html||e&&!e.ok)return e}catch(e){console.warn("[legado-reader] background fetch failed, trying direct fetch",e)}try{let e=await fetch(t,{credentials:"include"});return e.ok?{ok:!0,html:await e.text(),finalUrl:e.url,status:e.status}:{ok:!1,status:e.status,error:`HTTP ${e.status}`}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}function Xt(){let[t,e]=A(ee()),[r,n]=A(!1),[a,o]=A(!1),[u,p]=A(!1),[i,c]=A(null),[g,b]=A(!1),[s,_]=A(!1),[v,T]=A([]),[m,x]=A(!1),[y,P]=A(!1),[$,F]=A(""),[Y,ye]=A(!1),[oe,ae]=A(!1),[M,D]=A(""),ce=I(null),L=I(t),N=I(null),Me=I(!1),se=I(null),ue=I(null),qt=I(0);L.current=t,N.current=i,Me.current=a;let C=Lt(t),V=Ve[C.theme]??Ve[0],Qt=(100-(V.night?t.prefs.brightnessNight:t.prefs.brightnessDay))/100*.72,q=O(d=>{F(d),ue.current&&window.clearTimeout(ue.current),ue.current=window.setTimeout(()=>F(""),2400)},[]),Q=O(d=>{N.current=d,c(d),T(d.catalogLinks)},[]),j=O(()=>{let d=N.current,f=ce.current;if(!d||!f)return;let h=Math.max(1,f.scrollHeight-f.clientHeight);Bt(d.url,{scrollTop:f.scrollTop,scrollRatio:re(f.scrollTop/h,0,1),updatedAt:Date.now(),chapterTitle:d.chapterTitle})},[]),le=O(async d=>{try{let f=await Wt(d);if(!f)return;requestAnimationFrame(()=>{let h=ce.current;!h||!N.current||N.current.url!==d||(h.scrollTop=f.scrollRatio>0?Math.round(f.scrollRatio*Math.max(0,h.scrollHeight-h.clientHeight)):f.scrollTop)})}catch{}},[]),pe=O(()=>{let d=he(document,location.href,L.current.prefs.purify);Q(d),o(!0),p(!0),_(!1),P(!1),le(d.url)},[Q,le]),de=O(()=>{j(),o(!1),p(!1),_(!1),P(!1)},[j]),qe=O(async(d=L.current.prefs.purify)=>{let f=N.current;if(!f)return;if(f.url===location.href){let k=he(document,location.href,d);Q(k),q("\u5DF2\u91CD\u65B0\u51C0\u5316\u5F53\u524D\u9875");return}let h=await Ye(f.url);if(h.ok&&h.html){let k=new DOMParser().parseFromString(h.html,"text/html"),U=he(k,h.finalUrl||f.url,d);if(U.paragraphs.length>0){Q(U),q("\u5DF2\u91CD\u65B0\u51C0\u5316\u5F53\u524D\u7AE0");return}}q("\u91CD\u65B0\u51C0\u5316\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")},[Q,q]),J=O(async d=>{if(!d)return;let f=N.current;if(f&&f.url===d)return;j(),b(!0),_(!1);let h=await Ye(d);if(h.ok&&h.html){let k=new DOMParser().parseFromString(h.html,"text/html"),U=he(k,h.finalUrl||d,L.current.prefs.purify);if(U.paragraphs.length>0){Q(U),p(!0),b(!1),le(U.url);return}}b(!1);try{sessionStorage.setItem(Ge,"1")}catch{}location.href=d},[Q,j,le]),Qe=O(()=>{Me.current?de():pe()},[de,pe]);H(()=>{let d=!1;$t().then(h=>{if(d)return;L.current=h,e(h),n(!0),ye((document.body?.innerText||"").trim().length>150);let k=!1;try{k=sessionStorage.getItem(Ge)==="1",k&&sessionStorage.removeItem(Ge)}catch{}k&&pe()});let f=Vt(h=>{d||(L.current=h,e(h))});return()=>{d=!0,f()}},[pe]),H(()=>{let d=()=>Qe();return window.addEventListener("legado-reader-toggle",d),()=>window.removeEventListener("legado-reader-toggle",d)},[Qe]),H(()=>{let d=()=>{document.visibilityState==="hidden"&&j()},f=()=>j();return document.addEventListener("visibilitychange",d),window.addEventListener("pagehide",f),()=>{document.removeEventListener("visibilitychange",d),window.removeEventListener("pagehide",f),se.current&&window.clearTimeout(se.current),ue.current&&window.clearTimeout(ue.current)}},[j]),H(()=>{if(!a)return;let d=document.documentElement.style.overflow;return document.documentElement.style.overflow="hidden",()=>{document.documentElement.style.overflow=d}},[a]),H(()=>{if(!a||!i)return;let d=requestAnimationFrame(()=>{le(i.url)});return()=>cancelAnimationFrame(d)},[a,i?.url,le]),H(()=>{if(C.font!==-1||!C.customFontUrl||typeof FontFace!="function")return;let d=C.customFontName||"LegadoCustom";try{let f=new FontFace(d,`url("${C.customFontUrl}")`);document.fonts.add(f),f.load().catch(h=>console.warn("[legado-reader] custom font load failed",h))}catch(f){console.warn("[legado-reader] custom font error",f)}},[C.font,C.customFontName,C.customFontUrl]),H(()=>{let d=f=>{if(!Me.current)return;let h=f.target;if(!(h&&/INPUT|TEXTAREA|SELECT/.test(h.tagName))){if(f.key==="Escape")y?P(!1):s?_(!1):de();else if(f.key==="ArrowLeft"){let k=N.current;k?.prevUrl&&(f.preventDefault(),J(k.prevUrl))}else if(f.key==="ArrowRight"){let k=N.current;k?.nextUrl&&(f.preventDefault(),J(k.nextUrl))}}};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[s,de,J,y]);let Zt=()=>{se.current&&window.clearTimeout(se.current),se.current=window.setTimeout(()=>{se.current=null,j()},420)},er=()=>{let d=ce.current;if(d){let f=Math.max(1,d.scrollHeight-d.clientHeight);qt.current=Math.round(d.scrollTop/f*100)}Zt()},Ze=d=>{let f=ce.current;f&&f.scrollBy({top:d*Math.max(120,f.clientHeight*.86),behavior:"smooth"})},tr=d=>{if(d.target.closest("button, a, input, textarea, select, label"))return;let h=d.currentTarget.getBoundingClientRect(),k=(d.clientX-h.left)/Math.max(1,h.width);k<1/3?Ze(-1):k>2/3?Ze(1):p(U=>!U)},et=async()=>{_(!0),x(!0);let d=N.current?.catalogLinks?.length?N.current.catalogLinks:[],f=N.current?.catalogUrl;if(d.length<3&&f){let h=await Ye(f);if(h.ok&&h.html){let k=new DOMParser().parseFromString(h.html,"text/html"),U=It(k,h.finalUrl||f);U.length>0&&(d=U)}}T(d),x(!1)},rr=d=>{let f=te(L.current),h=f.prefs.styleIndex;f.readConfigs[h]={...f.readConfigs[h],...d},L.current=f,e(f),ie(f)},nr=d=>{let f=te(L.current);d(f.prefs),L.current=f,e(f),ie(f)},or=d=>{let f=te(L.current);f.webdav={...f.webdav,...d},L.current=f,e(f),ie(f)},ar=()=>{let d=te(L.current);d.prefs.purify.enabled=!d.prefs.purify.enabled,L.current=d,e(d),ie(d),q(d.prefs.purify.enabled?"\u51C0\u5316\u5DF2\u5F00\u542F":"\u51C0\u5316\u5DF2\u5173\u95ED"),qe(d.prefs.purify)},sr=async d=>{ae(!0),D(d==="test"?"\u6B63\u5728\u6D4B\u8BD5\u8FDE\u63A5\u2026":d==="upload"?"\u6B63\u5728\u4E0A\u4F20\u8BBE\u7F6E\u2026":"\u6B63\u5728\u6062\u590D\u8BBE\u7F6E\u2026");try{let f=L.current,h;if(d==="upload"?h=await me({type:"WEBDAV_UPLOAD",config:f.webdav,settings:f}):d==="download"?h=await me({type:"WEBDAV_DOWNLOAD",config:f.webdav}):h=await me({type:"WEBDAV_TEST",config:f.webdav}),!h?.ok){D(`\u5931\u8D25\uFF1A${h?.error||"\u672A\u77E5\u9519\u8BEF"}`);return}if(d==="download"&&h.settings){let k=await jt(h.settings);L.current=k,e(k),D("\u5DF2\u4ECE WebDAV \u6062\u590D\u8BBE\u7F6E\u5E76\u4FDD\u5B58"),q("\u5DF2\u6062\u590D WebDAV \u8BBE\u7F6E")}else d==="test"?D(`\u8FDE\u63A5\u6210\u529F\uFF08HTTP ${h.status}\uFF09`):(D(`\u4E0A\u4F20\u6210\u529F\uFF08HTTP ${h.status}\uFF09`),q("\u8BBE\u7F6E\u5DF2\u4E0A\u4F20\u5230 WebDAV"))}catch(f){D(`\u5931\u8D25\uFF1A${f instanceof Error?f.message:String(f)}`)}finally{ae(!1)}},lr=C.font===-1?`"${C.customFontName||"LegadoCustom"}", "Microsoft YaHei", sans-serif`:je[C.font]||je[0],ir={"--lr-bg":V.bg,"--lr-text":V.text,"--lr-accent":V.accent,"--lr-bar-bg":V.barBg,"--lr-bar-text":V.barText,"--lr-border":V.border,"--lr-font-size":`${C.fontSize}px`,"--lr-font-family":lr,"--lr-letter-spacing":`${C.spacing.letter}em`,"--lr-line-height":String(1+C.spacing.line),"--lr-para-margin":`${C.spacing.paragraph}em`,"--lr-read-width":`${C.readWidth}px`,"--lr-text-align":C.textFullJustify?"justify":"left"},cr=r&&t.prefs.showFloatingButton&&Y&&!a;return l(X,{children:[cr&&l("button",{class:"lr-float",title:"\u8FDB\u5165 Legado \u9605\u8BFB\u6A21\u5F0F","aria-label":"\u8FDB\u5165 Legado \u9605\u8BFB\u6A21\u5F0F",onMouseDown:d=>d.stopPropagation(),onClick:d=>{d.preventDefault(),d.stopPropagation(),pe()},children:l("span",{class:"lr-float-mark",children:"\u9605"})}),a&&l("div",{class:`lr-overlay ${V.night?"lr-night":"lr-day"} ${u?"lr-menu-open":""}`,style:ir,children:[l("div",{class:"lr-brightness",style:{opacity:Qt}}),l("header",{class:`lr-topbar ${u?"open":""}`,children:[l("button",{class:"lr-bar-btn lr-ghost",onClick:de,children:"\u2190 \u9000\u51FA"}),l("div",{class:"lr-bar-title",children:[l("strong",{children:i?.chapterTitle||"\u9605\u8BFB\u6A21\u5F0F"}),l("span",{children:i?.host||location.host})]}),l("div",{class:"lr-bar-actions",children:[l("button",{class:`lr-bar-btn ${t.prefs.purify.enabled?"lr-active":""}`,onClick:ar,title:"\u5207\u6362\u6B63\u6587\u51C0\u5316",children:["\u51C0\u5316",t.prefs.purify.enabled?"\xB7\u5F00":"\xB7\u5173"]}),l("button",{class:"lr-bar-btn",onClick:()=>{et()},children:"\u76EE\u5F55"}),l("button",{class:"lr-bar-btn",onClick:()=>P(!0),children:"\u8BBE\u7F6E"})]})]}),l("main",{class:"lr-main",ref:ce,onScroll:er,onClick:tr,children:g?l("div",{class:"lr-loading",children:"\u6B63\u5728\u52A0\u8F7D\u7AE0\u8282\u2026"}):i?l("article",{class:"lr-article",children:[l("h1",{class:"lr-title",children:i.chapterTitle}),i.paragraphs.length===0?l("div",{class:"lr-empty",children:"\u672A\u8BC6\u522B\u5230\u6B63\u6587\u3002\u8BF7\u786E\u8BA4\u5F53\u524D\u9875\u9762\u662F\u5C0F\u8BF4\u7AE0\u8282\u9875\uFF0C\u6216\u5728\u8BBE\u7F6E\u91CC\u8C03\u6574\u51C0\u5316\u9009\u62E9\u5668\u3002"}):i.paragraphs.map((d,f)=>l("p",{class:"lr-para",children:C.paragraphIndent?C.paragraphIndent+d:d},f)),l("div",{class:"lr-end-mark",children:"\xB7 \u672C\u7AE0\u5B8C \xB7"}),l("div",{class:"lr-chapter-nav",children:[l("button",{class:"lr-btn",disabled:!i.prevUrl,onClick:()=>{J(i.prevUrl)},children:"\u4E0A\u4E00\u7AE0"}),l("button",{class:"lr-btn",disabled:!i.nextUrl,onClick:()=>{J(i.nextUrl)},children:"\u4E0B\u4E00\u7AE0"})]})]}):null}),l("footer",{class:`lr-bottombar ${u?"open":""}`,children:[l("button",{class:"lr-bar-btn",disabled:!i?.prevUrl,onClick:()=>i?.prevUrl&&void J(i.prevUrl),children:"\u4E0A\u4E00\u7AE0"}),l("div",{class:"lr-bottom-title",children:i?.chapterTitle||""}),l("button",{class:"lr-bar-btn",disabled:!i?.nextUrl,onClick:()=>i?.nextUrl&&void J(i.nextUrl),children:"\u4E0B\u4E00\u7AE0"}),l("button",{class:"lr-bar-btn lr-bottom-extra",onClick:()=>{et()},children:"\u76EE\u5F55"}),l("button",{class:"lr-bar-btn lr-bottom-extra",onClick:()=>P(!0),children:"\u8BBE\u7F6E"})]}),s&&l(Jt,{links:v,currentUrl:i?.url||"",loading:m,onSelect:d=>{_(!1),J(d)},onClose:()=>_(!1)}),y&&l(Kt,{settings:t,config:C,onConfig:rr,onPrefs:nr,onWebDav:or,onApplyPurify:()=>{qe()},onWebDavAction:d=>{sr(d)},webdavBusy:oe,webdavStatus:M,onClose:()=>P(!1)}),$&&l("div",{class:"lr-toast",children:$})]})]})}var Gt="legado-reader-root";function Yt(){if(document.getElementById(Gt)||window.top!==window.self||!/^https?:$/.test(location.protocol))return;let t=document.createElement("div");t.id=Gt,t.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646;";let e=t.attachShadow({mode:"open"}),r=document.createElement("style");r.textContent=ht,e.appendChild(r);let n=document.createElement("div");n.className="lr-root",e.appendChild(n),document.documentElement.appendChild(t),mt(l(Xt,{}),n)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Yt,{once:!0}):Yt();R?.runtime?.onMessage?.addListener((t,e,r)=>{if(t?.type==="LEGADO_TOGGLE_READER"){window.dispatchEvent(new CustomEvent("legado-reader-toggle"));try{r?.({ok:!0})}catch{}return!1}return!1});})();
