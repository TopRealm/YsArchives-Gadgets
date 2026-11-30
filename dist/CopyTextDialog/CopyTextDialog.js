/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @source {@link https://git.qiuwen.net.cn/InterfaceAdmin/QiuwenGadgets/src/branch/master/src/CopyTextDialog}
 * @license CC-BY-SA-4.0 {@link https://www.qiuwenbaike.cn/wiki/H:CC-BY-SA-4.0}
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

// dist/CopyTextDialog/CopyTextDialog.js
function _createForOfIteratorHelper(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
      t && (r = t);
      var n = 0, F = function() {
      };
      return { s: F, n: function() {
        return n >= r.length ? { done: true } : { done: false, value: r[n++] };
      }, e: function(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, u = false;
  return { s: function() {
    t = t.call(r);
  }, n: function() {
    var r2 = t.next();
    return a = r2.done, r2;
  }, e: function(r2) {
    u = true, o = r2;
  }, f: function() {
    try {
      a || null == t.return || t.return();
    } finally {
      if (u) throw o;
    }
  } };
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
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
    var _iterator = _createForOfIteratorHelper(__getOwnPropNames(from)), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        let key = _step.value;
        if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
          get: () => from[key],
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", {
  value: true
}), mod);
//! src/CopyTextDialog/CopyTextDialog.ts
var CopyTextDialog_exports = {};
__export(CopyTextDialog_exports, {
  showCopyTextDialog: () => showCopyTextDialog
});
module.exports = __toCommonJS(CopyTextDialog_exports);
//! src/CopyTextDialog/modules/showCopyTextDialog.ts
var import_vue3 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
var CopyTextDialog_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "CopyTextDialog",
  props: {
    title: {
      type: String,
      required: true
    },
    items: {
      type: Array,
      required: true
    },
    copyLabel: {
      type: String,
      required: true
    },
    closeLabel: {
      type: String,
      required: true
    },
    onCopy: {
      type: Function,
      required: true
    },
    onClose: {
      type: Function,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const close = () => {
      props.onClose();
    };
    const handleOpenChange = (open) => {
      if (!open) {
        close();
      }
    };
    const copy = (text) => {
      void props.onCopy(text);
    };
    const cdxIconCopy = {
      path: "M13 19H1V7h6V1h12v12h-6zm-6-6V9H3v8h8v-4zm2-2h8V3H9z",
      shouldFlip: true
    };
    const __returned__ = {
      props,
      close,
      handleOpenChange,
      copy,
      cdxIconCopy,
      get CdxButton() {
        return import_codex.CdxButton;
      },
      get CdxDialog() {
        return import_codex.CdxDialog;
      },
      get CdxIcon() {
        return import_codex.CdxIcon;
      }
    };
    Object.defineProperty(__returned__, "__isScriptSetup", {
      enumerable: false,
      value: true
    });
    return __returned__;
  }
});
var import_vue2 = require("vue");
var _hoisted_1 = {
  class: "util-dialog-copy-list"
};
var _hoisted_2 = {
  key: 0,
  class: "util-dialog-copy-label"
};
var _hoisted_3 = {
  class: "util-dialog-copy-text"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: true,
    title: $props.title,
    "default-action": {
      label: $props.closeLabel
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onDefault: $setup.close
  }, {
    default: (0, import_vue2.withCtx)(() => [(0, import_vue2.createElementVNode)("div", _hoisted_1, [((0, import_vue2.openBlock)(true), (0, import_vue2.createElementBlock)(
      import_vue2.Fragment,
      null,
      (0, import_vue2.renderList)($props.items, (item) => {
        return (0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)("div", {
          key: item.text,
          class: "util-dialog-copy-item"
        }, [item.label ? ((0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)(
          "div",
          _hoisted_2,
          (0, import_vue2.toDisplayString)(item.label),
          1
          /* TEXT */
        )) : (0, import_vue2.createCommentVNode)("v-if", true), (0, import_vue2.createElementVNode)(
          "code",
          _hoisted_3,
          (0, import_vue2.toDisplayString)(item.text),
          1
          /* TEXT */
        ), (0, import_vue2.createVNode)($setup["CdxButton"], {
          weight: "normal",
          "aria-label": $props.copyLabel,
          onClick: ($event) => $setup.copy(item.text)
        }, {
          default: (0, import_vue2.withCtx)(() => [(0, import_vue2.createVNode)($setup["CdxIcon"], {
            icon: $setup.cdxIconCopy
          }), (0, import_vue2.createTextVNode)(
            " " + (0, import_vue2.toDisplayString)($props.copyLabel),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["aria-label", "onClick"])]);
      }),
      128
      /* KEYED_FRAGMENT */
    ))])]),
    _: 1
    /* STABLE */
  }, 8, ["title", "default-action"]);
}
//! src/CopyTextDialog/modules/CopyTextDialog.vue
CopyTextDialog_default.render = render;
CopyTextDialog_default.__file = "src\\CopyTextDialog\\modules\\CopyTextDialog.vue";
CopyTextDialog_default.__scopeId = "data-v-ab35f56c";
var CopyTextDialog_default2 = CopyTextDialog_default;
//! src/CopyTextDialog/modules/showCopyTextDialog.ts
var showCopyTextDialog = (options) => {
  const root = document.createElement("div");
  document.body.append(root);
  let app = null;
  let closed = false;
  const close = () => {
    if (closed) {
      return;
    }
    closed = true;
    app === null || app === void 0 || app.unmount();
    root.remove();
  };
  app = (0, import_vue3.createApp)(CopyTextDialog_default2, {
    title: options.title,
    items: options.items,
    copyLabel: options.copyLabel,
    closeLabel: options.closeLabel,
    onCopy: options.onCopy,
    onClose: close
  });
  app.mount(root);
};

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL0NvcHlUZXh0RGlhbG9nL0NvcHlUZXh0RGlhbG9nLnRzIiwgInNyYy9Db3B5VGV4dERpYWxvZy9tb2R1bGVzL3Nob3dDb3B5VGV4dERpYWxvZy50cyIsICJkaXN0L0NvcHlUZXh0RGlhbG9nL3NyYy9Db3B5VGV4dERpYWxvZy9tb2R1bGVzL0NvcHlUZXh0RGlhbG9nLnZ1ZSIsICJzZmMtdGVtcGxhdGU6RTpcXGdoUmVwb1xcWXNBcmNoaXZlcy1HYWRnZXRzXFxzcmNcXENvcHlUZXh0RGlhbG9nXFxtb2R1bGVzXFxDb3B5VGV4dERpYWxvZy52dWU/dHlwZT10ZW1wbGF0ZSIsICJzcmMvQ29weVRleHREaWFsb2cvbW9kdWxlcy9Db3B5VGV4dERpYWxvZy52dWUiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImV4cG9ydCB7dHlwZSBTaG93Q29weVRleHREaWFsb2csIHNob3dDb3B5VGV4dERpYWxvZ30gZnJvbSAnLi9tb2R1bGVzL3Nob3dDb3B5VGV4dERpYWxvZyc7XG4iLCAiaW1wb3J0IHt0eXBlIEFwcCBhcyBWdWVBcHAsIGNyZWF0ZUFwcH0gZnJvbSAndnVlJztcbmltcG9ydCBDb3B5VGV4dERpYWxvZyBmcm9tICcuL0NvcHlUZXh0RGlhbG9nLnZ1ZSc7XG5cbmludGVyZmFjZSBDb3B5SXRlbSB7XG5cdGxhYmVsPzogc3RyaW5nO1xuXHR0ZXh0OiBzdHJpbmc7XG59XG5cbnR5cGUgU2hvd0NvcHlUZXh0RGlhbG9nT3B0aW9ucyA9IHtcblx0dGl0bGU6IHN0cmluZztcblx0aXRlbXM6IENvcHlJdGVtW107XG5cdGNvcHlMYWJlbDogc3RyaW5nO1xuXHRjbG9zZUxhYmVsOiBzdHJpbmc7XG5cdG9uQ29weTogKHRleHQ6IHN0cmluZykgPT4gdm9pZCB8IFByb21pc2U8dm9pZD47XG59O1xuXG50eXBlIFNob3dDb3B5VGV4dERpYWxvZyA9IChvcHRpb25zOiBTaG93Q29weVRleHREaWFsb2dPcHRpb25zKSA9PiB2b2lkO1xuXG4vKipcbiAqIFNob3cgYSBkaWFsb2cgdGhhdCBsaXN0cyBjb3B5YWJsZSB0ZXh0cyAoZWFjaCByb3cgaGFzIGEgY29weSBidXR0b24pLlxuICpcbiAqIEBwYXJhbSB7U2hvd0NvcHlUZXh0RGlhbG9nT3B0aW9uc30gb3B0aW9ucyBUaGUgZGlhbG9nIHRpdGxlLCBpdGVtcyBhbmQgbGFiZWxzXG4gKi9cbmNvbnN0IHNob3dDb3B5VGV4dERpYWxvZzogU2hvd0NvcHlUZXh0RGlhbG9nID0gKG9wdGlvbnMpID0+IHtcblx0Y29uc3Qgcm9vdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHRkb2N1bWVudC5ib2R5LmFwcGVuZChyb290KTtcblxuXHRsZXQgYXBwOiBWdWVBcHA8RWxlbWVudD4gfCBudWxsID0gbnVsbDtcblx0bGV0IGNsb3NlZCA9IGZhbHNlO1xuXHRjb25zdCBjbG9zZSA9ICgpOiB2b2lkID0+IHtcblx0XHRpZiAoY2xvc2VkKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGNsb3NlZCA9IHRydWU7XG5cdFx0YXBwPy51bm1vdW50KCk7XG5cdFx0cm9vdC5yZW1vdmUoKTtcblx0fTtcblxuXHRhcHAgPSBjcmVhdGVBcHAoQ29weVRleHREaWFsb2csIHtcblx0XHR0aXRsZTogb3B0aW9ucy50aXRsZSxcblx0XHRpdGVtczogb3B0aW9ucy5pdGVtcyxcblx0XHRjb3B5TGFiZWw6IG9wdGlvbnMuY29weUxhYmVsLFxuXHRcdGNsb3NlTGFiZWw6IG9wdGlvbnMuY2xvc2VMYWJlbCxcblx0XHRvbkNvcHk6IG9wdGlvbnMub25Db3B5LFxuXHRcdG9uQ2xvc2U6IGNsb3NlLFxuXHR9KTtcblx0YXBwLm1vdW50KHJvb3QpO1xufTtcblxuZXhwb3J0IHt0eXBlIENvcHlJdGVtLCB0eXBlIFNob3dDb3B5VGV4dERpYWxvZywgdHlwZSBTaG93Q29weVRleHREaWFsb2dPcHRpb25zLCBzaG93Q29weVRleHREaWFsb2d9O1xuIiwgIjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQge0NkeEJ1dHRvbiwgQ2R4RGlhbG9nLCBDZHhJY29ufSBmcm9tICdAd2lraW1lZGlhL2NvZGV4JztcblxuaW50ZXJmYWNlIENvcHlJdGVtIHtcblx0bGFiZWw/OiBzdHJpbmc7XG5cdHRleHQ6IHN0cmluZztcbn1cblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG5cdHRpdGxlOiBzdHJpbmc7XG5cdGl0ZW1zOiBDb3B5SXRlbVtdO1xuXHRjb3B5TGFiZWw6IHN0cmluZztcblx0Y2xvc2VMYWJlbDogc3RyaW5nO1xuXHRvbkNvcHk6ICh0ZXh0OiBzdHJpbmcpID0+IHZvaWQgfCBQcm9taXNlPHZvaWQ+O1xuXHRvbkNsb3NlOiAoKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3QgY2xvc2UgPSAoKTogdm9pZCA9PiB7XG5cdHByb3BzLm9uQ2xvc2UoKTtcbn07XG5cbmNvbnN0IGhhbmRsZU9wZW5DaGFuZ2UgPSAob3BlbjogYm9vbGVhbik6IHZvaWQgPT4ge1xuXHRpZiAoIW9wZW4pIHtcblx0XHRjbG9zZSgpO1xuXHR9XG59O1xuXG5jb25zdCBjb3B5ID0gKHRleHQ6IHN0cmluZyk6IHZvaWQgPT4ge1xuXHR2b2lkIHByb3BzLm9uQ29weSh0ZXh0KTtcbn07XG5cbi8qKlxuICogU1ZHIHBhdGhzIGlubGluZWQgZnJvbSBgQHdpa2ltZWRpYS9jb2RleC1pY29uc2AgdjIuOC4wLlxuICpcbiAqIE1lZGlhV2lraSBkb2VzIG5vdCBzaGlwIGEgUmVzb3VyY2VMb2FkZXIgbW9kdWxlIHRoYXQgYnVuZGxlc1xuICogYEB3aWtpbWVkaWEvY29kZXgtaWNvbnNgIChzZWUgaHR0cHM6Ly93d3cubWVkaWF3aWtpLm9yZy93aWtpL0NvZGV4KSxcbiAqIHNvIHRoZSBwYXRoIGRhdGEgaXMgY29waWVkIGhlcmUgdmVyYmF0aW0gYW5kIHJlbmRlcmVkIGFzIGlubGluZSBTVkdcbiAqIHRvIGtlZXAgdGhlIGdhZGdldCBzZWxmLWNvbnRhaW5lZCB3aGlsZSBzdGlsbCBzb3VyY2luZyB0aGUgaWNvbnNcbiAqIGZyb20gYEB3aWtpbWVkaWEvY29kZXgtaWNvbnNgLlxuICpcbiAqIEBzZWUge0BsaW5rIGh0dHBzOi8vZG9jLndpa2ltZWRpYS5vcmcvY29kZXgvbGF0ZXN0L2ljb25zL31cbiAqL1xuXG4vKiogUGF0aCBmb3IgYGNkeEljb25Db3B5YC4gKi9cbmNvbnN0IGNkeEljb25Db3B5ID0ge1xuXHRwYXRoOiAnTTEzIDE5SDFWN2g2VjFoMTJ2MTJoLTZ6bS02LTZWOUgzdjhoOHYtNHptMi0yaDhWM0g5eicsXG5cdHNob3VsZEZsaXA6IHRydWUsXG59O1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1kaWFsb2dcblx0XHQ6b3Blbj1cInRydWVcIlxuXHRcdDp0aXRsZT1cInRpdGxlXCJcblx0XHQ6ZGVmYXVsdC1hY3Rpb249XCJ7bGFiZWw6IGNsb3NlTGFiZWx9XCJcblx0XHQ6dXNlLWNsb3NlLWJ1dHRvbj1cInRydWVcIlxuXHRcdEB1cGRhdGU6b3Blbj1cImhhbmRsZU9wZW5DaGFuZ2VcIlxuXHRcdEBkZWZhdWx0PVwiY2xvc2VcIlxuXHQ+XG5cdFx0PGRpdiBjbGFzcz1cInV0aWwtZGlhbG9nLWNvcHktbGlzdFwiPlxuXHRcdFx0PGRpdiB2LWZvcj1cIml0ZW0gaW4gaXRlbXNcIiA6a2V5PVwiaXRlbS50ZXh0XCIgY2xhc3M9XCJ1dGlsLWRpYWxvZy1jb3B5LWl0ZW1cIj5cblx0XHRcdFx0PGRpdiB2LWlmPVwiaXRlbS5sYWJlbFwiIGNsYXNzPVwidXRpbC1kaWFsb2ctY29weS1sYWJlbFwiPnt7IGl0ZW0ubGFiZWwgfX08L2Rpdj5cblx0XHRcdFx0PGNvZGUgY2xhc3M9XCJ1dGlsLWRpYWxvZy1jb3B5LXRleHRcIj57eyBpdGVtLnRleHQgfX08L2NvZGU+XG5cdFx0XHRcdDxjZHgtYnV0dG9uIHdlaWdodD1cIm5vcm1hbFwiIDphcmlhLWxhYmVsPVwiY29weUxhYmVsXCIgQGNsaWNrPVwiY29weShpdGVtLnRleHQpXCI+XG5cdFx0XHRcdFx0PGNkeC1pY29uIDppY29uPVwiY2R4SWNvbkNvcHlcIiAvPlxuXHRcdFx0XHRcdHt7IGNvcHlMYWJlbCB9fVxuXHRcdFx0XHQ8L2NkeC1idXR0b24+XG5cdFx0XHQ8L2Rpdj5cblx0XHQ8L2Rpdj5cblx0PC9jZHgtZGlhbG9nPlxuPC90ZW1wbGF0ZT5cblxuPHN0eWxlIHNjb3BlZCBsYW5nPVwibGVzc1wiPlxuLnV0aWwtZGlhbG9nLWNvcHktbGlzdCB7XG5cdGRpc3BsYXk6IGZsZXg7XG5cdGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5cdGdhcDogMC43NXJlbTtcbn1cblxuLnV0aWwtZGlhbG9nLWNvcHktaXRlbSB7XG5cdGRpc3BsYXk6IGZsZXg7XG5cdGdhcDogMC41cmVtO1xuXHRmbGV4LXdyYXA6IHdyYXA7XG5cdGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cblxuLnV0aWwtZGlhbG9nLWNvcHktdGV4dCB7XG5cdGRpc3BsYXk6IGJsb2NrO1xuXHRwYWRkaW5nOiAwLjVyZW0gMC43NXJlbTtcblx0Ym9yZGVyOiAxcHggc29saWQgI2VhZWNmMDtcblx0Ym9yZGVyLXJhZGl1czogMC4yNXJlbTtcblx0YmFja2dyb3VuZDogI2Y4ZjlmYTtcblx0Y29sb3I6ICMyMDIxMjI7XG5cdGZvbnQtc2l6ZTogMC44NzVyZW07XG5cdHdvcmQtYnJlYWs6IGJyZWFrLWFsbDtcblx0ZmxleDogMSAxIDEwMCU7XG59XG48L3N0eWxlPlxuIiwgImltcG9ydCB7IHJlbmRlckxpc3QgYXMgX3JlbmRlckxpc3QsIEZyYWdtZW50IGFzIF9GcmFnbWVudCwgb3BlbkJsb2NrIGFzIF9vcGVuQmxvY2ssIGNyZWF0ZUVsZW1lbnRCbG9jayBhcyBfY3JlYXRlRWxlbWVudEJsb2NrLCB0b0Rpc3BsYXlTdHJpbmcgYXMgX3RvRGlzcGxheVN0cmluZywgY3JlYXRlQ29tbWVudFZOb2RlIGFzIF9jcmVhdGVDb21tZW50Vk5vZGUsIGNyZWF0ZUVsZW1lbnRWTm9kZSBhcyBfY3JlYXRlRWxlbWVudFZOb2RlLCBjcmVhdGVWTm9kZSBhcyBfY3JlYXRlVk5vZGUsIGNyZWF0ZVRleHRWTm9kZSBhcyBfY3JlYXRlVGV4dFZOb2RlLCB3aXRoQ3R4IGFzIF93aXRoQ3R4LCBjcmVhdGVCbG9jayBhcyBfY3JlYXRlQmxvY2sgfSBmcm9tIFwidnVlXCJcblxuY29uc3QgX2hvaXN0ZWRfMSA9IHsgY2xhc3M6IFwidXRpbC1kaWFsb2ctY29weS1saXN0XCIgfVxuY29uc3QgX2hvaXN0ZWRfMiA9IHtcbiAga2V5OiAwLFxuICBjbGFzczogXCJ1dGlsLWRpYWxvZy1jb3B5LWxhYmVsXCJcbn1cbmNvbnN0IF9ob2lzdGVkXzMgPSB7IGNsYXNzOiBcInV0aWwtZGlhbG9nLWNvcHktdGV4dFwiIH1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlbmRlcihfY3R4LCBfY2FjaGUsICRwcm9wcywgJHNldHVwLCAkZGF0YSwgJG9wdGlvbnMpIHtcbiAgcmV0dXJuIChfb3BlbkJsb2NrKCksIF9jcmVhdGVCbG9jaygkc2V0dXBbXCJDZHhEaWFsb2dcIl0sIHtcbiAgICBvcGVuOiB0cnVlLFxuICAgIHRpdGxlOiAkcHJvcHMudGl0bGUsXG4gICAgXCJkZWZhdWx0LWFjdGlvblwiOiB7bGFiZWw6ICRwcm9wcy5jbG9zZUxhYmVsfSxcbiAgICBcInVzZS1jbG9zZS1idXR0b25cIjogdHJ1ZSxcbiAgICBcIm9uVXBkYXRlOm9wZW5cIjogJHNldHVwLmhhbmRsZU9wZW5DaGFuZ2UsXG4gICAgb25EZWZhdWx0OiAkc2V0dXAuY2xvc2VcbiAgfSwge1xuICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJkaXZcIiwgX2hvaXN0ZWRfMSwgW1xuICAgICAgICAoX29wZW5CbG9jayh0cnVlKSwgX2NyZWF0ZUVsZW1lbnRCbG9jayhfRnJhZ21lbnQsIG51bGwsIF9yZW5kZXJMaXN0KCRwcm9wcy5pdGVtcywgKGl0ZW0pID0+IHtcbiAgICAgICAgICByZXR1cm4gKF9vcGVuQmxvY2soKSwgX2NyZWF0ZUVsZW1lbnRCbG9jayhcImRpdlwiLCB7XG4gICAgICAgICAgICBrZXk6IGl0ZW0udGV4dCxcbiAgICAgICAgICAgIGNsYXNzOiBcInV0aWwtZGlhbG9nLWNvcHktaXRlbVwiXG4gICAgICAgICAgfSwgW1xuICAgICAgICAgICAgKGl0ZW0ubGFiZWwpXG4gICAgICAgICAgICAgID8gKF9vcGVuQmxvY2soKSwgX2NyZWF0ZUVsZW1lbnRCbG9jayhcImRpdlwiLCBfaG9pc3RlZF8yLCBfdG9EaXNwbGF5U3RyaW5nKGl0ZW0ubGFiZWwpLCAxIC8qIFRFWFQgKi8pKVxuICAgICAgICAgICAgICA6IF9jcmVhdGVDb21tZW50Vk5vZGUoXCJ2LWlmXCIsIHRydWUpLFxuICAgICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcImNvZGVcIiwgX2hvaXN0ZWRfMywgX3RvRGlzcGxheVN0cmluZyhpdGVtLnRleHQpLCAxIC8qIFRFWFQgKi8pLFxuICAgICAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeEJ1dHRvblwiXSwge1xuICAgICAgICAgICAgICB3ZWlnaHQ6IFwibm9ybWFsXCIsXG4gICAgICAgICAgICAgIFwiYXJpYS1sYWJlbFwiOiAkcHJvcHMuY29weUxhYmVsLFxuICAgICAgICAgICAgICBvbkNsaWNrOiAkZXZlbnQgPT4gKCRzZXR1cC5jb3B5KGl0ZW0udGV4dCkpXG4gICAgICAgICAgICB9LCB7XG4gICAgICAgICAgICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgICAgICAgICAgICBfY3JlYXRlVk5vZGUoJHNldHVwW1wiQ2R4SWNvblwiXSwgeyBpY29uOiAkc2V0dXAuY2R4SWNvbkNvcHkgfSksXG4gICAgICAgICAgICAgICAgX2NyZWF0ZVRleHRWTm9kZShcIiBcIiArIF90b0Rpc3BsYXlTdHJpbmcoJHByb3BzLmNvcHlMYWJlbCksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICAgICAgXSksXG4gICAgICAgICAgICAgIF86IDEgLyogU1RBQkxFICovXG4gICAgICAgICAgICB9LCA4IC8qIFBST1BTICovLCBbXCJhcmlhLWxhYmVsXCIsIFwib25DbGlja1wiXSlcbiAgICAgICAgICBdKSlcbiAgICAgICAgfSksIDEyOCAvKiBLRVlFRF9GUkFHTUVOVCAqLykpXG4gICAgICBdKVxuICAgIF0pLFxuICAgIF86IDEgLyogU1RBQkxFICovXG4gIH0sIDggLyogUFJPUFMgKi8sIFtcInRpdGxlXCIsIFwiZGVmYXVsdC1hY3Rpb25cIl0pKVxufSIsICJpbXBvcnQgc2NyaXB0IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcWXNBcmNoaXZlcy1HYWRnZXRzXFxcXHNyY1xcXFxDb3B5VGV4dERpYWxvZ1xcXFxtb2R1bGVzXFxcXENvcHlUZXh0RGlhbG9nLnZ1ZT90eXBlPXNjcmlwdFwiO2ltcG9ydCBcIkU6XFxcXGdoUmVwb1xcXFxZc0FyY2hpdmVzLUdhZGdldHNcXFxcc3JjXFxcXENvcHlUZXh0RGlhbG9nXFxcXG1vZHVsZXNcXFxcQ29weVRleHREaWFsb2cudnVlP3R5cGU9c3R5bGUmaW5kZXg9MFwiO2ltcG9ydCB7IHJlbmRlciB9IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcWXNBcmNoaXZlcy1HYWRnZXRzXFxcXHNyY1xcXFxDb3B5VGV4dERpYWxvZ1xcXFxtb2R1bGVzXFxcXENvcHlUZXh0RGlhbG9nLnZ1ZT90eXBlPXRlbXBsYXRlXCI7IHNjcmlwdC5yZW5kZXIgPSByZW5kZXI7c2NyaXB0Ll9fZmlsZSA9IFwic3JjXFxcXENvcHlUZXh0RGlhbG9nXFxcXG1vZHVsZXNcXFxcQ29weVRleHREaWFsb2cudnVlXCI7c2NyaXB0Ll9fc2NvcGVJZCA9IFwiZGF0YS12LWFiMzVmNTZjXCI7ZXhwb3J0IGRlZmF1bHQgc2NyaXB0OyJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEseUJBQUEsQ0FBQTtBQUFBQyxTQUFBRCx3QkFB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Qy9DOztBQzlDd1ZDLHVCQUFPL0IsU0FBU0E7QUFBTytCLHVCQUFPQyxTQUFTO0FBQW1ERCx1QkFBT0UsWUFBWTtBQUFrQixJQUFPQywwQkFBUUg7O0FIdUJ0ZSxJQUFNeEQscUJBQTBDNEQsYUFBWTtBQUMzRCxRQUFNQyxPQUFPQyxTQUFTQyxjQUFjLEtBQUs7QUFDekNELFdBQVNFLEtBQUtDLE9BQU9KLElBQUk7QUFFekIsTUFBSUssTUFBOEI7QUFDbEMsTUFBSUMsU0FBUztBQUNiLFFBQU0xRCxRQUFRQSxNQUFZO0FBQ3pCLFFBQUkwRCxRQUFRO0FBQ1g7SUFDRDtBQUNBQSxhQUFTO0FBQ1RELFlBQUEsUUFBQUEsUUFBQSxVQUFBQSxJQUFLRSxRQUFRO0FBQ2JQLFNBQUtRLE9BQU87RUFDYjtBQUVBSCxTQUFBLEdBQU05RCxZQUFBa0UsV0FBVVgseUJBQWdCO0lBQy9CekIsT0FBTzBCLFFBQVExQjtJQUNmVSxPQUFPZ0IsUUFBUWhCO0lBQ2ZNLFdBQVdVLFFBQVFWO0lBQ25CZCxZQUFZd0IsUUFBUXhCO0lBQ3BCckIsUUFBUTZDLFFBQVE3QztJQUNoQkwsU0FBU0Q7RUFDVixDQUFDO0FBQ0R5RCxNQUFJSyxNQUFNVixJQUFJO0FBQ2Y7IiwKICAibmFtZXMiOiBbIkNvcHlUZXh0RGlhbG9nX2V4cG9ydHMiLCAiX19leHBvcnQiLCAic2hvd0NvcHlUZXh0RGlhbG9nIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIl9fdG9Db21tb25KUyIsICJpbXBvcnRfdnVlMyIsICJyZXF1aXJlIiwgImltcG9ydF9jb2RleCIsICJwcm9wcyIsICJfX3Byb3BzIiwgImNsb3NlIiwgIm9uQ2xvc2UiLCAiaGFuZGxlT3BlbkNoYW5nZSIsICJvcGVuIiwgImNvcHkiLCAidGV4dCIsICJvbkNvcHkiLCAiY2R4SWNvbkNvcHkiLCAicGF0aCIsICJzaG91bGRGbGlwIiwgImltcG9ydF92dWUyIiwgIl9ob2lzdGVkXzEiLCAiY2xhc3MiLCAiX2hvaXN0ZWRfMiIsICJrZXkiLCAiX2hvaXN0ZWRfMyIsICJyZW5kZXIiLCAiX2N0eCIsICJfY2FjaGUiLCAiJHByb3BzIiwgIiRzZXR1cCIsICIkZGF0YSIsICIkb3B0aW9ucyIsICJvcGVuQmxvY2siLCAiY3JlYXRlQmxvY2siLCAidGl0bGUiLCAibGFiZWwiLCAiY2xvc2VMYWJlbCIsICJvbkRlZmF1bHQiLCAiZGVmYXVsdCIsICJ3aXRoQ3R4IiwgImNyZWF0ZUVsZW1lbnRWTm9kZSIsICJjcmVhdGVFbGVtZW50QmxvY2siLCAiRnJhZ21lbnQiLCAicmVuZGVyTGlzdCIsICJpdGVtcyIsICJpdGVtIiwgInRvRGlzcGxheVN0cmluZyIsICJjcmVhdGVDb21tZW50Vk5vZGUiLCAiY3JlYXRlVk5vZGUiLCAid2VpZ2h0IiwgImNvcHlMYWJlbCIsICJvbkNsaWNrIiwgIiRldmVudCIsICJpY29uIiwgImNyZWF0ZVRleHRWTm9kZSIsICJfIiwgIkNvcHlUZXh0RGlhbG9nX2RlZmF1bHQiLCAiX19maWxlIiwgIl9fc2NvcGVJZCIsICJDb3B5VGV4dERpYWxvZ19kZWZhdWx0MiIsICJvcHRpb25zIiwgInJvb3QiLCAiZG9jdW1lbnQiLCAiY3JlYXRlRWxlbWVudCIsICJib2R5IiwgImFwcGVuZCIsICJhcHAiLCAiY2xvc2VkIiwgInVubW91bnQiLCAicmVtb3ZlIiwgImNyZWF0ZUFwcCIsICJtb3VudCJdCn0K
