/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://en.wikipedia.org/wiki/MediaWiki:Gadget-popups.js}
 * @base {@link https://zh.wikipedia.org/w/index.php?title=User:Lupin/strings-draft&oldid=579996170}
 * @base {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-navpop.css}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/Navigation_popups}
 * @license CC-BY-SA-4.0 {@link https://youshou.wiki/wiki/H:CC-BY-SA-4.0}
 */
/**
 * +------------------------------------------------------------+
 * |            === WARNING: GLOBAL GADGET FILE ===             |
 * +------------------------------------------------------------+
 * |       All changes should be made in the repository,        |
 * |                otherwise they will be lost.                |
 * +------------------------------------------------------------+
 * |        Changes to this page may affect many users.         |
 * | Please discuss changes by opening an issue before editing. |
 * +------------------------------------------------------------+
 */
/* <nowiki> */

(() => {

"use strict";

// dist/Navigation_popups/Navigation_popups.js
var _Title2;
var _Navpopup2;
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, e) {
  if ("object" != typeof t || !t) return t;
  var r;
  if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
    var i = r.call(t, e || "default");
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === e ? String : Number)(t);
}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all) __defProp(target, name, {
    get: all[name],
    enumerable: true
  });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
      get: () => from[key],
      enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
    });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", {
  value: true
}), mod);
//! src/Navigation_popups/Navigation_popups.ts
var Navigation_popups_exports = {};
__export(Navigation_popups_exports, {
  runtime: () => runtime
});
module.exports = __toCommonJS(Navigation_popups_exports);
//! src/Navigation_popups/modules/popupState.ts
var import_vue = require("vue");
var createRedirState = () => {
  return {
    warn: null,
    topLinks: null,
    title: null,
    htmlData: null,
    otherLinks: null
  };
};
var createInitialState = () => {
  return {
    modern: false,
    pinned: false,
    loading: false,
    failed: false,
    missing: false,
    debug: null,
    error: null,
    image: null,
    title: null,
    topLinks: null,
    otherLinks: null,
    userData: null,
    htmlData: null,
    miscTools: [],
    redlink: null,
    prePreviewSep: false,
    preview: null,
    secondPreview: null,
    previewButton: null,
    previewMore: null,
    postPreview: null,
    fixDab: null,
    redir: createRedirState(),
    redirActive: false,
    layout: []
  };
};
var popupStates = /* @__PURE__ */ new Map();
var createPopupState = () => {
  return (0, import_vue.reactive)(createInitialState());
};
var resetPopupState = (state) => {
  Object.assign(state, createInitialState(), {
    pinned: state.pinned
  });
};
var registerPopupState = (idNumber, state) => {
  popupStates.set(idNumber, state);
};
var getPopupStateById = (idNumber) => {
  return popupStates.get(idNumber);
};
//! src/Navigation_popups/modules/navpopup.ts
var import_vue27 = require("vue");
//! src/Navigation_popups/modules/domdrag.ts
var Drag = class Drag2 {
  constructor() {
    _defineProperty(this, "obj", null);
    _defineProperty(this, "startCondition", void 0);
    _defineProperty(this, "endHook", void 0);
    this.startCondition = null;
    this.endHook = null;
  }
  /**
   * Initialises the Drag instance by telling it which object you want to be draggable, and what
   * you want to drag it by.
   *
   * @param {DOMElement} o The "handle" by which <code>oRoot</code> is dragged.
   * @param {DOMElement} oRoot The object which moves when <code>o</code> is dragged, or <code>o</code> if omitted.
   */
  init(o, oRoot) {
    const self = this;
    this.obj = o;
    o.onmousedown = (e) => {
      self.start(e);
    };
    o.dragging = false;
    o.popups_draggable = true;
    o.hmode = true;
    o.vmode = true;
    o.root = oRoot || o;
    if (Number.isNaN(Number.parseInt(o.root.style.left, 10))) {
      o.root.style.left = "0px";
    }
    if (Number.isNaN(Number.parseInt(o.root.style.top, 10))) {
      o.root.style.top = "0px";
    }
    o.root.onthisStart = () => {
    };
    o.root.onthisEnd = () => {
    };
    o.root.onthis = () => {
    };
  }
  /**
   * Starts the drag.
   *
   * @private
   * @param {Event} e
   */
  start(e) {
    const o = this.obj;
    if (this.startCondition && !this.startCondition(e)) {
      return void 0;
    }
    const root = o.root;
    const y = Number.parseInt(o.vmode ? root.style.top : root.style.bottom, 10);
    const x = Number.parseInt(o.hmode ? root.style.left : root.style.right, 10);
    root.onthisStart(x, y);
    o.lastMouseX = e.clientX;
    o.lastMouseY = e.clientY;
    const self = this;
    o.onmousemoveDefault = document.onmousemove;
    o.dragging = true;
    document.onmousemove = (e2) => {
      self.drag(e2);
    };
    document.onmouseup = () => {
      self.end();
    };
    return false;
  }
  /**
   * Does the drag.
   *
   * @param {Event} e
   * @private
   */
  drag(e) {
    const o = this.obj;
    const root = o.root;
    const ey = e.clientY;
    const ex = e.clientX;
    const y = Number.parseInt(o.vmode ? root.style.top : root.style.bottom, 10);
    const x = Number.parseInt(o.hmode ? root.style.left : root.style.right, 10);
    const nx = x + (ex - o.lastMouseX) * (o.hmode ? 1 : -1);
    const ny = y + (ey - o.lastMouseY) * (o.vmode ? 1 : -1);
    root.style[o.hmode ? "left" : "right"] = `${nx}px`;
    root.style[o.vmode ? "top" : "bottom"] = `${ny}px`;
    o.lastMouseX = ex;
    o.lastMouseY = ey;
    root.onthis(nx, ny);
    return false;
  }
  /**
   * Ends the drag.
   *
   * @private
   */
  end() {
    document.onmousemove = this.obj.onmousemoveDefault;
    document.onmouseup = null;
    this.obj.dragging = false;
    if (this.endHook) {
      this.endHook(Number.parseInt(this.obj.root.style[this.obj.hmode ? "left" : "right"], 10), Number.parseInt(this.obj.root.style[this.obj.vmode ? "top" : "bottom"], 10));
    }
  }
};
var import_vue24 = require("vue");
var import_codex3 = require("@wikimedia/codex");
var F = '<path d="M2 0h16v20H2zm2 2v16h12V2zm2 2h3v1H6zm0 2h3v1H6zm0 2h3v1H6zm0 3h8v1H6zm0 2h8v1H6zm0 2h8v1H6zm4-11h4v5h-4z"/>';
var b = '<path d="M18 0v20H2V0zM4 2v16h12V6.799l-5.341 6.97h-1.3l-3.767-3.141 1.28-1.536 2.967 2.471L16 3.508V2z"/>';
var E = '<path d="M10 1a9 9 0 110 18 9 9 0 010-18M5 9v2h10V9z"/>';
var z1 = '<path d="M3 17h16v2H1V1h2z"/><path d="M7 15H5v-4h2zm4 0H9V5h2zm4 0h-2V9h2zm4 0h-2V3h2z"/>';
var M1 = '<path d="M18.154 3.837 8 16.8H6.65l-4.8-3.6 1.2-1.6 4.02 3.015 9.517-12.02z"/>';
var m1 = '<path d="M10 1a9 9 0 110 18 9 9 0 010-18m0 2a7 7 0 100 14 7 7 0 000-14m1 7h3v2H9V5h2z"/>';
var g1 = '<path d="M16.707 4.707 11.414 10l5.293 5.293-1.414 1.414L10 11.414l-5.293 5.293-1.414-1.414L8.586 10 3.293 4.707l1.414-1.414L10 8.586l5.293-5.293z"/>';
var Z1 = '<path d="m15.4.4 4.2 4.2-3.2 3.2-4.2-4.2zM10.8 5 15 9.2l-8.6 8.6-4.5 1.5-1.2-1.2 1.5-4.5z"/>';
var D1 = '<path d="m11.76 12.463-5.213 5.216a1 1 0 01-.394.242L1.91 19.335.64 18.076l1.413-4.243c.049-.146.133-.28.242-.39l5.222-5.222zM14.124 1.5l-3 3H14a6 6 0 016 6V14h-2v-3.5a4 4 0 00-4-4h-2.876l3 3-1.414 1.414-4.707-4.707V4.793L12.71.086z"/>';
var W1 = '<path d="m15.024 9.2-8.477 8.479a1 1 0 01-.394.242L1.91 19.335.64 18.076l.702-2.11 3.716.024 8.373-8.375zm-3.027-4.407v1.414L7.29 10.914 5.876 9.5l3-3H6a4 4 0 00-4 4V14H0v-3.5a6 6 0 016-6h2.876l-3-3L7.29.086zm7.626-.193-3.184 3.185-4.255-4.23L15.38.359l4.243 4.243Z"/>';
var N1 = '<path d="m16.7 8-6 6H9.3l-6-6 1.4-1.4 5.3 5.3 5.3-5.3z"/>';
var G1 = '<path d="M5.05 5.036a7 7 0 019.9 0l4.257 4.257v1.415l-4.258 4.256a7 7 0 01-9.9 0L.794 10.708V9.293zm8.485 1.414a5 5 0 00-7.07 0L2.915 10l3.55 3.55a5 5 0 007.07 0l3.55-3.55z"/><circle cx="10" cy="10" r="2.5"/>';
var t0 = '<path d="M10 1a9 9 0 110 18 9 9 0 010-18M8.028 11c.1 1.846.473 3.431.97 4.552.295.661.594 1.073.824 1.292.081.077.14.117.178.138a1 1 0 00.178-.138c.23-.22.529-.63.823-1.292.498-1.12.87-2.706.97-4.552zm-4.956 0a7 7 0 004.122 5.413C6.557 15.001 6.13 13.11 6.025 11zm10.903 0c-.104 2.11-.533 4-1.17 5.413A7 7 0 0016.928 11zm-6.78-7.414A7 7 0 003.071 9h2.953c.104-2.11.531-4.001 1.17-5.414ZM10 3.016a1 1 0 00-.178.14c-.23.22-.53.63-.823 1.292-.498 1.12-.87 2.706-.97 4.552h3.943c-.101-1.846-.473-3.431-.971-4.552-.294-.661-.593-1.073-.823-1.292a1 1 0 00-.178-.14m2.805.57c.638 1.413 1.066 3.303 1.17 5.414h2.953a7 7 0 00-4.123-5.414"/>';
var s0 = '<path d="M11.039 3.656c2.158-2.332 5.937-2.179 7.893.318a4.99 4.99 0 01-.272 6.487L10.757 19H9.243L1.34 10.461a4.99 4.99 0 01-.272-6.487c1.956-2.497 5.735-2.65 7.893-.318L10 4.776z"/>';
var H0 = '<path d="M10 1a9 9 0 110 18v-2a7 7 0 10-4-1.257V13h2.001L8 18l-1 1H2v-2l2.346-.001A8.97 8.97 0 011 10a9 9 0 019-9"/><path d="M11 10h3v2H9V5h2z"/>';
var $0 = '<path d="M5.862 7.453a4.353 4.353 0 016.167-.01l.707.706-1.414 1.414-.707-.707a2.355 2.355 0 00-3.335.005L4.354 11.81a2.725 2.725 0 003.842 3.868l.046-.046.715-.7 1.4 1.43-.715.698-.046.046A4.727 4.727 0 012.934 10.4z"/><path d="M10.405 2.894a4.726 4.726 0 016.662 6.707l-2.928 2.947a4.354 4.354 0 01-6.167.01l-.707-.707 1.414-1.415.707.707c.921.921 2.416.92 3.334-.004l2.928-2.948a2.727 2.727 0 00-3.843-3.868l-.761.746-1.4-1.428.713-.7z"/>';
var t2 = '<path d="M1 3h2v2H1zm0 6h2v2H1zm0 6h2v2H1zM5 3h14v2H5zm0 6h14v2H5zm0 6h14v2H5z"/>';
var s2 = '<path d="M11 15H9v-3h2z"/><path d="M10 1a4 4 0 014 4v3h3v11H3V8h3V5a4 4 0 014-4M5 17h10v-7H5zm5-14a2 2 0 00-2 2v3h4V5a2 2 0 00-2-2"/>';
var W2 = '<path d="M20 17H0V3h20zm-10-4.212-8-6.5V15h16V6.288zm0-2.577L16.414 5H3.586z"/>';
var E2 = '<path d="M13 3.5V4h-2v5h5V7h.5l3 3-3 3H16v-2h-5v5h2v.5l-3 3-3-3V16h2v-5H4v2h-.5l-3-3 3-3H4v2h5V4H7v-.5l3-3z"/>';
var r4 = '<path d="M9 0h2v11H9zm4 2.5a9 9 0 11-6 0v2a7 7 0 106 0z"/>';
var V4 = '<path d="M16 2h-2v4.764l3 5.936V14h-6v6H9v-6H3v-1.3l3-5.936V2H4V0h12zM8 7.236 5.618 12h8.764L12 7.236V2H8z"/>';
var m4 = '<path d="m16.594 12.402-5.376 5.376-.096.04-1.768.706-.65-.65.707-1.768.04-.095 5.375-5.376zM7 17.01 1 17v-2l6 .01zM12 11H1V9h11zm7.422-1.426-1.414 1.414-1.768-1.767 1.414-1.414zM19 5H1V3h18z"/>';
var g4 = '<path d="m8.162 12.403-5.376 5.375-.096.04-1.767.706-.65-.65.706-1.768.04-.095 5.376-5.376zM19 17H9v-2h10zm0-6h-6V9h6zm-8.01-1.426-1.414 1.414L7.81 9.221l1.414-1.414zM19 5H1V3h18z"/>';
var A4 = '<path d="M10 1a8.98 8.98 0 016.999 3.343L17 2h2v5l-1 1h-5l-.001-2h2.746a7 7 0 101.184 5h2.016A9 9 0 1110 1"/>';
var y4 = '<path d="M18 3h-2.347A8.97 8.97 0 0119 10a9 9 0 11-18 0 9 9 0 018-8.945V3.07A7.002 7.002 0 0010 17a7 7 0 004-12.744V7h-2.001L12 2l1-1h5z"/>';
var C4 = '<path d="m19.254 17.84-1.414 1.414-1.84-1.84V20H4V6H2V4h.586L.87 2.285 2.285.871zM6 18h8v-2.586l-8-8zm4-18a3 3 0 013 3v1h5v2h-2v5.758l-2-2V6h-3.758L7.01 2.768A3 3 0 0110 0m0 2a1 1 0 00-1 1v1h2V3a1 1 0 00-1-1"/>';
var f4 = '<path d="M8 1a7 7 0 015.605 11.191l5.102 5.102-1.414 1.414-5.102-5.102A7 7 0 118 1m0 2a5 5 0 100 10A5 5 0 008 3"/>';
var T4 = '<path d="M11.835 3.505a6.7 6.7 0 011.46.603l2.362-1.18 1.414 1.415-1.18 2.361a6.7 6.7 0 01.603 1.46L19 9v2l-2.506.835a6.7 6.7 0 01-.603 1.46l1.18 2.362-1.414 1.414-2.362-1.18a6.7 6.7 0 01-1.46.603L11 19H9l-.836-2.506a6.7 6.7 0 01-1.46-.603l-2.361 1.18-1.414-1.414 1.18-2.362a6.7 6.7 0 01-.604-1.46L1 11V9l2.505-.836a6.7 6.7 0 01.603-1.46l-1.18-2.361 1.415-1.414 2.361 1.18a6.7 6.7 0 011.46-.604L9 1h2zM10 7a3 3 0 100 6 3 3 0 000-6"/>';
var N4 = '<path d="M19 16H7.352l-3.75 3H1V1h18zm-16 .918 3.375-2.7.274-.218H17V3H3z"/>';
var G4 = '<path d="M11 7h3v2h-3v3H9V9H6V7h3V4h2z"/><path d="M19 16H7.352l-3.75 3H1V1h18zm-16 .918 3.375-2.7.274-.218H17V3H3z"/>';
var J4 = '<path d="M12.9 7H19v1.588l-4.593 3.589L16.5 19h-2L10 15.5 5.5 19h-2l2.092-6.823L1 8.587V7h6.1l1.945-5.995h1.91zM8.6 9H4.5l3.415 2.435-1.289 4.17L10 13l3.373 2.605-1.288-4.17L15.5 9h-4.05L10 4.687z"/>';
var y3 = '<path d="M10 0a3 3 0 013 3v1h5v2h-2v14H4V6H2V4h5V3a3 3 0 013-3M6 18h8V6H6zm4-16a1 1 0 00-1 1v1h2V3a1 1 0 00-1-1"/>';
var F3 = '<path d="m19.254 17.84-1.414 1.414-2.224-2.224A9 9 0 012.97 4.383L.87 2.285 2.285.871zM4.394 5.808a7 7 0 009.798 9.798L9.585 11H5V9h2.586zM10 1a9 9 0 018.122 12.88l-1.528-1.528a7 7 0 00-8.946-8.946l-1.529-1.53A9 9 0 0110 1.001Z"/><path d="M15 10.758 13.242 9H15z"/>';
var q3 = '<path d="M11 15H9v-3h2z"/><path d="M10 1a4 4 0 014 4v3h3v11H3V8h9V5a2 2 0 10-4 0v.5H6V5a4 4 0 014-4M5 17h10v-7H5z"/>';
var B3 = '<path d="M12.9 7H19v1.588l-4.593 3.589L16.5 19h-2L10 15.5 5.5 19h-2l2.092-6.823L1 8.587V7h6.1l1.945-5.995h1.91z"/>';
var U3 = '<path d="m9.124 4-3 3H11a6 6 0 016 6v5h-2v-5a4 4 0 00-4-4H6.124l3 3-1.414 1.414-4.707-4.707V7.293L7.71 2.586z"/>';
var E3 = '<path d="M12 11a6 6 0 016 6v2H2v-2a6 6 0 016-6z"/><circle cx="10" cy="5" r="4"/>';
var N3 = '<path d="m19.254 17.84-1.414 1.414-2.224-2.224A9 9 0 012.97 4.383L.87 2.285 2.285.871zM4.394 5.808a7 7 0 009.798 9.798L12.585 14H6v-1.125c0-1.487 1.173-2.702 2.658-2.803zM10 1a9 9 0 018.122 12.88l-1.528-1.528a7 7 0 00-8.946-8.946l-1.529-1.53A9 9 0 0110 1.001Z"/><path d="M10 5c1.105 0 2 .881 2 1.969 0 .235-.044.459-.121.668l-2.53-2.53Q9.659 5.002 10 5"/>';
var Q3 = '<path d="M1 3h18v2H1zm0 6h10v2H1zm0 6h8v2H1zm10 2v-1a3 3 0 013-3h2a3 3 0 013 3v1z"/><circle cx="15" cy="10" r="2"/>';
var K3 = '<path d="M7 10c.91 0 1.764.244 2.5.67A5 5 0 0112 10h3a5 5 0 015 5v2H0v-2a5 5 0 015-5zm5 2q-.473.002-.901.138c.567.81.901 1.797.901 2.862h6a3 3 0 00-3-3zm1.5-9a3 3 0 110 6 3 3 0 010-6m0 2a1 1 0 100 2 1 1 0 000-2"/><circle cx="6" cy="6" r="3"/>';
var Y3 = '<path d="M15 20H1V4h14zM3 18h1v-1.125c0-1.553 1.28-2.813 2.857-2.813h2.286c1.577 0 2.857 1.26 2.857 2.813V18h1V6H3z"/><path d="M19 16h-2V2H5V0h14z"/><circle cx="8" cy="11" r="2"/>';
var j3 = '<path d="M15 9c-.82 2.33-2.39 3-5 3s-4.18-.67-5-3z"/><path d="M19 16H7.352l-3.75 3H1V1h18zm-16 .918 3.375-2.7.274-.218H17V3H3z"/><circle cx="6.5" cy="6.5" r="1.5"/><circle cx="13.5" cy="6.5" r="1.5"/>';
var o5 = '<path d="M2.5 2.5h3v3h-3zm0 6h3v3h-3zm0 6h3v3h-3zm6-12h3v3h-3zm0 6h3v3h-3zm0 6h3v3h-3zm6-12h3v3h-3zm0 6h3v3h-3zm0 6h3v3h-3z"/>';
var I5 = {
  ltr: F,
  shouldFlip: true
};
var y5 = b;
var w5 = E;
var X5 = z1;
var c6 = M1;
var a6 = m1;
var o6 = g1;
var L6 = Z1;
var u6 = {
  ltr: D1,
  rtl: W1
};
var F6 = N1;
var k6 = G1;
var W6 = t0;
var O6 = s0;
var X6 = H0;
var F7 = $0;
var f7 = {
  ltr: t2,
  shouldFlip: true
};
var B7 = s2;
var r8 = W2;
var M8 = E2;
var W8 = r4;
var P8 = V4;
var G8 = {
  ltr: m4,
  rtl: g4
};
var X8 = A4;
var j8 = y4;
var _8 = C4;
var t9 = f4;
var s9 = T4;
var i9 = {
  ltr: N4,
  shouldFlip: true
};
var p9 = {
  ltr: G4,
  shouldFlip: true
};
var L9 = J4;
var X9 = y3;
var _9 = F3;
var tc = q3;
var ac = B3;
var lc = {
  ltr: U3,
  shouldFlip: true
};
var rc = E3;
var Vc = N3;
var ic = {
  ltr: Q3,
  shouldFlip: true
};
var pc = {
  ltr: K3,
  shouldFlip: true
};
var gc = {
  ltr: Y3,
  shouldFlip: true
};
var xc = {
  ltr: j3,
  shouldFlip: true
};
var Fc = o5;
var import_vue25 = require("vue");
var import_vue22 = require("vue");
var import_vue21 = require("vue");
var import_codex2 = require("@wikimedia/codex");
var import_vue2 = require("vue");
var PopupHtml_default = /* @__PURE__ */ (0, import_vue2.defineComponent)({
  __name: "PopupHtml",
  props: {
    htmlContent: {
      type: [String, null],
      required: false
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const __returned__ = {};
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue3 = require("vue");
var _hoisted_1 = ["innerHTML"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return $props.htmlContent ? ((0, import_vue3.openBlock)(), (0, import_vue3.createElementBlock)("div", {
    key: 0,
    class: "popup-html",
    innerHTML: $props.htmlContent
  }, null, 8, _hoisted_1)) : (0, import_vue3.createCommentVNode)("v-if", true);
}
//! src/Navigation_popups/modules/components/PopupHtml.vue
PopupHtml_default.render = render;
PopupHtml_default.__file = "src\\Navigation_popups\\modules\\components\\PopupHtml.vue";
PopupHtml_default.__scopeId = "data-v-d7231968";
var PopupHtml_default2 = PopupHtml_default;
var import_vue4 = require("vue");
var import_vue5 = require("vue");
var PopupImage_default = /* @__PURE__ */ (0, import_vue4.defineComponent)({
  __name: "PopupImage",
  props: {
    image: {
      type: [Object, null],
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const expanded = (0, import_vue5.ref)(false);
    const toggleSize = () => {
      var _props$image;
      if (!((_props$image = props.image) !== null && _props$image !== void 0 && _props$image.togglable)) {
        return;
      }
      expanded.value = !expanded.value;
    };
    (0, import_vue5.watch)(() => {
      var _props$image2;
      return (_props$image2 = props.image) === null || _props$image2 === void 0 ? void 0 : _props$image2.url;
    }, () => {
      expanded.value = false;
    });
    const __returned__ = {
      props,
      expanded,
      toggleSize
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue6 = require("vue");
var _hoisted_12 = ["href", "title"];
var _hoisted_2 = ["src", "width"];
var _hoisted_3 = ["title", "aria-label", "aria-expanded"];
var _hoisted_4 = ["src", "width"];
var _hoisted_5 = ["src", "width"];
function render2(_ctx, _cache, $props, $setup, $data, $options) {
  return $props.image ? ((0, import_vue6.openBlock)(), (0, import_vue6.createElementBlock)(
    "span",
    {
      key: 0,
      class: (0, import_vue6.normalizeClass)(["popup-image", {
        "popup-image--expanded": $setup.expanded
      }])
    },
    [$props.image.href ? ((0, import_vue6.openBlock)(), (0, import_vue6.createElementBlock)("a", {
      key: 0,
      class: "popup-image__link",
      href: $props.image.href,
      title: $props.image.title
    }, [(0, import_vue6.createElementVNode)("img", {
      class: "popup-image__thumb",
      src: $props.image.url,
      width: $props.image.width,
      style: (0, import_vue6.normalizeStyle)($setup.expanded ? {
        width: "100%"
      } : void 0),
      alt: ""
    }, null, 12, _hoisted_2)], 8, _hoisted_12)) : $props.image.togglable ? ((0, import_vue6.openBlock)(), (0, import_vue6.createElementBlock)("button", {
      key: 1,
      type: "button",
      class: "popup-image__link",
      title: $props.image.title,
      "aria-label": $props.image.title,
      "aria-expanded": $setup.expanded,
      onClick: $setup.toggleSize
    }, [(0, import_vue6.createElementVNode)("img", {
      class: "popup-image__thumb",
      src: $props.image.url,
      width: $props.image.width,
      style: (0, import_vue6.normalizeStyle)($setup.expanded ? {
        width: "100%"
      } : void 0),
      alt: ""
    }, null, 12, _hoisted_4)], 8, _hoisted_3)) : ((0, import_vue6.openBlock)(), (0, import_vue6.createElementBlock)("img", {
      key: 2,
      class: "popup-image__thumb",
      src: $props.image.url,
      width: $props.image.width,
      alt: ""
    }, null, 8, _hoisted_5))],
    2
    /* CLASS */
  )) : (0, import_vue6.createCommentVNode)("v-if", true);
}
//! src/Navigation_popups/modules/components/PopupImage.vue
PopupImage_default.render = render2;
PopupImage_default.__file = "src\\Navigation_popups\\modules\\components\\PopupImage.vue";
PopupImage_default.__scopeId = "data-v-91e9be5e";
var PopupImage_default2 = PopupImage_default;
var import_vue7 = require("vue");
var PopupLink_default = /* @__PURE__ */ (0, import_vue7.defineComponent)({
  __name: "PopupLink",
  props: {
    link: {
      type: Object,
      required: true
    },
    menuItem: {
      type: Boolean,
      required: false
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const onClick = (event) => {
      if (!props.link.action) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      void props.link.action();
    };
    const onKeydown = (event) => {
      if (!props.link.action || props.link.href) {
        return;
      }
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        void props.link.action();
      }
    };
    const __returned__ = {
      props,
      onClick,
      onKeydown
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue8 = require("vue");
var _hoisted_13 = ["href", "title", "target", "rel", "role", "tabindex", "data-nopopup", "data-popupkey"];
function render3(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue8.openBlock)(), (0, import_vue8.createElementBlock)(
    "span",
    {
      class: (0, import_vue8.normalizeClass)(["popup-link-wrapper", $setup.props.link.wrapperClass])
    },
    [(0, import_vue8.createElementVNode)("a", {
      class: (0, import_vue8.normalizeClass)(["popup-link", $setup.props.link.className]),
      href: $setup.props.link.href,
      title: $setup.props.link.title,
      target: $setup.props.link.newWindow ? "_blank" : void 0,
      rel: $setup.props.link.newWindow ? "noopener" : void 0,
      role: $setup.props.menuItem ? "menuitem" : $setup.props.link.action && !$setup.props.link.href ? "button" : void 0,
      tabindex: $setup.props.link.action && !$setup.props.link.href ? 0 : void 0,
      "data-nopopup": $setup.props.link.noPopup ? "1" : void 0,
      "data-popupkey": $setup.props.link.shortcut,
      onClick: $setup.onClick,
      onKeydown: $setup.onKeydown
    }, [(0, import_vue8.renderSlot)(_ctx.$slots, "default", {}, void 0, true), (0, import_vue8.createTextVNode)(
      (0, import_vue8.toDisplayString)($setup.props.link.label),
      1
      /* TEXT */
    )], 42, _hoisted_13)],
    2
    /* CLASS */
  );
}
//! src/Navigation_popups/modules/components/PopupLink.vue
PopupLink_default.render = render3;
PopupLink_default.__file = "src\\Navigation_popups\\modules\\components\\PopupLink.vue";
PopupLink_default.__scopeId = "data-v-f68fc605";
var PopupLink_default2 = PopupLink_default;
var import_vue14 = require("vue");
var import_vue10 = require("vue");
var import_codex = require("@wikimedia/codex");
var import_vue11 = require("vue");
//! src/Navigation_popups/modules/preferences.ts
var import_vue9 = require("vue");
var storageKey = "Navigation_popups.layout";
var saved = mw.storage.getObject(storageKey);
var preferences = (0, import_vue9.reactive)({
  compact: (saved === null || saved === void 0 ? void 0 : saved.compact) === true,
  statistics: (saved === null || saved === void 0 ? void 0 : saved.statistics) !== false
});
var togglePreference = (key) => {
  preferences[key] = !preferences[key];
  mw.storage.setObject(storageKey, preferences);
};
//! src/Navigation_popups/modules/icons.ts
var menuIcons = {
  popup_edit: L6,
  popup_editOld: X6,
  popup_revert: u6.ltr,
  popup_undo: lc.ltr,
  popup_markpatrolled: y5,
  popup_new: p9.ltr,
  popup_history: X6,
  popup_editors: pc.ltr,
  popup_lastEdit: a6,
  popup_thank: O6,
  popup_lastContrib: ic.ltr,
  popup_sinceMe: G8.ltr,
  popup_move: M8,
  popup_whatLinksHere: F7,
  popup_relatedChanges: G8.ltr,
  popup_purge: X8,
  popup_search: t9,
  popup_view: k6,
  popup_unwatch: ac,
  popup_watch: L9,
  popup_unprotect: tc,
  popup_protect: B7,
  popup_protectlog: f7.ltr,
  popup_undelete: _8,
  popup_delete: X9,
  popup_deletelog: f7.ltr,
  popup_article: I5.ltr,
  popup_editArticle: L6,
  popup_talk: i9.ltr,
  popup_editTalk: L6,
  popup_newTalk: p9.ltr,
  popup_userPage: rc,
  popup_userSpace: gc.ltr,
  popup_userTalk: xc.ltr,
  popup_editUserTalk: L6,
  popup_newUserTalk: p9.ltr,
  popup_email: r8,
  popup_arin: W6,
  popup_contribs: ic.ltr,
  popup_deletedContribs: X9,
  popup_userlog: f7.ltr,
  popup_count: X5,
  popup_unblock: _9,
  popup_block: w5,
  popup_blocklog: Vc,
  popup_togglePreviews: k6,
  popup_purgePopups: j8,
  popup_disablePopups: W8
};
//! src/Navigation_popups/modules/string.ts
var import_ext_gadget = require("ext.gadget.i18n");
var uls = (hans, hant = hans) => (0, import_ext_gadget.localize)({
  "zh-hans": hans,
  "zh-hant": hant,
  en: hans
});
var message = {
  // summary data, searching etc.
  article: uls("条目", "條目"),
  category: uls("个分类", "個分類"),
  categories: uls("个分类", "個分類"),
  image: uls("个文件", "個檔案"),
  images: uls("个文件", "個檔案"),
  stub: "小作品",
  "section stub": uls("小章节", "小章節"),
  "Empty page": uls("此页面暂无内容", "此頁面暫無內容"),
  kB: " kB",
  loadingPreview: uls("正在加载预览…", "正在載入預覽…"),
  previewFailed: uls("无法加载预览", "無法載入預覽"),
  retryPreview: uls("重试", "重試"),
  missingPage: uls("此页面尚未创建", "此頁面尚未建立"),
  createPage: uls("创建页面", "建立頁面"),
  pinPopup: uls("固定弹窗", "固定彈窗"),
  unpinPopup: uls("取消固定", "取消固定"),
  closePopup: uls("关闭弹窗", "關閉彈窗"),
  popupSettings: uls("预览设置", "預覽設定"),
  compactLayout: uls("紧凑布局", "緊湊版面"),
  showStatistics: uls("显示页面统计", "顯示頁面統計"),
  bytes: uls("字节", "位元組"),
  day: "天",
  days: "天",
  hour: uls("小时", "小時"),
  hours: uls("小时", "小時"),
  minute: "分",
  minutes: "分",
  second: "秒",
  seconds: "秒",
  week: "周",
  weeks: "周",
  search: uls("搜索", "搜尋"),
  SearchHint: uls("搜索包含 %s 的页面", "搜尋包含 %s 的頁面"),
  "more...": "更多……",
  // article-related actions and info
  // (some actions also apply to user pages)
  actions: uls("操作", "動作"),
  targetActions: uls("目标页操作", "目標頁動作"),
  // /// view articles and view talk
  popupsMenu: "Popups",
  "disable previews": uls("禁用预览", "禁用預覽"),
  togglePreviewsHint: uls("切换本页 Popups 的预览开关", "切換本頁 Popups 的預覽開關"),
  "toggle previews": uls("切换预览开关", "切換預覽開關"),
  reset: uls("复位", "複位"),
  disable: "禁用 Popups",
  disablePopupsHint: uls("在本页禁用 Popups，刷新页面以重新启用。", "在本頁禁用 Popups，重新整理頁面以重新啟用。"),
  purgePopupsHint: uls("复位 Popups，清除所有缓存数据。", "複位 Popups，清除所有快取資料。"),
  spacebar: "空格",
  view: uls("查看", "檢視"),
  "view article": uls("查看条目", "檢視條目"),
  viewHint: uls("前往 %s", "前往 %s"),
  talk: uls("讨论", "討論"),
  "talk page": uls("讨论页", "討論頁"),
  "this&nbsp;revision": uls("此修订版本", "此修訂版本"),
  "revision %s of %s": uls("页面 $2 的修订版本 $1", "頁面 $2 的修訂版本 $1"),
  "Revision %s of %s": uls("页面 $2 的修订版本 $1", "頁面 $2 的修訂版本 $1"),
  "the revision prior to revision %s of %s": uls("页面 $2 的修订版本 $1 之前的修订版本", "頁面 $2 的修訂版本 $1 之前的修訂版本"),
  "Toggle image size": uls("点击切换图片大小", "點擊切換圖片大小"),
  del: uls("删除", "删除"),
  // /// delete, protect, move
  delete: uls("删除", "删除"),
  deleteHint: uls("删除 %s", "删除 %s"),
  undeleteShort: uls("恢复", "恢復"),
  UndeleteHint: uls("恢复 %s", "恢復 %s"),
  protect: uls("保护", "保護"),
  protectHint: uls("保护 %s", "保護 %s"),
  unprotectShort: uls("解除", "解除"),
  unprotectHint: uls("解除对 %s 的保护", "解除對 %s 的保護"),
  move: uls("移动", "移動"),
  "move page": uls("移动页面", "移動頁面"),
  MovepageHint: uls("修改 %s 的标题", "修改 %s 的標題"),
  edit: uls("编辑", "編輯"),
  // /// edit articles and talk
  "edit article": uls("编辑条目", "編輯條目"),
  editHint: uls("修改 %s 的内容", "修改 %s 的內容"),
  "edit talk": uls("编辑讨论页", "編輯對話頁"),
  new: uls("新", "新"),
  "new topic": uls("新话题", "新話題"),
  newSectionHint: uls("在 %s 增加新的讨论话题", "在 %s 增加新的討論話題"),
  hist: uls("历史", "歷史"),
  // /// history, diffs, editors, related
  history: uls("历史", "歷史"),
  historyHint: uls("%s 的修订历史", "%s 的修訂歷史"),
  last: uls("之前", "之前"),
  // [[MediaWiki:Last]]
  lastEdit: uls("最近更改", "最近更改"),
  "show last edit": uls("最近一次更改", "最新一次修訂"),
  "Show the last edit": uls("显示最近一次更改的差异", "顯示最新一次修訂的差異"),
  lastContrib: uls("最近编辑", "最近編輯"),
  "last set of edits": uls("最近编辑", "最近編輯"),
  lastContribHint: uls("显示由最后一位编辑者造成的差异", "顯示由最後一位編輯者製造的差異"),
  cur: uls("当前", "當前"),
  diffCur: uls("与当前版本的差异", "與目前版本的差異"),
  "Show changes since revision %s": uls("显示自修订版本 %s 的差异", "顯示自修訂版本 %s 的差異"),
  "%s old": "%s前更新",
  // as in 4 weeks old
  oldEdit: uls("旧编辑", "舊編輯"),
  purge: uls("清除缓存", "清除快取"),
  purgeHint: uls("清除服务器中 %s 的缓存", "清除伺服器中 %s 的快取"),
  "Show the edit made to get revision": uls("显示编辑以得到修订版本", "顯示編輯以得到修訂版本"),
  sinceMe: uls("自我", "自我"),
  "changes since mine": uls("自我修订的差异", "自我修訂的差異"),
  sinceMeHint: uls("显示自我上次修改以来的差异", "顯示自我上次修改以來的差異"),
  "Couldn't find an edit by %s\nin the last %s edits to\n%s": uls("在 $3 最近 $2 次编辑中找不到 $1 做出的修改", "在 $3 最近 $2 次編輯中找不到 $1 做出的修改"),
  eds: uls("编辑", "編輯"),
  editors: uls("编辑者", "編輯者"),
  editorListHint: uls("列出编辑过 %s 的用户", "列出編輯過 %s 的使用者"),
  related: uls("相关", "相關"),
  relatedChanges: uls("相关更改", "相關更改"),
  "related changes": uls("相关更改", "相關更改"),
  RecentchangeslinkedHint: uls("显示相关 %s 的修改", "顯示相關 %s 的修改"),
  editOld: uls("编辑旧版", "編輯舊版"),
  // /// edit old version, or revert
  rv: uls("回退", "恢復"),
  revert: uls("回退", "恢復"),
  revertHint: uls("回退到 %s", "恢復到 %s"),
  undo: uls("撤销", "撤銷"),
  undoHint: uls("撤销这次编辑", "撤銷這次編輯"),
  defaultpopupRedlinkSummary: uls("移除到空页面[[%s]]的链接（Popups）", "移除到空頁面[[%s]]的連結（Popups）"),
  defaultpopupFixDabsSummary: uls("消歧义[[%s]]到[[%s]]（Popups）", "消歧義[[%s]]到[[%s]]（Popups）"),
  defaultpopupFixRedirsSummary: uls("忽略从[[%s]]到[[%s]]的重定向（Popups）", "忽略從[[%s]]到[[%s]]的重新導向（Popups）"),
  defaultpopupExtendedRevertSummary: uls("回退到$2在$1时编辑的修订版本$3（Popups）", "還原到$2在$1時製作的修訂版本$3（Popups）"),
  defaultpopupRevertToPreviousSummary: uls("回退到修订版本%s的上一个版本（Popups）", "還原到修訂版本%s的上一個版本（Popups）"),
  defaultpopupRevertSummary: uls("回退到修订版本%s（Popups）", "還原到修訂版本%s（Popups）"),
  defaultpopupQueriedRevertToPreviousSummary: uls("回退到修订版本$1的上一个版本，由$3在$2时编辑（Popups）", "還原到修訂版本$1的上一個版本，由$3在$2時製作（Popups）"),
  defaultpopupQueriedRevertSummary: uls("回退到$3在$2时编辑的修订版本$1（Popups）", "還原到$3在$2時製作的修訂版本$1（Popups）"),
  defaultpopupRmDabLinkSummary: uls("移除到消歧义页[[%s]]的链接（Popups）", "移除到消歧義頁[[%s]]的連結（Popups）"),
  Redirects: uls("重定向", "重定向"),
  // as in Redirects to ...
  // " to ": uls( "到","到" ),
  // as in Redirects to ...
  "Bypass redirect": uls("忽略重定向", "忽略重新導向"),
  disambig: uls("消歧义", "消歧義"),
  // /// add or remove dab etc.
  disambigHint: uls("消歧义这个链接到 [[%s]]", "消歧義這個連結到 [[%s]]"),
  "Click to disambiguate this link to:": uls("点击以消歧义这个链接到：", "點擊以消歧義這個連結到："),
  "remove this link": uls("移除链接", "移除連結"),
  "remove all links to this page from this article": uls("移除此条目到这页的所有链接", "移除此條目到這頁的所有連結"),
  "remove all links to this disambig page from this article": uls("移除此条目到这消歧义的所有链接", "移除此條目到這消歧義的所有連結"),
  mainlink: uls("主链接", "主連結"),
  // /// links, watch, unwatch
  wikiLink: uls("个内部链接", "个內部連結"),
  wikiLinks: uls("个内部链接", "个內部連結"),
  "links here": uls("链入", "鏈入"),
  whatLinksHere: uls("链入页面", "鏈入頁面"),
  "what links here": uls("链入页面", "鏈入頁面"),
  WhatlinkshereHint: uls("显示链接到 %s 的页面", "顯示連結到 %s 的頁面"),
  unwatchShort: uls("取消", "取消"),
  watchThingy: uls("监视", "監視"),
  // called watchThingy because {}.watch is a function
  watchHint: uls("加入 %s 到我的监视列表", "加入 %s 到我的監視列表"),
  unwatchHint: uls("从我的监视列表移除 %s", "從我的監視列表移除 %s"),
  "Only found one editor: %s made %s edits": uls("仅找到一位编者：%s 制造了 %s 次编辑", "僅找到一位編者：%s 製造了 %s 次編輯"),
  "%s seems to be the last editor to the page %s": uls("%s 看上去是 %s 这页的最后一位编者", "%s 看上去是 %s 這頁的最後一位編者"),
  // diff previews
  "Diff truncated for performance reasons": uls("出于性能考虑，差异已被截断", "出於效能考慮，差異已被截斷"),
  "Old revision": uls("旧版本", "舊版本"),
  "New revision": uls("新版本", "新版本"),
  // other special previews
  "Category members": uls("分类成员", "分類成員"),
  "Empty category": uls("此分类暂无成员", "此分類暫無成員"),
  "Edit count": uls("编辑次数", "編輯次數"),
  "Registration date": uls("注册日期", "註冊日期"),
  "No user information": uls("暂无用户信息", "暫無使用者資訊"),
  "No differences": uls("两个版本内容相同", "兩個版本內容相同"),
  "No contributions": uls("暂无贡献记录", "暫無貢獻紀錄"),
  "No revisions": uls("暂无修订记录", "暫無修訂紀錄"),
  "No image links found": uls("未找到文件链接", "未找到檔案連結"),
  "File links": uls("文件链接", "檔案連結"),
  // user-related actions and info
  user: uls("用户", "使用者"),
  // /// user page, talk, email, space
  "user&nbsp;page": uls("用户页", "使用者頁"),
  "user talk": uls("用户讨论", "使用者對話"),
  "edit user talk": uls("编辑用户讨论", "編輯使用者對話"),
  "leave comment": uls("留言", "留言"),
  email: uls("电邮", "電郵"),
  "email user": uls("电邮用户", "電郵使用者"),
  space: uls("子页面", "子頁面"),
  count: uls("统计", "統計"),
  // /// contributions, tree, log
  "edit counter": uls("编辑次数", "編輯次數"),
  contribs: uls("贡献", "貢獻"),
  contributions: uls("贡献", "貢獻"),
  deletedContribs: uls("已删除的贡献", "已刪除的貢獻"),
  ContributionsHint: uls("%s 的用户贡献", "%s 的使用者貢獻"),
  log: uls("日志", "日誌"),
  "user log": uls("用户日志", "使用者日誌"),
  userLogHint: uls("显示 %s 的用户日志", "顯示 %s 的使用者日誌"),
  unblockShort: uls("解除", "解除"),
  block: uls("封禁", "封鎖"),
  "block user": uls("封禁用户", "封鎖使用者"),
  IpblocklistHint: uls("解封 %s", "解封 %s"),
  BlockipHint: uls("封禁 %s", "封鎖 %s"),
  "block log": uls("封禁日志", "封鎖日誌"),
  blockLogHint: uls("显示 %s 的封禁日志", "顯示 %s 的封鎖日誌"),
  protectLogHint: uls("显示 %s 的保护日志", "顯示 %s 的保護日誌"),
  pageLogHint: uls("显示 %s 的日志", "顯示 %s 的日誌"),
  deleteLogHint: uls("显示 %s 的删除日志", "顯示 %s 的刪除日誌"),
  // Autoediting
  "Enter a non-empty edit summary or press cancel to abort": uls("输入编辑摘要，或按取消中止操作", "輸入編輯摘要，或按取消中止操作"),
  "Failed to get revision information, please edit manually.\n\n": uls("获取修订版本信息失败，请手动修改。\n\n", "獲取修訂版本資訊失敗，請手動修改。\n\n"),
  "The %s button has been automatically clicked. Please wait for the next page to load.": uls("按钮 %s 已被自动点击，请等待下一个页面加载。", "按鈕 %s 已被自動點擊，請等待下一個頁面載入。"),
  "Could not find button %s. Please check the settings in your javascript file.": uls("找不到按钮 %s，请检查您 JavaScript 文件中的设置。", "找不到按鈕 %s，請檢查您 JavaScript 檔案中的設定。"),
  // Popups setup
  "Open full-size image": uls("查看全尺寸图像", "檢視全尺寸影像"),
  // 以下内容由 AnnAngela 补正
  "enable previews": uls("启用预览", "啟用預覽"),
  "show preview": uls("显示预览", "顯示預覽"),
  "send thanks": uls("发送感谢", "傳送感謝"),
  ThanksHint: uls("向该用户发送一封感谢消息", "向該使用者傳送一封感謝訊息"),
  "mark patrolled": uls("标记为已巡查", "標記為已巡查"),
  markpatrolledHint: uls("标记该编辑为已巡查", "標記該編輯為已巡查"),
  "Could not marked this edit as patrolled": uls("无法标记该编辑为已巡查", "無法標記該編輯為已巡查"),
  defaultpopupReviewedSummary: uls("标记从版本%s到%s间的编辑为已巡查", "標記從版本%s到%s間的編輯為已巡查"),
  "Shared image": uls("共享图片", "共用圖片"),
  "Description page": uls("图片描述页", "圖片描述頁"),
  "Alt text:": uls("替换文本（Alt）：", "替換文字（Alt）："),
  revdel: uls("历史版本被隐藏", "歷史版本被隱藏"),
  DeletedcontributionsHint: uls("用户%s的被删除编辑次数", "使用者%s的被刪除編輯次數"),
  "No backlinks found": uls("找不到链入页面", "找不到鏈入頁面"),
  " and more": uls("以及其他页面", "以及其他頁面"),
  "Not a registered username": uls("非已注册的用户", "非已註冊的使用者"),
  BLOCKED: uls("被封禁", "被封鎖"),
  "Has blocks": uls("被部分封禁", "被部分封鎖"),
  " edits since: ": uls("次编辑，注册日期为", "次編輯，註冊日期為"),
  "last edit on ": uls("最后一次编辑于", "最後一次編輯於"),
  EmailUserHint: uls("给 %s 发送电子邮件", "給 %s 發送電子郵件"),
  RANGEBLOCKED: uls("IP段被封禁", "IP段被封鎖"),
  "IP user": uls("IP用户", "IP使用者"),
  HIDDEN: uls("全域隐藏", "全域隱藏"),
  LOCKED: uls("全域锁定", "全域鎖定"),
  "Invalid user": uls("非法用户名", "非法使用者名稱"),
  diff: uls("差异", "差異"),
  " to ": "至",
  arin: "ARIN lookup",
  editCounterLinkHint: "Count the contributions made by %s",
  "Look up %s in ARIN whois database": "Look up %s in the ARIN whois database",
  "he/him": "he/him",
  "she/her": "she/her",
  autoedit_version: "np20140416",
  PrefixIndexHint: uls("显示用户%s的子页面", "顯示使用者%s的子頁面")
};
//! src/Navigation_popups/modules/tools.ts
var getJsObj = (json) => {
  try {
    const json_ret = JSON.parse(json);
    if (json_ret.warnings) {
      for (const warning of json_ret.warnings) {
        if (warning["*"]) {
          log(warning["*"]);
        } else {
          log(warning.warnings);
        }
      }
    } else if (json_ret.error) {
      errlog(`${json_ret.error.code}: ${json_ret.error.info}`);
    }
    return json_ret;
  } catch {
    errlog(`Something went wrong with getJsObj, json=${json}`);
    return 1;
  }
};
var anyChild = (obj) => {
  const record = obj;
  for (const p in record) {
    if (!Object.hasOwn(record, p)) {
      continue;
    }
    return record[p];
  }
  return null;
};
var upcaseFirst = (str) => {
  if (typeof str !== "string" || str === "") {
    return;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
};
var literalizeRegex = (str) => {
  return mw.util.escapeRegExp(str);
};
var entify = (str) => {
  return str.split("&").join("&amp;").split("<").join("&lt;").split(">").join(
    "&gt;"
    /* +shy */
  ).split('"').join("&quot;");
};
var removeNulls = (val) => {
  return val !== null;
};
var decodeEntities = (text) => {
  if (!text.includes("&")) {
    return text;
  }
  const textarea = document.createElement("textarea");
  textarea.innerHTML = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return textarea.value;
};
var autoClickToken = () => {
  return mw.user.sessionId();
};
var joinPath = (list) => {
  return list.filter(removeNulls).join("/");
};
var simplePrintf = (str, subs) => {
  if (!str || !subs) {
    return str;
  }
  const ret = [];
  const s = str.split(/(%s|\$\d+)/);
  let i = 0;
  do {
    ret.push(s.shift());
    if (s.length === 0) {
      break;
    }
    const cmd = s.shift();
    if (cmd === "%s") {
      if (i < subs.length) {
        ret.push(subs[i]);
      } else {
        ret.push(cmd);
      }
      ++i;
    } else {
      const j = Number.parseInt(cmd.replace("$", ""), 10) - 1;
      if (j > -1 && j < subs.length) {
        ret.push(subs[j]);
      } else {
        ret.push(cmd);
      }
    }
  } while (s.length > 0);
  return ret.join("");
};
var isString = (x) => {
  return typeof x === "string" || x instanceof String;
};
var isRegExp = (x) => {
  return x instanceof RegExp;
};
var isArray = (x) => {
  return Array.isArray(x);
};
function map(f, o) {
  if (isArray(o)) {
    return map_array(f, o);
  }
  return map_object(f, o);
}
var map_array = (f, o) => {
  const ret = [];
  for (const element of o) {
    ret.push(f(element));
  }
  return ret;
};
var map_object = (f, o) => {
  const ret = {};
  for (const i in o) {
    if (!Object.hasOwn(o, i)) {
      continue;
    }
    ret[i] = f(o[i]);
  }
  return ret;
};
//! src/Navigation_popups/modules/strings.ts
var popupString = (str) => {
  return message[str] || str;
};
var tprintf = (str, subs) => {
  const list = Array.isArray(subs) ? subs : [subs];
  return simplePrintf(popupString(str), list);
};
var PopupMenu_default = /* @__PURE__ */ (0, import_vue10.defineComponent)({
  __name: "PopupMenu",
  props: {
    menu: {
      type: Object,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const settings = (0, import_vue11.computed)(() => props.menu.title === popupString("popupsMenu"));
    const label = (0, import_vue11.computed)(() => settings.value ? popupString("popupSettings") : props.menu.title);
    const options = [{
      key: "compact",
      label: popupString("compactLayout"),
      icon: Fc
    }, {
      key: "statistics",
      label: popupString("showStatistics"),
      icon: X5
    }];
    const root = (0, import_vue11.ref)();
    const list = (0, import_vue11.ref)();
    const open = (0, import_vue11.ref)(false);
    let locked = false;
    const close = () => {
      open.value = false;
      locked = false;
    };
    const onEnter = () => {
      var _root$value;
      const active = (_root$value = root.value) === null || _root$value === void 0 || (_root$value = _root$value.closest(".navpopup")) === null || _root$value === void 0 ? void 0 : _root$value.querySelector('.popup-menu-trigger[aria-expanded="true"]');
      if (!active) {
        open.value = true;
      }
    };
    const place = () => {
      if (!root.value || !list.value || !open.value) {
        return;
      }
      const rect = root.value.getBoundingClientRect();
      const {
        clientWidth,
        clientHeight
      } = document.documentElement;
      const below = clientHeight - rect.bottom;
      const above = below < list.value.scrollHeight + 10 && rect.top > below;
      const {
        style
      } = list.value;
      style.maxHeight = `${Math.max(0, (above ? rect.top : below) - 8)}px`;
      style.top = `${above ? rect.top - list.value.offsetHeight : rect.bottom}px`;
      style.left = `${Math.max(8, Math.min(rect.right - list.value.offsetWidth, clientWidth - list.value.offsetWidth - 8))}px`;
    };
    const dismiss = (event) => {
      if (event.key === "Escape") {
        close();
      }
    };
    const outside = (event) => {
      var _root$value2;
      if (event.target instanceof Node && !((_root$value2 = root.value) !== null && _root$value2 !== void 0 && _root$value2.contains(event.target))) {
        close();
      }
    };
    (0, import_vue11.watch)(open, (value, _, cleanup) => {
      var _root$value3;
      if (!value) {
        return;
      }
      void (0, import_vue11.nextTick)(place);
      const popup = (_root$value3 = root.value) === null || _root$value3 === void 0 ? void 0 : _root$value3.closest(".navpopup");
      popup === null || popup === void 0 || popup.addEventListener("popup-hide", close);
      document.addEventListener("keydown", dismiss);
      document.addEventListener("pointerdown", outside, true);
      document.addEventListener("focusin", outside, true);
      window.addEventListener("resize", place);
      window.addEventListener("scroll", place, true);
      const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(place);
      if (popup) {
        observer === null || observer === void 0 || observer.observe(popup);
      }
      cleanup(() => {
        popup === null || popup === void 0 || popup.removeEventListener("popup-hide", close);
        document.removeEventListener("keydown", dismiss);
        document.removeEventListener("pointerdown", outside, true);
        document.removeEventListener("focusin", outside, true);
        window.removeEventListener("resize", place);
        window.removeEventListener("scroll", place, true);
        observer === null || observer === void 0 || observer.disconnect();
      });
    }, {
      flush: "post"
    });
    const focusItem = async (key) => {
      var _list$value$querySele, _list$value;
      locked = true;
      open.value = true;
      await (0, import_vue11.nextTick)();
      const items = [...(_list$value$querySele = (_list$value = list.value) === null || _list$value === void 0 ? void 0 : _list$value.querySelectorAll('[role^="menuitem"]')) !== null && _list$value$querySele !== void 0 ? _list$value$querySele : []];
      const index = items.findIndex((item) => item === document.activeElement);
      const last = items.length - 1;
      if (key === "Home" || index < 0 && key === "ArrowDown") {
        var _items$;
        (_items$ = items[0]) === null || _items$ === void 0 || _items$.focus();
      } else if (key === "End" || index < 0 && key === "ArrowUp") {
        var _items$last;
        (_items$last = items[last]) === null || _items$last === void 0 || _items$last.focus();
      } else {
        var _items;
        (_items = items[(index + items.length + (key === "ArrowDown" ? 1 : -1)) % items.length]) === null || _items === void 0 || _items.focus();
      }
    };
    const toggle = () => {
      var _root$value4;
      if (locked) {
        close();
        return;
      }
      locked = true;
      open.value = true;
      if ((_root$value4 = root.value) !== null && _root$value4 !== void 0 && _root$value4.querySelector("button:focus-visible")) {
        void focusItem("Home");
      }
    };
    const onKeydown = (event) => {
      if (event.key === "Escape" && open.value) {
        var _root$value5;
        event.stopPropagation();
        event.preventDefault();
        close();
        (_root$value5 = root.value) === null || _root$value5 === void 0 || (_root$value5 = _root$value5.querySelector("button")) === null || _root$value5 === void 0 || _root$value5.focus();
      } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        void focusItem(event.key);
      }
    };
    const onSelect = (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        close();
      }
    };
    const __returned__ = {
      props,
      settings,
      label,
      options,
      root,
      list,
      open,
      get locked() {
        return locked;
      },
      set locked(v) {
        locked = v;
      },
      close,
      onEnter,
      place,
      dismiss,
      outside,
      focusItem,
      toggle,
      onKeydown,
      onSelect,
      get CdxButton() {
        return import_codex.CdxButton;
      },
      get CdxIcon() {
        return import_codex.CdxIcon;
      },
      get cdxIconCheck() {
        return c6;
      },
      get cdxIconExpand() {
        return F6;
      },
      get cdxIconSettings() {
        return s9;
      },
      get preferences() {
        return preferences;
      },
      get togglePreference() {
        return togglePreference;
      },
      PopupLink: PopupLink_default2,
      get menuIcons() {
        return menuIcons;
      }
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue12 = require("vue");
var _hoisted_14 = ["aria-label"];
var _hoisted_22 = ["aria-checked", "onClick"];
var _hoisted_32 = {
  key: 0,
  role: "separator"
};
var _hoisted_42 = {
  key: 1,
  "aria-hidden": "true"
};
function render4(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue12.openBlock)(), (0, import_vue12.createElementBlock)(
    "span",
    {
      ref: "root",
      class: "popup-menu-wrapper",
      onMouseenter: $setup.onEnter,
      onMouseleave: _cache[0] || (_cache[0] = ($event) => !$setup.locked && $setup.close()),
      onKeydown: $setup.onKeydown
    },
    [(0, import_vue12.createVNode)($setup["CdxButton"], {
      class: "popup-menu-trigger",
      weight: "quiet",
      size: "small",
      "aria-label": $setup.label,
      title: $setup.settings ? $setup.label : void 0,
      "aria-expanded": $setup.open,
      "aria-haspopup": "menu",
      onClick: $setup.toggle
    }, {
      default: (0, import_vue12.withCtx)(() => [$setup.settings ? ((0, import_vue12.openBlock)(), (0, import_vue12.createBlock)($setup["CdxIcon"], {
        key: 0,
        icon: $setup.cdxIconSettings,
        size: "small"
      }, null, 8, ["icon"])) : ((0, import_vue12.openBlock)(), (0, import_vue12.createElementBlock)(
        import_vue12.Fragment,
        {
          key: 1
        },
        [(0, import_vue12.createTextVNode)(
          (0, import_vue12.toDisplayString)($setup.label),
          1
          /* TEXT */
        ), (0, import_vue12.createVNode)($setup["CdxIcon"], {
          icon: $setup.cdxIconExpand,
          size: "x-small"
        }, null, 8, ["icon"])],
        64
        /* STABLE_FRAGMENT */
      ))]),
      _: 1
      /* STABLE */
    }, 8, ["aria-label", "title", "aria-expanded"]), (0, import_vue12.withDirectives)((0, import_vue12.createElementVNode)("ul", {
      ref: "list",
      class: "popup-menu",
      role: "menu",
      "aria-label": $setup.label,
      onClickCapture: $setup.onSelect
    }, [$setup.settings ? ((0, import_vue12.openBlock)(), (0, import_vue12.createElementBlock)(
      import_vue12.Fragment,
      {
        key: 0
      },
      [((0, import_vue12.openBlock)(), (0, import_vue12.createElementBlock)(
        import_vue12.Fragment,
        null,
        (0, import_vue12.renderList)($setup.options, (option) => {
          return (0, import_vue12.createElementVNode)("li", {
            key: option.key,
            role: "none"
          }, [(0, import_vue12.createElementVNode)("button", {
            type: "button",
            role: "menuitemcheckbox",
            "aria-checked": $setup.preferences[option.key],
            onClick: ($event) => $setup.togglePreference(option.key)
          }, [(0, import_vue12.createVNode)($setup["CdxIcon"], {
            icon: option.icon,
            size: "small"
          }, null, 8, ["icon"]), (0, import_vue12.createTextVNode)(
            " " + (0, import_vue12.toDisplayString)(option.label) + " ",
            1
            /* TEXT */
          ), $setup.preferences[option.key] ? ((0, import_vue12.openBlock)(), (0, import_vue12.createBlock)($setup["CdxIcon"], {
            key: 0,
            class: "popup-menu__check",
            icon: $setup.cdxIconCheck,
            size: "small"
          }, null, 8, ["icon"])) : (0, import_vue12.createCommentVNode)("v-if", true)], 8, _hoisted_22)]);
        }),
        64
        /* STABLE_FRAGMENT */
      )), _cache[1] || (_cache[1] = (0, import_vue12.createElementVNode)(
        "li",
        {
          role: "separator"
        },
        null,
        -1
        /* CACHED */
      ))],
      64
      /* STABLE_FRAGMENT */
    )) : (0, import_vue12.createCommentVNode)("v-if", true), ((0, import_vue12.openBlock)(true), (0, import_vue12.createElementBlock)(
      import_vue12.Fragment,
      null,
      (0, import_vue12.renderList)($props.menu.items, (item, index) => {
        return (0, import_vue12.openBlock)(), (0, import_vue12.createElementBlock)(
          import_vue12.Fragment,
          {
            key: index
          },
          [item.type === "hr" ? ((0, import_vue12.openBlock)(), (0, import_vue12.createElementBlock)("li", _hoisted_32)) : ((0, import_vue12.openBlock)(), (0, import_vue12.createElementBlock)(
            "li",
            {
              key: 1,
              role: "none",
              class: (0, import_vue12.normalizeClass)(["popup-menu__row", {
                "popup-menu__row--group": item.inline && item.nodes.length > 1
              }])
            },
            [((0, import_vue12.openBlock)(true), (0, import_vue12.createElementBlock)(
              import_vue12.Fragment,
              null,
              (0, import_vue12.renderList)(item.nodes, (node, i) => {
                return (0, import_vue12.openBlock)(), (0, import_vue12.createElementBlock)(
                  import_vue12.Fragment,
                  {
                    key: i
                  },
                  [node.type === "link" ? ((0, import_vue12.openBlock)(), (0, import_vue12.createBlock)($setup["PopupLink"], {
                    key: 0,
                    link: node.link,
                    "menu-item": ""
                  }, {
                    default: (0, import_vue12.withCtx)(() => {
                      var _node$link$wrapperCla, _node$link$wrapperCla2;
                      return [$setup.menuIcons[(_node$link$wrapperCla = node.link.wrapperClass) !== null && _node$link$wrapperCla !== void 0 ? _node$link$wrapperCla : ""] ? ((0, import_vue12.openBlock)(), (0, import_vue12.createBlock)($setup["CdxIcon"], {
                        key: 0,
                        icon: $setup.menuIcons[(_node$link$wrapperCla2 = node.link.wrapperClass) !== null && _node$link$wrapperCla2 !== void 0 ? _node$link$wrapperCla2 : ""],
                        size: "small"
                      }, null, 8, ["icon"])) : (0, import_vue12.createCommentVNode)("v-if", true)];
                    }),
                    _: 2
                    /* DYNAMIC */
                  }, 1032, ["link"])) : node.type === "text" && node.text !== "|" ? ((0, import_vue12.openBlock)(), (0, import_vue12.createElementBlock)(
                    "span",
                    _hoisted_42,
                    (0, import_vue12.toDisplayString)(node.text),
                    1
                    /* TEXT */
                  )) : (0, import_vue12.createCommentVNode)("v-if", true)],
                  64
                  /* STABLE_FRAGMENT */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))],
            2
            /* CLASS */
          ))],
          64
          /* STABLE_FRAGMENT */
        );
      }),
      128
      /* KEYED_FRAGMENT */
    ))], 40, _hoisted_14), [[import_vue12.vShow, $setup.open]])],
    544
    /* NEED_HYDRATION, NEED_PATCH */
  );
}
//! src/Navigation_popups/modules/components/PopupMenu.vue
PopupMenu_default.render = render4;
PopupMenu_default.__file = "src\\Navigation_popups\\modules\\components\\PopupMenu.vue";
PopupMenu_default.__scopeId = "data-v-40ab75e9";
var PopupMenu_default2 = PopupMenu_default;
//! src/Navigation_popups/modules/components/navRender.ts
var import_vue13 = require("vue");
var renderNavNode = (node, key) => {
  if (node.type === "link") {
    return node.bold ? (0, import_vue13.h)("b", {
      key
    }, (0, import_vue13.h)(PopupLink_default2, {
      link: node.link
    })) : (0, import_vue13.h)(PopupLink_default2, {
      key,
      link: node.link
    });
  }
  if (node.type === "text") {
    return node.bold ? (0, import_vue13.h)("b", {
      key
    }, node.text) : (0, import_vue13.h)("span", {
      key
    }, node.text);
  }
  if (node.type === "break") {
    return (0, import_vue13.h)("br", {
      key
    });
  }
  if (node.type === "hr") {
    return (0, import_vue13.h)("hr", {
      key
    });
  }
  return null;
};
var PopupNav_default = (0, import_vue14.defineComponent)({
  name: "PopupNav",
  props: {
    nodes: {
      type: Array,
      default: null
    }
  },
  setup(props) {
    return () => {
      if (!props.nodes) {
        return null;
      }
      const children = props.nodes.map((node, index) => {
        if (node.type === "menu") {
          return (0, import_vue14.h)(PopupMenu_default2, {
            key: index,
            menu: node
          });
        }
        return renderNavNode(node, index);
      });
      return (0, import_vue14.h)(import_vue14.Fragment, children);
    };
  }
});
//! src/Navigation_popups/modules/components/PopupNav.vue
PopupNav_default.__file = "src\\Navigation_popups\\modules\\components\\PopupNav.vue";
var PopupNav_default2 = PopupNav_default;
var import_vue20 = require("vue");
var import_vue15 = require("vue");
var PopupDiff_default = /* @__PURE__ */ (0, import_vue15.defineComponent)({
  __name: "PopupDiff",
  props: {
    block: {
      type: Object,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const __returned__ = {
      PopupHtml: PopupHtml_default2,
      PopupLink: PopupLink_default2,
      get popupString() {
        return popupString;
      }
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue16 = require("vue");
var _hoisted_15 = {
  class: "popup-diff"
};
var _hoisted_23 = {
  key: 0,
  class: "popup_diff_dates"
};
var _hoisted_33 = {
  key: 1,
  class: "popup-diff-note"
};
var _hoisted_43 = {
  key: 2,
  class: "popup-diff-note"
};
function render5(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue16.openBlock)(), (0, import_vue16.createElementBlock)("div", _hoisted_15, [$props.block.dates.length ? ((0, import_vue16.openBlock)(), (0, import_vue16.createElementBlock)("dl", _hoisted_23, [((0, import_vue16.openBlock)(true), (0, import_vue16.createElementBlock)(
    import_vue16.Fragment,
    null,
    (0, import_vue16.renderList)($props.block.dates, (row, index) => {
      return (0, import_vue16.openBlock)(), (0, import_vue16.createElementBlock)("div", {
        key: index
      }, [(0, import_vue16.createElementVNode)("dt", null, [(0, import_vue16.createVNode)($setup["PopupLink"], {
        link: row.label
      }, null, 8, ["link"])]), (0, import_vue16.createElementVNode)(
        "dd",
        null,
        (0, import_vue16.toDisplayString)(row.date),
        1
        /* TEXT */
      )]);
    }),
    128
    /* KEYED_FRAGMENT */
  ))])) : (0, import_vue16.createCommentVNode)("v-if", true), ((0, import_vue16.openBlock)(true), (0, import_vue16.createElementBlock)(
    import_vue16.Fragment,
    null,
    (0, import_vue16.renderList)($props.block.htmlChunks, (chunk, index) => {
      return (0, import_vue16.openBlock)(), (0, import_vue16.createElementBlock)("div", {
        key: index,
        class: "popup-diff-chunk"
      }, [(0, import_vue16.createVNode)($setup["PopupHtml"], {
        "html-content": chunk
      }, null, 8, ["html-content"])]);
    }),
    128
    /* KEYED_FRAGMENT */
  )), $props.block.truncated ? ((0, import_vue16.openBlock)(), (0, import_vue16.createElementBlock)(
    "strong",
    _hoisted_33,
    (0, import_vue16.toDisplayString)($props.block.truncatedText),
    1
    /* TEXT */
  )) : !$props.block.htmlChunks.length ? ((0, import_vue16.openBlock)(), (0, import_vue16.createElementBlock)(
    "div",
    _hoisted_43,
    (0, import_vue16.toDisplayString)($setup.popupString("No differences")),
    1
    /* TEXT */
  )) : (0, import_vue16.createCommentVNode)("v-if", true)]);
}
//! src/Navigation_popups/modules/components/PopupDiff.vue
PopupDiff_default.render = render5;
PopupDiff_default.__file = "src\\Navigation_popups\\modules\\components\\PopupDiff.vue";
PopupDiff_default.__scopeId = "data-v-cf93c917";
var PopupDiff_default2 = PopupDiff_default;
var import_vue17 = require("vue");
var import_vue18 = require("vue");
var PopupHistoryTable_default = /* @__PURE__ */ (0, import_vue17.defineComponent)({
  __name: "PopupHistoryTable",
  props: {
    rows: {
      type: Array,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const days = (0, import_vue18.computed)(() => {
      const groups = [];
      for (const row of props.rows) {
        if (row.type === "day") {
          groups.push({
            label: row.label,
            edits: []
          });
        } else {
          var _groups$at;
          (_groups$at = groups.at(-1)) === null || _groups$at === void 0 || _groups$at.edits.push(row);
        }
      }
      return groups;
    });
    const __returned__ = {
      props,
      days,
      PopupHtml: PopupHtml_default2,
      PopupLink: PopupLink_default2
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue19 = require("vue");
var _hoisted_16 = {
  class: "popup-history"
};
var _hoisted_24 = {
  class: "popup_history_date",
  colspan: "2",
  scope: "rowgroup"
};
var _hoisted_34 = {
  class: "popup-history-time"
};
var _hoisted_44 = {
  class: "popup-history-meta"
};
var _hoisted_52 = {
  key: 0
};
var _hoisted_6 = {
  class: "popup-history-actions"
};
var _hoisted_7 = {
  key: 0
};
var _hoisted_8 = {
  key: 0,
  class: "popup-history-summary"
};
var _hoisted_9 = {
  key: 0
};
function render6(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue19.openBlock)(), (0, import_vue19.createElementBlock)("table", _hoisted_16, [((0, import_vue19.openBlock)(true), (0, import_vue19.createElementBlock)(
    import_vue19.Fragment,
    null,
    (0, import_vue19.renderList)($setup.days, (day, index) => {
      return (0, import_vue19.openBlock)(), (0, import_vue19.createElementBlock)("tbody", {
        key: index
      }, [(0, import_vue19.createElementVNode)("tr", null, [(0, import_vue19.createElementVNode)(
        "th",
        _hoisted_24,
        (0, import_vue19.toDisplayString)(day.label),
        1
        /* TEXT */
      )]), ((0, import_vue19.openBlock)(true), (0, import_vue19.createElementBlock)(
        import_vue19.Fragment,
        null,
        (0, import_vue19.renderList)(day.edits, (row) => {
          return (0, import_vue19.openBlock)(), (0, import_vue19.createElementBlock)("tr", {
            key: row.index
          }, [(0, import_vue19.createElementVNode)("td", _hoisted_34, [(0, import_vue19.createVNode)($setup["PopupLink"], {
            link: row.time
          }, null, 8, ["link"])]), (0, import_vue19.createElementVNode)("td", null, [(0, import_vue19.createElementVNode)("div", _hoisted_44, [(0, import_vue19.createElementVNode)("span", null, [row.minorCol3 ? ((0, import_vue19.openBlock)(), (0, import_vue19.createElementBlock)("b", _hoisted_52, "m ")) : (0, import_vue19.createCommentVNode)("v-if", true), (0, import_vue19.createVNode)($setup["PopupLink"], {
            link: row.editor
          }, null, 8, ["link"])]), (0, import_vue19.createElementVNode)("span", _hoisted_6, [((0, import_vue19.openBlock)(true), (0, import_vue19.createElementBlock)(
            import_vue19.Fragment,
            null,
            (0, import_vue19.renderList)(row.col1, (link, linkIndex) => {
              return (0, import_vue19.openBlock)(), (0, import_vue19.createElementBlock)(
                import_vue19.Fragment,
                {
                  key: linkIndex
                },
                [linkIndex ? ((0, import_vue19.openBlock)(), (0, import_vue19.createElementBlock)("span", _hoisted_7, " · ")) : (0, import_vue19.createCommentVNode)("v-if", true), (0, import_vue19.createVNode)($setup["PopupLink"], {
                  link
                }, null, 8, ["link"])],
                64
                /* STABLE_FRAGMENT */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))])]), row.minorCol4 || row.htmlComment ? ((0, import_vue19.openBlock)(), (0, import_vue19.createElementBlock)("div", _hoisted_8, [row.minorCol4 ? ((0, import_vue19.openBlock)(), (0, import_vue19.createElementBlock)("b", _hoisted_9, "m ")) : (0, import_vue19.createCommentVNode)("v-if", true), (0, import_vue19.createVNode)($setup["PopupHtml"], {
            "html-content": row.htmlComment
          }, null, 8, ["html-content"])])) : (0, import_vue19.createCommentVNode)("v-if", true)])]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))]);
    }),
    128
    /* KEYED_FRAGMENT */
  ))]);
}
//! src/Navigation_popups/modules/components/PopupHistoryTable.vue
PopupHistoryTable_default.render = render6;
PopupHistoryTable_default.__file = "src\\Navigation_popups\\modules\\components\\PopupHistoryTable.vue";
PopupHistoryTable_default.__scopeId = "data-v-b4588295";
var PopupHistoryTable_default2 = PopupHistoryTable_default;
var renderEntry = (entryText) => {
  let content = entryText.text;
  if (entryText.italic) {
    content = (0, import_vue20.h)("i", content);
  }
  if (entryText.bold) {
    content = (0, import_vue20.h)("b", content);
  }
  return content;
};
var renderBlock = (block, key) => {
  const nodes = [];
  if (block.hrBefore) {
    nodes.push((0, import_vue20.h)("hr", {
      key: `hr-${key}`
    }));
  }
  switch (block.kind) {
    case "html":
      nodes.push((0, import_vue20.h)(PopupHtml_default2, {
        key,
        htmlContent: block.htmlContent
      }));
      break;
    case "text":
      nodes.push((0, import_vue20.h)("div", {
        key,
        class: "popup-text"
      }, block.text));
      break;
    case "links": {
      const items = block.links.map((link, index) => (0, import_vue20.h)("li", {
        key: index
      }, [(0, import_vue20.h)(PopupLink_default2, {
        link
      })]));
      nodes.push((0, import_vue20.h)("div", {
        key,
        class: "popup-links-block"
      }, [(0, import_vue20.h)("h2", {
        class: "popup-links-heading"
      }, [block.heading, (0, import_vue20.h)("span", {
        class: "popup-links-count"
      }, String(items.length)), block.suffix ? (0, import_vue20.h)("span", {
        class: "popup-links-more"
      }, block.suffix) : null]), (0, import_vue20.h)("ul", {
        class: "popup-links-grid"
      }, items)]));
      break;
    }
    case "history":
      nodes.push((0, import_vue20.h)(PopupHistoryTable_default2, {
        key,
        rows: block.rows
      }));
      break;
    case "userinfo": {
      const tags = [];
      const stats = [];
      for (const entry of block.entries) {
        if (entry.label) {
          stats.push((0, import_vue20.h)("div", [(0, import_vue20.h)("dt", entry.label), (0, import_vue20.h)("dd", [renderEntry(entry)])]));
        } else {
          tags.push((0, import_vue20.h)("span", {
            class: {
              "popup-user-warning": entry.bold
            }
          }, [renderEntry(entry)]));
        }
      }
      nodes.push((0, import_vue20.h)("div", {
        key,
        class: "popup-userinfo"
      }, [tags.length ? (0, import_vue20.h)("div", {
        class: "popup-user-tags"
      }, tags) : null, stats.length ? (0, import_vue20.h)("dl", {
        class: "popup-user-stats"
      }, stats) : null]));
      break;
    }
    case "diff":
      nodes.push((0, import_vue20.h)(PopupDiff_default2, {
        key,
        block
      }));
      break;
    case "alt":
      nodes.push((0, import_vue20.h)("div", {
        key,
        class: "popup-alt"
      }, [(0, import_vue20.h)("b", block.label), " ", block.text]));
      break;
    case "shared":
      nodes.push((0, import_vue20.h)("div", {
        key,
        class: "popup-shared"
      }, [block.label, ": ", (0, import_vue20.h)(PopupLink_default2, {
        link: block.link
      })]));
      break;
  }
  return nodes;
};
var PopupPreview_default = (0, import_vue20.defineComponent)({
  name: "PopupPreview",
  props: {
    blocks: {
      type: Array,
      default: null
    }
  },
  setup(props) {
    return () => {
      if (!props.blocks || props.blocks.length === 0) {
        return null;
      }
      const children = [];
      props.blocks.forEach((block, index) => {
        children.push(...renderBlock(block, index));
      });
      return (0, import_vue20.h)("div", {
        class: "popupPreview"
      }, children);
    };
  }
});
//! src/Navigation_popups/modules/components/PopupPreview.vue
PopupPreview_default.__file = "src\\Navigation_popups\\modules\\components\\PopupPreview.vue";
PopupPreview_default.__scopeId = "data-v-dc86e906";
var PopupPreview_default2 = PopupPreview_default;
//! src/Navigation_popups/modules/pg.ts
var pg = {
  api: {},
  re: {},
  ns: {},
  string: {},
  wiki: {},
  user: {},
  misc: {},
  option: {},
  optionDefault: {},
  flag: {},
  cache: {},
  structures: {},
  timer: {},
  counter: {},
  current: {},
  fn: {},
  escapeQuotesHTML: (text) => {
    return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  },
  unescapeQuotesHTML: (html) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  },
  endoflist: null
};
//! src/Navigation_popups/modules/titles.ts
var Stringwrapper = class Stringwrapper2 {
  constructor() {
    _defineProperty(this, "value", null);
  }
  /**
   * Wrapper for this.toString().indexOf()
   *
   * @param {string} x
   * @type integer
   */
  indexOf(x) {
    return this.toString().indexOf(x);
  }
  /**
   * Returns this.value.
   *
   * @type String
   */
  toString() {
    return this.value;
  }
  /**
   * Wrapper for {@source String#parenSplit} applied to this.toString()
   *
   * @param {string | RegExp} x
   * @type Array
   */
  split(x) {
    return this.toString().split(x);
  }
  /**
   * Wrapper for this.toString().substring()
   *
   * @param {number} x
   * @param {number} y (optional)
   * @type String
   */
  substring(x, y) {
    if (y === void 0) {
      return this.toString().slice(Math.max(0, x));
    }
    return this.toString().substring(x, y);
  }
  /**
   * Wrapper for this.toString().replace()
   *
   * @param {string | RegExp} x
   * @param {string} y
   * @type String
   */
  replace(x, y) {
    return this.toString().replace(x, y);
  }
};
var Title = (_Title2 = class _Title extends Stringwrapper {
  constructor(val) {
    super();
    _defineProperty(this, "anchor", void 0);
    _defineProperty(this, "ns", void 0);
    _defineProperty(this, "oldid", void 0);
    _defineProperty(this, "title", void 0);
    this.value = null;
    this.anchor = "";
    this.setUtf(val);
  }
  /**
   * Returns the canonical representation of the article title, optionally without anchor.
   *
   * @param {boolean} omitAnchor
   * @fixme Decide specs for anchor
   * @return String The article title and the anchor.
   */
  toString(omitAnchor) {
    return this.value + (!omitAnchor && this.anchor ? `#${this.anchorString()}` : "");
  }
  anchorString() {
    if (!this.anchor) {
      return "";
    }
    const split = this.anchor.split(/((?:\.[\dA-F]{2})+)/);
    const len = split.length;
    let value = "";
    for (let j = 1; j < len; j += 2) {
      value = split[j].split(".").join("%");
      try {
        value = decodeURIComponent(value);
      } catch {
      }
      split[j] = value.split("_").join(" ");
    }
    let ret = split.join("");
    if (ret.includes("%")) {
      try {
        ret = decodeURIComponent(ret);
      } catch {
      }
    }
    return ret;
  }
  urlAnchor() {
    return this.anchor;
  }
  anchorFromUtf(str) {
    this.anchor = str.split(" ").join("_");
  }
  fromURL(h5) {
    if (typeof h5 !== "string") {
      this.value = null;
      return this;
    }
    const splitted = h5.split("?");
    splitted[0] = splitted[0].split("&").join("%26");
    const url = splitted.join("?");
    const contribs = pg.re.contribs.exec(url);
    if (contribs) {
      if (contribs[1] === "title=") {
        contribs[3] = contribs[3].split("+").join(" ");
      }
      const u = new _Title(contribs[3]);
      this.setUtf(_Title.decodeNasties(`${mw.config.get("wgFormattedNamespaces")[pg.nsUserId]}:${u.stripNamespace()}`));
      return this;
    }
    const email = pg.re.email.exec(url);
    if (email) {
      this.setUtf(_Title.decodeNasties(`${mw.config.get("wgFormattedNamespaces")[pg.nsUserId]}:${new _Title(email[3]).stripNamespace()}`));
      return this;
    }
    const backlinks = pg.re.backlinks.exec(url);
    if (backlinks) {
      this.setUtf(_Title.decodeNasties(new _Title(backlinks[3])));
      return this;
    }
    const specialdiff = pg.re.specialdiff.exec(url);
    if (specialdiff) {
      this.setUtf(_Title.decodeNasties(new _Title(`${mw.config.get("wgFormattedNamespaces")[pg.nsSpecialId]}:Diff`)));
      return this;
    }
    const m = pg.re.main.exec(url);
    if (m === null) {
      this.value = null;
    } else {
      const fromBotInterface = /\?(.+&)?title=/.test(url);
      if (fromBotInterface) {
        m[2] = m[2].split("+").join("_");
      }
      const extracted = m[2] + (m[3] ? `#${m[3]}` : "");
      this.setUtf(_Title.decodeNasties(extracted));
    }
    return this;
  }
  static decodeNasties(txt) {
    try {
      let ret = decodeURIComponent(_Title.decodeEscapes(txt.toString()));
      ret = ret.replace(/[ _]*$/, "");
      return ret;
    } catch {
      return txt.toString();
    }
  }
  // Decode valid %-encodings, otherwise escape them
  static decodeEscapes(txt) {
    const split = txt.split(/((?:%[\dA-Fa-f]{2})+)/);
    const len = split.length;
    if (len === 1) {
      return split[0].replace(/%(?![\dA-Fa-f]{2})/g, "%25");
    }
    for (let i = 1; i < len; i += 2) {
      split[i] = decodeURIComponent(split[i]);
    }
    return split.join("");
  }
  fromAnchor(a) {
    if (!a) {
      this.value = null;
      return this;
    }
    return this.fromURL(a.href);
  }
  fromWikiText(txt) {
    txt = myDecodeURI(txt);
    this.setUtf(txt);
    return this;
  }
  hintValue() {
    if (!this.value) {
      return "";
    }
    return safeDecodeURI(this.value);
  }
  toUserName(withNs) {
    if (this.namespaceId() !== pg.nsUserId && this.namespaceId() !== pg.nsUsertalkId) {
      this.value = null;
      return;
    }
    this.value = (withNs ? `${mw.config.get("wgFormattedNamespaces")[pg.nsUserId]}:` : "") + this.stripNamespace().split("/")[0];
  }
  userName(withNs) {
    const t = new _Title(this.value);
    t.toUserName(withNs);
    if (t.value) {
      return t;
    }
    return null;
  }
  toTalkPage() {
    if (this.value === null) {
      return null;
    }
    const namespaceId = this.namespaceId();
    if (namespaceId >= 0 && namespaceId % 2 === 0) {
      const localizedNamespace = mw.config.get("wgFormattedNamespaces")[namespaceId + 1];
      if (localizedNamespace !== void 0) {
        this.value = localizedNamespace === "" ? this.stripNamespace() : `${localizedNamespace.split(" ").join("_")}:${this.stripNamespace()}`;
        return this.value;
      }
    }
    this.value = null;
    return null;
  }
  // Return canonical, localized namespace
  namespace() {
    return mw.config.get("wgFormattedNamespaces")[this.namespaceId()];
  }
  namespaceId() {
    const value = this.value;
    const n = value.indexOf(":");
    if (n === -1) {
      return 0;
    }
    const namespaceId = mw.config.get("wgNamespaceIds")[value.slice(0, Math.max(0, n)).split(" ").join("_").toLowerCase()];
    if (namespaceId === void 0) {
      return 0;
    }
    return namespaceId;
  }
  talkPage() {
    const t = new _Title(this.value);
    t.toTalkPage();
    if (t.value) {
      return t;
    }
    return null;
  }
  isTalkPage() {
    if (this.talkPage() === null) {
      return true;
    }
    return false;
  }
  toArticleFromTalkPage() {
    if (this.value === null) {
      return null;
    }
    const namespaceId = this.namespaceId();
    if (namespaceId >= 0 && namespaceId % 2 === 1) {
      const localizedNamespace = mw.config.get("wgFormattedNamespaces")[namespaceId - 1];
      if (localizedNamespace !== void 0) {
        this.value = localizedNamespace === "" ? this.stripNamespace() : `${localizedNamespace.split(" ").join("_")}:${this.stripNamespace()}`;
        return this.value;
      }
    }
    this.value = null;
    return null;
  }
  articleFromTalkPage() {
    const t = new _Title(this.value);
    t.toArticleFromTalkPage();
    if (t.value) {
      return t;
    }
    return null;
  }
  articleFromTalkOrArticle() {
    const t = new _Title(this.value);
    if (t.toArticleFromTalkPage()) {
      return t;
    }
    return this;
  }
  isIpUser() {
    var _this$userName$toStri, _this$userName;
    return pg.re.ipUser.test((_this$userName$toStri = (_this$userName = this.userName()) === null || _this$userName === void 0 ? void 0 : _this$userName.toString()) !== null && _this$userName$toStri !== void 0 ? _this$userName$toStri : "");
  }
  stripNamespace() {
    const value = this.value;
    const n = value.indexOf(":");
    if (n === -1) {
      return value;
    }
    const namespaceId = this.namespaceId();
    if (namespaceId === pg.nsMainspaceId) {
      return value;
    }
    return value.slice(Math.max(0, n + 1));
  }
  setUtf(value) {
    var _value$toString;
    const val = typeof value === "string" ? value : (_value$toString = value === null || value === void 0 ? void 0 : value.toString()) !== null && _value$toString !== void 0 ? _value$toString : "";
    if (!val) {
      this.value = "";
      return;
    }
    const anch = val.indexOf("#");
    if (anch === -1) {
      this.value = val.split("_").join(" ");
      this.anchor = "";
      return;
    }
    this.value = val.slice(0, Math.max(0, anch)).split("_").join(" ");
    this.anchor = val.slice(Math.max(0, anch + 1));
    this.ns = null;
  }
  setUrl(urlfrag) {
    const anch = urlfrag.indexOf("#");
    this.value = safeDecodeURI(urlfrag.slice(0, Math.max(0, anch)));
    this.anchor = this.value.slice(Math.max(0, anch + 1));
  }
  append(x) {
    this.setUtf(this.value + x);
  }
  urlString(x) {
    x || (x = {});
    let v = this.toString(true);
    if (!x.omitAnchor && this.anchor) {
      v += `#${this.urlAnchor()}`;
    }
    if (!x.keepSpaces) {
      v = v.split(" ").join("_");
    }
    return encodeURI(v).split("&").join("%26").split("?").join("%3F").split("+").join("%2B");
  }
  removeAnchor() {
    return new _Title(this.toString(true));
  }
  toUrl() {
    return pg.wiki.titlebase + this.urlString();
  }
}, _defineProperty(_Title2, "fromURL", (h5) => {
  return new _Title2().fromURL(h5);
}), _defineProperty(_Title2, "fromAnchor", (a) => {
  return new _Title2().fromAnchor(a);
}), _defineProperty(_Title2, "fromWikiText", (txt) => {
  return new _Title2().fromWikiText(txt);
}), _Title2);
var parseParams = (url) => {
  const specialDiff = pg.re.specialdiff.exec(url);
  if (specialDiff) {
    const split = specialDiff[1].split("/");
    if (split.length === 1) {
      return {
        oldid: split[0],
        diff: "prev"
      };
    } else if (split.length === 2) {
      return {
        oldid: split[0],
        diff: split[1]
      };
    }
  }
  const ret = {};
  if (!url.includes("?")) {
    return ret;
  }
  url = url.split("#")[0];
  const s = url.split("?").slice(1).join(",");
  const t = s.split("&");
  for (const element of t) {
    const z = element.split("=");
    z.push(null);
    ret[z[0]] = z[1];
  }
  if (ret.diff && ret.oldid === void 0) {
    ret.oldid = "prev";
  }
  if (ret.oldid && (ret.oldid === "prev" || ret.oldid === "next" || ret.oldid === "cur")) {
    const helper = ret.diff;
    ret.diff = ret.oldid;
    ret.oldid = helper;
  }
  return ret;
};
var myDecodeURI = (str) => {
  let ret;
  try {
    ret = decodeURIComponent(str.toString());
  } catch {
    return str;
  }
  for (const {
    from,
    to
  } of pg.misc.decodeExtras) {
    ret = ret.split(from).join(to);
  }
  return ret;
};
var safeDecodeURI = (str) => {
  const ret = myDecodeURI(str);
  return ret || str;
};
var isDisambig = (data, article) => {
  if (!getValueOf("popupAllDabsStubs") && article.namespace()) {
    return false;
  }
  return !article.isTalkPage() && pg.re.disambig.test(data);
};
var stubCount = (data, article) => {
  if (!getValueOf("popupAllDabsStubs") && article.namespace()) {
    return false;
  }
  let sectStub = 0;
  let realStub = 0;
  if (pg.re.stub.test(data)) {
    const s = data.split(pg.re.stub);
    for (let i = 1; i < s.length; i += 2) {
      if (s[i]) {
        ++sectStub;
      } else {
        ++realStub;
      }
    }
  }
  return {
    real: realStub,
    sect: sectStub
  };
};
var isValidImageName = (str) => {
  return !str.includes("{");
};
var isInStrippableNamespace = (article) => {
  return article.namespaceId() !== 0;
};
var anchorContainsImage = (a) => {
  if (a === null) {
    return false;
  }
  const kids = a.childNodes;
  for (const kid of kids) {
    if (kid.nodeName === "IMG") {
      return true;
    }
  }
  return false;
};
var markNopopupSpanLinksDone = false;
var isPopupLink = (a) => {
  if (!markNopopupSpanLinksDone) {
    markNopopupSpanLinks();
  }
  if (a.inNopopupSpan) {
    return false;
  }
  if (a.onmousedown || a.getAttribute("nopopup") || a.getAttribute("data-nopopup")) {
    return false;
  }
  const h5 = a.href;
  if (h5 === `${document.location.href}#`) {
    return false;
  }
  if (!pg.re.basenames.test(h5)) {
    return false;
  }
  if (!pg.re.urlNoPopup.test(h5)) {
    return true;
  }
  return (pg.re.email.test(h5) || pg.re.contribs.test(h5) || pg.re.backlinks.test(h5) || pg.re.specialdiff.test(h5)) && !h5.includes("&limit=");
};
var markNopopupSpanLinks = function markNopopupSpanLinks2() {
  if (!getValueOf("popupOnlyArticleLinks")) {
    fixVectorMenuPopups();
  }
  const $body = $("body");
  const s = $body.find(".nopopups").toArray();
  for (const element of s) {
    const as = element.querySelectorAll("a");
    for (const a of as) {
      a.inNopopupSpan = true;
    }
  }
  markNopopupSpanLinksDone = true;
};
var fixVectorMenuPopups = () => {
  const $body = $("body");
  $body.find("nav.vector-menu h3:first a:first").prop("inNopopupSpan", true);
};
//! src/Navigation_popups/modules/pageinfo.ts
var popupFilterPageSize = (data) => {
  return formatBytes(new TextEncoder().encode(data).length);
};
var popupFilterCountLinks = (data) => {
  const num = countLinks(data);
  if (!num) {
    return "";
  }
  return `${String(num)}&nbsp;${num === 1 ? popupString("wikiLink") : popupString("wikiLinks")}`;
};
var popupFilterCountImages = (data) => {
  const num = countImages(data);
  if (!num) {
    return "";
  }
  return `${String(num)}&nbsp;${num === 1 ? popupString("image") : popupString("images")}`;
};
var popupFilterCountCategories = (data) => {
  const num = countCategories(data);
  if (!num) {
    return "";
  }
  return `${String(num)}&nbsp;${num === 1 ? popupString("category") : popupString("categories")}`;
};
var popupFilterLastModified = (_data, download) => {
  const lastmod = download.lastModified;
  const now = /* @__PURE__ */ new Date();
  if (lastmod && getValueOf("popupLastModified")) {
    const age = Number(now) - Number(lastmod);
    return tprintf("%s old", [formatAge(age)]).replace(/ /g, "&nbsp;");
  }
  return "";
};
var formatAge = (age) => {
  let a = 0 + age;
  const aa = a;
  const seclen = 1e3;
  const minlen = 60 * seclen;
  const hourlen = 60 * minlen;
  const daylen = 24 * hourlen;
  const weeklen = 7 * daylen;
  const numweeks = (a - a % weeklen) / weeklen;
  a -= numweeks * weeklen;
  const sweeks = addunit(numweeks, "week");
  const numdays = (a - a % daylen) / daylen;
  a -= numdays * daylen;
  const sdays = addunit(numdays, "day");
  const numhours = (a - a % hourlen) / hourlen;
  a -= numhours * hourlen;
  const shours = addunit(numhours, "hour");
  const nummins = (a - a % minlen) / minlen;
  a -= nummins * minlen;
  const smins = addunit(nummins, "minute");
  const numsecs = (a - a % seclen) / seclen;
  a -= numsecs * seclen;
  const ssecs = addunit(numsecs, "second");
  if (aa > 4 * weeklen) {
    return sweeks;
  }
  if (aa > weeklen) {
    return `${sweeks} ${sdays}`;
  }
  if (aa > daylen) {
    return `${sdays} ${shours}`;
  }
  if (aa > 6 * hourlen) {
    return shours;
  }
  if (aa > hourlen) {
    return `${shours} ${smins}`;
  }
  if (aa > 10 * minlen) {
    return smins;
  }
  if (aa > minlen) {
    return `${smins} ${ssecs}`;
  }
  return ssecs;
};
var addunit = (num, str) => {
  return `${num} ${num === 1 ? popupString(str) : popupString(`${str}s`)}`;
};
var runPopupFilters = (list, data, download) => {
  const ret = [];
  for (const element of list) {
    if (element && typeof element === "function") {
      const s = element(data, download, download.owner.article);
      if (s) {
        ret.push(s);
      }
    }
  }
  return ret;
};
var getPageInfo = (data, download) => {
  if (!data || data.length === 0) {
    return popupString("Empty page");
  }
  const popupFilters = getValueOf("popupFilters") || [];
  const extraPopupFilters = getValueOf("extraPopupFilters") || [];
  const pageInfoArray = runPopupFilters([...popupFilters, ...extraPopupFilters], data, download);
  let pageInfo = pageInfoArray.join(" · ");
  if (pageInfo !== "") {
    var _upcaseFirst;
    pageInfo = (_upcaseFirst = upcaseFirst(pageInfo)) !== null && _upcaseFirst !== void 0 ? _upcaseFirst : pageInfo;
  }
  return pageInfo;
};
var countLinks = (wikiText) => {
  return wikiText.split("[[").length - 1;
};
var countImages = (wikiText) => {
  return (wikiText.split(pg.re.image).length - 1) / (pg.re.imageBracketCount + 1);
};
var countCategories = (wikiText) => {
  return (wikiText.split(pg.re.category).length - 1) / (pg.re.categoryBracketCount + 1);
};
var popupFilterStubDetect = (data, _download, article) => {
  const counts = stubCount(data, article);
  if (counts.real) {
    return popupString("stub");
  }
  if (counts.sect) {
    return popupString("section stub");
  }
  return "";
};
var popupFilterDisambigDetect = (data, _download, article) => {
  if (!getValueOf("popupAllDabsStubs") && article.namespace()) {
    return "";
  }
  return isDisambig(data, article) ? popupString("disambig") : "";
};
var formatBytes = (num) => {
  return num > 949 ? Math.round(num / 100) / 10 + popupString("kB") : `${num}&nbsp;${popupString("bytes")}`;
};
//! src/Navigation_popups/modules/options.ts
var defaultize = (x) => {
  var _pg$option, _pg$option$x;
  const userValue = window[x];
  (_pg$option$x = (_pg$option = pg.option)[x]) !== null && _pg$option$x !== void 0 ? _pg$option$x : _pg$option[x] = userValue === void 0 ? pg.optionDefault[x] : userValue;
};
var newOption = (x, def) => {
  pg.optionDefault[x] = def;
};
var setDefault = (x, def) => {
  return newOption(x, def);
};
var getValueOf = (varName) => {
  defaultize(varName);
  return pg.option[varName];
};
var setOptions = () => {
  var _window$popupMaxWidth;
  let userIsSysop = false;
  const userGroups = mw.config.get("wgUserGroups");
  if (userGroups) {
    for (const group of userGroups) {
      if (group === "sysop" || group === "steward") {
        userIsSysop = true;
      }
    }
  }
  newOption("popupDelay", 0.5);
  newOption("popupHideDelay", 0.5);
  newOption("simplePopups", false);
  newOption("popupStructure", "shortmenus");
  newOption("popupActionsMenu", true);
  newOption("popupSetupMenu", true);
  newOption("popupAdminLinks", userIsSysop);
  newOption("popupShortcutKeys", false);
  newOption("popupHistoricalLinks", true);
  newOption("popupOnlyArticleLinks", true);
  newOption("removeTitles", true);
  newOption("popupMaxWidth", 408);
  newOption("popupWideWidth", (_window$popupMaxWidth = window["popupMaxWidth"]) !== null && _window$popupMaxWidth !== void 0 ? _window$popupMaxWidth : 560);
  newOption("popupSimplifyMainLink", true);
  newOption("popupAppendRedirNavLinks", true);
  newOption("popupTocLinks", false);
  newOption("popupSubpopups", true);
  newOption(
    "popupDragHandle",
    false
    /* 'popupTopLinks' */
  );
  newOption("popupLazyPreviews", true);
  newOption("popupLazyDownloads", true);
  newOption("popupAllDabsStubs", false);
  newOption("popupDebugging", false);
  newOption("popupActiveNavlinks", true);
  newOption("popupModifier", false);
  newOption("popupModifierAction", "enable");
  newOption("popupDraggable", true);
  newOption("popupReview", false);
  newOption("popupLocale", false);
  newOption("popupDateTimeFormatterOptions", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  newOption("popupDateFormatterOptions", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  newOption("popupTimeFormatterOptions", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  newOption("popupImages", true);
  newOption("imagePopupsForImages", true);
  newOption("popupNeverGetThumbs", false);
  newOption("popupThumbAction", "imagepage");
  newOption("popupImageSize", 88);
  newOption("popupImageSizeLarge", 200);
  newOption("popupFixRedirs", false);
  newOption("popupRedirAutoClick", "wpDiff");
  newOption("popupFixDabs", false);
  newOption("popupDabsAutoClick", "wpDiff");
  newOption("popupRevertSummaryPrompt", false);
  newOption("popupMinorReverts", false);
  newOption("popupRedlinkRemoval", false);
  newOption("popupRedlinkAutoClick", "wpDiff");
  newOption("popupWatchDisambiggedPages", null);
  newOption("popupWatchRedirredPages", null);
  newOption("popupDabWiktionary", "last");
  newOption("popupNavLinks", true);
  newOption("popupNavLinkSeparator", " &sdot; ");
  newOption("popupLastEditLink", true);
  newOption("popupEditCounterTool", "supercount");
  newOption("popupEditCounterUrl", "");
  newOption("popupPreviews", true);
  newOption("popupSummaryData", true);
  newOption("popupMaxPreviewSentences", 5);
  newOption("popupMaxPreviewCharacters", 600);
  newOption("popupLastModified", true);
  newOption("popupPreviewKillTemplates", true);
  newOption("popupPreviewRawTemplates", true);
  newOption("popupPreviewFirstParOnly", true);
  newOption("popupPreviewCutHeadings", true);
  newOption("popupPreviewButton", false);
  newOption("popupPreviewButtonEvent", "click");
  newOption("popupPreviewDiffs", true);
  newOption("popupDiffMaxLines", 100);
  newOption("popupDiffContextLines", 2);
  newOption("popupDiffContextCharacters", 40);
  newOption("popupDiffDates", true);
  newOption("popupDiffDatePrinter", "toLocaleString");
  newOption("popupReviewedSummary", popupString("defaultpopupReviewedSummary"));
  newOption("popupFixDabsSummary", popupString("defaultpopupFixDabsSummary"));
  newOption("popupExtendedRevertSummary", popupString("defaultpopupExtendedRevertSummary"));
  newOption("popupRevertSummary", popupString("defaultpopupRevertSummary"));
  newOption("popupRevertToPreviousSummary", popupString("defaultpopupRevertToPreviousSummary"));
  newOption("popupQueriedRevertSummary", popupString("defaultpopupQueriedRevertSummary"));
  newOption("popupQueriedRevertToPreviousSummary", popupString("defaultpopupQueriedRevertToPreviousSummary"));
  newOption("popupFixRedirsSummary", popupString("defaultpopupFixRedirsSummary"));
  newOption("popupRedlinkSummary", popupString("defaultpopupRedlinkSummary"));
  newOption("popupRmDabLinkSummary", popupString("defaultpopupRmDabLinkSummary"));
  newOption("popupHistoryLimit", 50);
  newOption("popupFilters", [popupFilterStubDetect, popupFilterDisambigDetect, popupFilterPageSize, popupFilterCountLinks, popupFilterCountImages, popupFilterCountCategories, popupFilterLastModified]);
  newOption("extraPopupFilters", []);
  newOption("popupOnEditSelection", "cursor");
  newOption("popupPreviewHistory", true);
  newOption("popupImageLinks", true);
  newOption("popupCategoryMembers", true);
  newOption("popupUserInfo", true);
  newOption("popupHistoryPreviewLimit", 25);
  newOption("popupContribsPreviewLimit", 25);
  newOption("popupRevDelUrl", "//en.wikipedia.org/wiki/Wikipedia:Revision_deletion");
  newOption("popupShowGender", true);
  newOption("popupNewWindows", false);
  newOption("popupLinksNewWindow", {
    lastContrib: true,
    sinceMe: true
  });
  newOption("popupDabRegexp", String.raw`\{\{\s*(d(ab|isamb(ig(uation)?)?)|(((geo|hn|road?|school|number)dis)|[234][lc][acw]|(road|ship)index))\s*(\|[^}]*)?\}\}|is a .*disambiguation.*page`);
  newOption("popupAnchorRegexp", "anchors?");
  newOption("popupStubRegexp", "(sect)?stub[}][}]|This .*-related article is a .*stub");
  newOption("popupImageVarsRegexp", "image|image_(?:file|skyline|name|flag|seal)|cover|badge|logo");
};
var PopupSection_default = (0, import_vue21.defineComponent)({
  name: "PopupSection",
  props: {
    name: {
      type: String,
      required: true
    },
    popup: {
      type: Object,
      required: true
    }
  },
  setup(props, {
    slots
  }) {
    const sectionId = (0, import_vue21.computed)(() => {
      var _props$popup$idNumber;
      return `${props.name}${(_props$popup$idNumber = props.popup.idNumber) !== null && _props$popup$idNumber !== void 0 ? _props$popup$idNumber : ""}`;
    });
    const sectionClasses = (0, import_vue21.computed)(() => {
      const classes = [props.name];
      if (props.name === "popupSecondPreview") {
        classes.push("popupPreview");
      }
      if (props.name === getValueOf("popupDragHandle")) {
        classes.push("popupDragHandle");
      }
      return classes;
    });
    const renderContent = () => {
      var _slots$default, _slots$default2;
      const ui = props.popup.ui;
      switch (props.name) {
        case "popupError": {
          const errors = [];
          if (ui.debug) {
            errors.push((0, import_vue21.h)("div", {
              class: "popup-error-debug"
            }, ui.debug));
          }
          if (ui.error) {
            errors.push((0, import_vue21.h)("div", {
              class: "popup-error"
            }, ui.error));
          }
          return errors;
        }
        case "popupImage":
          return (0, import_vue21.h)(PopupImage_default2, {
            image: ui.image
          });
        case "popupTopLinks":
          return (0, import_vue21.h)(PopupNav_default2, {
            nodes: ui.topLinks
          });
        case "popupOtherLinks":
          return (0, import_vue21.h)(PopupNav_default2, {
            nodes: ui.otherLinks
          });
        case "popupTitle":
          return (0, import_vue21.h)(PopupNav_default2, {
            nodes: ui.title
          });
        case "popupRedirTopLinks":
          return (0, import_vue21.h)(PopupNav_default2, {
            nodes: ui.redir.topLinks
          });
        case "popupRedirOtherLinks":
          return (0, import_vue21.h)(PopupNav_default2, {
            nodes: ui.redir.otherLinks
          });
        case "popupRedirTitle":
          return ui.modern ? null : (0, import_vue21.h)(PopupNav_default2, {
            nodes: ui.redir.title
          });
        case "popupWarnRedir":
          return (0, import_vue21.h)(PopupNav_default2, {
            nodes: ui.redir.warn
          });
        case "popupUserData":
          return (0, import_vue21.h)(PopupPreview_default2, {
            blocks: ui.userData
          });
        case "popupData":
          return (0, import_vue21.h)(PopupHtml_default2, {
            htmlContent: ui.htmlData
          });
        case "popupRedirData":
          return (0, import_vue21.h)(PopupHtml_default2, {
            htmlContent: ui.redir.htmlData
          });
        case "popupMiscTools":
          return (0, import_vue21.h)("div", {
            class: "popup-misc-tools"
          }, [(_slots$default = slots["default"]) === null || _slots$default === void 0 ? void 0 : _slots$default.call(slots), ...ui.miscTools.map((tool, index) => {
            return (0, import_vue21.h)(import_codex2.CdxButton, {
              key: index,
              title: tool.title,
              weight: "quiet",
              size: "small",
              onClick: () => {
                var _tool$action;
                void ((_tool$action = tool.action) === null || _tool$action === void 0 ? void 0 : _tool$action.call(tool));
              }
            }, {
              default: () => tool.label
            });
          })]);
        case "popupRedlink":
          return (0, import_vue21.h)(PopupNav_default2, {
            nodes: ui.redlink
          });
        case "popupPrePreviewSep":
          return ui.prePreviewSep ? (0, import_vue21.h)("hr") : null;
        case "popupPreview": {
          const button = ui.previewButton;
          const children = [];
          if (button) {
            children.push((0, import_vue21.h)(import_codex2.CdxButton, {
              class: "popup-preview-button",
              weight: "quiet",
              size: "small",
              onClick: () => {
                button.action();
              }
            }, {
              default: () => button.label
            }));
          }
          children.push((0, import_vue21.h)(PopupPreview_default2, {
            blocks: ui.preview
          }));
          return children;
        }
        case "popupSecondPreview":
          return (0, import_vue21.h)(PopupPreview_default2, {
            blocks: ui.secondPreview
          });
        case "popupPreviewMore": {
          const more = ui.previewMore;
          if (!more) {
            return null;
          }
          return (0, import_vue21.h)(import_codex2.CdxButton, {
            class: "popup-more-link",
            weight: "quiet",
            size: "small",
            onClick: () => {
              more.action();
            }
          }, {
            default: () => more.label
          });
        }
        case "popupPostPreview":
          return (0, import_vue21.h)(PopupPreview_default2, {
            blocks: ui.postPreview
          });
        case "popupFixDab": {
          const fixDab = ui.fixDab;
          if (!fixDab) {
            return null;
          }
          return (0, import_vue21.h)("div", {
            class: "popup-fix-dab"
          }, [(0, import_vue21.h)("strong", fixDab.label), (0, import_vue21.h)("ul", fixDab.links.map((link, index) => (0, import_vue21.h)("li", {
            key: index
          }, (0, import_vue21.h)(PopupLink_default2, {
            link
          }))))]);
        }
        case "popupRedir":
        case "popupGroup":
          return (_slots$default2 = slots["default"]) === null || _slots$default2 === void 0 ? void 0 : _slots$default2.call(slots);
        default:
          return null;
      }
    };
    return () => {
      return (0, import_vue21.h)("div", {
        id: sectionId.value,
        class: sectionClasses.value
      }, [renderContent()]);
    };
  }
});
//! src/Navigation_popups/modules/components/PopupSection.vue
PopupSection_default.__file = "src\\Navigation_popups\\modules\\components\\PopupSection.vue";
PopupSection_default.__scopeId = "data-v-bd7e92d1";
var PopupSection_default2 = PopupSection_default;
var PopupLayout_default = /* @__PURE__ */ (0, import_vue22.defineComponent)({
  __name: "PopupLayout",
  props: {
    nodes: {
      type: Array,
      required: true
    },
    popup: {
      type: Object,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const shouldRender = (node) => {
      if (node.name === "popupRedir") {
        return props.popup.ui.redirActive;
      }
      return true;
    };
    const __returned__ = {
      props,
      shouldRender,
      PopupSection: PopupSection_default2
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue23 = require("vue");
function render7(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_PopupLayout = (0, import_vue23.resolveComponent)("PopupLayout", true);
  return (0, import_vue23.openBlock)(true), (0, import_vue23.createElementBlock)(
    import_vue23.Fragment,
    null,
    (0, import_vue23.renderList)($props.nodes, (node) => {
      return (0, import_vue23.openBlock)(), (0, import_vue23.createElementBlock)(
        import_vue23.Fragment,
        {
          key: node.key
        },
        [$setup.shouldRender(node) ? ((0, import_vue23.openBlock)(), (0, import_vue23.createBlock)($setup["PopupSection"], {
          key: 0,
          name: node.name,
          popup: $props.popup
        }, {
          default: (0, import_vue23.withCtx)(() => [node.children && node.children.length ? ((0, import_vue23.openBlock)(), (0, import_vue23.createBlock)(_component_PopupLayout, {
            key: 0,
            nodes: node.children,
            popup: $props.popup
          }, null, 8, ["nodes", "popup"])) : (0, import_vue23.createCommentVNode)("v-if", true)]),
          _: 2
          /* DYNAMIC */
        }, 1032, ["name", "popup"])) : (0, import_vue23.createCommentVNode)("v-if", true)],
        64
        /* STABLE_FRAGMENT */
      );
    }),
    128
    /* KEYED_FRAGMENT */
  );
}
//! src/Navigation_popups/modules/components/PopupLayout.vue
PopupLayout_default.render = render7;
PopupLayout_default.__file = "src\\Navigation_popups\\modules\\components\\PopupLayout.vue";
var PopupLayout_default2 = PopupLayout_default;
var PopupApp_default = /* @__PURE__ */ (0, import_vue24.defineComponent)({
  __name: "PopupApp",
  props: {
    popup: {
      type: Object,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const {
      popup
    } = props;
    const {
      ui
    } = popup;
    const pinLabel = (0, import_vue25.computed)(() => popupString(ui.pinned ? "unpinPopup" : "pinPopup"));
    const body = (0, import_vue25.computed)(() => ui.modern ? ui.layout.filter(({
      name
    }) => name !== "popupTopLinks" && name !== "popupData" && name !== "popupTitle") : ui.layout);
    const createUrl = (0, import_vue25.computed)(() => ui.missing ? mw.util.getUrl(popup.article.toString(true), {
      action: "edit",
      redlink: "1"
    }) : "");
    const close = () => {
      const restoreFocus = popup.mainDiv.contains(document.activeElement);
      popup.banish();
      if (restoreFocus) {
        var _popup$parentAnchor;
        (_popup$parentAnchor = popup.parentAnchor) === null || _popup$parentAnchor === void 0 || _popup$parentAnchor.focus({
          preventScroll: true
        });
      }
    };
    (0, import_vue25.watch)(() => ui.preview, popup.fitViewport, {
      flush: "post"
    });
    const __returned__ = {
      props,
      popup,
      ui,
      pinLabel,
      body,
      createUrl,
      close,
      get CdxButton() {
        return import_codex3.CdxButton;
      },
      get CdxIcon() {
        return import_codex3.CdxIcon;
      },
      get cdxIconClose() {
        return o6;
      },
      get cdxIconPushPin() {
        return P8;
      },
      PopupLayout: PopupLayout_default2,
      PopupSection: PopupSection_default2,
      get popupString() {
        return popupString;
      },
      get preferences() {
        return preferences;
      }
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue26 = require("vue");
var _hoisted_17 = ["onKeydown"];
var _hoisted_25 = {
  key: 0,
  class: "popup-header"
};
var _hoisted_35 = ["aria-busy"];
var _hoisted_45 = {
  key: 0,
  class: "popup-status",
  role: "alert"
};
var _hoisted_53 = {
  key: 1,
  class: "popup-status"
};
var _hoisted_62 = ["href"];
var _hoisted_72 = {
  key: 2,
  class: "popup-status popup-loading",
  role: "status"
};
function render8(_ctx, _cache, $props, $setup, $data, $options) {
  var _$setup$ui$preview;
  return (0, import_vue26.openBlock)(), (0, import_vue26.createElementBlock)("div", {
    class: (0, import_vue26.normalizeClass)(["popup-content", {
      "popup-modern": $setup.ui.modern,
      "popup-compact": $setup.preferences.compact,
      "popup-pinned": $setup.ui.pinned
    }]),
    onPointerdown: _cache[2] || (_cache[2] = ($event) => $setup.popup.raise()),
    onKeydown: (0, import_vue26.withKeys)((0, import_vue26.withModifiers)($setup.close, ["stop"]), ["esc"])
  }, [$setup.ui.modern ? ((0, import_vue26.openBlock)(), (0, import_vue26.createElementBlock)("header", _hoisted_25, [(0, import_vue26.createVNode)($setup["PopupSection"], {
    name: "popupTopLinks",
    popup: $setup.popup
  }, null, 8, ["popup"]), (0, import_vue26.createVNode)($setup["CdxButton"], {
    weight: "quiet",
    size: "small",
    "aria-label": $setup.pinLabel,
    title: $setup.pinLabel,
    "aria-pressed": $setup.ui.pinned,
    onClick: _cache[0] || (_cache[0] = ($event) => $setup.popup.togglePin())
  }, {
    default: (0, import_vue26.withCtx)(() => [(0, import_vue26.createVNode)($setup["CdxIcon"], {
      icon: $setup.cdxIconPushPin,
      size: "small"
    }, null, 8, ["icon"])]),
    _: 1
    /* STABLE */
  }, 8, ["aria-label", "title", "aria-pressed"]), $setup.ui.pinned ? ((0, import_vue26.openBlock)(), (0, import_vue26.createBlock)($setup["CdxButton"], {
    key: 0,
    weight: "quiet",
    size: "small",
    title: $setup.popupString("closePopup"),
    "aria-label": $setup.popupString("closePopup"),
    onClick: $setup.close
  }, {
    default: (0, import_vue26.withCtx)(() => [(0, import_vue26.createVNode)($setup["CdxIcon"], {
      icon: $setup.cdxIconClose,
      size: "small"
    }, null, 8, ["icon"])]),
    _: 1
    /* STABLE */
  }, 8, ["title", "aria-label"])) : (0, import_vue26.createCommentVNode)("v-if", true)])) : (0, import_vue26.createCommentVNode)("v-if", true), (0, import_vue26.createElementVNode)("div", {
    class: "popup-body",
    "aria-busy": $setup.ui.loading && !$setup.ui.failed
  }, [(0, import_vue26.createVNode)($setup["PopupLayout"], {
    nodes: $setup.body,
    popup: $setup.popup
  }, null, 8, ["nodes", "popup"]), $setup.ui.failed ? ((0, import_vue26.openBlock)(), (0, import_vue26.createElementBlock)("div", _hoisted_45, [(0, import_vue26.createTextVNode)(
    (0, import_vue26.toDisplayString)($setup.popupString("previewFailed")) + " ",
    1
    /* TEXT */
  ), (0, import_vue26.createVNode)($setup["CdxButton"], {
    size: "small",
    weight: "quiet",
    action: "progressive",
    onClick: _cache[1] || (_cache[1] = ($event) => {
      var _$setup$popup$retry, _$setup$popup;
      return (_$setup$popup$retry = (_$setup$popup = $setup.popup).retry) === null || _$setup$popup$retry === void 0 ? void 0 : _$setup$popup$retry.call(_$setup$popup);
    })
  }, {
    default: (0, import_vue26.withCtx)(() => [(0, import_vue26.createTextVNode)(
      (0, import_vue26.toDisplayString)($setup.popupString("retryPreview")),
      1
      /* TEXT */
    )]),
    _: 1
    /* STABLE */
  })])) : $setup.ui.missing ? ((0, import_vue26.openBlock)(), (0, import_vue26.createElementBlock)("div", _hoisted_53, [(0, import_vue26.createTextVNode)(
    (0, import_vue26.toDisplayString)($setup.popupString("missingPage")) + " ",
    1
    /* TEXT */
  ), (0, import_vue26.createElementVNode)("a", {
    href: $setup.createUrl,
    "data-nopopup": "1"
  }, (0, import_vue26.toDisplayString)($setup.popupString("createPage")), 9, _hoisted_62)])) : $setup.ui.loading && !((_$setup$ui$preview = $setup.ui.preview) !== null && _$setup$ui$preview !== void 0 && _$setup$ui$preview.length) ? ((0, import_vue26.openBlock)(), (0, import_vue26.createElementBlock)(
    "div",
    _hoisted_72,
    (0, import_vue26.toDisplayString)($setup.popupString("loadingPreview")),
    1
    /* TEXT */
  )) : (0, import_vue26.createCommentVNode)("v-if", true), $setup.ui.modern && $setup.preferences.statistics && $setup.ui.htmlData ? ((0, import_vue26.openBlock)(), (0, import_vue26.createBlock)($setup["PopupSection"], {
    key: 3,
    name: "popupData",
    popup: $setup.popup
  }, null, 8, ["popup"])) : (0, import_vue26.createCommentVNode)("v-if", true)], 8, _hoisted_35)], 42, _hoisted_17);
}
//! src/Navigation_popups/modules/PopupApp.vue
PopupApp_default.render = render8;
PopupApp_default.__file = "src\\Navigation_popups\\modules\\PopupApp.vue";
PopupApp_default.__scopeId = "data-v-407cf73c";
var PopupApp_default2 = PopupApp_default;
//! src/Navigation_popups/modules/navpopup.ts
var Mousetracker = class Mousetracker2 {
  constructor() {
    _defineProperty(this, "loopDelay", void 0);
    _defineProperty(this, "timer", void 0);
    _defineProperty(this, "active", void 0);
    _defineProperty(this, "dirty", void 0);
    _defineProperty(this, "hooks", void 0);
    _defineProperty(this, "x", void 0);
    _defineProperty(this, "y", void 0);
    _defineProperty(this, "lastHook_x", void 0);
    _defineProperty(this, "lastHook_y", void 0);
    _defineProperty(this, "savedListener", void 0);
    this.loopDelay = 400;
    this.timer = null;
    this.active = false;
    this.dirty = true;
    this.hooks = [];
  }
  /**
   * Adds a hook, to be called when we get events.
   *
   * @param {Function} f A function which is called as
   * <code>f(x,y)</code>. It should return <code>true</code> when it
   * wants to be removed, and <code>false</code> otherwise.
   */
  addHook(f) {
    this.hooks.push(f);
  }
  /**
   * Runs hooks, passing them the x
   * and y coords of the mouse.  Hook functions that return true are
   * passed to {@source Mousetracker#removeHooks} for removal.
   *
   * @private
   */
  runHooks() {
    if (!this.hooks || this.hooks.length === 0) {
      return;
    }
    let remove = false;
    const removeObj = {};
    const {
      x
    } = this;
    const {
      y
    } = this;
    const len = this.hooks.length;
    for (let i = 0; i < len; ++i) {
      if (this.hooks[i](x, y) === true) {
        remove = true;
        removeObj[i] = true;
      }
    }
    if (remove) {
      this.removeHooks(removeObj);
    }
  }
  /**
   * Removes hooks.
   *
   * @private
   * @param {Object} removeObj An object whose keys are the index
   * numbers of functions for removal, with values that evaluate to true
   */
  removeHooks(removeObj) {
    const newHooks = [];
    const len = this.hooks.length;
    for (let i = 0; i < len; ++i) {
      if (!removeObj[i]) {
        newHooks.push(this.hooks[i]);
      }
    }
    this.hooks = newHooks;
  }
  /**
   * Event listener for mouse wiggles.
   * We simply grab the event, set x and y and run the hooks.
   * This makes the cpu all hot and bothered :-(
   *
   * @private
   * @param {Event} e Mousemove event
   */
  track(e) {
    if (e) {
      this.setPosition(e.pageX, e.pageY);
    }
  }
  /**
   * Sets the x and y coordinates stored and takes appropriate action,
   * running hooks as appropriate.
   *
   * @param {Integer} x, y Screen coordinates to set
   * @param {number} x
   * @param {number} y
   */
  setPosition(x, y) {
    this.x = x;
    this.y = y;
    if (this.dirty || this.hooks.length === 0) {
      this.dirty = false;
      return;
    }
    if (typeof this.lastHook_x !== "number") {
      this.lastHook_x = -100;
      this.lastHook_y = -100;
    }
    let diff = (this.lastHook_x - x) * (this.lastHook_y - y);
    diff = diff >= 0 ? diff : -diff;
    if (diff > 1) {
      this.lastHook_x = x;
      this.lastHook_y = y;
      if (this.dirty) {
        this.dirty = false;
      } else {
        this.runHooks();
      }
    }
  }
  /**
   * Sets things in motion, unless they are already that is, registering an event listener on
   * <code>document.onmousemove</code>. A half-hearted attempt is made to preserve the old event
   * listener if there is one.
   */
  enable() {
    if (this.active) {
      return;
    }
    this.active = true;
    this.savedListener = document.onmousemove;
    const self = this;
    document.onmousemove = (e) => {
      self.track(e);
    };
    if (this.loopDelay) {
      this.timer = setInterval(() => {
        self.runHooks();
      }, this.loopDelay);
    }
  }
  /**
   * Disables the tracker, removing the event listener.
   */
  disable() {
    if (!this.active) {
      return;
    }
    if (typeof this.savedListener === "function") {
      document.onmousemove = this.savedListener;
    } else {
      document.onmousemove = null;
    }
    if (this.timer) {
      clearInterval(this.timer);
    }
    this.active = false;
  }
};
var Navpopup = (_Navpopup2 = class _Navpopup {
  constructor() {
    _defineProperty(this, "uid", void 0);
    _defineProperty(this, "visible", void 0);
    _defineProperty(this, "noshow", void 0);
    _defineProperty(this, "hooks", void 0);
    _defineProperty(this, "hookIds", void 0);
    _defineProperty(this, "downloads", void 0);
    _defineProperty(this, "pending", void 0);
    _defineProperty(this, "fuzz", void 0);
    _defineProperty(this, "constrained", void 0);
    _defineProperty(this, "width", void 0);
    _defineProperty(this, "height", void 0);
    _defineProperty(this, "mainDiv", void 0);
    _defineProperty(this, "ui", void 0);
    _defineProperty(this, "app", void 0);
    _defineProperty(this, "left", void 0);
    _defineProperty(this, "top", void 0);
    _defineProperty(this, "anchorY", null);
    _defineProperty(this, "observer", void 0);
    _defineProperty(this, "retry", void 0);
    _defineProperty(this, "stable_x", void 0);
    _defineProperty(this, "stable_y", void 0);
    _defineProperty(this, "showSoonStableTimer", void 0);
    _defineProperty(this, "className", void 0);
    _defineProperty(this, "idNumber", void 0);
    _defineProperty(this, "delay", void 0);
    _defineProperty(this, "hasPopupMenu", void 0);
    _defineProperty(this, "parentAnchor", void 0);
    _defineProperty(this, "parentPopup", void 0);
    _defineProperty(this, "article", void 0);
    _defineProperty(this, "redir", void 0);
    _defineProperty(this, "originalArticle", void 0);
    _defineProperty(this, "redirTarget", void 0);
    _defineProperty(this, "mouseLeavingTime", void 0);
    _defineProperty(this, "stopPopupTimer", void 0);
    _defineProperty(this, "diffData", void 0);
    _defineProperty(this, "fitViewport", () => {
      var _this$ui$preview, _this$left, _this$top;
      if (!this.visible || !this.constrained) {
        return;
      }
      const wide = (_this$ui$preview = this.ui.preview) === null || _this$ui$preview === void 0 ? void 0 : _this$ui$preview.some(({
        kind
      }) => kind === "history" || kind === "diff");
      const width = getValueOf(wide ? "popupWideWidth" : "popupMaxWidth");
      const {
        clientWidth,
        clientHeight
      } = document.documentElement;
      const margin = 8;
      const {
        style
      } = this.mainDiv;
      style.width = `${Math.min(Number(width) || 408, clientWidth - 2 * margin)}px`;
      const originX = this.ui.pinned ? 0 : window.scrollX;
      const originY = this.ui.pinned ? 0 : window.scrollY;
      const anchor = this.anchorY === null ? null : this.anchorY - originY;
      const above = anchor !== null && anchor > clientHeight / 2;
      const space = anchor === null ? clientHeight : above ? anchor : clientHeight - anchor;
      style.setProperty("--popup-space", `${Math.floor(space - margin - 6)}px`);
      this.updateDimensions();
      const x = ((_this$left = this.left) !== null && _this$left !== void 0 ? _this$left : originX) - originX;
      const y = anchor === null ? ((_this$top = this.top) !== null && _this$top !== void 0 ? _this$top : originY) - originY : above ? anchor - this.height - 4 : anchor + 4;
      this.reposition(originX + Math.max(margin, Math.min(x, clientWidth - this.width - margin)), originY + Math.max(margin, Math.min(y, clientHeight - this.height - margin)), true);
    });
    this.uid = _Navpopup.uid++;
    this.visible = false;
    this.noshow = false;
    this.hooks = {
      create: [],
      unhide: [],
      hide: []
    };
    this.hookIds = {};
    this.downloads = [];
    this.pending = null;
    this.fuzz = 5;
    this.constrained = true;
    this.width = 0;
    this.height = 0;
    this.mainDiv = null;
    this.ui = createPopupState();
    this.app = null;
    this.createMainDiv();
  }
  /**
   * Retrieves the {@source #visible} attribute, indicating whether the popup is currently visible.
   *
   * @type boolean
   */
  isVisible() {
    return this.visible;
  }
  /**
   * Repositions popup using CSS style.
   *
   * @private
   * @param {integer} x x-coordinate (px)
   * @param {integer} y y-coordinate (px)
   * @param {boolean} noLimitHor Skip viewport adjustment for final coordinates.
   */
  reposition(x, y, noLimitHor) {
    log(`reposition(${x},${y},${noLimitHor})`);
    if (x !== void 0 && x !== null) {
      this.left = x;
    }
    if (y !== void 0 && y !== null) {
      this.top = y;
    }
    if (this.left !== void 0 && this.top !== void 0) {
      this.mainDiv.style.left = `${this.left}px`;
      this.mainDiv.style.top = `${this.top}px`;
    }
    if (!noLimitHor) {
      this.fitViewport();
    }
  }
  togglePin() {
    const {
      left,
      top
    } = this.mainDiv.getBoundingClientRect();
    this.anchorY = null;
    this.ui.pinned = !this.ui.pinned;
    this.mainDiv.style.position = this.ui.pinned ? "fixed" : "absolute";
    this.reposition(left + (this.ui.pinned ? 0 : window.scrollX), top + (this.ui.pinned ? 0 : window.scrollY));
    this.raise();
  }
  previewFailed() {
    this.ui.loading = false;
    this.ui.failed = true;
    const urls = new Set(this.downloads.map(({
      url
    }) => url));
    pg.cache.pages = pg.cache.pages.filter(({
      url
    }) => !urls.has(url));
  }
  /**
   * Brings popup to the top of the z-order.
   * We increment the {@source #highest} property of the contructor here.
   *
   * @private
   */
  raise() {
    this.mainDiv.style.zIndex = `${_Navpopup.highest + 1}`;
    ++_Navpopup.highest;
  }
  /**
   * Shows the popup provided {@source #noshow} is not true.
   * Updates the position, brings the popup to the top of the z-order and unhides it.
   */
  show() {
    if (this.noshow) {
      return;
    }
    this.reposition();
    this.raise();
    this.unhide();
  }
  /**
   * Checks to see if the mouse pointer has
   * stabilised (checking every <code>time</code>/2 milliseconds) and runs the
   * {@source #show} method if it has.
   *
   * @param {integer} time The minimum time (ms) before the popup may be shown.
   */
  showSoonIfStable(time) {
    log(`showSoonIfStable, time=${time}`);
    if (this.visible) {
      return;
    }
    this.noshow = false;
    this.stable_x = -1e4;
    this.stable_y = -1e4;
    const stableShow = () => {
      log("stableShow called");
      const new_x = _Navpopup.tracker.x;
      const new_y = _Navpopup.tracker.y;
      const dx = self.stable_x - new_x;
      const dy = self.stable_y - new_y;
      const fuzz2 = 0;
      if (dx * dx <= fuzz2 && dy * dy <= fuzz2) {
        log("mouse is stable");
        clearInterval(self.showSoonStableTimer);
        self.anchorY = new_y;
        self.reposition(new_x + 2, new_y);
        self.show();
        return;
      }
      self.stable_x = new_x;
      self.stable_y = new_y;
    };
    const self = this;
    this.showSoonStableTimer = setInterval(stableShow, time / 2);
  }
  /**
   * Sets the {@source #noshow} flag and hides the popup. This should be called
   * when the mouse leaves the link before
   * (or after) it's actually been displayed.
   */
  banish() {
    log("banish called");
    this.noshow = true;
    if (this.showSoonStableTimer) {
      log("clearing showSoonStableTimer");
      clearInterval(this.showSoonStableTimer);
    }
    this.hide();
  }
  /**
   * Runs hooks added with {@source #addHook}.
   *
   * @private
   * @param {string} key Key name of the {@source #hooks} array - one of 'create', 'unhide', 'hide'
   * @param {string} when Controls exactly when the hook is run: either 'before' or 'after'
   */
  runHooks(key, when) {
    if (!this.hooks[key]) {
      return;
    }
    const keyHooks = this.hooks[key];
    const len = keyHooks.length;
    for (let i = 0; i < len; ++i) {
      const entry = keyHooks[i];
      if (entry && entry.when === when && Reflect.apply(entry.hook, this, [])) {
        if (entry.hookId) {
          delete this.hookIds[entry.hookId];
        }
        keyHooks[i] = null;
      }
    }
  }
  /**
   * Adds a hook to the popup. Hook functions are run with <code>this</code> set to refer to the
   * Navpopup instance, and no arguments.
   *
   * @param {Function} hook The hook function. Functions that return true are deleted.
   * @param {string} key Key name of the {@source #hooks} array - one of 'create', 'unhide', 'hide'
   * @param {string} when Controls exactly when the hook is run: either 'before' or 'after'
   * @param {string} uid A truthy string identifying the hook function; if it matches another hook
   * in this position, it won't be added again.
   */
  addHook(hook, key, when, uid) {
    when || (when = "after");
    if (!this.hooks[key]) {
      return;
    }
    let hookId;
    if (uid) {
      hookId = [key, when, uid].join("|");
      if (this.hookIds[hookId]) {
        return;
      }
      this.hookIds[hookId] = true;
    }
    this.hooks[key].push({
      hook,
      when,
      hookId
    });
  }
  /**
   * Creates the main DIV element, which contains all the actual popup content.
   * Runs hooks with key 'create'.
   *
   * @private
   */
  createMainDiv() {
    var _this$className;
    if (this.mainDiv) {
      return;
    }
    this.runHooks("create", "before");
    const mainDiv = document.createElement("div");
    mainDiv.className = (_this$className = this.className) !== null && _this$className !== void 0 ? _this$className : "navpopup_maindiv";
    mainDiv.id = mainDiv.className + this.uid;
    mainDiv.style.position = "absolute";
    mainDiv.setAttribute("role", "region");
    mainDiv.style.display = "none";
    mainDiv.className = "navpopup";
    mainDiv.navpopup = this;
    this.mainDiv = mainDiv;
    document.querySelector("body").append(mainDiv);
    this.app = (0, import_vue27.createApp)(PopupApp_default2, {
      popup: this
    });
    this.app.mount(mainDiv);
    this.runHooks("create", "after");
  }
  /**
   * Calls the {@source #raise} method.
   *
   * @private
   */
  onclickListener() {
    this.raise();
  }
  /**
   * Makes the popup draggable, using a {@source Drag} object.
   *
   * @param {string} handleName
   * @private
   */
  makeDraggable(handleName) {
    if (!this.mainDiv) {
      this.createMainDiv();
    }
    const drag = new Drag();
    if (!handleName) {
      drag.startCondition = (e) => {
        try {
          if (!e.shiftKey) {
            return false;
          }
        } catch {
          return false;
        }
        return true;
      };
    }
    let dragHandle;
    if (handleName) {
      dragHandle = document.getElementById(`${handleName}`);
    }
    dragHandle || (dragHandle = this.mainDiv);
    const self = this;
    drag.endHook = (x, y) => {
      _Navpopup.tracker.dirty = true;
      self.anchorY = null;
      self.reposition(x, y);
    };
    drag.init(dragHandle, this.mainDiv);
  }
  /**
   * Hides the popup using CSS. Runs hooks with key 'hide'.
   * Sets {@source #visible} appropriately.
   * {@source #banish} should be called externally instead of this method.
   *
   * @private
   */
  hide() {
    this.runHooks("hide", "before");
    this.abortDownloads();
    if (this.visible !== void 0 && this.visible) {
      var _this$observer;
      window.removeEventListener("resize", this.fitViewport);
      (_this$observer = this.observer) === null || _this$observer === void 0 || _this$observer.disconnect();
      this.mainDiv.dispatchEvent(new Event("popup-hide"));
      this.mainDiv.style.display = "none";
      this.mainDiv.style.position = "absolute";
      this.ui.pinned = false;
      this.visible = false;
    }
    this.runHooks("hide", "after");
  }
  /**
   * Shows the popup using CSS. Runs hooks with key 'unhide'.
   * Sets {@source #visible} appropriately.   {@source #show} should be called externally instead of this method.
   *
   * @private
   */
  unhide() {
    this.runHooks("unhide", "before");
    if (this.visible !== void 0 && !this.visible) {
      this.mainDiv.style.display = "block";
      this.visible = true;
      this.fitViewport();
      window.addEventListener("resize", this.fitViewport);
      if (typeof ResizeObserver !== "undefined") {
        var _this$observer2;
        (_this$observer2 = this.observer) !== null && _this$observer2 !== void 0 ? _this$observer2 : this.observer = new ResizeObserver(this.fitViewport);
        this.observer.observe(this.mainDiv);
      }
    }
    this.runHooks("unhide", "after");
  }
  /**
   * Updates the {@source #width} and {@source #height} attributes with the CSS properties.
   *
   * @private
   */
  updateDimensions() {
    this.width = this.mainDiv.offsetWidth;
    this.height = this.mainDiv.offsetHeight;
  }
  /**
   * Checks if the point (x,y) is within {@source #fuzz} of the
   * {@source #mainDiv}.
   *
   * @param {integer} x x-coordinate (px)
   * @param {integer} y y-coordinate (px)
   * @type boolean
   */
  isWithin(x, y, fuzzArg) {
    if (!this.visible) {
      return false;
    }
    this.updateDimensions();
    const fuzz = fuzzArg || 0;
    return x + fuzz >= this.left && x - fuzz <= this.left + this.width && y + fuzz >= this.top && y - fuzz <= this.top + this.height;
  }
  /**
   * Adds a download to {@source #downloads}.
   *
   * @param {Downloader} download
   */
  addDownload(download) {
    if (!download) {
      return;
    }
    this.downloads.push(download);
  }
  /**
   * Aborts the downloads listed in {@source #downloads}.
   *
   * @see Downloader#abort
   */
  abortDownloads() {
    for (const d of this.downloads) {
      if (d && d.abort) {
        d.abort();
      }
    }
    this.downloads = [];
  }
  /**
   * Unmounts the Vue app and removes the popup DOM node (used when purging popups).
   */
  destroy() {
    this.banish();
    const app = this.app;
    const mainDiv = this.mainDiv;
    this.app = null;
    queueMicrotask(() => {
      if (app) {
        app.unmount();
      }
      mainDiv === null || mainDiv === void 0 || mainDiv.remove();
    });
  }
}, _defineProperty(_Navpopup2, "uid", 0), _defineProperty(_Navpopup2, "highest", 1e3), _defineProperty(_Navpopup2, "tracker", new Mousetracker()), _Navpopup2);
//! src/Navigation_popups/modules/lazy.ts
var lazyPromise = null;
var loadLazy = async () => {
  const moduleName = "ext.gadget.Navigation_popupsLazy";
  const require2 = await mw.loader.using(moduleName);
  return require2(moduleName);
};
var withLazy = async (callback, owner) => {
  try {
    lazyPromise !== null && lazyPromise !== void 0 ? lazyPromise : lazyPromise = loadLazy();
    callback(await lazyPromise);
  } catch (error) {
    lazyPromise = null;
    owner === null || owner === void 0 || owner.previewFailed();
    errlog(`Failed to load Navigation_popupsLazy: ${String(error)}`);
  }
};
var loadAPIPreview = (...args) => {
  args[2].ui.loading = true;
  void withLazy((api2) => {
    api2.loadAPIPreview(...args);
  }, args[2]);
};
var loadDiff = (...args) => {
  args[3].ui.loading = true;
  void withLazy((api2) => {
    api2.loadDiff(...args);
  }, args[3]);
};
var doSelectionPopup = () => {
  void withLazy((api2) => {
    api2.doSelectionPopup();
  });
};
var autoEdit = () => {
  void withLazy((api2) => {
    api2.autoEdit();
  });
};
//! src/Navigation_popups/modules/shortcutkeys.ts
var lastPopupLinkSelected = null;
var popupHandleKeypress = function popupHandleKeypress2(evt) {
  const keyCode = evt.keyCode;
  if (!keyCode || !pg.current.link || !pg.current.link.navpopup) {
    return;
  }
  if (keyCode === 27) {
    killPopup.call(void 0);
    return false;
  }
  const letter = String.fromCodePoint(keyCode);
  const links = pg.current.link.navpopup.mainDiv.querySelectorAll("a");
  let startLink = 0;
  let i;
  let j;
  if (lastPopupLinkSelected) {
    for (const [i2, link] of Object.entries(links)) {
      if (link === lastPopupLinkSelected) {
        startLink = Number(i2);
      }
    }
  }
  for (j = 0; j < links.length; ++j) {
    i = (startLink + j + 1) % links.length;
    if (links[i].getAttribute("data-popupkey") === letter) {
      if (evt && evt.preventDefault) {
        evt.preventDefault();
      }
      links[i].focus();
      lastPopupLinkSelected = links[i];
      return false;
    }
  }
  if (document.oldPopupOnkeypress) {
    return document.oldPopupOnkeypress(evt);
  }
  return true;
};
var addPopupShortcuts = () => {
  if (document.onkeypress !== popupHandleKeypress) {
    document.oldPopupOnkeypress = document.onkeypress;
  }
  document.onkeypress = popupHandleKeypress;
};
var rmPopupShortcuts = () => {
  var _document$oldPopupOnk;
  lastPopupLinkSelected = null;
  if (document.oldPopupOnkeypress && document.oldPopupOnkeypress === popupHandleKeypress) {
    document.onkeypress = null;
    return;
  }
  document.onkeypress = (_document$oldPopupOnk = document.oldPopupOnkeypress) !== null && _document$oldPopupOnk !== void 0 ? _document$oldPopupOnk : null;
};
//! src/Navigation_popups/modules/downloader.ts
var Downloader = class Downloader2 {
  constructor(url) {
    _defineProperty(this, "http", void 0);
    _defineProperty(this, "url", void 0);
    _defineProperty(this, "id", null);
    _defineProperty(this, "lastModified", void 0);
    _defineProperty(this, "callbackFunction", null);
    _defineProperty(this, "onFailure", null);
    _defineProperty(this, "aborted", false);
    _defineProperty(this, "method", "GET");
    _defineProperty(this, "async", true);
    _defineProperty(this, "data", void 0);
    _defineProperty(this, "owner", void 0);
    this.http = new XMLHttpRequest();
    this.url = url;
    this.id = null;
    this.lastModified = null;
    this.callbackFunction = null;
    this.onFailure = null;
    this.aborted = false;
    this.method = "GET";
    this.async = true;
  }
  /**
   * Submits the http request.
   *
   * @param {*} x
   */
  send(x) {
    if (!this.http) {
      return null;
    }
    return this.http.send(x);
  }
  /* Aborts the download, setting the <code>aborted</code> field to true. */
  abort() {
    if (!this.http) {
      return null;
    }
    this.aborted = true;
    return this.http.abort();
  }
  /** Returns the downloaded data. */
  getData() {
    if (!this.http) {
      return null;
    }
    return this.http.responseText;
  }
  /** Prepares the download. */
  setTarget() {
    if (!this.http) {
      return;
    }
    this.http.open(this.method, this.url, this.async);
    this.http.setRequestHeader("Api-User-Agent", pg.api.userAgent);
  }
  /** Gets the state of the download. */
  getReadyState() {
    if (!this.http) {
      return null;
    }
    return this.http.readyState;
  }
  /**
   * Starts the download.
   * Note that setTarget {@source Downloader#setTarget} must be run first
   */
  start() {
    if (!this.http) {
      return;
    }
    const self = this;
    pg.misc.downloadsInProgress[this.id] = self;
    this.http.send(null);
  }
  /**
   * Gets the 'Last-Modified' date from the download headers.
   * Should be run after the download completes.
   * Returns <code>null</code> on failure.
   *
   * @return {Date}
   */
  getLastModifiedDate() {
    if (!this.http) {
      return null;
    }
    let lastmod;
    try {
      lastmod = this.http.getResponseHeader("Last-Modified");
    } catch {
    }
    if (lastmod) {
      return new Date(lastmod);
    }
    return null;
  }
  /**
   * Sets the callback function.
   *
   * @param {Function} f callback function, called as <code>f(this)</code> on success
   */
  setCallback(f) {
    if (!this.http) {
      return;
    }
    this.http.onreadystatechange = f;
  }
  getStatus() {
    if (!this.http) {
      return null;
    }
    return this.http.status;
  }
};
new Downloader();
pg.misc.downloadsInProgress = {};
var newDownload = function newDownload2(url, id, callback, onfailure) {
  const d = new Downloader(url);
  if (!d.http) {
    return "ohdear";
  }
  d.id = id !== null && id !== void 0 ? id : null;
  d.setTarget();
  onfailure || (onfailure = 2);
  const f = function f2() {
    if (d.getReadyState() === 4) {
      if (d.id !== null && pg.misc.downloadsInProgress[d.id] === d) {
        delete pg.misc.downloadsInProgress[d.id];
      }
      if (d.aborted) {
        return;
      }
      try {
        if (d.getStatus() === 200) {
          var _d$getData;
          d.data = (_d$getData = d.getData()) !== null && _d$getData !== void 0 ? _d$getData : void 0;
          d.lastModified = d.getLastModifiedDate();
          callback === null || callback === void 0 || callback(d);
        } else if (d.owner) {
          d.owner.previewFailed();
        } else if (typeof onfailure === "number") {
          if (onfailure > 0) {
            newDownload2(url, id, callback, onfailure - 1);
          }
        } else if (typeof onfailure === "function") {
          onfailure(d, url, id !== null && id !== void 0 ? id : null, callback);
        }
      } catch {
        var _d$owner;
        (_d$owner = d.owner) === null || _d$owner === void 0 || _d$owner.previewFailed();
      }
    }
  };
  d.setCallback(f);
  return d;
};
var fakeDownload = (url, id, callback, data, lastModified, owner) => {
  const d = newDownload(url, void 0, callback);
  d.owner = owner;
  d.id = id !== null && id !== void 0 ? id : null;
  d.data = data;
  d.lastModified = lastModified;
  return callback(d);
};
var startDownload = (url, id, callback) => {
  const d = newDownload(url, id, callback);
  if (typeof d === "string") {
    return d;
  }
  d.start();
  return d;
};
var abortAllDownloads = () => {
  for (const x in pg.misc.downloadsInProgress) {
    if (!Object.hasOwn(pg.misc.downloadsInProgress, x)) {
      continue;
    }
    try {
      pg.misc.downloadsInProgress[x].aborted = true;
      pg.misc.downloadsInProgress[x].abort();
      delete pg.misc.downloadsInProgress[x];
    } catch {
    }
  }
};
//! src/Navigation_popups/modules/getpage.ts
var getPageWithCaching = (url, onComplete, owner) => {
  log(`getPageWithCaching, url=${url}`);
  const i = findInPageCache(url);
  let d;
  if (i > -1) {
    fakeDownload(url, owner.idNumber, onComplete, pg.cache.pages[i].data, pg.cache.pages[i].lastModified, owner);
  } else {
    d = getPage(url, onComplete, owner);
    if (d && owner && owner.addDownload) {
      const download = d;
      owner.addDownload(download);
      download.owner = owner;
    }
  }
};
var getPage = (url, onComplete, owner) => {
  log("getPage");
  const callback = (d) => {
    if (!d.aborted) {
      addPageToCache(d);
      onComplete(d);
    }
  };
  return startDownload(url, owner.idNumber, callback);
};
var findInPageCache = (url) => {
  for (let i = 0; i < pg.cache.pages.length; ++i) {
    if (url === pg.cache.pages[i].url) {
      return i;
    }
  }
  return -1;
};
var addPageToCache = (download) => {
  log(`addPageToCache ${download.url}`);
  const page = {
    url: download.url,
    data: download.data,
    lastModified: download.lastModified
  };
  return pg.cache.pages.push(page);
};
//! src/Navigation_popups/modules/images.ts
var loadImage = (image, navpop) => {
  if (typeof image.stripNamespace !== "function") {
    void mw.notify("loadImages bad", {
      tag: "popups",
      type: "error"
    });
  }
  if (!getValueOf("popupImages")) {
    return;
  }
  if (!isValidImageName(image.toString())) {
    return false;
  }
  const art = image.urlString();
  let url = `${pg.wiki.apiwikibase}?format=json&formatversion=2&action=query`;
  url += `&prop=imageinfo&iiprop=url|mime&iiurlwidth=${getValueOf("popupImageSizeLarge")}`;
  url += `&titles=${art}`;
  pendingNavpopTask(navpop);
  const callback = (d) => {
    completedNavpopTask(navpop);
    popupsInsertImage(navpop, d);
  };
  const go = () => {
    getPageWithCaching(url, callback, navpop);
    return true;
  };
  if (navpop.visible || !getValueOf("popupLazyDownloads")) {
    go();
  } else {
    navpop.addHook(go, "unhide", "after", "DOWNLOAD_IMAGE_QUERY_DATA");
  }
  return false;
};
var popupsInsertImage = (navpop, download) => {
  log("popupsInsertImage");
  let imageinfo;
  try {
    const jsObj = getJsObj(download.data);
    const imagepage = anyChild(jsObj.query.pages);
    if (!imagepage || imagepage.imageinfo === void 0) {
      return;
    }
    [imageinfo] = imagepage.imageinfo;
  } catch {
    log("popupsInsertImage failed :(");
    return;
  }
  if (!imageinfo) {
    return;
  }
  let imageUrl = "";
  if (imageinfo.thumburl) {
    imageUrl = imageinfo.thumburl;
  } else if (imageinfo.mime && imageinfo.mime.indexOf("image") === 0 && imageinfo.url) {
    imageUrl = imageinfo.url;
    log("a thumb could not be found, using original image");
  } else {
    log("fullsize imagethumb, but not sure if it's an image");
  }
  if (!imageUrl) {
    return null;
  }
  const state = {
    url: imageUrl,
    width: Number(getValueOf("popupImageSize"))
  };
  const thumbAction = getValueOf("popupThumbAction");
  const isCurrentPageImage = navpop.article.namespaceId() === pg.nsImageId;
  state.title = navpop.article.toString();
  if (thumbAction === "imagepage" && !isCurrentPageImage) {
    if (imageinfo.descriptionurl) {
      state.href = imageinfo.descriptionurl;
    }
  } else {
    switch (thumbAction) {
      case "imagepage":
      case "sizetoggle":
        state.togglable = true;
        state.title = popupString("Toggle image size");
        break;
      case "linkfull":
        if (imageinfo.url) {
          state.href = imageinfo.url;
        }
        state.title = popupString("Open full-size image");
        break;
      default:
        break;
    }
  }
  navpop.ui.image = state;
  return null;
};
var getValidImageFromWikiText = (wikiText) => {
  let matched;
  let match;
  const t = removeMatchesUnless(wikiText, /(<!--[\S\s]*?-->)/, 1, /^<!--[^[]*popup/i);
  while ((match = pg.re.image.exec(t)) !== null) {
    const m = match[2] || match[6];
    if (m && isValidImageName(m)) {
      matched = m;
      break;
    }
  }
  pg.re.image.lastIndex = 0;
  if (!matched) {
    return null;
  }
  return `${mw.config.get("wgFormattedNamespaces")[pg.nsImageId]}:${upcaseFirst(matched)}`;
};
var removeMatchesUnless = (str, re1, parencount, re2) => {
  const split = str.split(re1);
  const c = parencount + 1;
  for (let i = 0; i < split.length; ++i) {
    if (i % c === 0 || re2.test(split[i])) {
      continue;
    }
    split[i] = "";
  }
  return split.join("");
};
//! src/Navigation_popups/modules/namespaces.ts
var setNamespaces = () => {
  pg.nsSpecialId = -1;
  pg.nsMainspaceId = 0;
  pg.nsImageId = 6;
  pg.nsUserId = 2;
  pg.nsUsertalkId = 3;
  pg.nsCategoryId = 14;
  pg.nsTemplateId = 10;
};
var setRedirs = () => {
  const r = "redirect";
  const R = "REDIRECT";
  const redirLists = {
    ar: [R, "تحويل"],
    be: [r, "перанакіраваньне"],
    bg: [r, "пренасочване", "виж"],
    bs: [r, "Preusmjeri", "preusmjeri", "PREUSMJERI"],
    bn: [R, "পুনর্নির্দেশ"],
    cs: [R, "PŘESMĚRUJ"],
    cy: [r, "ail-cyfeirio"],
    de: [R, "WEITERLEITUNG"],
    el: [R, "ΑΝΑΚΑΤΕΥΘΥΝΣΗ"],
    eo: [R, "ALIDIREKTU", "ALIDIREKTI"],
    es: [R, "REDIRECCIÓN"],
    et: [r, "suuna"],
    ga: [r, "athsheoladh"],
    gl: [r, "REDIRECCIÓN", "REDIRECIONAMENTO"],
    he: [R, "הפניה"],
    hu: [R, "ÁTIRÁNYÍTÁS"],
    is: [r, "tilvísun", "TILVÍSUN"],
    it: [R, "RINVIA", "Rinvia"],
    ja: [R, "転送"],
    mk: [r, "пренасочување", "види"],
    nds: [r, "wiederleiden"],
    "nds-nl": [R, "DEURVERWIEZING", "DUURVERWIEZING"],
    nl: [R, "DOORVERWIJZING"],
    nn: [r, "omdiriger"],
    pl: [R, "PATRZ", "PRZEKIERUJ", "TAM"],
    pt: [R, "redir"],
    ru: [R, "ПЕРЕНАПРАВЛЕНИЕ", "ПЕРЕНАПР"],
    sk: [r, "presmeruj"],
    sr: [r, "Преусмери", "преусмери", "ПРЕУСМЕРИ", "Preusmeri", "preusmeri", "PREUSMERI"],
    tt: [R, "yünältü", "перенаправление", "перенапр"],
    uk: [R, "ПЕРЕНАПРАВЛЕННЯ", "ПЕРЕНАПР"],
    vi: [r, "đổi"],
    yi: [R, "ווייטערפירן"],
    zh: [R, "重定向"]
    // no comma
  };
  const redirList = redirLists[pg.wiki.lang] || [r, R];
  pg.re.redirect = new RegExp(`^\\s*[#](${redirList.join("|")}).*?\\[{2}([^\\|\\]]*)(|[^\\]]*)?\\]{2}\\s*(.*)`, "i");
};
var setInterwiki = () => {
  pg.wiki.interwiki = null;
  pg.re.interwiki = /^$/;
};
var nsRe = (namespaceId) => {
  const imageNamespaceVariants = [];
  for (const [_localizedNamespaceLc, _namespaceId] of Object.entries(mw.config.get("wgNamespaceIds"))) {
    var _upcaseFirst2;
    if (_namespaceId !== namespaceId) {
      continue;
    }
    const localizedNamespaceLc = (_upcaseFirst2 = upcaseFirst(_localizedNamespaceLc)) !== null && _upcaseFirst2 !== void 0 ? _upcaseFirst2 : "";
    imageNamespaceVariants.push(mw.util.escapeRegExp(localizedNamespaceLc).split(" ").join("[ _]"), mw.util.escapeRegExp(encodeURI(localizedNamespaceLc)));
  }
  return `(?:${imageNamespaceVariants.join("|")})`;
};
var nsReImage = () => {
  return nsRe(pg.nsImageId);
};
//! src/Navigation_popups/modules/api.ts
var import_ext_gadget2 = require("ext.gadget.Util");
var api = (0, import_ext_gadget2.initMwApi)("Navigation popups/1.0");
//! src/Navigation_popups/modules/debug.ts
var setupDebugging = () => {
  if (window.popupDebug) {
    window.log = (x) => {
      console.log(x);
    };
    window.errlog = (x) => {
      console.error(`[Popups] ${x}`);
    };
    log("Initializing logger");
  } else {
    window.log = () => {
    };
    window.errlog = () => {
    };
  }
};
//! src/Navigation_popups/modules/init.ts
var setSiteInfo = () => {
  pg.wiki.hostname = location.hostname;
  pg.wiki.wikimedia = /(?:^|\.)(?:wiki(?:media|pedia|source|books|news|quote|versity|species|voyage|data)|wiktionary|mediawiki)\.org$/i.test(pg.wiki.hostname);
  pg.wiki.commons = pg.wiki.hostname;
  pg.wiki.lang = mw.config.get("wgContentLanguage");
  const port = location.port ? `:${location.port}` : "";
  pg.wiki.sitebase = pg.wiki.hostname + port;
};
var setUserInfo = () => {
  const params = {
    action: "query",
    list: "users",
    ususers: mw.config.get("wgUserName"),
    usprop: "rights"
  };
  pg.user.canReview = false;
  if (getValueOf("popupReview")) {
    getMwApi().get(params).done((data) => {
      const {
        rights
      } = data.query.users[0];
      pg.user.canReview = rights.includes("review");
    });
  }
};
var fetchSpecialPageNames = () => {
  const params = {
    action: "query",
    format: "json",
    formatversion: "2",
    meta: "siteinfo",
    siprop: "specialpagealiases",
    uselang: "content",
    // cache for an hour
    smaxage: 3600,
    maxage: 3600
  };
  return getMwApi().get(params).then((data) => {
    pg.wiki.specialpagealiases = data.query.specialpagealiases;
  });
};
var setTitleBase = () => {
  const protocol = window.popupLocalDebug ? "http:" : location.protocol;
  pg.wiki.articlePath = mw.config.get("wgArticlePath").replace(/\/\$1/, "");
  pg.wiki.botInterfacePath = mw.config.get("wgScript");
  pg.wiki.APIPath = `${mw.config.get("wgScriptPath")}/api.php`;
  const titletail = `${pg.wiki.botInterfacePath}?title=`;
  pg.wiki.titlebase = `${protocol}//${pg.wiki.sitebase}${titletail}`;
  pg.wiki.wikibase = `${protocol}//${pg.wiki.sitebase}${pg.wiki.botInterfacePath}`;
  pg.wiki.apiwikibase = `${protocol}//${pg.wiki.sitebase}${pg.wiki.APIPath}`;
  pg.wiki.articlebase = `${protocol}//${pg.wiki.sitebase}${pg.wiki.articlePath}`;
  pg.wiki.commonsbase = `${protocol}//${pg.wiki.commons}${pg.wiki.botInterfacePath}`;
  pg.wiki.apicommonsbase = `${protocol}//${pg.wiki.commons}${pg.wiki.APIPath}`;
  pg.re.basenames = new RegExp(`^(${map(literalizeRegex, [pg.wiki.titlebase, pg.wiki.articlebase]).join("|")})`);
};
var setMainRegex = () => {
  const reStart = "[^:]*://";
  let preTitles = `${literalizeRegex(mw.config.get("wgScriptPath"))}/(?:index[.]php|wiki[.]phtml)[?]title=`;
  preTitles += `|${literalizeRegex(`${pg.wiki.articlePath}/`)}`;
  const reEnd = `(${preTitles})([^&?#]*)[^#]*(?:#(.+))?`;
  pg.re.main = new RegExp(reStart + literalizeRegex(pg.wiki.sitebase) + reEnd);
};
var buildSpecialPageGroup = (specialPageObj) => {
  const variants = [];
  variants.push(mw.util.escapeRegExp(specialPageObj.realname), mw.util.escapeRegExp(encodeURI(specialPageObj.realname)));
  for (const alias of specialPageObj.aliases) {
    variants.push(mw.util.escapeRegExp(alias), mw.util.escapeRegExp(encodeURI(alias)));
  }
  return variants.join("|");
};
var setRegexps = () => {
  setMainRegex();
  const sp = nsRe(pg.nsSpecialId);
  pg.re.urlNoPopup = new RegExp(`((title=|/)${sp}(?:%3A|:)|section=[0-9]|^#$)`);
  for (const specialpage of pg.wiki.specialpagealiases) {
    switch (specialpage.realname) {
      case "Contributions":
        pg.re.contribs = new RegExp(`(title=|/)${sp}(?:%3A|:)(?:${buildSpecialPageGroup(specialpage)})(&target=|/|/${nsRe(pg.nsUserId)}:)(.*)`, "i");
        break;
      case "Diff":
        pg.re.specialdiff = new RegExp(`/${sp}(?:%3A|:)(?:${buildSpecialPageGroup(specialpage)})/([^?#]*)`, "i");
        break;
      case "Emailuser":
        pg.re.email = new RegExp(`(title=|/)${sp}(?:%3A|:)(?:${buildSpecialPageGroup(specialpage)})(&target=|/|/(?:${nsRe(pg.nsUserId)}:)?)(.*)`, "i");
        break;
      case "Whatlinkshere":
        pg.re.backlinks = new RegExp(`(title=|/)${sp}(?:%3A|:)(?:${buildSpecialPageGroup(specialpage)})(&target=|/)([^&]*)`, "i");
        break;
    }
  }
  const im = nsReImage();
  pg.re.image = new RegExp(`(^|\\[\\[)${im}: *([^|\\]]*[^|\\] ])${String.raw`([^0-9\]]*([0-9]+) *px)?|(?:\n *[|]?|[|]) *`}(${getValueOf("popupImageVarsRegexp")}) *= *(?:\\[\\[ *)?(?:${im}:)?${String.raw`([^|]*?)(?:\]\])? *[|]? *\n`}`, "img");
  pg.re.imageBracketCount = 6;
  pg.re.category = new RegExp(`\\[\\[${nsRe(pg.nsCategoryId)}: *([^|\\]]*[^|\\] ]) *`, "i");
  pg.re.categoryBracketCount = 1;
  pg.re.ipUser = /^(?::(?::|(?::[\dA-Fa-f]{1,4}){1,7})|[\dA-Fa-f]{1,4}(?::[\dA-Fa-f]{1,4}){0,6}::|[\dA-Fa-f]{1,4}(?::[\dA-Fa-f]{1,4}){7})|(((25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d))$/;
  pg.re.stub = new RegExp(getValueOf("popupStubRegexp"), "im");
  pg.re.disambig = new RegExp(getValueOf("popupDabRegexp"), "im");
  pg.re.oldid = /[&?]oldid=([^&]*)/;
  pg.re.diff = /[&?]diff=([^&]*)/;
};
var setupCache = () => {
  pg.cache.pages = [];
};
var setMisc = () => {
  pg.current.link = null;
  pg.current.links = [];
  pg.current.linksHash = {};
  setupCache();
  pg.timer.checkPopupPosition = null;
  pg.counter.loop = 0;
  pg.idNumber = 0;
  pg.misc.decodeExtras = [
    {
      from: "%2C",
      to: ","
    },
    {
      from: "_",
      to: " "
    },
    {
      from: "%24",
      to: "$"
    },
    {
      from: "%26",
      to: "&"
    }
    // no ,
  ];
};
var getMwApi = () => {
  if (!pg.api.client) {
    pg.api.userAgent = "Navigation popups/1.0";
    pg.api.client = api;
  }
  return pg.api.client;
};
var setupPopupsCompleted = false;
var setupPopups = function setupPopups2(callback) {
  if (setupPopupsCompleted) {
    if (typeof callback === "function") {
      callback();
    }
    return;
  }
  fetchSpecialPageNames().then(() => {
    setupDebugging();
    setSiteInfo();
    setTitleBase();
    setOptions();
    setUserInfo();
    setNamespaces();
    setInterwiki();
    setRegexps();
    setRedirs();
    setMisc();
    setupTooltips();
    log("In setupPopups(), just called setupTooltips()");
    Navpopup.tracker.enable();
    setupPopupsCompleted = true;
    if (typeof callback === "function") {
      callback();
    }
  });
};
//! src/Navigation_popups/modules/links.ts
var applyPopupShortcut = (link, key) => {
  if (!getValueOf("popupShortcutKeys")) {
    return link;
  }
  const keyLabel = key === " " ? popupString("spacebar") : key;
  return {
    ...link,
    shortcut: key,
    title: link.title ? `${link.title} [${keyLabel}]` : link.title
  };
};
var titledDiffLink = (l) => {
  return titledWikiLink({
    article: l.article,
    action: `${l.to}&oldid=${l.from}`,
    newWin: l.newWin,
    noPopup: l.noPopup,
    text: l.text,
    title: l.title,
    /* hack: no oldid here */
    actionName: "diff"
  });
};
var wikiLink = (l) => {
  if (!(typeof l.article === "object" && typeof l.action === "string" && typeof l.text === "string")) {
    return null;
  }
  if (l.oldid === void 0) {
    l.oldid = null;
  }
  const savedOldid = l.oldid;
  if (!/^(edit|view|revert)$/.test(l.action)) {
    l.oldid = null;
  }
  let hint = popupString(`${l.action}Hint`);
  const oldidData = [l.oldid, safeDecodeURI(String(l.article))];
  let revisionString = tprintf("revision %s of %s", oldidData);
  log(`revisionString=${revisionString}`);
  switch (l.action) {
    case "edit&section=new":
      hint = popupString("newSectionHint");
      break;
    case "edit&undo=":
      if (l.diff && l.diff !== "prev" && savedOldid) {
        l.action += `${l.diff}&undoafter=${savedOldid}`;
      } else if (savedOldid) {
        l.action += savedOldid;
      }
      hint = popupString("undoHint");
      break;
    case "revert": {
      const p = parseParams(pg.current.link.href);
      l.action = `edit&autoclick=wpSave&actoken=${autoClickToken()}&autoimpl=${popupString("autoedit_version")}&autosummary=${revertSummary(l.oldid, p.diff)}`;
      if (p.diff === "prev") {
        l.action += "&direction=prev";
        revisionString = tprintf("the revision prior to revision %s of %s", oldidData);
      }
      if (getValueOf("popupRevertSummaryPrompt")) {
        l.action += "&autosummaryprompt=true";
      }
      if (getValueOf("popupMinorReverts")) {
        l.action += "&autominor=true";
      }
      log(`revisionString is now ${revisionString}`);
      break;
    }
    case "markpatrolled":
      l.action = `markpatrolled&rcid=${l.rcid}`;
  }
  if (hint) {
    hint = l.oldid ? simplePrintf(hint, [revisionString]) : simplePrintf(hint, [safeDecodeURI(String(l.article))]);
  } else {
    hint = safeDecodeURI(`${l.article}&action=${l.action}`) + l.oldid ? `&oldid=${l.oldid}` : "";
  }
  return titledWikiLink({
    article: l.article,
    action: l.action,
    text: l.text,
    newWin: l.newWin,
    title: hint,
    oldid: l.oldid,
    noPopup: l.noPopup
  });
};
var revertSummary = (oldid, diff) => {
  let ret = "";
  ret = diff === "prev" ? getValueOf("popupQueriedRevertToPreviousSummary") : getValueOf("popupQueriedRevertSummary");
  return `${ret}&autorv=${oldid}`;
};
var titledWikiLink = (l) => {
  if (l.article === void 0 || l.action === void 0) {
    errlog("got undefined article or action in titledWikiLink");
    return null;
  }
  const base = pg.wiki.titlebase + l.article.urlString();
  let url = base;
  if (l.actionName === void 0 || !l.actionName) {
    l.actionName = "action";
  }
  if (l.action !== "view") {
    url = `${base}&${l.actionName}=${l.action}`;
  }
  if (l.oldid !== void 0 && l.oldid) {
    url += `&oldid=${l.oldid}`;
  }
  let cssClass = pg.misc.defaultNavlinkClassname;
  if (l.className !== void 0 && l.className) {
    cssClass = l.className;
  }
  return generalNavLink({
    url,
    newWin: l.newWin,
    title: l.title === void 0 ? null : l.title,
    text: l.text === void 0 ? null : l.text,
    className: cssClass,
    noPopup: l.noPopup
  });
};
pg.fn.getLastContrib = (wikipage, newWin) => {
  getHistoryInfo(wikipage, (x) => {
    processLastContribInfo(x, {
      page: wikipage,
      newWin
    });
  });
};
var processLastContribInfo = (info, stuff) => {
  if (!info.edits || info.edits.length === 0) {
    void mw.notify("Popups: an odd thing happened. Please retry.", {
      tag: "popups",
      type: "error"
    });
    return;
  }
  if (!info.firstNewEditor) {
    void mw.notify(tprintf("Only found one editor: %s made %s edits", [info.edits[0].editor, info.edits.length]), {
      tag: "popups",
      type: "error"
    });
    return;
  }
  const newUrl = `${pg.wiki.titlebase + new Title(stuff.page).urlString()}&diff=cur&oldid=${info.firstNewEditor.oldid}`;
  displayUrl(newUrl, stuff.newWin);
};
pg.fn.getDiffSinceMyEdit = (wikipage, newWin) => {
  getHistoryInfo(wikipage, (x) => {
    processDiffSinceMyEdit(x, {
      page: wikipage,
      newWin
    });
  });
};
var processDiffSinceMyEdit = (info, stuff) => {
  if (!info.edits || info.edits.length === 0) {
    void mw.notify("Popups: something fishy happened. Please try again.", {
      tag: "popups",
      type: "error"
    });
    return;
  }
  const friendlyName = stuff.page.split("_").join(" ");
  if (!info.myLastEdit) {
    void mw.notify(tprintf("Couldn't find an edit by %s\nin the last %s edits to\n%s", [info.userName, getValueOf("popupHistoryLimit"), friendlyName]), {
      tag: "popups",
      type: "error"
    });
    return;
  }
  if (info.myLastEdit.index === 0) {
    void mw.notify(tprintf("%s seems to be the last editor to the page %s", [info.userName, friendlyName]), {
      type: "error"
    });
    return;
  }
  const newUrl = `${pg.wiki.titlebase + new Title(stuff.page).urlString()}&diff=cur&oldid=${info.myLastEdit.oldid}`;
  displayUrl(newUrl, stuff.newWin);
};
var displayUrl = (url, newWin) => {
  if (newWin) {
    window.open(url);
  } else {
    document.location = url;
  }
};
pg.fn.purgePopups = () => {
  processAllPopups(true);
  setupCache();
  pg.option = {};
  abortAllDownloads();
};
var processAllPopups = (nullify, banish) => {
  for (let i = 0; pg.current.links && i < pg.current.links.length; ++i) {
    const link = pg.current.links[i];
    if (!link.navpopup) {
      continue;
    }
    const navpop = link.navpopup;
    if (nullify) {
      navpop.destroy();
      link.navpopup = null;
    } else if (banish) {
      navpop.banish();
    }
    link.simpleNoMore = false;
  }
};
pg.fn.disablePopups = () => {
  processAllPopups(false, true);
  setupTooltips(null, true);
};
pg.fn.togglePreviews = () => {
  processAllPopups(true, true);
  pg.option.simplePopups = !pg.option.simplePopups;
  abortAllDownloads();
};
var magicWatchLink = function magicWatchLink2(l) {
  const link = wikiLink(l);
  if (!link) {
    return null;
  }
  const title = l.article.toString(true);
  const action = this.id;
  return {
    ...link,
    action: () => {
      void pg.fn.modifyWatchlist(title, action !== null && action !== void 0 ? action : "");
    }
  };
};
pg.fn.modifyWatchlist = async (title, action) => {
  const reqData = {
    action: "watch",
    formatversion: "2",
    titles: title,
    uselang: mw.config.get("wgUserLanguage")
  };
  if (action === "unwatch") {
    reqData.unwatch = true;
  }
  const mwTitle = mw.Title.newFromText(title);
  let messageName;
  if (mwTitle && mwTitle.getNamespaceId() > 0 && mwTitle.getNamespaceId() % 2 === 1) {
    messageName = action === "watch" ? "addedwatchtext-talk" : "removedwatchtext-talk";
  } else {
    messageName = action === "watch" ? "addedwatchtext" : "removedwatchtext";
  }
  await getMwApi().postWithToken("watch", reqData);
  await getMwApi().loadMessagesIfMissing([messageName]);
  void mw.notify(mw.message(messageName, title), {
    tag: "popups"
  });
};
var magicHistoryLink = (l) => {
  let title = "";
  let action;
  const wikipage = l.article.toString(true);
  switch (l.id) {
    case "lastContrib":
      action = () => {
        pg.fn.getLastContrib(wikipage, l.newWin ? window : null);
      };
      title = popupString("lastContribHint");
      break;
    case "sinceMe":
      action = () => {
        pg.fn.getDiffSinceMyEdit(wikipage, l.newWin ? window : null);
      };
      title = popupString("sinceMeHint");
      break;
  }
  return generalNavLink({
    newWin: false,
    title,
    text: l.text,
    noPopup: l.noPopup,
    action
  });
};
var popupMenuLink = (l) => {
  const title = popupString(simplePrintf("%sHint", [l.id]));
  const actions = {
    togglePreviews: () => {
      pg.fn.togglePreviews();
    },
    disablePopups: () => {
      pg.fn.disablePopups();
    },
    purgePopups: () => {
      pg.fn.purgePopups();
    }
  };
  return generalNavLink({
    newWin: false,
    title,
    text: l.text,
    noPopup: l.noPopup,
    action: actions[l.id]
  });
};
var specialLink = (l) => {
  var _l$sep;
  if (l.specialpage === void 0 || !l.specialpage) {
    return null;
  }
  const base = `${pg.wiki.titlebase + mw.config.get("wgFormattedNamespaces")[pg.nsSpecialId]}:${l.specialpage}`;
  const sep = (_l$sep = l.sep) !== null && _l$sep !== void 0 ? _l$sep : "&target=";
  let article = l.article.urlString({
    keepSpaces: l.specialpage === "Search"
  });
  let hint = popupString(`${l.specialpage}Hint`);
  switch (l.specialpage) {
    case "Log":
      switch (sep) {
        case "&user=":
          hint = popupString("userLogHint");
          break;
        case "&type=block&page=":
          hint = popupString("blockLogHint");
          break;
        case "&page=":
          hint = popupString("pageLogHint");
          break;
        case "&type=protect&page=":
          hint = popupString("protectLogHint");
          break;
        case "&type=delete&page=":
          hint = popupString("deleteLogHint");
          break;
        default:
          log(`Unknown log type, sep=${sep}`);
          hint = "Missing hint (FIXME)";
      }
      break;
    case "PrefixIndex":
      article += "/";
      break;
  }
  hint = hint ? simplePrintf(hint, [safeDecodeURI(l.article.toString())]) : safeDecodeURI(`${l.specialpage}:${l.article}`);
  const url = base + sep + article;
  return generalNavLink({
    url,
    title: hint,
    text: l.text,
    newWin: l.newWin,
    noPopup: l.noPopup
  });
};
var generalLink = (l) => {
  var _l$text;
  let newWin = l.newWin;
  newWin !== null && newWin !== void 0 ? newWin : newWin = getValueOf("popupNewWindows");
  const model = {
    label: decodeEntities((_l$text = l.text) !== null && _l$text !== void 0 ? _l$text : ""),
    newWindow: Boolean(newWin),
    noPopup: Boolean(l.noPopup)
  };
  if (l.url) {
    model.href = l.url;
  }
  if (l.title) {
    model.title = l.title;
  }
  if (l.className) {
    model.className = l.className;
  }
  if (l.action) {
    model.action = l.action;
  }
  return model;
};
var changeLinkTargetLink = (x) => {
  if (x.newTarget) {
    log(`changeLinkTargetLink: newTarget=${x.newTarget}`);
  }
  if (x.oldTarget !== decodeURIComponent(x.oldTarget)) {
    log(`This might be an input problem: ${x.oldTarget}`);
  }
  const cA = mw.util.escapeRegExp(x.oldTarget);
  let chs = cA.charAt(0).toUpperCase();
  chs = `[${chs}${chs.toLowerCase()}]`;
  let currentArticleRegexBit = chs + cA.slice(1);
  currentArticleRegexBit = currentArticleRegexBit.split(/[ _]+|%20/g).join("(?:[_ ]+|%20)").split(String.raw`\(`).join(String.raw`(?:%28|\()`).split(String.raw`\)`).join(String.raw`(?:%29|\))`);
  currentArticleRegexBit = `\\s*(${currentArticleRegexBit}(?:#[^\\[\\|]*)?)\\s*`;
  const title = x.title || mw.config.get("wgPageName").split("_").join(" ");
  const lk = titledWikiLink({
    article: new Title(title),
    newWin: x.newWin,
    action: "edit",
    text: x.text,
    title: x.hint,
    className: "popup_change_title_link"
  });
  if (!(lk !== null && lk !== void 0 && lk.href)) {
    return null;
  }
  let cmd = "";
  if (x.newTarget) {
    const t = x.newTarget;
    const s = mw.util.escapeRegExp(x.newTarget);
    if (x.alsoChangeLabel) {
      cmd += `s~\\[\\[${currentArticleRegexBit}\\]\\]~[[${t}]]~g;`;
      cmd += `s~\\[\\[${currentArticleRegexBit}[|]~[[${t}|~g;`;
      cmd += `s~\\[\\[${s}\\|${s}\\]\\]~[[${t}]]~g`;
    } else {
      cmd += `s~\\[\\[${currentArticleRegexBit}\\]\\]~[[${t}|$1]]~g;`;
      cmd += `s~\\[\\[${currentArticleRegexBit}[|]~[[${t}|~g;`;
      cmd += `s~\\[\\[${s}\\|${s}\\]\\]~[[${t}]]~g`;
    }
  } else {
    cmd += `s~\\[\\[${currentArticleRegexBit}\\]\\]~$1~g;`;
    cmd += `s~\\[\\[${currentArticleRegexBit}[|](.*?)\\]\\]~$2~g`;
  }
  cmd = `autoedit=${encodeURIComponent(cmd)}`;
  cmd += `&autoclick=${encodeURIComponent(x.clickButton)}&actoken=${encodeURIComponent(autoClickToken())}`;
  cmd += x.minor === null ? "" : `&autominor=${encodeURIComponent(String(x.minor))}`;
  cmd += x.watch === null ? "" : `&autowatch=${encodeURIComponent(String(x.watch))}`;
  cmd += `&autosummary=${encodeURIComponent(x.summary)}`;
  cmd += `&autoimpl=${encodeURIComponent(popupString("autoedit_version"))}`;
  return {
    ...lk,
    href: `${lk.href}&${cmd}`
  };
};
var redirLink = (redirMatch, article) => {
  const nodes = [];
  if (getValueOf("popupAppendRedirNavLinks") && getValueOf("popupNavLinks")) {
    nodes.push({
      type: "hr"
    });
    if (getValueOf("popupFixRedirs")) {
      nodes.push({
        type: "text",
        text: popupString("Redirects to: (Fix ")
      });
      log(`redirLink: newTarget=${redirMatch}`);
      const targetLink = changeLinkTargetLink({
        newTarget: redirMatch,
        text: popupString("target"),
        hint: popupString("Fix this redirect, changing just the link target"),
        summary: simplePrintf(getValueOf("popupFixRedirsSummary"), [article.toString(), redirMatch]),
        oldTarget: article.toString(),
        clickButton: getValueOf("popupRedirAutoClick"),
        minor: true,
        watch: getValueOf("popupWatchRedirredPages")
      });
      if (targetLink) {
        nodes.push({
          type: "link",
          link: applyPopupShortcut(targetLink, "R")
        });
      }
      nodes.push({
        type: "text",
        text: popupString(" or ")
      });
      const targetLabelLink = changeLinkTargetLink({
        newTarget: redirMatch,
        text: popupString("target & label"),
        hint: popupString("Fix this redirect, changing the link target and label"),
        summary: simplePrintf(getValueOf("popupFixRedirsSummary"), [article.toString(), redirMatch]),
        oldTarget: article.toString(),
        clickButton: getValueOf("popupRedirAutoClick"),
        minor: true,
        watch: getValueOf("popupWatchRedirredPages"),
        alsoChangeLabel: true
      });
      if (targetLabelLink) {
        nodes.push({
          type: "link",
          link: applyPopupShortcut(targetLabelLink, "R")
        });
      }
      nodes.push({
        type: "text",
        text: popupString(")")
      });
    } else {
      nodes.push({
        type: "text",
        text: popupString("Redirects") + popupString(" to ")
      });
    }
    return nodes;
  }
  nodes.push({
    type: "break"
  });
  nodes.push({
    type: "text",
    text: ` ${popupString("Redirects")}${popupString(" to ")}`
  });
  const link = titledWikiLink({
    article: new Title().fromWikiText(redirMatch),
    action: "view",
    text: safeDecodeURI(redirMatch),
    title: popupString("Bypass redirect")
  });
  if (link) {
    nodes.push({
      type: "link",
      link
    });
  }
  return nodes;
};
var arinLink = (l) => {
  if (!saneLinkCheck(l)) {
    return null;
  }
  if (!l.article.isIpUser() || !pg.wiki.wikimedia) {
    return null;
  }
  const uN = l.article.userName();
  return generalNavLink({
    url: `http://ws.arin.net/cgi-bin/whois.pl?queryinput=${encodeURIComponent(String(uN))}`,
    newWin: l.newWin,
    title: tprintf("Look up %s in ARIN whois database", [uN]),
    text: l.text,
    noPopup: 1
  });
};
var toolDbName = (cookieStyle) => {
  let ret = mw.config.get("wgDBname");
  if (!cookieStyle) {
    ret += "_p";
  }
  return ret;
};
var saneLinkCheck = (l) => {
  if (typeof l.article !== "object" || typeof l.text !== "string") {
    return false;
  }
  return true;
};
var editCounterLink = (l) => {
  if (!saneLinkCheck(l)) {
    return null;
  }
  if (!pg.wiki.wikimedia) {
    return null;
  }
  const uN = l.article.userName();
  const tool = getValueOf("popupEditCounterTool");
  let url;
  const defaultToolUrl = "//tools.wmflabs.org/supercount/index.php?user=$1&project=$2.$3";
  switch (tool) {
    case "custom":
      url = simplePrintf(getValueOf("popupEditCounterUrl"), [encodeURIComponent(String(uN)), toolDbName()]);
      break;
    default: {
      const theWiki = pg.wiki.hostname.split(".");
      url = simplePrintf(defaultToolUrl, [encodeURIComponent(String(uN)), theWiki[0], theWiki[1]]);
    }
  }
  return generalNavLink({
    url,
    title: tprintf("editCounterLinkHint", [uN]),
    newWin: l.newWin,
    text: l.text,
    noPopup: 1
  });
};
var editorListLink = (l) => {
  if (!saneLinkCheck(l)) {
    return null;
  }
  const article = l.article.articleFromTalkPage() || l.article;
  const url = `https://xtools.wmflabs.org/articleinfo/${encodeURI(pg.wiki.hostname)}/${article.urlString()}?uselang=${mw.config.get("wgUserLanguage")}`;
  return generalNavLink({
    url,
    title: tprintf("editorListHint", [article]),
    newWin: l.newWin,
    text: l.text,
    noPopup: 1
  });
};
var generalNavLink = (l) => {
  var _l$className;
  (_l$className = l.className) !== null && _l$className !== void 0 ? _l$className : l.className = "popupNavLink";
  return generalLink(l);
};
var getHistoryInfo = (wikipage, whatNext) => {
  log("getHistoryInfo");
  getHistory(wikipage, whatNext ? (d) => {
    whatNext(processHistory(d));
  } : processHistory);
};
var getHistory = (wikipage, onComplete) => {
  log("getHistory");
  const url = `${pg.wiki.apiwikibase}?format=json&formatversion=2&action=query&prop=revisions&titles=${new Title(wikipage).urlString()}&rvlimit=${getValueOf("popupHistoryLimit")}`;
  log(`getHistory: url=${url}`);
  return startDownload(url, `${pg.idNumber}history`, onComplete);
};
var processHistory = (download) => {
  const jsobj = getJsObj(download.data);
  try {
    const {
      revisions
    } = anyChild(jsobj.query.pages);
    const edits = [];
    for (const revision of revisions) {
      edits.push({
        oldid: revision.revid,
        editor: revision.user
      });
    }
    log(`processed ${edits.length} edits`);
    return finishProcessHistory(edits, mw.config.get("wgUserName"));
  } catch {
    log("Something went wrong with JSON business");
    return finishProcessHistory([]);
  }
};
var finishProcessHistory = (edits, userName) => {
  const histInfo = {};
  histInfo.edits = edits;
  histInfo.userName = userName;
  for (let i = 0; i < edits.length; ++i) {
    if (histInfo.myLastEdit === void 0 && userName && edits[i].editor === userName) {
      histInfo.myLastEdit = {
        index: i,
        oldid: edits[i].oldid,
        previd: i === 0 ? null : edits[i - 1].oldid
      };
    }
    if (histInfo.firstNewEditor === void 0 && edits[i].editor !== edits[0].editor) {
      histInfo.firstNewEditor = {
        index: i,
        oldid: edits[i].oldid,
        previd: i === 0 ? null : edits[i - 1].oldid
      };
    }
  }
  return histInfo;
};
//! src/Navigation_popups/modules/dab.ts
var retargetDab = (newTarget, oldTarget, friendlyCurrentArticleName, titleToEdit) => {
  log(`retargetDab: newTarget=${newTarget} oldTarget=${oldTarget}`);
  return changeLinkTargetLink({
    newTarget,
    text: newTarget.split(" ").join("&nbsp;"),
    hint: tprintf("disambigHint", [newTarget]),
    summary: simplePrintf(getValueOf("popupFixDabsSummary"), [friendlyCurrentArticleName, newTarget]),
    clickButton: getValueOf("popupDabsAutoClick"),
    minor: true,
    // 原版传 Title 经 escapeRegExp/decodeURIComponent 隐式字符串化，等价于 toString()
    oldTarget: oldTarget.toString(),
    watch: getValueOf("popupWatchDisambiggedPages"),
    title: titleToEdit
  });
};
var linkKey = (link) => {
  var _link$href;
  return `${link.label}\0${(_link$href = link.href) !== null && _link$href !== void 0 ? _link$href : ""}`;
};
var rmDupesFromSortedList = (list) => {
  const ret = [];
  let lastKey = null;
  for (const element of list) {
    const key = linkKey(element);
    if (key !== lastKey) {
      ret.push(element);
      lastKey = key;
    }
  }
  return ret;
};
var listLinks = (wikitext, oldTarget, titleToEdit) => {
  const reg = /\[\[([^|]*?) *(\||]])/gi;
  let ret = [];
  const splitted = wikitext.split(reg);
  const omitRegex = /^[a-z]*:|^[Ss]pecial:|^[Ii]mage|^[Cc]ategory/;
  const friendlyCurrentArticleName = oldTarget.toString();
  const wikPos = getValueOf("popupDabWiktionary");
  for (let i = 1; i < splitted.length; i += 3) {
    const s = splitted[i];
    if (typeof s === "string" && s.length > 0 && !omitRegex.test(s)) {
      const link = retargetDab(s, oldTarget, friendlyCurrentArticleName, titleToEdit);
      if (link) {
        ret.push(link);
      }
    }
  }
  ret.sort((x, y) => {
    const xKey = linkKey(x);
    const yKey = linkKey(y);
    return xKey === yKey ? 0 : xKey < yKey ? -1 : 1;
  });
  ret = rmDupesFromSortedList(ret);
  if (wikPos) {
    const wikTarget = `wiktionary:${friendlyCurrentArticleName.replace(/^(.+)\s+\([^)]+\)\s*$/, "$1")}`;
    const wikLink = retargetDab(wikTarget, oldTarget, friendlyCurrentArticleName, titleToEdit);
    if (wikLink) {
      if (wikPos.toLowerCase() === "first") {
        ret.unshift(wikLink);
      } else {
        ret.push(wikLink);
      }
    }
  }
  const removeLink = changeLinkTargetLink({
    newTarget: null,
    text: popupString("remove this link").split(" ").join("&nbsp;"),
    hint: popupString("remove all links to this disambig page from this article"),
    clickButton: getValueOf("popupDabsAutoClick"),
    oldTarget: oldTarget.toString(),
    summary: simplePrintf(getValueOf("popupRmDabLinkSummary"), [friendlyCurrentArticleName]),
    watch: getValueOf("popupWatchDisambiggedPages"),
    title: titleToEdit
  });
  if (removeLink) {
    ret.push(removeLink);
  }
  return ret;
};
var makeFixDab = (data, navpop) => {
  const titleToEdit = navpop.parentPopup && navpop.parentPopup.article.toString();
  const list = listLinks(data, navpop.originalArticle, titleToEdit);
  if (list.length === 0) {
    log("listLinks returned empty list");
    return null;
  }
  return {
    label: popupString("Click to disambiguate this link to:"),
    links: list
  };
};
var makeFixDabs = (wikiText, navpop) => {
  if (getValueOf("popupFixDabs") && isDisambig(wikiText, navpop.article) && Title.fromURL(location.href).namespaceId() !== pg.nsSpecialId && navpop.article.talkPage()) {
    navpop.ui.fixDab = makeFixDab(wikiText, navpop);
  }
};
var popupRedlinkModel = (article) => {
  return changeLinkTargetLink({
    newTarget: null,
    text: popupString("remove this link").split(" ").join("&nbsp;"),
    hint: popupString("remove all links to this page from this article"),
    clickButton: getValueOf("popupRedlinkAutoClick"),
    oldTarget: article.toString(),
    summary: simplePrintf(getValueOf("popupRedlinkSummary"), [article.toString()])
  });
};
//! src/Navigation_popups/modules/navlinks.ts
var defaultNavlinkSpec = () => {
  let str = "";
  str += "<b><<mainlink|shortcut= >></b>";
  if (getValueOf("popupLastEditLink")) {
    str += "*<<lastEdit|shortcut=/>>|<<lastContrib>>|<<sinceMe>>if(oldid){|<<oldEdit>>|<<diffCur>>}";
  }
  str += "if(user){<br><<contribs|shortcut=c>>*<<userlog|shortcut=L|log>>";
  str += "if(ipuser){*<<arin>>}if(wikimedia){*<<count|shortcut=#>>}";
  str += "if(ipuser){}else{*<<email|shortcut=E>>}if(admin){*<<block|shortcut=b>>|<<blocklog|log>>}}";
  const editstr = "<<edit|shortcut=e>>";
  const editOldidStr = `if(oldid){<<editOld|shortcut=e>>|<<revert|shortcut=v|rv>>|<<edit|cur>>}else{${editstr}}`;
  const historystr = "<<history|shortcut=h>>|<<editors|shortcut=E|>>";
  const watchstr = "<<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>>";
  str += `<br>if(talk){${editOldidStr}|<<new|shortcut=+>>*${historystr}*${watchstr}*<b><<article|shortcut=a>></b>|<<editArticle|edit>>}else{${// not a talk page
  editOldidStr}*${historystr}*${watchstr}*<b><<talk|shortcut=t>></b>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>}`;
  str += "<br><<whatLinksHere|shortcut=l>>*<<relatedChanges|shortcut=r>>*<<move|shortcut=m>>";
  str += "if(admin){<br><<unprotect|unprotectShort>>|<<protect|shortcut=p>>|<<protectlog|log>>*<<undelete|undeleteShort>>|<<delete|shortcut=d>>|<<deletelog|log>>}";
  return str;
};
var navLinksModel = (article, _hint, params = {}) => {
  return navlinkStringToModel(defaultNavlinkSpec(), article, params);
};
var expandConditionalNavlinkString = function expandConditionalNavlinkString2(s, article, z, recursionCount) {
  const {
    oldid
  } = z;
  const {
    rcid
  } = z;
  const {
    diff
  } = z;
  recursionCount || (recursionCount = 0);
  const conditionalSplitRegex = /(;?\s*if\s*\(\s*(\w*)\s*\)\s*{([^{}]*)}(\s*else\s*{([^{}]*?)}|))/i;
  const splitted = s.split(conditionalSplitRegex);
  const numParens = 5;
  let ret = splitted[0];
  for (let i = 1; i < splitted.length; i = i + numParens + 1) {
    const testString = splitted[i + 1];
    const trueString = splitted[i + 2];
    let falseString = splitted[i + 4];
    if (falseString === void 0 || !falseString) {
      falseString = "";
    }
    let testResult;
    switch (testString) {
      case "user":
        testResult = !!article.userName();
        break;
      case "talk":
        testResult = !article.talkPage();
        break;
      case "admin":
        testResult = !!getValueOf("popupAdminLinks");
        break;
      case "oldid":
        testResult = !!(oldid !== void 0 && oldid);
        break;
      case "rcid":
        testResult = !!(rcid !== void 0 && rcid);
        break;
      case "ipuser":
        testResult = !!article.isIpUser();
        break;
      case "wikimedia":
        testResult = pg.wiki.wikimedia;
        break;
      case "diff":
        testResult = !!(diff !== void 0 && diff);
        break;
    }
    switch (testResult) {
      case null:
        ret += splitted[i];
        break;
      case true:
        ret += trueString;
        break;
      case false:
        ret += falseString;
        break;
    }
    ret += splitted[i + numParens];
  }
  if (conditionalSplitRegex.test(ret) && recursionCount < 10) {
    return expandConditionalNavlinkString2(ret, article, z, recursionCount + 1);
  }
  return ret;
};
var buildNavlinkTag = (element, article, params) => {
  const t = new navlinkTag();
  const ss = element.split("|");
  [t.id] = ss;
  for (let j = 1; j < ss.length; ++j) {
    const sss = ss[j].split("=");
    if (sss.length > 1) {
      [, t[sss[0]]] = sss;
    } else {
      t.text = popupString(sss[0]);
    }
  }
  t.article = article;
  const {
    oldid
  } = params;
  const {
    rcid
  } = params;
  const {
    diff
  } = params;
  if (oldid !== void 0 && oldid !== null) {
    t.oldid = oldid;
  }
  if (rcid !== void 0 && rcid !== null) {
    t.rcid = rcid;
  }
  if (diff !== void 0 && diff !== null) {
    t.diff = diff;
  }
  if (!t.text && t.id !== "mainlink") {
    t.text = popupString(t.id);
  }
  return t;
};
var navlinkStringToModel = (s, article, params) => {
  const expanded = expandConditionalNavlinkString(s, article, params);
  const nodes = [];
  let menu = null;
  let pendingTitle;
  let boldDepth = 0;
  const pushMenuNode = (node) => {
    if (!menu) {
      nodes.push(node);
      return;
    }
    if (menu.currentRow) {
      menu.currentRow.push(node);
      return;
    }
    menu.items.push({
      type: "row",
      inline: false,
      nodes: [node]
    });
  };
  const pushNode = (node) => {
    if (node.type === "link" && boldDepth > 0) {
      node.bold = true;
    }
    if (menu) {
      pushMenuNode(node);
      return;
    }
    nodes.push(node);
  };
  const pushText = (raw) => {
    if (!raw) {
      return;
    }
    const text = decodeEntities(raw);
    const bold = boldDepth > 0;
    if (menu) {
      if (menu.currentRow) {
        menu.currentRow.push(bold ? {
          type: "text",
          text,
          bold: true
        } : {
          type: "text",
          text
        });
      } else if (text.trim()) {
        menu.items.push({
          type: "row",
          inline: false,
          nodes: [bold ? {
            type: "text",
            text,
            bold: true
          } : {
            type: "text",
            text
          }]
        });
      }
      return;
    }
    const previous = nodes.at(-1);
    if ((previous === null || previous === void 0 ? void 0 : previous.type) === "text" && Boolean(previous.bold) === bold) {
      previous.text += text;
      return;
    }
    nodes.push(bold ? {
      type: "text",
      text,
      bold: true
    } : {
      type: "text",
      text
    });
  };
  const tokenRe = /<<(.*?)>>|<menutitle>(.*?)<\/menutitle>|<(\/?menurow|\/?menu|hr|br|\/?b)>|\*/g;
  let lastIndex = 0;
  for (const match of expanded.matchAll(tokenRe)) {
    var _match$index, _match$3;
    const matchIndex = (_match$index = match.index) !== null && _match$index !== void 0 ? _match$index : 0;
    if (matchIndex > lastIndex) {
      pushText(expanded.slice(lastIndex, matchIndex));
    }
    lastIndex = matchIndex + match[0].length;
    if (match[0].startsWith("<<")) {
      var _match$;
      const tag = buildNavlinkTag((_match$ = match[1]) !== null && _match$ !== void 0 ? _match$ : "", article, params);
      const node = tag.getNode();
      if (node) {
        pushNode(node);
      }
      continue;
    }
    if (match[0].startsWith("<menutitle>")) {
      var _match$2;
      pendingTitle = decodeEntities((_match$2 = match[2]) !== null && _match$2 !== void 0 ? _match$2 : "");
      continue;
    }
    const tagName = (_match$3 = match[3]) !== null && _match$3 !== void 0 ? _match$3 : "";
    switch (tagName) {
      case "menu":
        menu = {
          title: pendingTitle,
          items: [],
          currentRow: null
        };
        pendingTitle = void 0;
        break;
      case "/menu":
        if (menu) {
          const menuNode = {
            type: "menu",
            title: menu.title,
            items: menu.items
          };
          menu = null;
          pushNode(menuNode);
        }
        break;
      case "menurow":
        if (menu && !menu.currentRow) {
          menu.currentRow = [];
        }
        break;
      case "/menurow":
        if (menu && menu.currentRow) {
          menu.items.push({
            type: "row",
            inline: true,
            nodes: menu.currentRow
          });
          menu.currentRow = null;
        }
        break;
      case "hr":
        if (menu) {
          menu.items.push({
            type: "hr"
          });
        } else {
          nodes.push({
            type: "hr"
          });
        }
        break;
      case "br":
        if (menu) {
          pushMenuNode({
            type: "break"
          });
        } else {
          nodes.push({
            type: "break"
          });
        }
        break;
      case "b":
        ++boldDepth;
        break;
      case "/b":
        boldDepth = Math.max(0, boldDepth - 1);
        break;
      case "":
        pushText(decodeEntities(getValueOf("popupNavLinkSeparator")));
        break;
    }
  }
  if (lastIndex < expanded.length) {
    pushText(expanded.slice(lastIndex));
  }
  return nodes;
};
var navlinkTag = class navlinkTag2 {
  constructor() {
    _defineProperty(this, "type", void 0);
    _defineProperty(this, "id", void 0);
    _defineProperty(this, "text", void 0);
    _defineProperty(this, "title", void 0);
    _defineProperty(this, "shortcut", void 0);
    _defineProperty(this, "article", void 0);
    _defineProperty(this, "print", void 0);
    _defineProperty(this, "specialpage", void 0);
    _defineProperty(this, "sep", void 0);
    _defineProperty(this, "action", void 0);
    _defineProperty(this, "oldid", void 0);
    _defineProperty(this, "rcid", void 0);
    _defineProperty(this, "diff", void 0);
    _defineProperty(this, "newWin", void 0);
    _defineProperty(this, "noPopup", void 0);
    _defineProperty(this, "from", void 0);
    _defineProperty(this, "to", void 0);
    _defineProperty(this, "actionName", void 0);
    _defineProperty(this, "className", void 0);
    this.type = "navlinkTag";
  }
  getNode() {
    this.getNewWin();
    this.getPrintFunction();
    if (typeof this.print !== "function") {
      errlog(`Oh dear - invalid print function for a navlinkTag, id=${this.id}`);
      return null;
    }
    const printed = this.print(this);
    if (typeof printed === "string") {
      return {
        type: "text",
        text: decodeEntities(printed)
      };
    }
    if (!printed) {
      return null;
    }
    let link = {
      ...printed
    };
    if (this.id) {
      link.wrapperClass = `popup_${this.id}`;
    }
    if (this.shortcut !== void 0) {
      link = applyPopupShortcut(link, this.shortcut);
    }
    return {
      type: "link",
      link
    };
  }
  getNewWin() {
    getValueOf("popupLinksNewWindow");
    if (pg.option.popupLinksNewWindow[this.id] === void 0) {
      this.newWin = null;
    }
    this.newWin = pg.option.popupLinksNewWindow[this.id];
  }
  getPrintFunction() {
    if (typeof this.id !== "string" || typeof this.article !== typeof {}) {
      return;
    }
    this.noPopup = 1;
    switch (this.id) {
      case "contribs":
      case "history":
      case "whatLinksHere":
      case "userPage":
      case "userTalk":
      case "talk":
      case "article":
      case "lastEdit":
        this.noPopup = null;
    }
    switch (this.id) {
      case "email":
      case "contribs":
      case "block":
      case "unblock":
      case "userlog":
      case "userSpace":
      case "deletedContribs":
        this.article = this.article.userName();
    }
    switch (this.id) {
      case "userTalk":
      case "newUserTalk":
      case "editUserTalk":
      case "userPage":
      case "blocklog":
        this.article = this.article.userName(true);
        delete this.oldid;
        break;
      case "pagelog":
      case "deletelog":
      case "protectlog":
        delete this.oldid;
    }
    if (this.id !== "mainlink") {
      this.article = this.article.removeAnchor();
    }
    switch (this.id) {
      case "undelete":
        this.print = specialLink;
        this.specialpage = "Undelete";
        this.sep = "/";
        break;
      case "whatLinksHere":
        this.print = specialLink;
        this.specialpage = "Whatlinkshere";
        break;
      case "relatedChanges":
        this.print = specialLink;
        this.specialpage = "Recentchangeslinked";
        break;
      case "move":
        this.print = specialLink;
        this.specialpage = "Movepage";
        break;
      case "contribs":
        this.print = specialLink;
        this.specialpage = "Contributions";
        break;
      case "deletedContribs":
        this.print = specialLink;
        this.specialpage = "Deletedcontributions";
        break;
      case "email":
        this.print = specialLink;
        this.specialpage = "EmailUser";
        this.sep = "/";
        break;
      case "block":
        this.print = specialLink;
        this.specialpage = "Blockip";
        this.sep = "&ip=";
        break;
      case "unblock":
        this.print = specialLink;
        this.specialpage = "Ipblocklist";
        this.sep = "&action=unblock&ip=";
        break;
      case "userlog":
        this.print = specialLink;
        this.specialpage = "Log";
        this.sep = "&user=";
        break;
      case "blocklog":
        this.print = specialLink;
        this.specialpage = "Log";
        this.sep = "&type=block&page=";
        break;
      case "pagelog":
        this.print = specialLink;
        this.specialpage = "Log";
        this.sep = "&page=";
        break;
      case "protectlog":
        this.print = specialLink;
        this.specialpage = "Log";
        this.sep = "&type=protect&page=";
        break;
      case "deletelog":
        this.print = specialLink;
        this.specialpage = "Log";
        this.sep = "&type=delete&page=";
        break;
      case "userSpace":
        this.print = specialLink;
        this.specialpage = "PrefixIndex";
        this.sep = "&namespace=2&prefix=";
        break;
      case "search":
        this.print = specialLink;
        this.specialpage = "Search";
        this.sep = "&fulltext=Search&search=";
        break;
      case "thank":
        this.print = specialLink;
        this.specialpage = "Thanks";
        this.sep = "/";
        this.article.value = this.diff === "prev" ? String(this.oldid) : String(this.diff);
        break;
      case "unwatch":
      case "watch":
        this.print = magicWatchLink;
        this.action = `${this.id}&autowatchlist=1&autoimpl=${popupString("autoedit_version")}&actoken=${autoClickToken()}`;
        break;
      case "history":
      case "unprotect":
      case "protect":
        this.print = wikiLink;
        this.action = this.id;
        break;
      case "delete":
        this.print = wikiLink;
        this.action = "delete";
        if (this.article.namespaceId() === pg.nsImageId) {
          const img = this.article.stripNamespace();
          this.action += `&image=${img}`;
        }
        break;
      case "markpatrolled":
      case "edit":
        delete this.oldid;
        this.print = wikiLink;
        this.action = this.id;
        break;
      case "view":
      case "purge":
        this.print = wikiLink;
        this.action = this.id;
        break;
      case "new":
        this.print = wikiLink;
        this.action = "edit&section=new";
        break;
      case "mainlink":
        if (this.text === void 0) {
          this.text = entify(this.article.toString());
        }
        if (getValueOf("popupSimplifyMainLink") && isInStrippableNamespace(this.article)) {
          const s = this.text.split("/");
          this.text = s.at(-1);
          if (this.text === "" && s.length > 1) {
            this.text = s.at(-2);
          }
        }
        this.print = titledWikiLink;
        if (this.title === void 0 && pg.current.link && pg.current.link.href !== void 0) {
          var _pg$current$link$orig;
          this.title = safeDecodeURI((_pg$current$link$orig = pg.current.link.originalTitle) !== null && _pg$current$link$orig !== void 0 ? _pg$current$link$orig : this.article.toString());
          if (this.oldid !== void 0 && this.oldid) {
            this.title = tprintf("Revision %s of %s", [this.oldid, this.title]);
          }
        }
        this.action = "view";
        break;
      case "userPage":
      case "article":
      case "editArticle":
        delete this.oldid;
        this.article = this.article.articleFromTalkOrArticle();
        this.print = wikiLink;
        this.action = this.id.indexOf("edit") === 0 ? "edit" : "view";
        break;
      case "userTalk":
      case "talk":
        this.article = this.article.talkPage();
        delete this.oldid;
        this.print = wikiLink;
        this.action = "view";
        break;
      case "arin":
        this.print = arinLink;
        break;
      case "count":
        this.print = editCounterLink;
        break;
      case "editors":
        this.print = editorListLink;
        break;
      case "lastEdit":
        this.print = titledDiffLink;
        this.title = popupString("Show the last edit");
        this.from = "prev";
        this.to = "cur";
        break;
      case "oldEdit":
        this.print = titledDiffLink;
        this.title = `${popupString("Show the edit made to get revision")} ${this.oldid}`;
        this.from = "prev";
        this.to = this.oldid;
        break;
      case "editOld":
        this.print = wikiLink;
        this.action = "edit";
        break;
      case "undo":
        this.print = wikiLink;
        this.action = "edit&undo=";
        break;
      case "revert":
        this.print = wikiLink;
        this.action = "revert";
        break;
      case "diffCur":
        this.print = titledDiffLink;
        this.title = tprintf("Show changes since revision %s", [this.oldid]);
        this.from = this.oldid;
        this.to = "cur";
        break;
      case "editUserTalk":
      case "editTalk":
        delete this.oldid;
        this.article = this.article.talkPage();
        this.action = "edit";
        this.print = wikiLink;
        break;
      case "newUserTalk":
      case "newTalk":
        this.article = this.article.talkPage();
        this.action = "edit&section=new";
        this.print = wikiLink;
        break;
      case "lastContrib":
      case "sinceMe":
        this.print = magicHistoryLink;
        break;
      case "togglePreviews":
      case "disablePopups":
      case "purgePopups":
        if (this.id === "togglePreviews") {
          this.text = popupString(pg.option.simplePopups ? "enable previews" : "disable previews");
        }
        this.print = popupMenuLink;
        break;
      default:
        this.print = () => `Unknown navlink type: ${this.id}`;
    }
  }
};
//! src/Navigation_popups/modules/structures.ts
var MAINLINK_TITLE = "<b><<mainlink>></b>";
var EDIT_LINK = "<<edit|shortcut=e>>";
var EDIT_OLDID_LINKS = `if(oldid){<<editOld|shortcut=e>>|<<revert|shortcut=v|rv>>|<<edit|cur>>}else{${EDIT_LINK}}`;
var WATCH_LINKS = "<<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>>";
var REDIR_LAYOUT = ["popupRedir", ["popupWarnRedir", "popupRedirTopLinks", "popupRedirTitle", "popupRedirData", "popupRedirOtherLinks"]];
var PREVIEW_LAYOUT = ["popupMiscTools", ["popupRedlink"], "popupPrePreviewSep", "popupPreview", "popupSecondPreview", "popupPreviewMore", "popupPostPreview", "popupFixDab"];
var REDIR_SPANS = ["popupRedir", "popupWarnRedir", "popupRedirTopLinks", "popupRedirTitle", "popupRedirData", "popupRedirOtherLinks"];
pg.structures.original = {};
pg.structures.original.popupLayout = () => {
  return ["popupError", "popupImage", "popupTopLinks", "popupTitle", "popupUserData", "popupData", "popupOtherLinks", ...REDIR_LAYOUT, ...PREVIEW_LAYOUT];
};
pg.structures.original.popupRedirSpans = () => {
  return REDIR_SPANS;
};
pg.structures.original.popupTitle = (x) => {
  log("defaultstructure.popupTitle");
  if (!getValueOf("popupNavLinks")) {
    return navlinkStringToModel(MAINLINK_TITLE, x.article, x.params);
  }
  return null;
};
pg.structures.original.popupTopLinks = (x) => {
  log("defaultstructure.popupTopLinks");
  if (getValueOf("popupNavLinks")) {
    return navLinksModel(x.article, x.hint, x.params);
  }
  return null;
};
pg.structures.original.popupRedirTitle = pg.structures.original.popupTitle;
pg.structures.original.popupRedirTopLinks = pg.structures.original.popupTopLinks;
var copyStructure = (oldStructure, newStructure) => {
  pg.structures[newStructure] = {};
  for (const prop in pg.structures[oldStructure]) {
    if (!Object.hasOwn(pg.structures[oldStructure], prop)) {
      continue;
    }
    pg.structures[newStructure][prop] = pg.structures[oldStructure][prop];
  }
};
copyStructure("original", "nostalgia");
pg.structures.nostalgia.popupTopLinks = (x) => {
  let str = "";
  str += "<b><<mainlink|shortcut= >></b>";
  str += "if(user){<br><<contribs|shortcut=c>>";
  str += "if(wikimedia){*<<count|shortcut=#>>}";
  str += "if(ipuser){}else{*<<email|shortcut=E>>}if(admin){*<<block|shortcut=b>>}}";
  const historystr = "<<history|shortcut=h>>";
  str += `<br>if(talk){${EDIT_OLDID_LINKS}|<<new|shortcut=+>>*${historystr}*${WATCH_LINKS}*<b><<article|shortcut=a>></b>|<<editArticle|edit>>}else{${// not a talk page
  EDIT_OLDID_LINKS}*${historystr}*${WATCH_LINKS}*<b><<talk|shortcut=t>></b>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>}`;
  str += "<br><<whatLinksHere|shortcut=l>>*<<relatedChanges|shortcut=r>>";
  str += "if(admin){<br>}else{*}<<move|shortcut=m>>";
  str += "if(admin){*<<unprotect|unprotectShort>>|<<protect|shortcut=p>>*<<undelete|undeleteShort>>|<<delete|shortcut=d>>}";
  return navlinkStringToModel(str, x.article, x.params);
};
pg.structures.nostalgia.popupRedirTopLinks = pg.structures.nostalgia.popupTopLinks;
copyStructure("original", "fancy");
pg.structures.fancy.popupTitle = (x) => {
  return navlinkStringToModel(MAINLINK_TITLE, x.article, x.params);
};
pg.structures.fancy.popupTopLinks = (x) => {
  const hist = "<<history|shortcut=h|hist>>|<<lastEdit|shortcut=/|last>>|<<editors|shortcut=E|eds>>";
  const move = "<<move|shortcut=m|move>>";
  return navlinkStringToModel(`if(talk){<<edit|shortcut=e>>|<<new|shortcut=+|+>>*${hist}*<<article|shortcut=a>>|<<editArticle|edit>>*${WATCH_LINKS}*${move}}else{<<edit|shortcut=e>>*${hist}*<<talk|shortcut=t|>>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>*${WATCH_LINKS}*${move}}<br>`, x.article, x.params);
};
pg.structures.fancy.popupOtherLinks = (x) => {
  const admin = "<<unprotect|unprotectShort>>|<<protect|shortcut=p>>*<<undelete|undeleteShort>>|<<delete|shortcut=d|del>>";
  let user = "<<contribs|shortcut=c>>if(wikimedia){|<<count|shortcut=#|#>>}";
  user += `if(ipuser){|<<arin>>}else{*<<email|shortcut=E|${popupString("email")}>>}if(admin){*<<block|shortcut=b>>}`;
  const normal = "<<whatLinksHere|shortcut=l|links here>>*<<relatedChanges|shortcut=r|related>>";
  return navlinkStringToModel(`<br>if(user){${user}*}if(admin){${admin}if(user){<br>}else{*}}${normal}`, x.article, x.params);
};
pg.structures.fancy.popupRedirTitle = pg.structures.fancy.popupTitle;
pg.structures.fancy.popupRedirTopLinks = pg.structures.fancy.popupTopLinks;
pg.structures.fancy.popupRedirOtherLinks = pg.structures.fancy.popupOtherLinks;
copyStructure("fancy", "fancy2");
pg.structures.fancy2.popupTopLinks = // hack out the <br> at the end and put one at the beginning
(x) => {
  var _result$at;
  const fancyTopLinks = pg.structures.fancy.popupTopLinks;
  const nodes = fancyTopLinks(x);
  if (!nodes) {
    return null;
  }
  const result = [...nodes];
  if (((_result$at = result.at(-1)) === null || _result$at === void 0 ? void 0 : _result$at.type) === "break") {
    result.pop();
  }
  return [{
    type: "break"
  }, ...result];
};
pg.structures.fancy2.popupLayout = () => {
  return ["popupError", "popupImage", "popupTitle", "popupUserData", "popupData", "popupTopLinks", "popupOtherLinks", ...REDIR_LAYOUT, ...PREVIEW_LAYOUT];
};
copyStructure("original", "menus");
pg.structures.menus.popupLayout = () => {
  return ["popupError", "popupImage", "popupTopLinks", "popupTitle", "popupOtherLinks", ...REDIR_LAYOUT, "popupUserData", "popupData", ...PREVIEW_LAYOUT];
};
pg.structures.menus.popupTopLinks = (x, shorter) => {
  if (x.navpop.redir && (!getValueOf("popupAppendRedirNavLinks") || !getValueOf("popupNavLinks"))) {
    return null;
  }
  const s = [];
  let hist = "<<history|shortcut=h>>";
  if (!shorter) {
    hist = `<menurow>${hist}|<<editors|shortcut=E>></menurow>`;
  }
  const lastedit = "<<lastEdit|shortcut=/|show last edit>>";
  const thank = "if(diff){<<thank|send thanks>>}";
  const jsHistory = "<<lastContrib|last set of edits>><<sinceMe|changes since mine>>";
  const linkshere = "<<whatLinksHere|shortcut=l|what links here>>";
  const related = "<<relatedChanges|shortcut=r|related changes>>";
  const search = "<menurow><<search|shortcut=s>></menurow>";
  const watch4 = "<menurow><<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>></menurow>";
  const protect = "<menurow><<unprotect|unprotectShort>>|<<protect|shortcut=p>>|<<protectlog|log>></menurow>";
  const del = "<menurow><<undelete|undeleteShort>>|<<delete|shortcut=d>>|<<deletelog|log>></menurow>";
  const move = "<<move|shortcut=m|move page>>";
  const editRow = "if(oldid){<menurow><<edit|shortcut=e>>|<<editOld|shortcut=e|this&nbsp;revision>></menurow><menurow><<revert|shortcut=v>>|<<undo>></menurow>}else{<<edit|shortcut=e>>}";
  const markPatrolled = "if(rcid){<<markpatrolled|mark patrolled>>}";
  const newTopic = "if(talk){<<new|shortcut=+|new topic>>}";
  const protectDelete = `if(admin){${protect}${del}}`;
  s.push(`<<mainlink>>${menuTitle(x.navpop.redir ? "targetActions" : "actions")}`);
  s.push("<menu>", editRow + markPatrolled + newTopic + hist + lastedit + thank);
  if (!shorter) {
    s.push(jsHistory);
  }
  s.push("<hr>", move + linkshere + related);
  if (!shorter) {
    s.push("<<purge|shortcut=P>>", search);
  }
  if (!shorter) {
    s.push("<<view|shortcut=v>>");
  }
  s.push(`<hr>${watch4}${protectDelete}`, `<hr>if(talk){<<article|shortcut=a|view article>><<editArticle|edit article>>}else{<<talk|shortcut=t|talk page>><<editTalk|edit talk>><<newTalk|shortcut=+|new topic>>}</menu>`);
  const email = "<<email|shortcut=E|email user>>";
  const contribs = "if(wikimedia){<menurow>}<<contribs|shortcut=c|contributions>>if(wikimedia){</menurow>}if(admin){<menurow><<deletedContribs>></menurow>}";
  s.push(`if(user){${menuTitle("user")}`, "<menu>", "<menurow><<userPage|shortcut=u|user&nbsp;page>>|<<userSpace|space>></menurow>", "<<userTalk|shortcut=t|user talk>><<editUserTalk|edit user talk>><<newUserTalk|shortcut=+|leave comment>>");
  if (shorter) {
    s.push(`if(ipuser){}else{${email}}`);
  } else {
    s.push(`if(ipuser){<<arin>>}else{${email}}`);
  }
  s.push(`<hr>${contribs}<<userlog|shortcut=L|user log>>`, "if(wikimedia){<<count|shortcut=#|edit counter>>}", "if(admin){<menurow><<unblock|unblockShort>>|<<block|shortcut=b|block user>></menurow>}", "<<blocklog|shortcut=B|block log>>", "</menu>}");
  if (getValueOf("popupSetupMenu") && !x.navpop.hasPopupMenu) {
    x.navpop.hasPopupMenu = true;
    s.push(`${menuTitle("popupsMenu")}<menu>`, "<<togglePreviews|toggle previews>>", "<<purgePopups|reset>>", "<<disablePopups|disable>>", "</menu>");
  }
  return navlinkStringToModel(s.join(""), x.article, x.params);
};
var menuTitle = (s) => {
  return `<menutitle>${popupString(s)}</menutitle>`;
};
if (pg.structures.menus.popupTitle) {
  pg.structures.menus.popupRedirTitle = pg.structures.menus.popupTitle;
}
if (pg.structures.menus.popupTopLinks) {
  pg.structures.menus.popupRedirTopLinks = pg.structures.menus.popupTopLinks;
}
copyStructure("menus", "shortmenus");
var shortmenusTopLinks = (x) => {
  const menusTopLinks = pg.structures.menus.popupTopLinks;
  return menusTopLinks(x, true);
};
pg.structures.shortmenus.popupTopLinks = shortmenusTopLinks;
pg.structures.shortmenus.popupRedirTopLinks = shortmenusTopLinks;
pg.structures.lite = {};
pg.structures.lite.popupLayout = () => {
  return ["popupTitle", "popupPreview"];
};
pg.structures.lite.popupTitle = (x) => {
  log(`${x.article}: structures.lite.popupTitle`);
  return [{
    type: "text",
    text: x.article.toString(),
    bold: true
  }];
};
var getPgStructures = () => {
  return pg.structures;
};
//! src/Navigation_popups/modules/htmloutput.ts
pg.structures = getPgStructures();
var buildLayoutTree = (list, prefix = "") => {
  const nodes = [];
  for (const [index, element] of list.entries()) {
    const key = `${prefix}${index}`;
    if (typeof element === "string") {
      nodes.push({
        key,
        name: element
      });
      continue;
    }
    const children = buildLayoutTree(element, `${key}-`);
    const last = nodes.at(-1);
    if (last) {
      var _last$children;
      last.children = [...(_last$children = last.children) !== null && _last$children !== void 0 ? _last$children : [], ...children];
    } else {
      nodes.push({
        key: `${key}-group`,
        name: "popupGroup",
        children
      });
    }
  }
  return nodes;
};
var flattenLayout = (list, result = []) => {
  for (const element of list) {
    if (typeof element === "string") {
      result.push(element);
    } else {
      flattenLayout(element, result);
    }
  }
  return result;
};
var resolveStructure = () => {
  let structureName = getValueOf("popupStructure");
  let structure = pg.structures[structureName];
  if (!structure || typeof structure !== "object") {
    structureName = pg.optionDefault.popupStructure;
    structure = pg.structures[structureName];
    if (!structure || typeof structure !== "object") {
      structureName = "original";
      structure = pg.structures[structureName];
    }
    pg.option.popupStructure = structureName;
  }
  if (!structure || typeof structure !== "object") {
    return null;
  }
  return {
    name: structureName,
    structure
  };
};
var assignSection = (ui, span, nodes, redir) => {
  if (!nodes || nodes.length === 0) {
    return;
  }
  if (redir) {
    switch (span) {
      case "popupRedirTitle":
        ui.redir.title = nodes;
        break;
      case "popupRedirTopLinks":
        ui.redir.topLinks = nodes;
        break;
      case "popupRedirOtherLinks":
        ui.redir.otherLinks = nodes;
        break;
      default:
        break;
    }
    return;
  }
  switch (span) {
    case "popupTitle":
      ui.title = nodes;
      break;
    case "popupTopLinks":
      ui.topLinks = nodes;
      break;
    case "popupOtherLinks":
      ui.otherLinks = nodes;
      break;
    default:
      break;
  }
};
var fillPopupSections = (args) => {
  const redir = Boolean(args.redir && typeof args.redirTarget === "object");
  const {
    navpopup
  } = args;
  const ui = navpopup.ui;
  const a = navpopup.parentAnchor;
  let article;
  let hint;
  let oldid;
  let params = {};
  if (redir && args.redirTarget) {
    article = args.redirTarget;
  } else {
    article = new Title().fromAnchor(a);
    hint = a.originalTitle || article.hintValue();
    params = parseParams(a.href);
    oldid = getValueOf("popupHistoricalLinks") ? params.oldid : null;
  }
  const rcid = params.rcid;
  const resolved = resolveStructure();
  if (!resolved) {
    ui.error = `Unknown structure (this should never happen): ${String(pg.option.popupStructure)}`;
    return;
  }
  const {
    structure,
    name
  } = resolved;
  ui.modern = name === "shortmenus" || name === "menus";
  if (typeof structure.popupLayout !== "function") {
    ui.error = "Bad layout";
    return;
  }
  const layout = structure.popupLayout();
  pg.misc.layout = layout;
  pg.misc.redirSpans = typeof structure.popupRedirSpans === "function" ? structure.popupRedirSpans() : [];
  ui.layout = buildLayoutTree(layout);
  const redirSpans = pg.misc.redirSpans;
  if (redir) {
    ui.redirActive = true;
  }
  const x = {
    article,
    hint,
    oldid,
    rcid,
    navpop: navpopup,
    params
  };
  for (const span of flattenLayout(layout)) {
    const found = Boolean(redirSpans && redirSpans.includes(span));
    if (found && !redir || !found && redir) {
      continue;
    }
    const generator = structure[span];
    if (generator === void 0) {
      continue;
    }
    if (typeof generator !== "function") {
      errlog(`unknown thing with label ${span}`);
      continue;
    }
    if (span === "popupLayout" || span === "popupRedirSpans") {
      continue;
    }
    log(`running ${span}({
				article:${x.article}, hint:${x.hint}, oldid: ${x.oldid}})`);
    const nodes = generator(x);
    assignSection(ui, span, nodes, redir);
  }
};
//! src/Navigation_popups/modules/actions.ts
var popupsDisabled = false;
var tooltipContainers = /* @__PURE__ */ new Set();
var delegatedListeners = null;
var setupTooltips = (container, remove, force) => {
  log(`setupTooltips, container=${container}, remove=${remove}`);
  if (remove) {
    popupsDisabled = true;
    removeDelegatedTooltips();
    if (container) {
      container.querySelectorAll("a").forEach(removeTooltip);
      container.ranSetupTooltipsAlready = false;
    }
    return;
  }
  if (popupsDisabled) {
    return;
  }
  if (!container) {
    if (getValueOf("popupOnEditSelection") && document && document.editform && document.editform.wpTextbox1) {
      document.editform.wpTextbox1.onmouseup = doSelectionPopup;
    }
    container = defaultPopupsContainer();
  }
  if (!force && container.ranSetupTooltipsAlready) {
    return;
  }
  container.ranSetupTooltipsAlready = true;
  tooltipContainers.add(container);
  installDelegatedTooltips();
  pg.flag.finishedLoading = true;
};
var defaultPopupsContainer = () => {
  if (getValueOf("popupOnlyArticleLinks")) {
    return document.querySelector(".skin-vector-2022 .vector-body") || document.querySelector("#mw_content") || document.querySelector("#content") || document.querySelector("#article") || document;
  }
  return document;
};
var removeTooltip = (a) => {
  if (a.originalTitle && !a.title) {
    a.title = a.originalTitle;
  }
  a.hasPopup = false;
  a.popData = void 0;
};
var removeTitle = (a) => {
  a.originalTitle || (a.originalTitle = a.title);
  a.title = "";
};
var restoreTitle = (a) => {
  if (a.title || !a.originalTitle) {
    return;
  }
  a.title = a.originalTitle;
};
var registerHooks = (np) => {
  np.mainDiv.setAttribute("aria-label", np.article.toString());
  np.addHook(addPopupShortcuts, "unhide", "after");
  np.addHook(rmPopupShortcuts, "hide", "before");
};
var removeModifierKeyListener = (a) => {
  const listener = a === null || a === void 0 ? void 0 : a.modifierKeyListener;
  if (!listener) {
    return;
  }
  document.removeEventListener("keydown", listener, false);
  document.removeEventListener("keyup", listener, false);
};
var mouseOverWikiLink = function mouseOverWikiLink2(evt, popData) {
  const self = this;
  if (getValueOf("popupModifier")) {
    const action = getValueOf("popupModifierAction");
    const key = action === "disable" ? "keyup" : "keydown";
    self.modifierKeyListener = (event) => {
      mouseOverWikiLink22(self, event, popData);
    };
    document.addEventListener(key, self.modifierKeyListener, false);
  }
  return mouseOverWikiLink22(self, evt, popData);
};
var footnoteTarget = (a) => {
  const aTitle = Title.fromAnchor(a);
  const anch = aTitle.anchor;
  if (!/^(cite_note-|_note-|endnote)/.test(anch)) {
    return false;
  }
  const lTitle = Title.fromURL(location.href);
  if (lTitle.toString(true) !== aTitle.toString(true)) {
    return false;
  }
  let el = document.getElementById(`${anch}`);
  while (el && typeof el.nodeName === "string") {
    const nt = el.nodeName.toLowerCase();
    if (nt === "li") {
      return el;
    } else if (nt === "body") {
      return false;
    } else if (el.parentNode) {
      el = el.parentNode;
    } else {
      return false;
    }
  }
  return false;
};
var footnotePreview = (x, navpop) => {
  navpop.ui.prePreviewSep = false;
  navpop.ui.preview = [{
    kind: "html",
    htmlContent: x.innerHTML,
    hrBefore: true
  }];
};
var modifierPressed = (evt) => {
  const mod = getValueOf("popupModifier");
  if (!mod) {
    return false;
  }
  return Boolean(evt && evt[`${mod.toLowerCase()}Key`]);
};
var isCorrectModifier = (_a, evt) => {
  if (!getValueOf("popupModifier")) {
    return true;
  }
  const action = getValueOf("popupModifierAction");
  return action === "enable" && modifierPressed(evt) || action === "disable" && !modifierPressed(evt);
};
var mouseOverWikiLink22 = (a, evt, popData) => {
  var _a$navpopup;
  if (!isCorrectModifier(a, evt)) {
    return;
  }
  if (getValueOf("removeTitles")) {
    removeTitle(a);
  }
  if ((_a$navpopup = a.navpopup) !== null && _a$navpopup !== void 0 && _a$navpopup.isVisible() && (a === pg.current.link || a.navpopup.ui.pinned)) {
    return;
  }
  pg.current.link = a;
  if (getValueOf("simplePopups") && !pg.option.popupStructure) {
    setDefault("popupStructure", "original");
  }
  const article = new Title().fromAnchor(a);
  pg.current.article = article;
  if (!a.navpopup) {
    var _popData$owner, _a$popData;
    a.navpopup = newNavpopup(a, article, (_popData$owner = popData === null || popData === void 0 ? void 0 : popData.owner) !== null && _popData$owner !== void 0 ? _popData$owner : (_a$popData = a.popData) === null || _a$popData === void 0 ? void 0 : _a$popData.owner);
    pg.current.linksHash[a.href] = a.navpopup;
    pg.current.links.push(a);
  }
  if (a.navpopup.pending !== 0 || a.navpopup.ui.failed) {
    a.navpopup.article = article;
    simplePopupContent(a, article);
  }
  a.navpopup.showSoonIfStable(a.navpopup.delay);
  if (getValueOf("simplePopups") && getValueOf("popupPreviewButton") && !a.simpleNoMore) {
    const navpop = a.navpopup;
    navpop.ui.previewButton = {
      label: popupString("show preview"),
      action: () => {
        a.simpleNoMore = true;
        navpop.ui.previewButton = null;
        nonsimplePopupContent(a, article);
      }
    };
  }
  if (a.navpopup.pending !== 0) {
    nonsimplePopupContent(a, article);
  }
};
var simplePopupContent = (a, article) => {
  const navpopup = a.navpopup;
  navpopup.hasPopupMenu = false;
  navpopup.pending = null;
  navpopup.redir = 0;
  resetPopupState(navpopup.ui);
  fillPopupSections({
    navpopup
  });
  if (getValueOf("popupDraggable")) {
    let dragHandle = getValueOf("popupDragHandle") || null;
    if (dragHandle && dragHandle !== "all") {
      dragHandle += navpopup.idNumber;
    }
    setTimeout(() => {
      navpopup.makeDraggable(dragHandle !== null && dragHandle !== void 0 ? dragHandle : void 0);
    }, 150);
  }
  if (getValueOf("popupRedlinkRemoval") && a.className === "new") {
    const link = popupRedlinkModel(article);
    navpopup.ui.redlink = link ? [{
      type: "break"
    }, {
      type: "link",
      link
    }] : null;
  }
};
var debugData = (navpopup) => {
  if (getValueOf("popupDebugging") && navpopup.idNumber) {
    navpopup.ui.debug = `idNumber=${navpopup.idNumber}, pending=${navpopup.pending}`;
  }
};
var newNavpopup = (a, article, parent) => {
  var _pg$idNumber;
  const navpopup = new Navpopup();
  navpopup.fuzz = 5;
  navpopup.delay = getValueOf("popupDelay") * 1e3;
  pg.idNumber = ((_pg$idNumber = pg.idNumber) !== null && _pg$idNumber !== void 0 ? _pg$idNumber : 0) + 1;
  navpopup.idNumber = pg.idNumber;
  registerPopupState(navpopup.idNumber, navpopup.ui);
  navpopup.parentAnchor = a;
  navpopup.retry = () => {
    navpopup.abortDownloads();
    navpopup.article = new Title().fromAnchor(a);
    simplePopupContent(a, navpopup.article);
    nonsimplePopupContent(a, navpopup.article);
  };
  if (parent) {
    navpopup.parentPopup = parent;
  }
  navpopup.article = article;
  registerHooks(navpopup);
  return navpopup;
};
var shouldShowNonSimple = (a) => {
  return !getValueOf("simplePopups") || a.simpleNoMore;
};
var shouldShow = (a, option) => {
  if (shouldShowNonSimple(a)) {
    return getValueOf(option);
  }
  return window[option] !== void 0;
};
var nonsimplePopupContent = (a, article) => {
  let diff;
  let history;
  const params = parseParams(a.href);
  const oldid = params.oldid === void 0 ? null : params.oldid;
  if (shouldShow(a, "popupPreviewDiffs")) {
    ({
      diff
    } = params);
  }
  if (shouldShow(a, "popupPreviewHistory")) {
    history = params.action === "history";
  }
  a.navpopup.pending = 0;
  const referenceElement = footnoteTarget(a);
  if (referenceElement) {
    footnotePreview(referenceElement, a.navpopup);
  } else if (diff) {
    loadDiff(article, oldid, diff, a.navpopup);
  } else if (history) {
    loadAPIPreview("history", article, a.navpopup);
  } else if (shouldShowNonSimple(a) && pg.re.contribs.test(a.href)) {
    loadAPIPreview("contribs", article, a.navpopup);
  } else if (shouldShowNonSimple(a) && pg.re.backlinks.test(a.href)) {
    loadAPIPreview("backlinks", article, a.navpopup);
  } else if (
    // FIXME should be able to get all preview combinations with options
    article.namespaceId() === pg.nsImageId && (shouldShow(a, "imagePopupsForImages") || !anchorContainsImage(a))
  ) {
    loadAPIPreview("imagepagepreview", article, a.navpopup);
    loadImage(article, a.navpopup);
  } else {
    if (article.namespaceId() === pg.nsCategoryId && shouldShow(a, "popupCategoryMembers")) {
      loadAPIPreview("category", article, a.navpopup);
    } else if ((article.namespaceId() === pg.nsUserId || article.namespaceId() === pg.nsUsertalkId) && shouldShow(a, "popupUserInfo")) {
      loadAPIPreview("userinfo", article, a.navpopup);
    }
    if (shouldShowNonSimple(a)) {
      startArticlePreview(article, oldid, a.navpopup);
    }
  }
};
var pendingNavpopTask = (navpop) => {
  var _navpop$pending;
  if (navpop && navpop.pending === null) {
    navpop.pending = 0;
  }
  navpop.pending = ((_navpop$pending = navpop.pending) !== null && _navpop$pending !== void 0 ? _navpop$pending : 0) + 1;
  navpop.ui.loading = true;
  debugData(navpop);
};
var completedNavpopTask = (navpop) => {
  if (navpop && navpop.pending) {
    --navpop.pending;
    navpop.ui.loading = navpop.pending > 0;
  }
  debugData(navpop);
};
var startArticlePreview = (article, oldid, navpop) => {
  navpop.redir = 0;
  loadPreview(article, oldid, navpop);
};
var loadPreview = (article, oldid, navpop) => {
  if (!navpop.redir) {
    navpop.originalArticle = article;
  }
  article.oldid = oldid;
  loadAPIPreview("revision", article, navpop);
};
var loadPreviewFromRedir = (redirMatch, navpop) => {
  const target = new Title().fromWikiText(redirMatch[2]);
  if (navpop.article.anchor) {
    target.anchor = navpop.article.anchor;
  }
  navpop.redir++;
  navpop.redirTarget = target;
  navpop.ui.redirActive = true;
  navpop.ui.redir.warn = redirLink(redirMatch[2], navpop.article);
  navpop.article = target;
  fillPopupSections({
    redir: true,
    redirTarget: target,
    navpopup: navpop
  });
  return loadPreview(target, null, navpop);
};
var isApiResponseJSON = (data) => {
  const trimmed = data === null || data === void 0 ? void 0 : data.trim();
  if (!trimmed || !trimmed.startsWith("{")) {
    return false;
  }
  try {
    const parsed = JSON.parse(trimmed);
    return "batchcomplete" in parsed || "warnings" in parsed;
  } catch {
    return false;
  }
};
var insertPreview = (download) => {
  if (!download.owner) {
    return;
  }
  if (isApiResponseJSON(download.data)) {
    errlog("Refusing to render a raw API response as the preview");
    download.owner.previewFailed();
    return;
  }
  const redirMatch = pg.re.redirect.exec(download.data);
  if (download.owner.redir === 0 && redirMatch) {
    loadPreviewFromRedir(redirMatch, download.owner);
    return;
  }
  if (download.owner.visible || !getValueOf("popupLazyPreviews")) {
    insertPreviewNow(download);
  } else {
    const id = download.owner.redir ? "PREVIEW_REDIR_HOOK" : "PREVIEW_HOOK";
    download.owner.addHook(() => {
      insertPreviewNow(download);
      return true;
    }, "unhide", "after", id);
  }
};
var insertPreviewNow = (download) => {
  var _download$data;
  if (!download.owner) {
    return;
  }
  const wikiText = (_download$data = download.data) !== null && _download$data !== void 0 ? _download$data : "";
  const navpop = download.owner;
  const art = navpop.redir ? navpop.redirTarget : navpop.originalArticle;
  makeFixDabs(wikiText, navpop);
  if (getValueOf("popupSummaryData")) {
    navpop.ui.htmlData = getPageInfo(wikiText, download);
  }
  let imagePage = "";
  imagePage = art.namespaceId() === pg.nsImageId ? art.toString() : getValidImageFromWikiText(wikiText);
  if (imagePage) {
    loadImage(Title.fromWikiText(imagePage), navpop);
  }
  if (getValueOf("popupPreviews")) {
    insertArticlePreview(download, art, navpop);
  }
};
var insertArticlePreview = (download, art, navpop) => {
  if (download && typeof download.data === "string") {
    const data = download.data;
    if (art.namespaceId() === pg.nsTemplateId && getValueOf("popupPreviewRawTemplates")) {
      const htmlContent = `<span class="popup-template-source">${entify(data).split("\n").join("<br>")}</span>`;
      navpop.ui.preview = [{
        kind: "html",
        htmlContent,
        hrBefore: true
      }];
    } else {
      void withLazy(({
        prepPreviewmaker
      }) => {
        prepPreviewmaker(data, art, navpop).showPreview();
      }, navpop);
    }
  }
};
var killPopup = function killPopup2() {
  var _pg$current$link;
  removeModifierKeyListener(this);
  if (getValueOf("popupShortcutKeys")) {
    rmPopupShortcuts();
  }
  if (!pg) {
    return;
  }
  const popup = (_pg$current$link = pg.current.link) === null || _pg$current$link === void 0 ? void 0 : _pg$current$link.navpopup;
  if (popup && (!this || !popup.ui.pinned)) {
    popup.banish();
  }
  pg.current.link = null;
  return true;
};
var NAVIGATION_LINK_SELECTOR = [".catlinks", ".mw-changeslist", ".mw-editsection", ".mw-indicators", ".mw-jump-link", ".mw-portlet", ".mw-thanks", ".mw-userlink", ".mw-usertoollinks", ".printfooter"].join(", ");
var selectDelegatedAnchor = (event) => {
  const {
    target
  } = event;
  if (!(target instanceof Element)) {
    return null;
  }
  const anchor = target.closest("a");
  if (!(anchor instanceof HTMLAnchorElement) || !anchor.href) {
    return null;
  }
  if (anchor.getAttribute("nopopup") || anchor.getAttribute("data-nopopup")) {
    return null;
  }
  if (anchor.closest(NAVIGATION_LINK_SELECTOR)) {
    return null;
  }
  if (!getValueOf("popupTocLinks") && anchor.closest("#toc")) {
    return null;
  }
  if (!isPopupLink(anchor)) {
    return null;
  }
  const popupElement = anchor.closest(".navpopup");
  if (!popupElement) {
    let isWithinContainer = false;
    for (const container of tooltipContainers) {
      if (container.contains(anchor)) {
        isWithinContainer = true;
        break;
      }
    }
    if (!isWithinContainer) {
      return null;
    }
  }
  const owner = popupElement === null || popupElement === void 0 ? void 0 : popupElement.navpopup;
  return owner ? {
    anchor,
    popData: {
      owner
    }
  } : {
    anchor
  };
};
var installDelegatedTooltips = () => {
  if (delegatedListeners || popupsDisabled) {
    return;
  }
  const container = document.body;
  if (!container) {
    return;
  }
  const mouseover = (event) => {
    const selected = selectDelegatedAnchor(event);
    if (selected && !(event.relatedTarget instanceof Node && selected.anchor.contains(event.relatedTarget))) {
      mouseOverWikiLink.call(selected.anchor, event, selected.popData);
    }
  };
  const mouseout = (event) => {
    const selected = selectDelegatedAnchor(event);
    if (selected && !(event.relatedTarget instanceof Node && selected.anchor.contains(event.relatedTarget))) {
      mouseOutWikiLink.call(selected.anchor);
    }
  };
  const mousedown = (event) => {
    const selected = selectDelegatedAnchor(event);
    if (selected) {
      killPopup.call(selected.anchor);
    }
  };
  container.addEventListener("mouseover", mouseover);
  container.addEventListener("mouseout", mouseout);
  container.addEventListener("mousedown", mousedown);
  delegatedListeners = {
    container,
    mouseover,
    mouseout,
    mousedown
  };
};
var removeDelegatedTooltips = () => {
  if (!delegatedListeners) {
    return;
  }
  const {
    container,
    mouseover,
    mouseout,
    mousedown
  } = delegatedListeners;
  container.removeEventListener("mouseover", mouseover);
  container.removeEventListener("mouseout", mouseout);
  container.removeEventListener("mousedown", mousedown);
  delegatedListeners = null;
};
//! src/Navigation_popups/modules/mouseout.ts
var fuzzyCursorOffMenus = (_x, _y, _fuzz, parent) => {
  if (!parent) {
    return null;
  }
  const menus = parent.querySelectorAll(".popup-menu");
  for (const menu of menus) {
    if (menu.offsetWidth > 0) {
      return false;
    }
  }
  return true;
};
var mouseOutWikiLink = function mouseOutWikiLink2() {
  const self = this;
  removeModifierKeyListener(self);
  if (self.navpopup === null || self.navpopup === void 0) {
    return;
  }
  if (!self.navpopup.isVisible()) {
    self.navpopup.banish();
    return;
  }
  restoreTitle(self);
  Navpopup.tracker.addHook(posCheckerHook(self.navpopup));
};
var posCheckerHook = (navpop) => {
  return () => {
    if (!navpop.isVisible()) {
      return true;
    }
    if (navpop.ui.pinned || navpop.mainDiv.querySelector(":focus-visible")) {
      navpop.mouseLeavingTime = null;
      return false;
    }
    if (Navpopup.tracker.dirty) {
      return false;
    }
    const {
      x
    } = Navpopup.tracker;
    const {
      y
    } = Navpopup.tracker;
    const mouseOverNavpop = navpop.isWithin(x, y, navpop.fuzz) || !fuzzyCursorOffMenus(x, y, navpop.fuzz, navpop.mainDiv);
    let t = getValueOf("popupHideDelay");
    if (t) {
      t *= 1e3;
    }
    if (!t) {
      if (!mouseOverNavpop) {
        if (navpop.parentAnchor) {
          restoreTitle(navpop.parentAnchor);
        }
        navpop.banish();
        return true;
      }
      return false;
    }
    const d = Date.now();
    if (!navpop.mouseLeavingTime) {
      navpop.mouseLeavingTime = d;
      return false;
    }
    if (mouseOverNavpop) {
      navpop.mouseLeavingTime = null;
      return false;
    }
    if (d - navpop.mouseLeavingTime > t) {
      navpop.mouseLeavingTime = null;
      navpop.banish();
      return true;
    }
    return false;
  };
};
var runStopPopupTimer = (navpop) => {
  if (!navpop.stopPopupTimer) {
    navpop.stopPopupTimer = setInterval(posCheckerHook(navpop), 500);
    navpop.addHook(() => {
      clearInterval(navpop.stopPopupTimer);
    }, "hide", "before");
  }
};
//! src/Navigation_popups/modules/run.ts
var popups = () => {
  if (window.pg && !(window.pg instanceof HTMLElement)) {
    return;
  }
  window.pg = pg;
  const start = () => {
    setupPopups(() => {
      if (mw.util.getParamValue("autoimpl") === popupString("autoedit_version")) {
        autoEdit();
      }
    });
  };
  if (document.readyState === "complete") {
    start();
  } else {
    $(window).on("load", start);
  }
  (() => {
    let once = true;
    const dynamicContentHandler = ($content) => {
      if ($content.attr("id") === "mw-content-text" && once) {
        once = false;
        return;
      }
      const registerHooksForVisibleNavpops = () => {
        for (let i = 0; pg.current.links && i < pg.current.links.length; i++) {
          const navpop = pg.current.links[i].navpopup;
          if (!navpop || !navpop.isVisible()) {
            continue;
          }
          Navpopup.tracker.addHook(posCheckerHook(navpop));
        }
      };
      const doIt = () => {
        registerHooksForVisibleNavpops();
        $content.each((_index, element) => {
          element.ranSetupTooltipsAlready = false;
          setupTooltips(element);
        });
      };
      setupPopups(doIt);
    };
    mw.hook("wikipage.content").add(dynamicContentHandler);
    mw.hook("ext.echo.overlay.beforeShowingOverlay").add(($overlay) => {
      dynamicContentHandler($overlay.find(".mw-echo-state"));
    });
  })();
};
//! src/Navigation_popups/modules/revisionContent.ts
var mainSlotOf = (revision) => {
  var _revision$slots;
  return revision === null || revision === void 0 || (_revision$slots = revision.slots) === null || _revision$slots === void 0 ? void 0 : _revision$slots["main"];
};
var getRevisionContent = (revision) => {
  var _mainSlotOf$content, _mainSlotOf;
  const content = (_mainSlotOf$content = (_mainSlotOf = mainSlotOf(revision)) === null || _mainSlotOf === void 0 ? void 0 : _mainSlotOf.content) !== null && _mainSlotOf$content !== void 0 ? _mainSlotOf$content : revision === null || revision === void 0 ? void 0 : revision.content;
  return typeof content === "string" ? content : null;
};
var getRevisionContentModel = (revision) => {
  var _mainSlotOf$contentmo, _mainSlotOf2;
  const contentmodel = (_mainSlotOf$contentmo = (_mainSlotOf2 = mainSlotOf(revision)) === null || _mainSlotOf2 === void 0 ? void 0 : _mainSlotOf2.contentmodel) !== null && _mainSlotOf$contentmo !== void 0 ? _mainSlotOf$contentmo : revision === null || revision === void 0 ? void 0 : revision.contentmodel;
  return typeof contentmodel === "string" ? contentmodel : null;
};
//! src/Navigation_popups/modules/runtime.ts
var runtime = {
  pg,
  Title,
  anyChild,
  autoClickToken,
  entify,
  getJsObj,
  isRegExp,
  isString,
  joinPath,
  literalizeRegex,
  simplePrintf,
  getValueOf,
  popupString,
  tprintf,
  completedNavpopTask,
  insertPreview,
  mouseOverWikiLink2: mouseOverWikiLink22,
  newNavpopup,
  pendingNavpopTask,
  setupTooltips,
  generalLink,
  getMwApi,
  getPageWithCaching,
  getPageInfo,
  getPopupStateById,
  getRevisionContent,
  getRevisionContentModel,
  startDownload,
  runStopPopupTimer,
  PopupPreview: PopupPreview_default2
};
//! src/Navigation_popups/Navigation_popups.ts
$(popups);

})();

/* </nowiki> */

