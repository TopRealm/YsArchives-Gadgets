/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * _addText: '{{Gadget Header|title=Wikiplus-highlight|license=GPL-3.0-or-later}}'
 *
 * Wikiplus-highlight
 *
 * @base {@link https://github.com/bhsd-harry/Wikiplus-highlight/}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/Wikiplus-highlight}
 * @author Bhsd <https://github.com/bhsd-harry>, 机智的小鱼君 <https://github.com/Dragon-Fish>
 * @license GPL-3.0-or-later {@link https://youshou.wiki/wiki/H:GPL-3.0}
 */

/**
 * Copyright (C) Bhsd <https://github.com/bhsd-harry>, 机智的小鱼君 <https://github.com/Dragon-Fish>
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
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

// dist/Wikiplus-highlight/Wikiplus-highlight.js
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c), u = i.value;
  } catch (n2) {
    return void e(n2);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function() {
    var t = this, e = arguments;
    return new Promise(function(r, o) {
      var a = n.apply(t, e);
      function _next(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n2);
      }
      function _throw(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n2);
      }
      _next(void 0);
    });
  };
}
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
//! src/Wikiplus-highlight/modules/style.less
var init_style = __esm({
  "src/Wikiplus-highlight/modules/style.less"() {
  }
});
var CDN;
var getObject;
var init_dist = __esm({
  "node_modules/.pnpm/@bhsd+browser@0.0.1/node_modules/@bhsd/browser/dist/index.js"() {
    CDN = "https://testingcf.jsdelivr.net";
    getObject = (key) => JSON.parse(String(localStorage.getItem(key)));
  }
});
var import_vue;
var import_codex;
var ContentModelConfirm_default;
var init_ContentModelConfirm = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Wikiplus-highlight\\modules\\ContentModelConfirm.vue?type=script"() {
    import_vue = require("vue");
    import_codex = require("@wikimedia/codex");
    ContentModelConfirm_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
      __name: "ContentModelConfirm",
      props: {
        open: {
          type: Boolean,
          required: true
        },
        message: {
          type: String,
          required: true
        },
        primaryLabel: {
          type: String,
          required: true
        },
        defaultLabel: {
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
          }
        };
        Object.defineProperty(__returned__, "__isScriptSetup", {
          enumerable: false,
          value: true
        });
        return __returned__;
      }
    });
  }
});
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: $props.open,
    title: $props.message,
    "primary-action": {
      label: $props.primaryLabel,
      actionType: "progressive"
    },
    "default-action": {
      label: $props.defaultLabel
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onPrimary: $setup.confirm,
    onDefault: $setup.cancel
  }, null, 8, ["open", "title", "primary-action", "default-action"]);
}
var import_vue2;
var init_ContentModelConfirm2 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Wikiplus-highlight\\modules\\ContentModelConfirm.vue?type=template"() {
    import_vue2 = require("vue");
  }
});
//! src/Wikiplus-highlight/modules/ContentModelConfirm.vue
var ContentModelConfirm_default2;
var init_ContentModelConfirm3 = __esm({
  "src/Wikiplus-highlight/modules/ContentModelConfirm.vue"() {
    init_ContentModelConfirm();
    init_ContentModelConfirm2();
    ContentModelConfirm_default.render = render;
    ContentModelConfirm_default.__file = "src\\Wikiplus-highlight\\modules\\ContentModelConfirm.vue";
    ContentModelConfirm_default2 = ContentModelConfirm_default;
  }
});
//! src/Wikiplus-highlight/modules/confirmContentModel.ts
var import_vue3;
var confirmContentModel;
var init_confirmContentModel = __esm({
  "src/Wikiplus-highlight/modules/confirmContentModel.ts"() {
    "use strict";
    import_vue3 = require("vue");
    init_ContentModelConfirm3();
    confirmContentModel = (message, primaryLabel, defaultLabel) => new Promise((resolve) => {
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
      const app = (0, import_vue3.createApp)(ContentModelConfirm_default2, {
        open: true,
        message,
        primaryLabel,
        defaultLabel,
        onConfirm: () => {
          settle(true);
        },
        onCancel: () => {
          settle(false);
        }
      });
      app.mount(root);
    });
  }
});
//! src/Wikiplus-highlight/modules/core.ts
var page;
var ns;
var contentmodel;
var CONTENTMODELS;
var EXTS;
var NAMESPACES;
var getPageMode;
var submit;
var submitMinor;
var escapeEdit;
var renderEditor;
var init_core = __esm({
  "src/Wikiplus-highlight/modules/core.ts"() {
    "use strict";
    init_confirmContentModel();
    init_dist();
    ({
      wgPageName: page,
      wgNamespaceNumber: ns,
      wgPageContentModel: contentmodel
    } = mw.config.get());
    CONTENTMODELS = {
      wikitext: "mediawiki"
    };
    EXTS = {
      css: "css",
      js: "javascript",
      json: "json"
    };
    NAMESPACES = {
      828: "lua",
      274: "html"
    };
    getPageMode = /* @__PURE__ */ (function() {
      var _ref = _asyncToGenerator(function* (value) {
        let WikiplusPages;
        if (typeof _WikiplusPages === "object") {
          WikiplusPages = _WikiplusPages;
        } else if (typeof Pages === "object") {
          WikiplusPages = Pages;
        }
        if (WikiplusPages) {
          const pages = Object.values(WikiplusPages).filter(({
            sectionCache
          }) => {
            return Object.values(sectionCache).includes(value);
          });
          if (pages.some(({
            title
          }) => {
            return !title.endsWith("/doc");
          })) {
            yield mw.loader.using("mediawiki.Title");
          }
          const modes = new Set(pages.map(({
            title
          }) => {
            var _EXTS, _t$getExtension$toLow, _t$getExtension;
            if (title.endsWith("/doc")) {
              return "template";
            }
            const t = new mw.Title(title), namespace = t.getNamespaceId();
            if (namespace % 2) {
              return "mediawiki";
            }
            const mode = (_EXTS = EXTS[(_t$getExtension$toLow = (_t$getExtension = t.getExtension()) === null || _t$getExtension === void 0 ? void 0 : _t$getExtension.toLowerCase()) !== null && _t$getExtension$toLow !== void 0 ? _t$getExtension$toLow : ""]) !== null && _EXTS !== void 0 ? _EXTS : NAMESPACES[namespace];
            switch (mode) {
              case "javascript":
                return namespace === 8 || namespace === 2300 ? "gadget" : mode;
              case "css":
                return namespace === 2 || namespace === 8 || namespace === 2300 ? mode : "sanitized-css";
              case void 0:
                return namespace === 10 || namespace === 2 ? "template" : "mediawiki";
              default:
                return mode;
            }
          }));
          if (modes.size === 1) {
            const [mode] = modes, title = pages.length === 1 ? pages[0].title : void 0;
            if (mode === "gadget") {
              return ["javascript", 8];
            }
            return mode === "template" ? ["mediawiki", 10, title] : [mode, void 0, title];
          } else if (modes.size === 2) {
            if (modes.has("javascript") && modes.has("gadget")) {
              return ["javascript"];
            } else if (modes.has("mediawiki") && modes.has("template")) {
              return ["mediawiki"];
            }
          }
        }
        if (ns !== 274 && contentmodel !== "Scribunto" || page.endsWith("/doc")) {
          var _CONTENTMODELS$conten;
          return [(_CONTENTMODELS$conten = CONTENTMODELS[contentmodel]) !== null && _CONTENTMODELS$conten !== void 0 ? _CONTENTMODELS$conten : contentmodel, contentmodel === "javascript" ? ns : void 0];
        }
        if (yield confirmContentModel(mw.message("cm-mw-contentmodel").parse(), "Wikitext", ns === 274 ? "Widget" : "Lua")) {
          return ["mediawiki"];
        }
        return [ns === 274 ? "html" : "lua"];
      });
      return function getPageMode2(_x) {
        return _ref.apply(this, arguments);
      };
    })();
    submit = /** 提交编辑 */
    () => {
      document.querySelector("#Wikiplus-Quickedit-Submit").dispatchEvent(new PointerEvent("click"));
      return true;
    };
    submitMinor = /** 提交小编辑 */
    () => {
      document.querySelector("#Wikiplus-Quickedit-MinorEdit").checked = true;
      return submit();
    };
    escapeEdit = /** 按下Esc键退出编辑 */
    () => {
      const settings = getObject("Wikiplus_Settings"), escToExitQuickEdit = settings && (settings["esc_to_exit_quickedit"] || settings["escToExitQuickEdit"]);
      if (escToExitQuickEdit === true || escToExitQuickEdit === "true") {
        document.querySelector("#Wikiplus-Quickedit-Back").dispatchEvent(new PointerEvent("click"));
        return true;
      }
      return false;
    };
    renderEditor = /* @__PURE__ */ (function() {
      var _ref2 = _asyncToGenerator(function* (target, setting) {
        var _cm$view$dom, _cm$view;
        const cm = yield CodeMirror6.fromTextArea(target, ...setting ? ["json"] : yield getPageMode(target.value));
        ((_cm$view$dom = (_cm$view = cm.view) === null || _cm$view === void 0 ? void 0 : _cm$view.dom) !== null && _cm$view$dom !== void 0 ? _cm$view$dom : cm.editor.getDomNode()).id = "Wikiplus-CodeMirror";
        if (!setting) {
          if (cm.editor) {
            cm.editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, submit);
            cm.editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyS, submitMinor);
            cm.editor.addCommand(monaco.KeyCode.Escape, escapeEdit);
          } else {
            cm.extraKeys([{
              key: "Mod-S",
              run: submit
            }, {
              key: "Shift-Mod-S",
              run: submitMinor
            }, {
              key: "Esc",
              run: escapeEdit
            }]);
          }
        }
        const jump = document.querySelector("#Wikiplus-Quickedit-Jump > a");
        if (jump) {
          jump.href = "#Wikiplus-CodeMirror";
        }
      });
      return function renderEditor2(_x2, _x3) {
        return _ref2.apply(this, arguments);
      };
    })();
  }
});
//! src/Wikiplus-highlight/modules/main.ts
var main_exports = {};
var init_main = __esm({
  "src/Wikiplus-highlight/modules/main.ts"() {
    "use strict";
    init_style();
    init_dist();
    init_core();
    /**!
     * @name Wikiplus-highlight Wikiplus编辑器的CodeMirror语法高亮扩展
     * @author Bhsd <https://github.com/bhsd-harry>
     * @license GPL-3.0
     */
    _asyncToGenerator(function* () {
      if (!mw.config.get("wgIsArticle") || mw.config.get("wgAction") !== "view") {
        return;
      }
      const {
        libs
      } = mediaWiki, {
        wphl
      } = libs;
      if (!(wphl !== null && wphl !== void 0 && wphl.version)) {
        var _libs$wphl$cmVersion;
        const version = "3.3.1";
        libs.wphl = {
          version,
          ...wphl
        };
        const MW_CDN = "npm/@bhsd/codemirror-mediawiki@".concat((_libs$wphl$cmVersion = libs.wphl.cmVersion) !== null && _libs$wphl$cmVersion !== void 0 ? _libs$wphl$cmVersion : "latest", "/dist/wiki.min.js");
        if (typeof CodeMirror6 !== "function") {
          yield $.ajax("".concat((wphl === null || wphl === void 0 ? void 0 : wphl.CDN) || CDN, "/").concat(MW_CDN), {
            dataType: "script",
            cache: true
          });
        }
        Object.assign(CodeMirror6, {
          CDN: wphl === null || wphl === void 0 ? void 0 : wphl.CDN,
          monacoVersion: wphl === null || wphl === void 0 ? void 0 : wphl.monacoVersion
        });
        const observer = new MutationObserver((records) => {
          var _CodeMirror6$instance;
          const selector = "#Wikiplus-Quickedit, #Wikiplus-Setting-Input", [added] = $(records.flatMap(({
            addedNodes
          }) => {
            return [...addedNodes];
          })).find(selector);
          if (added) {
            void renderEditor(added, added.id === "Wikiplus-Setting-Input");
          }
          const [removed] = $(records.flatMap(({
            removedNodes
          }) => {
            return [...removedNodes];
          })).find(selector), cm = (_CodeMirror6$instance = CodeMirror6.instances) === null || _CodeMirror6$instance === void 0 ? void 0 : _CodeMirror6$instance.get(removed);
          if (typeof (cm === null || cm === void 0 ? void 0 : cm.destroy) === "function") {
            cm.destroy();
          }
        });
        observer.observe(document.body, {
          childList: true
        });
      }
    })();
  }
});
//! src/Wikiplus-highlight/Wikiplus-highlight.ts
var import_ext_gadget = require("ext.gadget.Util");
(function WikiplusHighlight() {
  const {
    wgAction,
    wgIsArticle
  } = mw.config.get();
  if (wgAction !== "view" || !wgIsArticle) {
    return;
  }
  if ("ontouchstart" in document) {
    return;
  }
  const loader = /* @__PURE__ */ (function() {
    var _ref4 = _asyncToGenerator(function* () {
      yield (0, import_ext_gadget.checkDependencies)("Wikiplus");
      const {
        "visualeditor-enable": isVeEnable
      } = mw.user.options.get();
      if (isVeEnable) {
        yield mw.loader.using("ext.visualEditor.core");
      }
      yield Promise.resolve().then(() => (init_main(), main_exports));
    });
    return function loader2() {
      return _ref4.apply(this, arguments);
    };
  })();
  void loader();
})();

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL1dpa2lwbHVzLWhpZ2hsaWdodC9tb2R1bGVzL3N0eWxlLmxlc3MiLCAibm9kZV9tb2R1bGVzLy5wbnBtL0BiaHNkK2Jyb3dzZXJAMC4wLjEvbm9kZV9tb2R1bGVzL0BiaHNkL2Jyb3dzZXIvZGlzdC9pbmRleC5qcyIsICJkaXN0L1dpa2lwbHVzLWhpZ2hsaWdodC9zcmMvV2lraXBsdXMtaGlnaGxpZ2h0L21vZHVsZXMvQ29udGVudE1vZGVsQ29uZmlybS52dWUiLCAic2ZjLXRlbXBsYXRlOkU6XFxnaFJlcG9cXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcc3JjXFxXaWtpcGx1cy1oaWdobGlnaHRcXG1vZHVsZXNcXENvbnRlbnRNb2RlbENvbmZpcm0udnVlP3R5cGU9dGVtcGxhdGUiLCAic3JjL1dpa2lwbHVzLWhpZ2hsaWdodC9tb2R1bGVzL0NvbnRlbnRNb2RlbENvbmZpcm0udnVlIiwgInNyYy9XaWtpcGx1cy1oaWdobGlnaHQvbW9kdWxlcy9jb25maXJtQ29udGVudE1vZGVsLnRzIiwgInNyYy9XaWtpcGx1cy1oaWdobGlnaHQvbW9kdWxlcy9jb3JlLnRzIiwgInNyYy9XaWtpcGx1cy1oaWdobGlnaHQvbW9kdWxlcy9tYWluLnRzIiwgInNyYy9XaWtpcGx1cy1oaWdobGlnaHQvV2lraXBsdXMtaGlnaGxpZ2h0LnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyIjV2lraXBsdXMtQ29kZU1pcnJvciB7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjOGNjZDE7XG4gIGNsZWFyOiBib3RoO1xufVxuZGl2Lldpa2lwbHVzLUludGVyQm94IHtcbiAgei1pbmRleDogMTAwO1xufVxuIiwgIi8vIDxkZWZpbmU6JExBTkdTPlxudmFyIGRlZmluZV9MQU5HU19kZWZhdWx0ID0gW1wiemgtaGFuc1wiLCBcInpoLWhhbnRcIl07XG5cbi8vIC4uL2NvbW1vbi9kaXN0L2luZGV4Lm1qc1xudmFyIHJhd3VybGRlY29kZSA9IChzdHIpID0+IGRlY29kZVVSSUNvbXBvbmVudChzdHIucmVwbGFjZSgvJSg/IVtcXGRhLWZdezJ9KS9naXUsIFwiJTI1XCIpKTtcblxuLy8gc3JjL2luZGV4LnRzXG52YXIgQ0ROID0gXCJodHRwczovL3Rlc3RpbmdjZi5qc2RlbGl2ci5uZXRcIjtcbnZhciB0ZXh0YXJlYSA9IC8qIEBfX1BVUkVfXyAqLyAoKCkgPT4gdHlwZW9mIGRvY3VtZW50ID09PSBcIm9iamVjdFwiID8gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInRleHRhcmVhXCIpIDogdm9pZCAwKSgpO1xudmFyIGRlY29kZUhUTUwgPSAoc3RyKSA9PiB7XG4gIHRleHRhcmVhLmlubmVySFRNTCA9IHN0cjtcbiAgcmV0dXJuIHRleHRhcmVhLnZhbHVlO1xufTtcbnZhciBub3JtYWxpemVUaXRsZSA9ICh0aXRsZSkgPT4ge1xuICBjb25zdCBkZWNvZGVkID0gcmF3dXJsZGVjb2RlKHRpdGxlKTtcbiAgcmV0dXJuIC9bPD5bXFxdfHt9XS91LnRlc3QoZGVjb2RlZCkgPyBkZWNvZGVkIDogZGVjb2RlSFRNTChkZWNvZGVkKTtcbn07XG52YXIgbG9hZGluZyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgTWFwKCk7XG52YXIgbG9hZFNjcmlwdCA9IChzcmMsIGdsb2JhbENvbnN0LCBhbWQpID0+IHtcbiAgaWYgKGxvYWRpbmcuaGFzKHNyYykpIHtcbiAgICByZXR1cm4gbG9hZGluZy5nZXQoc3JjKTtcbiAgfVxuICBjb25zdCBwcm9taXNlID0gbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcbiAgICBjb25zdCBwYXRoID0gL15odHRwcz86XFwvXFwvL2l1LnRlc3Qoc3JjKSA/IHNyYyA6IGAke0NETn0vJHtzcmN9YDtcbiAgICBsZXQgb2JqID0gZ2xvYmFsVGhpcztcbiAgICBmb3IgKGNvbnN0IHByb3Agb2YgZ2xvYmFsQ29uc3Quc3BsaXQoXCIuXCIpKSB7XG4gICAgICBvYmogPSBvYmo/Lltwcm9wXTtcbiAgICB9XG4gICAgaWYgKG9iaikge1xuICAgICAgcmVzb2x2ZSgpO1xuICAgIH0gZWxzZSBpZiAoYW1kICYmIHR5cGVvZiBkZWZpbmUgPT09IFwiZnVuY3Rpb25cIiAmJiBcImFtZFwiIGluIGRlZmluZSkge1xuICAgICAgY29uc3QgcmVxdWlyZWpzID0gZ2xvYmFsVGhpcy5yZXF1aXJlO1xuICAgICAgcmVxdWlyZWpzLmNvbmZpZyh7IHBhdGhzOiB7IFtnbG9iYWxDb25zdF06IHBhdGggfSB9KTtcbiAgICAgIHJlcXVpcmVqcyhbZ2xvYmFsQ29uc3RdLCAoZXhwb3J0cykgPT4ge1xuICAgICAgICBPYmplY3QuYXNzaWduKGdsb2JhbFRoaXMsIHsgW2dsb2JhbENvbnN0XTogZXhwb3J0cyB9KTtcbiAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHNjcmlwdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzY3JpcHRcIik7XG4gICAgICBzY3JpcHQuc3JjID0gcGF0aDtcbiAgICAgIHNjcmlwdC5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICAgIHJlc29sdmUoKTtcbiAgICAgIH07XG4gICAgICBkb2N1bWVudC5oZWFkLmFwcGVuZChzY3JpcHQpO1xuICAgIH1cbiAgfSk7XG4gIGxvYWRpbmcuc2V0KHNyYywgcHJvbWlzZSk7XG4gIHJldHVybiBwcm9taXNlO1xufTtcbnZhciBnZXRPYmplY3QgPSAoa2V5KSA9PiBKU09OLnBhcnNlKFN0cmluZyhsb2NhbFN0b3JhZ2UuZ2V0SXRlbShrZXkpKSk7XG52YXIgc2V0T2JqZWN0ID0gKGtleSwgdmFsdWUpID0+IHtcbiAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oa2V5LCBKU09OLnN0cmluZ2lmeSh2YWx1ZSkpO1xufTtcbnZhciBwYXJzZVZlcnNpb24gPSAodmVyc2lvbikgPT4gdmVyc2lvbi5zcGxpdChcIi5cIiwgMykubWFwKE51bWJlcik7XG52YXIgY29tcGFyZVZlcnNpb24gPSAodmVyc2lvbiwgYmFzZVZlcnNpb24pID0+IHtcbiAgY29uc3QgW21ham9yLCBtaW5vcl0gPSBwYXJzZVZlcnNpb24odmVyc2lvbiksIFtiYXNlTWFqb3IsIGJhc2VNaW5vcl0gPSBwYXJzZVZlcnNpb24oYmFzZVZlcnNpb24pO1xuICByZXR1cm4gbWFqb3IgPiBiYXNlTWFqb3IgfHwgbWFqb3IgPT09IGJhc2VNYWpvciAmJiBtaW5vciA+PSBiYXNlTWlub3I7XG59O1xudmFyIHNldEkxOE4gPSBhc3luYyAodXJsLCBjdXIsIGxhbmd1YWdlcywgYWNjZXB0YWJsZUxhbmdzLCBrZXksIGkxOG4gPSBnZXRPYmplY3Qoa2V5KSA/PyB7fSkgPT4ge1xuICBjb25zdCB7IHZlcnNpb24sIGxhbmcgfSA9IGkxOG4sIGxhbmdzID0gQXJyYXkuaXNBcnJheShsYW5ndWFnZXMpID8gbGFuZ3VhZ2VzIDogW2xhbmd1YWdlc107XG4gIGlmICh2ZXJzaW9uID09PSBjdXIgJiYgbGFuZ3MuaW5jbHVkZXMobGFuZykpIHtcbiAgICByZXR1cm4gaTE4bjtcbiAgfVxuICBmb3IgKGNvbnN0IGxhbmd1YWdlIG9mIGxhbmdzKSB7XG4gICAgY29uc3QgbCA9IGxhbmd1YWdlLnRvTG93ZXJDYXNlKCk7XG4gICAgaWYgKCFhY2NlcHRhYmxlTGFuZ3MuaW5jbHVkZXMobCkpIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goYCR7dXJsfS8ke2x9Lmpzb25gKTtcbiAgICAgIE9iamVjdC5hc3NpZ24oaTE4biwgYXdhaXQgcmVzLmpzb24oKSwgeyB2ZXJzaW9uOiBjdXIsIGxhbmc6IGxhbmd1YWdlIH0pO1xuICAgICAgc2V0T2JqZWN0KGtleSwgaTE4bik7XG4gICAgICByZXR1cm4gaTE4bjtcbiAgICB9IGNhdGNoIHtcbiAgICB9XG4gIH1cbiAgdGhyb3cgbmV3IEVycm9yKGBGYWlsZWQgdG8gZmV0Y2ggdGhlIGxvY2FsaXphdGlvbiBmb3IgJHtsYW5nc1swXX0uYCk7XG59O1xudmFyIGNvbmZpZ0xvYWRlZCA9IGZhbHNlO1xudmFyIGkxOG5Mb2FkZWQgPSBmYWxzZTtcbnZhciBnZXRXaWtpcGFyc2UgPSBhc3luYyAoZ2V0Q29uZmlnLCBsYW5ncywgY2RuKSA9PiB7XG4gIGNvbnN0IGRpciA9IFwiZXh0ZW5zaW9ucy9kaXN0XCI7XG4gIGxldCBzcmMgPSBjZG4gfHwgYG5wbS93aWtpcGFyc2VyLW5vZGUvJHtkaXJ9L2Jhc2UubWluLmpzYDtcbiAgaWYgKCFzcmMuZW5kc1dpdGgoXCIuanNcIikpIHtcbiAgICBzcmMgPSBgJHtzcmN9JHtzcmMuZW5kc1dpdGgoXCIvXCIpID8gXCJcIiA6IFwiL1wifSR7ZGlyfS9iYXNlLmpzYDtcbiAgfVxuICBhd2FpdCBsb2FkU2NyaXB0KHNyYywgXCJ3aWtpcGFyc2VcIik7XG4gIGF3YWl0IGxvYWRTY3JpcHQoYCR7d2lraXBhcnNlLkNETn0vJHtkaXJ9L2xzcC5qc2AsIFwid2lraXBhcnNlLkxhbmd1YWdlU2VydmljZVwiKTtcbiAgaWYgKCFjb25maWdMb2FkZWQgJiYgdHlwZW9mIGdldENvbmZpZyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgY29uZmlnTG9hZGVkID0gdHJ1ZTtcbiAgICB0cnkge1xuICAgICAgd2lraXBhcnNlLnNldENvbmZpZyhhd2FpdCBnZXRDb25maWcoKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgfVxuICB9XG4gIGlmICghaTE4bkxvYWRlZCAmJiBsYW5ncykge1xuICAgIGkxOG5Mb2FkZWQgPSB0cnVlO1xuICAgIGNvbnN0IGtleSA9IFwid2lraXBhcnNlLWkxOG5cIiwgeyB2ZXJzaW9uIH0gPSB3aWtpcGFyc2U7XG4gICAgdHJ5IHtcbiAgICAgIHdpa2lwYXJzZS5zZXRJMThOKGF3YWl0IHNldEkxOE4oYCR7d2lraXBhcnNlLkNETn0vaTE4bmAsIHZlcnNpb24sIGxhbmdzLCBkZWZpbmVfTEFOR1NfZGVmYXVsdCwga2V5KSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICBzZXRPYmplY3Qoa2V5LCB7IHZlcnNpb24sIGxhbmc6IFwiZW5cIiB9KTtcbiAgICB9XG4gIH1cbn07XG52YXIgbHNwcyA9IC8qIEBfX1BVUkVfXyAqLyBuZXcgV2Vha01hcCgpO1xudmFyIGdldExTUCA9IChvYmosIGluY2x1ZGUsIGdldENvbmZpZywgbGFuZykgPT4ge1xuICB2b2lkIGdldFdpa2lwYXJzZShnZXRDb25maWcsIGxhbmcpO1xuICBpZiAodHlwZW9mIHdpa2lwYXJzZSAhPT0gXCJvYmplY3RcIiB8fCAhd2lraXBhcnNlLkxhbmd1YWdlU2VydmljZSB8fCBsc3BzLmhhcyhvYmopKSB7XG4gICAgcmV0dXJuIGxzcHMuZ2V0KG9iaik7XG4gIH1cbiAgY29uc3QgbHNwID0gbmV3IHdpa2lwYXJzZS5MYW5ndWFnZVNlcnZpY2UoaW5jbHVkZSk7XG4gIGxzcHMuc2V0KG9iaiwgbHNwKTtcbiAgcmV0dXJuIGxzcDtcbn07XG5leHBvcnQge1xuICBDRE4sXG4gIGNvbXBhcmVWZXJzaW9uLFxuICBkZWNvZGVIVE1MLFxuICBnZXRMU1AsXG4gIGdldE9iamVjdCxcbiAgZ2V0V2lraXBhcnNlLFxuICBsb2FkU2NyaXB0LFxuICBub3JtYWxpemVUaXRsZSxcbiAgc2V0STE4TixcbiAgc2V0T2JqZWN0XG59O1xuIiwgIjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQge0NkeERpYWxvZ30gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuXHRvcGVuOiBib29sZWFuO1xuXHRtZXNzYWdlOiBzdHJpbmc7XG5cdHByaW1hcnlMYWJlbDogc3RyaW5nO1xuXHRkZWZhdWx0TGFiZWw6IHN0cmluZztcblx0b25Db25maXJtOiAoKSA9PiB2b2lkO1xuXHRvbkNhbmNlbDogKCkgPT4gdm9pZDtcbn0+KCk7XG5cbmNvbnN0IGVtaXQgPSBkZWZpbmVFbWl0czx7XG5cdCd1cGRhdGU6b3Blbic6IFt2YWx1ZTogYm9vbGVhbl07XG59PigpO1xuXG5jb25zdCBjbG9zZSA9ICgpOiB2b2lkID0+IHtcblx0ZW1pdCgndXBkYXRlOm9wZW4nLCBmYWxzZSk7XG59O1xuXG5jb25zdCBjb25maXJtID0gKCk6IHZvaWQgPT4ge1xuXHRjbG9zZSgpO1xuXHRwcm9wcy5vbkNvbmZpcm0oKTtcbn07XG5cbmNvbnN0IGNhbmNlbCA9ICgpOiB2b2lkID0+IHtcblx0Y2xvc2UoKTtcblx0cHJvcHMub25DYW5jZWwoKTtcbn07XG5cbmNvbnN0IGhhbmRsZU9wZW5DaGFuZ2UgPSAob3BlbjogYm9vbGVhbik6IHZvaWQgPT4ge1xuXHRlbWl0KCd1cGRhdGU6b3BlbicsIG9wZW4pO1xuXHRpZiAoIW9wZW4pIHtcblx0XHRwcm9wcy5vbkNhbmNlbCgpO1xuXHR9XG59O1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1kaWFsb2dcblx0XHQ6b3Blbj1cIm9wZW5cIlxuXHRcdDp0aXRsZT1cIm1lc3NhZ2VcIlxuXHRcdDpwcmltYXJ5LWFjdGlvbj1cIntsYWJlbDogcHJpbWFyeUxhYmVsLCBhY3Rpb25UeXBlOiAncHJvZ3Jlc3NpdmUnfVwiXG5cdFx0OmRlZmF1bHQtYWN0aW9uPVwie2xhYmVsOiBkZWZhdWx0TGFiZWx9XCJcblx0XHQ6dXNlLWNsb3NlLWJ1dHRvbj1cInRydWVcIlxuXHRcdEB1cGRhdGU6b3Blbj1cImhhbmRsZU9wZW5DaGFuZ2VcIlxuXHRcdEBwcmltYXJ5PVwiY29uZmlybVwiXG5cdFx0QGRlZmF1bHQ9XCJjYW5jZWxcIlxuXHQvPlxuPC90ZW1wbGF0ZT5cbiIsICJpbXBvcnQgeyBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlQmxvY2sgYXMgX2NyZWF0ZUJsb2NrIH0gZnJvbSBcInZ1ZVwiXG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RGlhbG9nXCJdLCB7XG4gICAgb3BlbjogJHByb3BzLm9wZW4sXG4gICAgdGl0bGU6ICRwcm9wcy5tZXNzYWdlLFxuICAgIFwicHJpbWFyeS1hY3Rpb25cIjoge2xhYmVsOiAkcHJvcHMucHJpbWFyeUxhYmVsLCBhY3Rpb25UeXBlOiAncHJvZ3Jlc3NpdmUnfSxcbiAgICBcImRlZmF1bHQtYWN0aW9uXCI6IHtsYWJlbDogJHByb3BzLmRlZmF1bHRMYWJlbH0sXG4gICAgXCJ1c2UtY2xvc2UtYnV0dG9uXCI6IHRydWUsXG4gICAgXCJvblVwZGF0ZTpvcGVuXCI6ICRzZXR1cC5oYW5kbGVPcGVuQ2hhbmdlLFxuICAgIG9uUHJpbWFyeTogJHNldHVwLmNvbmZpcm0sXG4gICAgb25EZWZhdWx0OiAkc2V0dXAuY2FuY2VsXG4gIH0sIG51bGwsIDggLyogUFJPUFMgKi8sIFtcIm9wZW5cIiwgXCJ0aXRsZVwiLCBcInByaW1hcnktYWN0aW9uXCIsIFwiZGVmYXVsdC1hY3Rpb25cIl0pKVxufSIsICJpbXBvcnQgc2NyaXB0IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcWXNBcmNoaXZlcy1HYWRnZXRzXFxcXHNyY1xcXFxXaWtpcGx1cy1oaWdobGlnaHRcXFxcbW9kdWxlc1xcXFxDb250ZW50TW9kZWxDb25maXJtLnZ1ZT90eXBlPXNjcmlwdFwiO2ltcG9ydCB7IHJlbmRlciB9IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcWXNBcmNoaXZlcy1HYWRnZXRzXFxcXHNyY1xcXFxXaWtpcGx1cy1oaWdobGlnaHRcXFxcbW9kdWxlc1xcXFxDb250ZW50TW9kZWxDb25maXJtLnZ1ZT90eXBlPXRlbXBsYXRlXCI7IHNjcmlwdC5yZW5kZXIgPSByZW5kZXI7c2NyaXB0Ll9fZmlsZSA9IFwic3JjXFxcXFdpa2lwbHVzLWhpZ2hsaWdodFxcXFxtb2R1bGVzXFxcXENvbnRlbnRNb2RlbENvbmZpcm0udnVlXCI7ZXhwb3J0IGRlZmF1bHQgc2NyaXB0OyIsICJpbXBvcnQge3R5cGUgQXBwIGFzIFZ1ZUFwcCwgY3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IENvbnRlbnRNb2RlbENvbmZpcm0gZnJvbSAnLi9Db250ZW50TW9kZWxDb25maXJtLnZ1ZSc7XG5cbi8qKlxuICogQXNrIHRoZSB1c2VyIHRvIGNob29zZSB0aGUgY29udGVudCBtb2RlbCBvZiB0aGUgcGFnZSBiZWluZyBlZGl0ZWQuXG4gKlxuICogUmVzb2x2ZXMgdG8gYHRydWVgIHdoZW4gdGhlIHByaW1hcnkgYWN0aW9uIChXaWtpdGV4dCkgaXMgY2hvc2VuLCBgZmFsc2VgIHdoZW5cbiAqIHRoZSBkZWZhdWx0IGFjdGlvbiAoV2lkZ2V0IC8gTHVhKSBpcyBjaG9zZW4gb3IgdGhlIGRpYWxvZyBpcyBjbG9zZWQuXG4gKlxuICogQHBhcmFtIG1lc3NhZ2UgVGhlIG1lc3NhZ2UgdG8gZGlzcGxheSBpbiB0aGUgZGlhbG9nXG4gKiBAcGFyYW0gcHJpbWFyeUxhYmVsIExhYmVsIG9mIHRoZSBwcmltYXJ5IChhY2NlcHQpIGFjdGlvblxuICogQHBhcmFtIGRlZmF1bHRMYWJlbCBMYWJlbCBvZiB0aGUgZGVmYXVsdCAocmVqZWN0KSBhY3Rpb25cbiAqIEByZXR1cm4ge1Byb21pc2U8Ym9vbGVhbj59XG4gKi9cbmNvbnN0IGNvbmZpcm1Db250ZW50TW9kZWwgPSAobWVzc2FnZTogc3RyaW5nLCBwcmltYXJ5TGFiZWw6IHN0cmluZywgZGVmYXVsdExhYmVsOiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4+ID0+XG5cdG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG5cdFx0Y29uc3Qgcm9vdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHRcdGRvY3VtZW50LmJvZHkuYXBwZW5kKHJvb3QpO1xuXG5cdFx0bGV0IHNldHRsZWQgPSBmYWxzZTtcblx0XHRjb25zdCBzZXR0bGUgPSAodmFsdWU6IGJvb2xlYW4pOiB2b2lkID0+IHtcblx0XHRcdGlmIChzZXR0bGVkKSB7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblx0XHRcdHNldHRsZWQgPSB0cnVlO1xuXHRcdFx0YXBwLnVubW91bnQoKTtcblx0XHRcdHJvb3QucmVtb3ZlKCk7XG5cdFx0XHRyZXNvbHZlKHZhbHVlKTtcblx0XHR9O1xuXG5cdFx0Y29uc3QgYXBwOiBWdWVBcHA8RWxlbWVudD4gPSBjcmVhdGVBcHAoQ29udGVudE1vZGVsQ29uZmlybSwge1xuXHRcdFx0b3BlbjogdHJ1ZSxcblx0XHRcdG1lc3NhZ2UsXG5cdFx0XHRwcmltYXJ5TGFiZWwsXG5cdFx0XHRkZWZhdWx0TGFiZWwsXG5cdFx0XHRvbkNvbmZpcm06ICgpOiB2b2lkID0+IHtcblx0XHRcdFx0c2V0dGxlKHRydWUpO1xuXHRcdFx0fSxcblx0XHRcdG9uQ2FuY2VsOiAoKTogdm9pZCA9PiB7XG5cdFx0XHRcdHNldHRsZShmYWxzZSk7XG5cdFx0XHR9LFxuXHRcdH0pO1xuXHRcdGFwcC5tb3VudChyb290KTtcblx0fSk7XG5cbmV4cG9ydCB7Y29uZmlybUNvbnRlbnRNb2RlbH07XG4iLCAiaW1wb3J0IHtjb25maXJtQ29udGVudE1vZGVsfSBmcm9tICcuL2NvbmZpcm1Db250ZW50TW9kZWwnO1xuaW1wb3J0IHtnZXRPYmplY3R9IGZyb20gJ0BiaHNkL2Jyb3dzZXInO1xuXG5jb25zdCB7d2dQYWdlTmFtZTogcGFnZSwgd2dOYW1lc3BhY2VOdW1iZXI6IG5zLCB3Z1BhZ2VDb250ZW50TW9kZWw6IGNvbnRlbnRtb2RlbH0gPSBtdy5jb25maWcuZ2V0KCk7XG5cbmNvbnN0IENPTlRFTlRNT0RFTFM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG5cdFx0d2lraXRleHQ6ICdtZWRpYXdpa2knLFxuXHR9LFxuXHRFWFRTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuXHRcdGNzczogJ2NzcycsXG5cdFx0anM6ICdqYXZhc2NyaXB0Jyxcblx0XHRqc29uOiAnanNvbicsXG5cdH0sXG5cdE5BTUVTUEFDRVM6IFJlY29yZDxudW1iZXIsIHN0cmluZz4gPSB7XG5cdFx0ODI4OiAnbHVhJyxcblx0XHQyNzQ6ICdodG1sJyxcblx0fTtcblxuLyoqXG4gKiDmo4Dmn6XpobXpnaLor63oqIDnsbvlnotcbiAqXG4gKiBAcGFyYW0gdmFsdWUg6aG16Z2i5YaF5a65XG4gKi9cbmNvbnN0IGdldFBhZ2VNb2RlID0gYXN5bmMgKHZhbHVlOiBzdHJpbmcpOiBQcm9taXNlPFtzdHJpbmcsIChudW1iZXIgfCB1bmRlZmluZWQpPywgKHN0cmluZyB8IHVuZGVmaW5lZCk/XT4gPT4ge1xuXHRsZXQgV2lraXBsdXNQYWdlcztcblx0aWYgKHR5cGVvZiBfV2lraXBsdXNQYWdlcyA9PT0gJ29iamVjdCcpIHtcblx0XHRXaWtpcGx1c1BhZ2VzID0gX1dpa2lwbHVzUGFnZXM7XG5cdH0gZWxzZSBpZiAodHlwZW9mIFBhZ2VzID09PSAnb2JqZWN0Jykge1xuXHRcdFdpa2lwbHVzUGFnZXMgPSBQYWdlcztcblx0fVxuXHRpZiAoV2lraXBsdXNQYWdlcykge1xuXHRcdGNvbnN0IHBhZ2VzID0gT2JqZWN0LnZhbHVlcyhXaWtpcGx1c1BhZ2VzKS5maWx0ZXIoKHtzZWN0aW9uQ2FjaGV9KSA9PiB7XG5cdFx0XHRyZXR1cm4gT2JqZWN0LnZhbHVlcyhzZWN0aW9uQ2FjaGUpLmluY2x1ZGVzKHZhbHVlKTtcblx0XHR9KTtcblx0XHRpZiAoXG5cdFx0XHRwYWdlcy5zb21lKCh7dGl0bGV9KSA9PiB7XG5cdFx0XHRcdHJldHVybiAhdGl0bGUuZW5kc1dpdGgoJy9kb2MnKTtcblx0XHRcdH0pXG5cdFx0KSB7XG5cdFx0XHRhd2FpdCBtdy5sb2FkZXIudXNpbmcoJ21lZGlhd2lraS5UaXRsZScpO1xuXHRcdH1cblx0XHRjb25zdCBtb2RlcyA9IG5ldyBTZXQoXG5cdFx0XHRwYWdlcy5tYXAoKHt0aXRsZX0pID0+IHtcblx0XHRcdFx0aWYgKHRpdGxlLmVuZHNXaXRoKCcvZG9jJykpIHtcblx0XHRcdFx0XHRyZXR1cm4gJ3RlbXBsYXRlJztcblx0XHRcdFx0fVxuXHRcdFx0XHRjb25zdCB0ID0gbmV3IG13LlRpdGxlKHRpdGxlKSxcblx0XHRcdFx0XHRuYW1lc3BhY2UgPSB0LmdldE5hbWVzcGFjZUlkKCk7XG5cdFx0XHRcdGlmIChuYW1lc3BhY2UgJSAyKSB7XG5cdFx0XHRcdFx0cmV0dXJuICdtZWRpYXdpa2knO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGNvbnN0IG1vZGUgPSBFWFRTW3QuZ2V0RXh0ZW5zaW9uKCk/LnRvTG93ZXJDYXNlKCkgPz8gJyddID8/IE5BTUVTUEFDRVNbbmFtZXNwYWNlXTtcblx0XHRcdFx0c3dpdGNoIChtb2RlKSB7XG5cdFx0XHRcdFx0Y2FzZSAnamF2YXNjcmlwdCc6XG5cdFx0XHRcdFx0XHRyZXR1cm4gbmFtZXNwYWNlID09PSA4IHx8IG5hbWVzcGFjZSA9PT0gMjMwMCA/ICdnYWRnZXQnIDogbW9kZTtcblx0XHRcdFx0XHRjYXNlICdjc3MnOlxuXHRcdFx0XHRcdFx0cmV0dXJuIG5hbWVzcGFjZSA9PT0gMiB8fCBuYW1lc3BhY2UgPT09IDggfHwgbmFtZXNwYWNlID09PSAyMzAwID8gbW9kZSA6ICdzYW5pdGl6ZWQtY3NzJztcblx0XHRcdFx0XHRjYXNlIHVuZGVmaW5lZDpcblx0XHRcdFx0XHRcdHJldHVybiBuYW1lc3BhY2UgPT09IDEwIHx8IG5hbWVzcGFjZSA9PT0gMiA/ICd0ZW1wbGF0ZScgOiAnbWVkaWF3aWtpJztcblx0XHRcdFx0XHRkZWZhdWx0OlxuXHRcdFx0XHRcdFx0cmV0dXJuIG1vZGU7XG5cdFx0XHRcdH1cblx0XHRcdH0pXG5cdFx0KTtcblx0XHRpZiAobW9kZXMuc2l6ZSA9PT0gMSkge1xuXHRcdFx0Y29uc3QgW21vZGVdID0gbW9kZXMsXG5cdFx0XHRcdHRpdGxlID0gcGFnZXMubGVuZ3RoID09PSAxID8gcGFnZXNbMF0hLnRpdGxlIDogdW5kZWZpbmVkO1xuXHRcdFx0aWYgKG1vZGUgPT09ICdnYWRnZXQnKSB7XG5cdFx0XHRcdHJldHVybiBbJ2phdmFzY3JpcHQnLCA4XTtcblx0XHRcdH1cblx0XHRcdHJldHVybiBtb2RlID09PSAndGVtcGxhdGUnID8gWydtZWRpYXdpa2knLCAxMCwgdGl0bGVdIDogW21vZGUhLCB1bmRlZmluZWQsIHRpdGxlXTtcblx0XHR9IGVsc2UgaWYgKG1vZGVzLnNpemUgPT09IDIpIHtcblx0XHRcdGlmIChtb2Rlcy5oYXMoJ2phdmFzY3JpcHQnKSAmJiBtb2Rlcy5oYXMoJ2dhZGdldCcpKSB7XG5cdFx0XHRcdHJldHVybiBbJ2phdmFzY3JpcHQnXTtcblx0XHRcdH0gZWxzZSBpZiAobW9kZXMuaGFzKCdtZWRpYXdpa2knKSAmJiBtb2Rlcy5oYXMoJ3RlbXBsYXRlJykpIHtcblx0XHRcdFx0cmV0dXJuIFsnbWVkaWF3aWtpJ107XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdGlmICgobnMgIT09IDI3NCAmJiBjb250ZW50bW9kZWwgIT09ICdTY3JpYnVudG8nKSB8fCBwYWdlLmVuZHNXaXRoKCcvZG9jJykpIHtcblx0XHRyZXR1cm4gW0NPTlRFTlRNT0RFTFNbY29udGVudG1vZGVsXSA/PyBjb250ZW50bW9kZWwsIGNvbnRlbnRtb2RlbCA9PT0gJ2phdmFzY3JpcHQnID8gbnMgOiB1bmRlZmluZWRdO1xuXHR9XG5cdGlmIChcblx0XHRhd2FpdCBjb25maXJtQ29udGVudE1vZGVsKG13Lm1lc3NhZ2UoJ2NtLW13LWNvbnRlbnRtb2RlbCcpLnBhcnNlKCksICdXaWtpdGV4dCcsIG5zID09PSAyNzQgPyAnV2lkZ2V0JyA6ICdMdWEnKVxuXHQpIHtcblx0XHRyZXR1cm4gWydtZWRpYXdpa2knXTtcblx0fVxuXHRyZXR1cm4gW25zID09PSAyNzQgPyAnaHRtbCcgOiAnbHVhJ107XG59O1xuXG5jb25zdCBzdWJtaXQgPSAvKiog5o+Q5Lqk57yW6L6RICovICgpOiB0cnVlID0+IHtcblx0XHRkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjV2lraXBsdXMtUXVpY2tlZGl0LVN1Ym1pdCcpIS5kaXNwYXRjaEV2ZW50KG5ldyBQb2ludGVyRXZlbnQoJ2NsaWNrJykpO1xuXHRcdHJldHVybiB0cnVlO1xuXHR9LFxuXHRzdWJtaXRNaW5vciA9IC8qKiDmj5DkuqTlsI/nvJbovpEgKi8gKCk6IHRydWUgPT4ge1xuXHRcdGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3I8SFRNTElucHV0RWxlbWVudD4oJyNXaWtpcGx1cy1RdWlja2VkaXQtTWlub3JFZGl0JykhLmNoZWNrZWQgPSB0cnVlO1xuXHRcdHJldHVybiBzdWJtaXQoKTtcblx0fSxcblx0ZXNjYXBlRWRpdCA9IC8qKiDmjInkuItFc2PplK7pgIDlh7rnvJbovpEgKi8gKCk6IGJvb2xlYW4gPT4ge1xuXHRcdGNvbnN0IHNldHRpbmdzOiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IG51bGwgPSBnZXRPYmplY3QoJ1dpa2lwbHVzX1NldHRpbmdzJyksXG5cdFx0XHRlc2NUb0V4aXRRdWlja0VkaXQgPSBzZXR0aW5ncyAmJiAoc2V0dGluZ3NbJ2VzY190b19leGl0X3F1aWNrZWRpdCddIHx8IHNldHRpbmdzWydlc2NUb0V4aXRRdWlja0VkaXQnXSk7XG5cdFx0aWYgKGVzY1RvRXhpdFF1aWNrRWRpdCA9PT0gdHJ1ZSB8fCBlc2NUb0V4aXRRdWlja0VkaXQgPT09ICd0cnVlJykge1xuXHRcdFx0ZG9jdW1lbnQucXVlcnlTZWxlY3RvcignI1dpa2lwbHVzLVF1aWNrZWRpdC1CYWNrJykhLmRpc3BhdGNoRXZlbnQobmV3IFBvaW50ZXJFdmVudCgnY2xpY2snKSk7XG5cdFx0XHRyZXR1cm4gdHJ1ZTtcblx0XHR9XG5cdFx0cmV0dXJuIGZhbHNlO1xuXHR9O1xuXG4vKipcbiAqIOa4suafk+e8lui+keWZqFxuICpcbiAqIEBwYXJhbSB0YXJnZXQg55uu5qCH57yW6L6R5qGGXG4gKiBAcGFyYW0gc2V0dGluZyDmmK/lkKbmmK9XaWtpcGx1c+iuvue9ru+8iOS9v+eUqGpzb27or63ms5XvvIlcbiAqL1xuZXhwb3J0IGNvbnN0IHJlbmRlckVkaXRvciA9IGFzeW5jICh0YXJnZXQ6IEhUTUxUZXh0QXJlYUVsZW1lbnQsIHNldHRpbmc6IGJvb2xlYW4pOiBQcm9taXNlPHZvaWQ+ID0+IHtcblx0Y29uc3QgY20gPSBhd2FpdCBDb2RlTWlycm9yNi5mcm9tVGV4dEFyZWEoXG5cdFx0dGFyZ2V0LFxuXHRcdC4uLihzZXR0aW5nID8gKFsnanNvbiddIHNhdGlzZmllcyBbc3RyaW5nXSkgOiBhd2FpdCBnZXRQYWdlTW9kZSh0YXJnZXQudmFsdWUpKVxuXHQpO1xuXHQoY20udmlldz8uZG9tID8/IGNtLmVkaXRvciEuZ2V0RG9tTm9kZSgpISkuaWQgPSAnV2lraXBsdXMtQ29kZU1pcnJvcic7XG5cblx0aWYgKCFzZXR0aW5nKSB7XG5cdFx0Ly8g5pmu6YCaV2lraXBsdXPnvJbovpHljLpcblx0XHRpZiAoY20uZWRpdG9yKSB7XG5cdFx0XHRjbS5lZGl0b3IuYWRkQ29tbWFuZChtb25hY28uS2V5TW9kLkN0cmxDbWQgfCBtb25hY28uS2V5Q29kZS5LZXlTLCBzdWJtaXQpO1xuXHRcdFx0Y20uZWRpdG9yLmFkZENvbW1hbmQobW9uYWNvLktleU1vZC5DdHJsQ21kIHwgbW9uYWNvLktleU1vZC5TaGlmdCB8IG1vbmFjby5LZXlDb2RlLktleVMsIHN1Ym1pdE1pbm9yKTtcblxuXHRcdFx0Y20uZWRpdG9yLmFkZENvbW1hbmQobW9uYWNvLktleUNvZGUuRXNjYXBlLCBlc2NhcGVFZGl0KTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0Y20uZXh0cmFLZXlzKFtcblx0XHRcdFx0e2tleTogJ01vZC1TJywgcnVuOiBzdWJtaXR9LFxuXHRcdFx0XHR7a2V5OiAnU2hpZnQtTW9kLVMnLCBydW46IHN1Ym1pdE1pbm9yfSxcblx0XHRcdFx0e2tleTogJ0VzYycsIHJ1bjogZXNjYXBlRWRpdH0sXG5cdFx0XHRdKTtcblx0XHR9XG5cdH1cblxuXHRjb25zdCBqdW1wID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcjxIVE1MQW5jaG9yRWxlbWVudD4oJyNXaWtpcGx1cy1RdWlja2VkaXQtSnVtcCA+IGEnKTtcblx0aWYgKGp1bXApIHtcblx0XHRqdW1wLmhyZWYgPSAnI1dpa2lwbHVzLUNvZGVNaXJyb3InO1xuXHR9XG59O1xuIiwgIi8qKiFcbiAqIEBuYW1lIFdpa2lwbHVzLWhpZ2hsaWdodCBXaWtpcGx1c+e8lui+keWZqOeahENvZGVNaXJyb3Lor63ms5Xpq5jkuq7mianlsZVcbiAqIEBhdXRob3IgQmhzZCA8aHR0cHM6Ly9naXRodWIuY29tL2Joc2QtaGFycnk+XG4gKiBAbGljZW5zZSBHUEwtMy4wXG4gKi9cbmltcG9ydCAnLi9zdHlsZS5sZXNzJztcbmltcG9ydCB7Q0ROfSBmcm9tICdAYmhzZC9icm93c2VyJztcbmltcG9ydCB7cmVuZGVyRWRpdG9yfSBmcm9tICcuL2NvcmUnO1xuXG5kZWNsYXJlIG5hbWVzcGFjZSBtZWRpYVdpa2kubGlicyB7XG5cdGxldCB3cGhsOiB7dmVyc2lvbj86IHN0cmluZzsgY21WZXJzaW9uPzogc3RyaW5nOyBtb25hY29WZXJzaW9uPzogc3RyaW5nOyBDRE4/OiBzdHJpbmd9IHwgdW5kZWZpbmVkO1xufVxuXG4oYXN5bmMgKCkgPT4ge1xuXHRpZiAoIW13LmNvbmZpZy5nZXQoJ3dnSXNBcnRpY2xlJykgfHwgbXcuY29uZmlnLmdldCgnd2dBY3Rpb24nKSAhPT0gJ3ZpZXcnKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cdGNvbnN0IHtsaWJzfSA9IG1lZGlhV2lraSxcblx0XHR7d3BobH0gPSBsaWJzO1xuXHRpZiAoIXdwaGw/LnZlcnNpb24pIHtcblx0XHRjb25zdCB2ZXJzaW9uID0gJzMuMy4xJztcblx0XHRsaWJzLndwaGwgPSB7dmVyc2lvbiwgLi4ud3BobH07IC8vIOW8gOWni+WKoOi9vVxuXG5cdFx0Ly8g6Lev5b6EXG5cdFx0Y29uc3QgTVdfQ0ROID0gYG5wbS9AYmhzZC9jb2RlbWlycm9yLW1lZGlhd2lraUAke2xpYnMud3BobC5jbVZlcnNpb24gPz8gJ2xhdGVzdCd9L2Rpc3Qvd2lraS5taW4uanNgO1xuXG5cdFx0aWYgKHR5cGVvZiBDb2RlTWlycm9yNiAhPT0gJ2Z1bmN0aW9uJykge1xuXHRcdFx0YXdhaXQgJC5hamF4KGAke3dwaGw/LkNETiB8fCBDRE59LyR7TVdfQ0ROfWAsIHtkYXRhVHlwZTogJ3NjcmlwdCcsIGNhY2hlOiB0cnVlfSk7XG5cdFx0fVxuXHRcdE9iamVjdC5hc3NpZ24oQ29kZU1pcnJvcjYhLCB7XG5cdFx0XHRDRE46IHdwaGw/LkNETixcblx0XHRcdG1vbmFjb1ZlcnNpb246IHdwaGw/Lm1vbmFjb1ZlcnNpb24sXG5cdFx0fSk7XG5cblx0XHQvLyDnm5Hop4YgV2lraXBsdXMg57yW6L6R5qGGXG5cdFx0Y29uc3Qgb2JzZXJ2ZXIgPSBuZXcgTXV0YXRpb25PYnNlcnZlcigocmVjb3JkcykgPT4ge1xuXHRcdFx0Y29uc3Qgc2VsZWN0b3IgPSAnI1dpa2lwbHVzLVF1aWNrZWRpdCwgI1dpa2lwbHVzLVNldHRpbmctSW5wdXQnLFxuXHRcdFx0XHRbYWRkZWRdID0gJChcblx0XHRcdFx0XHRyZWNvcmRzLmZsYXRNYXAoKHthZGRlZE5vZGVzfSkgPT4ge1xuXHRcdFx0XHRcdFx0cmV0dXJuIFsuLi5hZGRlZE5vZGVzXTtcblx0XHRcdFx0XHR9KVxuXHRcdFx0XHQpLmZpbmQ8SFRNTFRleHRBcmVhRWxlbWVudD4oc2VsZWN0b3IpO1xuXHRcdFx0aWYgKGFkZGVkKSB7XG5cdFx0XHRcdHZvaWQgcmVuZGVyRWRpdG9yKGFkZGVkLCBhZGRlZC5pZCA9PT0gJ1dpa2lwbHVzLVNldHRpbmctSW5wdXQnKTtcblx0XHRcdH1cblx0XHRcdGNvbnN0IFtyZW1vdmVkXSA9ICQoXG5cdFx0XHRcdFx0cmVjb3Jkcy5mbGF0TWFwKCh7cmVtb3ZlZE5vZGVzfSkgPT4ge1xuXHRcdFx0XHRcdFx0cmV0dXJuIFsuLi5yZW1vdmVkTm9kZXNdO1xuXHRcdFx0XHRcdH0pXG5cdFx0XHRcdCkuZmluZDxIVE1MVGV4dEFyZWFFbGVtZW50PihzZWxlY3RvciksXG5cdFx0XHRcdGNtID0gQ29kZU1pcnJvcjYuaW5zdGFuY2VzPy5nZXQocmVtb3ZlZCEpO1xuXHRcdFx0aWYgKHR5cGVvZiBjbT8uZGVzdHJveSA9PT0gJ2Z1bmN0aW9uJykge1xuXHRcdFx0XHRjbS5kZXN0cm95KCk7XG5cdFx0XHR9XG5cdFx0fSk7XG5cdFx0b2JzZXJ2ZXIub2JzZXJ2ZShkb2N1bWVudC5ib2R5LCB7Y2hpbGRMaXN0OiB0cnVlfSk7XG5cdH1cbn0pKCk7XG5cbmV4cG9ydCB7fTtcbiIsICJpbXBvcnQge2NoZWNrRGVwZW5kZW5jaWVzfSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuXG4oZnVuY3Rpb24gV2lraXBsdXNIaWdobGlnaHQoKSB7XG5cdGNvbnN0IHt3Z0FjdGlvbiwgd2dJc0FydGljbGV9ID0gbXcuY29uZmlnLmdldCgpO1xuXHRpZiAod2dBY3Rpb24gIT09ICd2aWV3JyB8fCAhd2dJc0FydGljbGUpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRpZiAoJ29udG91Y2hzdGFydCcgaW4gZG9jdW1lbnQpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCBsb2FkZXIgPSBhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdFx0YXdhaXQgY2hlY2tEZXBlbmRlbmNpZXMoJ1dpa2lwbHVzJyk7XG5cblx0XHRjb25zdCB7J3Zpc3VhbGVkaXRvci1lbmFibGUnOiBpc1ZlRW5hYmxlfSA9IG13LnVzZXIub3B0aW9ucy5nZXQoKSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcblxuXHRcdC8qIHNlZSA8aHR0cHM6Ly9naXRodWIuY29tL1dpa2lwbHVzL1dpa2lwbHVzL2lzc3Vlcy82NT4gKi9cblx0XHRpZiAoaXNWZUVuYWJsZSkge1xuXHRcdFx0YXdhaXQgbXcubG9hZGVyLnVzaW5nKCdleHQudmlzdWFsRWRpdG9yLmNvcmUnKTtcblx0XHR9XG5cblx0XHRhd2FpdCBpbXBvcnQoJy4vbW9kdWxlcy9tYWluJyk7XG5cdH07XG5cblx0dm9pZCBsb2FkZXIoKTtcbn0pKCk7XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEsYUFBQUMsTUFBQTtFQUFBLDhDQUFBO0VBQUE7QUFBQSxDQUFBO0FDQUEsSUFPSUM7QUFQSixJQWlESUM7QUFqREosSUFBQUMsWUFBQUgsTUFBQTtFQUFBLG9GQUFBO0FBT0lDLFVBQU07QUEwQ05DLGdCQUFhRSxTQUFRQyxLQUFLQyxNQUFNQyxPQUFPQyxhQUFhQyxRQUFRTCxHQUFHLENBQUMsQ0FBQztFQUFBO0FBQUEsQ0FBQTs7SUNoRHJFTTtJQUFBQzs7OztBQUFBRCxtQkFBd0JFLFFBQUEsa0JBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRXhCLGNBQU1DLFFBQVFDO0FBU2QsY0FBTUMsT0FBT0M7QUFJYixjQUFNQyxRQUFRQSxNQUFZO0FBQ3pCRixlQUFLLGVBQWUsS0FBSztRQUMxQjtBQUVBLGNBQU1HLFVBQVVBLE1BQVk7QUFDM0JELGdCQUFNO0FBQ05KLGdCQUFNTSxVQUFVO1FBQ2pCO0FBRUEsY0FBTUMsU0FBU0EsTUFBWTtBQUMxQkgsZ0JBQU07QUFDTkosZ0JBQU1RLFNBQVM7UUFDaEI7QUFFQSxjQUFNQyxtQkFBb0JDLFVBQXdCO0FBQ2pEUixlQUFLLGVBQWVRLElBQUk7QUFDeEIsY0FBSSxDQUFDQSxNQUFNO0FBQ1ZWLGtCQUFNUSxTQUFTO1VBQ2hCO1FBQ0Q7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2pDTyxTQUFTRyxPQUFPQyxNQUFNQyxRQUFRQyxRQUFRQyxRQUFRQyxPQUFPQyxVQUFVO0FBQ3BFLFVBQUEsR0FBUUMsWUFBQUMsV0FBVyxJQUFBLEdBQUdELFlBQUFFLGFBQWFMLE9BQU8sV0FBVyxHQUFHO0lBQ3RETCxNQUFNSSxPQUFPSjtJQUNiVyxPQUFPUCxPQUFPUTtJQUNkLGtCQUFrQjtNQUFDQyxPQUFPVCxPQUFPVTtNQUFjQyxZQUFZO0lBQWE7SUFDeEUsa0JBQWtCO01BQUNGLE9BQU9ULE9BQU9ZO0lBQVk7SUFDN0Msb0JBQW9CO0lBQ3BCLGlCQUFpQlgsT0FBT047SUFDeEJrQixXQUFXWixPQUFPVjtJQUNsQnVCLFdBQVdiLE9BQU9SO0VBQ3BCLEdBQUcsTUFBTSxHQUFlLENBQUMsUUFBUSxTQUFTLGtCQUFrQixnQkFBZ0IsQ0FBQztBQUMvRTtBQWJBLElBQUFXO0FBQUEsSUFBQVcsNEJBQUExQyxNQUFBO0VBQUEseUhBQUE7QUFBQStCLGtCQUFxRW5CLFFBQUEsS0FBQTtFQUFBO0FBQUEsQ0FBQTs7QUNBckUsSUFBdVcrQjtBQUF2VyxJQUFBQyw0QkFBQTVDLE1BQUE7RUFBQSwyREFBQTtBQUFBNkMsNkJBQUE7QUFBMkhILDhCQUFBO0FBQWtJL0IsZ0NBQU9hLFNBQVNBO0FBQU9iLGdDQUFPbUMsU0FBUztBQUFtRUgsbUNBQVFoQztFQUFBO0FBQUEsQ0FBQTs7QUNBL1csSUFBQW9DO0FBQUEsSUFjTUM7QUFkTixJQUFBQywyQkFBQWpELE1BQUE7RUFBQSwwREFBQTtBQUFBO0FBQUErQyxrQkFBNENuQyxRQUFBLEtBQUE7QUFDNUNnQyw4QkFBQTtBQWFNSSwwQkFBc0JBLENBQUNiLFNBQWlCRSxjQUFzQkUsaUJBQ25FLElBQUlXLFFBQVNDLGFBQVk7QUFDeEIsWUFBTUMsT0FBT0MsU0FBU0MsY0FBYyxLQUFLO0FBQ3pDRCxlQUFTRSxLQUFLQyxPQUFPSixJQUFJO0FBRXpCLFVBQUlLLFVBQVU7QUFDZCxZQUFNQyxTQUFVQyxXQUF5QjtBQUN4QyxZQUFJRixTQUFTO0FBQ1o7UUFDRDtBQUNBQSxrQkFBVTtBQUNWRyxZQUFJQyxRQUFRO0FBQ1pULGFBQUtVLE9BQU87QUFDWlgsZ0JBQVFRLEtBQUs7TUFDZDtBQUVBLFlBQU1DLE9BQUEsR0FBdUJiLFlBQUFnQixXQUFVcEIsOEJBQXFCO1FBQzNEcEIsTUFBTTtRQUNOWTtRQUNBRTtRQUNBRTtRQUNBcEIsV0FBV0EsTUFBWTtBQUN0QnVDLGlCQUFPLElBQUk7UUFDWjtRQUNBckMsVUFBVUEsTUFBWTtBQUNyQnFDLGlCQUFPLEtBQUs7UUFDYjtNQUNELENBQUM7QUFDREUsVUFBSUksTUFBTVosSUFBSTtJQUNmLENBQUM7RUFBQTtBQUFBLENBQUE7O0FDM0NGLElBR21CYTtBQUhuQixJQUc0Q0M7QUFINUMsSUFHb0VDO0FBSHBFLElBS01DO0FBTE4sSUFRQ0M7QUFSRCxJQWFDQztBQWJELElBdUJNQztBQXZCTixJQTBGTUM7QUExRk4sSUE4RkNDO0FBOUZELElBa0dDQztBQWxHRCxJQWtIYUM7QUFsSGIsSUFBQUMsWUFBQTVFLE1BQUE7RUFBQSwyQ0FBQTtBQUFBO0FBQUFpRCw2QkFBQTtBQUNBOUMsY0FBQTtBQUVBLEtBQU07TUFBQzBFLFlBQVlaO01BQU1hLG1CQUFtQlo7TUFBSWEsb0JBQW9CWjtJQUFBLElBQWdCYSxHQUFHQyxPQUFPQyxJQUFJO0FBRTVGZCxvQkFBd0M7TUFDNUNlLFVBQVU7SUFDWDtBQUNBZCxXQUErQjtNQUM5QmUsS0FBSztNQUNMQyxJQUFJO01BQ0pDLE1BQU07SUFDUDtBQUNBaEIsaUJBQXFDO01BQ3BDLEtBQUs7TUFDTCxLQUFLO0lBQ047QUFPS0Msa0JBQUEsNEJBQUE7QUFBQSxVQUFBZ0IsT0FBQUMsa0JBQWMsV0FBTzdCLE9BQW1GO0FBQzdHLFlBQUk4QjtBQUNKLFlBQUksT0FBT0MsbUJBQW1CLFVBQVU7QUFDdkNELDBCQUFnQkM7UUFDakIsV0FBVyxPQUFPQyxVQUFVLFVBQVU7QUFDckNGLDBCQUFnQkU7UUFDakI7QUFDQSxZQUFJRixlQUFlO0FBQ2xCLGdCQUFNRyxRQUFRQyxPQUFPQyxPQUFPTCxhQUFhLEVBQUVNLE9BQU8sQ0FBQztZQUFDQztVQUFZLE1BQU07QUFDckUsbUJBQU9ILE9BQU9DLE9BQU9FLFlBQVksRUFBRUMsU0FBU3RDLEtBQUs7VUFDbEQsQ0FBQztBQUNELGNBQ0NpQyxNQUFNTSxLQUFLLENBQUM7WUFBQ2hFO1VBQUssTUFBTTtBQUN2QixtQkFBTyxDQUFDQSxNQUFNaUUsU0FBUyxNQUFNO1VBQzlCLENBQUMsR0FDQTtBQUNELGtCQUFNbkIsR0FBR29CLE9BQU9DLE1BQU0saUJBQWlCO1VBQ3hDO0FBQ0EsZ0JBQU1DLFFBQVEsSUFBSUMsSUFDakJYLE1BQU1ZLElBQUksQ0FBQztZQUFDdEU7VUFBSyxNQUFNO0FBQUEsZ0JBQUF1RSxPQUFBQyx1QkFBQUM7QUFDdEIsZ0JBQUl6RSxNQUFNaUUsU0FBUyxNQUFNLEdBQUc7QUFDM0IscUJBQU87WUFDUjtBQUNBLGtCQUFNUyxJQUFJLElBQUk1QixHQUFHNkIsTUFBTTNFLEtBQUssR0FDM0I0RSxZQUFZRixFQUFFRyxlQUFlO0FBQzlCLGdCQUFJRCxZQUFZLEdBQUc7QUFDbEIscUJBQU87WUFDUjtBQUNBLGtCQUFNRSxRQUFBUCxRQUFPcEMsTUFBQXFDLHlCQUFBQyxrQkFBS0MsRUFBRUssYUFBYSxPQUFBLFFBQUFOLG9CQUFBLFNBQUEsU0FBZkEsZ0JBQWtCTyxZQUFZLE9BQUEsUUFBQVIsMEJBQUEsU0FBQUEsd0JBQUssRUFBRSxPQUFBLFFBQUFELFVBQUEsU0FBQUEsUUFBS25DLFdBQVd3QyxTQUFTO0FBQ2hGLG9CQUFRRSxNQUFBO2NBQ1AsS0FBSztBQUNKLHVCQUFPRixjQUFjLEtBQUtBLGNBQWMsT0FBTyxXQUFXRTtjQUMzRCxLQUFLO0FBQ0osdUJBQU9GLGNBQWMsS0FBS0EsY0FBYyxLQUFLQSxjQUFjLE9BQU9FLE9BQU87Y0FDMUUsS0FBSztBQUNKLHVCQUFPRixjQUFjLE1BQU1BLGNBQWMsSUFBSSxhQUFhO2NBQzNEO0FBQ0MsdUJBQU9FO1lBQ1Q7VUFDRCxDQUFDLENBQ0Y7QUFDQSxjQUFJVixNQUFNYSxTQUFTLEdBQUc7QUFDckIsa0JBQU0sQ0FBQ0gsSUFBSSxJQUFJVixPQUNkcEUsUUFBUTBELE1BQU13QixXQUFXLElBQUl4QixNQUFNLENBQUMsRUFBRzFELFFBQVE7QUFDaEQsZ0JBQUk4RSxTQUFTLFVBQVU7QUFDdEIscUJBQU8sQ0FBQyxjQUFjLENBQUM7WUFDeEI7QUFDQSxtQkFBT0EsU0FBUyxhQUFhLENBQUMsYUFBYSxJQUFJOUUsS0FBSyxJQUFJLENBQUM4RSxNQUFPLFFBQVc5RSxLQUFLO1VBQ2pGLFdBQVdvRSxNQUFNYSxTQUFTLEdBQUc7QUFDNUIsZ0JBQUliLE1BQU1lLElBQUksWUFBWSxLQUFLZixNQUFNZSxJQUFJLFFBQVEsR0FBRztBQUNuRCxxQkFBTyxDQUFDLFlBQVk7WUFDckIsV0FBV2YsTUFBTWUsSUFBSSxXQUFXLEtBQUtmLE1BQU1lLElBQUksVUFBVSxHQUFHO0FBQzNELHFCQUFPLENBQUMsV0FBVztZQUNwQjtVQUNEO1FBQ0Q7QUFDQSxZQUFLbkQsT0FBTyxPQUFPQyxpQkFBaUIsZUFBZ0JGLEtBQUtrQyxTQUFTLE1BQU0sR0FBRztBQUFBLGNBQUFtQjtBQUMxRSxpQkFBTyxFQUFBQSx3QkFBQ2xELGNBQWNELFlBQVksT0FBQSxRQUFBbUQsMEJBQUEsU0FBQUEsd0JBQUtuRCxjQUFjQSxpQkFBaUIsZUFBZUQsS0FBSyxNQUFTO1FBQ3BHO0FBQ0EsWUFBQSxNQUNPbEIsb0JBQW9CZ0MsR0FBRzdDLFFBQVEsb0JBQW9CLEVBQUU3QixNQUFNLEdBQUcsWUFBWTRELE9BQU8sTUFBTSxXQUFXLEtBQUssR0FDNUc7QUFDRCxpQkFBTyxDQUFDLFdBQVc7UUFDcEI7QUFDQSxlQUFPLENBQUNBLE9BQU8sTUFBTSxTQUFTLEtBQUs7TUFDcEMsQ0FBQTtBQUFBLGFBQUEsU0FqRU1LLGFBQUFnRCxJQUFBO0FBQUEsZUFBQWhDLEtBQUFpQyxNQUFBLE1BQUFDLFNBQUE7TUFBQTtJQUFBLEdBQUE7QUFtRUFqRDtJQUFxQkEsTUFBWTtBQUNyQ25CLGVBQVNxRSxjQUFjLDRCQUE0QixFQUFHQyxjQUFjLElBQUlDLGFBQWEsT0FBTyxDQUFDO0FBQzdGLGFBQU87SUFDUjtBQUNBbkQ7SUFBMkJBLE1BQVk7QUFDdENwQixlQUFTcUUsY0FBZ0MsK0JBQStCLEVBQUdHLFVBQVU7QUFDckYsYUFBT3JELE9BQU87SUFDZjtBQUNBRTtJQUErQkEsTUFBZTtBQUM3QyxZQUFNb0QsV0FBMkM1SCxVQUFVLG1CQUFtQixHQUM3RTZILHFCQUFxQkQsYUFBYUEsU0FBUyx1QkFBdUIsS0FBS0EsU0FBUyxvQkFBb0I7QUFDckcsVUFBSUMsdUJBQXVCLFFBQVFBLHVCQUF1QixRQUFRO0FBQ2pFMUUsaUJBQVNxRSxjQUFjLDBCQUEwQixFQUFHQyxjQUFjLElBQUlDLGFBQWEsT0FBTyxDQUFDO0FBQzNGLGVBQU87TUFDUjtBQUNBLGFBQU87SUFDUjtBQVFZakQsbUJBQUEsNEJBQUE7QUFBQSxVQUFBcUQsUUFBQXhDLGtCQUFlLFdBQU95QyxRQUE2QkMsU0FBb0M7QUFBQSxZQUFBQyxjQUFBQztBQUNuRyxjQUFNQyxLQUFBLE1BQVdDLFlBQVlDLGFBQzVCTixRQUNBLEdBQUlDLFVBQVcsQ0FBQyxNQUFNLElBQUEsTUFBOEIzRCxZQUFZMEQsT0FBT3RFLEtBQUssQ0FDN0U7QUFDQSxVQUFBd0UsZ0JBQUFDLFdBQUNDLEdBQUdHLFVBQUEsUUFBQUosYUFBQSxTQUFBLFNBQUhBLFNBQVNLLFNBQUEsUUFBQU4saUJBQUEsU0FBQUEsZUFBT0UsR0FBR0ssT0FBUUMsV0FBVyxHQUFJQyxLQUFLO0FBRWhELFlBQUksQ0FBQ1YsU0FBUztBQUViLGNBQUlHLEdBQUdLLFFBQVE7QUFDZEwsZUFBR0ssT0FBT0csV0FBV0MsT0FBT0MsT0FBT0MsVUFBVUYsT0FBT0csUUFBUUMsTUFBTTFFLE1BQU07QUFDeEU2RCxlQUFHSyxPQUFPRyxXQUFXQyxPQUFPQyxPQUFPQyxVQUFVRixPQUFPQyxPQUFPSSxRQUFRTCxPQUFPRyxRQUFRQyxNQUFNekUsV0FBVztBQUVuRzRELGVBQUdLLE9BQU9HLFdBQVdDLE9BQU9HLFFBQVFHLFFBQVExRSxVQUFVO1VBQ3ZELE9BQU87QUFDTjJELGVBQUdnQixVQUFVLENBQ1o7Y0FBQ2pKLEtBQUs7Y0FBU2tKLEtBQUs5RTtZQUFNLEdBQzFCO2NBQUNwRSxLQUFLO2NBQWVrSixLQUFLN0U7WUFBVyxHQUNyQztjQUFDckUsS0FBSztjQUFPa0osS0FBSzVFO1lBQVUsQ0FBQSxDQUM1QjtVQUNGO1FBQ0Q7QUFFQSxjQUFNNkUsT0FBT2xHLFNBQVNxRSxjQUFpQyw4QkFBOEI7QUFDckYsWUFBSTZCLE1BQU07QUFDVEEsZUFBS0MsT0FBTztRQUNiO01BQ0QsQ0FBQTtBQUFBLGFBQUEsU0EzQmE3RSxjQUFBOEUsS0FBQUMsS0FBQTtBQUFBLGVBQUExQixNQUFBUixNQUFBLE1BQUFDLFNBQUE7TUFBQTtJQUFBLEdBQUE7RUEyQmI7QUFBQSxDQUFBOztBQzdJQSxJQUFBa0MsZUFBQSxDQUFBO0FBQUEsSUFBQUMsWUFBQTVKLE1BQUE7RUFBQSwyQ0FBQTtBQUFBO0FBS0FELGVBQUE7QUFDQUksY0FBQTtBQUNBeUUsY0FBQTtJQVBBOzs7OztBQWFBWSxzQkFBQyxhQUFZO0FBQ1osVUFBSSxDQUFDUixHQUFHQyxPQUFPQyxJQUFJLGFBQWEsS0FBS0YsR0FBR0MsT0FBT0MsSUFBSSxVQUFVLE1BQU0sUUFBUTtBQUMxRTtNQUNEO0FBQ0EsWUFBTTtRQUFDMkU7TUFBSSxJQUFJQyxXQUNkO1FBQUNDO01BQUksSUFBSUY7QUFDVixVQUFJLEVBQUNFLFNBQUEsUUFBQUEsU0FBQSxVQUFBQSxLQUFNQyxVQUFTO0FBQUEsWUFBQUM7QUFDbkIsY0FBTUQsVUFBVTtBQUNoQkgsYUFBS0UsT0FBTztVQUFDQztVQUFTLEdBQUdEO1FBQUk7QUFHN0IsY0FBTUcsU0FBQSxrQ0FBQUMsUUFBQUYsdUJBQTJDSixLQUFLRSxLQUFLSyxlQUFBLFFBQUFILHlCQUFBLFNBQUFBLHVCQUFhLFVBQVEsbUJBQUE7QUFFaEYsWUFBSSxPQUFPM0IsZ0JBQWdCLFlBQVk7QUFDdEMsZ0JBQU0rQixFQUFFQyxLQUFBLEdBQUFILFFBQVFKLFNBQUEsUUFBQUEsU0FBQSxTQUFBLFNBQUFBLEtBQU05SixRQUFPQSxLQUFHLEdBQUEsRUFBQWtLLE9BQUlELE1BQU0sR0FBSTtZQUFDSyxVQUFVO1lBQVVDLE9BQU87VUFBSSxDQUFDO1FBQ2hGO0FBQ0EzRSxlQUFPNEUsT0FBT25DLGFBQWM7VUFDM0JySSxLQUFLOEosU0FBQSxRQUFBQSxTQUFBLFNBQUEsU0FBQUEsS0FBTTlKO1VBQ1h5SyxlQUFlWCxTQUFBLFFBQUFBLFNBQUEsU0FBQSxTQUFBQSxLQUFNVztRQUN0QixDQUFDO0FBR0QsY0FBTUMsV0FBVyxJQUFJQyxpQkFBa0JDLGFBQVk7QUFBQSxjQUFBQztBQUNsRCxnQkFBTUMsV0FBVyxnREFDaEIsQ0FBQ0MsS0FBSyxJQUFJWCxFQUNUUSxRQUFRSSxRQUFRLENBQUM7WUFBQ0M7VUFBVSxNQUFNO0FBQ2pDLG1CQUFPLENBQUMsR0FBR0EsVUFBVTtVQUN0QixDQUFDLENBQ0YsRUFBRUMsS0FBMEJKLFFBQVE7QUFDckMsY0FBSUMsT0FBTztBQUNWLGlCQUFLckcsYUFBYXFHLE9BQU9BLE1BQU1wQyxPQUFPLHdCQUF3QjtVQUMvRDtBQUNBLGdCQUFNLENBQUN3QyxPQUFPLElBQUlmLEVBQ2hCUSxRQUFRSSxRQUFRLENBQUM7WUFBQ0k7VUFBWSxNQUFNO0FBQ25DLG1CQUFPLENBQUMsR0FBR0EsWUFBWTtVQUN4QixDQUFDLENBQ0YsRUFBRUYsS0FBMEJKLFFBQVEsR0FDcEMxQyxNQUFBeUMsd0JBQUt4QyxZQUFZZ0QsZUFBQSxRQUFBUiwwQkFBQSxTQUFBLFNBQVpBLHNCQUF1QjVGLElBQUlrRyxPQUFRO0FBQ3pDLGNBQUksUUFBTy9DLE9BQUEsUUFBQUEsT0FBQSxTQUFBLFNBQUFBLEdBQUlrRCxhQUFZLFlBQVk7QUFDdENsRCxlQUFHa0QsUUFBUTtVQUNaO1FBQ0QsQ0FBQztBQUNEWixpQkFBU2EsUUFBUW5JLFNBQVNFLE1BQU07VUFBQ2tJLFdBQVc7UUFBSSxDQUFDO01BQ2xEO0lBQ0QsQ0FBQSxFQUFHO0VBQUE7QUFBQSxDQUFBOztBQ3pESCxJQUFBQyxvQkFBZ0M5SyxRQUFBLGlCQUFBO0NBRS9CLFNBQVMrSyxvQkFBb0I7QUFDN0IsUUFBTTtJQUFDQztJQUFVQztFQUFXLElBQUk3RyxHQUFHQyxPQUFPQyxJQUFJO0FBQzlDLE1BQUkwRyxhQUFhLFVBQVUsQ0FBQ0MsYUFBYTtBQUN4QztFQUNEO0FBRUEsTUFBSSxrQkFBa0J4SSxVQUFVO0FBQy9CO0VBQ0Q7QUFFQSxRQUFNK0MsU0FBQSw0QkFBQTtBQUFBLFFBQUEwRixRQUFBdEcsa0JBQVMsYUFBMkI7QUFDekMsYUFBQSxHQUFNa0csa0JBQUFLLG1CQUFrQixVQUFVO0FBRWxDLFlBQU07UUFBQyx1QkFBdUJDO01BQVUsSUFBSWhILEdBQUdpSCxLQUFLQyxRQUFRaEgsSUFBSTtBQUdoRSxVQUFJOEcsWUFBWTtBQUNmLGNBQU1oSCxHQUFHb0IsT0FBT0MsTUFBTSx1QkFBdUI7TUFDOUM7QUFFQSxZQUFNbkQsUUFBQUMsUUFBQSxFQUFBZ0osS0FBQSxPQUFBdkMsVUFBQSxHQUFBRCxhQUFBO0lBQ1AsQ0FBQTtBQUFBLFdBQUEsU0FYTXZELFVBQUE7QUFBQSxhQUFBMEYsTUFBQXRFLE1BQUEsTUFBQUMsU0FBQTtJQUFBO0VBQUEsR0FBQTtBQWFOLE9BQUtyQixPQUFPO0FBQ2IsR0FBRzsiLAogICJuYW1lcyI6IFsiaW5pdF9zdHlsZSIsICJfX2VzbSIsICJDRE4iLCAiZ2V0T2JqZWN0IiwgImluaXRfZGlzdCIsICJrZXkiLCAiSlNPTiIsICJwYXJzZSIsICJTdHJpbmciLCAibG9jYWxTdG9yYWdlIiwgImdldEl0ZW0iLCAiaW1wb3J0X2NvZGV4IiwgIkNvbnRlbnRNb2RlbENvbmZpcm1fZGVmYXVsdCIsICJyZXF1aXJlIiwgInByb3BzIiwgIl9fcHJvcHMiLCAiZW1pdCIsICJfX2VtaXQiLCAiY2xvc2UiLCAiY29uZmlybSIsICJvbkNvbmZpcm0iLCAiY2FuY2VsIiwgIm9uQ2FuY2VsIiwgImhhbmRsZU9wZW5DaGFuZ2UiLCAib3BlbiIsICJyZW5kZXIiLCAiX2N0eCIsICJfY2FjaGUiLCAiJHByb3BzIiwgIiRzZXR1cCIsICIkZGF0YSIsICIkb3B0aW9ucyIsICJpbXBvcnRfdnVlMiIsICJvcGVuQmxvY2siLCAiY3JlYXRlQmxvY2siLCAidGl0bGUiLCAibWVzc2FnZSIsICJsYWJlbCIsICJwcmltYXJ5TGFiZWwiLCAiYWN0aW9uVHlwZSIsICJkZWZhdWx0TGFiZWwiLCAib25QcmltYXJ5IiwgIm9uRGVmYXVsdCIsICJpbml0X0NvbnRlbnRNb2RlbENvbmZpcm0yIiwgIkNvbnRlbnRNb2RlbENvbmZpcm1fZGVmYXVsdDIiLCAiaW5pdF9Db250ZW50TW9kZWxDb25maXJtMyIsICJpbml0X0NvbnRlbnRNb2RlbENvbmZpcm0iLCAiX19maWxlIiwgImltcG9ydF92dWUzIiwgImNvbmZpcm1Db250ZW50TW9kZWwiLCAiaW5pdF9jb25maXJtQ29udGVudE1vZGVsIiwgIlByb21pc2UiLCAicmVzb2x2ZSIsICJyb290IiwgImRvY3VtZW50IiwgImNyZWF0ZUVsZW1lbnQiLCAiYm9keSIsICJhcHBlbmQiLCAic2V0dGxlZCIsICJzZXR0bGUiLCAidmFsdWUiLCAiYXBwIiwgInVubW91bnQiLCAicmVtb3ZlIiwgImNyZWF0ZUFwcCIsICJtb3VudCIsICJwYWdlIiwgIm5zIiwgImNvbnRlbnRtb2RlbCIsICJDT05URU5UTU9ERUxTIiwgIkVYVFMiLCAiTkFNRVNQQUNFUyIsICJnZXRQYWdlTW9kZSIsICJzdWJtaXQiLCAic3VibWl0TWlub3IiLCAiZXNjYXBlRWRpdCIsICJyZW5kZXJFZGl0b3IiLCAiaW5pdF9jb3JlIiwgIndnUGFnZU5hbWUiLCAid2dOYW1lc3BhY2VOdW1iZXIiLCAid2dQYWdlQ29udGVudE1vZGVsIiwgIm13IiwgImNvbmZpZyIsICJnZXQiLCAid2lraXRleHQiLCAiY3NzIiwgImpzIiwgImpzb24iLCAiX3JlZiIsICJfYXN5bmNUb0dlbmVyYXRvciIsICJXaWtpcGx1c1BhZ2VzIiwgIl9XaWtpcGx1c1BhZ2VzIiwgIlBhZ2VzIiwgInBhZ2VzIiwgIk9iamVjdCIsICJ2YWx1ZXMiLCAiZmlsdGVyIiwgInNlY3Rpb25DYWNoZSIsICJpbmNsdWRlcyIsICJzb21lIiwgImVuZHNXaXRoIiwgImxvYWRlciIsICJ1c2luZyIsICJtb2RlcyIsICJTZXQiLCAibWFwIiwgIl9FWFRTIiwgIl90JGdldEV4dGVuc2lvbiR0b0xvdyIsICJfdCRnZXRFeHRlbnNpb24iLCAidCIsICJUaXRsZSIsICJuYW1lc3BhY2UiLCAiZ2V0TmFtZXNwYWNlSWQiLCAibW9kZSIsICJnZXRFeHRlbnNpb24iLCAidG9Mb3dlckNhc2UiLCAic2l6ZSIsICJsZW5ndGgiLCAiaGFzIiwgIl9DT05URU5UTU9ERUxTJGNvbnRlbiIsICJfeCIsICJhcHBseSIsICJhcmd1bWVudHMiLCAicXVlcnlTZWxlY3RvciIsICJkaXNwYXRjaEV2ZW50IiwgIlBvaW50ZXJFdmVudCIsICJjaGVja2VkIiwgInNldHRpbmdzIiwgImVzY1RvRXhpdFF1aWNrRWRpdCIsICJfcmVmMiIsICJ0YXJnZXQiLCAic2V0dGluZyIsICJfY20kdmlldyRkb20iLCAiX2NtJHZpZXciLCAiY20iLCAiQ29kZU1pcnJvcjYiLCAiZnJvbVRleHRBcmVhIiwgInZpZXciLCAiZG9tIiwgImVkaXRvciIsICJnZXREb21Ob2RlIiwgImlkIiwgImFkZENvbW1hbmQiLCAibW9uYWNvIiwgIktleU1vZCIsICJDdHJsQ21kIiwgIktleUNvZGUiLCAiS2V5UyIsICJTaGlmdCIsICJFc2NhcGUiLCAiZXh0cmFLZXlzIiwgInJ1biIsICJqdW1wIiwgImhyZWYiLCAiX3gyIiwgIl94MyIsICJtYWluX2V4cG9ydHMiLCAiaW5pdF9tYWluIiwgImxpYnMiLCAibWVkaWFXaWtpIiwgIndwaGwiLCAidmVyc2lvbiIsICJfbGlicyR3cGhsJGNtVmVyc2lvbiIsICJNV19DRE4iLCAiY29uY2F0IiwgImNtVmVyc2lvbiIsICIkIiwgImFqYXgiLCAiZGF0YVR5cGUiLCAiY2FjaGUiLCAiYXNzaWduIiwgIm1vbmFjb1ZlcnNpb24iLCAib2JzZXJ2ZXIiLCAiTXV0YXRpb25PYnNlcnZlciIsICJyZWNvcmRzIiwgIl9Db2RlTWlycm9yNiRpbnN0YW5jZSIsICJzZWxlY3RvciIsICJhZGRlZCIsICJmbGF0TWFwIiwgImFkZGVkTm9kZXMiLCAiZmluZCIsICJyZW1vdmVkIiwgInJlbW92ZWROb2RlcyIsICJpbnN0YW5jZXMiLCAiZGVzdHJveSIsICJvYnNlcnZlIiwgImNoaWxkTGlzdCIsICJpbXBvcnRfZXh0X2dhZGdldCIsICJXaWtpcGx1c0hpZ2hsaWdodCIsICJ3Z0FjdGlvbiIsICJ3Z0lzQXJ0aWNsZSIsICJfcmVmNCIsICJjaGVja0RlcGVuZGVuY2llcyIsICJpc1ZlRW5hYmxlIiwgInVzZXIiLCAib3B0aW9ucyIsICJ0aGVuIl0KfQo=
