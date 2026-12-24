var RodObjectInspector=(function(){var e=Object.defineProperty,t=/* @__PURE__ */ ((t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return e(r,Symbol.toStringTag,{value:`Module`}),Object.preventExtensions(r)})({});(function(e){"use strict";let t=`3.2.0`,n=`RodObjectInspector`,r=Symbol.for(`rod.object-inspector.api`),i=0x7fffffff,a=/* @__PURE__ */ new Set([`auto`,`dark`,`light`]),o=/* @__PURE__ */ new WeakSet,s=Object.prototype.toString,c=Object.getOwnPropertyDescriptor(Map.prototype,`size`)?.get,l=Object.getOwnPropertyDescriptor(Set.prototype,`size`)?.get,u=Object.getOwnPropertyDescriptor(RegExp.prototype,`source`)?.get,d=Object.freeze({inspectDepth:80,inspectItems:1e3,previewItems:3,previewMaxLength:120,expandDepth:0,showPrototype:!1,showNonEnumerable:!1,showObjectLength:!1,virtualize:!0,virtualizeAfter:60,virtualRowHeight:24,virtualOverscan:8,virtualMaxHeight:360,virtualRowCache:160,unmountOnCollapse:!0,highlightDuration:850,theme:`auto`}),f=`
    .rod-inspector,
    .rod-inspector * {
      box-sizing: border-box;
    }

    .rod-inspector {
      --rod-inspector-fg: rgba(250, 250, 250, 1);
      --rod-inspector-muted: rgba(212, 212, 216, 0.94);
      --rod-inspector-subtle: rgba(161, 161, 170, 0.92);
      --rod-inspector-hover: rgba(255, 255, 255, 0.09);
      --rod-inspector-focus: rgba(125, 211, 252, 1);
      --rod-inspector-key: rgba(125, 211, 252, 1);
      --rod-inspector-symbol: rgba(45, 212, 191, 1);
      --rod-inspector-string: rgba(253, 186, 116, 1);
      --rod-inspector-number: rgba(190, 242, 100, 1);
      --rod-inspector-boolean: rgba(96, 165, 250, 1);
      --rod-inspector-null: rgba(216, 180, 254, 1);
      --rod-inspector-function: rgba(253, 224, 71, 1);
      --rod-inspector-warning: rgba(251, 191, 36, 1);
      --rod-inspector-badge-border: rgba(255, 255, 255, 0.18);
      --rod-inspector-row-hover: rgba(255, 255, 255, 0.045);
      display: inline-block;
      min-width: 0;
      max-width: 100%;
      color: var(--rod-inspector-fg);
      font: inherit;
      color-scheme: dark;
    }

    .rod-inspector[data-theme="light"] {
      --rod-inspector-fg: rgba(24, 24, 27, 1);
      --rod-inspector-muted: rgba(63, 63, 70, 0.94);
      --rod-inspector-subtle: rgba(82, 82, 91, 0.9);
      --rod-inspector-hover: rgba(15, 23, 42, 0.08);
      --rod-inspector-focus: rgba(2, 132, 199, 1);
      --rod-inspector-key: rgba(2, 132, 199, 1);
      --rod-inspector-symbol: rgba(13, 148, 136, 1);
      --rod-inspector-string: rgba(194, 65, 12, 1);
      --rod-inspector-number: rgba(77, 124, 15, 1);
      --rod-inspector-boolean: rgba(37, 99, 235, 1);
      --rod-inspector-null: rgba(126, 34, 206, 1);
      --rod-inspector-function: rgba(161, 98, 7, 1);
      --rod-inspector-warning: rgba(180, 83, 9, 1);
      --rod-inspector-badge-border: rgba(15, 23, 42, 0.2);
      --rod-inspector-row-hover: rgba(15, 23, 42, 0.045);
      color-scheme: light;
    }

    @media (prefers-color-scheme: light) {
      .rod-inspector[data-theme="auto"] {
        --rod-inspector-fg: rgba(24, 24, 27, 1);
        --rod-inspector-muted: rgba(63, 63, 70, 0.94);
        --rod-inspector-subtle: rgba(82, 82, 91, 0.9);
        --rod-inspector-hover: rgba(15, 23, 42, 0.08);
        --rod-inspector-focus: rgba(2, 132, 199, 1);
        --rod-inspector-key: rgba(2, 132, 199, 1);
        --rod-inspector-symbol: rgba(13, 148, 136, 1);
        --rod-inspector-string: rgba(194, 65, 12, 1);
        --rod-inspector-number: rgba(77, 124, 15, 1);
        --rod-inspector-boolean: rgba(37, 99, 235, 1);
        --rod-inspector-null: rgba(126, 34, 206, 1);
        --rod-inspector-function: rgba(161, 98, 7, 1);
        --rod-inspector-warning: rgba(180, 83, 9, 1);
        --rod-inspector-badge-border: rgba(15, 23, 42, 0.2);
        --rod-inspector-row-hover: rgba(15, 23, 42, 0.045);
        color-scheme: light;
      }
    }

    .rod-inspector > summary {
      display: inline-flex;
      align-items: baseline;
      gap: 4px;
      max-width: 100%;
      margin-left: -2px;
      padding: 1px 4px 1px 2px;
      border-radius: 5px;
      cursor: pointer;
      list-style: none;
      outline: none;
      user-select: text;
      touch-action: manipulation;
      transition: background 120ms ease;
    }

    .rod-inspector > summary:hover {
      background: var(--rod-inspector-hover);
    }

    .rod-inspector > summary::-webkit-details-marker {
      display: none;
    }

    .rod-inspector > summary::before {
      content: "";
      flex: 0 0 auto;
      width: 0;
      height: 0;
      margin: 0 2px 1px 1px;
      border-top: 4px solid transparent;
      border-bottom: 4px solid transparent;
      border-left: 6px solid var(--rod-inspector-muted);
      transform-origin: 2px 4px;
      transition: transform 140ms ease;
      user-select: none;
    }

    .rod-inspector[open] > summary::before {
      transform: rotate(90deg);
    }

    .rod-inspector__body {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
      padding: 4px 0 2px 14px;
    }

    .rod-inspector[open] > .rod-inspector__body {
      animation: rod-inspector-enter 140ms ease-out both;
    }

    .rod-inspector__body[data-virtualized="true"] {
      position: relative;
      display: block;
      width: 100%;
      max-height: var(--rod-inspector-virtual-max-height, 360px);
      overflow: auto;
      padding: 3px 0 3px 14px;
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: thin;
      scrollbar-gutter: stable;
      contain: layout style;
    }

    .rod-inspector__virtual-window {
      display: flex;
      flex-direction: column;
      min-width: max-content;
      width: 100%;
    }

    .rod-inspector__virtual-spacer {
      width: 1px;
      min-width: 1px;
      pointer-events: none;
    }

    .rod-inspector__virtual-row {
      display: block;
      min-width: 0;
      width: 100%;
      contain: layout style;
    }

    .rod-inspector__row {
      display: block;
      min-width: 0;
      min-height: 22px;
      padding: 1px 4px 1px 2px;
      border-radius: 4px;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      content-visibility: auto;
      contain-intrinsic-size: auto 24px;
      transition: background 100ms ease;
    }

    .rod-inspector__row:hover {
      background: var(--rod-inspector-row-hover);
    }

    .rod-inspector__key {
      color: var(--rod-inspector-key);
      font-weight: 500;
    }

    .rod-inspector__key[data-symbol="true"] {
      color: var(--rod-inspector-symbol);
    }

    .rod-inspector__meta {
      color: var(--rod-inspector-muted);
      font-style: italic;
    }

    .rod-inspector__footer {
      display: block;
      min-height: 22px;
      padding: 2px 4px 1px 2px;
    }

    .rod-inspector__getter,
    .rod-inspector__inspect {
      appearance: none;
      border: 0;
      outline: none;
      color: inherit;
      background: transparent;
      font: inherit;
      touch-action: manipulation;
      cursor: pointer;
    }

    .rod-inspector__getter {
      margin-left: 2px;
      padding: 0 4px;
      border-radius: 4px;
      color: var(--rod-inspector-null);
      font-weight: 600;
    }

    .rod-inspector__getter:disabled {
      cursor: not-allowed;
      opacity: 0.58;
    }

    .rod-inspector__getter:hover:not(:disabled),
    .rod-inspector__getter:focus-visible,
    .rod-inspector__inspect:hover,
    .rod-inspector__inspect:focus-visible {
      background: var(--rod-inspector-hover);
    }

    .rod-inspector__getter:focus-visible,
    .rod-inspector__inspect:focus-visible,
    .rod-inspector > summary:focus-visible {
      outline: 1px solid var(--rod-inspector-focus);
      outline-offset: 1px;
    }

    .rod-inspector__badge {
      display: inline-block;
      margin-left: 5px;
      padding: 0 4px;
      border: 1px solid var(--rod-inspector-badge-border);
      border-radius: 4px;
      color: var(--rod-inspector-muted);
      font: 600 9px/1.5 ui-sans-serif, system-ui, sans-serif;
      vertical-align: 1px;
      user-select: none;
    }

    .rod-inspector__inspect {
      display: inline-grid;
      place-items: center;
      width: 21px;
      height: 21px;
      margin-left: 3px;
      border-radius: 4px;
      color: var(--rod-inspector-symbol);
      font: 700 13px/1 ui-sans-serif, system-ui, sans-serif;
      vertical-align: -4px;
    }

    .rod-token--null { color: var(--rod-inspector-null); }
    .rod-token--undefined,
    .rod-token--meta { color: var(--rod-inspector-subtle); }
    .rod-token--string { color: var(--rod-inspector-string); }
    .rod-token--number { color: var(--rod-inspector-number); }
    .rod-token--boolean {
      color: var(--rod-inspector-boolean);
      font-weight: 600;
    }
    .rod-token--symbol { color: var(--rod-inspector-symbol); }
    .rod-token--function { color: var(--rod-inspector-function); }
    .rod-token--circular,
    .rod-token--warning { color: var(--rod-inspector-warning); }
    .rod-dom-tag { color: var(--rod-inspector-boolean); }
    .rod-dom-id {
      color: var(--rod-inspector-key);
      font-weight: 600;
    }
    .rod-dom-class { color: var(--rod-inspector-string); }

    @keyframes rod-inspector-enter {
      from {
        opacity: 0;
        transform: translateY(-2px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .rod-inspector > summary,
      .rod-inspector > summary::before,
      .rod-inspector__row {
        transition: none;
      }

      .rod-inspector[open] > .rod-inspector__body {
        animation: none;
      }
    }
  `;function p(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function m(e,t){try{return e()}catch{return t}}function h(e,t,n){return Math.min(n,Math.max(t,e))}function g(e){return e!==null&&(typeof e==`object`||typeof e==`function`)}function _(e){return m(()=>Array.isArray(e),!1)}function v(e,t,n,r=2**53-1){let i=Number(e);return Number.isFinite(i)?h(Math.trunc(i),n,r):t}function y(e,t){return typeof e==`boolean`?e:t}function b(e,t){let n=String(e);return n.length<=t?n:`${n.slice(0,Math.max(0,t-1))}…`}function x(e){return m(()=>s.call(e),`[object Unknown]`)}function S(e){return typeof e==`symbol`?m(()=>e.toString(),`Symbol(?)`):m(()=>String(e),`[Unprintable key]`)}function C(e){let t=m(()=>Object.getOwnPropertyDescriptor(e,`name`),void 0);return t&&typeof t.value==`string`&&t.value||`anonymous`}function w(e,t){return e===null?`null`:e===void 0?`undefined`:typeof e==`string`?t?JSON.stringify(e):e:typeof e==`bigint`?`${e}n`:typeof e==`symbol`?S(e):typeof e==`function`?`ƒ ${C(e)}()`:m(()=>String(e),`[Unprintable value]`)}function T(e){let t=m(()=>Object.getPrototypeOf(e),null),n=0;for(;t&&n<4;){let e=m(()=>Object.getOwnPropertyDescriptor(t,`constructor`),void 0);if(e&&typeof e.value==`function`){let t=C(e.value);if(t&&t!==`anonymous`)return t}t=m(()=>Object.getPrototypeOf(t),null),n+=1}let r=x(e).slice(8,-1);return r&&r!==`Unknown`?r:`Object`}function E(e){return c?m(()=>Reflect.apply(c,e,[]),null):null}function D(e){return l?m(()=>Reflect.apply(l,e,[]),null):null}function O(e){return E(e)!==null}function k(e){return D(e)!==null}function A(e){return m(()=>Reflect.apply(Date.prototype.getTime,e,[]),null)}function j(e){return A(e)!==null}function M(e){return function(e){return u?m(()=>Reflect.apply(u,e,[]),null):null}(e)!==null}function N(e){if(!g(e))return!1;let t=x(e),n=T(e);return t===`[object Error]`||/Error$/.test(n)}function P(e){return!e||typeof e!=`object`?!1:m(()=>{let t=e;return typeof t.nodeType==`number`&&typeof t.nodeName==`string`&&!!(t.ownerDocument||t.nodeType===9)},!1)}function F(e){return P(e)&&m(()=>e.nodeType===1&&typeof e.tagName==`string`,!1)}function I(e={}){let t=a.has(e.theme)?e.theme:d.theme;return{inspectDepth:v(e.inspectDepth,d.inspectDepth,0,1e3),inspectItems:v(e.inspectItems,d.inspectItems,0,1e5),previewItems:v(e.previewItems,d.previewItems,0,100),previewMaxLength:v(e.previewMaxLength,d.previewMaxLength,24,1e4),expandDepth:v(e.expandDepth,d.expandDepth,0,1e3),showPrototype:y(e.showPrototype,d.showPrototype),showNonEnumerable:y(e.showNonEnumerable,d.showNonEnumerable),showObjectLength:y(e.showObjectLength,d.showObjectLength),virtualize:y(e.virtualize,d.virtualize),virtualizeAfter:v(e.virtualizeAfter,d.virtualizeAfter,1,1e5),virtualRowHeight:v(e.virtualRowHeight,d.virtualRowHeight,16,1e3),virtualOverscan:v(e.virtualOverscan,d.virtualOverscan,1,1e3),virtualMaxHeight:v(e.virtualMaxHeight,d.virtualMaxHeight,120,1e5),virtualRowCache:v(e.virtualRowCache,d.virtualRowCache,0,1e5),unmountOnCollapse:y(e.unmountOnCollapse,d.unmountOnCollapse),highlightDuration:v(e.highlightDuration,d.highlightDuration,0,6e4),theme:t}}function L(e){if(!e||typeof e.createElement!=`function`)throw TypeError(`RodObjectInspector requires a valid Document instance.`);return e}function R(e){return m(()=>!!e&&typeof e.createElement==`function`&&e.nodeType===9,!1)}function z(e){let n=L(e??m(()=>globalThis.document,void 0)).createElement(`style`);return n.setAttribute(`data-rod-object-inspector-style`,t),n.textContent=f,n}function B(e){let n=m(()=>globalThis.document,void 0),r=e??L(n),i=R(r)?r:r.ownerDocument,a=m(()=>r.querySelector(`style[data-rod-object-inspector-style]`),null);if(a)return a.textContent!==f&&(a.textContent=f),a.setAttribute(`data-rod-object-inspector-style`,t),o.add(r),a;o.has(r)&&o.delete(r);let s=z(i);return(R(r)?r.head||r.documentElement||r.body:r)?.appendChild(s),(s.isConnected||function(e){return m(()=>!!e&&!R(e)&&e.nodeType===11&&!!e.host&&!!e.ownerDocument,!1)}(r))&&o.add(r),s}function ee(e){let t=typeof e.requestAnimationFrame==`function`?e.requestAnimationFrame.bind(e):null,n=typeof e.cancelAnimationFrame==`function`?e.cancelAnimationFrame.bind(e):null,r=e.setTimeout.bind(e),i=e.clearTimeout.bind(e);return{request(e){return t?{kind:`animation-frame`,id:t(e)}:{kind:`timeout`,id:r(()=>e(performance.now()),16)}},cancel(e){e&&(e.kind===`animation-frame`&&n?n(e.id):i(e.id))},setTimeout:r,clearTimeout:i}}function V(e){return!e||typeof e!=`object`?!1:m(()=>{let t=e;return t.window===e&&typeof t.setTimeout==`function`&&!!t.document},!1)}let H=function(e){let t=[],n=/* @__PURE__ */ new Set,r=e=>{!e||typeof e!=`object`&&typeof e!=`function`||n.has(e)||(n.add(e),t.push(e))};r(globalThis),r(e),typeof window<`u`&&r(window),typeof self<`u`&&r(self);try{typeof unsafeWindow<`u`&&r(unsafeWindow)}catch{}let i=t.filter(V);for(let e of i){let t=e,n=0;for(;t&&n<32;){r(t);let e=m(()=>t?.parent??null,null);if(!e||e===t||!m(()=>(e.document.documentElement,!0),!1))break;t=e,n+=1}r(m(()=>e.top,null))}return t}(e);function U(e){for(let t of H){m(()=>(Object.defineProperty(t,n,{value:e,configurable:!0,writable:!0,enumerable:!1}),Object.defineProperty(t,r,{value:e,configurable:!0,writable:!0,enumerable:!1}),!0),!1);let i=t;m(()=>i[n]===e,!1)||m(()=>(i[n]=e,!0),!1)}}let W=H.flatMap(e=>{let t=e;return[m(()=>t[r],void 0),m(()=>t[n],void 0)]}).find(function(e){return!e||typeof e!=`object`&&typeof e!=`function`?!1:typeof e.version==`string`&&typeof e.create==`function`&&typeof e.createStyle==`function`&&typeof e.ensureStyle==`function`});if(W&&function(e,t){let n=e=>e.split(/[.-]/).slice(0,4).map(e=>Number.parseInt(e,10)||0),r=n(e),i=n(t),a=Math.max(r.length,i.length);for(let e=0;e<a;e+=1){let t=(r[e]??0)-(i[e]??0);if(t!==0)return t}return 0}(W.version,t)>=0){U(W);return}function G(e={}){let n=e.window??H.find(V);if(!n)throw TypeError(`RodObjectInspector.create() requires a browser Window. Pass { window, document } explicitly when using an unusual realm.`);let r=n,a=L(e.document??r.document),o=h(v(e.maxZIndex,i,1,i),1,i),s=I(e.options??{}),c=e.autoStyle!==!1,l=/* @__PURE__ */ new WeakMap,u=/* @__PURE__ */ new Set,d=/* @__PURE__ */ new WeakMap,f=1,y=null,x=!1;function R(e){let t=l.get(e);if(t!==void 0)return t;let n=f;return f+=1,l.set(e,n),n}function z(e){return{tagName:m(()=>String(e.tagName||e.nodeName).toLowerCase(),`element`),id:m(()=>typeof e.id==`string`?e.id:``,``),classes:m(()=>{if(e.classList&&typeof e.classList.length==`number`)return Array.from(e.classList).slice(0,8);let t=m(()=>e.className,void 0);return typeof t==`string`?t.trim().split(/\s+/).filter(Boolean).slice(0,8):t&&typeof t==`object`&&`baseVal`in t&&typeof t.baseVal==`string`?t.baseVal.trim().split(/\s+/).filter(Boolean).slice(0,8):[]},[])}}function U(e,t=s){if(F(e))return function(e){let t=z(e),n=t.id?`#${t.id}`:``,r=t.classes.map(e=>`.${e}`).join(``);return`<${t.tagName}${n}${r}>`}(e);if(e.nodeType===Node.TEXT_NODE){let n=m(()=>e.textContent??``,``);return`#text ${b(JSON.stringify(n),t.previewMaxLength)}`}return e.nodeType===Node.COMMENT_NODE?`<!--${b(m(()=>e.textContent??``,``),t.previewMaxLength)}-->`:e.nodeType===Node.DOCUMENT_NODE?`#document`:e.nodeType===Node.DOCUMENT_FRAGMENT_NODE?`#document-fragment`:m(()=>String(e.nodeName||`#node`).toLowerCase(),`#node`)}function W(e,t={}){let n=I({...s,...t});if(!g(e))return b(w(e,!0),n.previewMaxLength);if(P(e))return U(e,n);if(typeof e==`function`)return`ƒ ${C(e)}()`;if(_(e))return`Array(${m(()=>e.length,0)})`;let r=E(e);if(r!==null)return`Map(${r})`;let i=D(e);if(i!==null)return`Set(${i})`;if(N(e))return b(m(()=>`${e.name||`Error`}: ${e.message||``}`,`Error`),n.previewMaxLength);if(j(e)){let t=A(e);return Number.isNaN(t)?`Date(Invalid)`:m(()=>Reflect.apply(Date.prototype.toISOString,e,[]),`Date(?)`)}return M(e)?m(()=>Reflect.apply(RegExp.prototype.toString,e,[]),`/?/`):`${T(e)} {…}`}function G(e,t){let n=m(()=>Reflect.ownKeys(e),[]),r=[],i=!1;for(let a of n){let n=m(()=>Object.getOwnPropertyDescriptor(e,a),void 0);if(n?.enumerable){if(r.length>=t){i=!0;break}r.push({key:a,descriptor:n})}}return{items:r,hasMore:i}}function K(e,t={}){let n=I({...s,...t});if(!g(e))return b(w(e,!0),n.previewMaxLength);let r=n.previewItems,i=` #${R(e)}`;if(P(e))return`${U(e,n)}${i}`;if(typeof e==`function`){let t=G(e,r),a=t.items.map(({key:e,descriptor:t})=>{let r=S(e);return p(t,`value`)?`${r}: ${W(t.value,n)}`:`${r}: (…)`}),o=t.hasMore?`, …`:``;return b(`ƒ ${C(e)}()${i} {${a.join(`, `)}${o}}`,n.previewMaxLength)}if(_(e)){let t=m(()=>e.length,0),a=[],o=Math.min(t,r);for(let t=0;t<o;t+=1){let r=m(()=>Object.getOwnPropertyDescriptor(e,String(t)),void 0);r?p(r,`value`)?a.push(W(r.value,n)):a.push(`(…)`):a.push(`empty`)}let s=t>o?`, …`:``;return b(`Array(${t})${i} [${a.join(`, `)}${s}]`,n.previewMaxLength)}let a=E(e);if(a!==null){let t=[],o=m(()=>Reflect.apply(Map.prototype.entries,e,[]),null);if(o)for(let e=0;e<r;e+=1){let e=m(()=>o.next(),{done:!0,value:void 0});if(e.done)break;t.push(`${W(e.value[0],n)} => ${W(e.value[1],n)}`)}let s=a>t.length?`, …`:``;return b(`Map(${a})${i} {${t.join(`, `)}${s}}`,n.previewMaxLength)}let o=D(e);if(o!==null){let t=[],a=m(()=>Reflect.apply(Set.prototype.values,e,[]),null);if(a)for(let e=0;e<r;e+=1){let e=m(()=>a.next(),{done:!0,value:void 0});if(e.done)break;t.push(W(e.value,n))}let s=o>t.length?`, …`:``;return b(`Set(${o})${i} {${t.join(`, `)}${s}}`,n.previewMaxLength)}if(N(e)){let t=m(()=>String(e.name||`Error`),`Error`),r=m(()=>String(e.message||``),``);return b(`${t}${i}${r?`: ${r}`:``}`,n.previewMaxLength)}if(j(e))return`Date${i} ${m(()=>Reflect.apply(Date.prototype.toISOString,e,[]),`Invalid Date`)}`;if(M(e))return`RegExp${i} ${m(()=>Reflect.apply(RegExp.prototype.toString,e,[]),`/?/`)}`;let c=T(e),l=G(e,r),u=l.items.map(({key:e,descriptor:t})=>{let r=S(e);return p(t,`value`)?`${r}: ${W(t.value,n)}`:`${r}: (…)`}),d=l.hasMore?`, …`:``;return b(`${c}${i}${n.showObjectLength?m(()=>` (${Reflect.ownKeys(e).length})`,``):``} {${u.join(`, `)}${d}}`,n.previewMaxLength)}function q(e,t,n=``){let r=e.createElement(`span`);return r.textContent=t,n&&(r.className=n),r}function J(){if(!y)return;let e=y;y=null,e.scheduler.cancel(e.frame),e.timer!==null&&e.scheduler.clearTimeout(e.timer),m(()=>e.overlay.remove(),void 0)}function Y(t,n={}){if(J(),x||!F(t)||!t.isConnected)return;let i=function(){if(typeof e.getHost==`function`){let t=m(()=>e.getHost?.(),null);if(t?.window&&t?.document)return{window:t.window,document:L(t.document)}}return{window:r,document:a}}(),c=i.document.documentElement||i.document.body;if(!c)return;let l=i.document.createElement(`div`),u=ee(i.window),d=v(n.duration,s.highlightDuration,0,6e4);l.id=`__rod-object-inspector-highlight__`,l.setAttribute(`aria-hidden`,`true`),l.style.setProperty(`all`,`initial`,`important`),l.style.setProperty(`display`,`block`,`important`),l.style.setProperty(`position`,`fixed`,`important`),l.style.setProperty(`left`,`0`,`important`),l.style.setProperty(`top`,`0`,`important`),l.style.setProperty(`width`,`0`,`important`),l.style.setProperty(`height`,`0`,`important`),l.style.setProperty(`box-sizing`,`border-box`,`important`),l.style.setProperty(`z-index`,String(o),`important`),l.style.setProperty(`pointer-events`,`none`,`important`),l.style.setProperty(`border`,`1px solid ${n.borderColor||`rgba(125, 211, 252, 1)`}`,`important`),l.style.setProperty(`background`,n.backgroundColor||`rgba(56, 189, 248, 0.2)`,`important`),l.style.setProperty(`box-shadow`,`0 0 0 1px rgba(0,0,0,.22), 0 8px 28px rgba(2,132,199,.16)`,`important`),l.style.setProperty(`transition`,`left 45ms linear, top 45ms linear, width 45ms linear, height 45ms linear`,`important`),c.appendChild(l);let f={overlay:l,scheduler:u,frame:null,timer:null};y=f;let p=()=>{if(y!==f||x)return;if(!t.isConnected||!l.isConnected){J();return}let e=function(e,t){let n=m(()=>e.getBoundingClientRect(),null);if(!n)return null;let r=n.left,i=n.top,a=n.width,o=n.height,s=m(()=>e.ownerDocument.defaultView,null);for(;s&&s!==t;){let e=m(()=>s?.frameElement,null);if(!e)return null;let t=m(()=>e.getBoundingClientRect(),null);if(!t)return null;let n=e,c=m(()=>n.offsetWidth,0),l=m(()=>n.offsetHeight,0),u=c>0?t.width/c:1,d=l>0?t.height/l:1,f=m(()=>e.clientLeft,0),p=m(()=>e.clientTop,0);r=t.left+(f+r)*u,i=t.top+(p+i)*d,a*=u,o*=d,s=m(()=>e.ownerDocument.defaultView,null)}return s===t?{left:r,top:i,width:a,height:o}:null}(t,i.window);e?(l.style.setProperty(`left`,`${e.left}px`,`important`),l.style.setProperty(`top`,`${e.top}px`,`important`),l.style.setProperty(`width`,`${Math.max(0,e.width)}px`,`important`),l.style.setProperty(`height`,`${Math.max(0,e.height)}px`,`important`),f.frame=u.request(p)):J()};p(performance.now()),d>0&&(f.timer=u.setTimeout(J,d))}function te(e){!x&&e.isConnected&&(m(()=>(e.scrollIntoView({behavior:`smooth`,block:`center`,inline:`center`}),!0),!1),Y(e,{duration:s.highlightDuration}))}function X(e,t,n){return t?p(t,`value`)?{kind:`data`,key:e,value:t.value,enumerable:!!t.enumerable,configurable:!!t.configurable,writable:!!t.writable}:{kind:`accessor`,key:e,owner:n,getter:t.get,setter:t.set,enumerable:!!t.enumerable,configurable:!!t.configurable}:{kind:`empty`,key:e,value:void 0,enumerable:!0}}function Z(e,t,n=!0){return{kind:`data`,key:e,value:t,enumerable:n,configurable:!1,writable:!1}}function ne(e,t,n){let r=n===`map`?E(e):D(e),i=Math.max(0,Number(r)||0),a=Math.min(i,t.inspectItems),o=[],s=m(()=>Reflect.apply(n===`map`?Map.prototype.entries:Set.prototype.values,e,[]),null);if(s)for(let e=0;e<a;e+=1){let t=m(()=>s.next(),{done:!0,value:void 0});if(t.done)break;if(n===`map`){let n=t.value;o.push({kind:`map-entry`,key:e,mapKey:n[0],value:n[1],enumerable:!0})}else o.push({kind:`set-entry`,key:e,value:t.value,enumerable:!0})}return{count:o.length,total:i,hasMore:i>o.length,get(e){return o[e]}}}function Q(e,t){let n=e.createElement(`span`);return n.className=`rod-inspector__key`,n.textContent=S(t),typeof t==`symbol`&&(n.dataset.symbol=`true`),n}function re(e,t,n){let r=e.createElement(`div`);if(r.className=`rod-inspector__row`,!t)return r.appendChild(q(e,`[Property unavailable]`,`rod-token--warning`)),r;let i={...n,depth:n.depth+1,quoteStrings:!0};return t.kind===`map-entry`?r.append(Q(e,t.key),q(e,`: [`,`rod-token--meta`),$(t.mapKey,e,i),q(e,`] => `,`rod-token--meta`),$(t.value,e,i)):t.kind===`set-entry`?r.append(Q(e,t.key),q(e,`: `,`rod-token--meta`),$(t.value,e,i)):(r.append(Q(e,t.key),q(e,`: `,`rod-token--meta`)),t.kind===`accessor`?r.appendChild(function(e,t,n){let r=e.createElement(`span`),i=e.createElement(`button`);return i.type=`button`,i.className=`rod-inspector__getter`,i.textContent=`(…)`,i.title=t.getter?`Invoke getter`:`Setter-only property`,i.setAttribute(`aria-label`,i.title),t.getter||(i.disabled=!0),i.addEventListener(`click`,a=>{if(a.preventDefault(),a.stopPropagation(),!t.getter||i.dataset.invoked===`true`)return;i.dataset.invoked=`true`;let o,s,c=!1;try{o=Reflect.apply(t.getter,t.owner,[])}catch(e){s=e,c=!0}r.replaceChildren(),c?r.append(q(e,`[Getter threw] `,`rod-token--warning`),$(s,e,{...n,depth:n.depth+1,quoteStrings:!0})):r.appendChild($(o,e,{...n,depth:n.depth+1,quoteStrings:!0}))}),r.appendChild(i),t.getter&&r.appendChild(q(e,`get`,`rod-inspector__badge`)),t.setter&&r.appendChild(q(e,`set`,`rod-inspector__badge`)),r}(e,t,n)):t.kind===`empty`?r.appendChild(q(e,`empty`,`rod-inspector__meta`)):r.appendChild($(t.value,e,i)),t.enumerable===!1&&t.kind!==`prototype`&&r.appendChild(q(e,`non-enum`,`rod-inspector__badge`))),r}function $(e,t,n){if(!g(e))return function(e,t,n){let r=``;return e===null?r=`rod-token--null`:e===void 0?r=`rod-token--undefined`:typeof e==`string`?r=`rod-token--string`:typeof e==`number`||typeof e==`bigint`?r=`rod-token--number`:typeof e==`boolean`?r=`rod-token--boolean`:typeof e==`symbol`?r=`rod-token--symbol`:typeof e==`function`&&(r=`rod-token--function`),q(t,w(e,n),r)}(e,t,n.quoteStrings);if(n.ancestors.has(e))return q(t,`↩ ${K(e,n.options)}`,`rod-token--circular`);if(n.depth>=n.options.inspectDepth)return q(t,K(e,n.options),`rod-token--meta`);let i=new Set(n.ancestors);return i.add(e),function(e,t,n){let i=t.createElement(`details`),a=t.createElement(`summary`),o=t.createElement(`div`),s=!1,c=null;i.className=`rod-inspector`,i.dataset.theme=n.options.theme,o.className=`rod-inspector__body`,a.appendChild(function(e,t,n){let r=t.createDocumentFragment();return P(e)?(r.appendChild(function(e,t,n){if(!F(e))return q(t,U(e,n),`rod-token--meta`);let r=t.createElement(`span`),i=z(e);r.append(q(t,`<`,`rod-dom-tag`),q(t,i.tagName,`rod-dom-tag`)),i.id&&r.appendChild(q(t,`#${i.id}`,`rod-dom-id`));for(let e of i.classes)r.appendChild(q(t,`.${e}`,`rod-dom-class`));return r.append(q(t,`>`,`rod-dom-tag`),q(t,` #${R(e)}`,`rod-token--meta`)),r}(e,t,n)),F(e)&&r.appendChild(function(e,t){let n=t.createElement(`button`);return n.type=`button`,n.className=`rod-inspector__inspect`,n.textContent=`◎`,n.setAttribute(`aria-label`,`Inspect element on page`),n.title=`Inspect element on page`,n.addEventListener(`click`,t=>{t.preventDefault(),t.stopPropagation(),te(e)}),n.addEventListener(`pointerenter`,()=>{Y(e,{duration:0})}),n.addEventListener(`pointerleave`,J),n.addEventListener(`blur`,J),n}(e,t))):r.appendChild(q(t,K(e,n))),r}(e,t,n.options)),i.append(a,o);let l=()=>{if(s||x)return;s=!0;let i=function(e,t){let n;return n=P(e)?function(e,t){let n=[],r=0,i=e=>{r+=1,n.length<t.inspectItems&&n.push(e)};if(F(e)){let t=m(()=>e.attributes,null),n=Number(t?.length)||0;for(let e=0;e<n;e+=1){let n=m(()=>t?.item(e),null);n&&i(Z(`@${n.name}`,n.value))}let r=m(()=>e.shadowRoot,null);r&&i(Z(`[[ShadowRoot]]`,r,!1))}let a=m(()=>e.childNodes,null),o=Number(a?.length)||0;for(let e=0;e<o;e+=1){let t=m(()=>a?.item(e),null);if(t){if(t.nodeType===Node.TEXT_NODE){let n=m(()=>t.textContent??``,``);n.trim()&&i(Z(e,n.trim()))}else i(Z(e,t))}}return{count:n.length,total:r,hasMore:r>n.length,get(e){return n[e]}}}(e,t):_(e)?function(e,t){let n=m(()=>e.length,0),r=Math.min(n,t.inspectItems),i=[],a=0,o=n<=t.inspectItems;if(o){let o=m(()=>Reflect.ownKeys(e),[]);for(let s of o){if(s===`length`){if(!t.showNonEnumerable)continue}else if(typeof s==`string`&&/^(?:0|[1-9]\d*)$/.test(s)&&Number(s)<n)continue;let o=m(()=>Object.getOwnPropertyDescriptor(e,s),void 0);o&&(t.showNonEnumerable||o.enumerable)&&(a+=1,r+i.length<t.inspectItems&&i.push(X(s,o,e)))}}let s=o?n+a:null;return{count:r+i.length,total:s,hasMore:n>r||a>i.length,get(t){if(t<r){let n=String(t);return X(t,m(()=>Object.getOwnPropertyDescriptor(e,n),void 0),e)}return i[t-r]}}}(e,t):O(e)?ne(e,t,`map`):k(e)?ne(e,t,`set`):N(e)?function(e,t){let n=[`name`,`message`,`stack`,`cause`,`errors`],r=/* @__PURE__ */ new Set,i=[],a=0,o=e=>{a+=1,i.length<t.inspectItems&&i.push(e)};for(let t of n){let n=m(()=>Object.getOwnPropertyDescriptor(e,t),void 0);if(n)r.add(t),o(X(t,n,e));else if(t===`name`||t===`message`){let n=m(()=>({found:t in e,value:e[t]}),{found:!1,value:void 0});n.found&&(r.add(t),o(Z(t,n.value,!1)))}}let s=m(()=>Reflect.ownKeys(e),[]);for(let n of s){if(r.has(n))continue;let i=m(()=>Object.getOwnPropertyDescriptor(e,n),void 0);i&&(t.showNonEnumerable||i.enumerable)&&o(X(n,i,e))}return{count:i.length,total:a,hasMore:a>i.length,get(e){return i[e]}}}(e,t):function(e,t){let n=m(()=>Reflect.ownKeys(e),[]),r=[],i=0;for(let a of n){let n=m(()=>Object.getOwnPropertyDescriptor(e,a),void 0);n&&(t.showNonEnumerable||n.enumerable)&&(i+=1,r.length<t.inspectItems&&r.push(X(a,n,e)))}return{count:r.length,total:i,hasMore:i>r.length,get(e){return r[e]}}}(e,t),function(e,t,n){if(!n.showPrototype)return e;let r=m(()=>Object.getPrototypeOf(t),null);if(!r)return e;let i={kind:`prototype`,key:`[[Prototype]]`,value:r,enumerable:!1},a=e.count<n.inspectItems,o=e.total===null?null:e.total+1;return{count:e.count+ +!!a,total:o,hasMore:e.hasMore||!a,get(t){return t<e.count?e.get(t):i}}}(n,e,t)}(e,n.options);c=function(e,t,n,i){let a=function(e,t){if(!e.hasMore)return null;let n=e.total===null?null:Math.max(0,e.total-e.count);return q(t,n===null?`… more properties`:`… ${n} more ${n===1?`property`:`properties`}`,`rod-inspector__meta rod-inspector__footer`)}(t,n);if(!t.count)return e.replaceChildren(q(n,i.options.inspectItems===0?`Inspection limit is 0`:`No inspectable properties`,`rod-inspector__meta`),...a?[a]:[]),null;if(i.options.virtualize&&t.count>=i.options.virtualizeAfter)return function(e,t,n,i,a){let o=i.options,s=t.count,c=o.virtualRowHeight,l=o.virtualOverscan,f=n.defaultView??r,p=ee(f),g=new Float64Array(s),_=new Float64Array(s+1),v=n.createElement(`div`),y=n.createElement(`div`),b=n.createElement(`div`),x=/* @__PURE__ */ new Map,S=/* @__PURE__ */ new Map,C=null,w=null,T=null,E=null,D=!1,O=!0,k=-1,A=-1,j=0,M=-1,N=-1;g.fill(c),e.dataset.virtualized=`true`,e.style.setProperty(`--rod-inspector-virtual-max-height`,`${o.virtualMaxHeight}px`),v.className=`rod-inspector__virtual-spacer`,y.className=`rod-inspector__virtual-window`,b.className=`rod-inspector__virtual-spacer`,e.replaceChildren(v,y,b,...a?[a]:[]);let P=()=>{if(O){_[0]=0;for(let e=0;e<s;e+=1)_[e+1]=_[e]+g[e];O=!1}},F=e=>(P(),_[h(e,0,s)]),I=e=>{if(P(),s<=1)return 0;let t=h(e,0,Math.max(0,_[s]-1)),n=0,r=s;for(;n<r;){let e=n+r>>>1;_[e+1]<=t?n=e+1:r=e}return h(n,0,s-1)},L=()=>{if(C)for(let e of x.keys())C.unobserve(e);x.clear()},R=(e,t)=>{let n=t?.borderBoxSize,r=Array.isArray(n)?n[0]?.blockSize:n&&typeof n==`object`?n.blockSize:void 0,i=Number.isFinite(r)?Number(r):m(()=>e.getBoundingClientRect().height,c);return Math.max(c,Math.ceil(i))},z=(e=!1)=>{D||(e&&(k=-1,A=-1),T===null&&(T=p.request(()=>W(e))))},B=t=>{if(D)return;let n=I(e.scrollTop),r=e.scrollTop-F(n),i=!1;if(t)for(let e of t){let t=x.get(e.target);if(t===void 0)continue;let n=R(e.target,e);Math.abs(g[t]-n)>1&&(g[t]=n,i=!0)}else for(let[e,t]of x){let n=R(e);Math.abs(g[t]-n)>1&&(g[t]=n,i=!0)}if(!i)return;O=!0;let a=F(n)+r;Math.abs(e.scrollTop-a)>1&&(e.scrollTop=a),z(!0)},V=e=>{let r=n.createElement(`div`);return r.className=`rod-inspector__virtual-row`,r.dataset.virtualIndex=String(e),r.appendChild(re(n,t.get(e),i)),r},H=e=>{let t=S.get(e);if(t)return t.lastUsed=j,t.node;let n=V(e);return o.virtualRowCache>0&&S.set(e,{node:n,lastUsed:j}),n},U=e=>{let t=Math.max(o.virtualRowCache,e.size);if(t<=0||S.size<=t)return;let n=[];for(let[t,r]of S)e.has(t)||n.push([t,r.lastUsed]);n.sort((e,t)=>e[1]-t[1]);let r=Math.max(0,S.size-t);for(let e=0;e<r;e+=1){let t=n[e];t&&S.delete(t[0])}},W=(t=!1)=>{if(T=null,D||s<=0)return;let r=e.scrollTop,i=Math.max(c,e.clientHeight||o.virtualMaxHeight),a=I(r),u=I(r+i),d=Math.max(0,a-l),f=Math.min(s,u+l+1);if(!t&&d===k&&f===A)return;k=d,A=f,j+=1,L(),y.replaceChildren();let m=n.createDocumentFragment(),h=/* @__PURE__ */ new Set;for(let e=d;e<f;e+=1){let t=H(e);h.add(e),m.appendChild(t),x.set(t,e)}if(y.appendChild(m),v.style.height=`${F(d)}px`,b.style.height=`${Math.max(0,(P(),_[s]-F(f)))}px`,U(h),C)for(let e of x.keys())C.observe(e);else p.request(()=>B())},G=()=>z(!1),K=m(()=>f.ResizeObserver,void 0);if(typeof K==`function`){C=new K(e=>{B(e)});let t=new K(t=>{let n=t[0]?.contentRect,r=Math.round(n?.width??e.clientWidth),i=Math.round(n?.height??e.clientHeight);(r!==M||i!==N)&&(M=r,N=i,z(!0))});w=t,t.observe(e)}e.addEventListener(`scroll`,G,{passive:!0}),z(!0),E=p.request(()=>{E=null,z(!0)});let q={destroy(){D||(D=!0,e.removeEventListener(`scroll`,G),L(),C?.disconnect(),w?.disconnect(),p.cancel(T),p.cancel(E),T=null,E=null,S.clear(),e.removeAttribute(`data-virtualized`),e.style.removeProperty(`--rod-inspector-virtual-max-height`),u.delete(q),d.delete(e))}};return u.add(q),d.set(e,q),q}(e,t,n,i,a);e.removeAttribute(`data-virtualized`),e.replaceChildren();let o=n.createDocumentFragment();for(let e=0;e<t.count;e+=1)o.appendChild(re(n,t.get(e),i));return a&&o.appendChild(a),e.appendChild(o),null}(o,i,t,n)},f=()=>{s&&n.options.unmountOnCollapse&&(function(e){let t=[],n=m(()=>e.nodeType===1?e:null,null);n?.dataset.virtualized===`true`&&t.push(n);for(let n of Array.from(e.querySelectorAll(`.rod-inspector__body[data-virtualized="true"]`)))t.push(n);for(let e of t)d.get(e)?.destroy()}(o),c?.destroy(),c=null,o.replaceChildren(),o.removeAttribute(`data-virtualized`),s=!1)};return i.addEventListener(`toggle`,()=>{i.open?l():f()}),n.depth<n.options.expandDepth&&(i.open=!0,l()),i}(e,t,{...n,ancestors:i})}function ie(e,t=a,n={}){if(x)throw Error(`RodObjectInspector runtime has been destroyed.`);let r=L(t),i=I({...s,...n.options??{}}),o=Number.isFinite(n.depth)?Math.max(0,Math.trunc(Number(n.depth))):0,l=/* @__PURE__ */ new Set;for(let e of n.ancestors??[])g(e)&&l.add(e);return c&&B(r),$(e,r,{depth:o,ancestors:l,quoteStrings:n.quoteStrings!==!1,options:i})}return{version:t,options:Object.freeze({...s}),render:ie,renderValue:ie,getObjectPreview:K,getInlinePreview:W,isDomNode:P,isDomElement:F,inspectElement:te,highlightElement:Y,clearHighlight:J,ensureStyle(e=a){return B(e)},destroy(){if(!x){x=!0,J();for(let e of[...u])e.destroy();u.clear()}}}}let K=null;function q(){return K||=G()}U(Object.freeze({version:t,defaults:Object.freeze({...d}),cssText:f,create:G,createStyle:z,ensureStyle:B,render(e,t,n){return q().render(e,t,n)},getObjectPreview(e,t){return q().getObjectPreview(e,t)},getInlinePreview(e,t){return q().getInlinePreview(e,t)},getPublishedScopes(){return Object.freeze([...H])}}))})(typeof window<`u`?window:globalThis);let n=`RodObjectInspector`,r=[],i;function a(e){!e||typeof e!=`object`&&typeof e!=`function`||r.includes(e)||r.push(e)}a(globalThis);try{typeof window<`u`&&a(window)}catch{}try{typeof self<`u`&&a(self)}catch{}try{typeof unsafeWindow<`u`&&a(unsafeWindow)}catch{}try{typeof window<`u`&&a(window.parent)}catch{}try{typeof window<`u`&&a(window.top)}catch{}for(let e of r)try{let t=e[n];if(t!==void 0){i=t;break}}catch{}let o=Object.keys(t).length>0,s=Object.prototype.hasOwnProperty.call(t,`default`)?void 0:Object.prototype.hasOwnProperty.call(t,n)?t[n]:o?t:i;function c(e){if(s!==void 0){try{Object.defineProperty(e,n,{value:s,configurable:!0,writable:!0});return}catch{}try{e[n]=s}catch{}}}for(let e of r)c(e);return s})();
//# sourceMappingURL=object-inspector.js.map