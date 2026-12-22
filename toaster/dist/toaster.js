var RodToaster=(function(){var e=Object.defineProperty,t=/* @__PURE__ */ ((t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return e(r,Symbol.toStringTag,{value:`Module`}),Object.preventExtensions(r)})({default:()=>n});(function(e){"use strict";let t=`4.9.2`,n=`RodToaster`,r=`RodObjectInspector`,i=`__rod-super-toaster-host__`,a=Symbol.for(`rod.super-toaster.state`),o=Symbol(`rod.super-toaster.options`),s=Symbol.for(`rod.super-toaster.history-navigation-patch`),c=0x7fffffff,l={default:{bg:`rgba(23,23,23,.985)`,border:`rgba(255,255,255,.11)`,text:`rgba(232,232,232,.96)`,accent:`rgba(244,244,245,.9)`,icon:`circle`},error:{bg:`rgba(23,23,23,.985)`,border:`rgba(251,113,133,.2)`,text:`rgba(244,244,245,.96)`,accent:`rgba(251,154,166,.98)`,icon:`circle-x`},info:{bg:`rgba(23,23,23,.985)`,border:`rgba(186,230,253,.16)`,text:`rgba(244,244,245,.96)`,accent:`rgba(186,230,253,.96)`,icon:`info`},success:{bg:`rgba(23,23,23,.985)`,border:`rgba(255,255,255,.12)`,text:`rgba(244,244,245,.96)`,accent:`rgba(250,250,250,.98)`,icon:`check`},warning:{bg:`rgba(23,23,23,.985)`,border:`rgba(250,204,21,.2)`,text:`rgba(244,244,245,.96)`,accent:`rgba(250,212,119,.98)`,icon:`triangle-alert`},debug:{bg:`rgba(23,23,23,.985)`,border:`rgba(255,255,255,.11)`,text:`rgba(232,232,232,.96)`,accent:`rgba(212,212,216,.94)`,icon:`terminal`}},u={default:{bg:`rgba(255,255,255,.985)`,border:`rgba(24,24,27,.11)`,text:`rgba(39,39,42,.94)`,accent:`rgba(39,39,42,.84)`},error:{bg:`rgba(255,255,255,.985)`,border:`rgba(190,18,60,.16)`,text:`rgba(39,39,42,.96)`,accent:`rgba(190,18,60,.94)`},info:{bg:`rgba(255,255,255,.985)`,border:`rgba(3,105,161,.15)`,text:`rgba(39,39,42,.96)`,accent:`rgba(3,105,161,.9)`},success:{bg:`rgba(255,255,255,.985)`,border:`rgba(24,24,27,.12)`,text:`rgba(39,39,42,.96)`,accent:`rgba(24,24,27,.94)`},warning:{bg:`rgba(255,255,255,.985)`,border:`rgba(161,98,7,.17)`,text:`rgba(39,39,42,.96)`,accent:`rgba(161,98,7,.94)`},debug:{bg:`rgba(255,255,255,.985)`,border:`rgba(24,24,27,.11)`,text:`rgba(39,39,42,.94)`,accent:`rgba(63,63,70,.86)`}},d={dark:l,light:Object.fromEntries(Object.keys(l).map(e=>[e,{...l[e],...u[e]}]))},f=/* @__PURE__ */ new WeakMap,p={circle:`<circle cx="12" cy="12" r="7.5"></circle>`,"circle-x":`<circle cx="12" cy="12" r="9"></circle><path d="m9 9 6 6"></path><path d="m15 9-6 6"></path>`,info:`<circle cx="12" cy="12" r="9"></circle><path d="M12 11v5"></path><path d="M12 8h.01"></path>`,check:`<path class="rod-icon-check-path" d="m6.5 12.5 3.25 3.25L17.5 8"></path>`,"triangle-alert":`<path d="M10.3 3.8 2.4 18a2 2 0 0 0 1.75 3h15.7a2 2 0 0 0 1.75-3L13.7 3.8a2 2 0 0 0-3.4 0Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path>`,terminal:`<path d="m7 8 4 4-4 4"></path><path d="M13 16h4"></path>`,x:`<path d="M6 6l12 12"></path><path d="M18 6 6 18"></path>`,"chevron-down":`<path d="m6 9 6 6 6-6"></path>`,"chevrons-up":`<path d="m17 11-5-5-5 5"></path><path d="m17 18-5-5-5 5"></path>`,"x-circle":`<circle cx="12" cy="12" r="9"></circle><path d="m9 9 6 6"></path><path d="m15 9-6 6"></path>`,"loader-circle":`<path d="M21 12a9 9 0 1 1-6.22-8.56"></path>`,download:`<path d="M12 3v12"></path><path d="m7 10 5 5 5-5"></path><path d="M5 21h14"></path>`,upload:`<path d="M12 21V9"></path><path d="m7 14 5-5 5 5"></path><path d="M5 3h14"></path>`,refresh:`<path d="M20 11a8 8 0 1 0 2 5"></path><path d="M20 4v7h-7"></path>`,clock:`<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>`,sparkles:`<path d="m12 3-1.1 2.9L8 7l2.9 1.1L12 11l1.1-2.9L16 7l-2.9-1.1Z"></path><path d="m19 13-.7 1.8-1.8.7 1.8.7L19 18l.7-1.8 1.8-.7-1.8-.7Z"></path><path d="m5 14-.8 2.2L2 17l2.2.8L5 20l.8-2.2L8 17l-2.2-.8Z"></path>`,history:`<path d="M3 12a9 9 0 1 0 3-6.7"></path><path d="M3 4v5h5"></path><path d="M12 7v5l3 2"></path>`,send:`<path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path>`,copy:`<rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>`,pause:`<path d="M9 5v14"></path><path d="M15 5v14"></path>`,play:`<path d="m8 5 11 7-11 7Z"></path>`,image:`<rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="8.5" cy="9" r="1.5"></circle><path d="m21 15-5-5L5 20"></path>`,square:`<rect x="5" y="5" width="14" height="14" rx="2"></rect>`,list:`<path d="M8 6h13"></path><path d="M8 12h13"></path><path d="M8 18h13"></path><path d="M3 6h.01"></path><path d="M3 12h.01"></path><path d="M3 18h.01"></path>`,folder:`<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z"></path>`,eye:`<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle>`,trash:`<path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="m19 6-1 15H6L5 6"></path><path d="M10 11v5"></path><path d="M14 11v5"></path>`,undo:`<path d="M9 7 4 12l5 5"></path><path d="M20 17a7 7 0 0 0-7-7H4"></path>`,settings:`<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1V21H9.6v-.09a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1-.4H3V9.6h.09a1.7 1.7 0 0 0 1.55-1.1 1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1V3h4v.09a1.7 1.7 0 0 0 1.1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.15.36.36.7.6 1 .27.3.63.5 1 .6h.09v4H21a1.7 1.7 0 0 0-1.6.4Z"></path>`},m={duration:15e3,debugDuration:0,shouldDebug:!0,downloadFallback:e.console?.debug?.bind(e.console)??e.console?.log?.bind(e.console)??null,maxToasts:20,dedupe:!0,dedupeWindow:1e3,pauseOnInteraction:!0,closeButton:!0,position:`top-center`,theme:`auto`,size:`compact`,stacked:!0,stackVisible:3,stackMaxHeight:520,stackViewportRatio:.48,stackAutoCollapseThreshold:6,stackToolbar:!0,persistAcrossSpaNavigation:!0,minimizeOnSpaNavigation:!0,useTopLayer:!0,idleHostTtl:0,persistTasks:!1,taskProgressPersistInterval:900,restoreTasksOnLoad:!0,taskStorage:`sessionStorage`,taskStorageKey:`__rod_super_toaster_tasks_v1__`,maxPersistedTasks:50,taskTerminalRetention:864e5,successExitAnimation:!0,successCollapseDuration:360,successExitDuration:220,loadingDuration:0,loadingAnimation:`spinner`,loadingIcon:`loader-circle`,loadingSuccessDuration:1400,loadingErrorDuration:7e3,loadingInfoDuration:4e3,loadingWarningDuration:6e3,coalescePersistent:!0,swipeToDismiss:!0,swipeThreshold:72,swipeVelocity:.45,objectInspectorSrc:null,objectInspectorLoadTimeout:15e3,inspectDepth:80,inspectItems:1e3,previewItems:30,showPrototype:!1,showNonEnumerable:!1,showObjectLength:!1,virtualizeInspector:!0,virtualizeAfter:60,virtualRowHeight:24,virtualOverscan:8,virtualMaxHeight:360,unmountInspectorOnCollapse:!0,useShadowRoot:!0,shadowRootMode:`closed`,fallbackToLightDom:!0},h=/* @__PURE__ */ new Set(/* @__PURE__ */ `duration.type.lane.id.dedupe.dedupeWindow.pauseOnInteraction.closeButton.role.swipeToDismiss.swipeThreshold.swipeVelocity.inspectDepth.inspectItems.previewItems.showPrototype.showNonEnumerable.showObjectLength.virtualizeInspector.virtualizeAfter.virtualRowHeight.virtualOverscan.virtualMaxHeight.unmountInspectorOnCollapse.loading.loadingState.title.description.icon.animation.loadingAnimation.progress.progressLabel.dismissible.actions.scope.metadata.details.detailsLabel.expanded.onDismiss.checkbox.countdown.shortcuts.dismissValue.returnMeta.validation.validationMessage.rejectOnActionError.copyError.copyLabel.error.inputLabel.inputType.value.placeholder.autocomplete.spellcheck.minLength.maxLength.required.requiredMessage.multiline.cancelLabel.confirmLabel.multiple.options.actionLabel.actionIcon.variant.loadingLabel.successLabel.undo`.split(`.`)),g=h,_=/* @__PURE__ */ new Set([`spinner`,`pulse`,`progress`,`none`]),v=/* @__PURE__ */ new Set([`top-center`,`top-left`,`top-right`,`bottom-center`,`bottom-left`,`bottom-right`]),y=/* @__PURE__ */ new Set([`compact`,`comfortable`,`large`]),b=/* @__PURE__ */ new Set([`primary`,`secondary`,`danger`,`ghost`]),x=/* @__PURE__ */ new Set([`queued`,`running`,`paused`,`success`,`error`,`warning`,`cancelled`]);function S(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function C(e,t){try{return e()}catch{return t}}function w(e,t,n){return Math.min(n,Math.max(t,e))}function T(e){return typeof e==`object`&&!!e||typeof e==`function`}function E(e){return T(e)&&`nodeType`in e&&typeof e.cloneNode==`function`}function D(e){return E(e)&&typeof e.matches==`function`}function O(e){return D(e)&&String(e.tagName).toUpperCase()===`INPUT`}function k(e){return D(e)&&String(e.tagName).toUpperCase()===`IMG`}function A(e){return T(e)&&typeof e.href==`string`&&C(()=>Object.prototype.toString.call(e)===`[object URL]`,!1)}function j(e){return N(e)&&(typeof e.src==`string`||A(e.src))}function M(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function N(e){if(!M(e))return!1;let t=C(()=>Object.getPrototypeOf(e),null);return t===Object.prototype||t===null}function ee(e){return e==null||e===!1?null:N(e)&&[`content`,`title`,`defaultOpen`,`maxHeight`].some(t=>S(e,t))?{content:e.content,title:e.title,defaultOpen:!!e.defaultOpen,maxHeight:typeof e.maxHeight==`number`||typeof e.maxHeight==`string`?e.maxHeight:void 0}:{content:e}}function te(e){if(!T(e))return!1;let t=C(()=>Object.prototype.toString.call(e),``);return t===`[object Blob]`||t===`[object File]`}function ne(e){return e instanceof Error?e.message||e.name:String(e)}function P(e){return e instanceof Error?e.stack||e.message||e.name:String(e)}function F(e,t){return e===null?`null`:e===void 0?`undefined`:typeof e==`string`?t?JSON.stringify(e):e:typeof e==`bigint`?`${e}n`:typeof e==`symbol`?C(()=>e.toString(),`Symbol(?)`):typeof e==`function`?`ƒ ${C(()=>e.name||`anonymous`,`anonymous`)}()`:String(e)}function re(e){if(e==null||e===``)return null;let t=Number(e);return Number.isFinite(t)?w(t>1?t/100:t,0,1):null}function I(e){return typeof e==`string`&&_.has(e)?e:`spinner`}function L(e){return e===`dark`||e===`light`||e===`auto`?e:`auto`}function R(e){return typeof e==`string`&&y.has(e)?e:`compact`}function z(e){return typeof e==`string`&&x.has(e)?e:`queued`}function ie(e){return k(e)?{src:e.currentSrc||e.src,alt:e.alt,fit:e.style.objectFit===`contain`?`contain`:`cover`,objectPosition:e.style.objectPosition||`center`,crossOrigin:e.crossOrigin===`anonymous`||e.crossOrigin===`use-credentials`?e.crossOrigin:void 0,referrerPolicy:e.referrerPolicy||void 0,decoding:e.decoding||`async`,loading:e.loading||`eager`}:typeof e==`string`||A(e)?{src:typeof e==`string`?e:e.href}:{...e,src:A(e.src)?e.src.href:String(e.src),fit:e.fit===`contain`?`contain`:`cover`,objectPosition:e.objectPosition||`center`}}function ae(e){return k(e)||j(e)||A(e)||typeof e==`string`&&!S(p,e)&&function(e){let t=e.trim();return t?/^(?:https?:|blob:|data:image\/|file:)/i.test(t)||/^(?:\/|\.\.?\/)/.test(t)||/\.(?:avif|bmp|gif|heic|heif|ico|jpe?g|png|svg|webp)(?:[?#].*)?$/i.test(t):!1}(e)?ie(e):null}function oe(e,t){return e===!1?!1:A(e)?e.href:j(e)?ie(e):typeof e==`string`?e:t}function se(e){let t=0x811c9dc5;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function ce(e,t){let n=ie(t),r=e.createElement(`img`);return r.className=`rod-toast__icon-image`,r.alt=n.alt??``,r.draggable=!1,r.decoding=n.decoding??`async`,r.loading=n.loading??`eager`,r.style.objectFit=n.fit===`contain`?`contain`:`cover`,r.style.objectPosition=n.objectPosition||`center`,(n.crossOrigin===``||n.crossOrigin===`anonymous`||n.crossOrigin===`use-credentials`)&&(r.crossOrigin=n.crossOrigin),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),r.src=String(n.src),r}function B(e,t,n=18){let r=S(p,t)?t:`circle`,i=Math.max(1,Math.round(Number(n)||18)),a=`${r}:${i}`,o=f.get(e);o||(o=/* @__PURE__ */ new Map,f.set(e,o));let s=o.get(a);return s||((s=e.createElementNS(`http://www.w3.org/2000/svg`,`svg`)).setAttribute(`viewBox`,`0 0 24 24`),s.setAttribute(`width`,String(i)),s.setAttribute(`height`,String(i)),s.setAttribute(`fill`,`none`),s.setAttribute(`stroke`,`currentColor`),s.setAttribute(`stroke-width`,`2`),s.setAttribute(`stroke-linecap`,`round`),s.setAttribute(`stroke-linejoin`,`round`),s.setAttribute(`aria-hidden`,`true`),s.setAttribute(`focusable`,`false`),s.innerHTML=p[r],o.set(a,s)),s.cloneNode(!0)}function le(e,t={}){let n=[...e],r={...t};if(!n.length)return r;let i=n.shift();if(V(i)?Object.assign(r,i):i!=null&&(r.title=String(i)),n.length){let e=n.shift();V(e)?Object.assign(r,e):e!=null&&(r.description=String(e))}return n.length&&V(n[0])&&Object.assign(r,n[0]),r}function V(e){return N(e)&&Reflect.ownKeys(e).some(e=>typeof e==`string`&&g.has(e))}function ue(e){let t=e;for(;t.parent&&t.parent!==t;)try{let e=t.parent;e.document.documentElement,t=e}catch{break}return t}let H=ue(e),U=e,W=H,G=C(()=>W[n]??null,null),de=C(()=>W.toast??null,null),K=C(()=>W[n]??U[n]??null,null);function et(e){if(typeof e!=`function`)return!1;let t=e;return typeof t.loading==`function`&&typeof t.success==`function`&&typeof t.error==`function`&&typeof t.confirm==`function`&&typeof t.picker==`function`&&typeof t.multiLoading==`function`&&typeof t.bringToFront==`function`&&typeof t.destroy==`function`}function tt(e,t){let n=e=>String(e??``).trim().split(/[.+-]/,1)[0].split(`.`).slice(0,4).map(e=>{let t=Number.parseInt(e,10);return Number.isFinite(t)?t:0}),r=n(e),i=n(t),a=Math.max(r.length,i.length,3);for(let e=0;e<a;e+=1){let t=r[e]??0,n=i[e]??0;if(t>n)return 1;if(t<n)return-1}return 0}function nt(e){return et(e)&&tt(e.version,t)>=0}let rt=C(()=>W[a]??null,null);if(nt(K)){U[n]=K,U.toast=K;return}if(nt(rt?.api)){U[n]=rt.api,U.toast=rt.api;return}let it=K,at=C(()=>rt?.api??null,null);et(it)&&it!==at&&tt(it.version,t)<0&&C(()=>it.destroy(`upgrade`),void 0),function(e){if(!e||typeof e!=`object`)return;let t=e,n=t.api;typeof n?.destroy==`function`?C(()=>n.destroy?.(`upgrade`),void 0):(C(()=>t.spaCleanup?.(),void 0),C(()=>t.historyRestore?.(),void 0),C(()=>t.themeCleanup?.(),void 0),C(()=>t.topLayerCleanup?.(),void 0),C(()=>t.spaObserver?.disconnect(),void 0),C(()=>t.topLayerObserver?.disconnect(),void 0),t.taskPersistTimer!=null&&C(()=>(t.hostWindow??H).clearTimeout(t.taskPersistTimer),void 0),C(()=>t.hostElement?.remove(),void 0))}(rt),C(()=>H.document.getElementById(i)?.remove(),void 0),C(()=>{delete W[a]},void 0);let q={version:t,api:null,config:{...m},hostWindow:null,hostDocument:null,hostElement:null,shadowRoot:null,renderRoot:null,hostMode:null,container:null,toasts:[],recordsById:/* @__PURE__ */ new Map,recordsByNode:/* @__PURE__ */ new WeakMap,dedupeRecords:/* @__PURE__ */ new Map,objectIds:/* @__PURE__ */ new WeakMap,nextObjectId:1,activeLoadingCount:0,stackExpanded:!1,managerMinimized:!1,resolvedTheme:`dark`,themeMediaQuery:null,themeCleanup:null,managerNode:null,list:null,interactionList:null,toolbar:null,stackCountNode:null,managerCountNode:null,listeners:/* @__PURE__ */ new Map,tasks:/* @__PURE__ */ new Map,groups:/* @__PURE__ */ new Map,dialogStack:[],failedImageKeys:/* @__PURE__ */ new Set,restoredTasks:!1,outsidePointerDownHandler:null,inspectorPromise:null,inspectorApi:null,inspectorRuntime:null,inspectorStyle:null,spaObserver:null,spaCleanup:null,hostRepairFrame:null,historyRestore:null,topLayerActive:!1,topLayerObserver:null,topLayerCleanup:null,taskPersistTimer:null,taskPersistLastAt:0,idleDestroyTimer:null,destroying:!1};try{Object.defineProperty(W,a,{value:q,configurable:!0})}catch{}function ot(e){let t=q.objectIds.get(e);if(t!==void 0)return t;let n=q.nextObjectId++;return q.objectIds.set(e,n),n}function st(e){if(Array.isArray(e))return`Array(${e.length})`;let t=C(()=>Object.prototype.toString.call(e),`[object Object]`);if(t===`[object Map]`)return`Map(${C(()=>e.size,0)})`;if(t===`[object Set]`)return`Set(${C(()=>e.size,0)})`;if(t===`[object Date]`)return C(()=>e.toISOString(),`Date`);if(t===`[object RegExp]`)return C(()=>String(e),`RegExp`);if(/Error\]$/.test(t)){let t=e;return C(()=>`${String(t.name??`Error`)}: ${String(t.message??``)}`,`Error`)}let n=e;return n.nodeType===1&&typeof n.tagName==`string`?`<${C(()=>n.tagName.toLowerCase(),`element`)}${C(()=>n.id?`#${n.id}`:``,``)}>`:`${C(()=>e.constructor?.name||`Object`,`Object`)} {…}`}function ct(e,t){let n=e.createElement(`style`);return n.textContent=`
      ${t===`shadow`?`:host {
          all: initial;
          position: fixed !important;
          inset: 0 !important;
          width: 0 !important;
          height: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
          border: 0 !important;
          overflow: visible !important;
          visibility: visible !important;
          opacity: 1 !important;
          z-index: ${c} !important;
          isolation: isolate !important;
          pointer-events: none !important;
          color-scheme: dark;
        }`:`#${i} {
          all: initial !important;
          position: fixed !important;
          inset: 0 !important;
          width: 0 !important;
          height: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
          border: 0 !important;
          overflow: visible !important;
          visibility: visible !important;
          opacity: 1 !important;
          z-index: ${c} !important;
          isolation: isolate !important;
          pointer-events: none !important;
          color-scheme: dark;
        }`}
      ${t===`shadow`?`
          *,
          *::before,
          *::after {
            box-sizing: border-box;
          }
        `:`
          #${i} *,
          #${i} *::before,
          #${i} *::after {
            box-sizing: border-box;
          }
        `}
      ${t===`shadow`?`
          button,
          input,
          textarea,
          select {
            font: inherit;
          }
        `:`
          #${i} button,
          #${i} input,
          #${i} textarea,
          #${i} select {
            font: inherit;
          }
        `}
      .rod-toast-stack {
        --rod-surface: rgba(23, 23, 23, .985);
        --rod-surface-raised: rgba(28, 28, 29, .992);
        --rod-border: rgba(255, 255, 255, .105);
        --rod-border-strong: rgba(255, 255, 255, .18);
        --rod-text: rgba(232, 232, 232, .96);
        --rod-text-strong: rgba(255, 255, 255, .985);
        --rod-muted: rgba(163, 163, 163, .9);
        --rod-muted-soft: rgba(132, 132, 137, .84);
        --rod-hover: rgba(255, 255, 255, .07);
        --rod-overlay: rgba(255, 255, 255, .05);
        --rod-focus: rgba(255, 255, 255, .34);
        --rod-toast-stack-max-height: 660px;
        --rod-toast-stack-max-viewport: 62dvh;
        --rod-toast-width: min(580px, calc(100vw - 28px));
        --rod-shadow: 0 1px 0 rgba(255, 255, 255, .055) inset, 0 2px 3px rgba(0, 0, 0, .2), 0 18px 46px rgba(0, 0, 0, .38);
        --rod-shadow-raised: 0 1px 0 rgba(255, 255, 255, .07) inset, 0 4px 8px rgba(0, 0, 0, .22), 0 28px 66px rgba(0, 0, 0, .46);
        --rod-ease-spring: cubic-bezier(.16, 1, .3, 1);
        --rod-ease-soft: cubic-bezier(.22, .61, .36, 1);
        position: fixed;
        z-index: ${c};
        isolation: isolate;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 11px;
        pointer-events: none;
        color: var(--rod-text);
        color-scheme: dark;
        font: 440 var(--rod-toaster-font-size, 15px)/var(--rod-toaster-line-height, 1.48) Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }

      .rod-toast-stack[data-theme="light"] {
        --rod-surface: rgba(255, 255, 255, .985);
        --rod-surface-raised: rgba(255, 255, 255, .998);
        --rod-border: rgba(24, 24, 27, .105);
        --rod-border-strong: rgba(24, 24, 27, .17);
        --rod-text: rgba(39, 39, 42, .94);
        --rod-text-strong: rgba(9, 9, 11, .98);
        --rod-muted: rgba(82, 82, 91, .82);
        --rod-muted-soft: rgba(113, 113, 122, .78);
        --rod-hover: rgba(24, 24, 27, .065);
        --rod-overlay: rgba(24, 24, 27, .045);
        --rod-focus: rgba(24, 24, 27, .32);
        --rod-shadow: 0 1px 0 rgba(255, 255, 255, .96) inset, 0 1px 3px rgba(15, 23, 42, .08), 0 18px 48px rgba(15, 23, 42, .15);
        --rod-shadow-raised: 0 1px 0 rgba(255, 255, 255, 1) inset, 0 3px 8px rgba(15, 23, 42, .09), 0 28px 64px rgba(15, 23, 42, .18);
        color-scheme: light;
      }

      .rod-toast-stack[data-position^="top"] {
        top: max(env(safe-area-inset-top, 0px), 16px);
        right: max(env(safe-area-inset-right, 0px), 16px);
        left: max(env(safe-area-inset-left, 0px), 16px);
      }

      .rod-toast-stack[data-position^="bottom"] {
        right: max(env(safe-area-inset-right, 0px), 16px);
        bottom: max(env(safe-area-inset-bottom, 0px), 16px);
        left: max(env(safe-area-inset-left, 0px), 16px);
        flex-direction: column-reverse;
      }

      .rod-toast-stack[data-position$="left"] {
        align-items: flex-start;
      }

      .rod-toast-stack[data-position$="right"] {
        align-items: flex-end;
      }

      .rod-toast-stack__list,
      .rod-toast-stack__toolbar,
      .rod-toast-stack__interactions {
        width: var(--rod-toast-width);
      }

      .rod-toast-stack__interactions {
        position: relative;
        z-index: 4;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 11px;
        min-width: 0;
        pointer-events: none;
      }

      .rod-toast-stack__interactions:empty {
        display: none;
      }

      .rod-toast-stack__interactions .rod-toast {
        pointer-events: auto;
      }

      .rod-toast-stack__interactions .rod-toast[data-dialog-active="false"] {
        display: none!important;
      }

      .rod-toast-stack[data-has-interaction="true"] .rod-toast-stack__manager,
      .rod-toast-stack[data-has-interaction="true"] .rod-toast-stack__toolbar,
      .rod-toast-stack[data-has-interaction="true"] .rod-toast-stack__list {
        visibility: hidden;
        pointer-events: none!important;
      }

      .rod-toast-stack__manager {
        appearance: none;
        position: relative;
        display: none;
        place-items: center;
        align-self: center;
        width: 50px;
        height: 50px;
        padding: 0;
        border: 1px solid var(--rod-border);
        border-radius: 999px;
        outline: 0;
        background: var(--rod-surface);
        color: var(--rod-text-strong);
        box-shadow: var(--rod-shadow-raised);
        pointer-events: auto;
        touch-action: manipulation;
        cursor: pointer;
        animation: rod-toast-manager-enter 480ms var(--rod-ease-spring) both;
        transition: transform 300ms var(--rod-ease-spring), background-color 180ms, border-color 180ms;
      }

      .rod-toast-stack__manager:hover,
      .rod-toast-stack__manager:focus-visible {
        border-color: var(--rod-border-strong);
        background: var(--rod-surface-raised);
        transform: translateY(-2px) scale(1.04);
      }

      .rod-toast-stack__manager svg {
        width: 19px;
        height: 19px;
        animation: rod-toast-spinner 850ms linear infinite;
      }

      .rod-toast-stack__manager-count {
        position: absolute;
        top: -4px;
        right: -5px;
        display: none;
        min-width: 19px;
        height: 19px;
        padding: 0 5px;
        border: 2px solid var(--rod-surface);
        border-radius: 999px;
        background: var(--rod-text-strong);
        color: var(--rod-surface);
        font: 750 9px/15px system-ui, sans-serif;
        text-align: center;
      }

      .rod-toast-stack__manager-count[data-visible="true"] {
        display: block;
      }

      .rod-toast-stack[data-manager-minimized="true"] .rod-toast-stack__manager {
        display: grid;
      }

      .rod-toast-stack[data-manager-minimized="true"] .rod-toast-stack__toolbar,
      .rod-toast-stack[data-manager-minimized="true"] .rod-toast-stack__list {
        display: none!important;
      }

      .rod-toast-stack__toolbar {
        display: none;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        min-height: 48px;
        padding: 7px 8px 7px 16px;
        border: 1px solid var(--rod-border);
        border-radius: 16px;
        background: var(--rod-surface);
        box-shadow: var(--rod-shadow);
        pointer-events: auto;
        user-select: none;
        animation: rod-toast-toolbar-enter 360ms var(--rod-ease-spring) both;
      }

      .rod-toast-stack[data-expanded="true"][data-has-many="true"] .rod-toast-stack__toolbar[data-enabled="true"] {
        display: flex;
      }

      .rod-toast-stack__toolbar-label {
        min-width: 0;
        overflow: hidden;
        color: var(--rod-muted);
        font: 650 12px/1.2 system-ui, sans-serif;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .rod-toast-stack__toolbar-actions {
        display: flex;
        gap: 4px;
      }

      .rod-toast-stack__toolbar-button,
      .rod-toast__close,
      .rod-toast__expand,
      .rod-toast__content-expand,
      .rod-toast__minimize {
        appearance: none;
        border: 1px solid transparent;
        outline: 0;
        background: transparent;
        color: inherit;
        touch-action: manipulation;
        cursor: pointer;
      }

      .rod-toast-stack__toolbar-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 34px;
        padding: 0 11px;
        border-radius: 10px;
        color: var(--rod-muted);
        font: 650 11px/1 system-ui, sans-serif;
        transition: transform 160ms var(--rod-ease-spring), background-color 140ms, border-color 140ms, color 140ms;
      }

      .rod-toast-stack__toolbar-button:hover,
      .rod-toast-stack__toolbar-button:focus-visible {
        border-color: var(--rod-border);
        background: var(--rod-hover);
        color: var(--rod-text-strong);
        transform: translateY(-1px);
      }

      .rod-toast-stack__list {
        position: relative;
        isolation: isolate;
        display: flex;
        flex-direction: column;
        gap: 11px;
        min-width: 0;
        overflow: visible;
        pointer-events: none;
        overscroll-behavior: contain;
        scrollbar-width: thin;
      }

      .rod-toast-stack[data-position^="bottom"] .rod-toast-stack__list {
        flex-direction: column-reverse;
      }

      .rod-toast-stack__list::before,
      .rod-toast-stack__list::after {
        content: "";
        position: absolute;
        inset: 0;
        border: 1px solid var(--rod-border);
        border-radius: 22px;
        background: var(--rod-surface);
        box-shadow: var(--rod-shadow);
        opacity: 0;
        transform-origin: top center;
        pointer-events: none;
        transition: opacity 240ms, transform 480ms var(--rod-ease-spring);
      }

      .rod-toast-stack__list::before {
        z-index: -1;
      }

      .rod-toast-stack__list::after {
        z-index: -2;
      }

      .rod-toast-stack[data-expanded="false"][data-stack-depth="2"] .rod-toast-stack__list::before,
      .rod-toast-stack[data-expanded="false"][data-stack-depth="3"] .rod-toast-stack__list::before {
        opacity: .94;
        transform: translateY(12px) scaleX(.95);
      }

      .rod-toast-stack[data-expanded="false"][data-stack-depth="3"] .rod-toast-stack__list::after {
        opacity: .76;
        transform: translateY(22px) scaleX(.89);
      }

      .rod-toast-stack[data-expanded="true"] .rod-toast-stack__list {
        max-height: min(var(--rod-toast-stack-max-height), var(--rod-toast-stack-max-viewport), 50dvh);
        overflow-x: hidden;
        overflow-y: auto;
        padding: 2px 4px 8px 2px;
        pointer-events: auto;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
        scrollbar-gutter: stable;
      }

      .rod-toast-stack[data-expanded="false"] .rod-toast {
        display: none;
      }

      .rod-toast-stack[data-expanded="false"] .rod-toast[data-stack-index="0"] {
        display: grid;
        cursor: grab;
      }

      .rod-toast {
        --rod-toast-bg: var(--rod-surface);
        --rod-toast-border: var(--rod-border);
        --rod-toast-text: var(--rod-text);
        --rod-toast-accent: rgba(244, 244, 245, .76);
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 15px;
        width: 100%;
        min-width: 0;
        max-width: 100%;
        min-height: 78px;
        max-height: min(72dvh, 760px);
        overflow: auto;
        padding: 17px 14px 17px 18px;
        border: 1px solid var(--rod-toast-border);
        border-radius: var(--rod-toaster-border-radius, 22px);
        background: var(--rod-toast-bg);
        color: var(--rod-toast-text);
        box-shadow: var(--rod-shadow);
        opacity: 0;
        transform: translate3d(0, -14px, 0) scale(.975);
        transform-origin: top center;
        transition: opacity 180ms, transform 260ms var(--rod-ease-spring), border-color 140ms, background-color 140ms;
        pointer-events: auto;
        touch-action: none;
        user-select: text;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        contain: layout paint style;
      }

      .rod-toast-stack[data-position^="bottom"] .rod-toast {
        transform: translate3d(0, 14px, 0) scale(.975);
        transform-origin: bottom center;
      }

      .rod-toast::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: linear-gradient(118deg, rgba(255, 255, 255, .035), transparent 34%, transparent 74%, rgba(255, 255, 255, .012));
        pointer-events: none;
      }

      .rod-toast[data-visible="true"] {
        opacity: 1;
        transform: translate3d(0, 0, 0) scale(1);
      }

      .rod-toast:hover {
        border-color: var(--rod-border-strong);
      }

      .rod-toast-stack[data-theme="light"] .rod-toast {
        background: var(--rod-toast-bg);
      }

      .rod-toast-stack[data-expanded="true"][data-has-many="true"] .rod-toast[data-item-expanded="false"] {
        max-height: 64px;
        min-height: 64px;
        overflow: hidden;
        cursor: pointer;
      }

      .rod-toast-stack[data-expanded="true"][data-has-many="true"] .rod-toast[data-item-expanded="false"] .rod-toast__content {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .rod-toast-stack[data-expanded="true"][data-has-many="true"] .rod-toast[data-item-expanded="true"] {
        max-height: min(68dvh, 720px);
        overflow: auto;
        border-color: var(--rod-border-strong);
        background: var(--rod-surface-raised);
        box-shadow: var(--rod-shadow-raised);
      }

      .rod-toast__icon {
        position: relative;
        display: grid;
        place-items: center;
        width: 26px;
        min-width: 26px;
        height: 26px;
        aspect-ratio: 1/1;
        color: var(--rod-toast-accent);
        user-select: none;
        transition: color 180ms, transform 420ms var(--rod-ease-spring);
      }

      .rod-toast__icon svg {
        width: 22px;
        height: 22px;
        overflow: visible;
      }

      .rod-toast__icon-image {
        display: block;
        width: 100%!important;
        height: 100%!important;
        min-width: 100%;
        max-width: none!important;
        aspect-ratio: 1/1;
        border-radius: 7px;
        background: var(--rod-overlay);
        object-fit: cover;
        object-position: center;
        pointer-events: none;
        user-select: none;
        -webkit-user-drag: none;
      }

      .rod-toast__icon[data-rod-icon-kind="image"] {
        isolation: isolate;
      }

      .rod-toast[data-visible="true"] .rod-toast__icon {
        animation: rod-toast-icon-enter 520ms 90ms var(--rod-ease-spring) both;
      }

      .rod-toast__content {
        position: relative;
        z-index: 1;
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 8px;
        min-width: 0;
        color: inherit;
        font-size: 15px;
        letter-spacing: -.012em;
        line-height: 1.5;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }

      .rod-toast__arg {
        min-width: 0;
        max-width: 100%;
      }

      .rod-toast__actions {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 4px;
        margin: 0;
      }

      .rod-toast__count {
        display: none;
        min-width: 27px;
        height: 27px;
        padding: 0 7px;
        border: 1px solid var(--rod-border);
        border-radius: 999px;
        background: var(--rod-overlay);
        color: var(--rod-muted);
        font: 700 10px/25px system-ui, sans-serif;
        text-align: center;
      }

      .rod-toast__count[data-visible="true"] {
        display: block;
      }

      .rod-toast__close,
      .rod-toast__expand,
      .rod-toast__content-expand,
      .rod-toast__minimize {
        display: grid;
        place-items: center;
        width: 38px;
        min-width: 38px;
        height: 38px;
        padding: 0;
        border-radius: 12px;
        color: var(--rod-muted);
        transition: transform 160ms var(--rod-ease-spring), background-color 140ms, border-color 140ms, color 140ms;
      }

      .rod-toast__close:hover,
      .rod-toast__expand:hover,
      .rod-toast__content-expand:hover,
      .rod-toast__minimize:hover,
      .rod-toast__close:focus-visible,
      .rod-toast__expand:focus-visible,
      .rod-toast__content-expand:focus-visible,
      .rod-toast__minimize:focus-visible {
        border-color: var(--rod-border);
        background: var(--rod-hover);
        color: var(--rod-text-strong);
        transform: scale(1.04);
      }

      .rod-toast__expand,
      .rod-toast__content-expand,
      .rod-toast__minimize {
        display: none;
      }

      .rod-toast[data-has-expanded-content="true"] .rod-toast__content-expand {
        display: grid;
      }

      .rod-toast[data-content-expanded="true"] .rod-toast__content-expand svg {
        transform: rotate(180deg);
      }

      .rod-toast[data-loading="true"] .rod-toast__minimize,
      .rod-toast-stack[data-expanded="true"][data-has-many="true"] .rod-toast__expand {
        display: grid;
      }

      .rod-toast[data-item-expanded="true"] .rod-toast__expand svg {
        transform: rotate(180deg);
      }

      .rod-toast__expanded-panel {
        grid-column: 1 / -1;
        display: grid;
        grid-template-rows: 0fr;
        min-width: 0;
        max-height: 0;
        margin: 0;
        padding: 0;
        overflow: hidden;
        border-top: 0 solid transparent;
        opacity: 0;
        transform: translateY(-5px);
        transition:
          grid-template-rows 260ms var(--rod-ease-spring),
          max-height 260ms var(--rod-ease-spring),
          margin 220ms var(--rod-ease-soft),
          padding 220ms var(--rod-ease-soft),
          border-color 180ms,
          opacity 160ms,
          transform 260ms var(--rod-ease-spring);
      }

      .rod-toast__expanded-inner {
        min-height: 0;
        min-width: 0;
        overflow: hidden;
      }

      .rod-toast[data-content-expanded="true"] .rod-toast__expanded-panel {
        grid-template-rows: 1fr;
        max-height: calc(var(--rod-expanded-max-height, min(42dvh, 360px)) + 18px);
        margin-top: 2px;
        padding-top: 10px;
        border-top-width: 1px;
        border-top-color: var(--rod-border);
        opacity: 1;
        transform: translateY(0);
      }

      .rod-toast__expanded-heading {
        margin: 0 0 8px;
        color: var(--rod-text-strong);
        font: 650 11px/1.3 system-ui, sans-serif;
        letter-spacing: -0.01em;
      }

      .rod-toast__expanded-scroll {
        min-width: 0;
        max-height: var(--rod-expanded-max-height, min(42dvh, 360px));
        overflow-x: hidden;
        overflow-y: auto;
        padding: 1px 4px 3px 1px;
        color: var(--rod-text);
        font-size: 12px;
        line-height: 1.48;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: thin;
        scrollbar-color: var(--rod-border-strong) transparent;
        touch-action: pan-y;
      }

      .rod-toast__expanded-value + .rod-toast__expanded-value {
        margin-top: 8px;
      }

      .rod-token--null {
        color: rgb(216, 180, 254);
      }

      .rod-token--undefined,
      .rod-token--meta {
        color: rgb(212, 212, 216);
      }

      .rod-token--string {
        color: rgb(253, 186, 116);
      }

      .rod-token--number {
        color: rgb(190, 242, 100);
      }

      .rod-token--boolean {
        color: rgb(147, 197, 253);
        font-weight: 600;
      }

      .rod-token--symbol {
        color: rgb(94, 234, 212);
      }

      .rod-token--function {
        color: rgb(253, 224, 71);
      }

      .rod-toast__inspector-placeholder {
        color: var(--rod-muted);
        font-style: italic;
      }

      .rod-toast__loading-copy,
      .rod-toast__confirm-copy,
      .rod-toast__rich-copy,
      .rod-toast__interactive-copy {
        display: grid;
        gap: 6px;
        min-width: 0;
        width: 100%;
      }

      .rod-toast__loading-title,
      .rod-toast__confirm-title,
      .rod-toast__rich-title,
      .rod-toast__interactive-title {
        color: var(--rod-text-strong);
        font: 680 15px/1.34 Inter, system-ui, sans-serif;
        letter-spacing: -.02em;
      }

      .rod-toast__loading-description,
      .rod-toast__confirm-description,
      .rod-toast__rich-description,
      .rod-toast__interactive-description {
        color: var(--rod-muted);
        font: 430 13px/1.5 Inter, system-ui, sans-serif;
        letter-spacing: -.01em;
      }

      .rod-toast[data-loading="true"][data-loading-icon="false"] {
        grid-template-columns: minmax(0, 1fr) auto;
      }

      .rod-toast[data-loading="true"][data-loading-icon="false"] .rod-toast__icon {
        display: none;
      }

      .rod-toast[data-loading="true"][data-loading-content-empty="true"] {
        grid-template-columns: auto auto;
        justify-content: center;
        width: fit-content;
        min-width: 0;
        max-width: min(100%, 280px);
        margin-inline: auto;
      }

      .rod-toast[data-loading="true"][data-loading-content-empty="true"] .rod-toast__content {
        display: none;
      }

      .rod-toast__progress {
        display: grid;
        gap: 7px;
        width: 100%;
        margin-top: 8px;
      }

      .rod-toast__progress-meta {
        display: flex;
        justify-content: flex-end;
        min-height: 14px;
        color: var(--rod-muted-soft);
        font: 650 10px/1 system-ui, sans-serif;
      }

      .rod-toast__progress-track {
        position: relative;
        width: 100%;
        height: 4px;
        overflow: hidden;
        border-radius: 999px;
        background: var(--rod-overlay);
      }

      .rod-toast__progress-bar {
        position: absolute;
        inset: 0 auto 0 0;
        width: var(--rod-loading-progress, 0%);
        border-radius: inherit;
        background: linear-gradient(90deg, color-mix(in srgb, var(--rod-toast-accent) 84%, transparent), var(--rod-toast-accent));
        transition: width 420ms var(--rod-ease-soft);
      }

      .rod-toast:not([data-loading-animation="progress"]) .rod-toast__progress {
        display: none;
      }

      .rod-toast[data-loading-indeterminate="true"] .rod-toast__progress-bar {
        width: 38%;
        animation: rod-toast-progress-indeterminate 1.1s cubic-bezier(.4, 0, .2, 1) infinite;
      }

      .rod-toast[data-loading-state="loading"][data-loading-spinner="true"] {
        animation: rod-toast-spinner 850ms linear infinite;
      }

      .rod-toast[data-loading-state="loading"] .rod-toast__icon[data-rod-icon-kind="image"][data-loading-spinner="true"] {
        animation: none;
      }

      .rod-toast[data-loading-state="loading"] .rod-toast__icon[data-rod-icon-kind="image"][data-loading-spinner="true"]::after {
        content: "";
        position: absolute;
        z-index: 2;
        right: -4px;
        bottom: -4px;
        width: 12px;
        height: 12px;
        border: 2px solid var(--rod-surface);
        border-top-color: var(--rod-toast-accent);
        border-radius: 999px;
        background: var(--rod-surface);
        box-shadow: 0 1px 4px rgba(0, 0, 0, .28);
        animation: rod-toast-spinner 700ms linear infinite;
      }

      .rod-toast[data-loading-state="loading"][data-loading-pulse="true"] {
        animation: rod-toast-pulse 1.35s cubic-bezier(.4, 0, .6, 1) infinite;
      }

      .rod-toast[data-confirm="true"],
      .rod-toast[data-rich="true"],
      .rod-toast[data-interactive="true"] {
        min-width: min(470px, calc(100vw - 28px));
        max-width: min(620px, calc(100vw - 28px));
        padding-block: 19px;
        touch-action: pan-y;
      }

      .rod-toast[data-confirm="true"] .rod-toast__content,
      .rod-toast[data-rich="true"] .rod-toast__content,
      .rod-toast[data-interactive="true"] .rod-toast__content {
        display: block;
        width: 100%;
      }

      .rod-toast[data-confirm="true"] .rod-toast__minimize,
      .rod-toast[data-rich="true"] .rod-toast__minimize,
      .rod-toast[data-interactive="true"] .rod-toast__minimize,
      .rod-toast[data-confirm="true"] .rod-toast__expand,
      .rod-toast[data-rich="true"] .rod-toast__expand,
      .rod-toast[data-interactive="true"] .rod-toast__expand {
        display: none!important;
      }

      .rod-toast__confirm,
      .rod-toast__rich,
      .rod-toast__interactive {
        display: grid;
        gap: 17px;
        width: 100%;
        min-width: 0;
      }

      .rod-toast__interactive-body {
        min-width: 0;
        min-height: 0;
      }

      .rod-toast__confirm-actions,
      .rod-toast__action-bar,
      .rod-toast__task-actions {
        display: flex;
        flex-flow: row wrap;
        align-items: stretch;
        justify-content: flex-end;
        gap: 9px;
        width: 100%;
        container-type: inline-size;
      }

      .rod-toast__confirm-actions::-webkit-scrollbar {
        display: none;
      }

      .rod-toast__confirm-button,
      .rod-toast__action-button,
      .rod-toast__task-button {
        appearance: none;
        display: inline-flex;
        flex: 1 1 max-content;
        align-items: center;
        justify-content: center;
        gap: 7px;
        min-width: min(100%, 108px);
        max-width: 100%;
        min-height: 40px;
        padding: 0 15px;
        border: 1px solid var(--rod-border);
        border-radius: 12px;
        outline: 0;
        background: var(--rod-overlay);
        color: var(--rod-text);
        font: 650 12px/1.2 system-ui, sans-serif;
        cursor: pointer;
        white-space: normal;
        text-wrap: balance;
        transition: transform 160ms var(--rod-ease-spring), background-color 140ms, border-color 140ms, color 140ms;
      }

      .rod-toast__confirm-button span,
      .rod-toast__action-button span,
      .rod-toast__task-button span {
        min-width: 0;
        overflow-wrap: anywhere;
      }

      .rod-toast__confirm-button:hover:not(:disabled),
      .rod-toast__action-button:hover:not(:disabled),
      .rod-toast__task-button:hover:not(:disabled) {
        border-color: var(--rod-border-strong);
        background: var(--rod-hover);
        transform: translateY(-2px);
      }

      .rod-toast__confirm-button:disabled,
      .rod-toast__action-button:disabled,
      .rod-toast__task-button:disabled {
        opacity: .5;
        cursor: wait;
      }

      .rod-toast__confirm-button[data-variant="primary"],
      .rod-toast__action-button[data-variant="primary"] {
        border-color: var(--rod-text-strong);
        background: var(--rod-text-strong);
        color: var(--rod-surface);
      }

      .rod-toast__confirm-button[data-variant="danger"],
      .rod-toast__action-button[data-variant="danger"] {
        border-color: rgba(248, 113, 113, .3);
        background: rgba(127, 29, 29, .22);
        color: rgba(252, 165, 165, .98);
      }

      .rod-toast__confirm-button[data-variant="ghost"],
      .rod-toast__action-button[data-variant="ghost"] {
        border-color: transparent;
        background: transparent;
        color: var(--rod-muted);
      }

      @container (max-width:340px) {
        .rod-toast__confirm-button,
        .rod-toast__action-button,
        .rod-toast__task-button {
          flex-basis: calc(50% - 5px);
        }
      }

      .rod-toast__details {
        overflow: hidden;
        border: 1px solid var(--rod-border);
        border-radius: 12px;
        background: var(--rod-overlay);
      }

      .rod-toast__details summary {
        display: flex;
        align-items: center;
        min-height: 36px;
        padding: 0 11px;
        color: var(--rod-muted);
        font: 600 11px/1 system-ui, sans-serif;
        cursor: pointer;
      }

      .rod-toast__details-body {
        max-height: 280px;
        overflow: auto;
        padding: 10px;
        border-top: 1px solid var(--rod-border);
        font: 11px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }

      .rod-toast__field {
        display: grid;
        gap: 6px;
        min-width: 0;
      }

      .rod-toast__field-label {
        color: var(--rod-muted);
        font: 600 10px/1.2 system-ui, sans-serif;
      }

      .rod-toast__input,
      .rod-toast__select,
      .rod-toast__textarea {
        appearance: none;
        width: 100%;
        min-width: 0;
        min-height: 40px;
        padding: 9px 11px;
        border: 1px solid var(--rod-border);
        border-radius: 12px;
        outline: 0;
        background: var(--rod-overlay);
        color: var(--rod-text-strong);
        font: 16px/1.45 system-ui, sans-serif;
      }

      .rod-toast__textarea {
        min-height: 96px;
        resize: vertical;
      }

      .rod-toast__input:focus,
      .rod-toast__select:focus,
      .rod-toast__textarea:focus {
        border-color: var(--rod-border-strong);
        box-shadow: 0 0 0 4px color-mix(in srgb, var(--rod-focus) 18%, transparent);
      }

      .rod-toast__checkboxes {
        display: grid;
        gap: 7px;
      }

      .rod-toast__checkbox {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        color: var(--rod-muted);
        font: 11px/1.45 system-ui, sans-serif;
        cursor: pointer;
      }

      .rod-toast__checkbox input {
        width: 15px;
        height: 15px;
        margin: 1px 0 0;
        accent-color: var(--rod-text-strong);
      }

      .rod-toast__validation {
        display: none;
        padding: 8px 10px;
        border: 1px solid rgba(248, 113, 113, .24);
        border-radius: 10px;
        background: rgba(127, 29, 29, .16);
        color: rgba(252, 165, 165, .96);
        font: 500 11px/1.45 system-ui, sans-serif;
      }

      .rod-toast__validation[data-visible="true"] {
        display: block;
      }

      .rod-toast__countdown {
        display: none;
        gap: 5px;
        color: var(--rod-muted);
        font: 500 10px/1.2 system-ui, sans-serif;
      }

      .rod-toast__countdown[data-visible="true"] {
        display: grid;
      }

      .rod-toast__countdown-track {
        position: relative;
        height: 3px;
        overflow: hidden;
        border-radius: 999px;
        background: var(--rod-overlay);
      }

      .rod-toast__countdown-bar {
        position: absolute;
        inset: 0 auto 0 0;
        width: var(--rod-countdown-progress, 100%);
        border-radius: inherit;
        background: var(--rod-text);
        transition: width 250ms linear;
      }

      .rod-toast__task-status {
        color: var(--rod-muted-soft);
        font: 650 9px/1 system-ui, sans-serif;
        letter-spacing: .04em;
        text-transform: uppercase;
      }

      .rod-toast[data-completing="true"] {
        align-self: center;
        justify-self: center;
        grid-template-columns: 1fr;
        gap: 0;
        width: 54px;
        min-width: 54px;
        max-width: 54px;
        height: 54px;
        min-height: 54px;
        max-height: 54px;
        padding: 0;
        overflow: hidden;
        border-radius: 999px;
        background: var(--rod-surface);
        box-shadow: var(--rod-shadow-raised);
        cursor: default;
      }

      .rod-toast[data-completing="true"] .rod-toast__content,
      .rod-toast[data-completing="true"] .rod-toast__actions {
        position: absolute;
        opacity: 0;
        pointer-events: none;
      }

      .rod-toast[data-completing="true"] .rod-toast__icon {
        justify-self: center;
        width: 54px;
        min-width: 54px;
        height: 54px;
        margin: 0;
      }

      .rod-toast[data-completing="true"] .rod-icon-check-path {
        stroke-dasharray: 24;
        stroke-dashoffset: 24;
        animation: rod-toast-check-draw 280ms 100ms ease-out forwards;
      }

      .rod-toast[data-success-exit="true"] {
        opacity: 0;
        transform: translate3d(0, -18px, 0) scale(.86);
      }

      @keyframes rod-toast-spinner {
        to {
          transform: rotate(360deg);
        }
      }

      @keyframes rod-toast-pulse {
        0%,
        100% {
          opacity: .55;
          transform: scale(.92);
        }
        50% {
          opacity: 1;
          transform: scale(1.08);
        }
      }

      @keyframes rod-toast-progress-indeterminate {
        0% {
          left: -42%;
        }
        50% {
          left: 42%;
        }
        100% {
          left: 104%;
        }
      }

      @keyframes rod-toast-check-draw {
        to {
          stroke-dashoffset: 0;
        }
      }

      @keyframes rod-toast-icon-enter {
        0% {
          opacity: 0;
          transform: scale(.72) rotate(-9deg);
        }
        62% {
          opacity: 1;
          transform: scale(1.08) rotate(1deg);
        }
        100% {
          opacity: 1;
          transform: scale(1);
        }
      }

      @keyframes rod-toast-toolbar-enter {
        from {
          opacity: 0;
          transform: translateY(-8px) scale(.98);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }

      @keyframes rod-toast-manager-enter {
        0% {
          opacity: 0;
          transform: translateY(-10px) scale(.72);
        }
        70% {
          opacity: 1;
          transform: translateY(1px) scale(1.06);
        }
        100% {
          opacity: 1;
          transform: none;
        }
      }

      @media (max-width:560px) {
        .rod-toast-stack {
          --rod-toast-width: calc(100vw - 16px);
        }
        .rod-toast-stack[data-position^="top"] {
          top: max(env(safe-area-inset-top, 0px), 8px);
          right: 8px;
          left: 8px;
        }
        .rod-toast-stack[data-position^="bottom"] {
          right: 8px;
          bottom: max(env(safe-area-inset-bottom, 0px), 8px);
          left: 8px;
        }
        .rod-toast[data-confirm="true"],
        .rod-toast[data-rich="true"],
        .rod-toast[data-interactive="true"] {
          min-width: 0;
          max-width: none;
        }
        .rod-toast__confirm-actions,
        .rod-toast__action-bar,
        .rod-toast__task-actions {
          gap: 6px;
        }
        .rod-toast__confirm-button,
        .rod-toast__action-button,
        .rod-toast__task-button {
          min-width: min(100%, 96px);
          min-height: 36px;
          padding-inline: 10px;
          font-size: 10px;
        }
      }

      .rod-toast-stack[data-size="compact"] {
        --rod-toast-width: min(420px, calc(100vw - 16px));
        --rod-toaster-font-size: 11px;
        --rod-toaster-line-height: 1;
        gap: 4px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast {
        min-height: 48px;
        max-height: min(64dvh, 620px);
        gap: 9px;
        padding: 8px 6px 8px 10px;
        border-radius: 12px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__icon {
        width: 19px;
        min-width: 19px;
        height: 19px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__icon svg {
        width: 14px;
        height: 14px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__icon-image {
        border-radius: 5px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__content {
        font-size: 13px;
        line-height: 1.38;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__actions {
        gap: 1px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__close,
      .rod-toast-stack[data-size="compact"] .rod-toast__expand,
      .rod-toast-stack[data-size="compact"] .rod-toast__content-expand,
      .rod-toast-stack[data-size="compact"] .rod-toast__minimize {
        width: 31px;
        min-width: 31px;
        height: 31px;
        border-radius: 9px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__loading-copy,
      .rod-toast-stack[data-size="compact"] .rod-toast__confirm-copy,
      .rod-toast-stack[data-size="compact"] .rod-toast__rich-copy,
      .rod-toast-stack[data-size="compact"] .rod-toast__interactive-copy {
        gap: 3px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__loading-title,
      .rod-toast-stack[data-size="compact"] .rod-toast__confirm-title,
      .rod-toast-stack[data-size="compact"] .rod-toast__rich-title,
      .rod-toast-stack[data-size="compact"] .rod-toast__interactive-title {
        font-size: 11px;
        line-height: 1;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__loading-description,
      .rod-toast-stack[data-size="compact"] .rod-toast__confirm-description,
      .rod-toast-stack[data-size="compact"] .rod-toast__rich-description,
      .rod-toast-stack[data-size="compact"] .rod-toast__interactive-description {
        font-size: 11px;
        line-height: 1.4;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast[data-confirm="true"],
      .rod-toast-stack[data-size="compact"] .rod-toast[data-rich="true"],
      .rod-toast-stack[data-size="compact"] .rod-toast[data-interactive="true"] {
        min-width: min(390px, calc(100vw - 16px));
        max-width: min(480px, calc(100vw - 16px));
        padding-block: 12px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__confirm,
      .rod-toast-stack[data-size="compact"] .rod-toast__rich,
      .rod-toast-stack[data-size="compact"] .rod-toast__interactive {
        gap: 11px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast__confirm-button,
      .rod-toast-stack[data-size="compact"] .rod-toast__action-button,
      .rod-toast-stack[data-size="compact"] .rod-toast__task-button {
        min-height: 32px;
        padding: 0 10px;
        border-radius: 9px;
        font-size: 9px;
      }

      .rod-toast-stack[data-size="compact"] .rod-toast[data-visible="true"] .rod-toast__icon {
        animation: none;
      }

      .rod-toast-stack[data-size="comfortable"] {
        --rod-toast-width: min(520px, calc(100vw - 24px));
        --rod-toaster-font-size: 14px;
        --rod-toaster-line-height: 1.46;
        gap: 10px;
      }

      .rod-toast-stack[data-size="comfortable"] .rod-toast {
        min-height: 70px;
        gap: 13px;
        padding: 14px 11px 14px 16px;
        border-radius: 19px;
      }

      .rod-toast-stack[data-size="comfortable"] .rod-toast__content {
        font-size: 14px;
      }

      .rod-toast-stack[data-size="comfortable"] .rod-toast__close,
      .rod-toast-stack[data-size="comfortable"] .rod-toast__expand,
      .rod-toast-stack[data-size="comfortable"] .rod-toast__content-expand,
      .rod-toast-stack[data-size="comfortable"] .rod-toast__minimize {
        width: 36px;
        min-width: 36px;
        height: 36px;
        border-radius: 11px;
      }

      .rod-toast-stack[data-size="comfortable"] .rod-toast[data-confirm="true"],
      .rod-toast-stack[data-size="comfortable"] .rod-toast[data-rich="true"],
      .rod-toast-stack[data-size="comfortable"] .rod-toast[data-interactive="true"] {
        min-width: min(460px, calc(100vw - 24px));
        max-width: min(580px, calc(100vw - 24px));
        padding-block: 16px;
      }

      .rod-toast-stack[data-size="comfortable"] .rod-toast__confirm-button,
      .rod-toast-stack[data-size="comfortable"] .rod-toast__action-button,
      .rod-toast-stack[data-size="comfortable"] .rod-toast__task-button {
        min-height: 38px;
        padding: 0 13px;
      }

      .rod-toast-stack[data-size="large"] {
        --rod-toast-width: min(640px, calc(100vw - 32px));
        --rod-toaster-font-size: 16px;
        --rod-toaster-line-height: 1.52;
        gap: 13px;
      }

      .rod-toast-stack[data-size="large"] .rod-toast {
        min-height: 88px;
        gap: 17px;
        padding: 20px 16px 20px 22px;
        border-radius: 24px;
      }

      .rod-toast-stack[data-size="large"] .rod-toast__icon {
        width: 31px;
        min-width: 31px;
        height: 31px;
      }

      .rod-toast-stack[data-size="large"] .rod-toast__icon svg {
        width: 26px;
        height: 26px;
      }

      .rod-toast-stack[data-size="large"] .rod-toast__icon-image {
        border-radius: 9px;
      }

      .rod-toast-stack[data-size="large"] .rod-toast__content {
        font-size: 16px;
      }

      .rod-toast-stack[data-size="large"] .rod-toast__close,
      .rod-toast-stack[data-size="large"] .rod-toast__expand,
      .rod-toast-stack[data-size="large"] .rod-toast__content-expand,
      .rod-toast-stack[data-size="large"] .rod-toast__minimize {
        width: 44px;
        min-width: 44px;
        height: 44px;
        border-radius: 14px;
      }

      .rod-toast-stack[data-size="large"] .rod-toast__loading-title,
      .rod-toast-stack[data-size="large"] .rod-toast__confirm-title,
      .rod-toast-stack[data-size="large"] .rod-toast__rich-title,
      .rod-toast-stack[data-size="large"] .rod-toast__interactive-title {
        font-size: 17px;
      }

      .rod-toast-stack[data-size="large"] .rod-toast__loading-description,
      .rod-toast-stack[data-size="large"] .rod-toast__confirm-description,
      .rod-toast-stack[data-size="large"] .rod-toast__rich-description,
      .rod-toast-stack[data-size="large"] .rod-toast__interactive-description {
        font-size: 14px;
      }

      .rod-toast-stack[data-size="large"] .rod-toast[data-confirm="true"],
      .rod-toast-stack[data-size="large"] .rod-toast[data-rich="true"],
      .rod-toast-stack[data-size="large"] .rod-toast[data-interactive="true"] {
        min-width: min(560px, calc(100vw - 32px));
        max-width: min(700px, calc(100vw - 32px));
        padding-block: 22px;
      }

      .rod-toast-stack[data-size="large"] .rod-toast__confirm-button,
      .rod-toast-stack[data-size="large"] .rod-toast__action-button,
      .rod-toast-stack[data-size="large"] .rod-toast__task-button {
        min-height: 46px;
        padding: 0 18px;
        font-size: 13px;
      }

      @media (max-width:560px) {
        .rod-toast-stack[data-size="compact"],
        .rod-toast-stack[data-size="comfortable"],
        .rod-toast-stack[data-size="large"] {
          --rod-toast-width: calc(100vw - 16px);
        }
        .rod-toast-stack[data-size="large"] .rod-toast {
          min-height: 78px;
          gap: 14px;
          padding: 17px 12px 17px 16px;
        }
        .rod-toast-stack[data-size="large"] .rod-toast[data-confirm="true"],
        .rod-toast-stack[data-size="large"] .rod-toast[data-rich="true"],
        .rod-toast-stack[data-size="large"] .rod-toast[data-interactive="true"] {
          min-width: 0;
          max-width: none;
        }
      }

      /* Multi loading manager */
      .rod-toast[data-multi-loading="true"] {
        width: min(620px, calc(100vw - 20px));
        max-width: min(620px, calc(100vw - 20px));
        max-height: none;
        overflow: hidden;
        padding: 0;
        grid-template-columns: 1fr;
        gap: 0;
        touch-action: pan-y;
      }

      .rod-toast[data-multi-loading="true"]>.rod-toast__icon,
      .rod-toast[data-multi-loading="true"]>.rod-toast__actions {
        display: none!important;
      }

      .rod-toast[data-multi-loading="true"]>.rod-toast__content {
        display: block;
        width: 100%;
        min-width: 0;
        overflow: hidden;
      }

      .rod-multi-loading {
        display: grid;
        grid-template-rows: auto auto minmax(0, 1fr);
        width: 100%;
        min-width: 0;
        max-height: var(--rod-multi-max-height, min(50dvh, 520px));
        overflow: hidden;
      }

      .rod-multi-loading__header {
        position: relative;
        z-index: 2;
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: start;
        gap: 10px;
        padding: 12px 12px 10px 14px;
        border-bottom: 0;
        background: var(--rod-surface);
      }

      .rod-multi-loading__heading {
        display: grid;
        align-content: start;
        gap: 3px;
        min-width: 0;
        padding-top: 1px;
      }

      .rod-multi-loading__title {
        overflow: hidden;
        color: var(--rod-text-strong);
        font: 720 13px/1.22 system-ui, sans-serif;
        letter-spacing: -.012em;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .rod-multi-loading__summary {
        overflow: hidden;
        color: var(--rod-muted);
        font: 590 10px/1.25 system-ui, sans-serif;
        font-variant-numeric: tabular-nums;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .rod-multi-loading__aggregate {
        display: grid;
        gap: 7px;
        padding: 8px 14px 10px;
        border-top: 1px solid color-mix(in srgb, var(--rod-border) 72%, transparent);
        border-bottom: 1px solid var(--rod-border);
        background: var(--rod-surface);
      }

      .rod-multi-loading__aggregate-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        min-width: 0;
        color: var(--rod-muted);
        font: 650 10px/1.2 system-ui, sans-serif;
        font-variant-numeric: tabular-nums;
      }

      .rod-multi-loading__aggregate-percent {
        color: var(--rod-text-strong);
        font-weight: 720;
      }

      .rod-multi-loading__aggregate-count {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .rod-multi-loading__aggregate-track {
        position: relative;
        width: 100%;
        height: 4px;
        overflow: hidden;
        border-radius: 999px;
        background: var(--rod-overlay);
      }

      .rod-multi-loading__aggregate-bar {
        position: absolute;
        inset: 0 auto 0 0;
        width: var(--rod-multi-aggregate-progress, 0%);
        border-radius: inherit;
        background: var(--rod-text-strong);
        transition: width 320ms var(--rod-ease-soft);
      }

      .rod-multi-loading__header-actions {
        display: flex;
        flex: 0 0 auto;
        align-items: center;
        justify-content: flex-end;
        gap: 5px;
      }

      .rod-multi-loading__header-button {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-width: 32px;
        min-height: 32px;
        padding: 0 9px;
        border: 1px solid var(--rod-border);
        border-radius: 10px;
        background: var(--rod-overlay);
        color: var(--rod-muted);
        font: 650 10px/1 system-ui, sans-serif;
        cursor: pointer;
        touch-action: manipulation;
      }


      .rod-multi-loading__header-button[hidden],
      .rod-multi-loading__button[hidden] {
        display: none !important;
      }

      .rod-multi-loading__header-button:hover {
        border-color: var(--rod-border-strong);
        color: var(--rod-text-strong);
        background: var(--rod-hover);
      }

      .rod-multi-loading__list {
        position: relative;
        display: block;
        min-height: 0;
        height: var(--rod-multi-list-height, min(42dvh, 440px));
        max-height: var(--rod-multi-list-height, min(42dvh, 440px));
        overflow-x: hidden;
        overflow-y: scroll;
        overscroll-behavior: contain;
        touch-action: pan-y;
        pointer-events: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: thin;
        scrollbar-color: var(--rod-border-strong) transparent;
        scrollbar-gutter: stable;
        contain: layout paint;
      }

      .rod-multi-loading__virtual-space {
        position: relative;
        display: block;
        width: 100%;
        min-width: 0;
        min-height: 100%;
      }

      .rod-multi-loading__virtual-space[data-virtualized="true"] {
        contain: layout size style;
      }

      .rod-multi-loading__item[data-virtualized="true"] {
        position: absolute;
        top: var(--rod-multi-virtual-top, 0);
        right: 0;
        left: 0;
        width: 100%;
        min-height: 0;
        max-height: none;
        contain: layout paint style;
      }


      .rod-multi-loading__list[data-empty="true"] {
        height: auto;
        min-height: 90px;
        overflow-y: hidden;
      }

      .rod-multi-loading__empty {
        display: grid;
        place-items: center;
        min-height: 90px;
        padding: 24px;
        color: var(--rod-muted);
        font: 500 11px/1.4 system-ui, sans-serif;
        text-align: center;
      }

      .rod-multi-loading__item {
        --rod-multi-accent: var(--rod-toast-accent);
        position: relative;
        display: grid;
        grid-template-columns: 30px minmax(0, 1fr) auto;
        align-items: center;
        gap: 10px;
        min-height: 58px;
        padding: 9px 10px 9px 12px;
        border-bottom: 1px solid var(--rod-border);
        background: transparent;
        opacity: 1;
        transform: translate3d(0, 0, 0);
        transform-origin: center;
        transition: opacity 260ms ease, transform 340ms var(--rod-ease-spring), max-height 360ms var(--rod-ease-spring), min-height 360ms var(--rod-ease-spring), padding 360ms var(--rod-ease-spring), margin 360ms var(--rod-ease-spring), background-color 220ms, border-color 220ms;
      }

      .rod-multi-loading__item:last-child {
        border-bottom: 0;
      }

      .rod-multi-loading__item[data-status="error"] {
        background: color-mix(in srgb, rgba(251, 113, 133, .12) 60%, transparent);
      }

      .rod-multi-loading__item[data-status="cancelled"] {
        opacity: .62;
      }

      .rod-multi-loading__lead {
        position: relative;
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border: 1px solid var(--rod-border);
        border-radius: 10px;
        background: var(--rod-overlay);
        color: var(--rod-muted);
        transition: width 340ms var(--rod-ease-spring), height 340ms var(--rod-ease-spring), border-radius 340ms var(--rod-ease-spring), background-color 220ms, color 220ms, transform 340ms var(--rod-ease-spring);
      }

      .rod-multi-loading__lead svg {
        width: 15px;
        height: 15px;
      }

      .rod-multi-loading__lead[data-spin="true"] svg {
        animation: rod-toast-spinner 850ms linear infinite;
      }

      .rod-multi-loading__lead .rod-toast__icon-image {
        width: 100%;
        height: 100%;
        border-radius: inherit;
        object-fit: cover;
      }

      .rod-multi-loading__copy {
        display: grid;
        gap: 3px;
        min-width: 0;
        transition: opacity 180ms, width 320ms var(--rod-ease-spring), transform 320ms var(--rod-ease-spring);
      }

      .rod-multi-loading__item-title {
        overflow: hidden;
        color: var(--rod-text-strong);
        font: 650 12px/1.25 system-ui, sans-serif;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .rod-multi-loading__item-description {
        overflow: hidden;
        color: var(--rod-muted);
        font: 500 10px/1.3 system-ui, sans-serif;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .rod-multi-loading__progress {
        display: flex;
        align-items: center;
        gap: 7px;
        margin-top: 2px;
      }

      .rod-multi-loading__track {
        position: relative;
        flex: 1;
        height: 3px;
        overflow: hidden;
        border-radius: 999px;
        background: var(--rod-overlay);
      }

      .rod-multi-loading__bar {
        position: absolute;
        inset: 0 auto 0 0;
        width: var(--rod-multi-progress, 0%);
        border-radius: inherit;
        background: var(--rod-toast-accent);
        transition: width 360ms var(--rod-ease-soft);
      }

      .rod-multi-loading__progress-label {
        min-width: 30px;
        color: var(--rod-muted-soft);
        font: 650 9px/1 ui-monospace, monospace;
        text-align: right;
      }

      .rod-multi-loading__actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 4px;
      }

      .rod-multi-loading__button {
        appearance: none;
        display: grid;
        place-items: center;
        width: 31px;
        height: 31px;
        padding: 0;
        border: 1px solid transparent;
        border-radius: 9px;
        background: transparent;
        color: var(--rod-muted);
        cursor: pointer;
        touch-action: manipulation;
        transition: transform 160ms var(--rod-ease-spring), background-color 140ms, border-color 140ms, color 140ms;
      }

      .rod-multi-loading__button:hover,
      .rod-multi-loading__button:focus-visible {
        border-color: var(--rod-border);
        background: var(--rod-hover);
        color: var(--rod-text-strong);
        transform: scale(1.04);
      }

      .rod-multi-loading__button[data-action="retry"] {
        width: auto;
        display: inline-flex;
        gap: 5px;
        padding-inline: 8px;
        color: rgba(253, 186, 116, .98);
        font: 650 9px/1 system-ui, sans-serif;
      }

      .rod-multi-loading__button[data-action="retry"] svg {
        width: 13px;
        height: 13px;
      }

      .rod-multi-loading__button:disabled {
        opacity: .4;
        cursor: wait;
      }

      .rod-multi-loading__item[data-status="success"] .rod-multi-loading__lead {
        border-color: rgba(74, 222, 128, .36);
        background: rgba(34, 197, 94, .16);
        color: rgb(74, 222, 128);
      }

      .rod-multi-loading__item[data-status="error"] .rod-multi-loading__lead {
        border-color: rgba(251, 113, 133, .34);
        background: rgba(190, 18, 60, .14);
        color: rgb(251, 113, 133);
      }

      .rod-multi-loading__item[data-status="success"] .rod-multi-loading__lead svg {
        animation: rod-multi-loading-check-in 260ms var(--rod-ease-spring) both;
      }

      .rod-multi-loading__item[data-success-exit="true"] {
        pointer-events: none;
        opacity: 0;
        transform: translate3d(0, -12px, 0);
      }

      @keyframes rod-multi-loading-check-in {
        0% {
          opacity: 0;
          transform: scale(.55);
        }

        65% {
          opacity: 1;
          transform: scale(1.12);
        }

        100% {
          opacity: 1;
          transform: scale(1);
        }
      }

      .rod-multi-loading__item[data-removing="true"] {
        min-height: 0!important;
        max-height: 0!important;
        margin: 0!important;
        padding-block: 0!important;
        border-width: 0;
        opacity: 0;
        transform: translate3d(0, -7px, 0) scale(.92);
        overflow: hidden;
      }

      @media (max-width:560px) {
        .rod-toast[data-multi-loading="true"] {
          width: calc(100vw - 12px);
          max-width: calc(100vw - 12px);
          border-radius: 16px;
        }
        .rod-multi-loading {
          max-height: min(50dvh, 430px);
        }
        .rod-multi-loading__header {
          gap: 8px;
          padding: 10px 9px 8px 12px;
        }

        .rod-multi-loading__heading {
          gap: 2px;
        }

        .rod-multi-loading__title {
          font-size: 12px;
          line-height: 1.22;
        }

        .rod-multi-loading__summary {
          font-size: 9.5px;
          line-height: 1.25;
        }

        .rod-multi-loading__aggregate {
          gap: 6px;
          padding: 7px 12px 9px;
        }
        .rod-multi-loading__aggregate {
          gap: 6px;
          padding: 8px 11px 9px;
        }
        .rod-multi-loading__header-button span {
          display: none;
        }
        .rod-multi-loading__header-button {
          width: 32px;
          min-width: 32px;
          height: 32px;
          min-height: 32px;
          padding: 0;
        }
        .rod-multi-loading__list {
          height: min(41dvh, 350px);
          max-height: min(41dvh, 350px);
        }
        .rod-multi-loading__item {
          grid-template-columns: 28px minmax(0, 1fr) auto;
          gap: 8px;
          min-height: 54px;
          padding: 8px;
        }
        .rod-multi-loading__lead {
          width: 28px;
          height: 28px;
        }
        .rod-multi-loading__item-title {
          font-size: 11px;
        }
        .rod-multi-loading__item-description {
          font-size: 9.5px;
        }
        .rod-multi-loading__button {
          width: 29px;
          height: 29px;
        }
        .rod-multi-loading__button[data-action="retry"] span {
          display: none;
        }
        .rod-multi-loading__button[data-action="retry"] {
          width: 29px;
          padding: 0;
        }
      }

      /* Media picker */
      .rod-toast-stack .rod-toast[data-interactive-kind="picker"] {
        width: min(760px, calc(100vw - 20px));
        min-width: min(620px, calc(100vw - 20px));
        max-width: min(760px, calc(100vw - 20px));
        height: min(760px, calc(100dvh - max(env(safe-area-inset-top, 0px), 12px) - max(env(safe-area-inset-bottom, 0px), 12px) - 24px));
        max-height: min(860px, calc(100dvh - max(env(safe-area-inset-top, 0px), 12px) - max(env(safe-area-inset-bottom, 0px), 12px) - 24px));
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: stretch;
        padding: 14px 10px 12px 14px;
        overflow: hidden;
        touch-action: pan-y;
      }

      .rod-toast[data-interactive-kind="picker"]>.rod-toast__icon {
        display: none;
      }

      .rod-toast[data-interactive-kind="picker"]>.rod-toast__content {
        min-height: 0;
        overflow: hidden;
      }

      .rod-toast[data-interactive-kind="picker"]>.rod-toast__actions {
        align-self: start;
      }

      .rod-toast[data-interactive-kind="picker"] .rod-toast__interactive {
        grid-template-rows: auto minmax(0, 1fr);
        grid-auto-rows: auto;
        gap: 11px;
        height: 100%;
        min-height: 0;
        overflow: hidden;
      }

      .rod-toast[data-interactive-kind="picker"] .rod-toast__interactive-body {
        min-height: 0;
        overflow: hidden;
      }

      .rod-toast[data-interactive-kind="picker"] .rod-toast__confirm-actions {
        position: relative;
        z-index: 3;
        flex: none;
        padding-top: 2px;
        overflow: visible;
        background: var(--rod-surface);
      }

      .rod-toast__picker {
        display: grid;
        grid-template-rows: auto minmax(0, 1fr);
        gap: 9px;
        min-width: 0;
        width: 100%;
        height: 100%;
        min-height: 0;
      }

      .rod-toast__picker-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        min-width: 0;
      }

      .rod-toast__picker-count {
        min-width: 0;
        overflow: hidden;
        color: var(--rod-muted);
        font: 620 11px/1.25 ui-sans-serif, system-ui, -apple-system, sans-serif;
        font-variant-numeric: tabular-nums;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .rod-toast__picker-tools {
        display: flex;
        flex: 0 0 auto;
        align-items: center;
        gap: 6px;
      }

      .rod-toast__picker-tool {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 30px;
        padding: 0 9px;
        border: 1px solid var(--rod-border);
        border-radius: 9px;
        outline: 0;
        background: var(--rod-overlay);
        color: var(--rod-muted);
        font: 650 10px/1 ui-sans-serif, system-ui, -apple-system, sans-serif;
        cursor: pointer;
        touch-action: manipulation;
        transition: color 150ms, background-color 150ms, border-color 150ms, opacity 150ms, transform 240ms var(--rod-ease-spring);
      }

      .rod-toast__picker-tool:hover:not(:disabled),
      .rod-toast__picker-tool:focus-visible:not(:disabled) {
        border-color: var(--rod-border-strong);
        background: var(--rod-hover);
        color: var(--rod-text-strong);
        transform: translateY(-1px);
      }

      .rod-toast__picker-tool:active:not(:disabled) {
        transform: translateY(0) scale(.97);
      }

      .rod-toast__picker-tool:disabled {
        cursor: default;
        opacity: .38;
      }

      .rod-toast__picker-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(var(--rod-picker-item-min, 112px), 1fr));
        grid-auto-rows: auto;
        align-content: start;
        align-items: start;
        justify-items: stretch;
        gap: var(--rod-picker-gap, 8px);
        width: 100%;
        height: 100%;
        min-height: 0;
        overflow-x: hidden;
        overflow-y: auto;
        padding: 1px 3px 7px 1px;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        scrollbar-color: var(--rod-border-strong) transparent;
        -webkit-overflow-scrolling: touch;
        scroll-padding: 8px;
      }

      .rod-toast__picker-item {
        appearance: none;
        position: relative;
        isolation: isolate;
        display: block;
        align-self: start;
        width: 100%;
        height: auto;
        min-width: 0;
        min-height: 0;
        padding: 0;
        overflow: hidden;
        border: 1px solid var(--rod-border);
        border-radius: var(--rod-picker-radius, 13px);
        outline: 0;
        background: linear-gradient(145deg, var(--rod-overlay), transparent), var(--rod-surface-raised);
        color: var(--rod-text);
        line-height: 0;
        cursor: pointer;
        touch-action: manipulation;
        contain: layout paint style;
        transition: border-color 170ms, box-shadow 220ms, opacity 170ms, transform 300ms var(--rod-ease-spring);
      }

      /*
       * Do not depend on CSS aspect-ratio for picker cells. WebKit can resolve
       * intrinsic replaced-element sizes incorrectly inside a scrollable grid,
       * producing the tall/overlapping cards seen on iOS. A normal-flow ratio
       * spacer gives Grid a deterministic block-size before any image decodes.
       */
      .rod-toast__picker-item::before {
        content: "";
        display: block;
        width: 100%;
        padding-block-start: var(--rod-picker-aspect-padding, 100%);
        pointer-events: none;
      }

      .rod-toast__picker-item:hover:not(:disabled),
      .rod-toast__picker-item:focus-visible:not(:disabled) {
        border-color: var(--rod-border-strong);
        box-shadow: 0 8px 24px rgba(0, 0, 0, .18), 0 0 0 1px color-mix(in srgb, var(--rod-text-strong) 7%, transparent);
        transform: translateY(-2px) scale(1.012);
      }

      .rod-toast__picker-item:active:not(:disabled) {
        transform: scale(.985);
      }

      .rod-toast__picker-item[data-selected="true"] {
        border-color: color-mix(in srgb, var(--rod-text-strong) 62%, var(--rod-border));
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--rod-text-strong) 72%, transparent) inset, 0 10px 28px rgba(0, 0, 0, .2);
      }

      .rod-toast__picker-item:disabled {
        cursor: default;
        opacity: .38;
        filter: grayscale(.35);
      }

      @supports (-webkit-touch-callout: none) {
        .rod-toast__picker-grid {
          grid-auto-flow: row;
        }

        .rod-toast__picker-item {
          transform: none !important;
        }
      }

      .rod-toast__picker-media {
        position: absolute;
        inset: 0;
        z-index: 0;
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        background: var(--rod-overlay);
        pointer-events: none;
        user-select: none;
        -webkit-user-drag: none;
        transition: filter 220ms, transform 420ms var(--rod-ease-spring);
      }

      .rod-toast__picker-item:hover:not(:disabled) .rod-toast__picker-media {
        transform: scale(1.035);
      }

      .rod-toast__picker-item[data-selected="false"] .rod-toast__picker-media {
        filter: saturate(.76) brightness(.78);
      }

      .rod-toast-stack[data-theme="light"] .rod-toast__picker-item[data-selected="false"] .rod-toast__picker-media {
        filter: saturate(.82) brightness(.93);
      }

      .rod-toast__picker-shade {
        position: absolute;
        inset: 0;
        z-index: 1;
        background: linear-gradient(to top, rgba(0, 0, 0, .48), transparent 46%);
        pointer-events: none;
        opacity: .66;
        transition: opacity 180ms;
      }

      .rod-toast__picker-item[data-selected="true"] .rod-toast__picker-shade {
        opacity: .32;
      }

      .rod-toast__picker-check {
        position: absolute;
        top: 8px;
        right: 8px;
        z-index: 3;
        display: grid;
        place-items: center;
        width: 25px;
        height: 25px;
        border: 1px solid rgba(255, 255, 255, .42);
        border-radius: 999px;
        background: rgba(10, 10, 11, .48);
        color: rgba(255, 255, 255, .96);
        box-shadow: 0 2px 8px rgba(0, 0, 0, .2), 0 1px 0 rgba(255, 255, 255, .14) inset;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        opacity: .78;
        transform: scale(.9);
        transition: opacity 160ms, transform 300ms var(--rod-ease-spring), background-color 160ms, border-color 160ms;
        pointer-events: none;
      }

      .rod-toast__picker-check svg {
        width: 14px;
        height: 14px;
        stroke-width: 2.4;
        opacity: 0;
        transform: scale(.6);
        transition: opacity 160ms, transform 280ms var(--rod-ease-spring);
      }

      .rod-toast__picker-item[data-selected="true"] .rod-toast__picker-check {
        border-color: rgba(255, 255, 255, .88);
        background: rgba(250, 250, 250, .96);
        color: rgba(20, 20, 21, .98);
        opacity: 1;
        transform: scale(1);
      }

      .rod-toast__picker-item[data-selected="true"] .rod-toast__picker-check svg {
        opacity: 1;
        transform: scale(1);
      }

      .rod-toast__picker-index,
      .rod-toast__picker-kind {
        position: absolute;
        z-index: 3;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 22px;
        min-height: 21px;
        padding: 0 6px;
        border: 1px solid rgba(255, 255, 255, .22);
        border-radius: 999px;
        background: rgba(10, 10, 11, .48);
        color: rgba(255, 255, 255, .94);
        box-shadow: 0 2px 8px rgba(0, 0, 0, .16);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        font: 700 9px/1 ui-sans-serif, system-ui, -apple-system, sans-serif;
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }

      .rod-toast__picker-index {
        bottom: 8px;
        left: 8px;
      }

      .rod-toast__picker-kind {
        right: 8px;
        bottom: 8px;
        gap: 4px;
        min-width: 0;
        padding-inline: 6px;
        text-transform: uppercase;
      }

      .rod-toast__picker-kind svg {
        width: 11px;
        height: 11px;
      }

      .rod-toast__picker-index[hidden],
      .rod-toast__picker-kind[hidden],
      .rod-toast__picker-label[hidden] {
        display: none!important;
      }

      .rod-toast__picker-label {
        position: absolute;
        right: 8px;
        bottom: 8px;
        left: 38px;
        z-index: 2;
        overflow: hidden;
        color: rgba(255, 255, 255, .96);
        font: 650 10px/1.2 ui-sans-serif, system-ui, -apple-system, sans-serif;
        text-align: left;
        text-overflow: ellipsis;
        text-shadow: 0 1px 5px rgba(0, 0, 0, .58);
        white-space: nowrap;
        pointer-events: none;
      }

      .rod-toast__picker-label[data-has-kind="true"] {
        right: 58px;
      }

      .rod-toast__picker-empty {
        display: grid;
        place-items: center;
        min-height: 150px;
        padding: 24px;
        border: 1px dashed var(--rod-border);
        border-radius: 13px;
        color: var(--rod-muted);
        background: var(--rod-overlay);
        font: 500 12px/1.5 ui-sans-serif, system-ui, -apple-system, sans-serif;
        text-align: center;
      }

      .rod-toast__picker-item[data-media-error="true"]::after {
        content: "Preview unavailable";
        position: absolute;
        inset: 0;
        z-index: 2;
        display: grid;
        place-items: center;
        padding: 12px;
        background: var(--rod-surface-raised);
        color: var(--rod-muted);
        font: 600 10px/1.3 system-ui, sans-serif;
        text-align: center;
      }

      @media (max-width:560px) {
        .rod-toast-stack .rod-toast[data-interactive-kind="picker"] {
          width: calc(100vw - 10px);
          min-width: 0;
          max-width: calc(100vw - 10px);
          height: calc(100dvh - max(env(safe-area-inset-top, 0px), 8px) - max(env(safe-area-inset-bottom, 0px), 8px) - 12px);
          max-height: none;
          padding: 11px 8px 9px 11px;
          border-radius: 17px;
        }
        .rod-toast[data-interactive-kind="picker"] .rod-toast__interactive {
          gap: 9px;
        }
        .rod-toast[data-interactive-kind="picker"] .rod-toast__interactive-copy {
          gap: 3px;
        }
        .rod-toast[data-interactive-kind="picker"] .rod-toast__interactive-title {
          font-size: 13px;
        }
        .rod-toast[data-interactive-kind="picker"] .rod-toast__interactive-description {
          font-size: 11px;
          line-height: 1.35;
        }
        .rod-toast__picker {
          gap: 7px;
        }
        .rod-toast__picker-grid {
          grid-template-columns: repeat(auto-fill, minmax(var(--rod-picker-item-min-mobile, 104px), 1fr));
          gap: 6px;
          padding-bottom: 5px;
        }
        .rod-toast__picker-toolbar {
          align-items: center;
          flex-direction: row;
          gap: 6px;
        }
        .rod-toast__picker-tools {
          width: auto;
          gap: 4px;
        }
        .rod-toast__picker-tool {
          flex: 0 0 auto;
          min-height: 28px;
          padding-inline: 8px;
          font-size: 9px;
        }
        .rod-toast[data-interactive-kind="picker"] .rod-toast__confirm-actions {
          gap: 6px;
          padding-top: 0;
        }
        .rod-toast[data-interactive-kind="picker"] .rod-toast__confirm-button {
          min-height: 38px!important;
        }
        .rod-toast__picker-label {
          font-size: 9px;
        }
      }

      @media (prefers-reduced-motion:reduce) {
        .rod-toast,
        .rod-toast__content,
        .rod-toast__actions,
        .rod-toast__icon,
        .rod-toast__expand svg,
        .rod-toast__content-expand svg,
        .rod-toast__expanded-panel,
        .rod-toast-stack__list::before,
        .rod-toast-stack__list::after,
        .rod-toast__picker-item,
        .rod-toast__picker-media,
        .rod-toast__picker-check {
          transition-duration: 1ms!important;
          animation-duration: 1ms!important;
        }
      }
    `,n}function lt(e=q.config.theme){if(e===`dark`||e===`light`)return e;let t=q.hostWindow??H;return C(()=>t.matchMedia?.(`(prefers-color-scheme: light)`)?.matches===!0,!1)?`light`:`dark`}function ut(e,t){if(!e)return;let n=S(l,t)?t:`default`,r=`${q.resolvedTheme}:${n}`;if(e.dataset.rodPalette===r)return;let i=d[q.resolvedTheme][n];e.style.setProperty(`--rod-toast-bg`,i.bg),e.style.setProperty(`--rod-toast-border`,i.border),e.style.setProperty(`--rod-toast-text`,i.text),e.style.setProperty(`--rod-toast-accent`,i.accent),e.dataset.type=n,e.dataset.rodPalette=r}function dt(){let e=q.resolvedTheme;q.resolvedTheme=lt(),q.container&&(q.container.dataset.theme=q.resolvedTheme),q.hostElement&&(q.hostElement.dataset.rodToasterTheme=q.resolvedTheme);for(let e of q.toasts)ut(e.node,e.options.type);return e!==q.resolvedTheme}function en(){if(q.themeCleanup?.(),q.themeCleanup=null,q.themeMediaQuery=null,q.config.theme!==`auto`){dt();return}let e=q.hostWindow??H,t=C(()=>e.matchMedia?.(`(prefers-color-scheme: light)`)??null,null);if(!t){dt();return}let n=()=>{dt()&&q.api&&Y(`theme:change`,{theme:q.config.theme,resolvedTheme:q.resolvedTheme})};typeof t.addEventListener==`function`?(t.addEventListener(`change`,n),q.themeCleanup=()=>t.removeEventListener(`change`,n)):(t.addListener(n),q.themeCleanup=()=>t.removeListener(n)),q.themeMediaQuery=t,dt()}function tn(){let t=q.config.objectInspectorSrc?.trim();if(t)return t;let n=C(()=>U.ROD_OBJECT_INSPECTOR_SRC,void 0);if(typeof n==`string`&&n.trim())return n.trim();let r=[q.hostDocument,e.document].filter(e=>!!e);for(let e of r){let t=C(()=>e.currentScript,null),n=C(()=>Array.from(e.scripts),[]),r=t&&String(t.tagName).toUpperCase()===`SCRIPT`?[t,...n.reverse()]:n.reverse();for(let e of r){let t=C(()=>e.src,``);if(t&&/toaster(?:\.min)?\.js(?:[?#].*)?$/i.test(t))return t.replace(/toaster(?:\.min)?\.js([?#].*)?$/i,`object-inspector.js$1`)}}return`object-inspector.js`}function nn(){if(q.inspectorApi)return q.inspectorApi;for(let t of[q.hostWindow,H,e]){if(!t)continue;let e=C(()=>t.RodObjectInspector??null,null);if(e)return e}return null}function rn(e){return{inspectDepth:e.inspectDepth,inspectItems:e.inspectItems,previewItems:e.previewItems,showPrototype:e.showPrototype,showNonEnumerable:e.showNonEnumerable,showObjectLength:e.showObjectLength,virtualize:e.virtualizeInspector,virtualizeAfter:e.virtualizeAfter,virtualRowHeight:e.virtualRowHeight,virtualOverscan:e.virtualOverscan,virtualMaxHeight:e.virtualMaxHeight,unmountOnCollapse:e.unmountInspectorOnCollapse}}function an(e){if(!q.renderRoot||!q.hostDocument||q.inspectorStyle?.isConnected)return;let t=e.createStyle(q.hostDocument);q.renderRoot.appendChild(t),q.inspectorStyle=t}function on(e){if(an(e),q.inspectorRuntime)return q.inspectorRuntime;let t=q.hostWindow??H,n=q.hostDocument??t.document;return q.inspectorRuntime=e.create({window:t,document:n,maxZIndex:c,options:rn(q.config),getHost:()=>({window:q.hostWindow??H,document:q.hostDocument??H.document})}),q.inspectorRuntime}function sn(){let e=nn();if(e)return q.inspectorApi=e,on(e),Promise.resolve(e);if(q.inspectorPromise)return q.inspectorPromise;let t=q.hostWindow??H,n=C(()=>t.document,null);if(!n)return Promise.reject(/* @__PURE__ */ Error(`Object Inspector host document unavailable`));let i=tn(),a=C(()=>Array.from(n.scripts).find(e=>e.dataset.rodObjectInspectorSrc===i)??null,null),o=a??n.createElement(`script`);return q.inspectorPromise=new Promise((e,s)=>{let c=!1,l=t.setTimeout(()=>{c||(c=!0,q.inspectorPromise=null,u(),s(/* @__PURE__ */ Error(`Timed out loading ${r} from ${i}`)))},q.config.objectInspectorLoadTimeout),u=()=>{o.removeEventListener(`load`,f),o.removeEventListener(`error`,p)},d=n=>{c||(c=!0,t.clearTimeout(l),u(),q.inspectorApi=n,on(n),e(n))},f=()=>{let e=nn();e?d(e):p()},p=()=>{c||(c=!0,t.clearTimeout(l),u(),q.inspectorPromise=null,s(/* @__PURE__ */ Error(`Failed to load ${r} from ${i}`)))};if(o.addEventListener(`load`,f),o.addEventListener(`error`,p),!a)o.src=i,o.async=!0,o.dataset.rodObjectInspectorSrc=i,(n.head??n.documentElement).appendChild(o);else{let e=nn();e&&d(e)}}),q.inspectorPromise}function J(e){return!!(q.listeners.get(e)?.size||q.listeners.get(`*`)?.size)}function Y(e,t={}){let n={event:e,timestamp:Date.now(),...t},r=q.listeners.get(e);if(r)for(let e of r)C(()=>e(n),void 0);if(e!==`*`){let e=q.listeners.get(`*`);if(e)for(let t of e)C(()=>t(n),void 0)}return n}function cn(e,t){let n=String(e||`*`),r=q.listeners.get(n)??/* @__PURE__ */ new Set;return r.add(t),q.listeners.set(n,r),()=>{r.delete(t),r.size||q.listeners.delete(n)}}function X(e,t,n){e.dataset[t]!==n&&(e.dataset[t]=n)}function ln(e,t){e.textContent!==t&&(e.textContent=t)}function un(){return q.toasts.filter(e=>e.options.lane!==`interaction`&&!e.removed)}function dn(){return q.toasts.filter(e=>e.options.lane===`notification`&&!e.removed)}function er(){return q.dialogStack.at(-1)??null}function tr(e){return er()?.record===e}function nr(){let e=er();for(let t of q.dialogStack){let n=t===e&&!t.record.removed;t.record.node.dataset.dialogActive=String(n),t.record.node.setAttribute(`aria-hidden`,String(!n)),t.record.node.inert=!n}q.container&&X(q.container,`hasInteraction`,String(!!e))}function rr(e){let t=q.dialogStack.findIndex(t=>t.record===e);if(t<0)return;let[n]=q.dialogStack.splice(t,1);nr(),(q.hostWindow??H).queueMicrotask(()=>{let e=er();e?.record.node.isConnected?C(()=>e.record.node.focus({preventScroll:!0}),void 0):n?.previousFocus?.isConnected&&C(()=>n.previousFocus?.focus({preventScroll:!0}),void 0)})}function Z(e){let t=un().length;return q.managerMinimized=!!e&&t>0,ir(),!q.managerMinimized&&t>1&&or(!0),q.managerMinimized}function ir(){let e=q.container;if(!e)return;let t=un(),n=t.length,r=0;for(let e=n-1,i=0;e>=0;--e,i+=1){let n=t[e];X(n.node,`stackIndex`,String(i)),n.node.dataset.itemExpanded||(n.node.dataset.itemExpanded=`false`),(n.options.lane===`task`||n.options.metadata?.taskId)&&(r+=1)}n===0&&(q.managerMinimized=!1),n<=1&&(q.stackExpanded=!1);let i=Math.min(3,Math.max(1,Number(q.config.stackVisible)||1)),a=Math.min(n,i),o=!q.config.stacked||q.stackExpanded||n<=1,s=w(Number(q.config.stackViewportRatio)||m.stackViewportRatio,.2,.8);X(e,`stacked`,String(q.config.stacked)),X(e,`managerMinimized`,String(q.managerMinimized)),X(e,`expanded`,String(o)),X(e,`stackDepth`,String(a)),X(e,`count`,String(n)),X(e,`hasMany`,String(n>1)),X(e,`hasInteraction`,String(!!er())),X(e,`size`,q.config.size);let c=`${Math.max(180,q.config.stackMaxHeight)}px`,l=`${Math.round(s*100)}dvh`;if(e.style.getPropertyValue(`--rod-toast-stack-max-height`)!==c&&e.style.setProperty(`--rod-toast-stack-max-height`,c),e.style.getPropertyValue(`--rod-toast-stack-max-viewport`)!==l&&e.style.setProperty(`--rod-toast-stack-max-viewport`,l),q.toolbar&&X(q.toolbar,`enabled`,String(q.config.stackToolbar)),q.stackCountNode&&ln(q.stackCountNode,r?`${r} ${r===1?`task`:`tasks`} · ${n} ${n===1?`toast`:`toasts`}`:`${n} ${n===1?`toast`:`toasts`}`),q.managerCountNode){let e=r||n;ln(q.managerCountNode,String(e)),X(q.managerCountNode,`visible`,String(e>1))}if(q.managerNode){let e=r?`Restore ${r} active ${r===1?`task`:`tasks`}`:`Restore active toasts`;q.managerNode.title!==e&&(q.managerNode.title=e)}}function ar(e,t){if(!(e.removed||e.options.lane===`interaction`)){for(let n of un())X(n.node,`itemExpanded`,String(n===e&&t));t&&C(()=>e.node.scrollIntoView({block:`nearest`,inline:`nearest`}),void 0)}}function or(e){let t=un();if(!q.config.stacked||t.length<=1){q.stackExpanded=!1;for(let e of t)X(e.node,`itemExpanded`,`false`);ir()}else{if(q.stackExpanded=!!e,q.stackExpanded){let e=!1;for(let n of t)if(n.node.dataset.itemExpanded===`true`){e=!0;break}if(!e){let e=t[t.length-1];e&&ar(e,!0)}}else for(let e of t)X(e.node,`itemExpanded`,`false`);ir()}}function sr(e){e.removed||ar(e,e.node.dataset.itemExpanded!==`true`)}function cr(e){return(typeof e.composedPath==`function`?e.composedPath():[e.target]).some(e=>D(e)&&e.matches(`button,a,summary,details,input,textarea,select,option,[contenteditable='true'],[role='button']`))}function lr(e){if(!q.config.stacked||cr(e))return;let t=e.target,n=D(t)?t.closest(`.rod-toast`):null;if(!n||n.dataset.suppressStackClick===`true`)return;let r=function(e){let t=q.recordsByNode.get(e);return t&&!t.removed?t:null}(n);if(r){if(q.stackExpanded)sr(r);else{if(q.toasts.length<=1||n.dataset.stackIndex!==`0`)return;or(!0),ar(r,!0)}}}function ur(e){for(let[t,n]of[[`all`,`initial`],[`position`,`fixed`],[`inset`,`0`],[`top`,`0`],[`right`,`0`],[`bottom`,`0`],[`left`,`0`],[`width`,`0`],[`height`,`0`],[`min-width`,`0`],[`min-height`,`0`],[`max-width`,`none`],[`max-height`,`none`],[`margin`,`0`],[`padding`,`0`],[`border`,`0`],[`outline`,`0`],[`background`,`transparent`],[`overflow`,`visible`],[`visibility`,`visible`],[`opacity`,`1`],[`clip`,`auto`],[`clip-path`,`none`],[`filter`,`none`],[`transform`,`none`],[`perspective`,`none`],[`mask`,`none`],[`mix-blend-mode`,`normal`],[`isolation`,`isolate`],[`z-index`,`2147483647`],[`pointer-events`,`none`]])(e.style.getPropertyValue(t)!==n||e.style.getPropertyPriority(t)!==`important`)&&e.style.setProperty(t,n,`important`)}function dr(e=q.hostElement){return e?.isConnected?C(()=>e.matches(`:popover-open`),!1):!1}function ei(){let e=q.hostElement;q.topLayerCleanup?.(),q.topLayerCleanup=null,q.topLayerObserver?.disconnect(),q.topLayerObserver=null,e&&(dr(e)&&C(()=>e.hidePopover?.(),void 0),e.removeAttribute(`popover`),e.dataset.rodToasterTopLayer=`z-index`,ur(e)),q.topLayerActive=!1}function ti(e=!1){let t=q.hostElement;if(!t?.isConnected)return q.topLayerActive=!1,!1;if(ur(t),!q.config.useTopLayer||typeof t.showPopover!=`function`)return t.dataset.rodToasterTopLayer=`z-index`,q.topLayerActive=!1,!1;t.setAttribute(`popover`,`manual`);let n=dr(t);return e&&n&&C(()=>t.hidePopover?.(),void 0),dr(t)||C(()=>t.showPopover?.(),void 0),q.topLayerActive=dr(t),t.dataset.rodToasterTopLayer=q.topLayerActive?`popover`:`z-index`,q.topLayerActive}function ni(e,t){if(q.topLayerCleanup?.(),q.topLayerCleanup=null,q.topLayerObserver?.disconnect(),q.topLayerObserver=null,!q.config.useTopLayer||!q.hostElement){ti(!1);return}let n=t=>{if(!q.toasts.length)return;let n=t;t.target===q.hostElement?e.queueMicrotask(()=>{q.toasts.length&&!dr()&&ti(!1)}):(typeof n.newState!=`string`||n.newState===`open`)&&e.queueMicrotask(()=>{q.toasts.length&&ti(!0)})};if(t.addEventListener(`toggle`,n,!0),t.addEventListener(`fullscreenchange`,n,!0),t.addEventListener(`webkitfullscreenchange`,n,!0),typeof e.MutationObserver==`function`&&t.documentElement){let n=new e.MutationObserver(t=>{for(let n of t){let t=n.target;if(D(t)&&t!==q.hostElement&&t.matches(`dialog[open]`)){e.queueMicrotask(()=>{q.toasts.length&&ti(!0)});break}}});n.observe(t.documentElement,{subtree:!0,attributes:!0,attributeFilter:[`open`]}),q.topLayerObserver=n}q.topLayerCleanup=()=>{t.removeEventListener(`toggle`,n,!0),t.removeEventListener(`fullscreenchange`,n,!0),t.removeEventListener(`webkitfullscreenchange`,n,!0),q.topLayerObserver?.disconnect(),q.topLayerObserver=null,q.topLayerCleanup=null},ti(!1)}function ri(){q.hostDocument&&q.outsidePointerDownHandler&&q.hostDocument.removeEventListener(`pointerdown`,q.outsidePointerDownHandler,!0),q.outsidePointerDownHandler=null}function ii(){if(!q.config.persistAcrossSpaNavigation||q.hostRepairFrame!==null)return;let e=q.hostWindow??H,t=e.requestAnimationFrame?.bind(e)??(t=>e.setTimeout(()=>t(performance.now()),0));q.hostRepairFrame=t(()=>{q.hostRepairFrame=null,q.toasts.length&&(ci(),ti(!1))})}function ai(e,t){if(!q.config.persistAcrossSpaNavigation||(q.spaCleanup&&q.hostWindow!==e&&q.spaCleanup(),q.spaCleanup))return;let n=[],r=()=>{q.config.minimizeOnSpaNavigation&&q.activeLoadingCount>0&&Z(!0),ii()};e.addEventListener(`popstate`,r),e.addEventListener(`hashchange`,r),e.addEventListener(`rod:toaster:navigation`,r),n.push(()=>{e.removeEventListener(`popstate`,r),e.removeEventListener(`hashchange`,r),e.removeEventListener(`rod:toaster:navigation`,r)});let i=()=>{ac()};e.addEventListener(`pagehide`,i),n.push(()=>e.removeEventListener(`pagehide`,i));let a=e;if(!C(()=>!!a[s],!1)){let t=e.history,r={},i={};for(let n of[`pushState`,`replaceState`]){let a=t[n];r[n]=a;let o=function(t,n,r){Reflect.apply(a,this,[t,n,r]),C(()=>e.dispatchEvent(new e.CustomEvent(`rod:toaster:navigation`)),!1)};i[n]=o,t[n]=o}C(()=>{Object.defineProperty(a,s,{value:!0,configurable:!0})},void 0),q.historyRestore=()=>{for(let e of[`pushState`,`replaceState`]){let n=r[e],a=i[e];n&&a&&t[e]===a&&(t[e]=n)}C(()=>{delete a[s]},void 0)},n.push(()=>{q.historyRestore?.(),q.historyRestore=null})}typeof e.MutationObserver==`function`&&t.documentElement&&(q.spaObserver=new e.MutationObserver(()=>{q.toasts.length&&q.hostElement&&!q.hostElement.isConnected&&ii()}),q.spaObserver.observe(t.documentElement,{childList:!0}),n.push(()=>{q.spaObserver?.disconnect(),q.spaObserver=null})),q.spaCleanup=()=>{n.forEach(e=>C(e,void 0)),q.spaCleanup=null}}function oi(e={}){ri(),q.topLayerCleanup?.(),q.topLayerCleanup=null,q.topLayerObserver?.disconnect(),q.topLayerObserver=null,q.topLayerActive=!1,q.inspectorRuntime?.clearHighlight?.(),q.themeCleanup?.(),q.themeCleanup=null,q.themeMediaQuery=null,e.keepPersistence||q.spaCleanup?.(),q.idleDestroyTimer!==null&&((q.hostWindow??H).clearTimeout(q.idleDestroyTimer),q.idleDestroyTimer=null),q.hostElement?.remove(),q.hostElement=null,q.shadowRoot=null,q.renderRoot=null,q.hostMode=null,q.container=null,q.managerNode=null,q.managerCountNode=null,q.list=null,q.interactionList=null,q.toolbar=null,q.stackCountNode=null,q.inspectorRuntime=null,q.inspectorStyle=null,q.stackExpanded=!1,q.managerMinimized=!1}function si(){if(q.toasts.length||!q.hostElement)return;dr()&&C(()=>q.hostElement.hidePopover?.(),void 0),q.topLayerActive=!1,q.hostElement.dataset.rodToasterTopLayer=`idle`,q.idleDestroyTimer!==null&&((q.hostWindow??H).clearTimeout(q.idleDestroyTimer),q.idleDestroyTimer=null);let e=Math.max(0,Number(q.config.idleHostTtl)||0);e>0&&(q.idleDestroyTimer=(q.hostWindow??H).setTimeout(()=>{q.idleDestroyTimer=null,q.toasts.length||oi({keepPersistence:q.config.persistAcrossSpaNavigation})},e))}function ci(){if(q.hostElement?.isConnected&&q.hostWindow&&q.hostDocument&&q.container&&q.list&&q.interactionList)return ur(q.hostElement),ti(!1),{window:q.hostWindow,document:q.hostDocument,container:q.container,list:q.list,interactionList:q.interactionList};let t=ue(e),n=C(()=>t.document,null);if(!n)return null;let r=n.documentElement??n.body;if(!r)return null;if(q.hostElement&&!q.hostElement.isConnected&&q.hostDocument===n&&q.container&&q.list&&q.interactionList)return ur(q.hostElement),r.appendChild(q.hostElement),ni(t,n),ai(t,n),ti(!0),ir(),{window:q.hostWindow??t,document:q.hostDocument,container:q.container,list:q.list,interactionList:q.interactionList};q.hostElement?.isConnected?oi():ri();let a=n.createElement(`div`);a.id=i,q.config.useTopLayer&&typeof a.showPopover==`function`&&a.setAttribute(`popover`,`manual`),ur(a);let o=null,s=a,c=`light-dom`;if(q.config.useShadowRoot){if(o=C(()=>a.attachShadow({mode:q.config.shadowRootMode}),null))s=o,c=`shadow`;else if(!q.config.fallbackToLightDom)return null}o||(a.dataset.rodToasterFallback=`light-dom`),a.dataset.rodToasterHostMode=c;let l=n.createElement(`div`),u=n.createElement(`button`),d=n.createElement(`span`),f=n.createElement(`div`),p=n.createElement(`div`),m=n.createElement(`div`),h=n.createElement(`button`),g=n.createElement(`button`),_=n.createElement(`button`),v=n.createElement(`div`),y=n.createElement(`div`);l.className=`rod-toast-stack`,l.dataset.position=q.config.position,l.dataset.theme=q.resolvedTheme,l.dataset.size=q.config.size,l.dataset.expanded=`true`,l.dataset.stackDepth=`0`,l.dataset.managerMinimized=String(q.managerMinimized),u.type=`button`,u.className=`rod-toast-stack__manager`,u.append(B(n,`loader-circle`,19)),d.className=`rod-toast-stack__manager-count`,d.textContent=`0`,d.dataset.visible=`false`,u.append(d),u.setAttribute(`aria-label`,`Restore active toast tasks`),u.title=`Restore active tasks`,u.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),Z(!1)}),f.className=`rod-toast-stack__toolbar`,f.dataset.enabled=String(q.config.stackToolbar),p.className=`rod-toast-stack__toolbar-label`,p.textContent=`0 toasts`,m.className=`rod-toast-stack__toolbar-actions`;let b=(e,t,r,i)=>{e.type=`button`,e.className=`rod-toast-stack__toolbar-button`,e.append(B(n,t,14));let a=n.createElement(`span`);a.textContent=r,e.append(a),e.setAttribute(`aria-label`,i)};b(h,`chevron-down`,`Minimize`,`Minimize active toast tasks`),b(g,`chevrons-up`,`Collapse`,`Collapse toast stack`),b(_,`x-circle`,`Close all`,`Dismiss all toasts`),h.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),Z(!0)}),g.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),or(!1)}),_.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation();let n=0,r=un();for(let e=r.length-1;e>=0;--e){let i=r[e];t.setTimeout(()=>i.dismiss(!1,null,`dismissAll`),n*28),n+=1}}),m.append(h,g,_),f.append(p,m),v.className=`rod-toast-stack__interactions`,y.className=`rod-toast-stack__list`,l.append(v,u,f,y),s.append(ct(n,c),l),r.append(a),q.hostWindow=t,q.hostDocument=n,q.hostElement=a,q.shadowRoot=o,q.renderRoot=s,q.hostMode=c,q.container=l,q.managerNode=u,q.managerCountNode=d,q.list=y,q.interactionList=v,q.toolbar=f,q.stackCountNode=p,en(),dt(),ni(t,n),ti(!0),ai(t,n);for(let e=q.toasts.length-1;e>=0;--e){let t=q.toasts[e];t.node.isConnected||(t.options.lane===`interaction`?v:y).append(t.node)}let x=nn();return x&&(q.inspectorApi=x),l.addEventListener(`click`,lr),l.addEventListener(`keydown`,e=>{e.key===`Escape`&&q.stackExpanded&&(e.preventDefault(),e.stopPropagation(),or(!1))},!0),q.outsidePointerDownHandler=e=>{q.stackExpanded&&((typeof e.composedPath==`function`?e.composedPath():[]).includes(a)||or(!1))},n.addEventListener(`pointerdown`,q.outsidePointerDownHandler,!0),nr(),ir(),{window:t,document:n,container:l,list:y,interactionList:v}}function li(e,t,n=``){let r=e.createElement(`span`);return r.textContent=t,n&&(r.className=n),r}function ui(e,t,n=!0){let r=``;return e===null?r=`rod-token--null`:e===void 0?r=`rod-token--undefined`:typeof e==`string`?r=`rod-token--string`:typeof e==`number`||typeof e==`bigint`?r=`rod-token--number`:typeof e==`boolean`?r=`rod-token--boolean`:typeof e==`symbol`?r=`rod-token--symbol`:typeof e==`function`&&(r=`rod-token--function`),li(t,F(e,n),r)}function di(e,t,n){if(!T(e))return ui(e,t,!1);let r=nn();if(r)return q.inspectorApi=r,on(r).render(e,t,{depth:0,ancestors:/* @__PURE__ */ new Set,quoteStrings:!1,options:rn(n)});let i=t.createElement(`span`);return i.className=`rod-toast__inspector-placeholder`,i.textContent=st(e),sn().then(r=>{if(!i.isConnected)return;let a=on(r).render(e,t,{depth:0,ancestors:/* @__PURE__ */ new Set,quoteStrings:!1,options:rn(n)});i.replaceWith(a)}).catch(t=>{i.isConnected&&(i.textContent=`${st(e)} [inspector unavailable]`,C(()=>console.warn(t),void 0))}),i}function ea(e){return M(e)?e[o]?!0:Reflect.ownKeys(e).some(e=>typeof e==`string`&&h.has(e)):!1}function ta(e,t){let n=[...e],r={};return n.length>1&&ea(n.at(-1))&&(r={...n.pop()},delete r[o]),n.length||n.push(``),t&&(r.type=t),{args:n,options:r}}function na(e){let t=typeof e.type==`string`&&S(l,e.type)?e.type:`default`,n=!!e.loading,r=n?q.config.loadingDuration:t===`debug`?q.config.debugDuration:q.config.duration,i=I(e.animation??e.loadingAnimation??q.config.loadingAnimation),a=re(e.progress),o=e.icon===!1||e.icon===null?!1:e.icon??(n?q.config.loadingIcon:l[t].icon),s=Number(e.duration),c=Number(e.dedupeWindow);return{type:t,lane:e.lane===`interaction`||e.lane===`task`||e.lane===`notification`?e.lane:n?`task`:`notification`,id:e.id==null?null:String(e.id),duration:Number.isFinite(s)?s:r,dedupe:e.dedupe??q.config.dedupe,dedupeWindow:Number.isFinite(c)?c:q.config.dedupeWindow,pauseOnInteraction:e.pauseOnInteraction??q.config.pauseOnInteraction,dismissible:e.dismissible!==!1,closeButton:e.dismissible!==!1&&(e.closeButton??q.config.closeButton),role:typeof e.role==`string`&&e.role?e.role:t===`error`?`alert`:`status`,swipeToDismiss:e.dismissible!==!1&&(e.swipeToDismiss??q.config.swipeToDismiss),swipeThreshold:Number.isFinite(Number(e.swipeThreshold))?Math.max(24,Number(e.swipeThreshold)):q.config.swipeThreshold,swipeVelocity:Number.isFinite(Number(e.swipeVelocity))?Math.max(.05,Number(e.swipeVelocity)):q.config.swipeVelocity,inspectDepth:Number.isFinite(Number(e.inspectDepth))?Math.max(0,Number(e.inspectDepth)):q.config.inspectDepth,inspectItems:Number.isFinite(Number(e.inspectItems))?Math.max(0,Number(e.inspectItems)):q.config.inspectItems,previewItems:Number.isFinite(Number(e.previewItems))?Math.max(0,Number(e.previewItems)):q.config.previewItems,showPrototype:e.showPrototype??q.config.showPrototype,showNonEnumerable:e.showNonEnumerable??q.config.showNonEnumerable,showObjectLength:e.showObjectLength??q.config.showObjectLength,virtualizeInspector:e.virtualizeInspector??q.config.virtualizeInspector,virtualizeAfter:Number.isFinite(Number(e.virtualizeAfter))?Math.max(1,Number(e.virtualizeAfter)):q.config.virtualizeAfter,virtualRowHeight:Number.isFinite(Number(e.virtualRowHeight))?Math.max(16,Number(e.virtualRowHeight)):q.config.virtualRowHeight,virtualOverscan:Number.isFinite(Number(e.virtualOverscan))?Math.max(1,Number(e.virtualOverscan)):q.config.virtualOverscan,virtualMaxHeight:Number.isFinite(Number(e.virtualMaxHeight))?Math.max(120,Number(e.virtualMaxHeight)):q.config.virtualMaxHeight,unmountInspectorOnCollapse:e.unmountInspectorOnCollapse??q.config.unmountInspectorOnCollapse,loading:n,loadingState:e.loadingState===`settled`?`settled`:`loading`,title:e.title==null?``:String(e.title),description:e.description==null?``:String(e.description),icon:o,animation:i,progress:a,progressLabel:e.progressLabel==null?null:String(e.progressLabel),scope:e.scope==null?null:String(e.scope),metadata:M(e.metadata)?e.metadata:null,expanded:ee(e.expanded),onDismiss:typeof e.onDismiss==`function`?e.onDismiss:null}}function ra(e,t){if(t.id)return`id:${t.id}`;let n=e.map(e=>e===null?`null`:T(e)?`ref:${ot(e)}`:`${typeof e}:${F(e,!1)}`);return`${t.scope??`global`}|${t.type}|${n.join(`|`)}`}function ia(e){let t=q.toasts.indexOf(e);t>=0&&q.toasts.splice(t,1),e.options.id&&q.recordsById.get(e.options.id)===e&&q.recordsById.delete(e.options.id),e.dedupeKey&&q.dedupeRecords.get(e.dedupeKey)===e&&q.dedupeRecords.delete(e.dedupeKey),e.options.lane===`interaction`&&rr(e)}function aa(e){if(e.lane!==`notification`)return;let t=Math.max(1,q.config.maxToasts),n=dn();for(;n.length>=t;){let e=n.find(e=>e.options.duration>0)??n[0];if(!e)break;e.dismiss(!0,null,`limit`),n=dn()}}function oa(e,t){let n=e.createElement(`button`);return n.type=`button`,n.className=`rod-toast__content-expand`,n.append(B(e,`chevron-down`,16)),n.setAttribute(`aria-label`,`Expand toast content`),n.setAttribute(`aria-expanded`,`false`),n.title=`Expand content`,n.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),t()}),n}function sa(e,t,n,r){if(n===!1)return e.childNodes.length&&e.replaceChildren(),e.dataset.rodIconKey=`false`,e.dataset.rodIconKind=`none`,!1;let i=ae(n);if(i){let n=ie(i),a=`image:${se([String(n.src),n.fit===`contain`?`contain`:`cover`,n.objectPosition||`center`,n.crossOrigin??``,n.referrerPolicy??``,n.decoding??`async`,n.loading??`eager`].join(`|`))}`;if(q.failedImageKeys.has(a)){let n=`failed:${a}:svg:${r}`;return e.dataset.rodIconKey===n&&e.firstChild||(e.replaceChildren(B(t,r,17)),e.dataset.rodIconKey=n),e.dataset.rodIconKind=`svg`,!0}if(e.dataset.rodIconKey===a&&e.firstChild)return e.dataset.rodIconKind=`image`,!0;let o=ce(t,n);return o.addEventListener(`error`,()=>{q.failedImageKeys.add(a),e.dataset.rodIconKey===a&&(e.replaceChildren(B(t,r,17)),e.dataset.rodIconKey=`failed:${a}:svg:${r}`,e.dataset.rodIconKind=`svg`)},{once:!0}),e.replaceChildren(o),e.dataset.rodIconKey=a,e.dataset.rodIconKind=`image`,!0}if(E(n))return e.replaceChildren(n.cloneNode(!0)),e.dataset.rodIconKey=`node:${ot(n)}`,e.dataset.rodIconKind=`node`,!0;let a=typeof n==`string`&&S(p,n)?n:r,o=`svg:${a}`;return e.dataset.rodIconKey===o&&e.firstChild?(e.dataset.rodIconKind=`svg`,!0):(e.replaceChildren(B(t,a,17)),e.dataset.rodIconKey=o,e.dataset.rodIconKind=`svg`,!0)}function ca(e,t){let n=e.node,r=!1,i=null,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=n,m=`pending`,h=!1,g=()=>{n.dataset.swiping=`false`,n.style.removeProperty(`transition`),n.style.removeProperty(`transform`),n.style.removeProperty(`opacity`)},_=()=>{n.dataset.swiping=`false`,n.style.transition=`transform 220ms cubic-bezier(.2,.8,.2,1),opacity 180ms ease`,n.style.transform=`translate3d(0,0,0) scale(1)`,n.style.opacity=`1`,t.window.setTimeout(()=>{e.removed||g()},240)},v=()=>{n.dataset.suppressStackClick=`true`,t.window.setTimeout(()=>{n.isConnected&&delete n.dataset.suppressStackClick},350)},y=(t,s)=>{if(!r||t.pointerId!==i)return;r=!1;let c=i;c!==null&&C(()=>n.releasePointerCapture(c),void 0);let l=t.clientX-a,f=t.clientY-o,p=Math.hypot(l,f),y=Math.hypot(u,d),b=!s&&m===`swipe`&&(p>=e.options.swipeThreshold||p>=24&&y>=e.options.swipeVelocity);h&&v(),b?e.dismiss(!1,{dx:l,dy:f,velocityX:u,velocityY:d},`swipe`):m===`swipe`?_():g()};n.addEventListener(`pointerdown`,g=>{!e.options.swipeToDismiss||e.removed||!g.isPrimary||g.button>0||cr(g)||(r=!0,i=g.pointerId,a=s=g.clientX,o=c=g.clientY,l=g.timeStamp||performance.now(),u=d=0,p=q.stackExpanded&&t.list?t.list:n,f=p.scrollTop,m=`pending`,h=!1,n.dataset.swiping=`true`,n.style.transition=`none`,C(()=>n.setPointerCapture(g.pointerId),void 0))}),n.addEventListener(`pointermove`,t=>{if(!r||t.pointerId!==i||e.removed)return;let g=t.clientX-a,_=t.clientY-o,v=Math.hypot(g,_),y=t.timeStamp||performance.now(),b=Math.max(1,y-l);if(u=(t.clientX-s)/b,d=(t.clientY-c)/b,s=t.clientX,c=t.clientY,l=y,v<5)return;if(m===`pending`){let e=Math.max(0,p.scrollHeight-p.clientHeight),t=Math.abs(_)>Math.abs(g)*1.25;m=e>1&&t&&(_>0&&f>0||_<0&&f<e)?`scroll`:`swipe`}if(m===`scroll`){let e=Math.max(0,p.scrollHeight-p.clientHeight);p.scrollTop=w(f-_,0,e);return}t.preventDefault(),h||=v>8;let x=1-Math.min(.78,v/Math.max(e.options.swipeThreshold*2.25,1)),S=w(g/28,-7,7);n.style.transform=`translate3d(${g}px,${_}px,0) rotate(${S}deg)`,n.style.opacity=String(x)}),n.addEventListener(`pointerup`,e=>y(e,!1)),n.addEventListener(`pointercancel`,e=>y(e,!0)),n.addEventListener(`lostpointercapture`,e=>{r&&e.pointerId===i&&y(e,!0)})}function la(e,t){var n,r;let i=na(t);q.idleDestroyTimer!==null&&((q.hostWindow??H).clearTimeout(q.idleDestroyTimer),q.idleDestroyTimer=null);let a=ci();if(!a)return C(()=>console.log(`[${String(t.type??`toast`)}]`,...e),void 0),null;if(i.id){let e=q.recordsById.get(i.id);e&&!e.removed&&e.dismiss(!0,null,`replaced`)}aa(i);let o=function(e){let t=S(l,e)?e:`default`;return d[q.resolvedTheme][t]}(i.type),s=a.document.createElement(`div`),c=a.document.createElement(`div`),u=a.document.createElement(`div`),f=a.document.createElement(`div`),p=a.document.createElement(`div`),m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=null,T=null,D=null,O=!1;s.className=`rod-toast`,s.setAttribute(`role`,i.role),s.tabIndex=-1,ut(s,i.type),c.className=`rod-toast__icon`,sa(c,a.document,i.icon,o.icon),c.setAttribute(`aria-hidden`,`true`),u.className=`rod-toast__content`,f.className=`rod-toast__actions`,p.className=`rod-toast__count`,p.textContent=`1`,p.dataset.visible=`false`,s.dataset.itemExpanded=`false`,s.dataset.lane=i.lane,s.dataset.completing=`false`,s.dataset.successExit=`false`,s.dataset.hasExpandedContent=String(!!i.expanded),s.dataset.contentExpanded=`false`,f.append(p),s.append(c,u,f);let k=!1,A=null,j=0,M=i.duration,N=/* @__PURE__ */ new Set,ee=1,te=!1,ne=`programmatic`,P,F,re=()=>{if(m&&h&&g&&_&&v)return{copy:m,title:h,description:g,progressMeta:_,progressBar:v};let e=a.document.createElement(`div`),t=a.document.createElement(`div`);return m=a.document.createElement(`div`),h=a.document.createElement(`div`),g=a.document.createElement(`div`),_=a.document.createElement(`div`),v=a.document.createElement(`div`),m.className=`rod-toast__loading-copy`,h.className=`rod-toast__loading-title`,g.className=`rod-toast__loading-description`,e.className=`rod-toast__progress`,_.className=`rod-toast__progress-meta`,t.className=`rod-toast__progress-track`,v.className=`rod-toast__progress-bar`,t.append(v),e.append(_,t),m.append(h,g,e),{copy:m,title:h,description:g,progressMeta:_,progressBar:v}},I=e=>{let t=re(),n=!!e.title,r=!!e.description,i=e.animation===`progress`,o=!n&&!r&&!i,d=e.loadingState===`settled`?l[e.type].icon:q.config.loadingIcon||`loader-circle`,f=sa(c,a.document,e.icon,d);X(s,`loading`,`true`),X(s,`loadingState`,e.loadingState),X(s,`loadingAnimation`,e.animation),X(s,`loadingIcon`,String(f)),X(s,`loadingContentEmpty`,String(o)),X(s,`loadingIndeterminate`,String(i&&e.progress===null)),X(c,`loadingSpinner`,String(e.loadingState===`loading`&&e.animation===`spinner`)),X(c,`loadingPulse`,String(e.loadingState===`loading`&&e.animation===`pulse`)),ln(t.title,e.title),t.title.hidden===n&&(t.title.hidden=!n),ln(t.description,e.description),t.description.hidden===r&&(t.description.hidden=!r);let p=e.progress===null?0:Math.round(e.progress*100),m=`${p}%`;s.style.getPropertyValue(`--rod-loading-progress`)!==m&&s.style.setProperty(`--rod-loading-progress`,m);let h=e.progressLabel??(e.progress===null?``:`${p}%`);ln(t.progressMeta,h);let g=!h||e.animation!==`progress`;t.progressMeta.hidden!==g&&(t.progressMeta.hidden=g),(u.firstChild!==t.copy||u.childNodes.length!==1)&&u.replaceChildren(t.copy)},L=(e,t)=>{if(t.loading){I(t);return}X(s,`loading`,`false`),X(s,`loadingState`,``),X(s,`loadingAnimation`,``),X(s,`loadingIcon`,`true`),X(s,`loadingContentEmpty`,`false`),X(s,`loadingIndeterminate`,`false`),X(c,`loadingSpinner`,`false`),X(c,`loadingPulse`,`false`),sa(c,a.document,t.icon,l[t.type].icon);let n=a.document.createDocumentFragment();for(let r of e){let e=a.document.createElement(`span`);e.className=`rod-toast__arg`,e.append(di(r,a.document,t)),n.append(e)}u.replaceChildren(n)},R=()=>{A!==null&&(a.window.clearTimeout(A),A=null)},z=(e=ne)=>{if(k)return;k=!0,ne=e||ne||`programmatic`,R(),i.loading&&i.loadingState===`loading`&&(q.activeLoadingCount=Math.max(0,q.activeLoadingCount-1));let t={reason:ne,record:P,controller:F,scope:i.scope};ia(P),q.recordsByNode.delete(s),s.remove(),ir(),J(`dismiss`)&&Y(`dismiss`,t),C(()=>i.onDismiss?.(t),void 0),q.toasts.length||si()},ie=()=>{te||k||!s.isConnected||(te=!0,R(),sa(c,a.document,`check`,`check`),s.dataset.swiping=`false`,(a.window.requestAnimationFrame?.bind(a.window)??(e=>a.window.setTimeout(()=>e(performance.now()),0)))(()=>{if(!s.isConnected)return z();s.dataset.completing=`true`,a.window.setTimeout(()=>{if(!s.isConnected)return z();s.dataset.successExit=`true`,a.window.setTimeout(()=>z(),Math.max(80,q.config.successExitDuration))},Math.max(120,q.config.successCollapseDuration))}))},ae=(e=!1,t=null,n=`programmatic`)=>{if(ne=n||`programmatic`,k||!s.isConnected)return z(ne);if(R(),e)return z();if(!t&&i.type===`success`&&q.config.successExitAnimation)return ie();if(t){let e=Number(t.dx)||Number(t.velocityX)||0,n=Number(t.dy)||Number(t.velocityY)||0,r=Math.hypot(e,n)||1,i=Math.hypot(a.window.innerWidth||1e3,a.window.innerHeight||1e3)*1.2,o=e/r*i,c=n/r*i;s.dataset.swiping=`false`,s.style.transition=`transform 220ms cubic-bezier(.2,.8,.2,1),opacity 180ms ease`,s.style.transform=`translate3d(${o}px,${c}px,0) rotate(${w(o/90,-16,16)}deg)`,s.style.opacity=`0`,a.window.setTimeout(()=>z(),240)}else s.dataset.visible=`false`,s.addEventListener(`transitionend`,e=>{e.target===s&&(e.propertyName===`opacity`||e.propertyName===`transform`)&&z()},{once:!0}),a.window.setTimeout(()=>z(),300)},oe=()=>{R(),k||N.size>0||!Number.isFinite(M)||M<=0||(j=Date.now(),A=a.window.setTimeout(()=>ae(!1,null,`timeout`),M))},se=(e=`interaction`)=>{if(N.has(e))return;let t=N.size>0;N.add(e),t||(A!==null&&Number.isFinite(M)&&M>0&&(M=Math.max(0,M-(Date.now()-j))),R())},ce=(e=`interaction`)=>{!N.delete(e)||N.size>0||oe()},V=(e=i.duration)=>{M=e,R(),N.size===0&&oe()},ue=()=>(y&&b&&x&&T||(y=a.document.createElement(`div`),b=a.document.createElement(`div`),x=a.document.createElement(`div`),T=a.document.createElement(`div`),y.className=`rod-toast__expanded-panel`,b.className=`rod-toast__expanded-inner`,x.className=`rod-toast__expanded-heading`,T.className=`rod-toast__expanded-scroll`,T.tabIndex=0,T.setAttribute(`role`,`region`),T.setAttribute(`aria-label`,`Expanded toast content`),b.append(x,T),y.append(b),s.append(y)),{panel:y,inner:b,heading:x,scroll:T}),U=e=>{O=!!i.expanded&&!!e,X(s,`contentExpanded`,String(O)),D?.setAttribute(`aria-expanded`,String(O)),D&&(D.title=O?`Collapse content`:`Expand content`),O?(se(`expanded`),q.stackExpanded&&un().length>1&&P&&!P.removed&&ar(P,!0)):ce(`expanded`)},W=e=>{if(X(s,`hasExpandedContent`,String(!!e)),!e){U(!1),y?.remove(),y=b=x=T=null,D&&=(D.remove(),null);return}let t=ue(),n=e.maxHeight,r=typeof n==`number`?`${Math.max(80,n)}px`:typeof n==`string`&&n.trim()?n.trim():`min(42dvh, 360px)`;s.style.setProperty(`--rod-expanded-max-height`,r),t.heading.textContent=e.title==null?``:String(e.title),t.heading.hidden=!t.heading.textContent,t.scroll.replaceChildren();let o=e=>{let n=a.document.createElement(`div`);n.className=`rod-toast__expanded-value`,E(e)?n.append(e.cloneNode(!0)):n.append(di(e,a.document,i)),t.scroll.append(n)};Array.isArray(e.content)?e.content.forEach(o):o(e.content??``),D||(D=oa(a.document,()=>U(!O)),f.append(D)),!O&&e.defaultOpen&&U(!0)},G=(e,t={})=>{let n=J(`update`),r=n?{...i}:null,a=i.loading&&i.loadingState===`loading`,o=na({...i,...t}),c=o.loading&&o.loadingState===`loading`;return a!==c&&(q.activeLoadingCount=Math.max(0,q.activeLoadingCount+(c?1:-1))),Object.assign(i,o),ut(s,o.type),s.getAttribute(`role`)!==o.role&&s.setAttribute(`role`,o.role),L(e,o),W(o.expanded),V(o.duration),n&&r&&Y(`update`,{record:P,controller:F,previous:r,options:{...i},args:e,scope:i.scope}),F},de=e=>{let t=le(e);return G([],{...i,...t,loading:!0,loadingState:t.loadingState??i.loadingState??`loading`})},K=(e,t=[])=>{let n=le(t),r={success:q.config.loadingSuccessDuration,error:q.config.loadingErrorDuration,info:q.config.loadingInfoDuration,warning:q.config.loadingWarningDuration};return G([],{...i,...n,type:e,loading:!0,loadingState:`settled`,animation:`none`,icon:n.icon??l[e].icon,progress:e===`success`?1:n.progress??i.progress,duration:Number.isFinite(Number(n.duration))?Number(n.duration):r[e]})};return P={node:s,options:i,args:e,dedupeKey:null,createdAt:Date.now(),lastSeenAt:Date.now(),dismiss:ae,update:G,updateLoading:de,settleLoading:K,bumpDuplicate:()=>(ee+=1,p.textContent=`×${ee}`,p.dataset.visible=`true`,V(i.duration),F),get removed(){return k}},F={get id(){return i.id},get element(){return s},get progress(){return i.progress},get state(){return i.loading?i.loadingState:i.type},update(...e){if(i.loading)return de(e);let t=ta(e,null);return G(t.args,t.options)},setProgress(e,t={}){return de([{...t,progress:e,animation:t.animation??`progress`}])},success(...e){return K(`success`,e)},error(...e){return K(`error`,e)},info(...e){return K(`info`,e)},warning(...e){return K(`warning`,e)},dismiss(e=`programmatic`,t=!1){typeof e==`boolean`?ae(e,null,`programmatic`):ae(!!t,null,String(e||`programmatic`))}},i.lane!==`interaction`&&(f.append((n=a.document,r=n.createElement(`button`),r.type=`button`,r.className=`rod-toast__minimize`,r.append(B(n,`chevron-down`,16)),r.setAttribute(`aria-label`,`Minimize active toast tasks`),r.title=`Minimize`,r.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),Z(!0)}),r)),i.expanded||f.append(function(e,t){let n=e.createElement(`button`);return n.type=`button`,n.className=`rod-toast__expand`,n.append(B(e,`chevron-down`,16)),n.setAttribute(`aria-label`,`Expand toast`),n.title=`Expand or collapse`,n.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),sr(t())}),n}(a.document,()=>P))),W(i.expanded),i.closeButton&&f.append(function(e,t){let n=e.createElement(`button`);return n.type=`button`,n.className=`rod-toast__close`,n.append(B(e,`x`,16)),n.setAttribute(`aria-label`,`Close toast`),n.title=`Close`,n.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),t()}),n}(a.document,()=>ae(!1,null,`close`))),i.pauseOnInteraction?(s.addEventListener(`pointerenter`,()=>se(`pointer`)),s.addEventListener(`pointerleave`,()=>ce(`pointer`)),s.addEventListener(`focusin`,()=>se(`focus`)),s.addEventListener(`focusout`,e=>{E(e.relatedTarget)&&s.contains(e.relatedTarget)||ce(`focus`)})):(s.addEventListener(`focusin`,()=>se(`expanded-focus`)),s.addEventListener(`focusout`,e=>{E(e.relatedTarget)&&s.contains(e.relatedTarget)||ce(`expanded-focus`)})),s.addEventListener(`keydown`,e=>{i.lane!==`interaction`&&e.key===`Escape`&&(O?(e.preventDefault(),e.stopPropagation(),U(!1)):q.stackExpanded?(e.preventDefault(),e.stopPropagation(),or(!1)):i.dismissible&&(e.preventDefault(),e.stopPropagation(),ae(!1,null,`escape`)))}),L(e,i),(i.lane===`interaction`?a.interactionList:a.list).prepend(s),q.toasts.push(P),q.recordsByNode.set(s,P),i.id&&q.recordsById.set(i.id,P),i.lane!==`interaction`&&un().length>=Math.max(2,Number(q.config.stackAutoCollapseThreshold)||6)&&(q.stackExpanded=!1),ti(!0),i.loading&&i.loadingState===`loading`&&(q.activeLoadingCount+=1),J(`create`)&&Y(`create`,{record:P,controller:F,options:{...i},args:e,scope:i.scope}),ca(P,a),ir(),(a.window.requestAnimationFrame?.bind(a.window)??(e=>a.window.setTimeout(()=>e(performance.now()),0)))(()=>{s.isConnected&&(s.dataset.visible=`true`)}),oe(),{record:P,controller:F}}function ua(e){let t=na(e.options);if(t.id){let n=q.recordsById.get(t.id);if(n&&!n.removed)return n.lastSeenAt=Date.now(),t.loading||n.options.loading?n.updateLoading([{...e.options,loading:!0}]):n.update(e.args,e.options)}let n=t.dedupe?ra(e.args,t):null;if(n&&!t.id){let e=q.dedupeRecords.get(n),r=Date.now(),i=q.config.coalescePersistent&&t.duration<=0&&(e?.options.duration??1)<=0,a=!!(e&&r-e.lastSeenAt<=t.dedupeWindow);if(e&&!e.removed&&(i||a))return e.lastSeenAt=r,e.bumpDuplicate()}let r=la(e.args,e.options);return r?(r.record.dedupeKey=n,t.id&&q.recordsById.set(t.id,r.record),n&&q.dedupeRecords.set(n,r.record),r.controller):null}function da(e,t){return ua(ta(e,t))}function eo(e){let t=le(e);return ua({args:[],options:{...t,type:t.type??`default`,loading:!0,loadingState:`loading`,animation:t.animation??q.config.loadingAnimation,icon:t.icon===void 0?q.config.loadingIcon:t.icon,duration:Number.isFinite(Number(t.duration))?Number(t.duration):q.config.loadingDuration,dedupe:t.dedupe??!1}})}function to(e={}){let t=N(e)?{...e}:{},n=la([],{...t,lane:`task`,title:``,description:``,icon:!1,loading:!1,duration:0,dedupe:!1,closeButton:!1,swipeToDismiss:!1,pauseOnInteraction:!1,role:t.role??`status`,metadata:{...t.metadata??{},multiLoading:!0}});if(!n)return null;let{controller:r,record:i}=n,a=r.element,o=a.querySelector(`.rod-toast__content`);if(!o)return r.dismiss(`unavailable`,!0),null;let s=a.ownerDocument,c=q.hostWindow??H,l=s.createElement(`div`),u=s.createElement(`div`),d=s.createElement(`div`),f=s.createElement(`div`),m=s.createElement(`div`),h=s.createElement(`div`),g=s.createElement(`div`),_=s.createElement(`span`),v=s.createElement(`span`),y=s.createElement(`div`),b=s.createElement(`div`),x=s.createElement(`div`),T=s.createElement(`button`),E=s.createElement(`button`),D=s.createElement(`div`),O=s.createElement(`div`),k=s.createElement(`div`),A=/* @__PURE__ */ new Map,j=[],ee=/* @__PURE__ */ new Map,te=/* @__PURE__ */ new Set,P=/* @__PURE__ */ new Set,F=0,I=0,L=0,R=0,z=0,ie=0,oe=0,se=1,le=!1,V=null,ue=null,U=null,W=-1,G=-1,de=-1,K=0;a.dataset.multiLoading=`true`,l.className=`rod-multi-loading`,u.className=`rod-multi-loading__header`,d.className=`rod-multi-loading__heading`,f.className=`rod-multi-loading__title`,m.className=`rod-multi-loading__summary`,h.className=`rod-multi-loading__aggregate`,g.className=`rod-multi-loading__aggregate-meta`,_.className=`rod-multi-loading__aggregate-percent`,v.className=`rod-multi-loading__aggregate-count`,y.className=`rod-multi-loading__aggregate-track`,b.className=`rod-multi-loading__aggregate-bar`,x.className=`rod-multi-loading__header-actions`,D.className=`rod-multi-loading__list`,O.className=`rod-multi-loading__virtual-space`,k.className=`rod-multi-loading__empty`,k.textContent=String(t.emptyLabel??`No active operations.`),f.textContent=String(t.title??`Processing items`),d.append(f,m);let et=(e,t,n,r)=>{e.type=`button`,e.className=`rod-multi-loading__header-button`,e.dataset.action=r,e.append(B(s,t,13));let i=s.createElement(`span`);i.textContent=n,e.append(i)};et(T,`check`,`Clear done`,`clear`),et(E,`x-circle`,String(t.cancelAllLabel??`Cancel all`),`cancel-all`),x.append(T,E),u.append(d,x),g.append(_,v),y.append(b),h.append(g,y),D.append(O),l.append(u,h,D),o.replaceChildren(l);let tt=w(Number(t.viewportRatio)||.5,.2,.5),nt=t.maxHeight,rt=typeof nt==`number`?`${Math.max(160,nt)}px`:typeof nt==`string`&&nt.trim()?nt:`min(${Math.round(tt*100)}dvh,520px)`;l.style.setProperty(`--rod-multi-max-height`,rt),l.style.setProperty(`--rod-multi-list-height`,`min(${Math.max(16,Math.round(tt*100)-8)}dvh,440px)`);let it=Math.max(400,Number(t.successDuration)||2200),at=Math.max(0,Number(t.successMorphDelay)||220),ot=Math.max(180,Number(t.successFadeDuration)||420),st=Math.max(120,Number(t.cancelledDuration)||650),ct=t.cancellable!==!1,lt=Math.max(1,Number(t.virtualizeAfter)||60),ut=Math.max(2,Math.floor(Number(t.virtualOverscan)||8)),dt=()=>C(()=>c.matchMedia?.(`(max-width: 560px)`)?.matches===!0,!1)?54:58,en=e=>({id:e.id,title:e.title,description:e.description,status:e.status,progress:e.progress,progressLabel:e.progressLabel,metadata:{...e.metadata},error:e.error}),tn=e=>e===`success`?`success`:e===`error`?`error`:e===`cancelled`?`cancelled`:`active`,nn=(e,t)=>{switch(tn(e)){case`active`:L+=t;break;case`success`:R+=t;break;case`error`:z+=t;break;case`cancelled`:ie+=t}(e===`success`||e===`cancelled`)&&(oe+=t)},rn=()=>{let e=I>0?w(F/I,0,1):0,t=Math.round(e*100),n=te.size;h.style.setProperty(`--rod-multi-aggregate-progress`,`${t}%`),_.textContent=`${t}% concluído`,v.textContent=`${n} de ${I} ${I===1?`item`:`itens`}`,y.setAttribute(`aria-valuemin`,`0`),y.setAttribute(`aria-valuemax`,`100`),y.setAttribute(`aria-valuenow`,String(t)),y.setAttribute(`role`,`progressbar`),y.setAttribute(`aria-label`,`Progresso total: ${t}%`)},an=()=>{U!==null&&(c.clearTimeout(U),U=null),t.autoDismiss===!1||A.size===0||L>0||z>0||(U=c.setTimeout(()=>{U=null,!le&&A.size>0&&L===0&&z===0&&r.dismiss(`multi-complete`)},it+ot+120))},on=()=>{if(rn(),t.showSummary===!1)m.hidden=!0;else{m.hidden=!1;let e=[];L&&e.push(`${L} active`),z&&e.push(`${z} failed`),te.size&&e.push(`${te.size} done`),P.size&&e.push(`${P.size} cancelled`),m.textContent=e.length?e.join(` · `):`All operations completed`}T.hidden=oe<=0,T.disabled=oe<=0,E.hidden=L<=0,E.disabled=L<=0,D.dataset.empty=String(A.size===0),A.size===0?(O.replaceChildren(k),O.style.height=`auto`):k.isConnected&&k.remove(),an()},sn=(e,t,n=!1)=>{e.lead.dataset.spin=`false`,e.lead.replaceChildren();let r=ae(t);if(r)e.lead.append(ce(s,r));else{let n=typeof t==`string`&&S(p,t)?t:`circle`;e.lead.append(B(s,n,15))}e.lead.dataset.spin=String(n&&!r)},J=e=>{let t=e.view;if(!t)return;t.node.dataset.status=e.status,t.titleNode.textContent=e.title,t.descriptionNode.textContent=e.description,t.descriptionNode.hidden=!e.description;let n=e.progress===null?0:Math.round(e.progress*100);if(t.node.style.setProperty(`--rod-multi-progress`,`${n}%`),t.progressLabelNode.textContent=e.progressLabel??(e.progress===null?``:`${n}%`),t.progressNode.hidden=e.progress===null||e.status===`success`||e.status===`error`||e.status===`cancelled`,t.retryButton.hidden=e.status!==`error`||typeof e.descriptor.retry!=`function`,t.retryButton.disabled=e.running,t.cancelButton.hidden=!ct||e.descriptor.cancellable===!1||e.status===`success`||e.status===`cancelled`,e.status===`success`)sn(t,`check`,!1);else if(e.status===`error`)sn(t,`circle-x`,!1);else if(e.status===`cancelled`)sn(t,`x`,!1);else{let n=e.descriptor.icon??`loader-circle`;sn(t,n,e.status===`loading`&&!ae(n))}},Y,cn=e=>{let t=s.createElement(`div`),n=s.createElement(`div`),r=s.createElement(`div`),i=s.createElement(`div`),a=s.createElement(`div`),o=s.createElement(`div`),c=s.createElement(`div`),l=s.createElement(`div`),u=s.createElement(`span`),d=s.createElement(`div`),f=s.createElement(`button`),p=s.createElement(`button`);t.className=`rod-multi-loading__item`,t.dataset.multiItemId=e.id,n.className=`rod-multi-loading__lead`,r.className=`rod-multi-loading__copy`,i.className=`rod-multi-loading__item-title`,a.className=`rod-multi-loading__item-description`,o.className=`rod-multi-loading__progress`,c.className=`rod-multi-loading__track`,l.className=`rod-multi-loading__bar`,u.className=`rod-multi-loading__progress-label`,d.className=`rod-multi-loading__actions`,f.className=`rod-multi-loading__button`,p.className=`rod-multi-loading__button`,f.dataset.action=`retry`,p.dataset.action=`cancel`,f.type=p.type=`button`,f.append(B(s,`refresh`,13));let m=s.createElement(`span`);m.textContent=`Retry`,f.append(m),p.append(B(s,`x`,14)),p.setAttribute(`aria-label`,`Cancel ${e.id}`),p.title=`Cancel`,c.append(l),o.append(c,u),r.append(i,a,o),d.append(f,p),t.append(n,r,d),f.addEventListener(`click`,t=>{t.preventDefault(),t.stopPropagation(),Y.retry(e.id)}),p.addEventListener(`click`,t=>{t.preventDefault(),t.stopPropagation(),Y.cancel(e.id,`user`)});let h={node:t,lead:n,copy:r,titleNode:i,descriptionNode:a,progressNode:o,progressLabelNode:u,actionsNode:d,retryButton:f,cancelButton:p};return e.view=h,J(e),h},X=e=>{e.view&&=(e.view.node.remove(),null)},ln=()=>j.length>=lt,un=(e=!1)=>{if(V=null,le||!D.isConnected)return;if(A.size===0){for(let e of j)X(e);O.replaceChildren(k),O.style.height=`auto`,W=G=de=-1;return}let t=ln(),n=dt(),r=j.length,i=0,a=r;if(t){let e=Math.max(n,D.clientHeight||Math.min(n*7,440));i=Math.max(0,Math.floor(D.scrollTop/n)-ut),a=Math.min(r,Math.ceil((D.scrollTop+e)/n)+ut)}if(e||i!==W||a!==G||r!==de){W=i,G=a,de=r,O.dataset.virtualized=String(t),O.style.height=t?`${r*n}px`:`auto`;for(let e=0;e<r;e+=1){let r=j[e];if(!(!r.removing&&e>=i&&e<a)){X(r);continue}let o=r.view??cn(r);t?(o.node.dataset.virtualized=`true`,o.node.style.setProperty(`--rod-multi-virtual-top`,`${e*n}px`),o.node.style.height=`${n}px`):(delete o.node.dataset.virtualized,o.node.style.removeProperty(`--rod-multi-virtual-top`),o.node.style.removeProperty(`height`)),o.node.parentNode!==O&&O.append(o.node),J(r)}}},dn=(e=!1)=>{e?(V!==null&&(c.cancelAnimationFrame?.(V),V=null),un(!0)):V===null&&(V=(c.requestAnimationFrame?.bind(c)??(e=>c.setTimeout(()=>e(performance.now()),16)))(()=>un(!1)))},er=()=>{ue===null&&(ue=(c.requestAnimationFrame?.bind(c)??(e=>c.setTimeout(()=>e(performance.now()),16)))(()=>{ue=null,j=j.filter(e=>!e.removing&&A.get(e.id)===e),W=G=de=-1,dn(!0)}))};D.addEventListener(`scroll`,()=>dn(!1),{passive:!0});let tr=typeof c.ResizeObserver==`function`?new c.ResizeObserver(()=>{W=G=de=-1,dn(!1)}):null;tr?.observe(D);let nr=e=>{if(ee.has(e.id))return;let t=e.status===`success`?1:w(e.progress??0,0,1);ee.set(e.id,t),F+=t,I+=1,e.status===`success`&&te.add(e.id),e.status===`cancelled`&&P.add(e.id)},rr=e=>{let t=ee.get(e.id)??0,n=e.status===`success`?1:e.progress??t,r=Math.max(t,w(n,0,1));r!==t&&(ee.set(e.id,r),F+=r-t),e.status===`success`?(te.add(e.id),P.delete(e.id)):e.status===`cancelled`&&P.add(e.id)},Z=(e={})=>{let t=String(e.id??`item-${se++}`),n=A.get(t);if(n)return n;let r={descriptor:{...e},id:t,title:String(e.title??`Item ${A.size+1}`),description:String(e.description??``),status:e.status??`queued`,progress:re(e.progress),progressLabel:e.progressLabel==null?null:String(e.progressLabel),metadata:M(e.metadata)?{...e.metadata}:{},error:e.error??null,abortController:new AbortController,successTimer:null,removing:!1,running:!1,view:null};return A.set(t,r),j.push(r),nn(r.status,1),nr(r),K===0&&(on(),dn(!1)),r},ar=(e,t={})=>{let n=e.status;e.descriptor={...e.descriptor,...t},S(t,`title`)&&(e.title=String(t.title??``)),S(t,`description`)&&(e.description=String(t.description??``)),S(t,`status`)&&t.status&&(e.status=t.status),S(t,`progress`)&&(e.progress=re(t.progress)),S(t,`progressLabel`)&&(e.progressLabel=t.progressLabel==null?null:String(t.progressLabel)),S(t,`error`)&&(e.error=t.error),M(t.metadata)&&(e.metadata={...e.metadata,...t.metadata}),n!==e.status&&(nn(n,-1),nn(e.status,1)),rr(e),J(e),on()},or=e=>{A.has(e.id)&&(nn(e.status,-1),A.delete(e.id),X(e),on(),er())},sr=(e,t=!1)=>{if(e.removing)return;e.removing=!0,e.successTimer!==null&&(c.clearTimeout(e.successTimer),e.successTimer=null);let n=e.view;t||!n?.node.isConnected?or(e):(n.node.dataset.removing=`true`,c.setTimeout(()=>or(e),ot+40))},cr=e=>{e.successTimer!==null&&c.clearTimeout(e.successTimer);let t=Math.max(0,at+it);e.view&&(e.view.node.dataset.successExit=`false`),e.successTimer=c.setTimeout(()=>{if(!A.has(e.id)||e.status!==`success`)return;let t=e.view;t?.node.isConnected?(t.node.dataset.successExit=`true`,e.successTimer=c.setTimeout(()=>{A.has(e.id)&&e.status===`success`&&sr(e,!0)},ot)):sr(e,!0)},t)};Y={get id(){return r.id},get element(){return a},get size(){return A.size},get activeCount(){return Math.max(0,L)},get errorCount(){return Math.max(0,z)},get successCount(){return Math.max(0,R)},add(e={}){return Z(e),Y},update(e,t={}){let n=A.get(String(e));return!n||n.removing||ar(n,t),Y},progress(e,t,n={}){let r=A.get(String(e));return!r||r.removing||r.status===`success`||r.status===`cancelled`||ar(r,{...n,status:`loading`,progress:t}),Y},success(e,n={}){let r=A.get(String(e));return!r||r.removing||r.status===`cancelled`||(ar(r,{...n,status:`success`,progress:1,error:null}),C(()=>t.onItemSuccess?.(en(r)),void 0),cr(r)),Y},error(e,n,r={}){let i=A.get(String(e));return!i||i.removing||i.status===`cancelled`||(ar(i,{...r,status:`error`,error:n,description:r.description??ne(n)}),C(()=>t.onItemError?.(en(i)),void 0)),Y},async retry(e){let t=A.get(String(e));if(!t||t.removing||typeof t.descriptor.retry!=`function`||t.running)return Y;t.running=!0,J(t),t.abortController=new AbortController,ar(t,{status:`loading`,error:null,progress:null,description:t.descriptor.description??`Retrying…`});try{if(await Promise.resolve().then(()=>t.descriptor.retry?.({id:t.id,signal:t.abortController.signal,controller:Y,progress:(e,n={})=>Y.progress(t.id,e,n),update:(e={})=>Y.update(t.id,e)})),t.abortController.signal.aborted||t.status===`cancelled`)throw lc(t.abortController.signal.reason);return Y.success(t.id,{description:t.descriptor.description??`Completed`}),Y}catch(e){return!t.abortController.signal.aborted&&t.status!==`cancelled`&&Y.error(t.id,e),Y}finally{t.running=!1,J(t)}},async cancel(e,n=`cancelled`){let r=A.get(String(e));if(!r||r.removing||r.status===`success`||r.status===`cancelled`)return Y;r.abortController.signal.aborted||r.abortController.abort(n);try{typeof r.descriptor.cancel==`function`&&await Promise.resolve().then(()=>r.descriptor.cancel?.({id:r.id,signal:r.abortController.signal,controller:Y,reason:n,progress:(e,t={})=>Y.progress(r.id,e,t),update:(e={})=>Y.update(r.id,e)}))}finally{ar(r,{status:`cancelled`,description:`Cancelled`}),C(()=>t.onItemCancel?.(en(r)),void 0),c.setTimeout(()=>sr(r,!1),st)}return Y},async cancelAll(e=`cancel-all`){return await Promise.allSettled([...A.values()].map(t=>Y.cancel(t.id,e))),Y},remove(e,t=!1){let n=A.get(String(e));return n&&sr(n,t),Y},clearCompleted(e=!1){for(let t of[...A.values()])(t.status===`success`||t.status===`cancelled`)&&sr(t,e);return Y},get(e){let t=A.get(String(e));return t?en(t):null},getItems(){return j.filter(e=>!e.removing&&A.get(e.id)===e).map(en)},async run(e,t){let n=String(e),r=A.get(n);if((r||=Z({id:n,status:`queued`})).running)throw Error(`Multi loading item ${n} is already running.`);r.descriptor.retry=e=>t(e),r.running=!0,r.abortController=new AbortController,ar(r,{status:`loading`,error:null});try{let e=await t({id:r.id,signal:r.abortController.signal,controller:Y,progress:(e,t={})=>Y.progress(r.id,e,t),update:(e={})=>Y.update(r.id,e)});if(r.abortController.signal.aborted||r.status===`cancelled`)throw lc(r.abortController.signal.reason);return Y.success(r.id),e}catch(e){throw r.abortController.signal.aborted||r.status===`cancelled`?r.status!==`cancelled`&&await Y.cancel(r.id,r.abortController.signal.reason??`aborted`):Y.error(r.id,e),e}finally{r.running=!1,J(r)}},dismiss(e=`programmatic`,t=!1){le=!0,tr?.disconnect(),V!==null&&(c.cancelAnimationFrame?.(V),V=null),ue!==null&&(c.cancelAnimationFrame?.(ue),ue=null),U!==null&&(c.clearTimeout(U),U=null);for(let t of A.values())!t.abortController.signal.aborted&&t.status!==`success`&&t.status!==`cancelled`&&t.abortController.abort(e),t.successTimer!==null&&c.clearTimeout(t.successTimer),X(t);r.dismiss(e,t)}},T.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),Y.clearCompleted(!1)}),E.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),Y.cancelAll(`user-all`)}),K+=1;try{for(let e of t.items??[])Z(e)}finally{--K}return on(),dn(!0),i.externalUpdate=e=>(S(e,`title`)&&(f.textContent=String(e.title??``)),r),ir(),Y}function no(e,t=[]){return(Array.isArray(e)&&e.length?e:t).filter(e=>M(e)).map((e,t)=>{let n=e.id==null?`action-${t+1}`:String(e.id),r=e.label==null?String(e.id??`Action ${t+1}`):String(e.label);return{id:n,label:r,labelTemplate:r,loadingLabel:e.loadingLabel==null?null:String(e.loadingLabel),successLabel:e.successLabel==null?null:String(e.successLabel),icon:e.icon===!1||e.icon===null?!1:typeof e.icon==`string`&&S(p,e.icon)?e.icon:null,variant:typeof e.variant==`string`&&b.has(e.variant)?e.variant:`secondary`,disabled:!!e.disabled,disabledUntilCountdown:!!e.disabledUntilCountdown,close:e.close!==!1&&e.keepOpen!==!0,keepOpen:e.keepOpen===!0||e.close===!1,handle:typeof e.handle==`function`?e.handle:null,hasValue:S(e,`value`),value:e.value,shortcut:e.shortcut==null?null:String(e.shortcut),raw:e}})}function ro(e){let t=[`Control`,`Alt`,`Shift`,`Meta`];return String(e??``).split(`+`).map(e=>e.trim()).filter(Boolean).map(e=>{let t=e.toLowerCase();return t===`cmd`||t===`command`?`Meta`:t===`ctrl`||t===`control`?`Control`:t===`alt`||t===`option`?`Alt`:t===`shift`?`Shift`:t===`esc`?`Escape`:t===`return`?`Enter`:e.length===1?e.toUpperCase():e}).sort((e,n)=>{let r=t.indexOf(e),i=t.indexOf(n);return r>=0||i>=0?(r<0?99:r)-(i<0?99:i):0}).join(`+`)}function io(e){let t=[];return e.ctrlKey&&t.push(`Control`),e.altKey&&t.push(`Alt`),e.shiftKey&&t.push(`Shift`),e.metaKey&&t.push(`Meta`),t.push(e.key.length===1?e.key.toUpperCase():e.key),ro(t.join(`+`))}function ao(e,t,n=`Details`){if(t==null||t===!1)return null;let r=e.createElement(`details`),i=e.createElement(`summary`),a=e.createElement(`div`);return r.className=`rod-toast__details`,i.textContent=String(n||`Details`),a.className=`rod-toast__details-body`,typeof t==`string`?a.textContent=t:a.append(di(t,e,q.config)),r.append(i,a),r}async function oo(e){let t=String(e??``),n=q.hostWindow??H,r=q.hostDocument??n.document;if(n.navigator?.clipboard?.writeText)return await n.navigator.clipboard.writeText(t),!0;let i=r.createElement(`textarea`);i.value=t,i.style.position=`fixed`,i.style.left=`-99999px`,(r.body??r.documentElement).append(i),i.select();let a=C(()=>r.execCommand(`copy`),!1);return i.remove(),a}function so(e,t){let n=Array.isArray(t)?t:t?[t]:[];if(!n.length)return{node:null,getValue:()=>({})};let r=e.createElement(`div`),i=/* @__PURE__ */ new Map;return r.className=`rod-toast__checkboxes`,n.forEach((t,n)=>{let a=typeof t==`string`?{id:`checkbox-${n+1}`,label:t}:t,o=String(a.id??`checkbox-${n+1}`),s=e.createElement(`label`),c=e.createElement(`input`),l=e.createElement(`span`);s.className=`rod-toast__checkbox`,c.type=`checkbox`,c.checked=!!a.checked,c.disabled=!!a.disabled,c.dataset.checkboxId=o,l.textContent=String(a.label??o),s.append(c,l),r.append(s),i.set(o,c)}),{node:r,getValue:()=>Object.fromEntries([...i.entries()].map(([e,t])=>[e,t.checked]))}}function co(e,t,n,r,i){return e.returnMeta?{value:t,reason:n,actionId:r,...i}:t}function lo(){if(!q.api)throw Error(`RodToaster API is not initialized yet.`);return q.api}function uo(e={},t={}){let n=N(e)?{...e}:{title:String(e??``)},r=t.fallbackActions??[{id:`cancel`,label:`Cancel`,icon:`circle-x`,variant:`secondary`,value:t.dismissValue??!1},{id:`confirm`,label:`Confirm`,icon:`check`,variant:`primary`,value:!0}],i=no(n.actions,r),a=S(n,`dismissValue`)?n.dismissValue:t.dismissValue??!1,o=C(()=>(q.hostDocument??H.document).activeElement,null);return new Promise((e,r)=>{let s=!1,c=!1,u=null,d=0,f=0,p=[],m=()=>({}),h=la([],{type:typeof n.type==`string`&&S(l,n.type)?n.type:t.type??`default`,lane:`interaction`,title:n.title,description:n.description,icon:n.icon===void 0?t.icon??`circle`:n.icon,duration:Number.isFinite(Number(n.duration))?Number(n.duration):t.duration??0,id:n.id,scope:n.scope,metadata:n.metadata,dedupe:!1,pauseOnInteraction:n.pauseOnInteraction??!0,dismissible:n.dismissible!==!1,closeButton:n.dismissible!==!1&&(n.closeButton??!0),swipeToDismiss:n.dismissible!==!1&&(n.swipeToDismiss??!0),role:n.role??`alertdialog`,onDismiss:({reason:e})=>ae(a,e,null)});if(!h){e(co(n,a,`unavailable`,null,{}));return}let{controller:g,record:_}=h;(function(e,t){let n=t&&typeof t.focus==`function`?t:null;q.dialogStack.push({record:e,previousFocus:n}),nr()})(_,o);let v=g.element,y=v.querySelector(`.rod-toast__content`),b=v.querySelector(`.rod-toast__icon`);if(v.dataset.confirm=`false`,v.dataset.interactive=`true`,v.dataset.interactiveKind=t.kind??`dialog`,v.setAttribute(`aria-modal`,`false`),!y){g.dismiss(`unavailable`,!0),e(co(n,a,`unavailable`,null,{}));return}let x=v.ownerDocument,T=x.createElement(`div`),E=x.createElement(`div`),D=x.createElement(`div`),O=x.createElement(`div`),k=x.createElement(`div`),A=x.createElement(`div`),j=x.createElement(`div`),N=x.createElement(`div`),ee=x.createElement(`div`),te=x.createElement(`div`),P=x.createElement(`div`),F=`${_.createdAt}-${Math.random().toString(36).slice(2,8)}`;T.className=`rod-toast__interactive`,E.className=`rod-toast__interactive-copy`,D.className=`rod-toast__interactive-title`,O.className=`rod-toast__interactive-description`,k.className=`rod-toast__interactive-body`,A.className=`rod-toast__validation`,A.dataset.visible=`false`,j.className=`rod-toast__countdown`,j.dataset.visible=`false`,ee.className=`rod-toast__countdown-track`,te.className=`rod-toast__countdown-bar`,P.className=`rod-toast__confirm-actions`,D.id=`rod-toast-dialog-title-${F}`,O.id=`rod-toast-dialog-description-${F}`,D.textContent=String(n.title??``),D.hidden=!D.textContent,O.textContent=String(n.description??``),O.hidden=!O.textContent,D.hidden||v.setAttribute(`aria-labelledby`,D.id),O.hidden||v.setAttribute(`aria-describedby`,O.id),ee.append(te),j.append(N,ee),E.append(D,O),T.append(E,k);let re=so(x,n.checkbox);re.node&&k.append(re.node);let I=t.buildBody?.({document:x,body:k,node:v,controller:g,options:n})??{};typeof I.cleanup==`function`&&p.push(I.cleanup),m=()=>({...I.getValues?.()??{},...re.node?{checked:re.getValue()}:{}});let L=ao(x,n.details,n.detailsLabel??`Details`);L&&T.append(L),T.append(A,j,P),y.replaceChildren(T);let R=[],z=/* @__PURE__ */ new Map;function ie(){u!==null&&((q.hostWindow??H).clearInterval(u),u=null),p.splice(0).forEach(e=>C(e,void 0))}function ae(t,r=`action`,i=null){if(s)return;s=!0;let a=m();ie(),e(co(n,t,r,i,a))}let oe=e=>{A.textContent=String(e??``),A.dataset.visible=String(!!A.textContent)},se=(e={})=>{if(S(e,`title`)&&(D.textContent=String(e.title??``),D.hidden=!D.textContent,D.hidden?v.removeAttribute(`aria-labelledby`):v.setAttribute(`aria-labelledby`,D.id)),S(e,`description`)&&(O.textContent=String(e.description??``),O.hidden=!O.textContent,O.hidden?v.removeAttribute(`aria-describedby`):v.setAttribute(`aria-describedby`,O.id)),S(e,`details`)){let t=ao(x,e.details,String(e.detailsLabel??n.detailsLabel??`Details`));L?.remove(),(L=t)&&T.insertBefore(L,A)}return S(e,`validation`)&&oe(e.validation),g};_.externalUpdate=e=>se(e);let ce=()=>{R.forEach(e=>{let t=e.__rodAction,n=t.disabledUntilCountdown&&d>0;e.disabled=c||t.disabled||n}),I.syncActionState?.()},le=(e,t,n,r)=>{let i=e.querySelector(`span`);if(n){i&&t.loadingLabel&&(i.textContent=t.loadingLabel);let n=e.querySelector(`svg`),r=B(x,`loader-circle`,15);n?n.replaceWith(r):e.insertBefore(r,i),e.dataset.busy=`true`}else e.querySelector(`svg`)?.remove(),r&&e.insertBefore(r.cloneNode(!0),i),i&&(i.textContent=t.label),e.dataset.busy=`false`},V=async(e,i,a)=>{if(s||c||i.disabled||!tr(_))return;oe(``),c=!0;let o=i.querySelector(`svg`)?.cloneNode(!0)??null;ce(),le(i,e,!0,o);try{let r=m(),s=await t.validate?.({action:e,values:r,options:n});if(s!==!0&&s!==void 0){oe(s===!1?n.validationMessage??`Please review this value.`:s),c=!1,le(i,e,!1,o),ce();return}let l=!1,u=(t=e.value,n=`action`)=>{l=!0,ae(t,n,e.id),g.dismiss(n)};Y(`action`,{phase:`start`,actionId:e.id,action:e.raw,controller:g,scope:n.scope??null});let d=e.handle?await Promise.resolve().then(()=>e.handle({action:e.raw,controller:g,event:a,toast:lo(),close:u,update:se,setValidation:oe,values:r,checked:M(r.checked)?r.checked:{}})):void 0;if(l)return;if(d===void 0&&(d=t.resolveValue?t.resolveValue(e,r):e.hasValue?e.value:e.id),e.successLabel){let t=i.querySelector(`span`);t&&(t.textContent=e.successLabel),i.querySelector(`svg`)?.replaceWith(B(x,`check`,15)),await new Promise(e=>(q.hostWindow??H).setTimeout(e,220))}if(Y(`action`,{phase:`success`,actionId:e.id,action:e.raw,result:d,controller:g,scope:n.scope??null}),e.close){ae(d,`action`,e.id),g.dismiss(`action`);return}c=!1,le(i,e,!1,o),ce()}catch(t){if(Y(`action`,{phase:`error`,actionId:e.id,action:e.raw,error:t,controller:g,scope:n.scope??null}),c=!1,le(i,e,!1,o),ce(),n.rejectOnActionError===!1){oe(ne(t));return}s||(s=!0,ie(),r(t),g.dismiss(`action-error`,!0))}};i.forEach(e=>{let t=x.createElement(`button`),n=x.createElement(`span`);t.type=`button`,t.className=`rod-toast__confirm-button`,t.dataset.actionId=e.id,t.dataset.variant=e.variant,t.dataset.busy=`false`,t.__rodAction=e,t.disabled=e.disabled,e.icon&&t.append(B(x,e.icon,15)),n.textContent=e.label,t.append(n),t.addEventListener(`click`,n=>{n.preventDefault(),n.stopPropagation(),V(e,t,n)}),P.append(t),R.push(t),z.set(e.id,t)});let ue=M(n.countdown)?n.countdown.seconds:n.countdown;d=f=Math.max(0,Math.ceil(Number(ue)||0));let U=()=>{j.dataset.visible=String(f>0),f&&(j.style.setProperty(`--rod-countdown-progress`,`${Math.round(w(d/f,0,1)*100)}%`),N.textContent=d>0?`${d}s remaining`:`Ready`,R.forEach(e=>{let t=e.__rodAction,n=e.querySelector(`span`);n&&e.dataset.busy!==`true`&&(n.textContent=t.labelTemplate.replace(/\{seconds\}/g,String(d)))}),ce())};f>0&&(U(),u=(q.hostWindow??H).setInterval(()=>{if(d=Math.max(0,d-1),U(),d<=0){u!==null&&(q.hostWindow??H).clearInterval(u),u=null;let e=M(n.countdown)?n.countdown.autoAction:null;e!=null&&z.get(String(e))?.click()}},1e3));let W=/* @__PURE__ */ new Map;Object.entries(n.shortcuts??{}).forEach(([e,t])=>{let r=ro(e);(n.dismissible!==!1||r!==`Escape`)&&W.set(r,String(t))}),i.forEach(e=>{if(!e.shortcut)return;let t=ro(e.shortcut);(n.dismissible!==!1||t!==`Escape`)&&W.set(t,e.id)});let G=e=>{if(s||!tr(_)||e.key===`Escape`&&n.dismissible===!1)return;let t=W.get(io(e));if(t){let n=z.get(t);if(n&&!n.disabled){e.preventDefault(),e.stopImmediatePropagation(),n.click();return}}e.key===`Escape`&&n.dismissible!==!1&&(e.preventDefault(),e.stopImmediatePropagation(),g.dismiss(`escape`))};x.addEventListener(`keydown`,G,!0),p.push(()=>x.removeEventListener(`keydown`,G,!0)),I.onActionsReady?.(),ce(),nr(),Z(!1),ir();let de=R.find(e=>!e.disabled&&e.dataset.variant===`primary`)??R.find(e=>!e.disabled),K=q.hostWindow??H;(K.requestAnimationFrame?.bind(K)??(e=>K.setTimeout(()=>e(performance.now()),0)))(()=>{tr(_)&&(I.focus?.(),I.focus||de?.focus({preventScroll:!0}),b?.setAttribute(`aria-hidden`,`true`))}),_.dialogActions=i})}function es(e={}){let t=N(e)?{...e}:{title:String(e??``)};return t.shortcuts??={Escape:`cancel`,Enter:`confirm`},uo(t,{kind:`confirm`,dismissValue:!1,fallbackActions:[{id:`cancel`,label:`Cancel`,icon:`circle-x`,variant:`secondary`,value:!1},{id:`confirm`,label:`Confirm`,icon:`check`,variant:`primary`,value:!0}]})}function ts(e={}){let t=N(e)?{...e}:{title:String(e??``)};t.shortcuts??=t.multiline?{Escape:`cancel`,"Meta+Enter":`confirm`,"Control+Enter":`confirm`}:{Escape:`cancel`,Enter:`confirm`};let n=null;return uo(t,{kind:`prompt`,dismissValue:S(t,`dismissValue`)?t.dismissValue:null,fallbackActions:[{id:`cancel`,label:t.cancelLabel??`Cancel`,icon:`circle-x`,variant:`secondary`,value:S(t,`dismissValue`)?t.dismissValue:null},{id:`confirm`,label:t.confirmLabel??`Save`,icon:`check`,variant:`primary`}],buildBody({document:e,body:r}){let i=e.createElement(`label`),a=e.createElement(`span`);return n=t.multiline?e.createElement(`textarea`):e.createElement(`input`),i.className=`rod-toast__field`,a.className=`rod-toast__field-label`,a.textContent=String(t.inputLabel??`Value`),a.hidden=!t.inputLabel,n.className=t.multiline?`rod-toast__textarea`:`rod-toast__input`,O(n)&&(n.type=t.inputType??`text`),n.value=t.value==null?``:String(t.value),n.placeholder=String(t.placeholder??``),n.autocomplete=t.autocomplete??`off`,n.spellcheck=t.spellcheck!==!1,Number.isFinite(t.minLength)&&(n.minLength=Number(t.minLength)),Number.isFinite(t.maxLength)&&(n.maxLength=Number(t.maxLength)),n.required=!!t.required,i.append(a,n),r.append(i),{focus:()=>{n?.focus({preventScroll:!0}),O(n)&&n.select()},getValues:()=>({input:n?.value??``})}},async validate({action:e,values:n}){if(e.id===`cancel`)return!0;let r=String(n.input??``);return t.required&&!r.trim()?t.requiredMessage??`A value is required.`:typeof t.validate!=`function`||t.validate(r)},resolveValue(e,t){return e.id===`cancel`?e.hasValue?e.value:null:e.hasValue?e.value:t.input}})}function ns(e={}){let t=N(e)?{...e}:{};t.shortcuts??={Escape:`cancel`,Enter:`confirm`};let n=null,r=Array.isArray(t.options)?t.options:[],i=/* @__PURE__ */ new Map;return uo(t,{kind:`select`,dismissValue:S(t,`dismissValue`)?t.dismissValue:null,fallbackActions:[{id:`cancel`,label:t.cancelLabel??`Cancel`,icon:`circle-x`,variant:`secondary`,value:null},{id:`confirm`,label:t.confirmLabel??`Select`,icon:`check`,variant:`primary`}],buildBody({document:e,body:a}){let o=e.createElement(`label`),s=e.createElement(`span`);n=e.createElement(`select`),o.className=`rod-toast__field`,s.className=`rod-toast__field-label`,s.textContent=String(t.inputLabel??`Option`),s.hidden=!t.inputLabel,n.className=`rod-toast__select`,n.multiple=!!t.multiple;let c=t.multiple?Array.isArray(t.value)?t.value:t.value===void 0?[]:[t.value]:[t.value];return r.forEach((t,r)=>{let a=M(t)&&S(t,`value`),o=a?t.value:t,s=a?t.label:t,l=a?!!t.disabled:!1,u=`choice:${r}`;i.set(u,o);let d=e.createElement(`option`);d.value=u,d.textContent=String(s??o??r),d.disabled=l,d.selected=c.some(e=>Object.is(e,o)),n.append(d)}),o.append(s,n),a.append(o),{focus:()=>n?.focus({preventScroll:!0}),getValues:()=>{let e=(n?Array.from(n.selectedOptions,e=>e.value):[]).map(e=>i.get(e));return{selection:t.multiple?e:e[0]??null}}}},async validate({action:e,values:n}){if(e.id===`cancel`)return!0;let r=n.selection;return t.required&&(r==null||Array.isArray(r)&&r.length===0)?t.requiredMessage??`Choose an option.`:typeof t.validate!=`function`||t.validate(r)},resolveValue(e,t){return e.id===`cancel`?null:e.hasValue?e.value:t.selection}})}function rs(e,t=`image`){if(typeof e!=`string`){if(e.isVideo===!0||Number(e.media_type)===2)return`video`;if(Number(e.media_type)===1)return`image`;let t=String(e.type??e.kind??e.mediaType??e.mimeType??``).toLowerCase();if(t.startsWith(`video`)||t===`reel`)return`video`;if(t.startsWith(`image`)||t===`photo`)return`image`}let n=typeof e==`string`?e:String(e.src??e.url??e.mediaUrl??e.href??e.preview??e.thumbnail??e.poster??``);return/\.(?:mp4|webm|mov|m4v|mkv|avi|ogv|3gp|ts|m3u8)(?:$|[?#])/i.test(n)?`video`:/\.(?:jpe?g|png|webp|gif|avif|bmp|svg)(?:$|[?#])/i.test(n)?`image`:t}function is(e,t={}){let n=Array.isArray(e)?e:e==null?[]:[e],r=[],i=/* @__PURE__ */ new Set,a=q.hostWindow??H;return{items:n.map((e,n)=>{let o=te(e),s=!o&&M(e)&&[`src`,`url`,`mediaUrl`,`href`,`poster`,`thumbnail`,`preview`,`previewUrl`,`id`,`pk`,`key`,`code`,`type`,`kind`,`mediaType`,`mimeType`,`media_type`,`isVideo`].some(t=>t in e),c=s?e:{},l=s?c.src??c.url??c.mediaUrl??c.href??null:o?null:e;if(o&&!l){let t=C(()=>a.URL.createObjectURL(e),null);t&&(l=t,r.push(t))}if(l==null)return null;let u=String(l).trim();if(!u)return null;let d=String(c.id??c.pk??c.key??c.code??n),f=d,p=1;for(;i.has(f);)f=`${d}:${p}`,p+=1;i.add(f);let m=rs({...c,src:u,type:c.type??(o?e.type:void 0)},t.defaultMediaType??`image`),h=c.poster??c.thumbnail??c.preview??c.previewUrl??null,g=String(c.label??c.title??c.filename??c.name??``),_=String(c.alt??c.label??`${m===`video`?`Video`:`Image`} ${n+1}`);return{id:f,index:n,type:m,src:u,poster:h==null?null:String(h),label:g,alt:_,disabled:!!c.disabled,selected:S(c,`selected`)?!!c.selected:null,transient:o,original:e}}).filter(e=>e!==null),objectUrls:r}}function as(e,t){let n=e.filter(e=>!e.disabled);if(!n.length)return/* @__PURE__ */ new Set;let r=t.value??t.selected??t.defaultSelected,i=/* @__PURE__ */ new Set;Array.isArray(r)?r.forEach(e=>i.add(String(e))):r!=null&&r!==!0&&r!==!1&&r!==`all`&&i.add(String(r));let a=new Set([...t.defaultSelectedIndexes??[],...t.selectedIndexes??[]].filter(e=>Number.isInteger(e)&&e>=0)),o=t.defaultAllSelected===!0||t.allSelectedByDefault===!0||t.defaultSelected===`all`||t.defaultSelected===!0||t.value===`all`||t.value===!0||t.selected===`all`||t.selected===!0,s=/* @__PURE__ */ new Set;for(let t of e)t.disabled||(t.selected===!0||t.selected!==!1&&(o||i.has(t.id)||a.has(t.index)))&&s.add(t.id);if(t.multiple===!1){let t=e.find(e=>s.has(e.id)&&!e.disabled)??(o?n[0]:null);return new Set(t?[t.id]:[])}return s}function os(e){let t=String(e??``).trim(),n=1;if(t){let e=t.match(/^([0-9]*\.?[0-9]+)\s*(?:\/|:)\s*([0-9]*\.?[0-9]+)$/);if(e){let t=Number(e[1]),r=Number(e[2]);Number.isFinite(t)&&Number.isFinite(r)&&t>0&&r>0&&(n=t/r)}else{let e=Number(t);Number.isFinite(e)&&e>0&&(n=e)}}n=w(n,.05,20);let r=100/n;return{css:`${n} / 1`,paddingPercent:`${Number(r.toFixed(5))}%`}}function ss(e={}){let t=N(e)?{...e}:{},n=is(t.items??t.media??t.sources??[],t),r=n.items,i=t.multiple!==!1,a=Number.isFinite(Number(t.minSelected))?Math.max(0,Math.floor(Number(t.minSelected))):t.required===!1?0:1,o=i?a:Math.min(1,a),s=Number.isFinite(Number(t.maxSelected))?Math.max(0,Math.floor(Number(t.maxSelected))):i?1/0:1,c=i?Math.max(o,s):1,l=as(r,{...t,multiple:i}),u=/* @__PURE__ */ new Set;if(Number.isFinite(c)&&l.size>c){let e=0;for(let t of r)l.has(t.id)&&(e+=1)>c&&l.delete(t.id)}return t.shortcuts??={Escape:`cancel`,"Meta+Enter":`confirm`,"Control+Enter":`confirm`},uo(t,{kind:`picker`,icon:`image`,dismissValue:S(t,`dismissValue`)?t.dismissValue:null,fallbackActions:[{id:`cancel`,label:t.cancelLabel??`Cancel`,icon:`circle-x`,variant:`secondary`,value:S(t,`dismissValue`)?t.dismissValue:null},{id:`confirm`,label:t.confirmLabel??(t.downloadLabel?`Download`:`Use selected`),icon:t.confirmIcon??(t.downloadLabel?`download`:`check`),variant:`primary`}],buildBody({document:e,body:a,node:s,controller:d}){let f=q.hostWindow??H,p=e.createElement(`div`),m=e.createElement(`div`),h=e.createElement(`div`),g=e.createElement(`div`),_=e.createElement(`button`),v=e.createElement(`button`),y=e.createElement(`div`),b=e.createElement(`div`),x=/* @__PURE__ */ new Map,S=/* @__PURE__ */ new Set,T=Math.max(1,Number(t.virtualizeAfter)||60),E=C(()=>f.IntersectionObserver??null,null),O=r.length>T&&typeof E==`function`?new E((e,t)=>{for(let n of e){if(!n.isIntersecting)continue;let e=n.target,r=e.dataset.rodPickerSrc;r&&!e.getAttribute(`src`)&&e.setAttribute(`src`,r);let i=e.dataset.rodPickerPoster;i&&String(e.tagName).toUpperCase()===`VIDEO`&&e.setAttribute(`poster`,i),t.unobserve(e)}},{root:y,rootMargin:t.mediaRootMargin??`320px 0px`}):null;p.className=`rod-toast__picker`,m.className=`rod-toast__picker-toolbar`,h.className=`rod-toast__picker-count`,g.className=`rod-toast__picker-tools`,y.className=`rod-toast__picker-grid`,y.setAttribute(`role`,`listbox`),y.setAttribute(`aria-multiselectable`,String(i)),b.className=`rod-toast__picker-empty`,Number.isFinite(Number(t.columns))&&Number(t.columns)>0&&(y.style.gridTemplateColumns=`repeat(${Math.max(1,Math.floor(Number(t.columns)))},minmax(0,1fr))`),Number.isFinite(Number(t.itemMinWidth))&&y.style.setProperty(`--rod-picker-item-min`,`${Math.max(64,Number(t.itemMinWidth))}px`);let k=os(t.aspectRatio??`1 / 1`);y.style.setProperty(`--rod-picker-aspect-ratio`,k.css),y.style.setProperty(`--rod-picker-aspect-padding`,k.paddingPercent),Number.isFinite(Number(t.gap))&&y.style.setProperty(`--rod-picker-gap`,`${Math.max(0,Number(t.gap))}px`),_.type=`button`,v.type=`button`,_.className=`rod-toast__picker-tool`,v.className=`rod-toast__picker-tool`,_.textContent=t.selectAllLabel??`Select all`,v.textContent=t.clearAllLabel??`Clear`;let A=r.filter(e=>!e.disabled).length,j=()=>r.filter(e=>!e.disabled&&l.has(e.id)),M=e=>{if(!e.transient)return{...e};u.add(e.src);let t=!1;return{...e,transient:!0,dispose(){t||(t=!0,u.delete(e.src),C(()=>(q.hostWindow??H).URL.revokeObjectURL(e.src),void 0))}}},N=()=>{let e=j();switch(t.returnType??`items`){case`ids`:return e.map(e=>e.id);case`indexes`:return e.map(e=>e.index);case`descriptors`:return e.map(M);default:return e.map(e=>e.original)}},ee=null,te=()=>{let e=ee?.isConnected?ee:s.querySelector(`[data-action-id="confirm"]`);if(!e)return;ee=e;let n=e.querySelector(`span`),r=l.size,i=r>=o&&r<=c;if(e.dataset.busy!==`true`&&(e.disabled=!i),n&&t.dynamicConfirmLabel!==!1&&e.dataset.busy!==`true`){let e=t.confirmLabel??(t.downloadLabel?`Download`:`Use selected`);n.textContent=r>0?`${e} (${r})`:e}},ne=()=>{let e=j();C(()=>t.onChange?.({selected:e.map(e=>e.original),selectedIds:e.map(e=>e.id),selectedIndexes:e.map(e=>e.index),selectedCount:e.length,totalItems:r.length,controller:d}),void 0)},P=e=>{let t=x.get(e);if(!t)return;let n=l.has(e);t.dataset.selected=String(n),t.setAttribute(`aria-pressed`,String(n)),t.setAttribute(`aria-selected`,String(n))},F=e=>{let n=l.size;if(t.countLabel===!1?(h.textContent=``,h.hidden=!0):(h.hidden=!1,typeof t.countLabel==`function`?h.textContent=String(t.countLabel({selected:n,total:A})):typeof t.countLabel==`string`?h.textContent=t.countLabel.replace(/\{selected\}/g,String(n)).replace(/\{total\}/g,String(A)):h.textContent=`${n} of ${A} selected`),e)for(let t of e)P(t);else for(let e of x.keys())P(e);_.disabled=!i||A===0||n>=Math.min(A,c),v.disabled=n===0,te(),ne()},re=(e,t)=>{if(e.disabled)return!1;let n=/* @__PURE__ */ new Set;if(!i){for(let e of l)n.add(e);l.clear(),t&&l.add(e.id),n.add(e.id)}else if(t){if(l.size>=c&&!l.has(e.id))return!1;l.add(e.id),n.add(e.id)}else l.delete(e.id),n.add(e.id);return F(n),!0},I=e=>{let t=l.has(e.id);t&&!i&&o>0||re(e,!t)},L=e=>String(e.tagName).toUpperCase()===`VIDEO`,R=(e,t)=>{let n=L(e),r=n?t.src:t.poster??t.src;O?(e.dataset.rodPickerSrc=r,n&&t.poster&&(e.dataset.rodPickerPoster=t.poster),O.observe(e)):(e.setAttribute(`src`,r),n&&t.poster&&e.setAttribute(`poster`,t.poster))},z=n=>{let r;if(n.type===`video`&&!n.poster){let n=e.createElement(`video`);n.muted=!0,n.playsInline=!0,n.preload=O?`none`:t.videoPreload??`none`,n.setAttribute(`playsinline`,``),n.setAttribute(`webkit-playsinline`,``),r=n}else{let t=e.createElement(`img`);t.alt=n.alt,t.loading=O?`lazy`:`eager`,t.decoding=`async`,r=t}return r.className=`rod-toast__picker-media`,r.draggable=!1,t.crossOrigin&&(r.crossOrigin=t.crossOrigin),S.add(r),R(r,n),r};return r.forEach(n=>{let r=e.createElement(`button`),i=z(n),a=e.createElement(`span`),o=e.createElement(`span`),s=e.createElement(`span`),c=e.createElement(`span`),u=e.createElement(`span`);r.type=`button`,r.className=`rod-toast__picker-item`,r.dataset.pickerId=n.id,r.dataset.selected=String(l.has(n.id)),r.disabled=n.disabled,r.setAttribute(`role`,`option`),r.setAttribute(`aria-pressed`,String(l.has(n.id))),r.setAttribute(`aria-selected`,String(l.has(n.id))),r.setAttribute(`aria-label`,n.label||`${n.type} ${n.index+1}`);let d=!1;i.addEventListener(`error`,()=>{!d&&!L(i)&&n.type===`image`&&n.poster&&n.poster!==n.src?(d=!0,delete r.dataset.mediaError,i.setAttribute(`src`,n.src)):r.dataset.mediaError=`true`}),a.className=`rod-toast__picker-shade`,o.className=`rod-toast__picker-check`,o.append(B(e,`check`,14)),s.className=`rod-toast__picker-index`,s.textContent=String(n.index+1),c.className=`rod-toast__picker-kind`;let f=n.label.trim().toLowerCase(),p=(n.type===`video`?/\b(v[ií]deo|video)\b/i:/\b(foto|photo|image|imagem)\b/i).test(n.label),m=RegExp(`^\\s*0*${n.index+1}(?:\\s|[.·:_-]|$)`,`i`).test(n.label);c.hidden=t.showType===!1||p,c.append(B(e,n.type===`video`?`play`:`image`,12));let h=e.createElement(`span`);h.textContent=n.type===`video`?t.videoLabel??`Video`:t.imageLabel??`Photo`,c.append(h),s.hidden=m,u.className=`rod-toast__picker-label`,u.textContent=n.label,u.hidden=!f||t.showLabels===!1,u.dataset.hasKind=String(!c.hidden),s.hidden&&(u.style.left=`8px`),r.append(i,a,o,s),c.hidden||r.append(c),u.hidden||r.append(u),r.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),I(n)}),x.set(n.id,r),y.append(r)}),y.addEventListener(`keydown`,e=>{if(![`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key))return;let n=e.target;if(!D(n)||!n.matches(`.rod-toast__picker-item`))return;let r=[...x.values()].filter(e=>!e.disabled),i=r.indexOf(n);if(i<0||!r.length)return;let a=i,o=r[i],s=Math.max(1,Math.round(y.clientWidth/Math.max(1,o.offsetWidth+(Number(t.gap)||8))));e.key===`ArrowLeft`?a=i-1:e.key===`ArrowRight`?a=i+1:e.key===`ArrowUp`?a=i-s:e.key===`ArrowDown`?a=i+s:e.key===`Home`?a=0:e.key===`End`&&(a=r.length-1),(a=w(a,0,r.length-1))!==i&&(e.preventDefault(),r[a]?.focus({preventScroll:!0}),r[a]?.scrollIntoView({block:`nearest`,inline:`nearest`}))}),r.length||(b.textContent=t.emptyMessage??`No images or videos available.`),t.showSelectionTools!==!1&&i&&r.length&&(_.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation();let t=/* @__PURE__ */ new Set;for(let e of r)e.disabled||l.size>=c||(l.has(e.id)||t.add(e.id),l.add(e.id));F(t)}),v.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation();let t=new Set(l);l.clear(),F(t)}),g.append(_,v)),m.append(h),g.childElementCount&&m.append(g),p.append(m,r.length?y:b),a.append(p),F(),{focus(){let e=q.hostWindow??H;if(!C(()=>e.matchMedia?.(`(pointer: fine)`)?.matches===!0,!1))return;let t=r.find(e=>l.has(e.id)&&!e.disabled)??r.find(e=>!e.disabled);x.get(t?.id??``)?.focus({preventScroll:!0})},getValues(){let e=j();return{selection:N(),selected:e.map(e=>e.original),selectedIds:e.map(e=>e.id),selectedIndexes:e.map(e=>e.index),selectedCount:e.length,totalItems:r.length}},syncActionState:te,cleanup(){O?.disconnect();let e=q.hostWindow??H,t=[...S],r=n.objectUrls.filter(e=>!u.has(e));S.clear(),e.setTimeout(()=>{for(let e of t)L(e)&&(C(()=>e.pause(),void 0),e.removeAttribute(`poster`)),e.removeAttribute(`src`),delete e.dataset.rodPickerSrc,delete e.dataset.rodPickerPoster;for(let t of r)C(()=>e.URL.revokeObjectURL(t),void 0)},360)}}},async validate({action:e,values:n}){if(e.id===`cancel`)return!0;let r=Number(n.selectedCount)||0;return r<o?t.requiredMessage??(o===1?`Select at least one item.`:`Select at least ${o} items.`):r>c?t.validationMessage??`Select at most ${c} items.`:typeof t.validate!=`function`||t.validate(n.selection)},resolveValue(e,t){return e.id===`cancel`?e.hasValue?e.value:null:e.hasValue?e.value:t.selection}})}function cs(e){return N(e)&&[`title`,`description`,`details`,`actions`,`error`,`copyError`].some(t=>S(e,t))}function ls(e={},t=null){let n=N(e)?{...e}:{title:String(e??``)},r=t??(typeof n.type==`string`&&S(l,n.type)?n.type:`default`),i=la([],{...n,type:r,dedupe:n.dedupe??!1});if(!i)return null;let{controller:a,record:o}=i,s=a.element,c=s.querySelector(`.rod-toast__content`);if(!c)return a;let u=s.ownerDocument;s.dataset.rich=`true`;let d=(e=n)=>{let t=u.createElement(`div`),r=u.createElement(`div`),i=u.createElement(`div`),o=u.createElement(`div`),s=u.createElement(`div`);t.className=`rod-toast__rich`,r.className=`rod-toast__rich-copy`,i.className=`rod-toast__rich-title`,o.className=`rod-toast__rich-description`,s.className=`rod-toast__action-bar`,i.textContent=String(e.title??``),i.hidden=!i.textContent,o.textContent=String(e.description??``),o.hidden=!o.textContent,r.append(i,o),t.append(r);let l=e.details??e.error,f=ao(u,l instanceof Error?l.stack??l.message:l,e.detailsLabel??`Details`);f&&t.append(f);let p=no(e.actions,[]);if(e.copyError!==!1&&e.error){let t=no([{id:`copy-error`,label:e.copyLabel??`Copy error`,icon:`copy`,variant:`secondary`,close:!1,successLabel:`Copied`,handle:()=>oo(e.error instanceof Error?e.error.stack??e.error.message:e.error)}])[0];t&&p.push(t)}p.forEach(t=>{let r=u.createElement(`button`),i=u.createElement(`span`);r.type=`button`,r.className=`rod-toast__action-button`,r.dataset.variant=t.variant,r.dataset.busy=`false`,r.disabled=t.disabled,t.icon&&r.append(B(u,t.icon,14)),i.textContent=t.label,r.append(i),r.addEventListener(`click`,o=>{if(o.preventDefault(),o.stopPropagation(),r.disabled)return;r.disabled=!0,r.dataset.busy=`true`;let s=i.textContent??t.label;t.loadingLabel&&(i.textContent=t.loadingLabel),Promise.resolve().then(()=>t.handle?t.handle({action:t.raw,controller:a,event:o,toast:lo(),close:(e,t=`action`)=>a.dismiss(t),update:t=>(Object.assign(e,t),d(e),a),setValidation:()=>void 0,values:{},checked:{}}):t.hasValue?t.value:t.id).then(e=>{Y(`action`,{phase:`success`,actionId:t.id,action:t.raw,result:e,controller:a,scope:n.scope??null}),t.successLabel&&(i.textContent=t.successLabel),t.close?a.dismiss(`action`):(q.hostWindow??H).setTimeout(()=>{i.textContent=s,r.disabled=!1,r.dataset.busy=`false`},t.successLabel?650:0)}).catch(e=>{Y(`action`,{phase:`error`,actionId:t.id,action:t.raw,error:e,controller:a,scope:n.scope??null}),i.textContent=s,r.disabled=!1,r.dataset.busy=`false`,us(`error`,[e])})}),s.append(r)}),p.length&&t.append(s),c.replaceChildren(t)};return d(n),a.updateRich=(e={})=>(Object.assign(n,e),d(n),a),o.externalUpdate=a.updateRich,a}function us(e,t){let n=[...t];if(n.length===1&&cs(n[0]))return ls(n[0],e);if(n[0]instanceof Error){let t=n[0],r=ea(n[1])?n[1]:{};return ls({...r,title:r.title??t.message??t.name??`Error`,description:r.description??t.name??`Error`,error:t,icon:r.icon??`circle-x`,copyError:r.copyError??!0},e)}return da(n,e)}function ds(){let e=q.hostWindow??H;return C(()=>e[q.config.taskStorage],null)}function ec(){let e=ds();return e?C(()=>{let t=JSON.parse(e.getItem(q.config.taskStorageKey)??`[]`);return Array.isArray(t)?t.filter(tc):[]},[]):[]}function tc(e){return M(e)&&typeof e.id==`string`&&typeof e.title==`string`&&typeof e.status==`string`&&x.has(e.status)}function nc(e,t=/* @__PURE__ */ new WeakSet,n=0){if(e===null||typeof e==`string`||typeof e==`number`||typeof e==`boolean`)return e;if(e===void 0)return null;if(typeof e==`bigint`)return`${e}n`;if(typeof e==`symbol`)return C(()=>e.toString(),`Symbol(?)`);if(typeof e==`function`)return`[Function: ${e.name||`anonymous`}]`;if(!T(e))return String(e);if(n>=10)return`[MaxDepth]`;if(E(e))return`[Node: ${e.nodeName}]`;if(e instanceof Date)return C(()=>e.toISOString(),String(e));if(e instanceof RegExp)return String(e);if(e instanceof Error)return{name:e.name,message:e.message,stack:e.stack??null,cause:nc(e.cause,t,n+1)};if(t.has(e))return`[Circular]`;if(t.add(e),Array.isArray(e))return e.slice(0,1e3).map(e=>nc(e,t,n+1));if(e instanceof Map)return{__type:`Map`,entries:Array.from(e.entries()).slice(0,1e3).map(([e,r])=>[nc(e,t,n+1),nc(r,t,n+1)])};if(e instanceof Set)return{__type:`Set`,values:Array.from(e.values()).slice(0,1e3).map(e=>nc(e,t,n+1))};let r={},i=0;for(let a of C(()=>Object.keys(e),[])){if(i>=1e3){r.__truncated=!0;break}r[a]=nc(C(()=>e[a],void 0),t,n+1),i+=1}return r}function rc(e){let t=nc(e.metadata);return{...e,metadata:M(t)?t:{value:t}}}function ic(){for(let e of q.tasks.values())if(e.persist&&!e.dismissed)return!0;return!1}function ac(){let e=q.hostWindow??H;q.taskPersistTimer!==null&&(e.clearTimeout(q.taskPersistTimer),q.taskPersistTimer=null);let t=ds();if(!t)return;let n=[],r=Math.max(1,q.config.maxPersistedTasks);for(let e of q.tasks.values())if(e.persist&&!e.dismissed)try{n.push(rc(e.snapshot())),n.length>r&&n.shift()}catch(t){Y(`task:persist-error`,{task:e,error:t})}try{t.setItem(q.config.taskStorageKey,JSON.stringify(n)),q.taskPersistLastAt=Date.now()}catch(e){Y(`task:persist-error`,{error:e,snapshots:n.length})}}function oc(e=!1){if(q.destroying)return;let t=q.hostWindow??H;if(e){ac();return}if(q.taskPersistTimer!==null)return;let n=Math.max(100,Number(q.config.taskProgressPersistInterval)||m.taskProgressPersistInterval),r=Date.now()-q.taskPersistLastAt,i=Math.max(0,n-r);q.taskPersistTimer=t.setTimeout(ac,i)}let sc=/* @__PURE__ */ new Set([`success`,`error`,`cancelled`]);function Q(e){return sc.has(e)}function cc(e,t){if(e===t)return!0;if(Q(e))return!1;switch(e){case`queued`:return t===`running`||t===`paused`||t===`warning`||Q(t);case`running`:return t===`paused`||t===`warning`||Q(t);case`paused`:return t===`running`||t===`warning`||Q(t);case`warning`:return t===`running`||t===`paused`||Q(t);default:return!1}}function lc(e=`Cancelled`){return e instanceof Error?e:new DOMException(String(e??`Cancelled`),`AbortError`)}function uc(e={}){let t=N(e)?{...e}:{title:String(e??``)},n=String(t.id??`task-${Date.now()}-${Math.random().toString(36).slice(2)}`),r=q.tasks.get(n);if(r&&!r.dismissed)return r;let i=new AbortController,a={id:n,title:String(t.title??`Task`),description:String(t.description??``),icon:oe(t.icon,`clock`),status:z(t.status??`queued`),progress:re(t.progress),progressLabel:t.progressLabel==null?null:String(t.progressLabel),metadata:M(t.metadata)?{...t.metadata}:{},scope:t.scope==null?null:String(t.scope),createdAt:Number(t.createdAt)||Date.now(),updatedAt:Number(t.updatedAt)||Date.now(),persist:t.persist??q.config.persistTasks,restored:!!t.restored,orphaned:!!t.orphaned},o=!1,s=String(t.toastId??`task:${n}`),c=null,l={};if(Object.defineProperties(l,{id:{value:n,enumerable:!0},persist:{get:()=>a.persist,enumerable:!0},abortController:{value:i,enumerable:!0},signal:{value:i.signal,enumerable:!0},status:{get:()=>a.status,enumerable:!0},progress:{get:()=>a.progress,enumerable:!0},dismissed:{get:()=>o,enumerable:!0},element:{get:()=>c?.element??null,enumerable:!0}}),!(c=eo([{lane:`task`,id:s,title:a.title,description:a.description,icon:a.icon,animation:a.progress===null?`spinner`:`progress`,progress:a.progress,progressLabel:a.progressLabel,duration:0,dedupe:!1,scope:a.scope,metadata:{...a.metadata,taskId:n},onDismiss:({reason:e})=>{o=!0,q.tasks.delete(n),a.persist&&!q.destroying&&oc(!0),J(`task:dismiss`)&&Y(`task:dismiss`,{task:l,reason:e})}}])))return null;let u=c.element,d=u.querySelector(`.rod-toast__loading-copy`),f=u.ownerDocument.createElement(`div`),p=u.ownerDocument.createElement(`div`);f.className=`rod-toast__task-status`,p.className=`rod-toast__task-actions`,d?.append(f,p);let m=``,h=()=>{let e=`${a.status}|${!!t.pausable}|${!!t.cancellable}|${Array.isArray(t.actions)?t.actions.length:0}`;if(e===m)return;m=e,p.replaceChildren();let n=[];t.pausable&&(a.status===`running`||a.status===`queued`)&&n.push({id:`pause`,label:`Pause`,icon:`pause`}),t.pausable&&a.status===`paused`&&n.push({id:`resume`,label:`Resume`,icon:`play`}),t.cancellable&&!Q(a.status)&&n.push({id:`cancel`,label:`Cancel`,icon:`square`}),Array.isArray(t.actions)&&n.push(...t.actions.map(e=>({...e,close:e.close===!0}))),no(n).forEach(e=>{let t=u.ownerDocument.createElement(`button`),n=u.ownerDocument.createElement(`span`);t.type=`button`,t.className=`rod-toast__task-button`,t.dataset.busy=`false`,e.icon&&t.append(B(u.ownerDocument,e.icon,14)),n.textContent=e.label,t.append(n),t.addEventListener(`click`,n=>{n.preventDefault(),n.stopPropagation(),t.disabled||(e.id===`pause`?l.pause():e.id===`resume`?l.resume():e.id===`cancel`?l.cancel(`user`):(t.disabled=!0,t.dataset.busy=`true`,Promise.resolve().then(()=>e.handle?.({action:e.raw,controller:c,event:n,toast:lo(),close:(e,t=`action`)=>l.dismiss(t),update:e=>(l.update(e),c),setValidation:()=>void 0,values:{},checked:{}})).then(()=>{e.close&&l.dismiss(`action`)}).catch(t=>{Y(`action`,{phase:`error`,actionId:e.id,action:e.raw,error:t,controller:c,scope:a.scope}),us(`error`,[t])}).finally(()=>{t.disabled=!1,t.dataset.busy=`false`})))}),p.append(t)}),p.hidden=!p.childElementCount},g=(e={},t=!0)=>{if(o)return l;let n=a.status,r=S(e,`status`)?z(e.status):n,i=r!==n,s=!i||cc(n,r);if(i&&!s)return Y(`task:transition-blocked`,{task:l,from:n,to:r}),l;S(e,`title`)&&(a.title=String(e.title??``)),S(e,`description`)&&(a.description=String(e.description??``)),S(e,`icon`)&&(a.icon=oe(e.icon,`circle`)),i&&s&&(a.status=r),S(e,`progress`)&&!Q(n)&&(a.progress=re(e.progress)),S(e,`progressLabel`)&&(a.progressLabel=e.progressLabel==null?null:String(e.progressLabel)),M(e.metadata)&&(a.metadata={...a.metadata,...e.metadata}),a.updatedAt=Date.now();let u,d,p=ae(a.icon)?a.icon:null;switch(a.status){case`queued`:u=p??(a.icon||`clock`),d=`pulse`;break;case`running`:u=p??(a.icon||`loader-circle`),d=a.progress===null?`spinner`:`progress`;break;case`paused`:u=p??`pause`,d=`none`;break;case`warning`:u=p??`triangle-alert`,d=`none`;break;case`cancelled`:u=p??`square`,d=`none`;break;case`success`:u=p??`check`,d=`none`;break;case`error`:u=p??`circle-x`,d=`none`}return a.status===`success`||a.status===`error`?(a.status===`success`?c.success.bind(c):c.error.bind(c))({title:a.title,description:a.description,icon:u,duration:Number.isFinite(Number(e.duration))?Number(e.duration):a.status===`success`?q.config.loadingSuccessDuration:q.config.loadingErrorDuration}):c.update({title:a.title,description:a.description,icon:u,animation:d,progress:a.progress,progressLabel:a.progressLabel,duration:a.status===`cancelled`?q.config.loadingInfoDuration:0}),ln(f,a.status),h(),a.persist&&oc(i||Q(a.status)),t&&J(`task:update`)&&Y(`task:update`,{task:l,snapshot:l.snapshot()}),l};return Object.assign(l,{controller:c,snapshot:()=>({id:n,title:a.title,description:a.description,icon:a.icon,status:a.status,progress:a.progress,progressLabel:a.progressLabel,metadata:{...a.metadata},scope:a.scope,createdAt:a.createdAt,updatedAt:a.updatedAt,persist:a.persist}),update:(e={})=>g(e),start:(e={})=>Q(a.status)?l:g({...e,status:`running`}),setProgress:(e,t={})=>{if(Q(a.status))return l;let n=t.status??(a.status===`queued`?`running`:a.status);return g({...t,status:n,progress:e})},pause:async()=>o||Q(a.status)||a.status===`paused`?l:(await Promise.resolve().then(()=>t.pause?.({task:l,signal:l.signal})),g({status:`paused`})),resume:async()=>o||a.status!==`paused`?l:(await Promise.resolve().then(()=>t.resume?.({task:l,signal:l.signal})),g({status:`running`})),cancel:async(e=`cancelled`)=>{if(o||Q(a.status))return l;i.signal.aborted||i.abort(e);try{await Promise.resolve().then(()=>t.cancel?.({task:l,reason:e}))}finally{g({status:`cancelled`,title:t.cancelledTitle??a.title,description:t.cancelledDescription??`Task cancelled.`}),Y(`task:cancel`,{task:l,reason:e})}return l},success:(e={})=>g({...e,status:`success`,progress:1}),error:(e,t={})=>g({...t,status:`error`,description:t.description??ne(e)??a.description}),warning:(e={})=>g({...e,status:`warning`}),dismiss:(e=`programmatic`,t=!1)=>(c.dismiss(e,t),l),run:async e=>{if(Q(a.status))throw Error(`Task ${n} is already ${a.status}.`);l.start();try{let t=await e({task:l,signal:l.signal,progress:(e,t={})=>l.setProgress(e,t),update:(e={})=>l.update(e)});if(l.signal.aborted||l.status===`cancelled`)throw lc(l.signal.reason);if(l.status===`error`)throw Error(`Task ${n} entered error state while executor was running.`);return l.success(),t}catch(e){throw l.signal.aborted||l.status===`cancelled`?l.status!==`cancelled`&&await l.cancel(l.signal.reason??`aborted`):Q(l.status)||l.error(e),e}}}),q.tasks.set(n,l),g(t,!1),a.persist&&oc(!0),J(`task:create`)&&Y(`task:create`,{task:l,snapshot:l.snapshot()}),l}function dc(e,t,n={}){let r=typeof e==`function`?e(t):e;return r==null?n:typeof r==`string`?{...n,description:r}:{...n,...r}}async function el(e,t={}){let n=dc(t.loading,null,{title:t.title??`Working`,description:t.description??`Please wait…`,icon:t.icon??`loader-circle`}),r=uc({...t,...n,status:`running`});if(!r)return typeof e==`function`?e({task:null,signal:new AbortController().signal,progress:()=>null,update:()=>null,toast:lo()}):e;try{let n=typeof e==`function`?await e({task:r,signal:r.signal,progress:(e,t={})=>r.setProgress(e,t),update:(e={})=>r.update(e),toast:lo()}):await e;if(r.signal.aborted||r.status===`cancelled`)throw lc(r.signal.reason);if(r.status===`error`)throw Error(`Task ${r.id} entered error state while promise was pending.`);return r.success(dc(t.success,n,{title:`Completed`,description:`The operation completed successfully.`})),n}catch(e){throw r.signal.aborted||r.status===`cancelled`?r.status!==`cancelled`&&await r.cancel(r.signal.reason??`cancelled`):Q(r.status)||r.error(e,dc(t.error,e,{title:`Failed`,description:ne(e)})),e}}async function tl(e={}){let t=Number.isFinite(Number(e.duration))?Number(e.duration):6e3,n=Math.max(1,Math.ceil(t/1e3));return es({...e,icon:e.icon??`undo`,duration:t,dismissValue:!1,countdown:n,actions:[{id:`undo`,label:`${e.actionLabel??`Undo`} · {seconds}s`,icon:e.actionIcon??`undo`,variant:e.variant??`secondary`,loadingLabel:e.loadingLabel??`Undoing…`,successLabel:e.successLabel??`Restored`,handle:async t=>(await e.undo?.(t),!0)}]})}async function nl(e){if(typeof e.run!=`function`)throw TypeError(`toast.retry() requires a run function.`);let t=Math.max(1,Number(e.maxAttempts)||3),n=new AbortController,r=uc({...e,title:e.title??`Trying operation`,description:e.description??`Starting…`,icon:e.icon??`refresh`,status:`running`,cancellable:!0,cancel:()=>{n.signal.aborted||n.abort(lc(`Cancelled`))}});if(!r)throw Error(`Could not create retry task.`);for(let i=1;i<=t;i+=1){if(n.signal.aborted||r.status===`cancelled`)throw lc(n.signal.reason);r.update({status:`running`,title:e.title??`Trying operation`,description:`Attempt ${i} of ${t}`,icon:e.icon??`refresh`,progress:null}),Y(`retry:attempt`,{task:r,attempt:i,maxAttempts:t});try{let a=await e.run({attempt:i,maxAttempts:t,signal:n.signal,task:r,progress:(e,t={})=>r.setProgress(e,t)});if(n.signal.aborted||r.status===`cancelled`)throw lc(n.signal.reason);return r.success(dc(e.success,a,{title:`Completed`,description:`Succeeded on attempt ${i}.`})),a}catch(a){if(n.signal.aborted||r.status===`cancelled`)throw r.status!==`cancelled`&&await r.cancel(`cancelled`),a;if(i>=t)throw r.error(a,dc(e.error,a,{title:`All attempts failed`,description:ne(a)})),a;let o;o=Array.isArray(e.backoff)?e.backoff.length?Number(e.backoff[Math.min(i-1,e.backoff.length-1)]):1e3*2**(i-1):typeof e.backoff==`function`?Number(e.backoff(i,a)):e.backoff===void 0?1e3*2**(i-1):Number(e.backoff);let s=Math.max(0,Number.isFinite(o)?o:0);if(s<=0)continue;let c=Math.max(1,Math.ceil(s/1e3));if(r.update({status:`paused`,title:e.retryTitle??`Retry scheduled`,description:`Attempt ${i} failed. Retry in ${c}s or retry now.`,icon:`clock`}),await es({title:e.retryTitle??`Try again?`,description:ne(a),icon:`refresh`,duration:0,dismissValue:`cancel`,countdown:{seconds:c,autoAction:`retry`},details:P(a),rejectOnActionError:!1,actions:[{id:`cancel`,label:`Cancel`,icon:`circle-x`,variant:`secondary`,value:`cancel`},{id:`details`,label:`View details`,icon:`eye`,variant:`ghost`,keepOpen:!0,handle:({update:e})=>e({details:P(a)})},{id:`retry`,label:`Retry now · {seconds}s`,icon:`refresh`,variant:`primary`,value:`retry`}]})!==`retry`)throw n.abort(lc(`Cancelled`)),await r.cancel(`cancelled`),a}}throw Error(`Retry loop ended unexpectedly.`)}function rl(e={}){let t=N(e)?{...e}:{title:String(e??`Group`)},n=String(t.id??`group-${Date.now()}-${Math.random().toString(36).slice(2)}`),r=q.groups.get(n);if(r)return r;let i=/* @__PURE__ */ new Map,a=new Map(Object.entries(t.weights??{}).map(([e,t])=>[e,Math.max(0,Number(t)||0)])),o=/* @__PURE__ */ new Map,s=0,c=0,l=0,u=0,d=0,f=0,p=!1,m=t.parentTaskId??`group:${n}`,h=q.tasks.get(m);h&&(h.dismissed||Q(h.status))&&h.dismiss(`group-reused`,!0);let g=uc({id:m,title:t.title??`Task group`,description:t.description??`Waiting for tasks…`,icon:t.icon??`folder`,status:`queued`,scope:t.scope,metadata:{...t.metadata??{},groupId:n,groupRoot:!0},persist:t.persist});if(!g)throw Error(`Could not create task group parent.`);let _,v=()=>{p||(p=!0,_.unsubscribe?.(),_.unsubscribe=void 0,q.groups.get(n)===_&&q.groups.delete(n))},y=e=>{s-=e.weight,c-=e.contribution,e.unknown&&--l,e.status===`error`&&--u,e.status===`cancelled`&&--d,e.status===`success`&&--f},b=e=>{s+=e.weight,c+=e.contribution,e.unknown&&(l+=1),e.status===`error`&&(u+=1),e.status===`cancelled`&&(d+=1),e.status===`success`&&(f+=1)},x=(e,t)=>{let n=a.has(e)?Number(a.get(e)):1,r=t.status,i=t.progress,o=r!==`success`&&i===null;return{status:r,progress:i,weight:n,contribution:r===`success`?n:i===null?0:n*i,unknown:o}},S=(e,t)=>{let n=o.get(e);n&&y(n);let r=x(e,t);o.set(e,r),b(r)},C=()=>{o.clear(),s=c=l=u=d=f=0;for(let[e,t]of i)S(e,t)},w=()=>{if(p)return;let e=i.size;e?u>0?(g.error(`One or more child tasks failed.`,{title:t.errorTitle??`Task group failed`}),v()):d>0?(g.update({status:`cancelled`,title:t.title??`Task group cancelled`,description:`A child task was cancelled.`}),v()):f===e?(g.success({title:t.successTitle??t.title??`All tasks completed`,description:t.successDescription??`${e} tasks completed.`}),v()):g.update({status:`running`,title:t.title??`Task group`,description:`${f}/${e} tasks completed`,progress:l>0||s<=0?null:c/s}):g.update({status:`queued`,progress:null})};return _={id:n,parent:g,children:i,weights:a,task(e,r={}){if(p)return null;let a=typeof e==`string`?{...r,key:r.key??e,title:r.title??e}:{...e},o=String(a.key??a.id??`task-${i.size+1}`);if(i.has(o))return i.get(o)??null;let s=uc({...a,id:a.id??`${n}:${o}`,scope:a.scope??t.scope,metadata:{...a.metadata??{},groupId:n,groupKey:o},persist:a.persist??t.persist});return s&&(i.set(o,s),S(o,s),w()),s},setWeights(e={}){return Object.entries(e).forEach(([e,t])=>a.set(String(e),Math.max(0,Number(t)||0))),C(),w(),_},recompute(){return C(),w(),_},dismissAll(e=`group-dismiss`){i.forEach(t=>t.dismiss(e)),g.dismiss(e),v()},complete(e={}){return p||g.success(e),v(),_}},_.unsubscribe=cn(`task:update`,e=>{let t=e.task;if(!(T(t)&&`snapshot`in t&&typeof t.snapshot==`function`)||t===g)return;let r=t.snapshot();if(r.metadata.groupId!==n)return;let a=String(r.metadata.groupKey??``);a&&i.has(a)&&(S(a,t),w())}),q.groups.set(n,_),Y(`group:create`,{group:_}),_}function il(){if(q.restoredTasks)return[];q.restoredTasks=!0;let e=Date.now(),t=[];return ec().forEach(n=>{if(Q(z(n.status))&&e-Number(n.updatedAt||0)>q.config.taskTerminalRetention)return;let r=n.status===`running`||n.status===`queued`,i=uc({...n,status:r?`paused`:n.status,description:r?`${n.description}${n.description?` · `:``}Restored after reload. Resume manually.`:n.description,restored:!0,orphaned:!0,persist:!0,pausable:!1,cancellable:!0});i&&t.push(i)}),Y(`tasks:restore`,{tasks:t}),t}function al(e,t={}){let n=String(e||`default`),r=e=>{let r=N(e)?e:{title:String(e??``)};return{...t,...r,scope:n}},i=e=>{let r=[...e],i={};return r.length&&ea(r.at(-1))&&(i={...r.pop()},delete i[o]),[...r,lo().options({...t,...i,scope:n})]},a=(e,a)=>{if(a.length===1&&cs(a[0]))return ls(r(a[0]),e);if(a[0]instanceof Error){let r=ea(a[1])?{...a[1]}:{};return us(e,[a[0],lo().options({...t,...r,scope:n})])}return us(e,i(a))};return{name:n,show:(...e)=>lo()(...i(e)),error:(...e)=>a(`error`,e),info:(...e)=>a(`info`,e),success:(...e)=>a(`success`,e),warning:(...e)=>a(`warning`,e),loading:e=>eo([r(e)]),multiLoading:e=>to(r(e)),confirm:e=>es(r(e)),prompt:e=>ts(r(e)),select:e=>ns({...t,...e??{},scope:n}),picker:e=>ss({...t,...e??{},scope:n}),undo:e=>tl(r(e)),task:e=>uc(r(e)),promise:(e,t)=>el(e,r(t)),retry:e=>nl(r(e)),group:e=>rl(r(e)),dismissAll(e=!1){for(let t=q.toasts.length-1;t>=0;--t){let r=q.toasts[t];r.options.scope===n&&r.dismiss(e,null,`scope-dismissAll`)}},getTasks:()=>[...q.tasks.values()].filter(e=>e.snapshot().scope===n),minimize:()=>Z(!0),restore:()=>Z(!1)}}function ol(e){let t=ta(e,`debug`);return function(e){let t=q.config.shouldDebug;return typeof t==`function`?C(()=>!!t(...e),!1):!!t}(t.args)?da(e,`debug`):(function(e){let t=q.config.downloadFallback;return typeof t==`function`?C(()=>t(...e),null):null}(t.args),null)}let $=function(...e){return da(e,null)};$.error=(...e)=>us(`error`,e),$.info=(...e)=>us(`info`,e),$.success=(...e)=>us(`success`,e),$.warning=(...e)=>us(`warning`,e),$.message=(e={})=>ls(e),$.copyError=(e,t={})=>ls({...t,type:`error`,title:t.title??(e instanceof Error?e.message:`Error`),description:t.description??(e instanceof Error?e.name:`Error`),error:e,copyError:!0,icon:t.icon??`circle-x`},`error`),$.loading=(...e)=>eo(e),$.multiLoading=(e={})=>to(e),$.confirm=(e={})=>es(e),$.prompt=(e={})=>ts(e),$.select=(e={})=>ns(e),$.picker=(e={})=>ss(e),$.undo=(e={})=>tl(e),$.task=(e={})=>uc(e),$.promise=(e,t={})=>el(e,t),$.retry=e=>nl(e),$.group=(e={})=>rl(e),$.scope=(e,t={})=>al(e,t),$.debug=(...e)=>ol(e),$.inspect=(...e)=>ol(e),$.options=(e={})=>{let t={...e};return Object.defineProperty(t,o,{value:!0,enumerable:!1}),t},$.with=(e={})=>{let t=$.options(e);return(...e)=>$(...e,t)},$.update=(e,...t)=>{let n=q.recordsById.get(String(e));if(!n||n.removed)return null;if(n.lastSeenAt=Date.now(),n.externalUpdate&&t.length&&N(t[0]))return n.externalUpdate(t[0]);if(n.options.loading)return n.updateLoading(t);let r=ta(t,null);return n.update(r.args,r.options)},$.progress=(e,t,n={})=>{let r=q.recordsById.get(String(e));return!r||r.removed||!r.options.loading?null:r.updateLoading([{...n,progress:t,animation:n.animation??`progress`}])},$.resolve=(e,t=`success`,...n)=>{let r=q.recordsById.get(String(e));if(!r||r.removed||!r.options.loading)return null;let i=t===`error`||t===`info`||t===`warning`||t===`success`?t:`success`;return r.settleLoading(i,n)},$.dismiss=(e,t=`programmatic`,n=!1)=>{if(e&&typeof e==`object`&&`dismiss`in e&&typeof e.dismiss==`function`)return e.dismiss(t,n),!0;if(e!=null){let r=q.recordsById.get(String(e));if(r&&!r.removed)return r.dismiss(!!n,null,String(t||`programmatic`)),!0}return!1},$.dismissAll=(e=!1)=>{let t=q.hostWindow??H,n=0;for(let r=q.toasts.length-1;r>=0;--r){let i=q.toasts[r];e?i.dismiss(!0,null,`dismissAll`):t.setTimeout(()=>i.dismiss(!1,null,`dismissAll`),n*28),n+=1}},$.on=(e,t)=>cn(e,t),$.off=(e,t)=>{let n=q.listeners.get(String(e||`*`));if(!n)return!1;let r=n.delete(t);return n.size||q.listeners.delete(String(e||`*`)),r},$.once=(e,t)=>{let n=cn(e,e=>{n(),t(e)});return n},$.emit=(e,t={})=>Y(e,t),$.getTasks=()=>[...q.tasks.values()],$.getTask=e=>q.tasks.get(String(e))??null,$.restoreTasks=()=>il(),$.clearPersistedTasks=()=>{q.taskPersistTimer!==null&&((q.hostWindow??H).clearTimeout(q.taskPersistTimer),q.taskPersistTimer=null);let e=ds();C(()=>e?.removeItem(q.config.taskStorageKey),void 0),q.restoredTasks=!1},$.expand=()=>{Z(!1),or(!0)},$.collapse=()=>or(!1),$.minimize=()=>Z(!0),$.restore=()=>Z(!1),$.toggleMinimized=()=>Z(!q.managerMinimized),$.isMinimized=()=>q.managerMinimized,$.toggleStack=()=>(or(!q.stackExpanded),q.stackExpanded),$.loadInspector=()=>sn(),$.configure=(e={})=>{let t=q.config.theme,n=q.config.size,r=q.config.persistTasks,i=q.config.useTopLayer,a={useShadowRoot:q.config.useShadowRoot,shadowRootMode:q.config.shadowRootMode,fallbackToLightDom:q.config.fallbackToLightDom},o=Object.keys(m);for(let t of o)S(e,t)&&(q.config[t]=e[t]);for(q.config.maxToasts=Math.max(1,Number(q.config.maxToasts)||m.maxToasts),q.config.inspectDepth=Math.max(0,Number(q.config.inspectDepth)||0),q.config.inspectItems=Math.max(0,Number(q.config.inspectItems)||0),q.config.previewItems=Math.max(0,Number(q.config.previewItems)||0),q.config.stackVisible=Math.min(3,Math.max(1,Number(q.config.stackVisible)||m.stackVisible)),q.config.stackMaxHeight=Math.max(180,Number(q.config.stackMaxHeight)||m.stackMaxHeight),q.config.stackViewportRatio=w(Number(q.config.stackViewportRatio)||m.stackViewportRatio,.2,.5),q.config.stackAutoCollapseThreshold=Math.max(2,Number(q.config.stackAutoCollapseThreshold)||m.stackAutoCollapseThreshold),q.config.swipeThreshold=Math.max(24,Number(q.config.swipeThreshold)||m.swipeThreshold),q.config.swipeVelocity=Math.max(.05,Number(q.config.swipeVelocity)||m.swipeVelocity),q.config.objectInspectorLoadTimeout=Math.max(1e3,Number(q.config.objectInspectorLoadTimeout)||m.objectInspectorLoadTimeout),q.config.virtualizeAfter=Math.max(1,Number(q.config.virtualizeAfter)||m.virtualizeAfter),q.config.virtualRowHeight=Math.max(16,Number(q.config.virtualRowHeight)||m.virtualRowHeight),q.config.virtualOverscan=Math.max(1,Number(q.config.virtualOverscan)||m.virtualOverscan),q.config.virtualMaxHeight=Math.max(120,Number(q.config.virtualMaxHeight)||m.virtualMaxHeight),q.config.theme=L(q.config.theme),q.config.size=R(q.config.size),q.config.position=v.has(q.config.position)?q.config.position:m.position,q.config.stacked=!!q.config.stacked,q.config.stackToolbar=!!q.config.stackToolbar,q.config.persistAcrossSpaNavigation=!!q.config.persistAcrossSpaNavigation,q.config.minimizeOnSpaNavigation=!!q.config.minimizeOnSpaNavigation,q.config.useTopLayer=!!q.config.useTopLayer,q.config.idleHostTtl=Number.isFinite(Number(q.config.idleHostTtl))?Math.max(0,Number(q.config.idleHostTtl)):m.idleHostTtl,q.config.persistTasks=!!q.config.persistTasks,q.config.taskProgressPersistInterval=Math.max(100,Number(q.config.taskProgressPersistInterval)||m.taskProgressPersistInterval),q.config.restoreTasksOnLoad=!!q.config.restoreTasksOnLoad,q.config.taskStorage=q.config.taskStorage===`localStorage`?`localStorage`:`sessionStorage`,q.config.taskStorageKey=String(q.config.taskStorageKey||m.taskStorageKey),q.config.maxPersistedTasks=Math.max(1,Number(q.config.maxPersistedTasks)||m.maxPersistedTasks),q.config.taskTerminalRetention=Number.isFinite(Number(q.config.taskTerminalRetention))?Math.max(0,Number(q.config.taskTerminalRetention)):m.taskTerminalRetention,q.config.successExitAnimation=!!q.config.successExitAnimation,q.config.successCollapseDuration=Math.max(120,Number(q.config.successCollapseDuration)||m.successCollapseDuration),q.config.successExitDuration=Math.max(80,Number(q.config.successExitDuration)||m.successExitDuration),q.config.loadingDuration=Number.isFinite(Number(q.config.loadingDuration))?Number(q.config.loadingDuration):m.loadingDuration,q.config.loadingAnimation=I(q.config.loadingAnimation),q.config.loadingIcon=q.config.loadingIcon===!1?!1:S(p,q.config.loadingIcon)?q.config.loadingIcon:m.loadingIcon,q.config.loadingSuccessDuration=Math.max(0,Number(q.config.loadingSuccessDuration)||m.loadingSuccessDuration),q.config.loadingErrorDuration=Math.max(0,Number(q.config.loadingErrorDuration)||m.loadingErrorDuration),q.config.loadingInfoDuration=Math.max(0,Number(q.config.loadingInfoDuration)||m.loadingInfoDuration),q.config.loadingWarningDuration=Math.max(0,Number(q.config.loadingWarningDuration)||m.loadingWarningDuration),q.config.coalescePersistent=!!q.config.coalescePersistent,q.config.swipeToDismiss=!!q.config.swipeToDismiss,q.config.virtualizeInspector=!!q.config.virtualizeInspector,q.config.unmountInspectorOnCollapse=!!q.config.unmountInspectorOnCollapse,q.config.useShadowRoot=!!q.config.useShadowRoot,q.config.fallbackToLightDom=!!q.config.fallbackToLightDom,q.config.shadowRootMode=q.config.shadowRootMode===`open`?`open`:`closed`,typeof q.config.shouldDebug!=`boolean`&&typeof q.config.shouldDebug!=`function`&&(q.config.shouldDebug=m.shouldDebug),q.config.downloadFallback!==null&&typeof q.config.downloadFallback!=`function`&&(q.config.downloadFallback=m.downloadFallback),q.config.objectInspectorSrc!==null&&typeof q.config.objectInspectorSrc!=`string`&&(q.config.objectInspectorSrc=m.objectInspectorSrc),q.config.persistAcrossSpaNavigation?q.hostWindow&&q.hostDocument&&ai(q.hostWindow,q.hostDocument):q.spaCleanup?.(),i!==q.config.useTopLayer&&q.hostWindow&&q.hostDocument&&q.hostElement&&(q.config.useTopLayer?(ni(q.hostWindow,q.hostDocument),ti(!0)):ei()),(a.useShadowRoot!==q.config.useShadowRoot||a.shadowRootMode!==q.config.shadowRootMode||a.fallbackToLightDom!==q.config.fallbackToLightDom)&&q.hostElement&&(oi({keepPersistence:q.config.persistAcrossSpaNavigation}),ci());dn().length>q.config.maxToasts;){let e=dn(),t=e.find(e=>e.options.duration>0)??e[0];if(!t)break;t.dismiss(!0,null,`limit`)}return r&&!q.config.persistTasks&&!ic()&&q.taskPersistTimer!==null&&((q.hostWindow??H).clearTimeout(q.taskPersistTimer),q.taskPersistTimer=null),t===q.config.theme?q.container&&q.container.dataset.theme!==q.resolvedTheme&&dt():en(),q.container&&(X(q.container,`position`,q.config.position),X(q.container,`size`,q.config.size),ir()),n!==q.config.size&&J(`size:change`)&&Y(`size:change`,{previousSize:n,size:q.config.size}),{...q.config,resolvedTheme:q.resolvedTheme}},$.setTheme=e=>{let t=q.config.theme,n=q.resolvedTheme;return q.config.theme=L(e),en(),dt(),Y(`theme:change`,{previousTheme:t,previousResolvedTheme:n,theme:q.config.theme,resolvedTheme:q.resolvedTheme}),q.resolvedTheme},$.getTheme=()=>({theme:q.config.theme,resolvedTheme:q.resolvedTheme}),$.toggleTheme=()=>$.setTheme(q.resolvedTheme===`dark`?`light`:`dark`),$.setSize=e=>{let t=q.config.size;return q.config.size=R(e),q.container&&(X(q.container,`size`,q.config.size),ir()),t!==q.config.size&&J(`size:change`)&&Y(`size:change`,{previousSize:t,size:q.config.size}),q.config.size},$.getSize=()=>q.config.size,$.getConfig=()=>({...q.config,resolvedTheme:q.resolvedTheme}),$.getHostMode=()=>q.hostMode,$.bringToFront=()=>(ci(),ti(!0)),$.isTopLayer=()=>dr(),$.destroy=(e=`destroy`)=>{ac(),q.destroying=!0;let t=[...q.toasts];for(let n of t)n.dismiss(!0,null,e);for(let e of[...q.groups.values()])e.unsubscribe?.();q.groups.clear(),q.taskPersistTimer!==null&&((q.hostWindow??H).clearTimeout(q.taskPersistTimer),q.taskPersistTimer=null),q.listeners.clear(),q.dialogStack.length=0,q.failedImageKeys.clear(),q.spaCleanup?.(),q.spaCleanup=null,q.historyRestore?.(),q.historyRestore=null,oi(),q.api=null,C(()=>{W[a]===q&&delete W[a]},void 0)},$.noConflict=()=>(W[n]===$&&(G?W[n]=G:C(()=>{delete W[n]},void 0)),W.toast===$&&(de?W.toast=de:C(()=>{delete W.toast},void 0)),U[n]===$&&(G?U[n]=G:C(()=>{delete U[n]},void 0)),U.toast===$&&(de?U.toast=de:C(()=>{delete U.toast},void 0)),$),$.repairHost=()=>(ci()&&q.toasts.length&&ti(!1),q.hostElement),Object.defineProperty($,"version",{value:t,enumerable:!0}),Object.defineProperty($,"objectInspector",{configurable:!0,enumerable:!0,get:()=>nn()}),q.api=$;try{Object.defineProperty(W,n,{value:$,configurable:!0,writable:!0})}catch{W[n]=$}U[n]=$,U.toast=$,globalThis.RodToaster=$,q.config.restoreTasksOnLoad&&(H.setTimeout??e.setTimeout)(()=>{C(()=>il(),[])},0)})(window);var n={};let r=`RodToaster`,i=[],a;function o(e){!e||typeof e!=`object`&&typeof e!=`function`||i.includes(e)||i.push(e)}o(globalThis);try{typeof window<`u`&&o(window)}catch{}try{typeof self<`u`&&o(self)}catch{}try{typeof unsafeWindow<`u`&&o(unsafeWindow)}catch{}try{typeof window<`u`&&o(window.parent)}catch{}try{typeof window<`u`&&o(window.top)}catch{}for(let e of i)try{let t=e[r];if(t!==void 0){a=t;break}}catch{}let s=Object.keys(t).length>0,c=Object.prototype.hasOwnProperty.call(t,`default`)?n:Object.prototype.hasOwnProperty.call(t,r)?t[r]:s?t:a;function l(e){if(c!==void 0){try{Object.defineProperty(e,r,{value:c,configurable:!0,writable:!0});return}catch{}try{e[r]=c}catch{}}}for(let e of i)l(e);return c})();
//# sourceMappingURL=toaster.js.map