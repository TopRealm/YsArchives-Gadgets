/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @source {@link https://git.qiuwen.net.cn/InterfaceAdmin/QiuwenGadgets/src/branch/master/src/UtilDialog}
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

// dist/UtilDialog/UtilDialog.js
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
//! src/UtilDialog/UtilDialog.ts
var UtilDialog_exports = {};
__export(UtilDialog_exports, {
  oouiConfirmWithStyle: () => oouiConfirmWithStyle
});
module.exports = __toCommonJS(UtilDialog_exports);
//! src/UtilDialog/modules/oouiConfirmWithStyle.ts
var import_vue3 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
//! src/UtilDialog/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    Confirm: (0, import_ext_gadget.localize)({
      en: "Confirm",
      ja: "確認",
      "zh-hans": "确认",
      "zh-hant": "確認"
    }),
    Cancel: (0, import_ext_gadget.localize)({
      en: "Cancel",
      ja: "キャンセル",
      "zh-hans": "取消",
      "zh-hant": "取消"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
var OouiConfirmWithStyle_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "OouiConfirmWithStyle",
  props: {
    open: {
      type: Boolean,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    onConfirm: {
      type: Function,
      required: true
    },
    onCancel: {
      type: Function,
      required: true
    }
  },
  emits: ["update:open"],
  setup(__props, {
    expose: __expose,
    emit: __emit
  }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const close = () => {
      emit("update:open", false);
    };
    const confirm = () => {
      close();
      props.onConfirm();
    };
    const cancel = () => {
      close();
      props.onCancel();
    };
    const handleOpenChange = (open) => {
      emit("update:open", open);
      if (!open) {
        props.onCancel();
      }
    };
    const __returned__ = {
      props,
      emit,
      close,
      confirm,
      cancel,
      handleOpenChange,
      get CdxDialog() {
        return import_codex.CdxDialog;
      },
      get getMessage() {
        return getMessage;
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
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: $props.open,
    title: $props.message,
    "primary-action": {
      label: $setup.getMessage("Confirm"),
      actionType: "progressive"
    },
    "default-action": {
      label: $setup.getMessage("Cancel")
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onPrimary: $setup.confirm,
    onDefault: $setup.cancel
  }, null, 8, ["open", "title", "primary-action", "default-action"]);
}
//! src/UtilDialog/modules/OouiConfirmWithStyle.vue
OouiConfirmWithStyle_default.render = render;
OouiConfirmWithStyle_default.__file = "src\\UtilDialog\\modules\\OouiConfirmWithStyle.vue";
OouiConfirmWithStyle_default.__scopeId = "data-v-c32fc307";
var OouiConfirmWithStyle_default2 = OouiConfirmWithStyle_default;
//! src/UtilDialog/modules/oouiConfirmWithStyle.ts
var oouiConfirmWithStyle = (message) => new Promise((resolve) => {
  const root = document.createElement("div");
  document.body.append(root);
  let settled = false;
  const settle = (value) => {
    if (settled) {
      return;
    }
    settled = true;
    app.unmount();
    root.remove();
    resolve(value);
  };
  const app = (0, import_vue3.createApp)(OouiConfirmWithStyle_default2, {
    open: true,
    message,
    onConfirm: () => {
      settle(true);
    },
    onCancel: () => {
      settle(false);
    }
  });
  app.mount(root);
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL1V0aWxEaWFsb2cvVXRpbERpYWxvZy50cyIsICJzcmMvVXRpbERpYWxvZy9tb2R1bGVzL29vdWlDb25maXJtV2l0aFN0eWxlLnRzIiwgImRpc3QvVXRpbERpYWxvZy9zcmMvVXRpbERpYWxvZy9tb2R1bGVzL09vdWlDb25maXJtV2l0aFN0eWxlLnZ1ZSIsICJzcmMvVXRpbERpYWxvZy9tb2R1bGVzL2kxOG4udHMiLCAic2ZjLXRlbXBsYXRlOkU6XFxnaFJlcG9cXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcc3JjXFxVdGlsRGlhbG9nXFxtb2R1bGVzXFxPb3VpQ29uZmlybVdpdGhTdHlsZS52dWU/dHlwZT10ZW1wbGF0ZSIsICJzcmMvVXRpbERpYWxvZy9tb2R1bGVzL09vdWlDb25maXJtV2l0aFN0eWxlLnZ1ZSJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiZXhwb3J0IHt0eXBlIE9vdWlDb25maXJtV2l0aFN0eWxlLCBvb3VpQ29uZmlybVdpdGhTdHlsZX0gZnJvbSAnLi9tb2R1bGVzL29vdWlDb25maXJtV2l0aFN0eWxlJztcbiIsICJpbXBvcnQge3R5cGUgQXBwIGFzIFZ1ZUFwcCwgY3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IE9vdWlDb25maXJtV2l0aFN0eWxlIGZyb20gJy4vT291aUNvbmZpcm1XaXRoU3R5bGUudnVlJztcblxudHlwZSBPb3VpQ29uZmlybVdpdGhTdHlsZSA9IChtZXNzYWdlOiBzdHJpbmcpID0+IFByb21pc2U8Ym9vbGVhbj47XG5cbi8qKlxuICogU2hvdyBhIGNvbmZpcm1hdGlvbiBkaWFsb2cgYnVpbHQgd2l0aCBDb2RleCBhbmQgVnVlLlxuICpcbiAqIFZ1ZSBhbmQgQ29kZXggYXJlIGRlY2xhcmVkIGFzIGRlcGVuZGVuY2llcyBvZiBgZXh0LmdhZGdldC5VdGlsRGlhbG9nYCwgc28gdGhleSBhcmUgZ3VhcmFudGVlZCB0byBiZVxuICogbG9hZGVkIGJlZm9yZSB0aGlzIG1vZHVsZSBpcyBleGVjdXRlZC5cbiAqXG4gKiBAcGFyYW0ge3N0cmluZ30gbWVzc2FnZSBUaGUgbWVzc2FnZSB0byBkaXNwbGF5IGluIHRoZSBkaWFsb2dcbiAqIEByZXR1cm4ge1Byb21pc2U8Ym9vbGVhbj59IFJlc29sdmVzIHRvIGB0cnVlYCB3aGVuIHRoZSB1c2VyIGNvbmZpcm1zLCBgZmFsc2VgIHdoZW4gY2FuY2VsbGVkIG9yIGNsb3NlZFxuICovXG5jb25zdCBvb3VpQ29uZmlybVdpdGhTdHlsZTogT291aUNvbmZpcm1XaXRoU3R5bGUgPSAobWVzc2FnZTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuPiA9PlxuXHRuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuXHRcdGNvbnN0IHJvb3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0XHRkb2N1bWVudC5ib2R5LmFwcGVuZChyb290KTtcblxuXHRcdGxldCBzZXR0bGVkID0gZmFsc2U7XG5cdFx0Y29uc3Qgc2V0dGxlID0gKHZhbHVlOiBib29sZWFuKTogdm9pZCA9PiB7XG5cdFx0XHRpZiAoc2V0dGxlZCkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRzZXR0bGVkID0gdHJ1ZTtcblx0XHRcdGFwcC51bm1vdW50KCk7XG5cdFx0XHRyb290LnJlbW92ZSgpO1xuXHRcdFx0cmVzb2x2ZSh2YWx1ZSk7XG5cdFx0fTtcblxuXHRcdGNvbnN0IGFwcDogVnVlQXBwPEVsZW1lbnQ+ID0gY3JlYXRlQXBwKE9vdWlDb25maXJtV2l0aFN0eWxlLCB7XG5cdFx0XHRvcGVuOiB0cnVlLFxuXHRcdFx0bWVzc2FnZSxcblx0XHRcdG9uQ29uZmlybTogKCk6IHZvaWQgPT4ge1xuXHRcdFx0XHRzZXR0bGUodHJ1ZSk7XG5cdFx0XHR9LFxuXHRcdFx0b25DYW5jZWw6ICgpOiB2b2lkID0+IHtcblx0XHRcdFx0c2V0dGxlKGZhbHNlKTtcblx0XHRcdH0sXG5cdFx0fSk7XG5cdFx0YXBwLm1vdW50KHJvb3QpO1xuXHR9KTtcblxuZXhwb3J0IHt0eXBlIE9vdWlDb25maXJtV2l0aFN0eWxlLCBvb3VpQ29uZmlybVdpdGhTdHlsZX07XG4iLCAiPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7Q2R4RGlhbG9nfSBmcm9tICdAd2lraW1lZGlhL2NvZGV4JztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG5cdG9wZW46IGJvb2xlYW47XG5cdG1lc3NhZ2U6IHN0cmluZztcblx0b25Db25maXJtOiAoKSA9PiB2b2lkO1xuXHRvbkNhbmNlbDogKCkgPT4gdm9pZDtcbn0+KCk7XG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG5cdCd1cGRhdGU6b3Blbic6IFt2YWx1ZTogYm9vbGVhbl07XG59PigpO1xuXG5jb25zdCBjbG9zZSA9ICgpOiB2b2lkID0+IHtcblx0ZW1pdCgndXBkYXRlOm9wZW4nLCBmYWxzZSk7XG59O1xuXG5jb25zdCBjb25maXJtID0gKCk6IHZvaWQgPT4ge1xuXHRjbG9zZSgpO1xuXHRwcm9wcy5vbkNvbmZpcm0oKTtcbn07XG5cbmNvbnN0IGNhbmNlbCA9ICgpOiB2b2lkID0+IHtcblx0Y2xvc2UoKTtcblx0cHJvcHMub25DYW5jZWwoKTtcbn07XG5cbmNvbnN0IGhhbmRsZU9wZW5DaGFuZ2UgPSAob3BlbjogYm9vbGVhbik6IHZvaWQgPT4ge1xuXHRlbWl0KCd1cGRhdGU6b3BlbicsIG9wZW4pO1xuXHRpZiAoIW9wZW4pIHtcblx0XHRwcm9wcy5vbkNhbmNlbCgpO1xuXHR9XG59O1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1kaWFsb2dcblx0XHQ6b3Blbj1cIm9wZW5cIlxuXHRcdDp0aXRsZT1cIm1lc3NhZ2VcIlxuXHRcdDpwcmltYXJ5LWFjdGlvbj1cIntsYWJlbDogZ2V0TWVzc2FnZSgnQ29uZmlybScpLCBhY3Rpb25UeXBlOiAncHJvZ3Jlc3NpdmUnfVwiXG5cdFx0OmRlZmF1bHQtYWN0aW9uPVwie2xhYmVsOiBnZXRNZXNzYWdlKCdDYW5jZWwnKX1cIlxuXHRcdDp1c2UtY2xvc2UtYnV0dG9uPVwidHJ1ZVwiXG5cdFx0QHVwZGF0ZTpvcGVuPVwiaGFuZGxlT3BlbkNoYW5nZVwiXG5cdFx0QHByaW1hcnk9XCJjb25maXJtXCJcblx0XHRAZGVmYXVsdD1cImNhbmNlbFwiXG5cdC8+XG48L3RlbXBsYXRlPlxuXG48c3R5bGUgc2NvcGVkIGxhbmc9XCJsZXNzXCI+XG4uY2R4LWRpYWxvZyA6ZGVlcCguY2R4LWRpYWxvZ19fZm9vdGVyKSB7XG5cdGJvcmRlci10b3A6IDAuMXJlbSBzb2xpZCAjMDY0NWFkO1xuXHRkaXNwbGF5OiBmbGV4O1xuXHRqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWV2ZW5seTtcbn1cblxuLmNkeC1kaWFsb2cgOmRlZXAoLmNkeC1kaWFsb2dfX3RpdGxlKSB7XG5cdGZvbnQtc2l6ZTogMS4ycmVtO1xuXHRmb250LXdlaWdodDogNTAwO1xuXHRsaW5lLWhlaWdodDogMS44O1xuXHRwYWRkaW5nOiAwLjRlbSAwO1xufVxuPC9zdHlsZT5cbiIsICJpbXBvcnQge2xvY2FsaXplfSBmcm9tICdleHQuZ2FkZ2V0LmkxOG4nO1xuXG5jb25zdCBnZXRJMThuTWVzc2FnZXMgPSAoKSA9PiB7XG5cdHJldHVybiB7XG5cdFx0Q29uZmlybTogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdDb25maXJtJyxcblx0XHRcdGphOiAn56K66KqNJyxcblx0XHRcdCd6aC1oYW5zJzogJ+ehruiupCcsXG5cdFx0XHQnemgtaGFudCc6ICfnorroqo0nLFxuXHRcdH0pLFxuXHRcdENhbmNlbDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdDYW5jZWwnLFxuXHRcdFx0amE6ICfjgq3jg6Pjg7Pjgrvjg6snLFxuXHRcdFx0J3poLWhhbnMnOiAn5Y+W5raIJyxcblx0XHRcdCd6aC1oYW50JzogJ+WPlua2iCcsXG5cdFx0fSksXG5cdH07XG59O1xuXG5jb25zdCBpMThuTWVzc2FnZXMgPSBnZXRJMThuTWVzc2FnZXMoKTtcblxuY29uc3QgZ2V0TWVzc2FnZTogR2V0TWVzc2FnZXM8dHlwZW9mIGkxOG5NZXNzYWdlcz4gPSAoa2V5KSA9PiB7XG5cdHJldHVybiBpMThuTWVzc2FnZXNba2V5XSB8fCBrZXk7XG59O1xuXG5leHBvcnQge2dldE1lc3NhZ2V9O1xuIiwgImltcG9ydCB7IG9wZW5CbG9jayBhcyBfb3BlbkJsb2NrLCBjcmVhdGVCbG9jayBhcyBfY3JlYXRlQmxvY2sgfSBmcm9tIFwidnVlXCJcblxuZXhwb3J0IGZ1bmN0aW9uIHJlbmRlcihfY3R4LCBfY2FjaGUsICRwcm9wcywgJHNldHVwLCAkZGF0YSwgJG9wdGlvbnMpIHtcbiAgcmV0dXJuIChfb3BlbkJsb2NrKCksIF9jcmVhdGVCbG9jaygkc2V0dXBbXCJDZHhEaWFsb2dcIl0sIHtcbiAgICBvcGVuOiAkcHJvcHMub3BlbixcbiAgICB0aXRsZTogJHByb3BzLm1lc3NhZ2UsXG4gICAgXCJwcmltYXJ5LWFjdGlvblwiOiB7bGFiZWw6ICRzZXR1cC5nZXRNZXNzYWdlKCdDb25maXJtJyksIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9LFxuICAgIFwiZGVmYXVsdC1hY3Rpb25cIjoge2xhYmVsOiAkc2V0dXAuZ2V0TWVzc2FnZSgnQ2FuY2VsJyl9LFxuICAgIFwidXNlLWNsb3NlLWJ1dHRvblwiOiB0cnVlLFxuICAgIFwib25VcGRhdGU6b3BlblwiOiAkc2V0dXAuaGFuZGxlT3BlbkNoYW5nZSxcbiAgICBvblByaW1hcnk6ICRzZXR1cC5jb25maXJtLFxuICAgIG9uRGVmYXVsdDogJHNldHVwLmNhbmNlbFxuICB9LCBudWxsLCA4IC8qIFBST1BTICovLCBbXCJvcGVuXCIsIFwidGl0bGVcIiwgXCJwcmltYXJ5LWFjdGlvblwiLCBcImRlZmF1bHQtYWN0aW9uXCJdKSlcbn0iLCAiaW1wb3J0IHNjcmlwdCBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcVXRpbERpYWxvZ1xcXFxtb2R1bGVzXFxcXE9vdWlDb25maXJtV2l0aFN0eWxlLnZ1ZT90eXBlPXNjcmlwdFwiO2ltcG9ydCBcIkU6XFxcXGdoUmVwb1xcXFxZc0FyY2hpdmVzLUdhZGdldHNcXFxcc3JjXFxcXFV0aWxEaWFsb2dcXFxcbW9kdWxlc1xcXFxPb3VpQ29uZmlybVdpdGhTdHlsZS52dWU/dHlwZT1zdHlsZSZpbmRleD0wXCI7aW1wb3J0IHsgcmVuZGVyIH0gZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxZc0FyY2hpdmVzLUdhZGdldHNcXFxcc3JjXFxcXFV0aWxEaWFsb2dcXFxcbW9kdWxlc1xcXFxPb3VpQ29uZmlybVdpdGhTdHlsZS52dWU/dHlwZT10ZW1wbGF0ZVwiOyBzY3JpcHQucmVuZGVyID0gcmVuZGVyO3NjcmlwdC5fX2ZpbGUgPSBcInNyY1xcXFxVdGlsRGlhbG9nXFxcXG1vZHVsZXNcXFxcT291aUNvbmZpcm1XaXRoU3R5bGUudnVlXCI7c2NyaXB0Ll9fc2NvcGVJZCA9IFwiZGF0YS12LWMzMmZjMzA3XCI7ZXhwb3J0IGRlZmF1bHQgc2NyaXB0OyJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEscUJBQUEsQ0FBQTtBQUFBQyxTQUFBRCxvQkFBQTtFQUFBRSxzQkFBQUEsTUFBQUE7QUFBQSxDQUFBO0FBQUFDLE9BQUFDLFVBQUFDLGFBQUFMLGtCQUFBOztBQ0FBLElBQUFNLGNBQTRDQyxRQUFBLEtBQUE7O0FDQzVDLElBQUFDLGVBQXdCRCxRQUFBLGtCQUFBOztBQ0R4QixJQUFBRSxvQkFBdUJGLFFBQUEsaUJBQUE7QUFFdkIsSUFBTUcsa0JBQWtCQSxNQUFNO0FBQzdCLFNBQU87SUFDTkMsVUFBQSxHQUFTRixrQkFBQUcsVUFBUztNQUNqQkMsSUFBSTtNQUNKQyxJQUFJO01BQ0osV0FBVztNQUNYLFdBQVc7SUFDWixDQUFDO0lBQ0RDLFNBQUEsR0FBUU4sa0JBQUFHLFVBQVM7TUFDaEJDLElBQUk7TUFDSkMsSUFBSTtNQUNKLFdBQVc7TUFDWCxXQUFXO0lBQ1osQ0FBQztFQUNGO0FBQ0Q7QUFFQSxJQUFNRSxlQUFlTixnQkFBZ0I7QUFFckMsSUFBTU8sYUFBZ0RDLFNBQVE7QUFDN0QsU0FBT0YsYUFBYUUsR0FBRyxLQUFLQTtBQUM3Qjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FEbkJBLFVBQU1DLFFBQVFDO0FBT2QsVUFBTUMsT0FBT0M7QUFJYixVQUFNQyxRQUFRQSxNQUFZO0FBQ3pCRixXQUFLLGVBQWUsS0FBSztJQUMxQjtBQUVBLFVBQU1HLFVBQVVBLE1BQVk7QUFDM0JELFlBQU07QUFDTkosWUFBTU0sVUFBVTtJQUNqQjtBQUVBLFVBQU1DLFNBQVNBLE1BQVk7QUFDMUJILFlBQU07QUFDTkosWUFBTVEsU0FBUztJQUNoQjtBQUVBLFVBQU1DLG1CQUFvQkMsVUFBd0I7QUFDakRSLFdBQUssZUFBZVEsSUFBSTtBQUN4QixVQUFJLENBQUNBLE1BQU07QUFDVlYsY0FBTVEsU0FBUztNQUNoQjtJQUNEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FFbENBLElBQUFHLGNBQXFFdkIsUUFBQSxLQUFBO0FBRTlELFNBQVN3QixPQUFPQyxNQUFNQyxRQUFRQyxRQUFRQyxRQUFRQyxPQUFPQyxVQUFVO0FBQ3BFLFVBQUEsR0FBUVAsWUFBQVEsV0FBVyxJQUFBLEdBQUdSLFlBQUFTLGFBQWFKLE9BQU8sV0FBVyxHQUFHO0lBQ3RETixNQUFNSyxPQUFPTDtJQUNiVyxPQUFPTixPQUFPTztJQUNkLGtCQUFrQjtNQUFDQyxPQUFPUCxPQUFPbEIsV0FBVyxTQUFTO01BQUcwQixZQUFZO0lBQWE7SUFDakYsa0JBQWtCO01BQUNELE9BQU9QLE9BQU9sQixXQUFXLFFBQVE7SUFBQztJQUNyRCxvQkFBb0I7SUFDcEIsaUJBQWlCa0IsT0FBT1A7SUFDeEJnQixXQUFXVCxPQUFPWDtJQUNsQnFCLFdBQVdWLE9BQU9UO0VBQ3BCLEdBQUcsTUFBTSxHQUFlLENBQUMsUUFBUSxTQUFTLGtCQUFrQixnQkFBZ0IsQ0FBQztBQUMvRTs7QUNiOFZvQiw2QkFBT2YsU0FBU0E7QUFBT2UsNkJBQU9DLFNBQVM7QUFBcURELDZCQUFPRSxZQUFZO0FBQWtCLElBQU9DLGdDQUFRSDs7QUpjOWUsSUFBTTVDLHVCQUE4Q3VDLGFBQ25ELElBQUlTLFFBQVNDLGFBQVk7QUFDeEIsUUFBTUMsT0FBT0MsU0FBU0MsY0FBYyxLQUFLO0FBQ3pDRCxXQUFTRSxLQUFLQyxPQUFPSixJQUFJO0FBRXpCLE1BQUlLLFVBQVU7QUFDZCxRQUFNQyxTQUFVQyxXQUF5QjtBQUN4QyxRQUFJRixTQUFTO0FBQ1o7SUFDRDtBQUNBQSxjQUFVO0FBQ1ZHLFFBQUlDLFFBQVE7QUFDWlQsU0FBS1UsT0FBTztBQUNaWCxZQUFRUSxLQUFLO0VBQ2Q7QUFFQSxRQUFNQyxPQUFBLEdBQXVCdEQsWUFBQXlELFdBQVVqQiwrQkFBc0I7SUFDNURqQixNQUFNO0lBQ05ZO0lBQ0FoQixXQUFXQSxNQUFZO0FBQ3RCaUMsYUFBTyxJQUFJO0lBQ1o7SUFDQS9CLFVBQVVBLE1BQVk7QUFDckIrQixhQUFPLEtBQUs7SUFDYjtFQUNELENBQUM7QUFDREUsTUFBSUksTUFBTVosSUFBSTtBQUNmLENBQUM7IiwKICAibmFtZXMiOiBbIlV0aWxEaWFsb2dfZXhwb3J0cyIsICJfX2V4cG9ydCIsICJvb3VpQ29uZmlybVdpdGhTdHlsZSIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJfX3RvQ29tbW9uSlMiLCAiaW1wb3J0X3Z1ZTMiLCAicmVxdWlyZSIsICJpbXBvcnRfY29kZXgiLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAiZ2V0STE4bk1lc3NhZ2VzIiwgIkNvbmZpcm0iLCAibG9jYWxpemUiLCAiZW4iLCAiamEiLCAiQ2FuY2VsIiwgImkxOG5NZXNzYWdlcyIsICJnZXRNZXNzYWdlIiwgImtleSIsICJwcm9wcyIsICJfX3Byb3BzIiwgImVtaXQiLCAiX19lbWl0IiwgImNsb3NlIiwgImNvbmZpcm0iLCAib25Db25maXJtIiwgImNhbmNlbCIsICJvbkNhbmNlbCIsICJoYW5kbGVPcGVuQ2hhbmdlIiwgIm9wZW4iLCAiaW1wb3J0X3Z1ZTIiLCAicmVuZGVyIiwgIl9jdHgiLCAiX2NhY2hlIiwgIiRwcm9wcyIsICIkc2V0dXAiLCAiJGRhdGEiLCAiJG9wdGlvbnMiLCAib3BlbkJsb2NrIiwgImNyZWF0ZUJsb2NrIiwgInRpdGxlIiwgIm1lc3NhZ2UiLCAibGFiZWwiLCAiYWN0aW9uVHlwZSIsICJvblByaW1hcnkiLCAib25EZWZhdWx0IiwgIk9vdWlDb25maXJtV2l0aFN0eWxlX2RlZmF1bHQiLCAiX19maWxlIiwgIl9fc2NvcGVJZCIsICJPb3VpQ29uZmlybVdpdGhTdHlsZV9kZWZhdWx0MiIsICJQcm9taXNlIiwgInJlc29sdmUiLCAicm9vdCIsICJkb2N1bWVudCIsICJjcmVhdGVFbGVtZW50IiwgImJvZHkiLCAiYXBwZW5kIiwgInNldHRsZWQiLCAic2V0dGxlIiwgInZhbHVlIiwgImFwcCIsICJ1bm1vdW50IiwgInJlbW92ZSIsICJjcmVhdGVBcHAiLCAibW91bnQiXQp9Cg==
