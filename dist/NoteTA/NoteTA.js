/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-noteTA.js}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/NoteTA}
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

// dist/NoteTA/NoteTA.js
//! src/NoteTA/modules/util/ApiRetryFailError.ts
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
var ApiRetryFailError = class ApiRetryFailError2 extends Error {
  constructor(errors) {
    super("Api calls failed ".concat(errors.length, " time(s) in a row."));
    _defineProperty(this, "errors", void 0);
    this.name = "ApiRetryFailError";
    this.errors = [...errors];
  }
};
//! src/NoteTA/options.json
var portletClass = "x-noteTA-viewer";
var version = "1.0";
//! src/NoteTA/modules/api.ts
var import_ext_gadget = require("ext.gadget.Util");
var api = (0, import_ext_gadget.initMwApi)("NoteTA/".concat(version));
//! src/NoteTA/modules/parseWikitext.ts
var parseWithRetry = (args, count = 3, previousErrors = []) => {
  if (!count) {
    return $.Deferred().reject(new ApiRetryFailError(previousErrors));
  }
  const deferred = $.Deferred();
  void api.parse(...args).then((response) => {
    void deferred.resolve(response);
  }).catch((error) => {
    console.error(error);
    if (error && typeof error === "object" && "stack" in error) {
      previousErrors[previousErrors.length] = error.stack;
    } else {
      previousErrors[previousErrors.length] = String(error);
    }
    parseWithRetry(args, --count, previousErrors).then((newResponse) => {
      void deferred.resolve(newResponse);
    }).catch((newError) => {
      void deferred.reject(newError);
    });
  });
  return deferred;
};
var parseWikitext = (...args) => {
  return parseWithRetry(args);
};
//! src/NoteTA/modules/viewer.ts
var import_vue3 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
//! src/NoteTA/modules/i18n.ts
var import_ext_gadget2 = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    ApiRetryFailError: (0, import_ext_gadget2.localize)({
      en: "Api calls failed $1 time(s) in a row. Errors: ",
      "zh-hans": "Api 调用连续失败 $1 次，$1 次调用的错误分别为：",
      "zh-hant": "Api 調用連續失敗 $1 次，$1 次調用的錯誤分別為："
    }),
    Close: (0, import_ext_gadget2.localize)({
      en: "Close",
      "zh-hans": "关闭",
      "zh-hant": "關閉"
    }),
    Retry: (0, import_ext_gadget2.localize)({
      en: "Retry",
      "zh-hans": "重试",
      "zh-hant": "重試"
    }),
    ExpandCollapse: (0, import_ext_gadget2.localize)({
      en: "Show or hide content",
      "zh-hans": "显示/隐藏内容",
      "zh-hant": "顯示/隱藏內容"
    }),
    Loading: (0, import_ext_gadget2.localize)({
      en: "Loading...",
      "zh-hans": "正在加载……",
      "zh-hant": "正在載入……"
    }),
    Title: (0, import_ext_gadget2.localize)({
      en: "NoteTA",
      "zh-hans": "字词转换",
      "zh-hant": "字詞轉換"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
var ViewerDialog_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "ViewerDialog",
  props: {
    state: {
      type: Object,
      required: true
    },
    onRetry: {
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
    const __returned__ = {
      props,
      emit,
      close,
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
var _hoisted_1 = {
  key: 0
};
var _hoisted_2 = {
  key: 1,
  class: "x-noteTA-viewer-output"
};
var _hoisted_3 = {
  class: "error"
};
var _hoisted_4 = {
  key: 0
};
var _hoisted_5 = ["innerHTML"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: $props.state.open,
    title: $setup.getMessage("Title"),
    "default-action": {
      label: $setup.getMessage("Close")
    },
    "primary-action": $props.state.retryable ? {
      label: $setup.getMessage("Retry"),
      actionType: "progressive"
    } : void 0,
    "use-close-button": true,
    "onUpdate:open": _cache[0] || (_cache[0] = ($event) => $setup.emit("update:open", $event)),
    onDefault: $setup.close,
    onPrimary: $setup.props.onRetry
  }, {
    default: (0, import_vue2.withCtx)(() => [$props.state.loading ? ((0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)(
      "p",
      _hoisted_1,
      (0, import_vue2.toDisplayString)($setup.getMessage("Loading")),
      1
      /* TEXT */
    )) : $props.state.errorMessage ? ((0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)("div", _hoisted_2, [(0, import_vue2.createElementVNode)(
      "p",
      _hoisted_3,
      (0, import_vue2.toDisplayString)($props.state.errorMessage),
      1
      /* TEXT */
    ), $props.state.errors.length ? ((0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)("ol", _hoisted_4, [((0, import_vue2.openBlock)(true), (0, import_vue2.createElementBlock)(
      import_vue2.Fragment,
      null,
      (0, import_vue2.renderList)($props.state.errors, (error, index) => {
        return (0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)(
          "li",
          {
            key: index
          },
          (0, import_vue2.toDisplayString)(error),
          1
          /* TEXT */
        );
      }),
      128
      /* KEYED_FRAGMENT */
    ))])) : (0, import_vue2.createCommentVNode)("v-if", true)])) : ((0, import_vue2.openBlock)(), (0, import_vue2.createElementBlock)(
      import_vue2.Fragment,
      {
        key: 2
      },
      [(0, import_vue2.createCommentVNode)(" MediaWiki's parser returns sanitized HTML for this output. "), (0, import_vue2.createCommentVNode)(" eslint-disable-next-line vue/no-v-html "), (0, import_vue2.createElementVNode)("div", {
        class: "x-noteTA-viewer-output",
        innerHTML: $props.state.output
      }, null, 8, _hoisted_5)],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    ))]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "default-action", "primary-action", "onPrimary"]);
}
//! src/NoteTA/modules/ViewerDialog.vue
ViewerDialog_default.render = render;
ViewerDialog_default.__file = "src\\NoteTA\\modules\\ViewerDialog.vue";
ViewerDialog_default.__scopeId = "data-v-76b996d0";
var ViewerDialog_default2 = ViewerDialog_default;
//! src/NoteTA/modules/util/assert.ts
function assert(value, valueName) {
  if (!value) {
    throw new Error("Assert Fail, ".concat(valueName, " == false."));
  }
}
//! src/NoteTA/modules/util/convertCollapsibles.ts
var import_ext_gadget3 = require("ext.gadget.Util");
var convertCollapsibles = (html) => {
  const template = document.createElement("template");
  template.innerHTML = html;
  (0, import_ext_gadget3.unwrapSections)(template.content);
  var _iterator = _createForOfIteratorHelper(template.content.querySelectorAll(".mw-collapsible")), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      const collapsible = _step.value;
      const details = document.createElement("details");
      details.open = !collapsible.classList.contains("mw-collapsed");
      var _iterator2 = _createForOfIteratorHelper(collapsible.classList), _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
          const className = _step2.value;
          if (!["mw-collapsible", "mw-collapsed"].includes(className)) {
            details.classList.add(className);
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      var _iterator3 = _createForOfIteratorHelper(collapsible.attributes), _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
          const attribute = _step3.value;
          if (attribute.name !== "class") {
            details.setAttribute(attribute.name, attribute.value);
          }
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      const summary = document.createElement("summary");
      const heading = collapsible.querySelector(":scope > .mw-collapsible-heading, :scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6, :scope > dl, :scope > dt");
      if (heading) {
        while (heading.firstChild) {
          summary.append(heading.firstChild);
        }
        heading.remove();
      } else {
        summary.textContent = getMessage("ExpandCollapse");
      }
      details.append(summary, ...collapsible.childNodes);
      collapsible.replaceWith(details);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return template.innerHTML;
};
//! src/NoteTA/modules/initViewMap.ts
var viewerMap = /* @__PURE__ */ new Map();
//! src/NoteTA/modules/viewer.ts
var getViewer = ($body, hash) => {
  if (viewerMap.has(hash)) {
    const storedViewer = viewerMap.get(hash);
    assert(storedViewer, "viewer");
    return storedViewer;
  }
  const $targetElement = $body.find("#noteTA-".concat(hash));
  if (!$targetElement.length) {
    throw new Error(`Can't get Element "#noteTA-`.concat(hash, '".'));
  }
  const {
    wgPageName,
    wgUserVariant
  } = mw.config.get();
  class NoteTAViewer {
    constructor() {
      _defineProperty(this, "state", void 0);
      _defineProperty(this, "app", void 0);
      _defineProperty(this, "root", void 0);
      _defineProperty(this, "dataIsLoaded", void 0);
      _defineProperty(this, "executePromise", void 0);
      this.state = (0, import_vue3.reactive)({
        open: false,
        loading: false,
        output: "",
        errorMessage: "",
        errors: [],
        retryable: false
      });
      this.dataIsLoaded = false;
      this.root = document.createElement("div");
      $body.append(this.root);
      this.app = (0, import_vue3.createApp)(ViewerDialog_default2, {
        state: this.state,
        "onUpdate:open": (open) => {
          this.state.open = open;
        },
        onRetry: () => {
          this.doExecuteWrap();
        }
      });
      this.app.mount(this.root);
    }
    open() {
      this.state.open = true;
      this.doExecuteWrap();
    }
    destroy() {
      this.app.unmount();
      this.root.remove();
    }
    static getNoteTAParseText() {
      if (NoteTAViewer.noteTAParseText) {
        return $.Deferred().resolve(NoteTAViewer.noteTAParseText);
      }
      const $noteTAtitle = $targetElement.find(".noteTA-title");
      const actualTitle = wgPageName.replace(/_/g, " ");
      let wikitext = "";
      const titleDeferred = $.Deferred();
      if ($noteTAtitle.length) {
        const titleConv = $noteTAtitle.attr("data-noteta-code");
        assert(titleConv, "titleConv");
        let titleDesc = $noteTAtitle.attr("data-noteta-desc");
        if (titleDesc) {
          titleDesc = "（".concat(titleDesc, "）");
        } else {
          titleDesc = "";
        }
        wikitext += '<span style="float:right">{{edit|'.concat(actualTitle, "|section=0}}</span>\n");
        wikitext += "; 本文使用[[Help:字词转换处理|标题手工转换]]\n";
        wikitext += "* 转换标题为：-{D|".concat(titleConv, "}-").concat(titleDesc, "\n");
        wikitext += "* 实际标题为：-{R|".concat(actualTitle, "}-；当前显示为：-{|").concat(titleConv, "}-\n");
        void titleDeferred.resolve();
      } else {
        parseWikitext("{{noteTA/multititle|".concat(actualTitle, "}}"), {
          title: actualTitle,
          variant: "zh"
        }).then((resultHtml) => {
          const $multiTitle = $($.parseHTML(resultHtml)).find(".noteTA-multititle");
          if ($multiTitle.length) {
            wikitext += "; 本文[[Help:字词转换处理|标题可能经过转换]]\n* 转换标题为：";
            const textVariant = {};
            const variantText = {};
            var _iterator4 = _createForOfIteratorHelper($multiTitle.children()), _step4;
            try {
              for (_iterator4.s(); !(_step4 = _iterator4.n()).done; ) {
                const element = _step4.value;
                const $element = $(element);
                const variant = $element.attr("data-noteta-multititle-variant");
                assert(variant, "variant");
                const text = $element.text().trim();
                variantText[variant] = text;
                const textVariantArray = textVariant[text];
                if (textVariantArray) {
                  textVariantArray[textVariantArray.length] = variant;
                } else {
                  textVariant[text] = [variant];
                }
              }
            } catch (err) {
              _iterator4.e(err);
            } finally {
              _iterator4.f();
            }
            const titleConverted = variantText[wgUserVariant];
            const multiTitle = [];
            for (var _i = 0, _Object$values = Object.values(variantText); _i < _Object$values.length; _i++) {
              const text = _Object$values[_i];
              if (text === null || text === void 0) {
                continue;
              }
              const variants = textVariant[text];
              if (!variants) {
                continue;
              }
              var _iterator5 = _createForOfIteratorHelper(variants), _step5;
              try {
                for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
                  const variant = _step5.value;
                  variantText[variant] = null;
                }
              } catch (err) {
                _iterator5.e(err);
              } finally {
                _iterator5.f();
              }
              const variantsName = variants.map((variant) => "-{R|{{MediaWiki:Variantname-".concat(variant, "}}}-")).join("、");
              multiTitle[multiTitle.length] = "".concat(variantsName, "：-{R|").concat(text, "}-");
            }
            const subItemSeparator = "\n** ";
            wikitext += "".concat(subItemSeparator).concat(multiTitle.join(subItemSeparator));
            wikitext += "\n* 实际标题为：-{R|".concat(actualTitle, "}-；当前显示为：-{R|").concat(titleConverted, "}-\n");
          }
          void titleDeferred.resolve();
        }).catch((error) => {
          void titleDeferred.reject(error);
        });
      }
      const deferred = $.Deferred();
      titleDeferred.then(() => {
        const $noteTAgroups = $targetElement.find(".noteTA-group > *[data-noteta-group]");
        var _iterator6 = _createForOfIteratorHelper($noteTAgroups), _step6;
        try {
          for (_iterator6.s(); !(_step6 = _iterator6.n()).done; ) {
            const element = _step6.value;
            const $element = $(element);
            switch ($element.attr("data-noteta-group-source")) {
              case "template":
                wikitext += "{{CGroup/".concat($element.attr("data-noteta-group"), "}}\n");
                break;
              case "module":
                wikitext += "{{#invoke:CGroupViewer|dialog|".concat($element.attr("data-noteta-group"), "}}\n");
                break;
              case "none":
                wikitext += "; 本文使用的公共转换组“".concat($element.attr("data-noteta-group"), "”尚未创建\n");
                wikitext += "* {{edit|Module:CGroup/".concat($element.attr("data-noteta-group"), "|创建公共转换组“").concat($element.attr("data-noteta-group"), "”}}\n");
                break;
              default:
                wikitext += "; 未知公共转换组“".concat($element.attr("data-noteta-group"), "”来源“").concat($element.attr("data-noteta-group-source"), "”\n");
            }
          }
        } catch (err) {
          _iterator6.e(err);
        } finally {
          _iterator6.f();
        }
        const $noteTAlocal = $targetElement.find(".noteTA-local");
        if ($noteTAlocal.length) {
          wikitext += '<span style="float:right">{{edit|'.concat(actualTitle, "|section=0}}</span>\n");
          wikitext += "; 本文使用[[Help:字词转换处理|全文手工转换]]\n";
          const $noteTAlocals = $noteTAlocal.children("*[data-noteta-code]");
          var _iterator7 = _createForOfIteratorHelper($noteTAlocals), _step7;
          try {
            for (_iterator7.s(); !(_step7 = _iterator7.n()).done; ) {
              const element = _step7.value;
              const $element = $(element);
              let localDesc = $element.attr("data-noteta-desc");
              if (localDesc) {
                localDesc = "（".concat(localDesc, "）");
              } else {
                localDesc = "";
              }
              const localConv = $element.attr("data-noteta-code");
              wikitext += "* -{D|".concat(localConv, "}-").concat(localDesc, "当前显示为：-{").concat(localConv, "}-\n");
            }
          } catch (err) {
            _iterator7.e(err);
          } finally {
            _iterator7.f();
          }
        }
        wikitext += "{{noteTA/footer}}\n";
        NoteTAViewer.noteTAParseText = wikitext;
        void deferred.resolve(wikitext);
      }).catch((error) => {
        void deferred.reject(error);
      });
      return deferred;
    }
    doExecute() {
      if (this.dataIsLoaded) {
        return $.Deferred().resolve();
      }
      const deferred = $.Deferred();
      this.state.loading = true;
      this.state.errorMessage = "";
      this.state.errors = [];
      this.state.retryable = false;
      NoteTAViewer.getNoteTAParseText().then((wikitext) => parseWikitext(wikitext, {
        title: "Template:CGroup/-",
        variant: wgUserVariant
      })).then((parsedHtml) => {
        this.state.output = convertCollapsibles(parsedHtml);
        this.dataIsLoaded = true;
        void deferred.resolve(parsedHtml);
      }).catch((error) => {
        if (error instanceof ApiRetryFailError) {
          this.state.errorMessage = getMessage("ApiRetryFailError").replace(/\$1/g, error.errors.length.toString());
          this.state.errors = error.errors;
          this.state.retryable = true;
        } else {
          this.state.errorMessage = String(error);
        }
        void deferred.reject(error);
      }).always(() => {
        this.state.loading = false;
      });
      return deferred;
    }
    doExecuteWrap() {
      if (this.dataIsLoaded || this.executePromise) {
        return;
      }
      this.executePromise = this.doExecute();
      this.executePromise.always(() => {
        delete this.executePromise;
      });
    }
  }
  _defineProperty(NoteTAViewer, "noteTAParseText", void 0);
  const viewer = new NoteTAViewer();
  viewerMap.set(hash, viewer);
  return viewer;
};
var resetAllViewer = () => {
  var _iterator8 = _createForOfIteratorHelper(viewerMap.values()), _step8;
  try {
    for (_iterator8.s(); !(_step8 = _iterator8.n()).done; ) {
      const viewer = _step8.value;
      viewer.destroy();
    }
  } catch (err) {
    _iterator8.e(err);
  } finally {
    _iterator8.f();
  }
  viewerMap.clear();
};
//! src/NoteTA/modules/initGlobalMethods.ts
var portletId;
var initGlobalMethods = ($body) => {
  const globalMethods = {
    init() {
    },
    deInit() {
    }
  };
  const {
    skin
  } = mw.config.get();
  if (skin === "vector") {
    portletId = "p-noteTA";
    let $noteTATab;
    globalMethods.init = () => {
      if ($noteTATab || !portletId) {
        return;
      }
      const noteTATab = mw.util.addPortlet(portletId);
      if (!noteTATab) {
        return;
      }
      $noteTATab = $(noteTATab);
      $noteTATab.removeClass("mw-portlet-".concat(portletId)).addClass(["mw-portlet-".concat(portletId.replace("p-", "")), "vector-menu-tabs", "vector-menu-tabs-legacy"]);
      $body.find("#p-variants").after($noteTATab);
    };
    globalMethods.deInit = () => {
      if (!$noteTATab) {
        return;
      }
      $noteTATab.find("ul").empty();
      if (portletId) {
        mw.util.hidePortlet(portletId);
      }
    };
  } else if (skin === "vector-2022") {
    portletId = "p-associated-pages";
    globalMethods.deInit = () => {
      $body.find(".".concat(portletClass)).remove();
    };
  }
  return globalMethods;
};
//! src/NoteTA/NoteTA.ts
var import_ext_gadget4 = require("ext.gadget.Util");
//! src/NoteTA/modules/util/generatePortletLink.ts
var generatePortletLink = (hash) => {
  if (!portletId) {
    return;
  }
  const portletLink = mw.util.addPortletLink(portletId, "#", "汉/漢", "ca-noteTA-".concat(hash));
  if (!portletLink) {
    return;
  }
  portletLink.classList.add("ca-noteTA");
  const $portletLink = $(portletLink).addClass(portletClass);
  const link = $portletLink.find("a").empty()[0];
  if (!link) {
    return;
  }
  const label = document.createElement("div");
  const labels = [["hans", "汉"], ["hant", "漢"]];
  for (var _i2 = 0, _labels = labels; _i2 < _labels.length; _i2++) {
    const [variant, text] = _labels[_i2];
    const span = document.createElement("span");
    span.classList.add("".concat(portletClass, "__label"), "".concat(portletClass, "__label-").concat(variant));
    span.textContent = text;
    label.append(span);
  }
  link.append(label);
  return $portletLink;
};
//! src/NoteTA/NoteTA.ts
mw.hook("wikipage.content").add(function noteTA($content) {
  const $body = $content.parents("body");
  resetAllViewer();
  const globalMethods = initGlobalMethods($body);
  globalMethods.deInit();
  globalMethods.init();
  var _iterator9 = _createForOfIteratorHelper($body.find(".mw-indicator[id^=mw-indicator-noteTA-]")), _step9;
  try {
    for (_iterator9.s(); !(_step9 = _iterator9.n()).done; ) {
      const element = _step9.value;
      const hash = element.id.replace(/^mw-indicator-noteTA-/, "");
      let $element = $(element);
      if (portletId) {
        $element.hide();
        const $portletLink = generatePortletLink(hash);
        if (!$portletLink) {
          continue;
        }
        $element = $portletLink;
      }
      const openerListener = (event) => {
        if (!(0, import_ext_gadget4.checkA11yConfirmKey)(event)) {
          return;
        }
        event.preventDefault();
        getViewer($body, hash).open();
      };
      $element.on("click", openerListener);
      $element.on("keydown", openerListener);
    }
  } catch (err) {
    _iterator9.e(err);
  } finally {
    _iterator9.f();
  }
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL05vdGVUQS9tb2R1bGVzL3V0aWwvQXBpUmV0cnlGYWlsRXJyb3IudHMiLCAic3JjL05vdGVUQS9vcHRpb25zLmpzb24iLCAic3JjL05vdGVUQS9tb2R1bGVzL2FwaS50cyIsICJzcmMvTm90ZVRBL21vZHVsZXMvcGFyc2VXaWtpdGV4dC50cyIsICJzcmMvTm90ZVRBL21vZHVsZXMvdmlld2VyLnRzIiwgImRpc3QvTm90ZVRBL3NyYy9Ob3RlVEEvbW9kdWxlcy9WaWV3ZXJEaWFsb2cudnVlIiwgInNyYy9Ob3RlVEEvbW9kdWxlcy9pMThuLnRzIiwgInNmYy10ZW1wbGF0ZTpFOlxcZ2hSZXBvXFxZc0FyY2hpdmVzLUdhZGdldHNcXHNyY1xcTm90ZVRBXFxtb2R1bGVzXFxWaWV3ZXJEaWFsb2cudnVlP3R5cGU9dGVtcGxhdGUiLCAic3JjL05vdGVUQS9tb2R1bGVzL1ZpZXdlckRpYWxvZy52dWUiLCAic3JjL05vdGVUQS9tb2R1bGVzL3V0aWwvYXNzZXJ0LnRzIiwgInNyYy9Ob3RlVEEvbW9kdWxlcy91dGlsL2NvbnZlcnRDb2xsYXBzaWJsZXMudHMiLCAic3JjL05vdGVUQS9tb2R1bGVzL2luaXRWaWV3TWFwLnRzIiwgInNyYy9Ob3RlVEEvbW9kdWxlcy9pbml0R2xvYmFsTWV0aG9kcy50cyIsICJzcmMvTm90ZVRBL05vdGVUQS50cyIsICJzcmMvTm90ZVRBL21vZHVsZXMvdXRpbC9nZW5lcmF0ZVBvcnRsZXRMaW5rLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJjbGFzcyBBcGlSZXRyeUZhaWxFcnJvciBleHRlbmRzIEVycm9yIHtcblx0cHVibGljIHJlYWRvbmx5IGVycm9yczogc3RyaW5nW107XG5cblx0cHVibGljIGNvbnN0cnVjdG9yKGVycm9yczogc3RyaW5nW10pIHtcblx0XHRzdXBlcihgQXBpIGNhbGxzIGZhaWxlZCAke2Vycm9ycy5sZW5ndGh9IHRpbWUocykgaW4gYSByb3cuYCk7XG5cdFx0dGhpcy5uYW1lID0gJ0FwaVJldHJ5RmFpbEVycm9yJztcblx0XHR0aGlzLmVycm9ycyA9IFsuLi5lcnJvcnNdO1xuXHR9XG59XG5cbmV4cG9ydCB7QXBpUmV0cnlGYWlsRXJyb3J9O1xuIiwgIntcblx0XCJwb3J0bGV0Q2xhc3NcIjogXCJ4LW5vdGVUQS12aWV3ZXJcIixcblx0XCJ2ZXJzaW9uXCI6IFwiMS4wXCJcbn1cbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge2luaXRNd0FwaX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcblxuY29uc3QgYXBpOiBtdy5BcGkgPSBpbml0TXdBcGkoYE5vdGVUQS8ke09QVElPTlMudmVyc2lvbn1gKTtcblxuZXhwb3J0IHthcGl9O1xuIiwgImltcG9ydCB7QXBpUmV0cnlGYWlsRXJyb3J9IGZyb20gJy4vdXRpbC9BcGlSZXRyeUZhaWxFcnJvcic7XG5pbXBvcnQge2FwaX0gZnJvbSAnLi9hcGknO1xuXG50eXBlIEFwaVBhcnNlID0gbXcuQXBpWydwYXJzZSddO1xudHlwZSBBcGlQYXJzZVBhcmFtZXRlcnMgPSBQYXJhbWV0ZXJzPEFwaVBhcnNlPjtcbnR5cGUgQXBpUGFyc2VSZXNwb25zZSA9IEF3YWl0ZWQ8UmV0dXJuVHlwZTxBcGlQYXJzZT4+O1xudHlwZSBBcGlSZXNwb25zZSA9IEFwaVBhcnNlUmVzcG9uc2UgfCBBcGlSZXRyeUZhaWxFcnJvcjtcblxuY29uc3QgcGFyc2VXaXRoUmV0cnkgPSAoXG5cdGFyZ3M6IEFwaVBhcnNlUGFyYW1ldGVycyxcblx0Y291bnQ6IG51bWJlciA9IDMsXG5cdHByZXZpb3VzRXJyb3JzOiBzdHJpbmdbXSA9IFtdXG4pOiBKUXVlcnkuRGVmZXJyZWQ8QXBpUmVzcG9uc2U+ID0+IHtcblx0aWYgKCFjb3VudCkge1xuXHRcdHJldHVybiAkLkRlZmVycmVkPEFwaVJldHJ5RmFpbEVycm9yPigpLnJlamVjdChuZXcgQXBpUmV0cnlGYWlsRXJyb3IocHJldmlvdXNFcnJvcnMpKTtcblx0fVxuXG5cdGNvbnN0IGRlZmVycmVkID0gJC5EZWZlcnJlZDxBcGlSZXNwb25zZT4oKTtcblxuXHR2b2lkIGFwaVxuXHRcdC5wYXJzZSguLi5hcmdzKVxuXHRcdC50aGVuKChyZXNwb25zZTogQXBpUGFyc2VSZXNwb25zZSk6IHZvaWQgPT4ge1xuXHRcdFx0dm9pZCBkZWZlcnJlZC5yZXNvbHZlKHJlc3BvbnNlKTtcblx0XHR9KVxuXHRcdC5jYXRjaCgoZXJyb3I/OiBFcnJvciB8IHN0cmluZyk6IHZvaWQgPT4ge1xuXHRcdFx0Y29uc29sZS5lcnJvcihlcnJvcik7XG5cblx0XHRcdGlmIChlcnJvciAmJiB0eXBlb2YgZXJyb3IgPT09ICdvYmplY3QnICYmICdzdGFjaycgaW4gZXJyb3IpIHtcblx0XHRcdFx0cHJldmlvdXNFcnJvcnNbcHJldmlvdXNFcnJvcnMubGVuZ3RoXSA9IGVycm9yLnN0YWNrO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0cHJldmlvdXNFcnJvcnNbcHJldmlvdXNFcnJvcnMubGVuZ3RoXSA9IFN0cmluZyhlcnJvcik7XG5cdFx0XHR9XG5cblx0XHRcdHBhcnNlV2l0aFJldHJ5KGFyZ3MsIC0tY291bnQsIHByZXZpb3VzRXJyb3JzKVxuXHRcdFx0XHQudGhlbigobmV3UmVzcG9uc2U6IEFwaVJlc3BvbnNlKTogdm9pZCA9PiB7XG5cdFx0XHRcdFx0dm9pZCBkZWZlcnJlZC5yZXNvbHZlKG5ld1Jlc3BvbnNlKTtcblx0XHRcdFx0fSlcblx0XHRcdFx0LmNhdGNoKChuZXdFcnJvcj86IEVycm9yIHwgc3RyaW5nKTogdm9pZCA9PiB7XG5cdFx0XHRcdFx0dm9pZCBkZWZlcnJlZC5yZWplY3QobmV3RXJyb3IpO1xuXHRcdFx0XHR9KTtcblx0XHR9KTtcblxuXHRyZXR1cm4gZGVmZXJyZWQ7XG59O1xuXG5jb25zdCBwYXJzZVdpa2l0ZXh0ID0gKC4uLmFyZ3M6IEFwaVBhcnNlUGFyYW1ldGVycyk6IEpRdWVyeS5EZWZlcnJlZDxBcGlSZXNwb25zZT4gPT4ge1xuXHRyZXR1cm4gcGFyc2VXaXRoUmV0cnkoYXJncyk7XG59O1xuXG5leHBvcnQge3R5cGUgQXBpUGFyc2VSZXNwb25zZSwgdHlwZSBBcGlSZXNwb25zZSwgcGFyc2VXaWtpdGV4dH07XG4iLCAiaW1wb3J0IHt0eXBlIEFwaVBhcnNlUmVzcG9uc2UsIHR5cGUgQXBpUmVzcG9uc2UsIHBhcnNlV2lraXRleHR9IGZyb20gJy4vcGFyc2VXaWtpdGV4dCc7XG5pbXBvcnQge3R5cGUgQXBwIGFzIFZ1ZUFwcCwgY3JlYXRlQXBwLCByZWFjdGl2ZX0gZnJvbSAndnVlJztcbmltcG9ydCB7QXBpUmV0cnlGYWlsRXJyb3J9IGZyb20gJy4vdXRpbC9BcGlSZXRyeUZhaWxFcnJvcic7XG5pbXBvcnQgTm90ZVRBRGlhbG9nIGZyb20gJy4vVmlld2VyRGlhbG9nLnZ1ZSc7XG5pbXBvcnQge2Fzc2VydH0gZnJvbSAnLi91dGlsL2Fzc2VydCc7XG5pbXBvcnQge2NvbnZlcnRDb2xsYXBzaWJsZXN9IGZyb20gJy4vdXRpbC9jb252ZXJ0Q29sbGFwc2libGVzJztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcbmltcG9ydCB7dmlld2VyTWFwfSBmcm9tICcuL2luaXRWaWV3TWFwJztcblxuaW50ZXJmYWNlIFZpZXdlclN0YXRlIHtcblx0b3BlbjogYm9vbGVhbjtcblx0bG9hZGluZzogYm9vbGVhbjtcblx0b3V0cHV0OiBzdHJpbmc7XG5cdGVycm9yTWVzc2FnZTogc3RyaW5nO1xuXHRlcnJvcnM6IHN0cmluZ1tdO1xuXHRyZXRyeWFibGU6IGJvb2xlYW47XG59XG5cbmNvbnN0IGdldFZpZXdlciA9ICgkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4sIGhhc2g6IHN0cmluZyk6IHR5cGVvZiB2aWV3ZXIgPT4ge1xuXHRpZiAodmlld2VyTWFwLmhhcyhoYXNoKSkge1xuXHRcdGNvbnN0IHN0b3JlZFZpZXdlciA9IHZpZXdlck1hcC5nZXQoaGFzaCk7XG5cdFx0YXNzZXJ0KHN0b3JlZFZpZXdlciwgJ3ZpZXdlcicpO1xuXG5cdFx0cmV0dXJuIHN0b3JlZFZpZXdlcjtcblx0fVxuXG5cdGNvbnN0ICR0YXJnZXRFbGVtZW50OiBKUXVlcnkgPSAkYm9keS5maW5kKGAjbm90ZVRBLSR7aGFzaH1gKTtcblx0aWYgKCEkdGFyZ2V0RWxlbWVudC5sZW5ndGgpIHtcblx0XHR0aHJvdyBuZXcgRXJyb3IoYENhbid0IGdldCBFbGVtZW50IFwiI25vdGVUQS0ke2hhc2h9XCIuYCk7XG5cdH1cblxuXHRjb25zdCB7d2dQYWdlTmFtZSwgd2dVc2VyVmFyaWFudH0gPSBtdy5jb25maWcuZ2V0KCk7XG5cblx0Y2xhc3MgTm90ZVRBVmlld2VyIHtcblx0XHRwcml2YXRlIHJlYWRvbmx5IHN0YXRlOiBWaWV3ZXJTdGF0ZTtcblx0XHRwcml2YXRlIHJlYWRvbmx5IGFwcDogVnVlQXBwPEVsZW1lbnQ+O1xuXHRcdHByaXZhdGUgcmVhZG9ubHkgcm9vdDogSFRNTEVsZW1lbnQ7XG5cdFx0cHJpdmF0ZSBkYXRhSXNMb2FkZWQ6IGJvb2xlYW47XG5cdFx0cHJpdmF0ZSBleGVjdXRlUHJvbWlzZT86IEpRdWVyeS5Qcm9taXNlPEFwaVJlc3BvbnNlPjtcblx0XHRwcml2YXRlIHN0YXRpYyBub3RlVEFQYXJzZVRleHQ6IHN0cmluZztcblxuXHRcdHB1YmxpYyBjb25zdHJ1Y3RvcigpIHtcblx0XHRcdHRoaXMuc3RhdGUgPSByZWFjdGl2ZTxWaWV3ZXJTdGF0ZT4oe1xuXHRcdFx0XHRvcGVuOiBmYWxzZSxcblx0XHRcdFx0bG9hZGluZzogZmFsc2UsXG5cdFx0XHRcdG91dHB1dDogJycsXG5cdFx0XHRcdGVycm9yTWVzc2FnZTogJycsXG5cdFx0XHRcdGVycm9yczogW10sXG5cdFx0XHRcdHJldHJ5YWJsZTogZmFsc2UsXG5cdFx0XHR9KTtcblx0XHRcdHRoaXMuZGF0YUlzTG9hZGVkID0gZmFsc2U7XG5cdFx0XHR0aGlzLnJvb3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0XHRcdCRib2R5LmFwcGVuZCh0aGlzLnJvb3QpO1xuXHRcdFx0dGhpcy5hcHAgPSBjcmVhdGVBcHAoTm90ZVRBRGlhbG9nLCB7XG5cdFx0XHRcdHN0YXRlOiB0aGlzLnN0YXRlLFxuXHRcdFx0XHQnb25VcGRhdGU6b3Blbic6IChvcGVuOiBib29sZWFuKTogdm9pZCA9PiB7XG5cdFx0XHRcdFx0dGhpcy5zdGF0ZS5vcGVuID0gb3Blbjtcblx0XHRcdFx0fSxcblx0XHRcdFx0b25SZXRyeTogKCk6IHZvaWQgPT4ge1xuXHRcdFx0XHRcdHRoaXMuZG9FeGVjdXRlV3JhcCgpO1xuXHRcdFx0XHR9LFxuXHRcdFx0fSk7XG5cdFx0XHR0aGlzLmFwcC5tb3VudCh0aGlzLnJvb3QpO1xuXHRcdH1cblxuXHRcdHB1YmxpYyBvcGVuKCk6IHZvaWQge1xuXHRcdFx0dGhpcy5zdGF0ZS5vcGVuID0gdHJ1ZTtcblx0XHRcdHRoaXMuZG9FeGVjdXRlV3JhcCgpO1xuXHRcdH1cblxuXHRcdHB1YmxpYyBkZXN0cm95KCk6IHZvaWQge1xuXHRcdFx0dGhpcy5hcHAudW5tb3VudCgpO1xuXHRcdFx0dGhpcy5yb290LnJlbW92ZSgpO1xuXHRcdH1cblxuXHRcdHByaXZhdGUgc3RhdGljIGdldE5vdGVUQVBhcnNlVGV4dCgpOiBKUXVlcnkuRGVmZXJyZWQ8QXBpUmVzcG9uc2U+IHtcblx0XHRcdGlmIChOb3RlVEFWaWV3ZXIubm90ZVRBUGFyc2VUZXh0KSB7XG5cdFx0XHRcdHJldHVybiAkLkRlZmVycmVkPHN0cmluZz4oKS5yZXNvbHZlKE5vdGVUQVZpZXdlci5ub3RlVEFQYXJzZVRleHQpO1xuXHRcdFx0fVxuXG5cdFx0XHRjb25zdCAkbm90ZVRBdGl0bGU6IEpRdWVyeSA9ICR0YXJnZXRFbGVtZW50LmZpbmQoJy5ub3RlVEEtdGl0bGUnKTtcblx0XHRcdGNvbnN0IGFjdHVhbFRpdGxlOiBzdHJpbmcgPSB3Z1BhZ2VOYW1lLnJlcGxhY2UoL18vZywgJyAnKTtcblx0XHRcdGxldCB3aWtpdGV4dDogc3RyaW5nID0gJyc7XG5cblx0XHRcdGNvbnN0IHRpdGxlRGVmZXJyZWQgPSAkLkRlZmVycmVkPEFwaVJlc3BvbnNlPigpO1xuXG5cdFx0XHRpZiAoJG5vdGVUQXRpdGxlLmxlbmd0aCkge1xuXHRcdFx0XHRjb25zdCB0aXRsZUNvbnY6IHN0cmluZyB8IHVuZGVmaW5lZCA9ICRub3RlVEF0aXRsZS5hdHRyKCdkYXRhLW5vdGV0YS1jb2RlJyk7XG5cdFx0XHRcdGFzc2VydCh0aXRsZUNvbnYsICd0aXRsZUNvbnYnKTtcblxuXHRcdFx0XHRsZXQgdGl0bGVEZXNjOiBzdHJpbmcgfCB1bmRlZmluZWQgPSAkbm90ZVRBdGl0bGUuYXR0cignZGF0YS1ub3RldGEtZGVzYycpO1xuXHRcdFx0XHRpZiAodGl0bGVEZXNjKSB7XG5cdFx0XHRcdFx0dGl0bGVEZXNjID0gYO+8iCR7dGl0bGVEZXNjfe+8iWA7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0dGl0bGVEZXNjID0gJyc7XG5cdFx0XHRcdH1cblxuXHRcdFx0XHR3aWtpdGV4dCArPSBgPHNwYW4gc3R5bGU9XCJmbG9hdDpyaWdodFwiPnt7ZWRpdHwke2FjdHVhbFRpdGxlfXxzZWN0aW9uPTB9fTwvc3Bhbj5cXG5gO1xuXHRcdFx0XHR3aWtpdGV4dCArPSAnOyDmnKzmlofkvb/nlKhbW0hlbHA65a2X6K+N6L2s5o2i5aSE55CGfOagh+mimOaJi+W3pei9rOaNol1dXFxuJztcblx0XHRcdFx0d2lraXRleHQgKz0gYCog6L2s5o2i5qCH6aKY5Li677yaLXtEfCR7dGl0bGVDb252fX0tJHt0aXRsZURlc2N9XFxuYDtcblx0XHRcdFx0d2lraXRleHQgKz0gYCog5a6e6ZmF5qCH6aKY5Li677yaLXtSfCR7YWN0dWFsVGl0bGV9fS3vvJvlvZPliY3mmL7npLrkuLrvvJote3wke3RpdGxlQ29udn19LVxcbmA7XG5cblx0XHRcdFx0dm9pZCB0aXRsZURlZmVycmVkLnJlc29sdmUoKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdHBhcnNlV2lraXRleHQoYHt7bm90ZVRBL211bHRpdGl0bGV8JHthY3R1YWxUaXRsZX19fWAsIHtcblx0XHRcdFx0XHR0aXRsZTogYWN0dWFsVGl0bGUsXG5cdFx0XHRcdFx0dmFyaWFudDogJ3poJyxcblx0XHRcdFx0fSlcblx0XHRcdFx0XHQudGhlbigocmVzdWx0SHRtbDogQXBpUmVzcG9uc2UpOiB2b2lkID0+IHtcblx0XHRcdFx0XHRcdGNvbnN0ICRtdWx0aVRpdGxlOiBKUXVlcnkgPSAkKCQucGFyc2VIVE1MKHJlc3VsdEh0bWwgYXMgQXBpUGFyc2VSZXNwb25zZSkpLmZpbmQoXG5cdFx0XHRcdFx0XHRcdCcubm90ZVRBLW11bHRpdGl0bGUnXG5cdFx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdFx0aWYgKCRtdWx0aVRpdGxlLmxlbmd0aCkge1xuXHRcdFx0XHRcdFx0XHR3aWtpdGV4dCArPSAnOyDmnKzmlodbW0hlbHA65a2X6K+N6L2s5o2i5aSE55CGfOagh+mimOWPr+iDvee7j+i/h+i9rOaNol1dXFxuKiDovazmjaLmoIfpopjkuLrvvJonO1xuXG5cdFx0XHRcdFx0XHRcdGNvbnN0IHRleHRWYXJpYW50OiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmdbXT4gPSB7fTtcblx0XHRcdFx0XHRcdFx0Y29uc3QgdmFyaWFudFRleHQ6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IG51bGw+ID0ge307XG5cblx0XHRcdFx0XHRcdFx0Zm9yIChjb25zdCBlbGVtZW50IG9mICRtdWx0aVRpdGxlLmNoaWxkcmVuKCkpIHtcblx0XHRcdFx0XHRcdFx0XHRjb25zdCAkZWxlbWVudCA9ICQoZWxlbWVudCk7XG5cblx0XHRcdFx0XHRcdFx0XHRjb25zdCB2YXJpYW50OiBzdHJpbmcgfCB1bmRlZmluZWQgPSAkZWxlbWVudC5hdHRyKCdkYXRhLW5vdGV0YS1tdWx0aXRpdGxlLXZhcmlhbnQnKTtcblx0XHRcdFx0XHRcdFx0XHRhc3NlcnQodmFyaWFudCwgJ3ZhcmlhbnQnKTtcblxuXHRcdFx0XHRcdFx0XHRcdGNvbnN0IHRleHQ6IHN0cmluZyA9ICRlbGVtZW50LnRleHQoKS50cmltKCk7XG5cdFx0XHRcdFx0XHRcdFx0dmFyaWFudFRleHRbdmFyaWFudF0gPSB0ZXh0O1xuXG5cdFx0XHRcdFx0XHRcdFx0Y29uc3QgdGV4dFZhcmlhbnRBcnJheTogc3RyaW5nW10gfCB1bmRlZmluZWQgPSB0ZXh0VmFyaWFudFt0ZXh0XTtcblx0XHRcdFx0XHRcdFx0XHRpZiAodGV4dFZhcmlhbnRBcnJheSkge1xuXHRcdFx0XHRcdFx0XHRcdFx0dGV4dFZhcmlhbnRBcnJheVt0ZXh0VmFyaWFudEFycmF5Lmxlbmd0aF0gPSB2YXJpYW50O1xuXHRcdFx0XHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHRcdFx0XHR0ZXh0VmFyaWFudFt0ZXh0XSA9IFt2YXJpYW50XTtcblx0XHRcdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdFx0XHRjb25zdCB0aXRsZUNvbnZlcnRlZDogc3RyaW5nIHwgbnVsbCB8IHVuZGVmaW5lZCA9IHZhcmlhbnRUZXh0W3dnVXNlclZhcmlhbnQgYXMgc3RyaW5nXTtcblxuXHRcdFx0XHRcdFx0XHRjb25zdCBtdWx0aVRpdGxlOiBzdHJpbmdbXSA9IFtdO1xuXHRcdFx0XHRcdFx0XHRmb3IgKGNvbnN0IHRleHQgb2YgT2JqZWN0LnZhbHVlcyh2YXJpYW50VGV4dCkpIHtcblx0XHRcdFx0XHRcdFx0XHRpZiAodGV4dCA9PT0gbnVsbCB8fCB0ZXh0ID09PSB1bmRlZmluZWQpIHtcblx0XHRcdFx0XHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdFx0XHRcdGNvbnN0IHZhcmlhbnRzOiBzdHJpbmdbXSB8IHVuZGVmaW5lZCA9IHRleHRWYXJpYW50W3RleHRdO1xuXHRcdFx0XHRcdFx0XHRcdGlmICghdmFyaWFudHMpIHtcblx0XHRcdFx0XHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdFx0XHRcdGZvciAoY29uc3QgdmFyaWFudCBvZiB2YXJpYW50cykge1xuXHRcdFx0XHRcdFx0XHRcdFx0dmFyaWFudFRleHRbdmFyaWFudF0gPSBudWxsO1xuXHRcdFx0XHRcdFx0XHRcdH1cblxuXHRcdFx0XHRcdFx0XHRcdGNvbnN0IHZhcmlhbnRzTmFtZTogc3RyaW5nID0gdmFyaWFudHNcblx0XHRcdFx0XHRcdFx0XHRcdC5tYXAoKHZhcmlhbnQ6IHN0cmluZyk6IHN0cmluZyA9PiBgLXtSfHt7TWVkaWFXaWtpOlZhcmlhbnRuYW1lLSR7dmFyaWFudH19fX0tYClcblx0XHRcdFx0XHRcdFx0XHRcdC5qb2luKCfjgIEnKTtcblx0XHRcdFx0XHRcdFx0XHRtdWx0aVRpdGxlW211bHRpVGl0bGUubGVuZ3RoXSA9IGAke3ZhcmlhbnRzTmFtZX3vvJote1J8JHt0ZXh0fX0tYDtcblx0XHRcdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0XHRcdGNvbnN0IHN1Ykl0ZW1TZXBhcmF0b3I6IHN0cmluZyA9ICdcXG4qKiAnO1xuXHRcdFx0XHRcdFx0XHR3aWtpdGV4dCArPSBgJHtzdWJJdGVtU2VwYXJhdG9yfSR7bXVsdGlUaXRsZS5qb2luKHN1Ykl0ZW1TZXBhcmF0b3IpfWA7XG5cdFx0XHRcdFx0XHRcdHdpa2l0ZXh0ICs9IGBcXG4qIOWunumZheagh+mimOS4uu+8mi17Unwke2FjdHVhbFRpdGxlfX0t77yb5b2T5YmN5pi+56S65Li677yaLXtSfCR7dGl0bGVDb252ZXJ0ZWR9fS1cXG5gO1xuXHRcdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0XHR2b2lkIHRpdGxlRGVmZXJyZWQucmVzb2x2ZSgpO1xuXHRcdFx0XHRcdH0pXG5cdFx0XHRcdFx0LmNhdGNoKChlcnJvcjogQXBpUmV0cnlGYWlsRXJyb3IpOiB2b2lkID0+IHtcblx0XHRcdFx0XHRcdHZvaWQgdGl0bGVEZWZlcnJlZC5yZWplY3QoZXJyb3IpO1xuXHRcdFx0XHRcdH0pO1xuXHRcdFx0fVxuXG5cdFx0XHRjb25zdCBkZWZlcnJlZCA9ICQuRGVmZXJyZWQ8QXBpUmVzcG9uc2U+KCk7XG5cblx0XHRcdHRpdGxlRGVmZXJyZWRcblx0XHRcdFx0LnRoZW4oKCk6IHZvaWQgPT4ge1xuXHRcdFx0XHRcdGNvbnN0ICRub3RlVEFncm91cHM6IEpRdWVyeSA9ICR0YXJnZXRFbGVtZW50LmZpbmQoJy5ub3RlVEEtZ3JvdXAgPiAqW2RhdGEtbm90ZXRhLWdyb3VwXScpO1xuXHRcdFx0XHRcdGZvciAoY29uc3QgZWxlbWVudCBvZiAkbm90ZVRBZ3JvdXBzKSB7XG5cdFx0XHRcdFx0XHRjb25zdCAkZWxlbWVudDogSlF1ZXJ5ID0gJChlbGVtZW50KTtcblx0XHRcdFx0XHRcdHN3aXRjaCAoJGVsZW1lbnQuYXR0cignZGF0YS1ub3RldGEtZ3JvdXAtc291cmNlJykpIHtcblx0XHRcdFx0XHRcdFx0Y2FzZSAndGVtcGxhdGUnOlxuXHRcdFx0XHRcdFx0XHRcdHdpa2l0ZXh0ICs9IGB7e0NHcm91cC8keyRlbGVtZW50LmF0dHIoJ2RhdGEtbm90ZXRhLWdyb3VwJyl9fX1cXG5gO1xuXHRcdFx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdFx0XHRjYXNlICdtb2R1bGUnOlxuXHRcdFx0XHRcdFx0XHRcdHdpa2l0ZXh0ICs9IGB7eyNpbnZva2U6Q0dyb3VwVmlld2VyfGRpYWxvZ3wkeyRlbGVtZW50LmF0dHIoJ2RhdGEtbm90ZXRhLWdyb3VwJyl9fX1cXG5gO1xuXHRcdFx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdFx0XHRjYXNlICdub25lJzpcblx0XHRcdFx0XHRcdFx0XHR3aWtpdGV4dCArPSBgOyDmnKzmlofkvb/nlKjnmoTlhazlhbHovazmjaLnu4TigJwkeyRlbGVtZW50LmF0dHIoJ2RhdGEtbm90ZXRhLWdyb3VwJyl94oCd5bCa5pyq5Yib5bu6XFxuYDtcblx0XHRcdFx0XHRcdFx0XHR3aWtpdGV4dCArPSBgKiB7e2VkaXR8TW9kdWxlOkNHcm91cC8keyRlbGVtZW50LmF0dHIoJ2RhdGEtbm90ZXRhLWdyb3VwJyl9fOWIm+W7uuWFrOWFsei9rOaNoue7hOKAnCR7JGVsZW1lbnQuYXR0cignZGF0YS1ub3RldGEtZ3JvdXAnKX3igJ19fVxcbmA7XG5cdFx0XHRcdFx0XHRcdFx0YnJlYWs7XG5cdFx0XHRcdFx0XHRcdGRlZmF1bHQ6XG5cdFx0XHRcdFx0XHRcdFx0d2lraXRleHQgKz0gYDsg5pyq55+l5YWs5YWx6L2s5o2i57uE4oCcJHskZWxlbWVudC5hdHRyKCdkYXRhLW5vdGV0YS1ncm91cCcpfeKAneadpea6kOKAnCR7JGVsZW1lbnQuYXR0cignZGF0YS1ub3RldGEtZ3JvdXAtc291cmNlJyl94oCdXFxuYDtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHRjb25zdCAkbm90ZVRBbG9jYWw6IEpRdWVyeSA9ICR0YXJnZXRFbGVtZW50LmZpbmQoJy5ub3RlVEEtbG9jYWwnKTtcblx0XHRcdFx0XHRpZiAoJG5vdGVUQWxvY2FsLmxlbmd0aCkge1xuXHRcdFx0XHRcdFx0d2lraXRleHQgKz0gYDxzcGFuIHN0eWxlPVwiZmxvYXQ6cmlnaHRcIj57e2VkaXR8JHthY3R1YWxUaXRsZX18c2VjdGlvbj0wfX08L3NwYW4+XFxuYDtcblx0XHRcdFx0XHRcdHdpa2l0ZXh0ICs9ICc7IOacrOaWh+S9v+eUqFtbSGVscDrlrZfor43ovazmjaLlpITnkIZ85YWo5paH5omL5bel6L2s5o2iXV1cXG4nO1xuXG5cdFx0XHRcdFx0XHRjb25zdCAkbm90ZVRBbG9jYWxzID0gJG5vdGVUQWxvY2FsLmNoaWxkcmVuKCcqW2RhdGEtbm90ZXRhLWNvZGVdJyk7XG5cdFx0XHRcdFx0XHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgJG5vdGVUQWxvY2Fscykge1xuXHRcdFx0XHRcdFx0XHRjb25zdCAkZWxlbWVudDogSlF1ZXJ5ID0gJChlbGVtZW50KTtcblxuXHRcdFx0XHRcdFx0XHRsZXQgbG9jYWxEZXNjOiBzdHJpbmcgfCB1bmRlZmluZWQgPSAkZWxlbWVudC5hdHRyKCdkYXRhLW5vdGV0YS1kZXNjJyk7XG5cdFx0XHRcdFx0XHRcdGlmIChsb2NhbERlc2MpIHtcblx0XHRcdFx0XHRcdFx0XHRsb2NhbERlc2MgPSBg77yIJHtsb2NhbERlc2N977yJYDtcblx0XHRcdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdFx0XHRsb2NhbERlc2MgPSAnJztcblx0XHRcdFx0XHRcdFx0fVxuXG5cdFx0XHRcdFx0XHRcdGNvbnN0IGxvY2FsQ29udjogc3RyaW5nIHwgdW5kZWZpbmVkID0gJGVsZW1lbnQuYXR0cignZGF0YS1ub3RldGEtY29kZScpO1xuXHRcdFx0XHRcdFx0XHR3aWtpdGV4dCArPSBgKiAte0R8JHtsb2NhbENvbnZ9fS0ke2xvY2FsRGVzY33lvZPliY3mmL7npLrkuLrvvJoteyR7bG9jYWxDb252fX0tXFxuYDtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9XG5cblx0XHRcdFx0XHR3aWtpdGV4dCArPSAne3tub3RlVEEvZm9vdGVyfX1cXG4nO1xuXG5cdFx0XHRcdFx0Tm90ZVRBVmlld2VyLm5vdGVUQVBhcnNlVGV4dCA9IHdpa2l0ZXh0O1xuXG5cdFx0XHRcdFx0dm9pZCBkZWZlcnJlZC5yZXNvbHZlKHdpa2l0ZXh0KTtcblx0XHRcdFx0fSlcblx0XHRcdFx0LmNhdGNoKChlcnJvcjogQXBpUmV0cnlGYWlsRXJyb3IpOiB2b2lkID0+IHtcblx0XHRcdFx0XHR2b2lkIGRlZmVycmVkLnJlamVjdChlcnJvcik7XG5cdFx0XHRcdH0pO1xuXG5cdFx0XHRyZXR1cm4gZGVmZXJyZWQ7XG5cdFx0fVxuXG5cdFx0cHJpdmF0ZSBkb0V4ZWN1dGUoKTogSlF1ZXJ5LlByb21pc2U8QXBpUmVzcG9uc2U+IHtcblx0XHRcdGlmICh0aGlzLmRhdGFJc0xvYWRlZCkge1xuXHRcdFx0XHRyZXR1cm4gJC5EZWZlcnJlZDxBcGlSZXNwb25zZT4oKS5yZXNvbHZlKCk7XG5cdFx0XHR9XG5cblx0XHRcdGNvbnN0IGRlZmVycmVkID0gJC5EZWZlcnJlZDxBcGlSZXNwb25zZT4oKTtcblx0XHRcdHRoaXMuc3RhdGUubG9hZGluZyA9IHRydWU7XG5cdFx0XHR0aGlzLnN0YXRlLmVycm9yTWVzc2FnZSA9ICcnO1xuXHRcdFx0dGhpcy5zdGF0ZS5lcnJvcnMgPSBbXTtcblx0XHRcdHRoaXMuc3RhdGUucmV0cnlhYmxlID0gZmFsc2U7XG5cblx0XHRcdE5vdGVUQVZpZXdlci5nZXROb3RlVEFQYXJzZVRleHQoKVxuXHRcdFx0XHQudGhlbigod2lraXRleHQ6IEFwaVJlc3BvbnNlKSA9PlxuXHRcdFx0XHRcdHBhcnNlV2lraXRleHQod2lraXRleHQgYXMgQXBpUGFyc2VSZXNwb25zZSwge1xuXHRcdFx0XHRcdFx0dGl0bGU6ICdUZW1wbGF0ZTpDR3JvdXAvLScsXG5cdFx0XHRcdFx0XHR2YXJpYW50OiB3Z1VzZXJWYXJpYW50IGFzIHN0cmluZyxcblx0XHRcdFx0XHR9KVxuXHRcdFx0XHQpXG5cdFx0XHRcdC50aGVuKChwYXJzZWRIdG1sOiBBcGlSZXNwb25zZSk6IHZvaWQgPT4ge1xuXHRcdFx0XHRcdHRoaXMuc3RhdGUub3V0cHV0ID0gY29udmVydENvbGxhcHNpYmxlcyhwYXJzZWRIdG1sIGFzIEFwaVBhcnNlUmVzcG9uc2UpO1xuXHRcdFx0XHRcdHRoaXMuZGF0YUlzTG9hZGVkID0gdHJ1ZTtcblx0XHRcdFx0XHR2b2lkIGRlZmVycmVkLnJlc29sdmUocGFyc2VkSHRtbCk7XG5cdFx0XHRcdH0pXG5cdFx0XHRcdC5jYXRjaCgoZXJyb3I6IEFwaVJldHJ5RmFpbEVycm9yIHwgRXJyb3IgfCBzdHJpbmcpOiB2b2lkID0+IHtcblx0XHRcdFx0XHRpZiAoZXJyb3IgaW5zdGFuY2VvZiBBcGlSZXRyeUZhaWxFcnJvcikge1xuXHRcdFx0XHRcdFx0dGhpcy5zdGF0ZS5lcnJvck1lc3NhZ2UgPSBnZXRNZXNzYWdlKCdBcGlSZXRyeUZhaWxFcnJvcicpLnJlcGxhY2UoXG5cdFx0XHRcdFx0XHRcdC9cXCQxL2csXG5cdFx0XHRcdFx0XHRcdGVycm9yLmVycm9ycy5sZW5ndGgudG9TdHJpbmcoKVxuXHRcdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRcdHRoaXMuc3RhdGUuZXJyb3JzID0gZXJyb3IuZXJyb3JzO1xuXHRcdFx0XHRcdFx0dGhpcy5zdGF0ZS5yZXRyeWFibGUgPSB0cnVlO1xuXHRcdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0XHR0aGlzLnN0YXRlLmVycm9yTWVzc2FnZSA9IFN0cmluZyhlcnJvcik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHRcdHZvaWQgZGVmZXJyZWQucmVqZWN0KGVycm9yKTtcblx0XHRcdFx0fSlcblx0XHRcdFx0LmFsd2F5cygoKTogdm9pZCA9PiB7XG5cdFx0XHRcdFx0dGhpcy5zdGF0ZS5sb2FkaW5nID0gZmFsc2U7XG5cdFx0XHRcdH0pO1xuXG5cdFx0XHRyZXR1cm4gZGVmZXJyZWQ7XG5cdFx0fVxuXG5cdFx0cHJpdmF0ZSBkb0V4ZWN1dGVXcmFwKCk6IHZvaWQge1xuXHRcdFx0aWYgKHRoaXMuZGF0YUlzTG9hZGVkIHx8IHRoaXMuZXhlY3V0ZVByb21pc2UpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXG5cdFx0XHR0aGlzLmV4ZWN1dGVQcm9taXNlID0gdGhpcy5kb0V4ZWN1dGUoKTtcblx0XHRcdHRoaXMuZXhlY3V0ZVByb21pc2UuYWx3YXlzKCgpOiB2b2lkID0+IHtcblx0XHRcdFx0ZGVsZXRlIHRoaXMuZXhlY3V0ZVByb21pc2U7XG5cdFx0XHR9KTtcblx0XHR9XG5cdH1cblxuXHRjb25zdCB2aWV3ZXI6IE5vdGVUQVZpZXdlciA9IG5ldyBOb3RlVEFWaWV3ZXIoKTtcblx0dmlld2VyTWFwLnNldChoYXNoLCB2aWV3ZXIpO1xuXG5cdHJldHVybiB2aWV3ZXI7XG59O1xuXG5jb25zdCByZXNldEFsbFZpZXdlciA9ICgpOiB2b2lkID0+IHtcblx0Zm9yIChjb25zdCB2aWV3ZXIgb2Ygdmlld2VyTWFwLnZhbHVlcygpKSB7XG5cdFx0dmlld2VyLmRlc3Ryb3koKTtcblx0fVxuXHR2aWV3ZXJNYXAuY2xlYXIoKTtcbn07XG5cbmV4cG9ydCB7Z2V0Vmlld2VyLCByZXNldEFsbFZpZXdlcn07XG4iLCAiPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7Q2R4RGlhbG9nfSBmcm9tICdAd2lraW1lZGlhL2NvZGV4JztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG5cdHN0YXRlOiB7XG5cdFx0b3BlbjogYm9vbGVhbjtcblx0XHRsb2FkaW5nOiBib29sZWFuO1xuXHRcdG91dHB1dDogc3RyaW5nO1xuXHRcdGVycm9yTWVzc2FnZTogc3RyaW5nO1xuXHRcdGVycm9yczogc3RyaW5nW107XG5cdFx0cmV0cnlhYmxlOiBib29sZWFuO1xuXHR9O1xuXHRvblJldHJ5OiAoKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3QgZW1pdCA9IGRlZmluZUVtaXRzPHtcblx0J3VwZGF0ZTpvcGVuJzogW29wZW46IGJvb2xlYW5dO1xufT4oKTtcblxuY29uc3QgY2xvc2UgPSAoKTogdm9pZCA9PiB7XG5cdGVtaXQoJ3VwZGF0ZTpvcGVuJywgZmFsc2UpO1xufTtcbjwvc2NyaXB0PlxuXG48dGVtcGxhdGU+XG5cdDxjZHgtZGlhbG9nXG5cdFx0Om9wZW49XCJzdGF0ZS5vcGVuXCJcblx0XHQ6dGl0bGU9XCJnZXRNZXNzYWdlKCdUaXRsZScpXCJcblx0XHQ6ZGVmYXVsdC1hY3Rpb249XCJ7bGFiZWw6IGdldE1lc3NhZ2UoJ0Nsb3NlJyl9XCJcblx0XHQ6cHJpbWFyeS1hY3Rpb249XCJzdGF0ZS5yZXRyeWFibGUgPyB7bGFiZWw6IGdldE1lc3NhZ2UoJ1JldHJ5JyksIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9IDogdW5kZWZpbmVkXCJcblx0XHQ6dXNlLWNsb3NlLWJ1dHRvbj1cInRydWVcIlxuXHRcdEB1cGRhdGU6b3Blbj1cImVtaXQoJ3VwZGF0ZTpvcGVuJywgJGV2ZW50KVwiXG5cdFx0QGRlZmF1bHQ9XCJjbG9zZVwiXG5cdFx0QHByaW1hcnk9XCJwcm9wcy5vblJldHJ5XCJcblx0PlxuXHRcdDxwIHYtaWY9XCJzdGF0ZS5sb2FkaW5nXCI+e3sgZ2V0TWVzc2FnZSgnTG9hZGluZycpIH19PC9wPlxuXHRcdDxkaXYgdi1lbHNlLWlmPVwic3RhdGUuZXJyb3JNZXNzYWdlXCIgY2xhc3M9XCJ4LW5vdGVUQS12aWV3ZXItb3V0cHV0XCI+XG5cdFx0XHQ8cCBjbGFzcz1cImVycm9yXCI+e3sgc3RhdGUuZXJyb3JNZXNzYWdlIH19PC9wPlxuXHRcdFx0PG9sIHYtaWY9XCJzdGF0ZS5lcnJvcnMubGVuZ3RoXCI+XG5cdFx0XHRcdDxsaSB2LWZvcj1cIihlcnJvciwgaW5kZXgpIGluIHN0YXRlLmVycm9yc1wiIDprZXk9XCJpbmRleFwiPlxuXHRcdFx0XHRcdHt7IGVycm9yIH19XG5cdFx0XHRcdDwvbGk+XG5cdFx0XHQ8L29sPlxuXHRcdDwvZGl2PlxuXHRcdDwhLS0gTWVkaWFXaWtpJ3MgcGFyc2VyIHJldHVybnMgc2FuaXRpemVkIEhUTUwgZm9yIHRoaXMgb3V0cHV0LiAtLT5cblx0XHQ8IS0tIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSB2dWUvbm8tdi1odG1sIC0tPlxuXHRcdDxkaXYgdi1lbHNlIGNsYXNzPVwieC1ub3RlVEEtdmlld2VyLW91dHB1dFwiIHYtaHRtbD1cInN0YXRlLm91dHB1dFwiPjwvZGl2PlxuXHQ8L2NkeC1kaWFsb2c+XG48L3RlbXBsYXRlPlxuXG48c3R5bGUgc2NvcGVkIGxhbmc9XCJsZXNzXCI+XG5AaW1wb3J0IChyZWZlcmVuY2UpICcuLi8uLi92YXJpYWJsZXMubGVzcyc7XG5cbi54LW5vdGVUQS12aWV3ZXItb3V0cHV0IHtcblx0OmRlZXAoZGV0YWlscykge1xuXHRcdG1hcmdpbjogMC41ZW0gMDtcblx0fVxuXG5cdDpkZWVwKHN1bW1hcnkpIHtcblx0XHRkbCxcblx0XHRkdCB7XG5cdFx0XHRkaXNwbGF5OiBpbmxpbmU7XG5cdFx0fVxuXHR9XG5cblx0LmVycm9yIHtcblx0XHRjb2xvcjogQGNvbG9yLS1lcnJvcjtcblx0XHRmb250LXNpemU6IDEuMmVtO1xuXHRcdGZvbnQtd2VpZ2h0OiBib2xkO1xuXHR9XG59XG48L3N0eWxlPlxuIiwgImltcG9ydCB7bG9jYWxpemV9IGZyb20gJ2V4dC5nYWRnZXQuaTE4bic7XG5cbmNvbnN0IGdldEkxOG5NZXNzYWdlcyA9ICgpID0+IHtcblx0cmV0dXJuIHtcblx0XHRBcGlSZXRyeUZhaWxFcnJvcjogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdBcGkgY2FsbHMgZmFpbGVkICQxIHRpbWUocykgaW4gYSByb3cuIEVycm9yczogJyxcblx0XHRcdCd6aC1oYW5zJzogJ0FwaSDosIPnlKjov57nu63lpLHotKUgJDEg5qyh77yMJDEg5qyh6LCD55So55qE6ZSZ6K+v5YiG5Yir5Li677yaJyxcblx0XHRcdCd6aC1oYW50JzogJ0FwaSDoqr/nlKjpgKPnuozlpLHmlZcgJDEg5qyh77yMJDEg5qyh6Kq/55So55qE6Yyv6Kqk5YiG5Yil54K677yaJyxcblx0XHR9KSxcblx0XHRDbG9zZTogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdDbG9zZScsXG5cdFx0XHQnemgtaGFucyc6ICflhbPpl60nLFxuXHRcdFx0J3poLWhhbnQnOiAn6Zec6ZaJJyxcblx0XHR9KSxcblx0XHRSZXRyeTogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdSZXRyeScsXG5cdFx0XHQnemgtaGFucyc6ICfph43or5UnLFxuXHRcdFx0J3poLWhhbnQnOiAn6YeN6KmmJyxcblx0XHR9KSxcblx0XHRFeHBhbmRDb2xsYXBzZTogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdTaG93IG9yIGhpZGUgY29udGVudCcsXG5cdFx0XHQnemgtaGFucyc6ICfmmL7npLov6ZqQ6JeP5YaF5a65Jyxcblx0XHRcdCd6aC1oYW50JzogJ+mhr+ekui/pmrHol4/lhaflrrknLFxuXHRcdH0pLFxuXHRcdExvYWRpbmc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTG9hZGluZy4uLicsXG5cdFx0XHQnemgtaGFucyc6ICfmraPlnKjliqDovb3igKbigKYnLFxuXHRcdFx0J3poLWhhbnQnOiAn5q2j5Zyo6LyJ5YWl4oCm4oCmJyxcblx0XHR9KSxcblx0XHRUaXRsZTogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdOb3RlVEEnLFxuXHRcdFx0J3poLWhhbnMnOiAn5a2X6K+N6L2s5o2iJyxcblx0XHRcdCd6aC1oYW50JzogJ+Wtl+ipnui9ieaPmycsXG5cdFx0fSksXG5cdH07XG59O1xuXG5jb25zdCBpMThuTWVzc2FnZXMgPSBnZXRJMThuTWVzc2FnZXMoKTtcblxuY29uc3QgZ2V0TWVzc2FnZTogR2V0TWVzc2FnZXM8dHlwZW9mIGkxOG5NZXNzYWdlcz4gPSAoa2V5KSA9PiB7XG5cdHJldHVybiBpMThuTWVzc2FnZXNba2V5XSB8fCBrZXk7XG59O1xuXG5leHBvcnQge2dldE1lc3NhZ2V9O1xuIiwgImltcG9ydCB7IHRvRGlzcGxheVN0cmluZyBhcyBfdG9EaXNwbGF5U3RyaW5nLCBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlRWxlbWVudEJsb2NrIGFzIF9jcmVhdGVFbGVtZW50QmxvY2ssIGNyZWF0ZUNvbW1lbnRWTm9kZSBhcyBfY3JlYXRlQ29tbWVudFZOb2RlLCBjcmVhdGVFbGVtZW50Vk5vZGUgYXMgX2NyZWF0ZUVsZW1lbnRWTm9kZSwgcmVuZGVyTGlzdCBhcyBfcmVuZGVyTGlzdCwgRnJhZ21lbnQgYXMgX0ZyYWdtZW50LCB3aXRoQ3R4IGFzIF93aXRoQ3R4LCBjcmVhdGVCbG9jayBhcyBfY3JlYXRlQmxvY2sgfSBmcm9tIFwidnVlXCJcblxuY29uc3QgX2hvaXN0ZWRfMSA9IHsga2V5OiAwIH1cbmNvbnN0IF9ob2lzdGVkXzIgPSB7XG4gIGtleTogMSxcbiAgY2xhc3M6IFwieC1ub3RlVEEtdmlld2VyLW91dHB1dFwiXG59XG5jb25zdCBfaG9pc3RlZF8zID0geyBjbGFzczogXCJlcnJvclwiIH1cbmNvbnN0IF9ob2lzdGVkXzQgPSB7IGtleTogMCB9XG5jb25zdCBfaG9pc3RlZF81ID0gW1wiaW5uZXJIVE1MXCJdXG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RGlhbG9nXCJdLCB7XG4gICAgb3BlbjogJHByb3BzLnN0YXRlLm9wZW4sXG4gICAgdGl0bGU6ICRzZXR1cC5nZXRNZXNzYWdlKCdUaXRsZScpLFxuICAgIFwiZGVmYXVsdC1hY3Rpb25cIjoge2xhYmVsOiAkc2V0dXAuZ2V0TWVzc2FnZSgnQ2xvc2UnKX0sXG4gICAgXCJwcmltYXJ5LWFjdGlvblwiOiAkcHJvcHMuc3RhdGUucmV0cnlhYmxlID8ge2xhYmVsOiAkc2V0dXAuZ2V0TWVzc2FnZSgnUmV0cnknKSwgYWN0aW9uVHlwZTogJ3Byb2dyZXNzaXZlJ30gOiB1bmRlZmluZWQsXG4gICAgXCJ1c2UtY2xvc2UtYnV0dG9uXCI6IHRydWUsXG4gICAgXCJvblVwZGF0ZTpvcGVuXCI6IF9jYWNoZVswXSB8fCAoX2NhY2hlWzBdID0gJGV2ZW50ID0+ICgkc2V0dXAuZW1pdCgndXBkYXRlOm9wZW4nLCAkZXZlbnQpKSksXG4gICAgb25EZWZhdWx0OiAkc2V0dXAuY2xvc2UsXG4gICAgb25QcmltYXJ5OiAkc2V0dXAucHJvcHMub25SZXRyeVxuICB9LCB7XG4gICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgKCRwcm9wcy5zdGF0ZS5sb2FkaW5nKVxuICAgICAgICA/IChfb3BlbkJsb2NrKCksIF9jcmVhdGVFbGVtZW50QmxvY2soXCJwXCIsIF9ob2lzdGVkXzEsIF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLmdldE1lc3NhZ2UoJ0xvYWRpbmcnKSksIDEgLyogVEVYVCAqLykpXG4gICAgICAgIDogKCRwcm9wcy5zdGF0ZS5lcnJvck1lc3NhZ2UpXG4gICAgICAgICAgPyAoX29wZW5CbG9jaygpLCBfY3JlYXRlRWxlbWVudEJsb2NrKFwiZGl2XCIsIF9ob2lzdGVkXzIsIFtcbiAgICAgICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcInBcIiwgX2hvaXN0ZWRfMywgX3RvRGlzcGxheVN0cmluZygkcHJvcHMuc3RhdGUuZXJyb3JNZXNzYWdlKSwgMSAvKiBURVhUICovKSxcbiAgICAgICAgICAgICAgKCRwcm9wcy5zdGF0ZS5lcnJvcnMubGVuZ3RoKVxuICAgICAgICAgICAgICAgID8gKF9vcGVuQmxvY2soKSwgX2NyZWF0ZUVsZW1lbnRCbG9jayhcIm9sXCIsIF9ob2lzdGVkXzQsIFtcbiAgICAgICAgICAgICAgICAgICAgKF9vcGVuQmxvY2sodHJ1ZSksIF9jcmVhdGVFbGVtZW50QmxvY2soX0ZyYWdtZW50LCBudWxsLCBfcmVuZGVyTGlzdCgkcHJvcHMuc3RhdGUuZXJyb3JzLCAoZXJyb3IsIGluZGV4KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIChfb3BlbkJsb2NrKCksIF9jcmVhdGVFbGVtZW50QmxvY2soXCJsaVwiLCB7IGtleTogaW5kZXggfSwgX3RvRGlzcGxheVN0cmluZyhlcnJvciksIDEgLyogVEVYVCAqLykpXG4gICAgICAgICAgICAgICAgICAgIH0pLCAxMjggLyogS0VZRURfRlJBR01FTlQgKi8pKVxuICAgICAgICAgICAgICAgICAgXSkpXG4gICAgICAgICAgICAgICAgOiBfY3JlYXRlQ29tbWVudFZOb2RlKFwidi1pZlwiLCB0cnVlKVxuICAgICAgICAgICAgXSkpXG4gICAgICAgICAgOiAoX29wZW5CbG9jaygpLCBfY3JlYXRlRWxlbWVudEJsb2NrKF9GcmFnbWVudCwgeyBrZXk6IDIgfSwgW1xuICAgICAgICAgICAgICBfY3JlYXRlQ29tbWVudFZOb2RlKFwiIE1lZGlhV2lraSdzIHBhcnNlciByZXR1cm5zIHNhbml0aXplZCBIVE1MIGZvciB0aGlzIG91dHB1dC4gXCIpLFxuICAgICAgICAgICAgICBfY3JlYXRlQ29tbWVudFZOb2RlKFwiIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSB2dWUvbm8tdi1odG1sIFwiKSxcbiAgICAgICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcImRpdlwiLCB7XG4gICAgICAgICAgICAgICAgY2xhc3M6IFwieC1ub3RlVEEtdmlld2VyLW91dHB1dFwiLFxuICAgICAgICAgICAgICAgIGlubmVySFRNTDogJHByb3BzLnN0YXRlLm91dHB1dFxuICAgICAgICAgICAgICB9LCBudWxsLCA4IC8qIFBST1BTICovLCBfaG9pc3RlZF81KVxuICAgICAgICAgICAgXSwgMjExMiAvKiBTVEFCTEVfRlJBR01FTlQsIERFVl9ST09UX0ZSQUdNRU5UICovKSlcbiAgICBdKSxcbiAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICB9LCA4IC8qIFBST1BTICovLCBbXCJvcGVuXCIsIFwidGl0bGVcIiwgXCJkZWZhdWx0LWFjdGlvblwiLCBcInByaW1hcnktYWN0aW9uXCIsIFwib25QcmltYXJ5XCJdKSlcbn0iLCAiaW1wb3J0IHNjcmlwdCBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcTm90ZVRBXFxcXG1vZHVsZXNcXFxcVmlld2VyRGlhbG9nLnZ1ZT90eXBlPXNjcmlwdFwiO2ltcG9ydCBcIkU6XFxcXGdoUmVwb1xcXFxZc0FyY2hpdmVzLUdhZGdldHNcXFxcc3JjXFxcXE5vdGVUQVxcXFxtb2R1bGVzXFxcXFZpZXdlckRpYWxvZy52dWU/dHlwZT1zdHlsZSZpbmRleD0wXCI7aW1wb3J0IHsgcmVuZGVyIH0gZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxZc0FyY2hpdmVzLUdhZGdldHNcXFxcc3JjXFxcXE5vdGVUQVxcXFxtb2R1bGVzXFxcXFZpZXdlckRpYWxvZy52dWU/dHlwZT10ZW1wbGF0ZVwiOyBzY3JpcHQucmVuZGVyID0gcmVuZGVyO3NjcmlwdC5fX2ZpbGUgPSBcInNyY1xcXFxOb3RlVEFcXFxcbW9kdWxlc1xcXFxWaWV3ZXJEaWFsb2cudnVlXCI7c2NyaXB0Ll9fc2NvcGVJZCA9IFwiZGF0YS12LTc2Yjk5NmQwXCI7ZXhwb3J0IGRlZmF1bHQgc2NyaXB0OyIsICJmdW5jdGlvbiBhc3NlcnQ8VD4odmFsdWU6IFQgfCB1bmRlZmluZWQsIHZhbHVlTmFtZTogc3RyaW5nKTogYXNzZXJ0cyB2YWx1ZSB7XG5cdGlmICghdmFsdWUpIHtcblx0XHR0aHJvdyBuZXcgRXJyb3IoYEFzc2VydCBGYWlsLCAke3ZhbHVlTmFtZX0gPT0gZmFsc2UuYCk7XG5cdH1cbn1cblxuZXhwb3J0IHthc3NlcnR9O1xuIiwgImltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi4vaTE4bic7XG5pbXBvcnQge3Vud3JhcFNlY3Rpb25zfSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuXG5jb25zdCBjb252ZXJ0Q29sbGFwc2libGVzID0gKGh0bWw6IHN0cmluZyk6IHN0cmluZyA9PiB7XG5cdGNvbnN0IHRlbXBsYXRlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgndGVtcGxhdGUnKTtcblx0dGVtcGxhdGUuaW5uZXJIVE1MID0gaHRtbDtcblx0Ly8g5Yml56a7IFBhcnNvaWQg55qEIDxzZWN0aW9uPiDljIXoo4XvvIzpgb/lhY3noLTlnY/kuIvmlrkgYDpzY29wZSA+YCDmoIfpopjmn6Xmib5cblx0dW53cmFwU2VjdGlvbnModGVtcGxhdGUuY29udGVudCk7XG5cblx0Zm9yIChjb25zdCBjb2xsYXBzaWJsZSBvZiB0ZW1wbGF0ZS5jb250ZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEVsZW1lbnQ+KCcubXctY29sbGFwc2libGUnKSkge1xuXHRcdGNvbnN0IGRldGFpbHMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkZXRhaWxzJyk7XG5cdFx0ZGV0YWlscy5vcGVuID0gIWNvbGxhcHNpYmxlLmNsYXNzTGlzdC5jb250YWlucygnbXctY29sbGFwc2VkJyk7XG5cblx0XHRmb3IgKGNvbnN0IGNsYXNzTmFtZSBvZiBjb2xsYXBzaWJsZS5jbGFzc0xpc3QpIHtcblx0XHRcdGlmICghWydtdy1jb2xsYXBzaWJsZScsICdtdy1jb2xsYXBzZWQnXS5pbmNsdWRlcyhjbGFzc05hbWUpKSB7XG5cdFx0XHRcdGRldGFpbHMuY2xhc3NMaXN0LmFkZChjbGFzc05hbWUpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRmb3IgKGNvbnN0IGF0dHJpYnV0ZSBvZiBjb2xsYXBzaWJsZS5hdHRyaWJ1dGVzKSB7XG5cdFx0XHRpZiAoYXR0cmlidXRlLm5hbWUgIT09ICdjbGFzcycpIHtcblx0XHRcdFx0ZGV0YWlscy5zZXRBdHRyaWJ1dGUoYXR0cmlidXRlLm5hbWUsIGF0dHJpYnV0ZS52YWx1ZSk7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Y29uc3Qgc3VtbWFyeSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3N1bW1hcnknKTtcblx0XHRjb25zdCBoZWFkaW5nID0gY29sbGFwc2libGUucXVlcnlTZWxlY3Rvcihcblx0XHRcdCc6c2NvcGUgPiAubXctY29sbGFwc2libGUtaGVhZGluZywgOnNjb3BlID4gaDEsIDpzY29wZSA+IGgyLCA6c2NvcGUgPiBoMywgOnNjb3BlID4gaDQsIDpzY29wZSA+IGg1LCA6c2NvcGUgPiBoNiwgOnNjb3BlID4gZGwsIDpzY29wZSA+IGR0J1xuXHRcdCk7XG5cdFx0aWYgKGhlYWRpbmcpIHtcblx0XHRcdHdoaWxlIChoZWFkaW5nLmZpcnN0Q2hpbGQpIHtcblx0XHRcdFx0c3VtbWFyeS5hcHBlbmQoaGVhZGluZy5maXJzdENoaWxkKTtcblx0XHRcdH1cblx0XHRcdGhlYWRpbmcucmVtb3ZlKCk7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHN1bW1hcnkudGV4dENvbnRlbnQgPSBnZXRNZXNzYWdlKCdFeHBhbmRDb2xsYXBzZScpO1xuXHRcdH1cblx0XHRkZXRhaWxzLmFwcGVuZChzdW1tYXJ5LCAuLi5jb2xsYXBzaWJsZS5jaGlsZE5vZGVzKTtcblx0XHRjb2xsYXBzaWJsZS5yZXBsYWNlV2l0aChkZXRhaWxzKTtcblx0fVxuXG5cdHJldHVybiB0ZW1wbGF0ZS5pbm5lckhUTUw7XG59O1xuXG5leHBvcnQge2NvbnZlcnRDb2xsYXBzaWJsZXN9O1xuIiwgImltcG9ydCB7dHlwZSBnZXRWaWV3ZXJ9IGZyb20gJy4vdmlld2VyJztcblxuY29uc3Qgdmlld2VyTWFwID0gbmV3IE1hcDxzdHJpbmcsIFJldHVyblR5cGU8dHlwZW9mIGdldFZpZXdlcj4+KCk7XG5cbmV4cG9ydCB7dmlld2VyTWFwfTtcbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uL29wdGlvbnMuanNvbic7XG5cbmxldCBwb3J0bGV0SWQ6IHN0cmluZyB8IHVuZGVmaW5lZDtcblxuY29uc3QgaW5pdEdsb2JhbE1ldGhvZHMgPSAoJGJvZHk6IEpRdWVyeTxIVE1MQm9keUVsZW1lbnQ+KTogdHlwZW9mIGdsb2JhbE1ldGhvZHMgPT4ge1xuXHRjb25zdCBnbG9iYWxNZXRob2RzOiB7XG5cdFx0aW5pdCgpOiB2b2lkO1xuXHRcdGRlSW5pdCgpOiB2b2lkO1xuXHR9ID0ge1xuXHRcdGluaXQoKSB7XG5cdFx0XHQvKiBmYWtlICovXG5cdFx0fSxcblx0XHRkZUluaXQoKSB7XG5cdFx0XHQvKiBmYWtlICovXG5cdFx0fSxcblx0fTtcblxuXHRjb25zdCB7c2tpbn0gPSBtdy5jb25maWcuZ2V0KCk7XG5cblx0aWYgKHNraW4gPT09ICd2ZWN0b3InKSB7XG5cdFx0cG9ydGxldElkID0gJ3Atbm90ZVRBJztcblxuXHRcdGxldCAkbm90ZVRBVGFiOiBKUXVlcnkgfCB1bmRlZmluZWQ7XG5cdFx0Z2xvYmFsTWV0aG9kcy5pbml0ID0gKCk6IHZvaWQgPT4ge1xuXHRcdFx0aWYgKCRub3RlVEFUYWIgfHwgIXBvcnRsZXRJZCkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRjb25zdCBub3RlVEFUYWI6IEhUTUxFbGVtZW50IHwgbnVsbCA9IG13LnV0aWwuYWRkUG9ydGxldChwb3J0bGV0SWQpO1xuXHRcdFx0aWYgKCFub3RlVEFUYWIpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0JG5vdGVUQVRhYiA9ICQobm90ZVRBVGFiKTtcblx0XHRcdCRub3RlVEFUYWJcblx0XHRcdFx0LnJlbW92ZUNsYXNzKGBtdy1wb3J0bGV0LSR7cG9ydGxldElkfWApXG5cdFx0XHRcdC5hZGRDbGFzcyhbYG13LXBvcnRsZXQtJHtwb3J0bGV0SWQucmVwbGFjZSgncC0nLCAnJyl9YCwgJ3ZlY3Rvci1tZW51LXRhYnMnLCAndmVjdG9yLW1lbnUtdGFicy1sZWdhY3knXSk7XG5cdFx0XHQkYm9keS5maW5kKCcjcC12YXJpYW50cycpLmFmdGVyKCRub3RlVEFUYWIpO1xuXHRcdH07XG5cdFx0Z2xvYmFsTWV0aG9kcy5kZUluaXQgPSAoKTogdm9pZCA9PiB7XG5cdFx0XHRpZiAoISRub3RlVEFUYWIpIHtcblx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0fVxuXHRcdFx0JG5vdGVUQVRhYi5maW5kKCd1bCcpLmVtcHR5KCk7XG5cdFx0XHRpZiAocG9ydGxldElkKSB7XG5cdFx0XHRcdG13LnV0aWwuaGlkZVBvcnRsZXQocG9ydGxldElkKTtcblx0XHRcdH1cblx0XHR9O1xuXHR9IGVsc2UgaWYgKHNraW4gPT09ICd2ZWN0b3ItMjAyMicpIHtcblx0XHRwb3J0bGV0SWQgPSAncC1hc3NvY2lhdGVkLXBhZ2VzJztcblxuXHRcdGdsb2JhbE1ldGhvZHMuZGVJbml0ID0gKCk6IHZvaWQgPT4ge1xuXHRcdFx0JGJvZHkuZmluZChgLiR7T1BUSU9OUy5wb3J0bGV0Q2xhc3N9YCkucmVtb3ZlKCk7XG5cdFx0fTtcblx0fVxuXG5cdHJldHVybiBnbG9iYWxNZXRob2RzO1xufTtcblxuZXhwb3J0IHtwb3J0bGV0SWQsIGluaXRHbG9iYWxNZXRob2RzfTtcbiIsICJpbXBvcnQge2dldFZpZXdlciwgcmVzZXRBbGxWaWV3ZXJ9IGZyb20gJy4vbW9kdWxlcy92aWV3ZXInO1xuaW1wb3J0IHtpbml0R2xvYmFsTWV0aG9kcywgcG9ydGxldElkfSBmcm9tICcuL21vZHVsZXMvaW5pdEdsb2JhbE1ldGhvZHMnO1xuaW1wb3J0IHtjaGVja0ExMXlDb25maXJtS2V5fSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuaW1wb3J0IHtnZW5lcmF0ZVBvcnRsZXRMaW5rfSBmcm9tICcuL21vZHVsZXMvdXRpbC9nZW5lcmF0ZVBvcnRsZXRMaW5rJztcblxubXcuaG9vaygnd2lraXBhZ2UuY29udGVudCcpLmFkZChmdW5jdGlvbiBub3RlVEEoJGNvbnRlbnQpOiB2b2lkIHtcblx0Y29uc3QgJGJvZHk6IEpRdWVyeTxIVE1MQm9keUVsZW1lbnQ+ID0gJGNvbnRlbnQucGFyZW50cygnYm9keScpO1xuXG5cdHJlc2V0QWxsVmlld2VyKCk7XG5cblx0Y29uc3QgZ2xvYmFsTWV0aG9kcyA9IGluaXRHbG9iYWxNZXRob2RzKCRib2R5KTtcblx0Z2xvYmFsTWV0aG9kcy5kZUluaXQoKTtcblx0Z2xvYmFsTWV0aG9kcy5pbml0KCk7XG5cblx0Zm9yIChjb25zdCBlbGVtZW50IG9mICRib2R5LmZpbmQoJy5tdy1pbmRpY2F0b3JbaWRePW13LWluZGljYXRvci1ub3RlVEEtXScpKSB7XG5cdFx0Y29uc3QgaGFzaDogc3RyaW5nID0gZWxlbWVudC5pZC5yZXBsYWNlKC9ebXctaW5kaWNhdG9yLW5vdGVUQS0vLCAnJyk7XG5cblx0XHRsZXQgJGVsZW1lbnQ6IEpRdWVyeSA9ICQoZWxlbWVudCk7XG5cdFx0aWYgKHBvcnRsZXRJZCkge1xuXHRcdFx0JGVsZW1lbnQuaGlkZSgpO1xuXG5cdFx0XHRjb25zdCAkcG9ydGxldExpbms6IEpRdWVyeSB8IHVuZGVmaW5lZCA9IGdlbmVyYXRlUG9ydGxldExpbmsoaGFzaCk7XG5cdFx0XHRpZiAoISRwb3J0bGV0TGluaykge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblxuXHRcdFx0JGVsZW1lbnQgPSAkcG9ydGxldExpbms7XG5cdFx0fVxuXG5cdFx0Y29uc3Qgb3BlbmVyTGlzdGVuZXIgPSAoZXZlbnQ6IEpRdWVyeS5DbGlja0V2ZW50IHwgSlF1ZXJ5LktleURvd25FdmVudCk6IHZvaWQgPT4ge1xuXHRcdFx0aWYgKCFjaGVja0ExMXlDb25maXJtS2V5KGV2ZW50KSkge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cblx0XHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0XHRnZXRWaWV3ZXIoJGJvZHksIGhhc2gpLm9wZW4oKTtcblx0XHR9O1xuXHRcdCRlbGVtZW50Lm9uKCdjbGljaycsIG9wZW5lckxpc3RlbmVyKTtcblx0XHQkZWxlbWVudC5vbigna2V5ZG93bicsIG9wZW5lckxpc3RlbmVyKTtcblx0fVxufSk7XG4iLCAiaW1wb3J0ICogYXMgT1BUSU9OUyBmcm9tICcuLi8uLi9vcHRpb25zLmpzb24nO1xuaW1wb3J0IHtwb3J0bGV0SWR9IGZyb20gJy4uL2luaXRHbG9iYWxNZXRob2RzJztcblxuY29uc3QgZ2VuZXJhdGVQb3J0bGV0TGluayA9IChoYXNoOiBzdHJpbmcpOiBKUXVlcnkgfCB1bmRlZmluZWQgPT4ge1xuXHRpZiAoIXBvcnRsZXRJZCkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGNvbnN0IHBvcnRsZXRMaW5rOiBIVE1MTElFbGVtZW50IHwgbnVsbCA9IG13LnV0aWwuYWRkUG9ydGxldExpbmsocG9ydGxldElkLCAnIycsICfmsYkv5ryiJywgYGNhLW5vdGVUQS0ke2hhc2h9YCk7XG5cdGlmICghcG9ydGxldExpbmspIHtcblx0XHRyZXR1cm47XG5cdH1cblx0cG9ydGxldExpbmsuY2xhc3NMaXN0LmFkZCgnY2Etbm90ZVRBJyk7XG5cblx0Ly8gVGhlIGZvbGxvd2luZyBjbGFzc2VzIGFyZSB1c2VkIGhlcmU6XG5cdC8vICogc2VlIGNvbnN0YW50LnRzXG5cdC8vICogZm9yIG1vcmUgaW5mb3JtYXRpb25cblx0Y29uc3QgJHBvcnRsZXRMaW5rOiBKUXVlcnkgPSAkKHBvcnRsZXRMaW5rKS5hZGRDbGFzcyhPUFRJT05TLnBvcnRsZXRDbGFzcyk7XG5cdGNvbnN0IGxpbmsgPSAkcG9ydGxldExpbmsuZmluZCgnYScpLmVtcHR5KClbMF07XG5cdGlmICghbGluaykge1xuXHRcdHJldHVybjtcblx0fVxuXHRjb25zdCBsYWJlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHRjb25zdCBsYWJlbHM6IFtzdHJpbmcsIHN0cmluZ11bXSA9IFtcblx0XHRbJ2hhbnMnLCAn5rGJJ10sXG5cdFx0WydoYW50JywgJ+a8oiddLFxuXHRdO1xuXHRmb3IgKGNvbnN0IFt2YXJpYW50LCB0ZXh0XSBvZiBsYWJlbHMpIHtcblx0XHRjb25zdCBzcGFuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuXHRcdHNwYW4uY2xhc3NMaXN0LmFkZChgJHtPUFRJT05TLnBvcnRsZXRDbGFzc31fX2xhYmVsYCwgYCR7T1BUSU9OUy5wb3J0bGV0Q2xhc3N9X19sYWJlbC0ke3ZhcmlhbnR9YCk7XG5cdFx0c3Bhbi50ZXh0Q29udGVudCA9IHRleHQ7XG5cdFx0bGFiZWwuYXBwZW5kKHNwYW4pO1xuXHR9XG5cdGxpbmsuYXBwZW5kKGxhYmVsKTtcblxuXHRyZXR1cm4gJHBvcnRsZXRMaW5rO1xufTtcblxuZXhwb3J0IHtnZW5lcmF0ZVBvcnRsZXRMaW5rfTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQU1BLG9CQUFOLE1BQU1BLDJCQUEwQkMsTUFBTTtFQUc5QkMsWUFBWUMsUUFBa0I7QUFDcEMsVUFBQSxvQkFBQUMsT0FBMEJELE9BQU9FLFFBQU0sb0JBQUEsQ0FBb0I7QUFBQUMsb0JBQUEsTUFBQSxVQUFBLE1BQUE7QUFDM0QsU0FBS0MsT0FBTztBQUNaLFNBQUtKLFNBQVMsQ0FBQyxHQUFHQSxNQUFNO0VBQ3pCO0FBQ0Q7O0FDUEMsSUFBQUssZUFBZ0I7QUFDaEIsSUFBQUMsVUFBVzs7QUNEWixJQUFBQyxvQkFBd0JDLFFBQUEsaUJBQUE7QUFFeEIsSUFBTUMsT0FBQSxHQUFjRixrQkFBQUcsV0FBQSxVQUFBVCxPQUE0QkssT0FBTyxDQUFFOztBQ0t6RCxJQUFNSyxpQkFBaUJBLENBQ3RCQyxNQUNBQyxRQUFnQixHQUNoQkMsaUJBQTJCLENBQUEsTUFDTztBQUNsQyxNQUFJLENBQUNELE9BQU87QUFDWCxXQUFPRSxFQUFFQyxTQUE0QixFQUFFQyxPQUFPLElBQUlwQixrQkFBa0JpQixjQUFjLENBQUM7RUFDcEY7QUFFQSxRQUFNSSxXQUFXSCxFQUFFQyxTQUFzQjtBQUV6QyxPQUFLUCxJQUNIVSxNQUFNLEdBQUdQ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QUFBO0FBQUErSCxlQUFBOUgsRUFBQUQsR0FBQTtFQUFBLFVBQUE7QUFBQStILGVBQUE3SCxFQUFBO0VBQUE7QUFDRCxDQUFDOyIsCiAgIm5hbWVzIjogWyJBcGlSZXRyeUZhaWxFcnJvciIsICJFcnJvciIsICJjb25zdHJ1Y3RvciIsICJlcnJvcnMiLCAiY29uY2F0IiwgImxlbmd0aCIsICJfZGVmaW5lUHJvcGVydHkiLCAibmFtZSIsICJwb3J0bGV0Q2xhc3MiLCAidmVyc2lvbiIsICJpbXBvcnRfZXh0X2dhZGdldCIsICJyZXF1aXJlIiwgImFwaSIsICJpbml0TXdBcGkiLCAicGFyc2VXaXRoUmV0cnkiLCAiYXJncyIsICJjb3VudCIsICJwcmV2aW91c0Vycm9ycyIsICIkIiwgIkRlZmVycmVkIiwgInJlamVjdCIsICJkZWZlcnJlZCIsICJwYXJzZSIsICJ0aGVuIiwgInJlc3BvbnNlIiwgInJlc29sdmUiLCAiY2F0Y2giLCAiZXJyb3IiLCAiY29uc29sZSIsICJzdGFjayIsICJTdHJpbmciLCAibmV3UmVzcG9uc2UiLCAibmV3RXJyb3IiLCAicGFyc2VXaWtpdGV4dCIsICJpbXBvcnRfdnVlMyIsICJpbXBvcnRfY29kZXgiLCAiaW1wb3J0X2V4dF9nYWRnZXQyIiwgImdldEkxOG5NZXNzYWdlcyIsICJsb2NhbGl6ZSIsICJlbiIsICJDbG9zZSIsICJSZXRyeSIsICJFeHBhbmRDb2xsYXBzZSIsICJMb2FkaW5nIiwgIlRpdGxlIiwgImkxOG5NZXNzYWdlcyIsICJnZXRNZXNzYWdlIiwgImtleSIsICJwcm9wcyIsICJfX3Byb3BzIiwgImVtaXQiLCAiX19lbWl0IiwgImNsb3NlIiwgImltcG9ydF92dWUyIiwgIl9ob2lzdGVkXzEiLCAiX2hvaXN0ZWRfMiIsICJjbGFzcyIsICJfaG9pc3RlZF8zIiwgIl9ob2lzdGVkXzQiLCAiX2hvaXN0ZWRfNSIsICJyZW5kZXIiLCAiX2N0eCIsICJfY2FjaGUiLCAiJHByb3BzIiwgIiRzZXR1cCIsICIkZGF0YSIsICIkb3B0aW9ucyIsICJvcGVuQmxvY2siLCAiY3JlYXRlQmxvY2siLCAib3BlbiIsICJzdGF0ZSIsICJ0aXRsZSIsICJsYWJlbCIsICJyZXRyeWFibGUiLCAiYWN0aW9uVHlwZSIsICIkZXZlbnQiLCAib25EZWZhdWx0IiwgIm9uUHJpbWFyeSIsICJvblJldHJ5IiwgImRlZmF1bHQiLCAid2l0aEN0eCIsICJsb2FkaW5nIiwgImNyZWF0ZUVsZW1lbnRCbG9jayIsICJ0b0Rpc3BsYXlTdHJpbmciLCAiZXJyb3JNZXNzYWdlIiwgImNyZWF0ZUVsZW1lbnRWTm9kZSIsICJGcmFnbWVudCIsICJyZW5kZXJMaXN0IiwgImluZGV4IiwgImNyZWF0ZUNvbW1lbnRWTm9kZSIsICJpbm5lckhUTUwiLCAib3V0cHV0IiwgIl8iLCAiVmlld2VyRGlhbG9nX2RlZmF1bHQiLCAiX19maWxlIiwgIl9fc2NvcGVJZCIsICJWaWV3ZXJEaWFsb2dfZGVmYXVsdDIiLCAiYXNzZXJ0IiwgInZhbHVlIiwgInZhbHVlTmFtZSIsICJpbXBvcnRfZXh0X2dhZGdldDMiLCAiY29udmVydENvbGxhcHNpYmxlcyIsICJodG1sIiwgInRlbXBsYXRlIiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnQiLCAidW53cmFwU2VjdGlvbnMiLCAiY29udGVudCIsICJfaXRlcmF0b3IiLCAiX2NyZWF0ZUZvck9mSXRlcmF0b3JIZWxwZXIiLCAicXVlcnlTZWxlY3RvckFsbCIsICJfc3RlcCIsICJzIiwgIm4iLCAiZG9uZSIsICJjb2xsYXBzaWJsZSIsICJkZXRhaWxzIiwgImNsYXNzTGlzdCIsICJjb250YWlucyIsICJfaXRlcmF0b3IyIiwgIl9zdGVwMiIsICJjbGFzc05hbWUiLCAiaW5jbHVkZXMiLCAiYWRkIiwgImVyciIsICJlIiwgImYiLCAiX2l0ZXJhdG9yMyIsICJhdHRyaWJ1dGVzIiwgIl9zdGVwMyIsICJhdHRyaWJ1dGUiLCAic2V0QXR0cmlidXRlIiwgInN1bW1hcnkiLCAiaGVhZGluZyIsICJxdWVyeVNlbGVjdG9yIiwgImZpcnN0Q2hpbGQiLCAiYXBwZW5kIiwgInJlbW92ZSIsICJ0ZXh0Q29udGVudCIsICJjaGlsZE5vZGVzIiwgInJlcGxhY2VXaXRoIiwgInZpZXdlck1hcCIsICJNYXAiLCAiZ2V0Vmlld2VyIiwgIiRib2R5IiwgImhhc2giLCAiaGFzIiwgInN0b3JlZFZpZXdlciIsICJnZXQiLCAiJHRhcmdldEVsZW1lbnQiLCAiZmluZCIsICJ3Z1BhZ2VOYW1lIiwgIndnVXNlclZhcmlhbnQiLCAibXciLCAiY29uZmlnIiwgIk5vdGVUQVZpZXdlciIsICJyZWFjdGl2ZSIsICJkYXRhSXNMb2FkZWQiLCAicm9vdCIsICJhcHAiLCAiY3JlYXRlQXBwIiwgImRvRXhlY3V0ZVdyYXAiLCAibW91bnQiLCAiZGVzdHJveSIsICJ1bm1vdW50IiwgImdldE5vdGVUQVBhcnNlVGV4dCIsICJub3RlVEFQYXJzZVRleHQiLCAiJG5vdGVUQXRpdGxlIiwgImFjdHVhbFRpdGxlIiwgInJlcGxhY2UiLCAid2lraXRleHQiLCAidGl0bGVEZWZlcnJlZCIsICJ0aXRsZUNvbnYiLCAiYXR0ciIsICJ0aXRsZURlc2MiLCAidmFyaWFudCIsICJyZXN1bHRIdG1sIiwgIiRtdWx0aVRpdGxlIiwgInBhcnNlSFRNTCIsICJ0ZXh0VmFyaWFudCIsICJ2YXJpYW50VGV4dCIsICJfaXRlcmF0b3I0IiwgImNoaWxkcmVuIiwgIl9zdGVwNCIsICJlbGVtZW50IiwgIiRlbGVtZW50IiwgInRleHQiLCAidHJpbSIsICJ0ZXh0VmFyaWFudEFycmF5IiwgInRpdGxlQ29udmVydGVkIiwgIm11bHRpVGl0bGUiLCAiX2kiLCAiX09iamVjdCR2YWx1ZXMiLCAiT2JqZWN0IiwgInZhbHVlcyIsICJ2YXJpYW50cyIsICJfaXRlcmF0b3I1IiwgIl9zdGVwNSIsICJ2YXJpYW50c05hbWUiLCAibWFwIiwgImpvaW4iLCAic3ViSXRlbVNlcGFyYXRvciIsICIkbm90ZVRBZ3JvdXBzIiwgIl9pdGVyYXRvcjYiLCAiX3N0ZXA2IiwgIiRub3RlVEFsb2NhbCIsICIkbm90ZVRBbG9jYWxzIiwgIl9pdGVyYXRvcjciLCAiX3N0ZXA3IiwgImxvY2FsRGVzYyIsICJsb2NhbENvbnYiLCAiZG9FeGVjdXRlIiwgInBhcnNlZEh0bWwiLCAidG9TdHJpbmciLCAiYWx3YXlzIiwgImV4ZWN1dGVQcm9taXNlIiwgInZpZXdlciIsICJzZXQiLCAicmVzZXRBbGxWaWV3ZXIiLCAiX2l0ZXJhdG9yOCIsICJfc3RlcDgiLCAiY2xlYXIiLCAicG9ydGxldElkIiwgImluaXRHbG9iYWxNZXRob2RzIiwgImdsb2JhbE1ldGhvZHMiLCAiaW5pdCIsICJkZUluaXQiLCAic2tpbiIsICIkbm90ZVRBVGFiIiwgIm5vdGVUQVRhYiIsICJ1dGlsIiwgImFkZFBvcnRsZXQiLCAicmVtb3ZlQ2xhc3MiLCAiYWRkQ2xhc3MiLCAiYWZ0ZXIiLCAiZW1wdHkiLCAiaGlkZVBvcnRsZXQiLCAiaW1wb3J0X2V4dF9nYWRnZXQ0IiwgImdlbmVyYXRlUG9ydGxldExpbmsiLCAicG9ydGxldExpbmsiLCAiYWRkUG9ydGxldExpbmsiLCAiJHBvcnRsZXRMaW5rIiwgImxpbmsiLCAibGFiZWxzIiwgIl9pMiIsICJfbGFiZWxzIiwgInNwYW4iLCAiaG9vayIsICJub3RlVEEiLCAiJGNvbnRlbnQiLCAicGFyZW50cyIsICJfaXRlcmF0b3I5IiwgIl9zdGVwOSIsICJpZCIsICJoaWRlIiwgIm9wZW5lckxpc3RlbmVyIiwgImV2ZW50IiwgImNoZWNrQTExeUNvbmZpcm1LZXkiLCAicHJldmVudERlZmF1bHQiLCAib24iXQp9Cg==
