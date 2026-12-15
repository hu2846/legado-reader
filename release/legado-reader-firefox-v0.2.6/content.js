"use strict";(()=>{var Hn=Object.create;var Qt=Object.defineProperty;var On=Object.getOwnPropertyDescriptor;var Bn=Object.getOwnPropertyNames;var Wn=Object.getPrototypeOf,Fn=Object.prototype.hasOwnProperty;var yt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(r){throw t=0,r}};var $n=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Bn(t))!Fn.call(e,a)&&a!==r&&Qt(e,a,{get:()=>t[a],enumerable:!(n=On(t,a))||n.enumerable});return e};var Gn=(e,t,r)=>(r=e!=null?Hn(Wn(e)):{},$n(t||!e||!e.__esModule?Qt(r,"default",{value:e,enumerable:!0}):r,e));var Dr=yt((Ki,Lt)=>{function Lr(e,t){if(t&&t.documentElement)e=t,t=arguments[2];else if(!e||!e.documentElement)throw new Error("First argument to Readability constructor should be a document object.");if(t=t||{},this._doc=e,this._docJSDOMParser=this._doc.firstChild.__JSDOMParser__,this._articleTitle=null,this._articleByline=null,this._articleDir=null,this._articleSiteName=null,this._attempts=[],this._metadata={},this._debug=!!t.debug,this._maxElemsToParse=t.maxElemsToParse||this.DEFAULT_MAX_ELEMS_TO_PARSE,this._nbTopCandidates=t.nbTopCandidates||this.DEFAULT_N_TOP_CANDIDATES,this._charThreshold=t.charThreshold||this.DEFAULT_CHAR_THRESHOLD,this._classesToPreserve=this.CLASSES_TO_PRESERVE.concat(t.classesToPreserve||[]),this._keepClasses=!!t.keepClasses,this._serializer=t.serializer||function(r){return r.innerHTML},this._disableJSONLD=!!t.disableJSONLD,this._allowedVideoRegex=t.allowedVideoRegex||this.REGEXPS.videos,this._linkDensityModifier=t.linkDensityModifier||0,this._flags=this.FLAG_STRIP_UNLIKELYS|this.FLAG_WEIGHT_CLASSES|this.FLAG_CLEAN_CONDITIONALLY,this._debug){let r=function(n){if(n.nodeType==n.TEXT_NODE)return`${n.nodeName} ("${n.textContent}")`;let a=Array.from(n.attributes||[],function(i){return`${i.name}="${i.value}"`}).join(" ");return`<${n.localName} ${a}>`};this.log=function(){if(typeof console<"u"){let a=Array.from(arguments,i=>i&&i.nodeType==this.ELEMENT_NODE?r(i):i);a.unshift("Reader: (Readability)"),console.log(...a)}else if(typeof dump<"u"){var n=Array.prototype.map.call(arguments,function(a){return a&&a.nodeName?r(a):a}).join(" ");dump("Reader: (Readability) "+n+`
`)}}}else this.log=function(){}}Lr.prototype={FLAG_STRIP_UNLIKELYS:1,FLAG_WEIGHT_CLASSES:2,FLAG_CLEAN_CONDITIONALLY:4,ELEMENT_NODE:1,TEXT_NODE:3,DEFAULT_MAX_ELEMS_TO_PARSE:0,DEFAULT_N_TOP_CANDIDATES:5,DEFAULT_TAGS_TO_SCORE:"section,h2,h3,h4,h5,h6,p,td,pre".toUpperCase().split(","),DEFAULT_CHAR_THRESHOLD:500,REGEXPS:{unlikelyCandidates:/-ad-|ai2html|banner|breadcrumbs|combx|comment|community|cover-wrap|disqus|extra|footer|gdpr|header|legends|menu|related|remark|replies|rss|shoutbox|sidebar|skyscraper|social|sponsor|supplemental|ad-break|agegate|pagination|pager|popup|yom-remote/i,okMaybeItsACandidate:/and|article|body|column|content|main|shadow/i,positive:/article|body|content|entry|hentry|h-entry|main|page|pagination|post|text|blog|story/i,negative:/-ad-|hidden|^hid$| hid$| hid |^hid |banner|combx|comment|com-|contact|footer|gdpr|masthead|media|meta|outbrain|promo|related|scroll|share|shoutbox|sidebar|skyscraper|sponsor|shopping|tags|widget/i,extraneous:/print|archive|comment|discuss|e[\-]?mail|share|reply|all|login|sign|single|utility/i,byline:/byline|author|dateline|writtenby|p-author/i,replaceFonts:/<(\/?)font[^>]*>/gi,normalize:/\s{2,}/g,videos:/\/\/(www\.)?((dailymotion|youtube|youtube-nocookie|player\.vimeo|v\.qq)\.com|(archive|upload\.wikimedia)\.org|player\.twitch\.tv)/i,shareElements:/(\b|_)(share|sharedaddy)(\b|_)/i,nextLink:/(next|weiter|continue|>([^\|]|$)|»([^\|]|$))/i,prevLink:/(prev|earl|old|new|<|«)/i,tokenize:/\W+/g,whitespace:/^\s*$/,hasContent:/\S$/,hashUrl:/^#.+/,srcsetUrl:/(\S+)(\s+[\d.]+[xw])?(\s*(?:,|$))/g,b64DataUrl:/^data:\s*([^\s;,]+)\s*;\s*base64\s*,/i,commas:/\u002C|\u060C|\uFE50|\uFE10|\uFE11|\u2E41|\u2E34|\u2E32|\uFF0C/g,jsonLdArticleTypes:/^Article|AdvertiserContentArticle|NewsArticle|AnalysisNewsArticle|AskPublicNewsArticle|BackgroundNewsArticle|OpinionNewsArticle|ReportageNewsArticle|ReviewNewsArticle|Report|SatiricalArticle|ScholarlyArticle|MedicalScholarlyArticle|SocialMediaPosting|BlogPosting|LiveBlogPosting|DiscussionForumPosting|TechArticle|APIReference$/,adWords:/^(ad(vertising|vertisement)?|pub(licité)?|werb(ung)?|广告|Реклама|Anuncio)$/iu,loadingWords:/^((loading|正在加载|Загрузка|chargement|cargando)(…|\.\.\.)?)$/iu},UNLIKELY_ROLES:["menu","menubar","complementary","navigation","alert","alertdialog","dialog"],DIV_TO_P_ELEMS:new Set(["BLOCKQUOTE","DL","DIV","IMG","OL","P","PRE","TABLE","UL"]),ALTER_TO_DIV_EXCEPTIONS:["DIV","ARTICLE","SECTION","P","OL","UL"],PRESENTATIONAL_ATTRIBUTES:["align","background","bgcolor","border","cellpadding","cellspacing","frame","hspace","rules","style","valign","vspace"],DEPRECATED_SIZE_ATTRIBUTE_ELEMS:["TABLE","TH","TD","HR","PRE"],PHRASING_ELEMS:["ABBR","AUDIO","B","BDO","BR","BUTTON","CITE","CODE","DATA","DATALIST","DFN","EM","EMBED","I","IMG","INPUT","KBD","LABEL","MARK","MATH","METER","NOSCRIPT","OBJECT","OUTPUT","PROGRESS","Q","RUBY","SAMP","SCRIPT","SELECT","SMALL","SPAN","STRONG","SUB","SUP","TEXTAREA","TIME","VAR","WBR"],CLASSES_TO_PRESERVE:["page"],HTML_ESCAPE_MAP:{lt:"<",gt:">",amp:"&",quot:'"',apos:"'"},_postProcessContent(e){this._fixRelativeUris(e),this._simplifyNestedElements(e),this._keepClasses||this._cleanClasses(e)},_removeNodes(e,t){if(this._docJSDOMParser&&e._isLiveNodeList)throw new Error("Do not pass live node lists to _removeNodes");for(var r=e.length-1;r>=0;r--){var n=e[r],a=n.parentNode;a&&(!t||t.call(this,n,r,e))&&a.removeChild(n)}},_replaceNodeTags(e,t){if(this._docJSDOMParser&&e._isLiveNodeList)throw new Error("Do not pass live node lists to _replaceNodeTags");for(let r of e)this._setNodeTag(r,t)},_forEachNode(e,t){Array.prototype.forEach.call(e,t,this)},_findNode(e,t){return Array.prototype.find.call(e,t,this)},_someNode(e,t){return Array.prototype.some.call(e,t,this)},_everyNode(e,t){return Array.prototype.every.call(e,t,this)},_getAllNodesWithTag(e,t){return e.querySelectorAll?e.querySelectorAll(t.join(",")):[].concat.apply([],t.map(function(r){var n=e.getElementsByTagName(r);return Array.isArray(n)?n:Array.from(n)}))},_cleanClasses(e){var t=this._classesToPreserve,r=(e.getAttribute("class")||"").split(/\s+/).filter(n=>t.includes(n)).join(" ");for(r?e.setAttribute("class",r):e.removeAttribute("class"),e=e.firstElementChild;e;e=e.nextElementSibling)this._cleanClasses(e)},_isUrl(e){try{return new URL(e),!0}catch{return!1}},_fixRelativeUris(e){var t=this._doc.baseURI,r=this._doc.documentURI;function n(s){if(t==r&&s.charAt(0)=="#")return s;try{return new URL(s,t).href}catch{}return s}var a=this._getAllNodesWithTag(e,["a"]);this._forEachNode(a,function(s){var c=s.getAttribute("href");if(c)if(c.indexOf("javascript:")===0)if(s.childNodes.length===1&&s.childNodes[0].nodeType===this.TEXT_NODE){var u=this._doc.createTextNode(s.textContent);s.parentNode.replaceChild(u,s)}else{for(var o=this._doc.createElement("span");s.firstChild;)o.appendChild(s.firstChild);s.parentNode.replaceChild(o,s)}else s.setAttribute("href",n(c))});var i=this._getAllNodesWithTag(e,["img","picture","figure","video","audio","source"]);this._forEachNode(i,function(s){var c=s.getAttribute("src"),u=s.getAttribute("poster"),o=s.getAttribute("srcset");if(c&&s.setAttribute("src",n(c)),u&&s.setAttribute("poster",n(u)),o){var f=o.replace(this.REGEXPS.srcsetUrl,function(m,l,h,v){return n(l)+(h||"")+v});s.setAttribute("srcset",f)}})},_simplifyNestedElements(e){for(var t=e;t;){if(t.parentNode&&["DIV","SECTION"].includes(t.tagName)&&!(t.id&&t.id.startsWith("readability"))){if(this._isElementWithoutContent(t)){t=this._removeAndGetNext(t);continue}else if(this._hasSingleTagInsideElement(t,"DIV")||this._hasSingleTagInsideElement(t,"SECTION")){for(var r=t.children[0],n=0;n<t.attributes.length;n++)r.setAttributeNode(t.attributes[n].cloneNode());t.parentNode.replaceChild(r,t),t=r;continue}}t=this._getNextNode(t)}},_getArticleTitle(){var e=this._doc,t="",r="";try{t=r=e.title.trim(),typeof t!="string"&&(t=r=this._getInnerText(e.getElementsByTagName("title")[0]))}catch{}var n=!1;function a(f){return f.split(/\s+/).length}if(/ [\|\-\\\/>»] /.test(t)){n=/ [\\\/>»] /.test(t);let f=Array.from(r.matchAll(/ [\|\-\\\/>»] /gi));t=r.substring(0,f.pop().index),a(t)<3&&(t=r.replace(/^[^\|\-\\\/>»]*[\|\-\\\/>»]/gi,""))}else if(t.includes(": ")){var i=this._getAllNodesWithTag(e,["h1","h2"]),s=t.trim(),c=this._someNode(i,function(f){return f.textContent.trim()===s});c||(t=r.substring(r.lastIndexOf(":")+1),a(t)<3?t=r.substring(r.indexOf(":")+1):a(r.substr(0,r.indexOf(":")))>5&&(t=r))}else if(t.length>150||t.length<15){var u=e.getElementsByTagName("h1");u.length===1&&(t=this._getInnerText(u[0]))}t=t.trim().replace(this.REGEXPS.normalize," ");var o=a(t);return o<=4&&(!n||o!=a(r.replace(/[\|\-\\\/>»]+/g,""))-1)&&(t=r),t},_prepDocument(){var e=this._doc;this._removeNodes(this._getAllNodesWithTag(e,["style"])),e.body&&this._replaceBrs(e.body),this._replaceNodeTags(this._getAllNodesWithTag(e,["font"]),"SPAN")},_nextNode(e){for(var t=e;t&&t.nodeType!=this.ELEMENT_NODE&&this.REGEXPS.whitespace.test(t.textContent);)t=t.nextSibling;return t},_replaceBrs(e){this._forEachNode(this._getAllNodesWithTag(e,["br"]),function(t){for(var r=t.nextSibling,n=!1;(r=this._nextNode(r))&&r.tagName=="BR";){n=!0;var a=r.nextSibling;r.remove(),r=a}if(n){var i=this._doc.createElement("p");for(t.parentNode.replaceChild(i,t),r=i.nextSibling;r;){if(r.tagName=="BR"){var s=this._nextNode(r.nextSibling);if(s&&s.tagName=="BR")break}if(!this._isPhrasingContent(r))break;var c=r.nextSibling;i.appendChild(r),r=c}for(;i.lastChild&&this._isWhitespace(i.lastChild);)i.lastChild.remove();i.parentNode.tagName==="P"&&this._setNodeTag(i.parentNode,"DIV")}})},_setNodeTag(e,t){if(this.log("_setNodeTag",e,t),this._docJSDOMParser)return e.localName=t.toLowerCase(),e.tagName=t.toUpperCase(),e;for(var r=e.ownerDocument.createElement(t);e.firstChild;)r.appendChild(e.firstChild);e.parentNode.replaceChild(r,e),e.readability&&(r.readability=e.readability);for(var n=0;n<e.attributes.length;n++)r.setAttributeNode(e.attributes[n].cloneNode());return r},_prepArticle(e){this._cleanStyles(e),this._markDataTables(e),this._fixLazyImages(e),this._cleanConditionally(e,"form"),this._cleanConditionally(e,"fieldset"),this._clean(e,"object"),this._clean(e,"embed"),this._clean(e,"footer"),this._clean(e,"link"),this._clean(e,"aside");var t=this.DEFAULT_CHAR_THRESHOLD;this._forEachNode(e.children,function(r){this._cleanMatchedNodes(r,function(n,a){return this.REGEXPS.shareElements.test(a)&&n.textContent.length<t})}),this._clean(e,"iframe"),this._clean(e,"input"),this._clean(e,"textarea"),this._clean(e,"select"),this._clean(e,"button"),this._cleanHeaders(e),this._cleanConditionally(e,"table"),this._cleanConditionally(e,"ul"),this._cleanConditionally(e,"div"),this._replaceNodeTags(this._getAllNodesWithTag(e,["h1"]),"h2"),this._removeNodes(this._getAllNodesWithTag(e,["p"]),function(r){var n=this._getAllNodesWithTag(r,["img","embed","object","iframe"]).length;return n===0&&!this._getInnerText(r,!1)}),this._forEachNode(this._getAllNodesWithTag(e,["br"]),function(r){var n=this._nextNode(r.nextSibling);n&&n.tagName=="P"&&r.remove()}),this._forEachNode(this._getAllNodesWithTag(e,["table"]),function(r){var n=this._hasSingleTagInsideElement(r,"TBODY")?r.firstElementChild:r;if(this._hasSingleTagInsideElement(n,"TR")){var a=n.firstElementChild;if(this._hasSingleTagInsideElement(a,"TD")){var i=a.firstElementChild;i=this._setNodeTag(i,this._everyNode(i.childNodes,this._isPhrasingContent)?"P":"DIV"),r.parentNode.replaceChild(i,r)}}})},_initializeNode(e){switch(e.readability={contentScore:0},e.tagName){case"DIV":e.readability.contentScore+=5;break;case"PRE":case"TD":case"BLOCKQUOTE":e.readability.contentScore+=3;break;case"ADDRESS":case"OL":case"UL":case"DL":case"DD":case"DT":case"LI":case"FORM":e.readability.contentScore-=3;break;case"H1":case"H2":case"H3":case"H4":case"H5":case"H6":case"TH":e.readability.contentScore-=5;break}e.readability.contentScore+=this._getClassWeight(e)},_removeAndGetNext(e){var t=this._getNextNode(e,!0);return e.remove(),t},_getNextNode(e,t){if(!t&&e.firstElementChild)return e.firstElementChild;if(e.nextElementSibling)return e.nextElementSibling;do e=e.parentNode;while(e&&!e.nextElementSibling);return e&&e.nextElementSibling},_textSimilarity(e,t){var r=e.toLowerCase().split(this.REGEXPS.tokenize).filter(Boolean),n=t.toLowerCase().split(this.REGEXPS.tokenize).filter(Boolean);if(!r.length||!n.length)return 0;var a=n.filter(s=>!r.includes(s)),i=a.join(" ").length/n.join(" ").length;return 1-i},_isValidByline(e,t){var r=e.getAttribute("rel"),n=e.getAttribute("itemprop"),a=e.textContent.trim().length;return(r==="author"||n&&n.includes("author")||this.REGEXPS.byline.test(t))&&!!a&&a<100},_getNodeAncestors(e,t){t=t||0;for(var r=0,n=[];e.parentNode&&(n.push(e.parentNode),!(t&&++r===t));)e=e.parentNode;return n},_grabArticle(e){this.log("**** grabArticle ****");var t=this._doc,r=e!==null;if(e=e||this._doc.body,!e)return this.log("No body found in document. Abort."),null;for(var n=e.innerHTML;;){this.log("Starting grabArticle loop");var a=this._flagIsActive(this.FLAG_STRIP_UNLIKELYS),i=[],s=this._doc.documentElement;let D=!0;for(;s;){s.tagName==="HTML"&&(this._articleLang=s.getAttribute("lang"));var c=s.className+" "+s.id;if(!this._isProbablyVisible(s)){this.log("Removing hidden node - "+c),s=this._removeAndGetNext(s);continue}if(s.getAttribute("aria-modal")=="true"&&s.getAttribute("role")=="dialog"){s=this._removeAndGetNext(s);continue}if(!this._articleByline&&!this._metadata.byline&&this._isValidByline(s,c)){for(var u=this._getNextNode(s,!0),o=this._getNextNode(s),f=null;o&&o!=u;){var m=o.getAttribute("itemprop");if(m&&m.includes("name")){f=o;break}else o=this._getNextNode(o)}this._articleByline=(f??s).textContent.trim(),s=this._removeAndGetNext(s);continue}if(D&&this._headerDuplicatesTitle(s)){this.log("Removing header: ",s.textContent.trim(),this._articleTitle.trim()),D=!1,s=this._removeAndGetNext(s);continue}if(a){if(this.REGEXPS.unlikelyCandidates.test(c)&&!this.REGEXPS.okMaybeItsACandidate.test(c)&&!this._hasAncestorTag(s,"table")&&!this._hasAncestorTag(s,"code")&&s.tagName!=="BODY"&&s.tagName!=="A"){this.log("Removing unlikely candidate - "+c),s=this._removeAndGetNext(s);continue}if(this.UNLIKELY_ROLES.includes(s.getAttribute("role"))){this.log("Removing content with role "+s.getAttribute("role")+" - "+c),s=this._removeAndGetNext(s);continue}}if((s.tagName==="DIV"||s.tagName==="SECTION"||s.tagName==="HEADER"||s.tagName==="H1"||s.tagName==="H2"||s.tagName==="H3"||s.tagName==="H4"||s.tagName==="H5"||s.tagName==="H6")&&this._isElementWithoutContent(s)){s=this._removeAndGetNext(s);continue}if(this.DEFAULT_TAGS_TO_SCORE.includes(s.tagName)&&i.push(s),s.tagName==="DIV"){for(var l=null,h=s.firstChild;h;){var v=h.nextSibling;if(this._isPhrasingContent(h))l!==null?l.appendChild(h):this._isWhitespace(h)||(l=t.createElement("p"),s.replaceChild(l,h),l.appendChild(h));else if(l!==null){for(;l.lastChild&&this._isWhitespace(l.lastChild);)l.lastChild.remove();l=null}h=v}if(this._hasSingleTagInsideElement(s,"P")&&this._getLinkDensity(s)<.25){var x=s.children[0];s.parentNode.replaceChild(x,s),s=x,i.push(s)}else this._hasChildBlockElement(s)||(s=this._setNodeTag(s,"P"),i.push(s))}s=this._getNextNode(s)}var A=[];this._forEachNode(i,function(W){if(!(!W.parentNode||typeof W.parentNode.tagName>"u")){var se=this._getInnerText(W);if(!(se.length<25)){var it=this._getNodeAncestors(W,5);if(it.length!==0){var G=0;G+=1,G+=se.split(this.REGEXPS.commas).length,G+=Math.min(Math.floor(se.length/100),3),this._forEachNode(it,function(J,he){if(!(!J.tagName||!J.parentNode||typeof J.parentNode.tagName>"u")){if(typeof J.readability>"u"&&(this._initializeNode(J),A.push(J)),he===0)var ae=1;else he===1?ae=2:ae=he*3;J.readability.contentScore+=G/ae}})}}}});for(var T=[],w=0,P=A.length;w<P;w+=1){var _=A[w],S=_.readability.contentScore*(1-this._getLinkDensity(_));_.readability.contentScore=S,this.log("Candidate:",_,"with score "+S);for(var F=0;F<this._nbTopCandidates;F++){var ne=T[F];if(!ne||S>ne.readability.contentScore){T.splice(F,0,_),T.length>this._nbTopCandidates&&T.pop();break}}}var E=T[0]||null,X=!1,y;if(E===null||E.tagName==="BODY"){for(E=t.createElement("DIV"),X=!0;e.firstChild;)this.log("Moving child out:",e.firstChild),E.appendChild(e.firstChild);e.appendChild(E),this._initializeNode(E)}else if(E){for(var k=[],we=1;we<T.length;we++)T[we].readability.contentScore/E.readability.contentScore>=.75&&k.push(this._getNodeAncestors(T[we]));var Q=3;if(k.length>=Q)for(y=E.parentNode;y.tagName!=="BODY";){for(var We=0,Ce=0;Ce<k.length&&We<Q;Ce++)We+=Number(k[Ce].includes(y));if(We>=Q){E=y;break}y=y.parentNode}E.readability||this._initializeNode(E),y=E.parentNode;for(var Fe=E.readability.contentScore,tt=Fe/3;y.tagName!=="BODY";){if(!y.readability){y=y.parentNode;continue}var rt=y.readability.contentScore;if(rt<tt)break;if(rt>Fe){E=y;break}Fe=y.readability.contentScore,y=y.parentNode}for(y=E.parentNode;y.tagName!="BODY"&&y.children.length==1;)E=y,y=E.parentNode;E.readability||this._initializeNode(E)}var O=t.createElement("DIV");r&&(O.id="readability-content");var Le=Math.max(10,E.readability.contentScore*.2);y=E.parentNode;for(var L=y.children,$=0,Ee=L.length;$<Ee;$++){var C=L[$],ee=!1;if(this.log("Looking at sibling node:",C,C.readability?"with score "+C.readability.contentScore:""),this.log("Sibling has score",C.readability?C.readability.contentScore:"Unknown"),C===E)ee=!0;else{var ie=0;if(C.className===E.className&&E.className!==""&&(ie+=E.readability.contentScore*.2),C.readability&&C.readability.contentScore+ie>=Le)ee=!0;else if(C.nodeName==="P"){var fe=this._getLinkDensity(C),nt=this._getInnerText(C),De=nt.length;(De>80&&fe<.25||De<80&&De>0&&fe===0&&nt.search(/\.( |$)/)!==-1)&&(ee=!0)}}ee&&(this.log("Appending node:",C),this.ALTER_TO_DIV_EXCEPTIONS.includes(C.nodeName)||(this.log("Altering sibling:",C,"to div."),C=this._setNodeTag(C,"DIV")),O.appendChild(C),L=y.children,$-=1,Ee-=1)}if(this._debug&&this.log("Article content pre-prep: "+O.innerHTML),this._prepArticle(O),this._debug&&this.log("Article content post-prep: "+O.innerHTML),X)E.id="readability-page-1",E.className="page";else{var de=t.createElement("DIV");for(de.id="readability-page-1",de.className="page";O.firstChild;)de.appendChild(O.firstChild);O.appendChild(de)}this._debug&&this.log("Article content after paging: "+O.innerHTML);var te=!0,pe=this._getInnerText(O,!0).length;if(pe<this._charThreshold)if(te=!1,e.innerHTML=n,this._attempts.push({articleContent:O,textLength:pe}),this._flagIsActive(this.FLAG_STRIP_UNLIKELYS))this._removeFlag(this.FLAG_STRIP_UNLIKELYS);else if(this._flagIsActive(this.FLAG_WEIGHT_CLASSES))this._removeFlag(this.FLAG_WEIGHT_CLASSES);else if(this._flagIsActive(this.FLAG_CLEAN_CONDITIONALLY))this._removeFlag(this.FLAG_CLEAN_CONDITIONALLY);else{if(this._attempts.sort(function(W,se){return se.textLength-W.textLength}),!this._attempts[0].textLength)return null;O=this._attempts[0].articleContent,te=!0}if(te){var $e=[y,E].concat(this._getNodeAncestors(y));return this._someNode($e,function(W){if(!W.tagName)return!1;var se=W.getAttribute("dir");return se?(this._articleDir=se,!0):!1}),O}}},_unescapeHtmlEntities(e){if(!e)return e;var t=this.HTML_ESCAPE_MAP;return e.replace(/&(quot|amp|apos|lt|gt);/g,function(r,n){return t[n]}).replace(/&#(?:x([0-9a-f]+)|([0-9]+));/gi,function(r,n,a){var i=parseInt(n||a,n?16:10);return(i==0||i>1114111||i>=55296&&i<=57343)&&(i=65533),String.fromCodePoint(i)})},_getJSONLD(e){var t=this._getAllNodesWithTag(e,["script"]),r;return this._forEachNode(t,function(n){if(!r&&n.getAttribute("type")==="application/ld+json")try{var a=n.textContent.replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g,""),i=JSON.parse(a);if(Array.isArray(i)&&(i=i.find(m=>m["@type"]&&m["@type"].match(this.REGEXPS.jsonLdArticleTypes)),!i))return;var s=/^https?\:\/\/schema\.org\/?$/,c=typeof i["@context"]=="string"&&i["@context"].match(s)||typeof i["@context"]=="object"&&typeof i["@context"]["@vocab"]=="string"&&i["@context"]["@vocab"].match(s);if(!c||(!i["@type"]&&Array.isArray(i["@graph"])&&(i=i["@graph"].find(m=>(m["@type"]||"").match(this.REGEXPS.jsonLdArticleTypes))),!i||!i["@type"]||!i["@type"].match(this.REGEXPS.jsonLdArticleTypes)))return;if(r={},typeof i.name=="string"&&typeof i.headline=="string"&&i.name!==i.headline){var u=this._getArticleTitle(),o=this._textSimilarity(i.name,u)>.75,f=this._textSimilarity(i.headline,u)>.75;f&&!o?r.title=i.headline:r.title=i.name}else typeof i.name=="string"?r.title=i.name.trim():typeof i.headline=="string"&&(r.title=i.headline.trim());i.author&&(typeof i.author.name=="string"?r.byline=i.author.name.trim():Array.isArray(i.author)&&i.author[0]&&typeof i.author[0].name=="string"&&(r.byline=i.author.filter(function(m){return m&&typeof m.name=="string"}).map(function(m){return m.name.trim()}).join(", "))),typeof i.description=="string"&&(r.excerpt=i.description.trim()),i.publisher&&typeof i.publisher.name=="string"&&(r.siteName=i.publisher.name.trim()),typeof i.datePublished=="string"&&(r.datePublished=i.datePublished.trim())}catch(m){this.log(m.message)}}),r||{}},_getArticleMetadata(e){var t={},r={},n=this._doc.getElementsByTagName("meta"),a=/\s*(article|dc|dcterm|og|twitter)\s*:\s*(author|creator|description|published_time|title|site_name)\s*/gi,i=/^\s*(?:(dc|dcterm|og|twitter|parsely|weibo:(article|webpage))\s*[-\.:]\s*)?(author|creator|pub-date|description|title|site_name)\s*$/i;this._forEachNode(n,function(c){var u=c.getAttribute("name"),o=c.getAttribute("property"),f=c.getAttribute("content");if(f){var m=null,l=null;o&&(m=o.match(a),m&&(l=m[0].toLowerCase().replace(/\s/g,""),r[l]=f.trim())),!m&&u&&i.test(u)&&(l=u,f&&(l=l.toLowerCase().replace(/\s/g,"").replace(/\./g,":"),r[l]=f.trim()))}}),t.title=e.title||r["dc:title"]||r["dcterm:title"]||r["og:title"]||r["weibo:article:title"]||r["weibo:webpage:title"]||r.title||r["twitter:title"]||r["parsely-title"],t.title||(t.title=this._getArticleTitle());let s=typeof r["article:author"]=="string"&&!this._isUrl(r["article:author"])?r["article:author"]:void 0;return t.byline=e.byline||r["dc:creator"]||r["dcterm:creator"]||r.author||r["parsely-author"]||s,t.excerpt=e.excerpt||r["dc:description"]||r["dcterm:description"]||r["og:description"]||r["weibo:article:description"]||r["weibo:webpage:description"]||r.description||r["twitter:description"],t.siteName=e.siteName||r["og:site_name"],t.publishedTime=e.datePublished||r["article:published_time"]||r["parsely-pub-date"]||null,t.title=this._unescapeHtmlEntities(t.title),t.byline=this._unescapeHtmlEntities(t.byline),t.excerpt=this._unescapeHtmlEntities(t.excerpt),t.siteName=this._unescapeHtmlEntities(t.siteName),t.publishedTime=this._unescapeHtmlEntities(t.publishedTime),t},_isSingleImage(e){for(;e;){if(e.tagName==="IMG")return!0;if(e.children.length!==1||e.textContent.trim()!=="")return!1;e=e.children[0]}return!1},_unwrapNoscriptImages(e){var t=Array.from(e.getElementsByTagName("img"));this._forEachNode(t,function(n){for(var a=0;a<n.attributes.length;a++){var i=n.attributes[a];switch(i.name){case"src":case"srcset":case"data-src":case"data-srcset":return}if(/\.(jpg|jpeg|png|webp)/i.test(i.value))return}n.remove()});var r=Array.from(e.getElementsByTagName("noscript"));this._forEachNode(r,function(n){if(this._isSingleImage(n)){var a=e.createElement("div");a.innerHTML=n.innerHTML;var i=n.previousElementSibling;if(i&&this._isSingleImage(i)){var s=i;s.tagName!=="IMG"&&(s=i.getElementsByTagName("img")[0]);for(var c=a.getElementsByTagName("img")[0],u=0;u<s.attributes.length;u++){var o=s.attributes[u];if(o.value!==""&&(o.name==="src"||o.name==="srcset"||/\.(jpg|jpeg|png|webp)/i.test(o.value))){if(c.getAttribute(o.name)===o.value)continue;var f=o.name;c.hasAttribute(f)&&(f="data-old-"+f),c.setAttribute(f,o.value)}}n.parentNode.replaceChild(a.firstElementChild,i)}}})},_removeScripts(e){this._removeNodes(this._getAllNodesWithTag(e,["script","noscript"]))},_hasSingleTagInsideElement(e,t){return e.children.length!=1||e.children[0].tagName!==t?!1:!this._someNode(e.childNodes,function(r){return r.nodeType===this.TEXT_NODE&&this.REGEXPS.hasContent.test(r.textContent)})},_isElementWithoutContent(e){return e.nodeType===this.ELEMENT_NODE&&!e.textContent.trim().length&&(!e.children.length||e.children.length==e.getElementsByTagName("br").length+e.getElementsByTagName("hr").length)},_hasChildBlockElement(e){return this._someNode(e.childNodes,function(t){return this.DIV_TO_P_ELEMS.has(t.tagName)||this._hasChildBlockElement(t)})},_isPhrasingContent(e){return e.nodeType===this.TEXT_NODE||this.PHRASING_ELEMS.includes(e.tagName)||(e.tagName==="A"||e.tagName==="DEL"||e.tagName==="INS")&&this._everyNode(e.childNodes,this._isPhrasingContent)},_isWhitespace(e){return e.nodeType===this.TEXT_NODE&&e.textContent.trim().length===0||e.nodeType===this.ELEMENT_NODE&&e.tagName==="BR"},_getInnerText(e,t){t=typeof t>"u"?!0:t;var r=e.textContent.trim();return t?r.replace(this.REGEXPS.normalize," "):r},_getCharCount(e,t){return t=t||",",this._getInnerText(e).split(t).length-1},_cleanStyles(e){if(!(!e||e.tagName.toLowerCase()==="svg")){for(var t=0;t<this.PRESENTATIONAL_ATTRIBUTES.length;t++)e.removeAttribute(this.PRESENTATIONAL_ATTRIBUTES[t]);this.DEPRECATED_SIZE_ATTRIBUTE_ELEMS.includes(e.tagName)&&(e.removeAttribute("width"),e.removeAttribute("height"));for(var r=e.firstElementChild;r!==null;)this._cleanStyles(r),r=r.nextElementSibling}},_getLinkDensity(e){var t=this._getInnerText(e).length;if(t===0)return 0;var r=0;return this._forEachNode(e.getElementsByTagName("a"),function(n){var a=n.getAttribute("href"),i=a&&this.REGEXPS.hashUrl.test(a)?.3:1;r+=this._getInnerText(n).length*i}),r/t},_getClassWeight(e){if(!this._flagIsActive(this.FLAG_WEIGHT_CLASSES))return 0;var t=0;return typeof e.className=="string"&&e.className!==""&&(this.REGEXPS.negative.test(e.className)&&(t-=25),this.REGEXPS.positive.test(e.className)&&(t+=25)),typeof e.id=="string"&&e.id!==""&&(this.REGEXPS.negative.test(e.id)&&(t-=25),this.REGEXPS.positive.test(e.id)&&(t+=25)),t},_clean(e,t){var r=["object","embed","iframe"].includes(t);this._removeNodes(this._getAllNodesWithTag(e,[t]),function(n){if(r){for(var a=0;a<n.attributes.length;a++)if(this._allowedVideoRegex.test(n.attributes[a].value))return!1;if(n.tagName==="object"&&this._allowedVideoRegex.test(n.innerHTML))return!1}return!0})},_hasAncestorTag(e,t,r,n){r=r||3,t=t.toUpperCase();for(var a=0;e.parentNode;){if(r>0&&a>r)return!1;if(e.parentNode.tagName===t&&(!n||n(e.parentNode)))return!0;e=e.parentNode,a++}return!1},_getRowAndColumnCount(e){for(var t=0,r=0,n=e.getElementsByTagName("tr"),a=0;a<n.length;a++){var i=n[a].getAttribute("rowspan")||0;i&&(i=parseInt(i,10)),t+=i||1;for(var s=0,c=n[a].getElementsByTagName("td"),u=0;u<c.length;u++){var o=c[u].getAttribute("colspan")||0;o&&(o=parseInt(o,10)),s+=o||1}r=Math.max(r,s)}return{rows:t,columns:r}},_markDataTables(e){for(var t=e.getElementsByTagName("table"),r=0;r<t.length;r++){var n=t[r],a=n.getAttribute("role");if(a=="presentation"){n._readabilityDataTable=!1;continue}var i=n.getAttribute("datatable");if(i=="0"){n._readabilityDataTable=!1;continue}var s=n.getAttribute("summary");if(s){n._readabilityDataTable=!0;continue}var c=n.getElementsByTagName("caption")[0];if(c&&c.childNodes.length){n._readabilityDataTable=!0;continue}var u=["col","colgroup","tfoot","thead","th"],o=function(m){return!!n.getElementsByTagName(m)[0]};if(u.some(o)){this.log("Data table because found data-y descendant"),n._readabilityDataTable=!0;continue}if(n.getElementsByTagName("table")[0]){n._readabilityDataTable=!1;continue}var f=this._getRowAndColumnCount(n);if(f.columns==1||f.rows==1){n._readabilityDataTable=!1;continue}if(f.rows>=10||f.columns>4){n._readabilityDataTable=!0;continue}n._readabilityDataTable=f.rows*f.columns>10}},_fixLazyImages(e){this._forEachNode(this._getAllNodesWithTag(e,["img","picture","figure"]),function(t){if(t.src&&this.REGEXPS.b64DataUrl.test(t.src)){var r=this.REGEXPS.b64DataUrl.exec(t.src);if(r[1]==="image/svg+xml")return;for(var n=!1,a=0;a<t.attributes.length;a++){var i=t.attributes[a];if(i.name!=="src"&&/\.(jpg|jpeg|png|webp)/i.test(i.value)){n=!0;break}}if(n){var s=r[0].length,c=t.src.length-s;c<133&&t.removeAttribute("src")}}if(!((t.src||t.srcset&&t.srcset!="null")&&!t.className.toLowerCase().includes("lazy"))){for(var u=0;u<t.attributes.length;u++)if(i=t.attributes[u],!(i.name==="src"||i.name==="srcset"||i.name==="alt")){var o=null;if(/\.(jpg|jpeg|png|webp)\s+\d/.test(i.value)?o="srcset":/^\s*\S+\.(jpg|jpeg|png|webp)\S*\s*$/.test(i.value)&&(o="src"),o){if(t.tagName==="IMG"||t.tagName==="PICTURE")t.setAttribute(o,i.value);else if(t.tagName==="FIGURE"&&!this._getAllNodesWithTag(t,["img","picture"]).length){var f=this._doc.createElement("img");f.setAttribute(o,i.value),t.appendChild(f)}}}}})},_getTextDensity(e,t){var r=this._getInnerText(e,!0).length;if(r===0)return 0;var n=0,a=this._getAllNodesWithTag(e,t);return this._forEachNode(a,i=>n+=this._getInnerText(i,!0).length),n/r},_cleanConditionally(e,t){this._flagIsActive(this.FLAG_CLEAN_CONDITIONALLY)&&this._removeNodes(this._getAllNodesWithTag(e,[t]),function(r){var n=function(y){return y._readabilityDataTable},a=t==="ul"||t==="ol";if(!a){var i=0,s=this._getAllNodesWithTag(r,["ul","ol"]);this._forEachNode(s,y=>i+=this._getInnerText(y).length),a=i/this._getInnerText(r).length>.9}if(t==="table"&&n(r)||this._hasAncestorTag(r,"table",-1,n)||this._hasAncestorTag(r,"code")||[...r.getElementsByTagName("table")].some(y=>y._readabilityDataTable))return!1;var c=this._getClassWeight(r);this.log("Cleaning Conditionally",r);var u=0;if(c+u<0)return!0;if(this._getCharCount(r,",")<10){for(var o=r.getElementsByTagName("p").length,f=r.getElementsByTagName("img").length,m=r.getElementsByTagName("li").length-100,l=r.getElementsByTagName("input").length,h=this._getTextDensity(r,["h1","h2","h3","h4","h5","h6"]),v=0,x=this._getAllNodesWithTag(r,["object","embed","iframe"]),A=0;A<x.length;A++){for(var T=0;T<x[A].attributes.length;T++)if(this._allowedVideoRegex.test(x[A].attributes[T].value))return!1;if(x[A].tagName==="object"&&this._allowedVideoRegex.test(x[A].innerHTML))return!1;v++}var w=this._getInnerText(r);if(this.REGEXPS.adWords.test(w)||this.REGEXPS.loadingWords.test(w))return!0;var P=w.length,_=this._getLinkDensity(r),S=["SPAN","LI","TD"].concat(Array.from(this.DIV_TO_P_ELEMS)),F=this._getTextDensity(r,S),ne=this._hasAncestorTag(r,"figure"),E=(()=>{let k=[];return!ne&&f>1&&o/f<.5&&k.push(`Bad p to img ratio (img=${f}, p=${o})`),!a&&m>o&&k.push(`Too many li's outside of a list. (li=${m} > p=${o})`),l>Math.floor(o/3)&&k.push(`Too many inputs per p. (input=${l}, p=${o})`),!a&&!ne&&h<.9&&P<25&&(f===0||f>2)&&_>0&&k.push(`Suspiciously short. (headingDensity=${h}, img=${f}, linkDensity=${_})`),!a&&c<25&&_>.2+this._linkDensityModifier&&k.push(`Low weight and a little linky. (linkDensity=${_})`),c>=25&&_>.5+this._linkDensityModifier&&k.push(`High weight and mostly links. (linkDensity=${_})`),(v===1&&P<75||v>1)&&k.push(`Suspicious embed. (embedCount=${v}, contentLength=${P})`),f===0&&F===0&&k.push(`No useful content. (img=${f}, textDensity=${F})`),k.length?(this.log("Checks failed",k),!0):!1})();if(a&&E){for(var X=0;X<r.children.length;X++)if(r.children[X].children.length>1)return E;let k=r.getElementsByTagName("li").length;if(f==k)return!1}return E}return!1})},_cleanMatchedNodes(e,t){for(var r=this._getNextNode(e,!0),n=this._getNextNode(e);n&&n!=r;)t.call(this,n,n.className+" "+n.id)?n=this._removeAndGetNext(n):n=this._getNextNode(n)},_cleanHeaders(e){let t=this._getAllNodesWithTag(e,["h1","h2"]);this._removeNodes(t,function(r){let n=this._getClassWeight(r)<0;return n&&this.log("Removing header with low class weight:",r),n})},_headerDuplicatesTitle(e){if(e.tagName!="H1"&&e.tagName!="H2")return!1;var t=this._getInnerText(e,!1);return this.log("Evaluating similarity of header:",t,this._articleTitle),this._textSimilarity(this._articleTitle,t)>.75},_flagIsActive(e){return(this._flags&e)>0},_removeFlag(e){this._flags=this._flags&~e},_isProbablyVisible(e){return(!e.style||e.style.display!="none")&&(!e.style||e.style.visibility!="hidden")&&!e.hasAttribute("hidden")&&(!e.hasAttribute("aria-hidden")||e.getAttribute("aria-hidden")!="true"||e.className&&e.className.includes&&e.className.includes("fallback-image"))},parse(){if(this._maxElemsToParse>0){var e=this._doc.getElementsByTagName("*").length;if(e>this._maxElemsToParse)throw new Error("Aborting parsing document; "+e+" elements found")}this._unwrapNoscriptImages(this._doc);var t=this._disableJSONLD?{}:this._getJSONLD(this._doc);this._removeScripts(this._doc),this._prepDocument();var r=this._getArticleMetadata(t);this._metadata=r,this._articleTitle=r.title;var n=this._grabArticle();if(!n)return null;if(this.log("Grabbed: "+n.innerHTML),this._postProcessContent(n),!r.excerpt){var a=n.getElementsByTagName("p");a.length&&(r.excerpt=a[0].textContent.trim())}var i=n.textContent;return{title:this._articleTitle,byline:r.byline||this._articleByline,dir:this._articleDir,lang:this._articleLang,content:this._serializer(n),textContent:i,length:i.length,excerpt:r.excerpt,siteName:r.siteName||this._articleSiteName,publishedTime:r.publishedTime}}};typeof Lt=="object"&&(Lt.exports=Lr)});var Mr=yt((Zi,Dt)=>{var Ir={unlikelyCandidates:/-ad-|ai2html|banner|breadcrumbs|combx|comment|community|cover-wrap|disqus|extra|footer|gdpr|header|legends|menu|related|remark|replies|rss|shoutbox|sidebar|skyscraper|social|sponsor|supplemental|ad-break|agegate|pagination|pager|popup|yom-remote/i,okMaybeItsACandidate:/and|article|body|column|content|main|shadow/i};function oi(e){return(!e.style||e.style.display!="none")&&!e.hasAttribute("hidden")&&(!e.hasAttribute("aria-hidden")||e.getAttribute("aria-hidden")!="true"||e.className&&e.className.includes&&e.className.includes("fallback-image"))}function li(e,t={}){typeof t=="function"&&(t={visibilityChecker:t});var r={minScore:20,minContentLength:140,visibilityChecker:oi};t=Object.assign(r,t);var n=e.querySelectorAll("p, pre, article"),a=e.querySelectorAll("div > br");if(a.length){var i=new Set(n);[].forEach.call(a,function(c){i.add(c.parentNode)}),n=Array.from(i)}var s=0;return[].some.call(n,function(c){if(!t.visibilityChecker(c))return!1;var u=c.className+" "+c.id;if(Ir.unlikelyCandidates.test(u)&&!Ir.okMaybeItsACandidate.test(u)||c.matches("li p"))return!1;var o=c.textContent.trim().length;return o<t.minContentLength?!1:(s+=Math.sqrt(o-t.minContentLength),s>t.minScore)})}typeof Dt=="object"&&(Dt.exports=li)});var Hr=yt((Qi,Ur)=>{var ci=Dr(),ui=Mr();Ur.exports={Readability:ci,isProbablyReaderable:ui}});var pt,R,ir,zn,_e,er,ar,sr,xt,ot,Xe,or,St,wt,Et,jn,ut={},ft=[],Xn=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,ht=Array.isArray;function oe(e,t){for(var r in t)e[r]=t[r];return e}function Tt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Vn(e,t,r){var n,a,i,s={};for(i in t)i=="key"?n=t[i]:i=="ref"?a=t[i]:s[i]=t[i];if(arguments.length>2&&(s.children=arguments.length>3?pt.call(arguments,2):r),typeof e=="function"&&e.defaultProps!=null)for(i in e.defaultProps)s[i]===void 0&&(s[i]=e.defaultProps[i]);return lt(e,s,n,a,null)}function lt(e,t,r,n,a){var i={type:e,props:t,key:r,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++ir,__i:-1,__u:0};return a==null&&R.vnode!=null&&R.vnode(i),i}function be(e){return e.children}function ct(e,t){this.props=e,this.context=t}function Te(e,t){if(t==null)return e.__?Te(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Te(e):null}function Yn(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,n=[],a=[],i=oe({},t);i.__v=t.__v+1,R.vnode&&R.vnode(i),Nt(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,n,r??Te(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,dr(n,i,a),t.__e=t.__=null,i.__e!=r&&lr(i)}}function lr(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),lr(e)}function tr(e){(!e.__d&&(e.__d=!0)&&_e.push(e)&&!dt.__r++||er!=R.debounceRendering)&&((er=R.debounceRendering)||ar)(dt)}function dt(){try{for(var e,t=1;_e.length;)_e.length>t&&_e.sort(sr),e=_e.shift(),t=_e.length,Yn(e)}finally{_e.length=dt.__r=0}}function cr(e,t,r,n,a,i,s,c,u,o,f){var m,l,h,v,x,A,T=n&&n.__k||ft,w=t.length;for(u=qn(r,t,T,u,w),m=0;m<w;m++)(h=r.__k[m])!=null&&(l=h.__i!=-1&&T[h.__i]||ut,h.__i=m,A=Nt(e,h,l,a,i,s,c,u,o,f),v=h.__e,h.ref&&l.ref!=h.ref&&(l.ref&&At(l.ref,null,h),f.push(h.ref,h.__c||v,h)),x==null&&v!=null&&(x=v),4&h.__u?(u=ur(h,u,e),l.__e&&(l.__e=null)):typeof h.type=="function"&&A!==void 0?u=A:v&&(u=v.nextSibling),h.__u&=-7);return r.__e=x,u}function qn(e,t,r,n,a){var i,s,c,u,o,f=r.length,m=f,l=0;for(e.__k=new Array(a),i=0;i<a;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[i]=lt(null,s,null,null,null):ht(s)?s=e.__k[i]=lt(be,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[i]=lt(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[i]=s,u=i+l,s.__=e,s.__b=e.__b+1,c=null,(o=s.__i=Jn(s,r,u,m))!=-1&&(m--,(c=r[o])&&(c.__u|=2)),c==null||c.__v==null?(o==-1&&(a>f?l--:a<f&&l++),typeof s.type!="function"&&(s.__u|=4)):o!=u&&(o==u-1?l--:o==u+1?l++:(o>u?l--:l++,s.__u|=4))):e.__k[i]=null;if(m)for(i=0;i<f;i++)(c=r[i])!=null&&(2&c.__u)==0&&(c.__e==n&&(n=Te(c)),hr(c,c));return n}function ur(e,t,r){var n,a;if(typeof e.type=="function"){for(n=e.__k,a=0;n&&a<n.length;a++)n[a]&&(n[a].__=e,t=ur(n[a],t,r));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=Te(e)),t=r.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Jn(e,t,r,n){var a,i,s,c=e.key,u=e.type,o=t[r],f=o!=null&&(2&o.__u)==0;if(o===null&&c==null||f&&c==o.key&&u==o.type)return r;if(n>(f?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((o=t[s=a>=0?a--:i++])!=null&&(2&o.__u)==0&&c==o.key&&u==o.type)return s}return-1}function rr(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Xn.test(t)?r:r+"px"}function st(e,t,r,n,a){var i,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(t in n)r&&t in r||rr(e.style,t,"");if(r)for(t in r)n&&r[t]==n[t]||rr(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(or,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?n?r[Xe]=n[Xe]:(r[Xe]=St,e.addEventListener(t,i?Et:wt,i)):e.removeEventListener(t,i?Et:wt,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function nr(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[ot]==null)t[ot]=St++;else if(t[ot]<r[Xe])return;return r(R.event?R.event(t):t)}}}function Nt(e,t,r,n,a,i,s,c,u,o){var f,m,l,h,v,x,A,T,w,P,_,S,F,ne,E,X,y=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(u=!!(32&r.__u),i=[c=t.__e=r.__e]),(f=R.__b)&&f(t);e:if(typeof y=="function"){m=s.length;try{if(w=t.props,P=y.prototype&&y.prototype.render,_=(f=y.contextType)&&n[f.__c],S=f?_?_.props.value:f.__:n,r.__c?T=(l=t.__c=r.__c).__=l.__E:(P?t.__c=l=new y(w,S):(t.__c=l=new ct(w,S),l.constructor=y,l.render=Zn),_&&_.sub(l),l.state||(l.state={}),l.__n=n,h=l.__d=!0,l.__h=[],l._sb=[]),P&&l.__s==null&&(l.__s=l.state),P&&y.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=oe({},l.__s)),oe(l.__s,y.getDerivedStateFromProps(w,l.__s))),v=l.props,x=l.state,l.__v=t,h)P&&y.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),P&&l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(P&&y.getDerivedStateFromProps==null&&w!==v&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps(w,S),t.__v==r.__v||!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate(w,l.__s,S)===!1){t.__v!=r.__v&&(l.props=w,l.state=l.__s,l.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(k){k&&(k.__=t)}),ft.push.apply(l.__h,l._sb),l._sb=[],l.__h.length&&s.push(l),c=Te(r);break e}l.componentWillUpdate!=null&&l.componentWillUpdate(w,l.__s,S),P&&l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(v,x,A)})}if(l.context=S,l.props=w,l.__P=e,l.__e=!1,F=R.__r,ne=0,P)l.state=l.__s,l.__d=!1,F&&F(t),f=l.render(l.props,l.state,l.context),ft.push.apply(l.__h,l._sb),l._sb=[];else do l.__d=!1,F&&F(t),f=l.render(l.props,l.state,l.context),l.state=l.__s;while(l.__d&&++ne<25);l.state=l.__s,l.getChildContext!=null&&(n=oe(oe({},n),l.getChildContext())),P&&!h&&l.getSnapshotBeforeUpdate!=null&&(A=l.getSnapshotBeforeUpdate(v,x)),E=f!=null&&f.type===be&&f.key==null?pr(f.props.children):f,c=cr(e,ht(E)?E:[E],t,r,n,a,i,s,c,u,o),l.base=t.__e,t.__u&=-161,l.__h.length&&s.push(l),T&&(l.__E=l.__=null)}catch(k){if(s.length=m,t.__v=null,u||i!=null){if(k.then){for(t.__u|=u?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),t.__e=c}else if(i!=null)for(X=i.length;X--;)Tt(i[X])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),k.then||fr(t),R.__e(k,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=Kn(r.__e,t,r,n,a,i,s,u,o);return(f=R.diffed)&&f(t),128&t.__u?void 0:c}function fr(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(fr))}function dr(e,t,r){for(var n=0;n<r.length;n++)At(r[n],r[++n],r[++n]);R.__c&&R.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){R.__e(i,a.__v)}})}function pr(e){return typeof e!="object"||e==null||e.__b>0?e:ht(e)?e.map(pr):e.constructor!==void 0?null:oe({},e)}function Kn(e,t,r,n,a,i,s,c,u){var o,f,m,l,h,v,x,A=r.props||ut,T=t.props,w=t.type;if(w=="svg"?a="http://www.w3.org/2000/svg":w=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(o=0;o<i.length;o++)if((h=i[o])&&"setAttribute"in h==!!w&&(w?h.localName==w:h.nodeType==3)){e=h,i[o]=null;break}}if(e==null){if(w==null)return document.createTextNode(T);e=document.createElementNS(a,w,T.is&&T),c&&(R.__m&&R.__m(t,i),c=!1),i=null}if(w==null)A===T||c&&e.data==T||(e.data=T);else{if(i=w=="textarea"&&T.defaultValue!=null?null:i&&pt.call(e.childNodes),!c&&i!=null)for(A={},o=0;o<e.attributes.length;o++)A[(h=e.attributes[o]).name]=h.value;for(o in A)h=A[o],o=="dangerouslySetInnerHTML"?m=h:o=="children"||o in T||o=="value"&&"defaultValue"in T||o=="checked"&&"defaultChecked"in T||st(e,o,null,h,a);for(o in T)h=T[o],o=="children"?l=h:o=="dangerouslySetInnerHTML"?f=h:o=="value"?v=h:o=="checked"?x=h:c&&typeof h!="function"||A[o]===h||st(e,o,h,A[o],a);if(f)c||m&&(f.__html==m.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[];else if(m&&(e.innerHTML=""),cr(t.type=="template"?e.content:e,ht(l)?l:[l],t,r,n,w=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,s,i?i[0]:r.__k&&Te(r,0),c,u),i!=null)for(o=i.length;o--;)Tt(i[o]);c&&w!="textarea"||(o="value",w=="progress"&&v==null?e.removeAttribute("value"):v!=null&&(v!==e[o]||w=="progress"&&!v||w=="option"&&v!=A[o])&&st(e,o,v,A[o],a),o="checked",x!=null&&x!=e[o]&&st(e,o,x,A[o],a))}return e}function At(e,t,r){try{if(typeof e=="function"){var n=typeof e.__u=="function";n&&e.__u(),n&&t==null||(e.__u=e(t))}else e.current=t}catch(a){R.__e(a,r)}}function hr(e,t,r){var n,a;if(R.unmount&&R.unmount(e),(n=e.ref)&&(n.current&&n.current!=e.__e||At(n,null,t)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(i){R.__e(i,t)}n.base=n.__P=n.__n=null}if(n=e.__k)for(a=0;a<n.length;a++)n[a]&&hr(n[a],t,r||typeof e.type!="function");r||Tt(e.__e),e.__c=e.__=e.__e=void 0}function Zn(e,t,r){return this.constructor(e,r)}function gr(e,t,r){var n,a,i,s;t==document&&(t=document.documentElement),R.__&&R.__(e,t),a=(n=typeof r=="function")?null:r&&r.__k||t.__k,i=[],s=[],Nt(t,e=(!n&&r||t).__k=Vn(be,null,[e]),a||ut,ut,t.namespaceURI,!n&&r?[r]:a?null:t.firstChild?pt.call(t.childNodes):null,i,!n&&r?r:a?a.__e:t.firstChild,n,s),dr(i,e,s),e.props.children=null}pt=ft.slice,R={__e:function(e,t,r,n){for(var a,i,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,n||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},ir=0,zn=function(e){return e!=null&&e.constructor===void 0},ct.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=oe({},this.state),typeof e=="function"&&(e=e(oe({},r),this.props)),e&&oe(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),tr(this))},ct.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),tr(this))},ct.prototype.render=be,_e=[],ar=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,sr=function(e,t){return e.__v.__b-t.__v.__b},dt.__r=0,xt=Math.random().toString(8),ot="__d"+xt,Xe="__a"+xt,or=/(PointerCapture)$|Capture$/i,St=0,wt=nr(!1),Et=nr(!0),jn=0;var mr=`.lr-root,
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

.lr-rulepack-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lr-rulepack-row .lr-input {
  flex: 1;
  min-width: 0;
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
`;var Ve,M,Rt,_r,Ye=0,Tr=[],H=R,br=H.__b,vr=H.__r,yr=H.diffed,xr=H.__c,wr=H.unmount,Er=H.__;function Pt(e,t){H.__h&&H.__h(M,e,Ye||t),Ye=0;var r=M.__H||(M.__H={__:[],__h:[]});return e>=r.__.length&&r.__.push({}),r.__[e]}function B(e){return Ye=1,ei(Rr,e)}function ei(e,t,r){var n=Pt(Ve++,2);if(n.t=e,!n.__c&&(n.__=[r?r(t):Rr(void 0,t),function(c){var u=n.__N?n.__N[0]:n.__[0],o=n.t(u,c);u!==o&&(n.__N=[o,n.__[1]],n.__c.setState({}))}],n.__c=M,!M.__f)){var a=function(c,u,o){if(!n.__c.__H)return!0;var f=!1,m=n.__c.props!==c;if(n.__c.__H.__.some(function(h){if(h.__N){f=!0;var v=h.__[0];h.__=h.__N,h.__N=void 0,v!==h.__[0]&&(m=!0)}}),i){var l=i.call(this,c,u,o);return f?l||m:l}return!f||m};M.__f=!0;var i=M.shouldComponentUpdate,s=M.componentWillUpdate;M.componentWillUpdate=function(c,u,o){if(this.__e){var f=i;i=void 0,a(c,u,o),i=f}s&&s.call(this,c,u,o)},M.shouldComponentUpdate=a}return n.__N||n.__}function K(e,t){var r=Pt(Ve++,3);!H.__s&&Ar(r.__H,t)&&(r.__=e,r.u=t,M.__H.__h.push(r))}function z(e){return Ye=5,Nr(function(){return{current:e}},[])}function Nr(e,t){var r=Pt(Ve++,7);return Ar(r.__H,t)&&(r.__=e(),r.__H=t,r.__h=e),r.__}function Y(e,t){return Ye=8,Nr(function(){return e},t)}function ti(){for(var e;e=Tr.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(gt),t.__h.some(kt),t.__h=[]}catch(r){t.__h=[],H.__e(r,e.__v)}}}H.__b=function(e){M=null,br&&br(e)},H.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Er&&Er(e,t)},H.__r=function(e){vr&&vr(e),Ve=0;var t=(M=e.__c).__H;t&&(Rt===M?(t.__h=[],M.__h=[],t.__.some(function(r){r.__N&&(r.__=r.__N),r.u=r.__N=void 0})):(t.__h.some(gt),t.__h.some(kt),t.__h=[],Ve=0)),Rt=M},H.diffed=function(e){yr&&yr(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(Tr.push(t)!==1&&_r===H.requestAnimationFrame||((_r=H.requestAnimationFrame)||ri)(ti)),t.__H.__.some(function(r){r.u&&(r.__H=r.u,r.u=void 0)})),Rt=M=null},H.__c=function(e,t){t.some(function(r){try{r.__h.some(gt),r.__h=r.__h.filter(function(n){return!n.__||kt(n)})}catch(n){t.some(function(a){a.__h&&(a.__h=[])}),t=[],H.__e(n,r.__v)}}),xr&&xr(e,t)},H.unmount=function(e){wr&&wr(e);var t,r=e.__c;r&&r.__H&&(r.__H.__.some(function(n){try{gt(n)}catch(a){t=a}}),r.__H=void 0,t&&H.__e(t,r.__v))};var Sr=typeof requestAnimationFrame=="function";function ri(e){var t,r=function(){clearTimeout(n),Sr&&cancelAnimationFrame(t),setTimeout(e)},n=setTimeout(r,35);Sr&&(t=requestAnimationFrame(r))}function gt(e){var t=M,r=e.__c;typeof r=="function"&&(e.__c=void 0,r()),M=t}function kt(e){var t=M;e.__c=e.__(),M=t}function Ar(e,t){return!e||e.length!==t.length||t.some(function(r,n){return r!==e[n]})}function Rr(e,t){return typeof t=="function"?t(e):t}var kr=[{name:"\u9ED8\u8BA4\u7EB8\u5F20",bg:"#ede7da",text:"#3e3d3b",accent:"#e53935",barBg:"#fffaf0",barText:"#3a3835",border:"#d8d8d8",night:!1,dot:"rgba(250,245,235,0.9)"},{name:"\u6696\u9EC4",bg:"#f5eacc",text:"#3e3d3b",accent:"#e53935",barBg:"#fbf3dd",barText:"#3a3835",border:"#ded0aa",night:!1,dot:"rgba(245,234,204,0.9)"},{name:"\u62A4\u773C\u7EFF",bg:"#e6f2e6",text:"#2f3d2f",accent:"#d94a43",barBg:"#f1f9f1",barText:"#2f3d2f",border:"#c9dfc9",night:!1,dot:"rgba(230,242,230,0.9)"},{name:"\u6E05\u65B0\u84DD",bg:"#e4f1f5",text:"#2f3a3d",accent:"#d94a43",barBg:"#f1f9fb",barText:"#2f3a3d",border:"#c7dfe6",night:!1,dot:"rgba(228,241,245,0.9)"},{name:"\u6A31\u7C89",bg:"#f5e4e4",text:"#3e3d3b",accent:"#e53935",barBg:"#fbf0ef",barText:"#3a3835",border:"#e4caca",night:!1,dot:"rgba(245,228,228,0.9)"},{name:"\u7D20\u7070",bg:"#e0e0e0",text:"#333333",accent:"#e53935",barBg:"#eeeeee",barText:"#333333",border:"#cccccc",night:!1,dot:"rgba(224,224,224,0.9)"},{name:"\u591C\u95F4",bg:"#000000",text:"#adadad",accent:"#fe4d55",barBg:"#1b1b1b",barText:"#adadad",border:"#3a3a3a",night:!0,dot:"rgba(0,0,0,0.85)"}],Ct=['"Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", sans-serif','"PingFang SC", "SimSun", "Songti SC", "Noto Serif CJK SC", serif','"KaiTi", "Kaiti SC", "STKaiti", "KaiTi_GB2312", serif'],ni=["script","style","noscript","iframe","ins","nav","header","footer","aside","form","button","select",'[class*="ad-"]','[class*="advert"]','[class*="recommend"]','[class*="related"]','[class*="comment"]','[class*="pagination"]','[class*="breadcrumb"]',".seriesbox",".seriesmeta",".serieslist-ul","fieldset.series-container",".series-nav-left",".series-nav-right",".bb-likes",".bb-fav",".clear-me",'[class*="entity-placement"]','[class*="before-end-of-content"]','[id^="stage-"]','[id^="zhaoz-"]',".author-words",".check-my-bookmark",".pay-me-yeah",".related-post",".author-info",".entry-footer",".post-navigation"].join(`
`);function mt(){return{name:"\u9ED8\u8BA4",theme:0,font:0,customFontName:"",customFontUrl:"",fontSize:18,readWidth:800,spacing:{letter:0,line:.8,paragraph:1},paragraphIndent:"\u3000\u3000",textFullJustify:!0,textBottomJustify:!0,hangingPunctuation:!1,bgAlpha:100,padding:{top:24,bottom:24,left:20,right:20,topBottomLinked:!1},customTheme:Me()}}function Me(){return{bg:"#ede7da",text:"#3e3d3b",accent:"#e53935",barBg:"#fffaf0",barText:"#3a3835",border:"#d8d8d8",night:!1}}function Pr(e){if(e.theme===7){let t={...Me(),...e.customTheme||{}};return{name:"\u81EA\u5B9A\u4E49",bg:t.bg,text:t.text,accent:t.accent,barBg:t.barBg,barText:t.barText,border:t.border,night:t.night,dot:t.bg}}return kr[e.theme]??kr[0]}function ii(){return{enabled:!0,autoDetect:!0,siteRules:!0,rulePackUrl:"",removeSelectors:ni,replaceRules:""}}function ai(){return{url:"",username:"",password:"",remotePath:"legado-reader/settings.json",autoSync:!0}}function si(){return{styleIndex:0,readStyleIndex:0,shareLayout:!1,brightnessDay:100,brightnessNight:100,showFloatingButton:!0,floatPos:null,purify:ii(),autoReadSpeed:10,chineseConverter:0}}function Ne(){return{readConfigs:[mt()],prefs:si(),webdav:ai()}}function Cr(e){let t=e.prefs.styleIndex;return e.readConfigs[t]??e.readConfigs[0]??mt()}function le(e){return JSON.parse(JSON.stringify(e))}var U=globalThis.browser??globalThis.chrome??void 0;function Ue(){return!!U?.runtime?.id}function ce(e){return new Promise((t,r)=>{if(!U?.runtime?.sendMessage){r(new Error("extension runtime unavailable"));return}if(typeof globalThis.browser<"u"){try{let n=U.runtime.sendMessage(e);n&&typeof n.then=="function"?n.then(t).catch(r):t(n)}catch(n){r(n)}return}try{U.runtime.sendMessage(e,n=>{let a=U.runtime.lastError;a?r(new Error(a.message||String(a))):t(n)})}catch(n){r(n)}})}var en=Gn(Hr(),1);function ue(e,t,r){return Math.min(Math.max(e,t),r)}function V(e){return(e||"").replace(/\s+/g," ").trim()}function Or(e){try{let t=new URL(e);return t.protocol==="http:"||t.protocol==="https:"}catch{return!1}}function He(e,t,r,n,a=46,i=4){let s=Math.max(i,r-a-i),c=Math.max(i,n-a-i);return{x:ue(e,i,s),y:ue(t,i,c)}}var qe="legado.rulepack.v1",fi=2*1024*1024,di=/:(?:has-text|contains|matches-css|upward|nth-ancestor|xpath|remove|style)\s*\(/i;function q(e){return typeof e=="string"?e.trim():""}function Z(e){return Array.isArray(e)?e:[]}function ve(e){let t=(e||"").trim().toLowerCase();if(!t)return"";try{let r=/^[a-z][a-z0-9+.-]*:\/\//.test(t)?t:`https://${t}`;return new URL(r).hostname.toLowerCase().replace(/^\*\./,"").replace(/^\./,"")}catch{return t.replace(/^https?:\/\//,"").split("/")[0].split(":")[0].replace(/^\*\./,"").replace(/^\./,"")}}function $r(e,t){if(!t)return!0;let r=ve(e),n=ve(t);return!r||!n?!1:r===n||r.endsWith(`.${n}`)}function Mt(e){let t=e.trim();return!(!t||t.length>500||t.startsWith("+js")||t.startsWith("^")||t.includes("@js:")||t.includes("<js>")||di.test(t)||t.includes("{")||t.includes("}"))}function Ae(e,t){let r="",n=t;if(typeof e=="string")r=e.trim();else if(e&&typeof e=="object"){let a=e,i=q(a.action).toLowerCase();if(i&&i!=="remove")return null;r=q(a.selector)||q(a.css),n||(n=ve(q(a.domain)))}return Mt(r)?n?{selector:r,domain:n}:{selector:r}:null}function Br(e,t){if(!e||typeof e!="object")return null;let r=e,n=q(r.pattern),a=q(r.replacement);if(!n||n.length>2e3||n.startsWith("@js:")||a.startsWith("@js:")||n.includes("<js>"))return null;let i=q(r.flags).replace(/[^gimsuy]/g,""),s=i.includes("g")?i:`${i}g`,c=t||ve(q(r.domain));return c?{pattern:n,replacement:a,flags:s,domain:c}:{pattern:n,replacement:a,flags:s}}function re(e,t){t&&(e.some(r=>r.selector===t.selector&&(r.domain||"")===(t.domain||""))||e.push(t))}function _t(e,t){t&&(e.some(r=>r.pattern===t.pattern&&r.replacement===t.replacement&&(r.flags||"g")===(t.flags||"g")&&(r.domain||"")===(t.domain||""))||e.push(t))}function pi(e,t){let r={name:q(e.name)||t,version:q(e.version)||"1",selectors:[],exceptions:[],contentSelectors:[],replacements:[]};for(let a of Z(e.selectors))re(r.selectors,Ae(a));for(let a of Z(e.exceptions))re(r.exceptions,Ae(a));for(let a of[...Z(e.contentSelectors),...Z(e.content)])re(r.contentSelectors,Ae(a));for(let a of Z(e.replacements))_t(r.replacements,Br(a));let n=e.domains;if(n&&typeof n=="object"&&!Array.isArray(n))for(let[a,i]of Object.entries(n)){let s=ve(a);if(!s)continue;if(Array.isArray(i)){for(let u of i)re(r.selectors,Ae(u,s));continue}if(!i||typeof i!="object")continue;let c=i;for(let u of[...Z(c.selectors),...Z(c.removeSelectors)])re(r.selectors,Ae(u,s));for(let u of[...Z(c.exceptions),...Z(c.ignoreSelectors)])re(r.exceptions,Ae(u,s));for(let u of[...Z(c.contentSelectors),...Z(c.content)])re(r.contentSelectors,Ae(u,s));for(let u of Z(c.replacements))_t(r.replacements,Br(u,s))}return r}function hi(e,t){let r={name:t,version:"legado",selectors:[],exceptions:[],contentSelectors:[],replacements:[]};for(let n of e){if(!n||typeof n!="object")continue;let a=n;if(a.isEnabled===!1||a.enabled===!1)continue;let i=q(a.pattern),s=q(a.replacement);if(!i||i.length>2e3||i.startsWith("@js:")||s.startsWith("@js:")||i.includes("<js>"))continue;let c=a.isRegex===!1?i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"):i;_t(r.replacements,{pattern:c,replacement:s,flags:"g"})}return r}function gi(e){if(typeof e!="string")return"";let t=e.trim().replace(/^@css:/i,"").trim();return!t||t.length>200||/[@<>{}]|\|\||<js>|\{\{/.test(t)?"":Mt(t)?t:""}function Wr(e,t){let r={name:t,version:"legado-book",selectors:[],exceptions:[],contentSelectors:[],replacements:[]};for(let n of e){if(!n||typeof n!="object")continue;let a=n,i=ve(q(a.bookSourceUrl));if(!i)continue;let s=a.ruleContent;if(!s||typeof s!="object")continue;let c=s,u=gi(c.content);u&&re(r.contentSelectors,{selector:u,domain:i});let o=q(c.replaceRegex);if(o){let f=o.indexOf("##");if(f>0){let m=o.slice(0,f),l=o.slice(f+2).split("##")[0]||"";!m.startsWith("@js:")&&!l.startsWith("@js:")&&_t(r.replacements,{pattern:m,replacement:l,flags:"g",domain:i})}}}return r}function mi(e,t){let r={name:t,version:"cosmetic",selectors:[],exceptions:[],contentSelectors:[],replacements:[]};for(let n of e.split(/\r?\n/)){let a=n.trim();if(!a||a.startsWith("!")||a.startsWith("[")&&a.endsWith("]"))continue;let i=a.indexOf("#@#"),s=a.indexOf("##"),c="",u=-1;if(i>=0&&(s<0||i<s))c="#@#",u=i;else if(s>=0)c="##",u=s;else continue;let o=a.slice(0,u).trim(),f=a.slice(u+c.length).trim();if(!Mt(f)||o&&/[#|@$?]/.test(o))continue;let m=o?o.split(",").map(l=>l.trim()).filter(Boolean):[];if(m.length===0){re(c==="##"?r.selectors:r.exceptions,{selector:f});continue}for(let l of m)if(l.startsWith("~")){let h=ve(l.slice(1));h&&re(r.exceptions,{selector:f,domain:h})}else{let h=ve(l);if(!h)continue;re(c==="##"?r.selectors:r.exceptions,{selector:f,domain:h})}}return r}function _i(e){return e.selectors.length+e.exceptions.length+e.contentSelectors.length+e.replacements.length}function bi(e,t="\u793E\u533A\u89C4\u5219\u5305"){let r;if(typeof e=="string"){let n=e.trim();if(!n)throw new Error("\u89C4\u5219\u5185\u5BB9\u4E3A\u7A7A");try{let a=JSON.parse(n);r=Fr(a,t)}catch(a){if(a instanceof SyntaxError)r=mi(n,t);else throw a}}else r=Fr(e,t);if(_i(r)===0)throw new Error("\u672A\u8BC6\u522B\u5230\u53EF\u7528\u89C4\u5219\uFF08\u652F\u6301 JSON \u89C4\u5219\u5305\u3001AdGuard/EasyList CSS \u89C4\u5219\u4E0E Legado \u5B89\u5168\u5B50\u96C6\uFF09");return r}function Fr(e,t){if(Array.isArray(e))return e.some(n=>n&&typeof n=="object"&&("bookSourceUrl"in n||"ruleContent"in n))?Wr(e,t):hi(e,t);if(!e||typeof e!="object")throw new Error("\u89C4\u5219\u5305\u5FC5\u987B\u662F JSON \u5BF9\u8C61\u3001\u6570\u7EC4\u6216\u8FC7\u6EE4\u89C4\u5219\u6587\u672C");let r=e;return"bookSourceUrl"in r||"ruleContent"in r?Wr([r],t):pi(r,t)}function It(e,t){let r=new Set;for(let n of e)$r(t,n.domain)&&r.add(n.selector);return[...r]}function Gr(e,t){if(!e)return[];let r=new Set(It(e.exceptions,t));return It(e.selectors,t).filter(n=>!r.has(n))}function zr(e,t){return e?It(e.contentSelectors,t):[]}function jr(e,t){return e?e.replacements.filter(r=>$r(t,r.domain)):[]}function Ut(e){if(!e)return"\u672A\u52A0\u8F7D\u89C4\u5219\u5305";let t=new Set;for(let r of[e.selectors,e.exceptions,e.contentSelectors,e.replacements])for(let n of r)n.domain&&t.add(n.domain);return`${e.name} \xB7 ${e.selectors.length} \u9009\u62E9\u5668 \xB7 ${t.size} \u7AD9\u70B9 \xB7 ${e.replacements.length} \u66FF\u6362`}var Xr=()=>!!U?.storage?.local;async function Vr(){try{if(Xr()){let t=(await U.storage.local.get(qe))?.[qe];if(t&&typeof t=="object"&&t.pack)return t}else if(typeof localStorage<"u"){let e=localStorage.getItem(qe);if(e)return JSON.parse(e)}}catch{}return null}async function vi(e){try{Xr()?await U.storage.local.set({[qe]:e}):typeof localStorage<"u"&&localStorage.setItem(qe,JSON.stringify(e))}catch(t){console.warn("[rulepack] cache save failed",t)}}function Yr(e,t=1440*60*1e3){return e?Date.now()-e.fetchedAt>t:!0}async function yi(e){let t=(e||"").trim();if(!Or(t))throw new Error("\u89C4\u5219\u6E90\u5730\u5740\u5FC5\u987B\u662F http/https URL");if(Ue()){let a=await ce({type:"FETCH_RULEPACK",url:t});if(!a?.ok||!a.text)throw new Error(a?.error||"\u62C9\u53D6\u89C4\u5219\u6E90\u5931\u8D25");return a.text}let r=await fetch(t,{headers:{Accept:"application/json,text/plain,*/*"}});if(!r.ok)throw new Error(`HTTP ${r.status} ${r.statusText}`.trim());let n=await r.text();if(!n.trim())throw new Error("\u89C4\u5219\u6E90\u5185\u5BB9\u4E3A\u7A7A");if(new TextEncoder().encode(n).length>fi)throw new Error("\u89C4\u5219\u6E90\u8D85\u8FC7 2MB \u9650\u5236");return n}async function qr(e){let t=(e||"").trim();if(!t)return{ok:!1,error:"\u8BF7\u5148\u586B\u5199\u89C4\u5219\u6E90\u5730\u5740"};try{let r=await yi(t),n=bi(r,"\u793E\u533A\u89C4\u5219\u5305"),a={sourceUrl:t,fetchedAt:Date.now(),pack:n};return await vi(a),{ok:!0,pack:n,cache:a}}catch(r){return{ok:!1,error:r instanceof Error?r.message:String(r)}}}var xi=["script","style","noscript","iframe","ins","svg","canvas","template","form","input","textarea","button","select","[hidden]",'[aria-hidden="true"]'],wi=[".seriesbox",".seriesmeta","#series-part-data",".serieslist-ul","fieldset.series-container",".series-container",".series-nav-left",".series-nav-right",".bb-likes",".bb-fav",".clear-me",'[class*="entity-placement"]','[class*="before-end-of-content"]','[id^="stage-"]','[id^="zhaoz-"]',".author-words",".check-my-bookmark",".pay-me-yeah",".related-post",".author-info",".entry-footer",".entry-header",".post-navigation",".yarpp-related",".advads",'[class*="advads"]','[id*="advads"]','[class*="advanced-ads"]','[id*="advanced-ads"]','[class*="advanced_ads"]','[id*="advanced_ads"]'],Ei=["#content","#chaptercontent","#chapter-content","#chapterContent","#htmlContent","#BookText","#nr1","#txtContent","#read-content",".content",".chapter-content",".chapter_content",".read-content",".article-content",".entry-content",".showtxt",".booktext",".novel-content",".txtnav","article","main",'[id*="content"]','[id*="chapter"]','[id*="read"]','[id*="txt"]','[class*="content"]','[class*="chapter"]','[class*="article"]','[class*="read"]','[class*="txt"]'],Si=new Set(["P","DIV","SECTION","ARTICLE","LI","UL","OL","DL","DD","DT","H1","H2","H3","H4","H5","H6","BLOCKQUOTE","PRE","TR","TABLE","FIGURE","FIGCAPTION"]),Ti=/(上一章|上一页|前一章|前页|上页|prev(ious)?)/i,Ni=/(下一章|下一页|后一章|下页|next)/i,Jr=/(目录|章节目录|章节列表|返回目录|全部章节|目录列表)/i,Ai=/(第\s*[0-9零一二三四五六七八九十百千万两]+\s*[章节回卷]|chapter\s*\d+|^\d{1,5}\s*[.、])/i,Ri=/请收藏本站|请记住本书|最新网址|首发域名|手机用户请浏览|本章未完.{0,12}下一页|点击下一页继续阅读|加入书签|投推荐票|推荐票|月票|天才一秒记住|笔趣阁|全文字更新|无弹窗|免费阅读|最新章节.{0,8}(?:请|更新|地址)/,ki=/^(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错)([\s·|｜/]+(上一章|下一章|上一页|下一页|目录|返回目录|加入书签|投推荐票|章节报错))*$/;function j(e,t){try{return Array.from(e.querySelectorAll(t))}catch{return[]}}function ye(e,t){try{let r=new URL(e,t);return r.protocol!=="http:"&&r.protocol!=="https:"?"":(r.hash="",r.href)}catch{return""}}function Pi(e){return(e.removeSelectors||"").split(/\r?\n/).map(t=>t.trim()).filter(t=>t&&!t.startsWith("#"))}function Ci(e){let t=[];for(let r of(e||"").split(/\r?\n/)){let n=r.trim();if(!n||n.startsWith("#"))continue;let a=n.indexOf("=>");if(a<0)continue;let i=n.slice(0,a).trim(),s=n.slice(a+2).trim();if(i)try{t.push({pattern:new RegExp(i,"g"),replacement:s})}catch{}}return t}function Li(e,t){let r=e;for(let n of t)n.pattern.lastIndex=0,r=r.replace(n.pattern,n.replacement);return V(r)}var Di=[/\b(?:window|document|globalThis)\.[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*\s*=/,/\b(?:window|document|globalThis)\.(?:readyState|addEventListener|removeEventListener|write|writeln|getElementById|querySelector|querySelectorAll|createElement|createTextNode|currentScript|body|head|location|cookie|domain)\b/,/\baddEventListener\s*\(/,/[A-Za-z_$][\w$]*\s*=\s*function\s*\(/,/^\s*=\s*function\s*\(/,/^\(?\s*function\s*\(/,/\bfunction\s*\([^)]*\)\s*\{/,/\b(?:var|const)\s+[A-Za-z_$][\w$]*\s*=/,/\breadyState\b/,/\b(?:adsbygoogle|googletag|atOptions|advanced_ads_ready|ads_ready|googletagmanager|dataLayer|pbjs)\b/i,/\bnew\s+(?:Date|Image|XMLHttpRequest|MutationObserver|IntersectionObserver|Function)\s*\(/,/=>\s*(?:\{|\(|[A-Za-z_$])/,/&lt;\/?script\b|<\/?script\b/i];function Bt(e){let t=V(e);if(!t)return!1;if(Di.some(s=>s.test(t)))return!0;let r=t.replace(/\s+/g,"");if(r.length>=2&&/^[{}()[\];,.]+$/.test(r)||/^(?:return|throw|break|continue)\b/.test(t)&&t.length<160)return!0;let n=(t.match(/[{}()[\]=<>!&|;]/g)||[]).length,a=t.match(/\b(?:var|const|function|return|typeof|instanceof|undefined|async|await|try|catch|throw|new)\b/g)||[],i=t.match(/(["'])(?:\\.|(?!\1).){0,200}\1/g)||[];return!!(n>=3&&(a.length>=1||i.length>=1)||n>=6&&/[=;{}]/.test(t)||a.length>=3&&n>=2||i.length>=2&&n>=2)}function tn(e,t,r=null,n=""){for(let i of wi)j(e,i).forEach(s=>s.remove());for(let i of xi)j(e,i).forEach(s=>s.remove());if(t.enabled){for(let i of Pi(t))j(e,i).forEach(s=>s.remove());if(t.siteRules!==!1&&r&&n)for(let i of Gr(r,n))j(e,i).forEach(s=>s.remove())}j(e,"*").forEach(i=>{let s=(i.getAttribute("style")||"").toLowerCase();/display\s*:\s*none|visibility\s*:\s*hidden/.test(s)&&i.remove()});let a=j(e,"p, div, pre, code, span, section, article, blockquote, li, td, h1, h2, h3, h4, h5, h6");for(let i of a)i.children.length>0||Bt(i.textContent||"")&&i.remove()}function Kr(e,t,r=null,n=""){let a=e.cloneNode(!0);return tn(a,t,r,n),a}function Ht(e){let t=V(e.textContent||"");if(!t)return 0;let r=0,n=j(e,"a");return n.forEach(a=>{r+=V(a.textContent||"").length}),t.length-r*2-n.length*12}function Ii(e,t,r,n){try{let a=e.cloneNode(!0);if(!a||!a.documentElement)return null;let i=new en.Readability(a,{charThreshold:120}).parse();if(!i?.content)return null;let s=e.createElement("div");return s.innerHTML=i.content,tn(s,t,r,n),s}catch(a){return console.warn("[legado-reader] readability extract failed, fallback to heuristics",a),null}}function Mi(e,t,r=null,n=""){let a=e.body||e.documentElement;if(!a)return null;let i=new Set,s=[];if(t.enabled&&t.siteRules!==!1&&r&&n)for(let l of zr(r,n))for(let h of j(e,l))h===a||h===e.documentElement||i.has(h)||(i.add(h),s.push(h));for(let l of Ei)for(let h of j(e,l))h===a||h===e.documentElement||i.has(h)||(i.add(h),s.push(h));let c=Kr(a,t,r,n),u=Ht(c),o=null;for(let l of s){let h=Kr(l,t,r,n),v=Ht(h);v>80&&(!o||v>o.score)&&(o={cleaned:h,score:v})}let f=!!o&&o.score>=u*.55,m=f&&o?o.cleaned:c;if(t.enabled&&t.autoDetect!==!1){let l=Ii(e,t,r,n),h=l?Ht(l):0;if(l&&h>80&&(!f||!o||h>o.score*1.1))return l}return m}function Ui(e){let t=e.ownerDocument,r=e.cloneNode(!0);j(r,"br").forEach(c=>{let u=c.ownerDocument||t;u&&c.replaceWith(u.createTextNode(`
`))});let n=[],a="",i=()=>{let c=a.replace(/[ \t\u00a0]+/g," ").trim();c&&n.push(c),a=""},s=c=>{if(c.nodeType===3){(c.textContent||"").split(/\r?\n/).forEach((l,h)=>{h>0&&i(),a+=l});return}if(c.nodeType!==1)return;let u=c,o=(u.tagName||"").toUpperCase();if(o==="BR"){i();return}let f=Si.has(o);f&&i(),Array.from(u.childNodes||[]).forEach(s),f&&i()};return s(r),i(),n}function rn(e,t){let r=["h1",".chapter-title",".chapter_title",".read-title",".title h1","#chapter-title",".bookname h1",".bookname",".title"];for(let a of r)for(let i of j(e,a)){let s=V(i.textContent||"");if(s&&s.length<=80)return s}let n=t.split(/[_|｜\-—–]/)[0].trim();return n&&n.length<=60?n:t||"\u6B63\u6587"}function Wt(e,t){let r=[];for(let n of j(e,"a[href]")){let a=V(n.textContent||"");if(!a)continue;let i=ye(n.getAttribute("href")||"",t);i&&r.push({text:a,url:i,rel:(n.getAttribute("rel")||"").toLowerCase(),el:n})}return r}function Zr(e,t){if(e.length>24)return 0;let r=Ti.test(e),n=Ni.test(e);return t==="prev"&&(!r||n)||t==="next"&&(!n||r)?0:/章/.test(e)?3:/页/.test(e)?2:1}function nn(e,t){let r=e.querySelector("fieldset.series-container")||e.querySelector(".series-container")||e.querySelector(".series-nav-left, .series-nav-right")?.parentElement;if(!r)return null;let n=r.querySelector(".series-nav-left a[href]"),a=r.querySelector(".series-nav-right a[href]"),i=n?ye(n.getAttribute("href")||"",t):"",s=a?ye(a.getAttribute("href")||"",t):"";return{prevUrl:i,nextUrl:s}}function Ot(e){try{if(typeof e.closest=="function")return!!e.closest(".post-navigation, nav.navigation, .nav-links")}catch{}return!1}function Hi(e,t){let r=nn(e,t);if(r){let o="";for(let f of Wt(e,t))if(f.text.length<=16&&Jr.test(f.text)){o=f.url;break}return{...r,catalogUrl:o}}let n=Wt(e,t),a="",i=0,s="",c=0,u="";for(let o of n){if(Ot(o.el))continue;let f=Zr(o.text,"prev");f>i&&(i=f,a=o.url);let m=Zr(o.text,"next");m>c&&(c=m,s=o.url),!u&&o.text.length<=16&&Jr.test(o.text)&&(u=o.url);let l=/上一篇|下一篇|上篇文章|下篇文章/.test(o.text);!a&&o.rel.includes("prev")&&!l&&(a=o.url),!s&&o.rel.includes("next")&&!l&&(s=o.url)}if(!a)for(let o of j(e,'a[rel="prev"]')){if(Ot(o)||/上一篇|上篇文章/.test(V(o.textContent||"")))continue;let f=ye(o.getAttribute("href")||"",t);if(f){a=f;break}}if(!s)for(let o of j(e,'a[rel="next"]')){if(Ot(o)||/下一篇|下篇文章/.test(V(o.textContent||"")))continue;let f=ye(o.getAttribute("href")||"",t);if(f){s=f;break}}return{prevUrl:a,nextUrl:s,catalogUrl:u}}function Qr(e){return!e||e.length>80?!1:Ai.test(e)}function Oi(e,t){let r=e.querySelector(".seriesbox")||e.querySelector(".serieslist-ul");if(!r)return[];let n=[],a=new Set;for(let f of j(r,"a[href]")){let m=ye(f.getAttribute("href")||"",t);if(!m)continue;let l=V(f.getAttribute("title")||f.textContent||"");!l||l.length>80||a.has(m)||(a.add(m),n.push({title:l,url:m}))}if(n.length===0)return[];let i=nn(e,t),c={title:rn(e,V(e.title||"")),url:t};if(n.some(f=>f.url===t))return n;let u=0;if(i?.prevUrl){let f=n.findIndex(m=>m.url===i.prevUrl);u=f>=0?f+1:0}else if(i?.nextUrl){let f=n.findIndex(m=>m.url===i.nextUrl);u=f>=0?f:0}else u=n.length;let o=n.slice();return o.splice(u,0,c),o}function an(e,t){let r=Oi(e,t);if(r.length>=2)return r;let a=Wt(e,t).filter(o=>o.url!==t).filter(o=>Qr(o.text)),i=new Map;for(let o of a){let f=o.el.parentElement;if(!f)continue;let m=i.get(f)||[];m.push(o),i.set(f,m)}let s=[];for(let o of i.values())o.length>s.length&&(s=o);if(s.length<3&&(s=a),s.length<3){let o=["#list a",".chapter-list a",".listmain a",".catalog a",".mulu a",".volume a","dl a"],f=[];for(let m of o){for(let l of j(e,m)){let h=V(l.textContent||""),v=ye(l.getAttribute("href")||"",t);h&&v&&h.length<=80&&f.push({text:h,url:v,rel:"",el:l})}if(f.length>=3)break}f.length>=3&&(s=f)}let c=[],u=new Set;for(let o of s)u.has(o.url)||(u.add(o.url),c.push({title:o.text,url:o.url}));for(let o of j(e,"select option")){let f=V(o.textContent||""),m=o.getAttribute("value")||"",l=ye(m,t);!l||u.has(l)||!f||f.length>80||!Qr(f)&&!/^\d+$/.test(m)||(u.add(l),c.push({title:f,url:l}))}return c.slice(0,1e3)}function Je(e,t,r,n=null){let a=V(e.title||""),i=rn(e,a),s="";try{s=new URL(t).hostname}catch{}let c=Mi(e,r,n,s),u=c?Ui(c):[],o=r.enabled?Ci(r.replaceRules):[];if(r.enabled&&r.siteRules!==!1&&n&&s){for(let v of jr(n,s))if(!(!v.pattern||v.pattern.startsWith("@js:")||v.replacement.startsWith("@js:")))try{let x=(v.flags||"g").includes("g")?v.flags||"g":`${v.flags||""}g`;o.push({pattern:new RegExp(v.pattern,x),replacement:v.replacement})}catch{}}let f=[],m="";for(let v of u){let x=V(v);x&&(Bt(x)||r.enabled&&(x=Li(x,o),!x||Bt(x)||x.length<120&&Ri.test(x)||ki.test(x))||(x===i||x===a)&&f.length<2||x!==m&&(m=x,f.push(x)))}let l=Hi(e,t),h=an(e,t);s="";try{s=new URL(t).host}catch{}return{url:t,host:s,pageTitle:a,chapterTitle:i,paragraphs:f,prevUrl:l.prevUrl,nextUrl:l.nextUrl,catalogUrl:l.catalogUrl,catalogLinks:h}}function sn(e,t){return an(e,t)}var Ke="legado.progress.v1";async function ln(){try{if(U?.storage?.local)return(await U.storage.local.get(Ke))?.[Ke]||{};if(typeof localStorage<"u"){let e=localStorage.getItem(Ke);if(e)return JSON.parse(e)}}catch(e){console.warn("[progress] load failed",e)}return{}}async function cn(e){return(await ln())[e]}async function un(e,t){try{let r=await ln();r[e]=t;let n=Object.entries(r);n.length>300?(n.sort((a,i)=>(i[1].updatedAt||0)-(a[1].updatedAt||0)),await on(Object.fromEntries(n.slice(0,300)))):await on(r)}catch(r){console.warn("[progress] save failed",r)}}async function on(e){U?.storage?.local?await U.storage.local.set({[Ke]:e}):typeof localStorage<"u"&&localStorage.setItem(Ke,JSON.stringify(e))}var xe="legado.settings.v2",Bi=700,Gt=()=>!!U?.storage?.local;function ke(e,t){if(Array.isArray(e))return Array.isArray(t)?e.length>0&&e[0]&&typeof e[0]=="object"&&!Array.isArray(e[0])?t.map(r=>ke(e[0],r)):t:e;if(e&&typeof e=="object"){if(!t||typeof t!="object")return e;let r={...e};for(let[n,a]of Object.entries(t)){let i=e[n];r[n]=i&&typeof i=="object"&&!Array.isArray(i)?ke(i,a):a}return r}return t===void 0?e:t}async function dn(){let e=Ne();try{if(Gt()){let r=(await U.storage.local.get(xe))?.[xe];if(r)return ke(e,r)}else if(typeof localStorage<"u"){let t=localStorage.getItem(xe);if(t)return ke(e,JSON.parse(t))}}catch(t){console.warn("[settings] load failed, fallback to defaults",t)}return e}var Qe=new Set;function pn(e){return Qe.add(e),()=>Qe.delete(e)}function Wi(e){Qe.forEach(t=>t(e))}var $t=new Set,fn={status:"idle",message:"",at:0};function hn(e){return $t.add(e),()=>$t.delete(e)}function bt(e,t){fn={status:e,message:t,at:Date.now()},$t.forEach(r=>r(fn))}var Re=null,Ze=null,Ft=!1,Oe=0;function zt(){Re&&(clearTimeout(Re),Re=null)}function jt(){Oe+=1,zt(),Ze=null}async function gn(e){if(e!==Oe||Ft)return;let t=Ze;if(Ze=null,!t)return;let r=t.webdav;if(!(!r?.url?.trim()||!r.autoSync)){Ft=!0,bt("syncing","\u6B63\u5728\u81EA\u52A8\u540C\u6B65\u8BBE\u7F6E\u5230\u4E91\u7AEF\u2026");try{let n=await ce({type:"WEBDAV_UPLOAD",config:r,settings:t});if(e!==Oe)return;n?.ok?bt("ok",`\u4E91\u7AEF\u5DF2\u540C\u6B65\uFF08HTTP ${n.status??200}\uFF09`):bt("error",`\u81EA\u52A8\u540C\u6B65\u5931\u8D25\uFF1A${n?.error||"\u672A\u77E5\u9519\u8BEF"}`)}catch(n){e===Oe&&bt("error",`\u81EA\u52A8\u540C\u6B65\u5931\u8D25\uFF1A${n instanceof Error?n.message:String(n)}`)}finally{Ft=!1,e===Oe&&Ze&&(zt(),Re=setTimeout(()=>{Re=null,gn(e)},150))}}}function Fi(e){let t=e.webdav;if(!t?.autoSync||!t.url?.trim()||!Ue())return;Ze=le(e),zt();let r=Oe;Re=setTimeout(()=>{Re=null,gn(r)},Bi)}async function mn(e){let t=le(e);try{Gt()?await U.storage.local.set({[xe]:t}):typeof localStorage<"u"&&localStorage.setItem(xe,JSON.stringify(t))}catch(r){console.error("[settings] save failed",r)}Wi(t)}async function Be(e){await mn(e),Fi(e)}async function _n(e){let t=ke(Ne(),e);return jt(),await mn(t),t}Gt()?U.storage.onChanged.addListener((e,t)=>{if(t!=="local"||!e[xe])return;let r=ke(Ne(),e[xe].newValue);Qe.forEach(n=>n(r))}):typeof window<"u"&&window.addEventListener("storage",e=>{if(!(e.key!==xe||!e.newValue))try{let t=ke(Ne(),JSON.parse(e.newValue));Qe.forEach(r=>r(t))}catch{}});var $i=0;function d(e,t,r,n,a,i){t||(t={});var s,c,u=t;if("ref"in u)for(c in u={},t)c=="ref"?s=t[c]:u[c]=t[c];var o={type:e,props:u,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--$i,__i:-1,__u:0,__source:a,__self:i};if(typeof e=="function"&&(s=e.defaultProps))for(c in s)u[c]===void 0&&(u[c]=s[c]);return R.vnode&&R.vnode(o),o}function bn({links:e,currentUrl:t,loading:r,onSelect:n,onClose:a}){let i=z(null);return K(()=>{i.current?.querySelector(".lr-catalog-current")?.scrollIntoView({block:"center"})},[e]),d("div",{class:"lr-mask",onClick:a,children:d("aside",{class:"lr-drawer lr-catalog-drawer",onClick:s=>s.stopPropagation(),children:[d("div",{class:"lr-drawer-head",children:[d("h3",{children:"\u76EE\u5F55"}),d("span",{class:"lr-drawer-count",children:e.length?`${e.length} \u7AE0`:""}),d("button",{class:"lr-icon-btn",onClick:a,"aria-label":"\u5173\u95ED\u76EE\u5F55",children:"\xD7"})]}),d("div",{class:"lr-catalog-list",ref:i,children:[r&&d("div",{class:"lr-drawer-empty",children:"\u6B63\u5728\u83B7\u53D6\u76EE\u5F55\u2026"}),!r&&e.length===0&&d("div",{class:"lr-drawer-empty",children:"\u672A\u8BC6\u522B\u5230\u76EE\u5F55\u94FE\u63A5\u3002\u53EF\u5148\u6253\u5F00\u7F51\u7AD9\u81EA\u5E26\u7684\u300C\u76EE\u5F55\u300D\u9875\uFF0C\u518D\u70B9\u51FB\u60AC\u6D6E\u6309\u94AE\u8FDB\u5165\u9605\u8BFB\u5668\u3002"}),e.map((s,c)=>d("button",{class:`lr-catalog-item ${s.url===t?"lr-catalog-current":""}`,onClick:()=>n(s.url),title:s.title,children:[d("span",{class:"lr-catalog-index",children:c+1}),d("span",{class:"lr-catalog-title",children:s.title})]},`${s.url}-${c}`))]})]})})}function et({label:e,value:t,onMinus:r,onPlus:n}){return d("div",{class:"lr-setting-row",children:[d("span",{class:"lr-setting-label",children:e}),d("div",{class:"lr-stepper",children:[d("button",{class:"lr-icon-btn lr-step-btn",onClick:r,"aria-label":`${e}\u51CF\u5C11`,children:"\u2212"}),d("span",{class:"lr-step-value",children:t}),d("button",{class:"lr-icon-btn lr-step-btn",onClick:n,"aria-label":`${e}\u589E\u52A0`,children:"+"})]})]})}function Pe({label:e,checked:t,onChange:r}){return d("label",{class:"lr-toggle-row",children:[d("span",{children:e}),d("input",{type:"checkbox",checked:t,onChange:n=>r(n.target.checked)})]})}function vn({settings:e,config:t,onConfig:r,onPrefs:n,onWebDav:a,onApplyPurify:i,onWebDavAction:s,webdavBusy:c,webdavStatus:u,onRulePackRefresh:o,rulePackBusy:f,rulePackStatus:m,onClose:l}){let h=e.prefs,v=t.theme===6,x=v?h.brightnessNight:h.brightnessDay,A=Math.max(640,Math.min(1400,window.innerWidth-60)),T=_=>{n(S=>{v?S.brightnessNight=_:S.brightnessDay=_})},w=_=>{n(S=>{S.purify={...S.purify,..._}})},P=_=>{r({customTheme:{...Me(),...t.customTheme||{},..._}})};return d("div",{class:"lr-mask lr-settings-mask",onClick:l,children:d("aside",{class:"lr-drawer lr-settings-drawer",onClick:_=>_.stopPropagation(),children:[d("div",{class:"lr-drawer-head",children:[d("h3",{children:"\u9605\u8BFB\u8BBE\u7F6E"}),d("button",{class:"lr-icon-btn",onClick:l,"aria-label":"\u5173\u95ED\u8BBE\u7F6E",children:"\xD7"})]}),d("div",{class:"lr-settings-body",children:[d("section",{class:"lr-setting-group",children:[d("div",{class:"lr-group-title",children:"\u9605\u8BFB\u4E3B\u9898"}),d("div",{class:"lr-theme-dots",children:[0,1,2,3,4,5,6,7].map(_=>d("button",{class:`lr-theme-dot ${t.theme===_?"selected":""}`,style:{background:_===7?`linear-gradient(135deg, ${t.customTheme?.bg||"#ede7da"} 0 50%, ${t.customTheme?.accent||"#e53935"} 50% 100%)`:_===6?"#111":["#faf5eb","#f5eacc","#e6f2e6","#e4f1f5","#f5e4e4","#e0e0e0"][_]},title:["\u9ED8\u8BA4\u7EB8\u5F20","\u6696\u9EC4","\u62A4\u773C\u7EFF","\u6E05\u65B0\u84DD","\u6A31\u7C89","\u7D20\u7070","\u591C\u95F4","\u81EA\u5B9A\u4E49\u4E3B\u9898"][_],onClick:()=>r({theme:_})},_))}),t.theme===7&&d("div",{class:"lr-custom-theme",children:[[["\u80CC\u666F\u8272","bg"],["\u6587\u5B57\u8272","text"],["\u5F3A\u8C03\u8272","accent"],["\u5DE5\u5177\u680F\u80CC\u666F","barBg"],["\u5DE5\u5177\u680F\u6587\u5B57","barText"],["\u8FB9\u6846/\u5206\u9694\u7EBF","border"]].map(([_,S])=>d("label",{class:"lr-color-row",children:[d("span",{children:_}),d("input",{type:"color","aria-label":`\u81EA\u5B9A\u4E49\u4E3B\u9898${_}`,value:t.customTheme?.[S]||Me()[S],onInput:F=>P({[S]:F.target.value})})]},S)),d(Pe,{label:"\u591C\u95F4\u6A21\u5F0F\uFF08\u5F71\u54CD\u4EAE\u5EA6\u4E0E\u6DF1\u8272\u6837\u5F0F\uFF09",checked:!!t.customTheme?.night,onChange:_=>P({night:_})}),d("button",{class:"lr-btn lr-reset-custom",onClick:()=>r({customTheme:Me()}),children:"\u6062\u590D\u9ED8\u8BA4\u81EA\u5B9A\u4E49\u914D\u8272"})]})]}),d("section",{class:"lr-setting-group",children:[d("div",{class:"lr-group-title",children:"\u6B63\u6587\u5B57\u4F53"}),d("div",{class:"lr-font-chips",children:[["\u96C5\u9ED1","\u5B8B\u4F53","\u6977\u4E66"].map((_,S)=>d("button",{class:t.font===S?"selected":"",onClick:()=>r({font:S}),children:_},_)),d("button",{class:t.font===-1?"selected":"",onClick:()=>r({font:-1}),children:"\u81EA\u5B9A\u4E49"})]}),t.font===-1&&d("div",{class:"lr-custom-font",children:[d("input",{type:"text",placeholder:"\u5B57\u4F53\u540D\u79F0\uFF0C\u5982 LXGW WenKai",value:t.customFontName,onInput:_=>r({customFontName:_.target.value})}),d("input",{type:"url",placeholder:"\u53EF\u9009\uFF1A\u5B57\u4F53 URL\uFF08https://\u2026\uFF09",value:t.customFontUrl,onInput:_=>r({customFontUrl:_.target.value})})]})]}),d("section",{class:"lr-setting-group",children:[d("div",{class:"lr-group-title",children:"\u6392\u7248"}),d(et,{label:"\u5B57\u4F53\u5927\u5C0F",value:`${t.fontSize}px`,onMinus:()=>r({fontSize:ue(t.fontSize-2,12,48)}),onPlus:()=>r({fontSize:ue(t.fontSize+2,12,48)})}),d(et,{label:"\u5B57\u8DDD",value:t.spacing.letter.toFixed(2),onMinus:()=>r({spacing:{...t.spacing,letter:Number((t.spacing.letter-.01).toFixed(2))}}),onPlus:()=>r({spacing:{...t.spacing,letter:Number((t.spacing.letter+.01).toFixed(2))}})}),d(et,{label:"\u884C\u8DDD",value:t.spacing.line.toFixed(2),onMinus:()=>r({spacing:{...t.spacing,line:Number((t.spacing.line-.1).toFixed(2))}}),onPlus:()=>r({spacing:{...t.spacing,line:Number((t.spacing.line+.1).toFixed(2))}})}),d(et,{label:"\u6BB5\u8DDD",value:t.spacing.paragraph.toFixed(2),onMinus:()=>r({spacing:{...t.spacing,paragraph:Number((t.spacing.paragraph-.1).toFixed(2))}}),onPlus:()=>r({spacing:{...t.spacing,paragraph:Number((t.spacing.paragraph+.1).toFixed(2))}})}),d(et,{label:"\u9875\u9762\u5BBD\u5EA6",value:`${t.readWidth}px`,onMinus:()=>r({readWidth:ue(t.readWidth-160,640,A)}),onPlus:()=>r({readWidth:ue(t.readWidth+160,640,A)})}),d(Pe,{label:"\u4E24\u7AEF\u5BF9\u9F50",checked:t.textFullJustify,onChange:_=>r({textFullJustify:_})}),d("div",{class:"lr-setting-row",children:[d("span",{class:"lr-setting-label",children:"\u4EAE\u5EA6"}),d("input",{type:"range",min:"20",max:"100",value:x,onInput:_=>T(Number(_.target.value))}),d("span",{class:"lr-step-value",children:[x,"%"]})]})]}),d("section",{class:"lr-setting-group",children:[d("div",{class:"lr-group-title",children:"\u9875\u9762\u60AC\u6D6E\u7403"}),d(Pe,{label:"\u663E\u793A\u7F51\u9875\u60AC\u6D6E\u5165\u53E3\u300C\u9605\u300D\uFF08\u9000\u51FA\u9605\u8BFB\u6A21\u5F0F\u540E\u751F\u6548\uFF09",checked:h.showFloatingButton,onChange:_=>n(S=>{S.showFloatingButton=_})})]}),d("section",{class:"lr-setting-group",children:[d("div",{class:"lr-group-title",children:"\u81EA\u52A8\u8BC6\u522B\u4E0E\u793E\u533A\u89C4\u5219\u6E90"}),d(Pe,{label:"\u81EA\u52A8\u8BC6\u522B\u6B63\u6587\uFF08Readability\uFF09",checked:h.purify.autoDetect!==!1,onChange:_=>n(S=>{S.purify.autoDetect=_})}),d(Pe,{label:"\u5339\u914D\u7AD9\u70B9\u89C4\u5219\uFF08\u6309\u57DF\u540D\u751F\u6548\uFF09",checked:h.purify.siteRules!==!1,onChange:_=>n(S=>{S.purify.siteRules=_})}),d("div",{class:"lr-field-label",children:"\u793E\u533A\u89C4\u5219\u6E90 URL\uFF08\u652F\u6301 JSON \u89C4\u5219\u5305\u3001AdGuard/EasyList CSS \u89C4\u5219\u3001Legado \u5B89\u5168\u5B50\u96C6\uFF09"}),d("div",{class:"lr-rulepack-row",children:[d("input",{class:"lr-input",type:"url","aria-label":"\u793E\u533A\u89C4\u5219\u6E90\u5730\u5740",placeholder:"https://example.com/rules.json",value:h.purify.rulePackUrl,onInput:_=>n(S=>{S.purify.rulePackUrl=_.target.value})}),d("button",{class:"lr-btn",disabled:f,onClick:o,children:f?"\u66F4\u65B0\u4E2D\u2026":"\u66F4\u65B0\u89C4\u5219\u6E90"})]}),m&&d("div",{class:"lr-webdav-status",children:m})]}),d("section",{class:"lr-setting-group",children:[d("div",{class:"lr-group-title",children:"\u6B63\u6587\u51C0\u5316"}),d(Pe,{label:"\u542F\u7528\u51C0\u5316\uFF08\u53BB\u5E7F\u544A/\u7AD9\u70B9\u566A\u58F0\uFF09",checked:h.purify.enabled,onChange:_=>w({enabled:_})}),d("div",{class:"lr-field-label",children:"\u79FB\u9664\u9009\u62E9\u5668\uFF08\u6BCF\u884C\u4E00\u4E2A CSS \u9009\u62E9\u5668\uFF09"}),d("textarea",{class:"lr-textarea",rows:4,value:h.purify.removeSelectors,onInput:_=>w({removeSelectors:_.target.value})}),d("div",{class:"lr-field-label",children:"\u81EA\u5B9A\u4E49\u66FF\u6362\u89C4\u5219\uFF08\u6BCF\u884C\u4E00\u6761\uFF1A\u6B63\u5219=>\u66FF\u6362\u6587\u672C\uFF0C\u4F8B\u5982\uFF1A\u4ECA\u5929.{0,4}\u66F4\u65B0=>\uFF09"}),d("textarea",{class:"lr-textarea",rows:3,placeholder:`\u5E7F\u544A\u8BCD=>
\u7B2C\\d+\u7AE0.*\u5E7F\u544A=>`,value:h.purify.replaceRules,onInput:_=>w({replaceRules:_.target.value})}),d("div",{class:"lr-btn-row",children:d("button",{class:"lr-btn lr-btn-primary",onClick:i,children:"\u5E94\u7528\u51C0\u5316\u89C4\u5219"})})]}),d("section",{class:"lr-setting-group",children:[d("div",{class:"lr-group-title",children:"WebDAV \u8BBE\u7F6E\u5907\u4EFD / \u5B9E\u65F6\u540C\u6B65"}),d(Pe,{label:"\u81EA\u52A8\u540C\u6B65\uFF08\u8BBE\u7F6E\u4FDD\u5B58\u540E\u5B9E\u65F6\u4E0A\u4F20\u5230\u4E91\u7AEF\uFF09",checked:!!e.webdav.autoSync,onChange:_=>a({autoSync:_})}),d("div",{class:"lr-field-label",children:"WebDAV \u5730\u5740\uFF08\u5982 https://dav.example.com \uFF09"}),d("input",{class:"lr-input",type:"url","aria-label":"WebDAV \u5730\u5740",placeholder:"https://dav.example.com ",value:e.webdav.url,onInput:_=>a({url:_.target.value})}),d("div",{class:"lr-two-cols",children:[d("div",{children:[d("div",{class:"lr-field-label",children:"\u8D26\u53F7"}),d("input",{class:"lr-input",type:"text","aria-label":"WebDAV \u8D26\u53F7",value:e.webdav.username,onInput:_=>a({username:_.target.value})})]}),d("div",{children:[d("div",{class:"lr-field-label",children:"\u5BC6\u7801 / \u5E94\u7528\u5BC6\u7801"}),d("input",{class:"lr-input",type:"password","aria-label":"WebDAV \u5BC6\u7801",value:e.webdav.password,onInput:_=>a({password:_.target.value})})]})]}),d("div",{class:"lr-field-label",children:"\u8FDC\u7A0B\u8DEF\u5F84\uFF08\u6587\u4EF6\uFF09"}),d("input",{class:"lr-input",type:"text","aria-label":"WebDAV \u8FDC\u7A0B\u8DEF\u5F84",value:e.webdav.remotePath,onInput:_=>a({remotePath:_.target.value})}),d("div",{class:"lr-btn-row",children:[d("button",{class:"lr-btn",disabled:c,onClick:()=>s("test"),children:"\u6D4B\u8BD5\u8FDE\u63A5"}),d("button",{class:"lr-btn lr-btn-primary",disabled:c,onClick:()=>s("upload"),children:"\u4E0A\u4F20\u8BBE\u7F6E"}),d("button",{class:"lr-btn",disabled:c,onClick:()=>s("download"),children:"\u6062\u590D\u8BBE\u7F6E"})]}),u&&d("div",{class:"lr-webdav-status",children:u})]}),d("button",{class:"lr-btn",onClick:()=>r(mt()),children:"\u6062\u590D\u9ED8\u8BA4\u6392\u7248"}),d("p",{class:"lr-settings-note",children:"\u6240\u6709\u8BBE\u7F6E\u4FEE\u6539\u540E\u7ACB\u5373\u751F\u6548\u5E76\u81EA\u52A8\u4FDD\u5B58\u5230 chrome.storage.local\uFF1B\u914D\u7F6E WebDAV \u5E76\u5F00\u542F\u81EA\u52A8\u540C\u6B65\u540E\uFF0C\u4FDD\u5B58\u65F6\u4F1A\u5B9E\u65F6\u4E0A\u4F20\u5230\u4E91\u7AEF\uFF0C\u4ECE\u4E91\u7AEF\u8BFB\u53D6\u540E\u4F1A\u7ACB\u5373\u5E94\u7528\u3002"})]})]})})}var Vt="legadoReader.autoOpen",Gi=3e3;async function Yt(e){if(Ue())try{let t=await ce({type:"FETCH_HTML",url:e});if(t?.ok&&t.html||t&&!t.ok)return t}catch(t){console.warn("[legado-reader] background fetch failed, trying direct fetch",t)}try{let t=await fetch(e,{credentials:"include"});return t.ok?{ok:!0,html:await t.text(),finalUrl:t.url,status:t.status}:{ok:!1,status:t.status,error:`HTTP ${t.status}`}}catch(t){return{ok:!1,error:t instanceof Error?t.message:String(t)}}}function yn(){let[e,t]=B(Ne()),[r,n]=B(!1),[a,i]=B(!1),[s,c]=B(!1),[u,o]=B(null),[f,m]=B(!1),[l,h]=B(!1),[v,x]=B([]),[A,T]=B(!1),[w,P]=B(!1),[_,S]=B(""),[F,ne]=B(!1),[E,X]=B(null),[y,k]=B(!1),[we,Q]=B(""),[We,Ce]=B(null),[Fe,tt]=B(!1),[rt,O]=B(""),Le=z(null),L=z(e),$=z(null),Ee=z(!1),C=z(null),ee=z(null),ie=z(null),fe=z(0),nt=z(0),De=z(!1),de=z(!1),te=z(null),pe=z(null),$e=z(!1);L.current=e,te.current=We,$.current=u,Ee.current=a,De.current=s;let D=Cr(e),W=Pr(D),it=(100-(W.night?e.prefs.brightnessNight:e.prefs.brightnessDay))/100*.72,G=Y(p=>{S(p),ee.current&&window.clearTimeout(ee.current),ee.current=window.setTimeout(()=>S(""),2400)},[]),J=Y(()=>{ie.current!==null&&(window.clearTimeout(ie.current),ie.current=null)},[]),he=Y(()=>{J(),c(!1)},[J]),ae=Y((p=Gi)=>{c(!0),J(),ie.current=window.setTimeout(()=>{ie.current=null,c(!1)},p)},[J]),Se=Y(p=>{$.current=p,o(p),x(p.catalogLinks)},[]),ge=Y(()=>{let p=$.current,g=Le.current;if(!p||!g)return;let b=Math.max(1,g.scrollHeight-g.clientHeight);un(p.url,{scrollTop:g.scrollTop,scrollRatio:ue(g.scrollTop/b,0,1),updatedAt:Date.now(),chapterTitle:p.chapterTitle})},[]),Ie=Y(async p=>{try{let g=await cn(p);requestAnimationFrame(()=>{let b=Le.current;!b||!$.current||$.current.url!==p||(g&&(b.scrollTop=g.scrollRatio>0?Math.round(g.scrollRatio*Math.max(0,b.scrollHeight-b.clientHeight)):g.scrollTop),fe.current=b.scrollTop)})}catch{}},[]),Ge=Y(()=>{let p=Je(document,location.href,L.current.prefs.purify,te.current);Se(p),fe.current=0,i(!0),ae(),h(!1),P(!1),Ie(p.url)},[Se,Ie,ae]),ze=Y(()=>{ge(),i(!1),he(),h(!1),P(!1)},[he,ge]),at=Y(async(p=L.current.prefs.purify)=>{let g=$.current;if(!g)return;if(g.url===location.href){let N=Je(document,location.href,p,te.current);Se(N),G("\u5DF2\u91CD\u65B0\u51C0\u5316\u5F53\u524D\u9875");return}let b=await Yt(g.url);if(b.ok&&b.html){let N=new DOMParser().parseFromString(b.html,"text/html"),I=Je(N,b.finalUrl||g.url,p,te.current);if(I.paragraphs.length>0){Se(I),G("\u5DF2\u91CD\u65B0\u51C0\u5316\u5F53\u524D\u7AE0");return}}G("\u91CD\u65B0\u51C0\u5316\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")},[Se,G]),me=Y(async p=>{if(!p)return;let g=$.current;if(g&&g.url===p)return;ge(),m(!0),h(!1);let b=await Yt(p);if(b.ok&&b.html){let N=new DOMParser().parseFromString(b.html,"text/html"),I=Je(N,b.finalUrl||p,L.current.prefs.purify,te.current);if(I.paragraphs.length>0){Se(I),fe.current=0,ae(),m(!1),Ie(I.url);return}}m(!1);try{sessionStorage.setItem(Vt,"1")}catch{}location.href=p},[Se,ge,Ie,ae]),qt=Y(()=>{Ee.current?ze():Ge()},[ze,Ge]),vt=Y(async(p=L.current.prefs.purify.rulePackUrl,g=!1)=>{let b=(p||"").trim();if(!b){O("\u672A\u586B\u5199\u89C4\u5219\u6E90\u5730\u5740"),g||G("\u8BF7\u5148\u586B\u5199\u89C4\u5219\u6E90\u5730\u5740");return}tt(!0),O("\u6B63\u5728\u66F4\u65B0\u89C4\u5219\u6E90\u2026");let N=await qr(b);tt(!1),N.ok&&N.pack?(te.current=N.pack,Ce(N.pack),O(`\u5DF2\u66F4\u65B0\uFF1A${Ut(N.pack)}`),g||G("\u89C4\u5219\u6E90\u5DF2\u66F4\u65B0"),Ee.current&&at(L.current.prefs.purify)):(O(`\u5931\u8D25\uFF1A${N.error||"\u672A\u77E5\u9519\u8BEF"}`),g||G("\u89C4\u5219\u6E90\u66F4\u65B0\u5931\u8D25"))},[at,G]);K(()=>{let p=!1;dn().then(async b=>{if(p)return;L.current=b,t(b),n(!0),X(b.prefs.floatPos?He(b.prefs.floatPos.x,b.prefs.floatPos.y,window.innerWidth,window.innerHeight):null),ne((document.body?.innerText||"").trim().length>150);let N=!1;try{N=sessionStorage.getItem(Vt)==="1",N&&sessionStorage.removeItem(Vt)}catch{}N&&Ge();let I=await Vr();if(p)return;I?.pack&&(te.current=I.pack,Ce(I.pack),b.prefs.purify.rulePackUrl&&I.sourceUrl===b.prefs.purify.rulePackUrl&&O(`\u5DF2\u52A0\u8F7D\u7F13\u5B58\uFF1A${Ut(I.pack)}`));let je=b.prefs.purify.rulePackUrl.trim();je&&b.prefs.purify.siteRules!==!1&&(!I||I.sourceUrl!==je||Yr(I))&&vt(je,!0)});let g=pn(b=>{p||(L.current=b,t(b),pe.current||X(b.prefs.floatPos?He(b.prefs.floatPos.x,b.prefs.floatPos.y,window.innerWidth,window.innerHeight):null))});return()=>{p=!0,g()}},[Ge,vt]),K(()=>{let p=()=>{X(g=>g&&He(g.x,g.y,window.innerWidth,window.innerHeight))};return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p)},[]),K(()=>{let p=()=>qt();return window.addEventListener("legado-reader-toggle",p),()=>window.removeEventListener("legado-reader-toggle",p)},[qt]),K(()=>hn(p=>{de.current||!p.message||Q(p.message)}),[]),K(()=>{let p=()=>{document.visibilityState==="hidden"&&ge()},g=()=>ge();return document.addEventListener("visibilitychange",p),window.addEventListener("pagehide",g),()=>{document.removeEventListener("visibilitychange",p),window.removeEventListener("pagehide",g),C.current&&window.clearTimeout(C.current),ee.current&&window.clearTimeout(ee.current),ie.current!==null&&window.clearTimeout(ie.current)}},[ge]),K(()=>{if(!a)return;let p=document.documentElement.style.overflow;return document.documentElement.style.overflow="hidden",()=>{document.documentElement.style.overflow=p}},[a]),K(()=>{if(!a||!u)return;let p=requestAnimationFrame(()=>{Ie(u.url)});return()=>cancelAnimationFrame(p)},[a,u?.url,Ie]),K(()=>{if(D.font!==-1||!D.customFontUrl||typeof FontFace!="function")return;let p=D.customFontName||"LegadoCustom";try{let g=new FontFace(p,`url("${D.customFontUrl}")`);document.fonts.add(g),g.load().catch(b=>console.warn("[legado-reader] custom font load failed",b))}catch(g){console.warn("[legado-reader] custom font error",g)}},[D.font,D.customFontName,D.customFontUrl]),K(()=>{let p=g=>{if(!Ee.current)return;let b=g.target;if(!(b&&/INPUT|TEXTAREA|SELECT/.test(b.tagName))){if(g.key==="Escape")w?P(!1):l?h(!1):ze();else if(g.key==="ArrowLeft"){let N=$.current;N?.prevUrl&&(g.preventDefault(),me(N.prevUrl))}else if(g.key==="ArrowRight"){let N=$.current;N?.nextUrl&&(g.preventDefault(),me(N.nextUrl))}}};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[l,ze,me,w]);let En=()=>{C.current&&window.clearTimeout(C.current),C.current=window.setTimeout(()=>{C.current=null,ge()},420)},Sn=()=>{let p=Le.current;if(p){let g=p.scrollTop,b=g-fe.current;fe.current=g,Math.abs(b)>.5&&(b>.5?he():ae());let N=Math.max(1,p.scrollHeight-p.clientHeight);nt.current=Math.round(g/N*100)}En()},Tn=p=>{p.target.closest("button, a, input, textarea, select, label")||(De.current?he():ae())},Jt=async()=>{h(!0),T(!0);let p=$.current?.catalogLinks?.length?$.current.catalogLinks:[],g=$.current?.catalogUrl;if(p.length<3&&g){let b=await Yt(g);if(b.ok&&b.html){let N=new DOMParser().parseFromString(b.html,"text/html"),I=sn(N,b.finalUrl||g);I.length>0&&(p=I)}}x(p),T(!1)},Nn=p=>{let g=le(L.current),b=g.prefs.styleIndex;g.readConfigs[b]={...g.readConfigs[b],...p},L.current=g,t(g),Be(g)},Kt=p=>{let g=le(L.current);p(g.prefs),L.current=g,t(g),Be(g)},An=p=>{let g=le(L.current);g.webdav={...g.webdav,...p},L.current=g,t(g),Be(g)},Rn=()=>{let p=le(L.current);p.prefs.showFloatingButton=!p.prefs.showFloatingButton,L.current=p,t(p),Be(p),G(p.prefs.showFloatingButton?"\u60AC\u6D6E\u7403\u5DF2\u663E\u793A\uFF08\u9000\u51FA\u9605\u8BFB\u6A21\u5F0F\u540E\u53EF\u89C1\uFF09":"\u60AC\u6D6E\u7403\u5DF2\u9690\u85CF")},kn=p=>{if(p.pointerType==="mouse"&&p.button!==0)return;let g=p.currentTarget,b=g.getBoundingClientRect();pe.current={pointerId:p.pointerId,startX:p.clientX,startY:p.clientY,origX:b.left,origY:b.top,moved:!1};try{g.setPointerCapture(p.pointerId)}catch{}p.preventDefault(),p.stopPropagation()},Pn=p=>{let g=pe.current;if(!g||g.pointerId!==p.pointerId)return;let b=p.clientX-g.startX,N=p.clientY-g.startY;!g.moved&&Math.hypot(b,N)<4||(g.moved=!0,X(He(g.origX+b,g.origY+N,window.innerWidth,window.innerHeight)),p.preventDefault())},Zt=(p,g)=>{let b=pe.current;if(!b||b.pointerId!==p.pointerId)return;let N=p.currentTarget;try{N.releasePointerCapture(p.pointerId)}catch{}if(pe.current=null,!b.moved||g)return;$e.current=!0;let I=He(b.origX+(p.clientX-b.startX),b.origY+(p.clientY-b.startY),window.innerWidth,window.innerHeight);X(I),Kt(je=>{je.floatPos=I})},Cn=()=>{let p=le(L.current);p.prefs.purify.enabled=!p.prefs.purify.enabled,L.current=p,t(p),Be(p),G(p.prefs.purify.enabled?"\u51C0\u5316\u5DF2\u5F00\u542F":"\u51C0\u5316\u5DF2\u5173\u95ED"),at(p.prefs.purify)},Ln=async p=>{p==="download"&&jt(),de.current=!0,k(!0),Q(p==="test"?"\u6B63\u5728\u6D4B\u8BD5\u8FDE\u63A5\u2026":p==="upload"?"\u6B63\u5728\u4E0A\u4F20\u8BBE\u7F6E\u2026":"\u6B63\u5728\u6062\u590D\u8BBE\u7F6E\u2026");try{let g=L.current,b;if(p==="upload"?b=await ce({type:"WEBDAV_UPLOAD",config:g.webdav,settings:g}):p==="download"?b=await ce({type:"WEBDAV_DOWNLOAD",config:g.webdav}):b=await ce({type:"WEBDAV_TEST",config:g.webdav}),!b?.ok){Q(`\u5931\u8D25\uFF1A${b?.error||"\u672A\u77E5\u9519\u8BEF"}`);return}if(p==="download"&&b.settings){let N=await _n(b.settings);L.current=N,t(N),Q("\u5DF2\u4ECE WebDAV \u6062\u590D\u8BBE\u7F6E\u5E76\u4FDD\u5B58"),G("\u5DF2\u6062\u590D WebDAV \u8BBE\u7F6E")}else p==="test"?Q(`\u8FDE\u63A5\u6210\u529F\uFF08HTTP ${b.status}\uFF09`):(Q(`\u4E0A\u4F20\u6210\u529F\uFF08HTTP ${b.status}\uFF09`),G("\u8BBE\u7F6E\u5DF2\u4E0A\u4F20\u5230 WebDAV"))}catch(g){Q(`\u5931\u8D25\uFF1A${g instanceof Error?g.message:String(g)}`)}finally{de.current=!1,k(!1)}},Dn=D.font===-1?`"${D.customFontName||"LegadoCustom"}", "Microsoft YaHei", sans-serif`:Ct[D.font]||Ct[0],In={"--lr-bg":W.bg,"--lr-text":W.text,"--lr-accent":W.accent,"--lr-bar-bg":W.barBg,"--lr-bar-text":W.barText,"--lr-border":W.border,"--lr-font-size":`${D.fontSize}px`,"--lr-font-family":Dn,"--lr-letter-spacing":`${D.spacing.letter}em`,"--lr-line-height":String(1+D.spacing.line),"--lr-para-margin":`${D.spacing.paragraph}em`,"--lr-read-width":`${D.readWidth}px`,"--lr-text-align":D.textFullJustify?"justify":"left"},Mn=r&&e.prefs.showFloatingButton&&F&&!a,Un=E?{left:`${E.x}px`,top:`${E.y}px`,right:"auto",bottom:"auto"}:void 0;return d(be,{children:[Mn&&d("button",{class:"lr-float",style:Un,title:"\u8FDB\u5165 Legado \u9605\u8BFB\u6A21\u5F0F","aria-label":"\u8FDB\u5165 Legado \u9605\u8BFB\u6A21\u5F0F",onMouseDown:p=>p.stopPropagation(),onPointerDown:kn,onPointerMove:Pn,onPointerUp:p=>Zt(p,!1),onPointerCancel:p=>Zt(p,!0),onClick:p=>{if(p.preventDefault(),p.stopPropagation(),$e.current){$e.current=!1;return}Ge()},children:d("span",{class:"lr-float-mark",children:"\u9605"})}),a&&d("div",{class:`lr-overlay ${W.night?"lr-night":"lr-day"} ${s?"lr-menu-open":""}`,style:In,children:[d("div",{class:"lr-brightness",style:{opacity:it}}),d("header",{class:`lr-topbar ${s?"open":""}`,children:[d("button",{class:"lr-bar-btn lr-ghost",onClick:ze,children:"\u2190 \u9000\u51FA"}),d("div",{class:"lr-bar-title",children:[d("strong",{children:u?.chapterTitle||"\u9605\u8BFB\u6A21\u5F0F"}),d("span",{children:u?.host||location.host})]}),d("div",{class:"lr-bar-actions",children:[d("button",{class:`lr-bar-btn ${e.prefs.purify.enabled?"lr-active":""}`,onClick:Cn,title:"\u5207\u6362\u6B63\u6587\u51C0\u5316",children:["\u51C0\u5316",e.prefs.purify.enabled?"\xB7\u5F00":"\xB7\u5173"]}),d("button",{class:`lr-bar-btn ${e.prefs.showFloatingButton?"lr-active":""}`,onClick:Rn,"aria-label":"\u5207\u6362\u7F51\u9875\u60AC\u6D6E\u7403\u663E\u793A","aria-pressed":e.prefs.showFloatingButton,title:e.prefs.showFloatingButton?"\u9690\u85CF\u7F51\u9875\u60AC\u6D6E\u7403":"\u663E\u793A\u7F51\u9875\u60AC\u6D6E\u7403",children:"\u60AC\u6D6E"}),d("button",{class:"lr-bar-btn",onClick:()=>{Jt()},children:"\u76EE\u5F55"}),d("button",{class:"lr-bar-btn",onClick:()=>P(!0),children:"\u8BBE\u7F6E"})]})]}),d("main",{class:"lr-main",ref:Le,onScroll:Sn,onClick:Tn,children:f?d("div",{class:"lr-loading",children:"\u6B63\u5728\u52A0\u8F7D\u7AE0\u8282\u2026"}):u?d("article",{class:"lr-article",children:[d("h1",{class:"lr-title",children:u.chapterTitle}),u.paragraphs.length===0?d("div",{class:"lr-empty",children:"\u672A\u8BC6\u522B\u5230\u6B63\u6587\u3002\u8BF7\u786E\u8BA4\u5F53\u524D\u9875\u9762\u662F\u5C0F\u8BF4\u7AE0\u8282\u9875\uFF0C\u6216\u5728\u8BBE\u7F6E\u91CC\u8C03\u6574\u51C0\u5316\u9009\u62E9\u5668\u3002"}):u.paragraphs.map((p,g)=>d("p",{class:"lr-para",children:D.paragraphIndent?D.paragraphIndent+p:p},g)),d("div",{class:"lr-end-mark",children:"\xB7 \u672C\u7AE0\u5B8C \xB7"}),d("div",{class:"lr-chapter-nav",children:[d("button",{class:"lr-btn",disabled:!u.prevUrl,onClick:()=>{me(u.prevUrl)},children:"\u4E0A\u4E00\u7AE0"}),d("button",{class:"lr-btn",disabled:!u.nextUrl,onClick:()=>{me(u.nextUrl)},children:"\u4E0B\u4E00\u7AE0"})]})]}):null}),d("footer",{class:`lr-bottombar ${s?"open":""}`,children:[d("button",{class:"lr-bar-btn",disabled:!u?.prevUrl,onClick:()=>u?.prevUrl&&void me(u.prevUrl),children:"\u4E0A\u4E00\u7AE0"}),d("div",{class:"lr-bottom-title",children:u?.chapterTitle||""}),d("button",{class:"lr-bar-btn",disabled:!u?.nextUrl,onClick:()=>u?.nextUrl&&void me(u.nextUrl),children:"\u4E0B\u4E00\u7AE0"}),d("button",{class:"lr-bar-btn lr-bottom-extra",onClick:()=>{Jt()},children:"\u76EE\u5F55"}),d("button",{class:"lr-bar-btn lr-bottom-extra",onClick:()=>P(!0),children:"\u8BBE\u7F6E"})]}),l&&d(bn,{links:v,currentUrl:u?.url||"",loading:A,onSelect:p=>{h(!1),me(p)},onClose:()=>h(!1)}),w&&d(vn,{settings:e,config:D,onConfig:Nn,onPrefs:Kt,onWebDav:An,onApplyPurify:()=>{at()},onWebDavAction:p=>{Ln(p)},webdavBusy:y,webdavStatus:we,onRulePackRefresh:()=>{vt()},rulePackBusy:Fe,rulePackStatus:rt,onClose:()=>P(!1)}),_&&d("div",{class:"lr-toast",children:_})]})]})}var xn="legado-reader-root";function wn(){if(document.getElementById(xn)||window.top!==window.self||!/^https?:$/.test(location.protocol))return;let e=document.createElement("div");e.id=xn,e.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646;";let t=e.attachShadow({mode:"open"}),r=document.createElement("style");r.textContent=mr,t.appendChild(r);let n=document.createElement("div");n.className="lr-root",t.appendChild(n),document.documentElement.appendChild(e),gr(d(yn,{}),n)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",wn,{once:!0}):wn();U?.runtime?.onMessage?.addListener((e,t,r)=>{if(e?.type==="LEGADO_TOGGLE_READER"){window.dispatchEvent(new CustomEvent("legado-reader-toggle"));try{r?.({ok:!0})}catch{}return!1}return!1});})();
