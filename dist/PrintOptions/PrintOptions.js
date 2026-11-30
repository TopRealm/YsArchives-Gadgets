/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://en.wikipedia.org/wiki/MediaWiki:Gadget-PrintOptions.js}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/PrintOptions}
 * @author Derk-Jan Hartman, English Wikipedia Contributors and Qiuwen Baike Contributors.
 */

/**
 * Print options is a Gadget writen by Derk-Jan Hartman
 *
 * Licensed MIT and/or CC-BY-SA-4.0
 *
 * Copyright (c) 2010-2017 Derk-Jan Hartman
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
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

// dist/PrintOptions/PrintOptions.js
//! src/PrintOptions/PrintOptions.ts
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
var import_ext_gadget2 = require("ext.gadget.Util");
//! src/PrintOptions/modules/installPrintOptions.ts
var import_vue4 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
//! src/PrintOptions/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    Enhanced: (0, import_ext_gadget.localize)({
      en: "Hide interface elements",
      ja: "インターフェース要素を非表示",
      "zh-hans": "隐藏界面元素",
      "zh-hant": "隱藏介面元素"
    }),
    NoImages: (0, import_ext_gadget.localize)({
      en: "Hide images",
      ja: "画像を非表示",
      "zh-hans": "隐藏图片",
      "zh-hant": "隱藏圖片"
    }),
    NoReferences: (0, import_ext_gadget.localize)({
      en: "Hide references",
      ja: "脚注を非表示",
      "zh-hans": "隐藏参考文献",
      "zh-hant": "隱藏參考文獻"
    }),
    NoTableOfContents: (0, import_ext_gadget.localize)({
      en: "Hide table of contents",
      ja: "目次を非表示",
      "zh-hans": "隐藏目录",
      "zh-hant": "隱藏目錄"
    }),
    NoBackground: (0, import_ext_gadget.localize)({
      en: "Remove backgrounds (your browser may override this setting)",
      ja: "背景を削除（ブラウザーがこの設定を上書きする場合があります）",
      "zh-hans": "移除背景（您的浏览器或可以覆盖本设置）",
      "zh-hant": "移除背景（您的瀏覽器或可覆蓋此設定）"
    }),
    BlackText: (0, import_ext_gadget.localize)({
      en: "Force all text to black",
      ja: "すべての文字を黒にする",
      "zh-hans": "强制将所有文字设置为黑色",
      "zh-hant": "強制將所有文字設定為黑色"
    }),
    Print: (0, import_ext_gadget.localize)({
      en: "Print",
      ja: "印刷",
      "zh-hans": "打印",
      "zh-hant": "列印"
    }),
    "Print this page": (0, import_ext_gadget.localize)({
      en: "Print this page",
      ja: "このページを印刷に",
      "zh-hans": "打印此页面",
      "zh-hant": "列印此頁面"
    }),
    Cancel: (0, import_ext_gadget.localize)({
      en: "Cancel",
      ja: "キャンセル",
      zh: "取消"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
var import_vue2 = require("vue");
var App_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "App",
  props: {
    state: {
      type: Object,
      required: true
    }
  },
  emits: ["update:open", "print"],
  setup(__props, {
    expose: __expose,
    emit: __emit
  }) {
    __expose();
    const props = __props;
    const emit = __emit;
    const options = (0, import_vue2.reactive)({
      enhanced: true,
      noimages: false,
      norefs: false,
      notoc: false,
      nobackground: false,
      blacktext: true
    });
    const print = () => {
      const selectedOptions = {
        ...options
      };
      emit("update:open", false);
      window.setTimeout(() => emit("print", selectedOptions), 300);
    };
    const __returned__ = {
      props,
      emit,
      options,
      print,
      get CdxCheckbox() {
        return import_codex.CdxCheckbox;
      },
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
var import_vue3 = require("vue");
var _hoisted_1 = {
  class: "print-options"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue3.openBlock)(), (0, import_vue3.createBlock)($setup["CdxDialog"], {
    open: $setup.props.state.open,
    title: $setup.getMessage("Print this page"),
    "primary-action": {
      label: $setup.getMessage("Print"),
      actionType: "progressive"
    },
    "default-action": {
      label: $setup.getMessage("Cancel")
    },
    "use-close-button": true,
    "onUpdate:open": _cache[6] || (_cache[6] = ($event) => $setup.emit("update:open", $event)),
    onDefault: _cache[7] || (_cache[7] = ($event) => $setup.emit("update:open", false)),
    onPrimary: $setup.print
  }, {
    default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createElementVNode)("div", _hoisted_1, [(0, import_vue3.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.options.enhanced,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.options.enhanced = $event)
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
        (0, import_vue3.toDisplayString)($setup.getMessage("Enhanced")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue"]), (0, import_vue3.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.options.noimages,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.options.noimages = $event)
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
        (0, import_vue3.toDisplayString)($setup.getMessage("NoImages")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue"]), (0, import_vue3.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.options.norefs,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.options.norefs = $event)
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
        (0, import_vue3.toDisplayString)($setup.getMessage("NoReferences")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue"]), (0, import_vue3.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.options.notoc,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.options.notoc = $event)
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
        (0, import_vue3.toDisplayString)($setup.getMessage("NoTableOfContents")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue"]), (0, import_vue3.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.options.nobackground,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.options.nobackground = $event)
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
        (0, import_vue3.toDisplayString)($setup.getMessage("NoBackground")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue"]), (0, import_vue3.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.options.blacktext,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.options.blacktext = $event)
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
        (0, import_vue3.toDisplayString)($setup.getMessage("BlackText")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue"])])]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "primary-action", "default-action"]);
}
//! src/PrintOptions/App.vue
App_default.render = render;
App_default.__file = "src\\PrintOptions\\App.vue";
App_default.__scopeId = "data-v-b590411e";
var App_default2 = App_default;
//! src/PrintOptions/modules/applyPrintStyles.ts
var applyPrintStyles = ({
  enhanced,
  noimages,
  norefs,
  notoc,
  nobackground,
  blacktext
}) => {
  if (!enhanced) {
    var _iterator = _createForOfIteratorHelper(document.styleSheets), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        const stylesheet = _step.value;
        const {
          media
        } = stylesheet;
        if (!media) {
          continue;
        }
        if (media.mediaText && media.mediaText.includes("print")) {
          if (!media.mediaText.includes("screen")) {
            stylesheet.disabled = true;
          }
        } else if (media.mediaText && media.mediaText.includes("screen") && !media.mediaText.includes("print")) {
          try {
            media.appendMedium("print");
          } catch {
            media.mediaText += ",print";
          }
        }
        let rules;
        try {
          rules = stylesheet.cssRules;
        } catch {
          mw.log.warn("Not possible to correct stylesheet due to cross origin restrictions.");
          continue;
        }
        if (!rules) {
          continue;
        }
        for (let index = 0; index < rules.length; index++) {
          const rule = rules[index];
          if (!rule || rule.type !== CSSRule.MEDIA_RULE) {
            continue;
          }
          const mediaRule = rule;
          const hasPrint = Array.from(mediaRule.media).includes("print");
          const hasScreen = Array.from(mediaRule.media).includes("screen");
          if (hasPrint && !hasScreen) {
            stylesheet.deleteRule(index);
            index--;
          } else if (hasScreen && !hasPrint) {
            try {
              mediaRule.media.appendMedium("print");
            } catch {
              mediaRule.media.mediaText += ",print";
            }
          }
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  let printStyle = "";
  if (noimages) {
    printStyle += "img,.thumb{display:none}";
  }
  if (norefs) {
    printStyle += "#References,.mw-heading:has(#References){display:none}";
    printStyle += '.mw-headline[id="References"],ol.references,.reference{display:none}';
  }
  if (notoc) {
    printStyle += "#toc,.toc{display:none}";
  }
  if (nobackground) {
    printStyle += "*{background:none !important}";
  }
  if (blacktext) {
    printStyle += "*{color:#000 !important}";
  }
  if (printStyle) {
    var _document$querySelect;
    (_document$querySelect = document.querySelector("#printStyle")) === null || _document$querySelect === void 0 || _document$querySelect.remove();
    const styleTag = document.createElement("style");
    styleTag.id = "printStyle";
    styleTag.media = "print";
    styleTag.append(document.createTextNode(printStyle));
    document.head.append(styleTag);
  }
};
//! src/PrintOptions/modules/printPage.ts
var printPage = ($body, options) => {
  applyPrintStyles(options);
  const $footerLink = $body.find("div.printfooter a");
  $footerLink.text(decodeURI($footerLink.text()));
  window.print();
};
//! src/PrintOptions/modules/installPrintOptions.ts
var installPrintOptions = ($body) => {
  const $printLink = $body.find("#t-print a");
  if (!$printLink.length) {
    return;
  }
  $printLink.off("click");
  const printLink = $printLink.get(0);
  if (!printLink) {
    return;
  }
  const state = (0, import_vue4.reactive)({
    open: false
  });
  const root = document.createElement("div");
  $body.append(root);
  const app = (0, import_vue4.createApp)(App_default2, {
    state,
    "onUpdate:open": (open) => {
      state.open = open;
    },
    onPrint: (options) => {
      printPage($body, options);
    }
  });
  app.mount(root);
  printLink.addEventListener("click", (event) => {
    event.stopPropagation();
    event.preventDefault();
    state.open = true;
  }, true);
};
//! src/PrintOptions/PrintOptions.ts
void (0, import_ext_gadget2.getBody)().then(function printOptionsLoad($body) {
  if (mw.config.get("wgNamespaceNumber") < 0) {
    return;
  }
  setTimeout(() => installPrintOptions($body), 0);
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL1ByaW50T3B0aW9ucy9QcmludE9wdGlvbnMudHMiLCAic3JjL1ByaW50T3B0aW9ucy9tb2R1bGVzL2luc3RhbGxQcmludE9wdGlvbnMudHMiLCAiZGlzdC9QcmludE9wdGlvbnMvc3JjL1ByaW50T3B0aW9ucy9BcHAudnVlIiwgInNyYy9QcmludE9wdGlvbnMvbW9kdWxlcy9pMThuLnRzIiwgInNmYy10ZW1wbGF0ZTpFOlxcZ2hSZXBvXFxZc0FyY2hpdmVzLUdhZGdldHNcXHNyY1xcUHJpbnRPcHRpb25zXFxBcHAudnVlP3R5cGU9dGVtcGxhdGUiLCAic3JjL1ByaW50T3B0aW9ucy9BcHAudnVlIiwgInNyYy9QcmludE9wdGlvbnMvbW9kdWxlcy9hcHBseVByaW50U3R5bGVzLnRzIiwgInNyYy9QcmludE9wdGlvbnMvbW9kdWxlcy9wcmludFBhZ2UudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCB7Z2V0Qm9keX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcbmltcG9ydCB7aW5zdGFsbFByaW50T3B0aW9uc30gZnJvbSAnLi9tb2R1bGVzL2luc3RhbGxQcmludE9wdGlvbnMnO1xuXG52b2lkIGdldEJvZHkoKS50aGVuKGZ1bmN0aW9uIHByaW50T3B0aW9uc0xvYWQoJGJvZHkpIHtcblx0aWYgKG13LmNvbmZpZy5nZXQoJ3dnTmFtZXNwYWNlTnVtYmVyJykgPCAwKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cdC8vIFRoaXMgY2FuIGJlIGJlZm9yZSB0aGUgY2xpY2sgbGlzdGVuZXIgYnkgTVcgaXMgaW5zdGFsbGVkLiBJbnN0ZWFkLFxuXHQvLyByZS1hZGQgb3Vyc2VsdmVzIHRvIHRoZSBiYWNrIG9mIHRoZSBkb2N1bWVudC5yZWFkeSBsaXN0XG5cdC8vIHVzZSBhbiBhc3luY2hyb25vdXMgdGltZW91dCB0byBkbyB0aGlzLlxuXHRzZXRUaW1lb3V0KCgpID0+IGluc3RhbGxQcmludE9wdGlvbnMoJGJvZHkpLCAwKTtcbn0pO1xuIiwgImltcG9ydCB7dHlwZSBBcHAgYXMgVnVlQXBwLCBjcmVhdGVBcHAsIHJlYWN0aXZlfSBmcm9tICd2dWUnO1xuaW1wb3J0IEFwcCBmcm9tICcuLi9BcHAudnVlJztcbmltcG9ydCB0eXBlIHtQcmludE9wdGlvbnN9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHtwcmludFBhZ2V9IGZyb20gJy4vcHJpbnRQYWdlJztcblxuY29uc3QgaW5zdGFsbFByaW50T3B0aW9ucyA9ICgkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4pOiB2b2lkID0+IHtcblx0Y29uc3QgJHByaW50TGluayA9ICRib2R5LmZpbmQoJyN0LXByaW50IGEnKTtcblx0aWYgKCEkcHJpbnRMaW5rLmxlbmd0aCkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdC8vIFJlbW92ZSB0aGUgZGVmYXVsdCBwcmludCBjbGljayBsaXN0ZW5lcnMgYmVmb3JlIGluc3RhbGxpbmcgb3VyIG93blxuXHQkcHJpbnRMaW5rLm9mZignY2xpY2snKTtcblx0Y29uc3QgcHJpbnRMaW5rID0gJHByaW50TGluay5nZXQoMCk7XG5cdGlmICghcHJpbnRMaW5rKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3Qgc3RhdGUgPSByZWFjdGl2ZSh7b3BlbjogZmFsc2V9KTtcblx0Y29uc3Qgcm9vdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHQkYm9keS5hcHBlbmQocm9vdCk7XG5cdGNvbnN0IGFwcDogVnVlQXBwPEVsZW1lbnQ+ID0gY3JlYXRlQXBwKEFwcCwge1xuXHRcdHN0YXRlLFxuXHRcdCdvblVwZGF0ZTpvcGVuJzogKG9wZW46IGJvb2xlYW4pOiB2b2lkID0+IHtcblx0XHRcdHN0YXRlLm9wZW4gPSBvcGVuO1xuXHRcdH0sXG5cdFx0b25QcmludDogKG9wdGlvbnM6IFByaW50T3B0aW9ucyk6IHZvaWQgPT4ge1xuXHRcdFx0cHJpbnRQYWdlKCRib2R5LCBvcHRpb25zKTtcblx0XHR9LFxuXHR9KTtcblx0YXBwLm1vdW50KHJvb3QpO1xuXG5cdHByaW50TGluay5hZGRFdmVudExpc3RlbmVyKFxuXHRcdCdjbGljaycsXG5cdFx0KGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZCA9PiB7XG5cdFx0XHRldmVudC5zdG9wUHJvcGFnYXRpb24oKTtcblx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHRzdGF0ZS5vcGVuID0gdHJ1ZTtcblx0XHR9LFxuXHRcdHRydWVcblx0KTtcbn07XG5cbmV4cG9ydCB7aW5zdGFsbFByaW50T3B0aW9uc307XG4iLCAiPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7Q2R4Q2hlY2tib3gsIENkeERpYWxvZ30gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5pbXBvcnQgdHlwZSB7UHJpbnRPcHRpb25zfSBmcm9tICcuL21vZHVsZXMvdHlwZXMnO1xuaW1wb3J0IHtnZXRNZXNzYWdlfSBmcm9tICcuL21vZHVsZXMvaTE4bic7XG5pbXBvcnQge3JlYWN0aXZlfSBmcm9tICd2dWUnO1xuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcblx0c3RhdGU6IHtcblx0XHRvcGVuOiBib29sZWFuO1xuXHR9O1xufT4oKTtcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcblx0J3VwZGF0ZTpvcGVuJzogW3ZhbHVlOiBib29sZWFuXTtcblx0cHJpbnQ6IFtvcHRpb25zOiBQcmludE9wdGlvbnNdO1xufT4oKTtcblxuY29uc3Qgb3B0aW9ucyA9IHJlYWN0aXZlPFByaW50T3B0aW9ucz4oe1xuXHRlbmhhbmNlZDogdHJ1ZSxcblx0bm9pbWFnZXM6IGZhbHNlLFxuXHRub3JlZnM6IGZhbHNlLFxuXHRub3RvYzogZmFsc2UsXG5cdG5vYmFja2dyb3VuZDogZmFsc2UsXG5cdGJsYWNrdGV4dDogdHJ1ZSxcbn0pO1xuXG5jb25zdCBwcmludCA9ICgpOiB2b2lkID0+IHtcblx0Y29uc3Qgc2VsZWN0ZWRPcHRpb25zOiBQcmludE9wdGlvbnMgPSB7Li4ub3B0aW9uc307XG5cdGVtaXQoJ3VwZGF0ZTpvcGVuJywgZmFsc2UpO1xuXHR3aW5kb3cuc2V0VGltZW91dCgoKSA9PiBlbWl0KCdwcmludCcsIHNlbGVjdGVkT3B0aW9ucyksIDMwMCk7XG59O1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1kaWFsb2dcblx0XHQ6b3Blbj1cInByb3BzLnN0YXRlLm9wZW5cIlxuXHRcdDp0aXRsZT1cImdldE1lc3NhZ2UoJ1ByaW50IHRoaXMgcGFnZScpXCJcblx0XHQ6cHJpbWFyeS1hY3Rpb249XCJ7bGFiZWw6IGdldE1lc3NhZ2UoJ1ByaW50JyksIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9XCJcblx0XHQ6ZGVmYXVsdC1hY3Rpb249XCJ7bGFiZWw6IGdldE1lc3NhZ2UoJ0NhbmNlbCcpfVwiXG5cdFx0OnVzZS1jbG9zZS1idXR0b249XCJ0cnVlXCJcblx0XHRAdXBkYXRlOm9wZW49XCJlbWl0KCd1cGRhdGU6b3BlbicsICRldmVudClcIlxuXHRcdEBkZWZhdWx0PVwiZW1pdCgndXBkYXRlOm9wZW4nLCBmYWxzZSlcIlxuXHRcdEBwcmltYXJ5PVwicHJpbnRcIlxuXHQ+XG5cdFx0PGRpdiBjbGFzcz1cInByaW50LW9wdGlvbnNcIj5cblx0XHRcdDxjZHgtY2hlY2tib3ggdi1tb2RlbD1cIm9wdGlvbnMuZW5oYW5jZWRcIj57eyBnZXRNZXNzYWdlKCdFbmhhbmNlZCcpIH19PC9jZHgtY2hlY2tib3g+XG5cdFx0XHQ8Y2R4LWNoZWNrYm94IHYtbW9kZWw9XCJvcHRpb25zLm5vaW1hZ2VzXCI+e3sgZ2V0TWVzc2FnZSgnTm9JbWFnZXMnKSB9fTwvY2R4LWNoZWNrYm94PlxuXHRcdFx0PGNkeC1jaGVja2JveCB2LW1vZGVsPVwib3B0aW9ucy5ub3JlZnNcIj57eyBnZXRNZXNzYWdlKCdOb1JlZmVyZW5jZXMnKSB9fTwvY2R4LWNoZWNrYm94PlxuXHRcdFx0PGNkeC1jaGVja2JveCB2LW1vZGVsPVwib3B0aW9ucy5ub3RvY1wiPnt7IGdldE1lc3NhZ2UoJ05vVGFibGVPZkNvbnRlbnRzJykgfX08L2NkeC1jaGVja2JveD5cblx0XHRcdDxjZHgtY2hlY2tib3ggdi1tb2RlbD1cIm9wdGlvbnMubm9iYWNrZ3JvdW5kXCI+e3sgZ2V0TWVzc2FnZSgnTm9CYWNrZ3JvdW5kJykgfX08L2NkeC1jaGVja2JveD5cblx0XHRcdDxjZHgtY2hlY2tib3ggdi1tb2RlbD1cIm9wdGlvbnMuYmxhY2t0ZXh0XCI+e3sgZ2V0TWVzc2FnZSgnQmxhY2tUZXh0JykgfX08L2NkeC1jaGVja2JveD5cblx0XHQ8L2Rpdj5cblx0PC9jZHgtZGlhbG9nPlxuPC90ZW1wbGF0ZT5cblxuPHN0eWxlIHNjb3BlZCBsYW5nPVwibGVzc1wiPlxuLnByaW50LW9wdGlvbnMge1xuXHRkaXNwbGF5OiBmbGV4O1xuXHRmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuXHRnYXA6IDAuNXJlbTtcbn1cbjwvc3R5bGU+XG4iLCAiaW1wb3J0IHtsb2NhbGl6ZX0gZnJvbSAnZXh0LmdhZGdldC5pMThuJztcblxuY29uc3QgZ2V0STE4bk1lc3NhZ2VzID0gKCkgPT4ge1xuXHRyZXR1cm4ge1xuXHRcdEVuaGFuY2VkOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0hpZGUgaW50ZXJmYWNlIGVsZW1lbnRzJyxcblx0XHRcdGphOiAn44Kk44Oz44K/44O844OV44Kn44O844K56KaB57Sg44KS6Z2e6KGo56S6Jyxcblx0XHRcdCd6aC1oYW5zJzogJ+makOiXj+eVjOmdouWFg+e0oCcsXG5cdFx0XHQnemgtaGFudCc6ICfpmrHol4/ku4vpnaLlhYPntKAnLFxuXHRcdH0pLFxuXHRcdE5vSW1hZ2VzOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0hpZGUgaW1hZ2VzJyxcblx0XHRcdGphOiAn55S75YOP44KS6Z2e6KGo56S6Jyxcblx0XHRcdCd6aC1oYW5zJzogJ+makOiXj+WbvueJhycsXG5cdFx0XHQnemgtaGFudCc6ICfpmrHol4/lnJbniYcnLFxuXHRcdH0pLFxuXHRcdE5vUmVmZXJlbmNlczogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdIaWRlIHJlZmVyZW5jZXMnLFxuXHRcdFx0amE6ICfohJrms6jjgpLpnZ7ooajnpLonLFxuXHRcdFx0J3poLWhhbnMnOiAn6ZqQ6JeP5Y+C6ICD5paH54yuJyxcblx0XHRcdCd6aC1oYW50JzogJ+maseiXj+WPg+iAg+aWh+eNuycsXG5cdFx0fSksXG5cdFx0Tm9UYWJsZU9mQ29udGVudHM6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnSGlkZSB0YWJsZSBvZiBjb250ZW50cycsXG5cdFx0XHRqYTogJ+ebruasoeOCkumdnuihqOekuicsXG5cdFx0XHQnemgtaGFucyc6ICfpmpDol4/nm67lvZUnLFxuXHRcdFx0J3poLWhhbnQnOiAn6Zqx6JeP55uu6YyEJyxcblx0XHR9KSxcblx0XHROb0JhY2tncm91bmQ6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnUmVtb3ZlIGJhY2tncm91bmRzICh5b3VyIGJyb3dzZXIgbWF5IG92ZXJyaWRlIHRoaXMgc2V0dGluZyknLFxuXHRcdFx0amE6ICfog4zmma/jgpLliYrpmaTvvIjjg5bjg6njgqbjgrbjg7zjgYzjgZPjga7oqK3lrprjgpLkuIrmm7jjgY3jgZnjgovloLTlkIjjgYzjgYLjgorjgb7jgZnvvIknLFxuXHRcdFx0J3poLWhhbnMnOiAn56e76Zmk6IOM5pmv77yI5oKo55qE5rWP6KeI5Zmo5oiW5Y+v5Lul6KaG55uW5pys6K6+572u77yJJyxcblx0XHRcdCd6aC1oYW50JzogJ+enu+mZpOiDjOaZr++8iOaCqOeahOeAj+imveWZqOaIluWPr+imhuiTi+atpOioreWumu+8iScsXG5cdFx0fSksXG5cdFx0QmxhY2tUZXh0OiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0ZvcmNlIGFsbCB0ZXh0IHRvIGJsYWNrJyxcblx0XHRcdGphOiAn44GZ44G544Gm44Gu5paH5a2X44KS6buS44Gr44GZ44KLJyxcblx0XHRcdCd6aC1oYW5zJzogJ+W8uuWItuWwhuaJgOacieaWh+Wtl+iuvue9ruS4uum7keiJsicsXG5cdFx0XHQnemgtaGFudCc6ICflvLfliLblsIfmiYDmnInmloflrZfoqK3lrprngrrpu5HoibInLFxuXHRcdH0pLFxuXHRcdFByaW50OiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1ByaW50Jyxcblx0XHRcdGphOiAn5Y2w5Yi3Jyxcblx0XHRcdCd6aC1oYW5zJzogJ+aJk+WNsCcsXG5cdFx0XHQnemgtaGFudCc6ICfliJfljbAnLFxuXHRcdH0pLFxuXHRcdCdQcmludCB0aGlzIHBhZ2UnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1ByaW50IHRoaXMgcGFnZScsXG5cdFx0XHRqYTogJ+OBk+OBruODmuODvOOCuOOCkuWNsOWIt+OBqycsXG5cdFx0XHQnemgtaGFucyc6ICfmiZPljbDmraTpobXpnaInLFxuXHRcdFx0J3poLWhhbnQnOiAn5YiX5Y2w5q2k6aCB6Z2iJyxcblx0XHR9KSxcblx0XHRDYW5jZWw6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnQ2FuY2VsJyxcblx0XHRcdGphOiAn44Kt44Oj44Oz44K744OrJyxcblx0XHRcdHpoOiAn5Y+W5raIJyxcblx0XHR9KSxcblx0fTtcbn07XG5cbmNvbnN0IGkxOG5NZXNzYWdlcyA9IGdldEkxOG5NZXNzYWdlcygpO1xuXG5jb25zdCBnZXRNZXNzYWdlOiBHZXRNZXNzYWdlczx0eXBlb2YgaTE4bk1lc3NhZ2VzPiA9IChrZXkpID0+IHtcblx0cmV0dXJuIGkxOG5NZXNzYWdlc1trZXldIHx8IGtleTtcbn07XG5cbmV4cG9ydCB7Z2V0TWVzc2FnZX07XG4iLCAiaW1wb3J0IHsgdG9EaXNwbGF5U3RyaW5nIGFzIF90b0Rpc3BsYXlTdHJpbmcsIGNyZWF0ZVRleHRWTm9kZSBhcyBfY3JlYXRlVGV4dFZOb2RlLCB3aXRoQ3R4IGFzIF93aXRoQ3R4LCBjcmVhdGVWTm9kZSBhcyBfY3JlYXRlVk5vZGUsIGNyZWF0ZUVsZW1lbnRWTm9kZSBhcyBfY3JlYXRlRWxlbWVudFZOb2RlLCBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlQmxvY2sgYXMgX2NyZWF0ZUJsb2NrIH0gZnJvbSBcInZ1ZVwiXG5cbmNvbnN0IF9ob2lzdGVkXzEgPSB7IGNsYXNzOiBcInByaW50LW9wdGlvbnNcIiB9XG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RGlhbG9nXCJdLCB7XG4gICAgb3BlbjogJHNldHVwLnByb3BzLnN0YXRlLm9wZW4sXG4gICAgdGl0bGU6ICRzZXR1cC5nZXRNZXNzYWdlKCdQcmludCB0aGlzIHBhZ2UnKSxcbiAgICBcInByaW1hcnktYWN0aW9uXCI6IHtsYWJlbDogJHNldHVwLmdldE1lc3NhZ2UoJ1ByaW50JyksIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9LFxuICAgIFwiZGVmYXVsdC1hY3Rpb25cIjoge2xhYmVsOiAkc2V0dXAuZ2V0TWVzc2FnZSgnQ2FuY2VsJyl9LFxuICAgIFwidXNlLWNsb3NlLWJ1dHRvblwiOiB0cnVlLFxuICAgIFwib25VcGRhdGU6b3BlblwiOiBfY2FjaGVbNl0gfHwgKF9jYWNoZVs2XSA9ICRldmVudCA9PiAoJHNldHVwLmVtaXQoJ3VwZGF0ZTpvcGVuJywgJGV2ZW50KSkpLFxuICAgIG9uRGVmYXVsdDogX2NhY2hlWzddIHx8IChfY2FjaGVbN10gPSAkZXZlbnQgPT4gKCRzZXR1cC5lbWl0KCd1cGRhdGU6b3BlbicsIGZhbHNlKSkpLFxuICAgIG9uUHJpbWFyeTogJHNldHVwLnByaW50XG4gIH0sIHtcbiAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIF9ob2lzdGVkXzEsIFtcbiAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeENoZWNrYm94XCJdLCB7XG4gICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLm9wdGlvbnMuZW5oYW5jZWQsXG4gICAgICAgICAgXCJvblVwZGF0ZTptb2RlbFZhbHVlXCI6IF9jYWNoZVswXSB8fCAoX2NhY2hlWzBdID0gJGV2ZW50ID0+ICgoJHNldHVwLm9wdGlvbnMuZW5oYW5jZWQpID0gJGV2ZW50KSlcbiAgICAgICAgfSwge1xuICAgICAgICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgICAgICAgIF9jcmVhdGVUZXh0Vk5vZGUoX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnRW5oYW5jZWQnKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICBdKSxcbiAgICAgICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgICAgICB9LCA4IC8qIFBST1BTICovLCBbXCJtb2RlbFZhbHVlXCJdKSxcbiAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeENoZWNrYm94XCJdLCB7XG4gICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLm9wdGlvbnMubm9pbWFnZXMsXG4gICAgICAgICAgXCJvblVwZGF0ZTptb2RlbFZhbHVlXCI6IF9jYWNoZVsxXSB8fCAoX2NhY2hlWzFdID0gJGV2ZW50ID0+ICgoJHNldHVwLm9wdGlvbnMubm9pbWFnZXMpID0gJGV2ZW50KSlcbiAgICAgICAgfSwge1xuICAgICAgICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgICAgICAgIF9jcmVhdGVUZXh0Vk5vZGUoX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnTm9JbWFnZXMnKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICBdKSxcbiAgICAgICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgICAgICB9LCA4IC8qIFBST1BTICovLCBbXCJtb2RlbFZhbHVlXCJdKSxcbiAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeENoZWNrYm94XCJdLCB7XG4gICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLm9wdGlvbnMubm9yZWZzLFxuICAgICAgICAgIFwib25VcGRhdGU6bW9kZWxWYWx1ZVwiOiBfY2FjaGVbMl0gfHwgKF9jYWNoZVsyXSA9ICRldmVudCA9PiAoKCRzZXR1cC5vcHRpb25zLm5vcmVmcykgPSAkZXZlbnQpKVxuICAgICAgICB9LCB7XG4gICAgICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICAgICAgX2NyZWF0ZVRleHRWTm9kZShfdG9EaXNwbGF5U3RyaW5nKCRzZXR1cC5nZXRNZXNzYWdlKCdOb1JlZmVyZW5jZXMnKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICBdKSxcbiAgICAgICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgICAgICB9LCA4IC8qIFBST1BTICovLCBbXCJtb2RlbFZhbHVlXCJdKSxcbiAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeENoZWNrYm94XCJdLCB7XG4gICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLm9wdGlvbnMubm90b2MsXG4gICAgICAgICAgXCJvblVwZGF0ZTptb2RlbFZhbHVlXCI6IF9jYWNoZVszXSB8fCAoX2NhY2hlWzNdID0gJGV2ZW50ID0+ICgoJHNldHVwLm9wdGlvbnMubm90b2MpID0gJGV2ZW50KSlcbiAgICAgICAgfSwge1xuICAgICAgICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgICAgICAgIF9jcmVhdGVUZXh0Vk5vZGUoX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnTm9UYWJsZU9mQ29udGVudHMnKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICBdKSxcbiAgICAgICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgICAgICB9LCA4IC8qIFBST1BTICovLCBbXCJtb2RlbFZhbHVlXCJdKSxcbiAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeENoZWNrYm94XCJdLCB7XG4gICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLm9wdGlvbnMubm9iYWNrZ3JvdW5kLFxuICAgICAgICAgIFwib25VcGRhdGU6bW9kZWxWYWx1ZVwiOiBfY2FjaGVbNF0gfHwgKF9jYWNoZVs0XSA9ICRldmVudCA9PiAoKCRzZXR1cC5vcHRpb25zLm5vYmFja2dyb3VuZCkgPSAkZXZlbnQpKVxuICAgICAgICB9LCB7XG4gICAgICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICAgICAgX2NyZWF0ZVRleHRWTm9kZShfdG9EaXNwbGF5U3RyaW5nKCRzZXR1cC5nZXRNZXNzYWdlKCdOb0JhY2tncm91bmQnKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICBdKSxcbiAgICAgICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgICAgICB9LCA4IC8qIFBST1BTICovLCBbXCJtb2RlbFZhbHVlXCJdKSxcbiAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeENoZWNrYm94XCJdLCB7XG4gICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLm9wdGlvbnMuYmxhY2t0ZXh0LFxuICAgICAgICAgIFwib25VcGRhdGU6bW9kZWxWYWx1ZVwiOiBfY2FjaGVbNV0gfHwgKF9jYWNoZVs1XSA9ICRldmVudCA9PiAoKCRzZXR1cC5vcHRpb25zLmJsYWNrdGV4dCkgPSAkZXZlbnQpKVxuICAgICAgICB9LCB7XG4gICAgICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICAgICAgX2NyZWF0ZVRleHRWTm9kZShfdG9EaXNwbGF5U3RyaW5nKCRzZXR1cC5nZXRNZXNzYWdlKCdCbGFja1RleHQnKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICBdKSxcbiAgICAgICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgICAgICB9LCA4IC8qIFBST1BTICovLCBbXCJtb2RlbFZhbHVlXCJdKVxuICAgICAgXSlcbiAgICBdKSxcbiAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICB9LCA4IC8qIFBST1BTICovLCBbXCJvcGVuXCIsIFwidGl0bGVcIiwgXCJwcmltYXJ5LWFjdGlvblwiLCBcImRlZmF1bHQtYWN0aW9uXCJdKSlcbn0iLCAiaW1wb3J0IHNjcmlwdCBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcUHJpbnRPcHRpb25zXFxcXEFwcC52dWU/dHlwZT1zY3JpcHRcIjtpbXBvcnQgXCJFOlxcXFxnaFJlcG9cXFxcWXNBcmNoaXZlcy1HYWRnZXRzXFxcXHNyY1xcXFxQcmludE9wdGlvbnNcXFxcQXBwLnZ1ZT90eXBlPXN0eWxlJmluZGV4PTBcIjtpbXBvcnQgeyByZW5kZXIgfSBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcUHJpbnRPcHRpb25zXFxcXEFwcC52dWU/dHlwZT10ZW1wbGF0ZVwiOyBzY3JpcHQucmVuZGVyID0gcmVuZGVyO3NjcmlwdC5fX2ZpbGUgPSBcInNyY1xcXFxQcmludE9wdGlvbnNcXFxcQXBwLnZ1ZVwiO3NjcmlwdC5fX3Njb3BlSWQgPSBcImRhdGEtdi1iNTkwNDExZVwiO2V4cG9ydCBkZWZhdWx0IHNjcmlwdDsiLCAiaW1wb3J0IHR5cGUge1ByaW50T3B0aW9uc30gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IGFwcGx5UHJpbnRTdHlsZXMgPSAoe2VuaGFuY2VkLCBub2ltYWdlcywgbm9yZWZzLCBub3RvYywgbm9iYWNrZ3JvdW5kLCBibGFja3RleHR9OiBQcmludE9wdGlvbnMpOiB2b2lkID0+IHtcblx0aWYgKCFlbmhhbmNlZCkge1xuXHRcdGZvciAoY29uc3Qgc3R5bGVzaGVldCBvZiBkb2N1bWVudC5zdHlsZVNoZWV0cykge1xuXHRcdFx0Y29uc3Qge21lZGlhfSA9IHN0eWxlc2hlZXQ7XG5cdFx0XHRpZiAoIW1lZGlhKSB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXG5cdFx0XHRpZiAobWVkaWEubWVkaWFUZXh0ICYmIG1lZGlhLm1lZGlhVGV4dC5pbmNsdWRlcygncHJpbnQnKSkge1xuXHRcdFx0XHRpZiAoIW1lZGlhLm1lZGlhVGV4dC5pbmNsdWRlcygnc2NyZWVuJykpIHtcblx0XHRcdFx0XHRzdHlsZXNoZWV0LmRpc2FibGVkID0gdHJ1ZTtcblx0XHRcdFx0fVxuXHRcdFx0fSBlbHNlIGlmIChtZWRpYS5tZWRpYVRleHQgJiYgbWVkaWEubWVkaWFUZXh0LmluY2x1ZGVzKCdzY3JlZW4nKSAmJiAhbWVkaWEubWVkaWFUZXh0LmluY2x1ZGVzKCdwcmludCcpKSB7XG5cdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0bWVkaWEuYXBwZW5kTWVkaXVtKCdwcmludCcpO1xuXHRcdFx0XHR9IGNhdGNoIHtcblx0XHRcdFx0XHRtZWRpYS5tZWRpYVRleHQgKz0gJyxwcmludCc7XG5cdFx0XHRcdH1cblx0XHRcdH1cblxuXHRcdFx0bGV0IHJ1bGVzOiBDU1NSdWxlTGlzdCB8IG51bGw7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRydWxlcyA9IHN0eWxlc2hlZXQuY3NzUnVsZXM7XG5cdFx0XHR9IGNhdGNoIHtcblx0XHRcdFx0bXcubG9nLndhcm4oJ05vdCBwb3NzaWJsZSB0byBjb3JyZWN0IHN0eWxlc2hlZXQgZHVlIHRvIGNyb3NzIG9yaWdpbiByZXN0cmljdGlvbnMuJyk7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXG5cdFx0XHRpZiAoIXJ1bGVzKSB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXG5cdFx0XHRmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgcnVsZXMubGVuZ3RoOyBpbmRleCsrKSB7XG5cdFx0XHRcdGNvbnN0IHJ1bGUgPSBydWxlc1tpbmRleF07XG5cdFx0XHRcdGlmICghcnVsZSB8fCBydWxlLnR5cGUgIT09IENTU1J1bGUuTUVESUFfUlVMRSkge1xuXHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHR9XG5cblx0XHRcdFx0Y29uc3QgbWVkaWFSdWxlID0gcnVsZSBhcyBDU1NNZWRpYVJ1bGU7XG5cdFx0XHRcdGNvbnN0IGhhc1ByaW50ID0gQXJyYXkuZnJvbShtZWRpYVJ1bGUubWVkaWEpLmluY2x1ZGVzKCdwcmludCcpO1xuXHRcdFx0XHRjb25zdCBoYXNTY3JlZW4gPSBBcnJheS5mcm9tKG1lZGlhUnVsZS5tZWRpYSkuaW5jbHVkZXMoJ3NjcmVlbicpO1xuXHRcdFx0XHRpZiAoaGFzUHJpbnQgJiYgIWhhc1NjcmVlbikge1xuXHRcdFx0XHRcdHN0eWxlc2hlZXQuZGVsZXRlUnVsZShpbmRleCk7XG5cdFx0XHRcdFx0aW5kZXgtLTtcblx0XHRcdFx0fSBlbHNlIGlmIChoYXNTY3JlZW4gJiYgIWhhc1ByaW50KSB7XG5cdFx0XHRcdFx0dHJ5IHtcblx0XHRcdFx0XHRcdG1lZGlhUnVsZS5tZWRpYS5hcHBlbmRNZWRpdW0oJ3ByaW50Jyk7XG5cdFx0XHRcdFx0fSBjYXRjaCB7XG5cdFx0XHRcdFx0XHRtZWRpYVJ1bGUubWVkaWEubWVkaWFUZXh0ICs9ICcscHJpbnQnO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblx0fVxuXG5cdGxldCBwcmludFN0eWxlID0gJyc7XG5cdGlmIChub2ltYWdlcykge1xuXHRcdHByaW50U3R5bGUgKz0gJ2ltZywudGh1bWJ7ZGlzcGxheTpub25lfSc7XG5cdH1cblx0aWYgKG5vcmVmcykge1xuXHRcdC8vIHRoZSBcIlJlZmVyZW5jZXNcIiBoZWFkaW5nOiB0aGUgSUQgc2l0cyBvbiB0aGUgaGVhZGluZyBpdHNlbGYgdW5kZXIgUGFyc29pZCBhbmQgb25cblx0XHQvLyB0aGUgaW5uZXIgYC5tdy1oZWFkbGluZWAgc3BhbiB1bmRlciB0aGUgbGVnYWN5IHBhcnNlcjsgaGlkZSB0aGUgd3JhcHBlciBhcyB3ZWxsXG5cdFx0cHJpbnRTdHlsZSArPSAnI1JlZmVyZW5jZXMsLm13LWhlYWRpbmc6aGFzKCNSZWZlcmVuY2VzKXtkaXNwbGF5Om5vbmV9Jztcblx0XHQvLyBLZXB0IGZvciBoaXN0b3JpY2FsIHJlYXNvbnMgKGZvcm1lciBSZW1leEh0bWwpXG5cdFx0cHJpbnRTdHlsZSArPSAnLm13LWhlYWRsaW5lW2lkPVwiUmVmZXJlbmNlc1wiXSxvbC5yZWZlcmVuY2VzLC5yZWZlcmVuY2V7ZGlzcGxheTpub25lfSc7XG5cdH1cblx0aWYgKG5vdG9jKSB7XG5cdFx0cHJpbnRTdHlsZSArPSAnI3RvYywudG9je2Rpc3BsYXk6bm9uZX0nO1xuXHR9XG5cdGlmIChub2JhY2tncm91bmQpIHtcblx0XHRwcmludFN0eWxlICs9ICcqe2JhY2tncm91bmQ6bm9uZSAhaW1wb3J0YW50fSc7XG5cdH1cblx0aWYgKGJsYWNrdGV4dCkge1xuXHRcdHByaW50U3R5bGUgKz0gJyp7Y29sb3I6IzAwMCAhaW1wb3J0YW50fSc7XG5cdH1cblxuXHRpZiAocHJpbnRTdHlsZSkge1xuXHRcdGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyNwcmludFN0eWxlJyk/LnJlbW92ZSgpO1xuXHRcdGNvbnN0IHN0eWxlVGFnID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3R5bGUnKTtcblx0XHRzdHlsZVRhZy5pZCA9ICdwcmludFN0eWxlJztcblx0XHRzdHlsZVRhZy5tZWRpYSA9ICdwcmludCc7XG5cdFx0c3R5bGVUYWcuYXBwZW5kKGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKHByaW50U3R5bGUpKTtcblx0XHRkb2N1bWVudC5oZWFkLmFwcGVuZChzdHlsZVRhZyk7XG5cdH1cbn07XG5cbmV4cG9ydCB7YXBwbHlQcmludFN0eWxlc307XG4iLCAiaW1wb3J0IHR5cGUge1ByaW50T3B0aW9uc30gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQge2FwcGx5UHJpbnRTdHlsZXN9IGZyb20gJy4vYXBwbHlQcmludFN0eWxlcyc7XG5cbmNvbnN0IHByaW50UGFnZSA9ICgkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4sIG9wdGlvbnM6IFByaW50T3B0aW9ucyk6IHZvaWQgPT4ge1xuXHRhcHBseVByaW50U3R5bGVzKG9wdGlvbnMpO1xuXHRjb25zdCAkZm9vdGVyTGluayA9ICRib2R5LmZpbmQoJ2Rpdi5wcmludGZvb3RlciBhJyk7XG5cdCRmb290ZXJMaW5rLnRleHQoZGVjb2RlVVJJKCRmb290ZXJMaW5rLnRleHQoKSkpO1xuXHR3aW5kb3cucHJpbnQoKTtcbn07XG5cbmV4cG9ydCB7cHJpbnRQYWdlfTtcbiJdLAogICJtYXBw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LE9BQU90RCxTQUFTc0MsY0FBYyxLQUFLO0FBQ3pDTSxRQUFNSixPQUFPYyxJQUFJO0FBQ2pCLFFBQU1DLE9BQUEsR0FBdUI5SCxZQUFBK0gsV0FBVTVELGNBQUs7SUFDM0NsQjtJQUNBLGlCQUFrQkQsVUFBd0I7QUFDekNDLFlBQU1ELE9BQU9BO0lBQ2Q7SUFDQWdGLFNBQVV4RyxhQUFnQztBQUN6QzBGLGdCQUFVQyxPQUFPM0YsT0FBTztJQUN6QjtFQUNELENBQUM7QUFDRHNHLE1BQUlHLE1BQU1KLElBQUk7QUFFZEYsWUFBVU8saUJBQ1QsU0FDQ0MsV0FBNEI7QUFDNUJBLFVBQU1DLGdCQUFnQjtBQUN0QkQsVUFBTUUsZUFBZTtBQUNyQnBGLFVBQU1ELE9BQU87RUFDZCxHQUNBLElBQ0Q7QUFDRDs7QUR0Q0EsTUFBQSxHQUFLbEQsbUJBQUF3SSxTQUFRLEVBQUVDLEtBQUssU0FBU0MsaUJBQWlCckIsT0FBTztBQUNwRCxNQUFJN0IsR0FBR21ELE9BQU9iLElBQUksbUJBQW1CLElBQUksR0FBRztBQUMzQztFQUNEO0FBSUF6RixhQUFXLE1BQU1xRixvQkFBb0JMLEtBQUssR0FBRyxDQUFDO0FBQy9DLENBQUM7IiwKICAibmFtZXMiOiBbImltcG9ydF9leHRfZ2FkZ2V0MiIsICJyZXF1aXJlIiwgImltcG9ydF92dWU0IiwgImltcG9ydF9jb2RleCIsICJpbXBvcnRfZXh0X2dhZGdldCIsICJnZXRJMThuTWVzc2FnZXMiLCAiRW5oYW5jZWQiLCAibG9jYWxpemUiLCAiZW4iLCAiamEiLCAiTm9JbWFnZXMiLCAiTm9SZWZlcmVuY2VzIiwgIk5vVGFibGVPZkNvbnRlbnRzIiwgIk5vQmFja2dyb3VuZCIsICJCbGFja1RleHQiLCAiUHJpbnQiLCAiQ2FuY2VsIiwgInpoIiwgImkxOG5NZXNzYWdlcyIsICJnZXRNZXNzYWdlIiwgImtleSIsICJpbXBvcnRfdnVlMiIsICJwcm9wcyIsICJfX3Byb3BzIiwgImVtaXQiLCAiX19lbWl0IiwgIm9wdGlvbnMiLCAicmVhY3RpdmUiLCAiZW5oYW5jZWQiLCAibm9pbWFnZXMiLCAibm9yZWZzIiwgIm5vdG9jIiwgIm5vYmFja2dyb3VuZCIsICJibGFja3RleHQiLCAicHJpbnQiLCAic2VsZWN0ZWRPcHRpb25zIiwgIndpbmRvdyIsICJzZXRUaW1lb3V0IiwgImltcG9ydF92dWUzIiwgIl9ob2lzdGVkXzEiLCAiY2xhc3MiLCAicmVuZGVyIiwgIl9jdHgiLCAiX2NhY2hlIiwgIiRwcm9wcyIsICIkc2V0dXAiLCAiJGRhdGEiLCAiJG9wdGlvbnMiLCAib3BlbkJsb2NrIiwgImNyZWF0ZUJsb2NrIiwgIm9wZW4iLCAic3RhdGUiLCAidGl0bGUiLCAibGFiZWwiLCAiYWN0aW9uVHlwZSIsICIkZXZlbnQiLCAib25EZWZhdWx0IiwgIm9uUHJpbWFyeSIsICJkZWZhdWx0IiwgIndpdGhDdHgiLCAiY3JlYXRlRWxlbWVudFZOb2RlIiwgImNyZWF0ZVZOb2RlIiwgIm1vZGVsVmFsdWUiLCAiY3JlYXRlVGV4dFZOb2RlIiwgInRvRGlzcGxheVN0cmluZyIsICJfIiwgIkFwcF9kZWZhdWx0IiwgIl9fZmlsZSIsICJfX3Njb3BlSWQiLCAiQXBwX2RlZmF1bHQyIiwgImFwcGx5UHJpbnRTdHlsZXMiLCAiX2l0ZXJhdG9yIiwgIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyIiwgImRvY3VtZW50IiwgInN0eWxlU2hlZXRzIiwgIl9zdGVwIiwgInMiLCAibiIsICJkb25lIiwgInN0eWxlc2hlZXQiLCAidmFsdWUiLCAibWVkaWEiLCAibWVkaWFUZXh0IiwgImluY2x1ZGVzIiwgImRpc2FibGVkIiwgImFwcGVuZE1lZGl1bSIsICJydWxlcyIsICJjc3NSdWxlcyIsICJtdyIsICJsb2ciLCAid2FybiIsICJpbmRleCIsICJsZW5ndGgiLCAicnVsZSIsICJ0eXBlIiwgIkNTU1J1bGUiLCAiTUVESUFfUlVMRSIsICJtZWRpYVJ1bGUiLCAiaGFzUHJpbnQiLCAiQXJyYXkiLCAiZnJvbSIsICJoYXNTY3JlZW4iLCAiZGVsZXRlUnVsZSIsICJlcnIiLCAiZSIsICJmIiwgInByaW50U3R5bGUiLCAiX2RvY3VtZW50JHF1ZXJ5U2VsZWN0IiwgInF1ZXJ5U2VsZWN0b3IiLCAicmVtb3ZlIiwgInN0eWxlVGFnIiwgImNyZWF0ZUVsZW1lbnQiLCAiaWQiLCAiYXBwZW5kIiwgImNyZWF0ZVRleHROb2RlIiwgImhlYWQiLCAicHJpbnRQYWdlIiwgIiRib2R5IiwgIiRmb290ZXJMaW5rIiwgImZpbmQiLCAidGV4dCIsICJkZWNvZGVVUkkiLCAiaW5zdGFsbFByaW50T3B0aW9ucyIsICIkcHJpbnRMaW5rIiwgIm9mZiIsICJwcmludExpbmsiLCAiZ2V0IiwgInJvb3QiLCAiYXBwIiwgImNyZWF0ZUFwcCIsICJvblByaW50IiwgIm1vdW50IiwgImFkZEV2ZW50TGlzdGVuZXIiLCAiZXZlbnQiLCAic3RvcFByb3BhZ2F0aW9uIiwgInByZXZlbnREZWZhdWx0IiwgImdldEJvZHkiLCAidGhlbiIsICJwcmludE9wdGlvbnNMb2FkIiwgImNvbmZpZyJdCn0K
