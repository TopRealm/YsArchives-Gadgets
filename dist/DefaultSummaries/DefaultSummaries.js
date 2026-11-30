/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://en.wikipedia.org/wiki/MediaWiki:Gadget-defaultsummaries.js}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/DefaultSummaries}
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

// dist/DefaultSummaries/DefaultSummaries.js
//! src/DefaultSummaries/DefaultSummaries.ts
var import_ext_gadget = require("ext.gadget.Util");
//! src/DefaultSummaries/options.json
var configKey = "gadget-DefaultSummaries__Initialized";
var configKeyVe = "gadget-DefaultSummaries__Initialized__VE";
var dropdownId = "editform_default_summary";
//! src/DefaultSummaries/modules/messages.ts
var {
  wgULS
} = window;
var {
  wgCurRevisionId
} = mw.config.get();
var COMMON_SUMMARIES_LABEL = wgULS("常用编辑摘要", "常用編輯摘要");
var COMMON_SUMMARIES = [wgULS("修正语法", "修正語法"), wgULS("修正错字", "修正錯字"), wgULS("调整格式", "調整格式"), wgULS("移除破坏", "移除破壞"), wgULS("移除测试", "移除測試")];
if (!wgCurRevisionId) {
  COMMON_SUMMARIES = [wgULS("新页面", "新頁面"), ...COMMON_SUMMARIES];
}
var ARTICLE_SUMMARIES = [wgULS("扩写条目", "擴寫條目"), wgULS("调整来源", "調整來源"), wgULS("调整分类", "調整分類"), wgULS("调整链接", "调整連結"), wgULS("删除无来源内容", "刪除無來源內容"), wgULS("恢复移除的内容", "恢復移除的內容")];
var TALKPAGE_SUMMARIES = [wgULS("回复", "回覆"), wgULS("评论", "評論"), wgULS("意见", "意見"), wgULS("请求", "請求")];
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
var import_vue2 = require("vue");
var SummaryDropdown_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "SummaryDropdown",
  props: {
    label: {
      type: String,
      required: true
    },
    summaries: {
      type: Array,
      required: true
    },
    onSelect: {
      type: Function,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const menuItems = (0, import_vue2.computed)(() => props.summaries.map((summary) => ({
      value: summary,
      label: summary
    })));
    const selectSummary = (summary) => {
      if (typeof summary === "string") {
        props.onSelect(summary);
      }
    };
    const __returned__ = {
      props,
      menuItems,
      selectSummary,
      get CdxSelect() {
        return import_codex.CdxSelect;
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
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue3.openBlock)(), (0, import_vue3.createBlock)($setup["CdxSelect"], {
    selected: null,
    "menu-items": $setup.menuItems,
    "default-label": $props.label,
    "onUpdate:selected": $setup.selectSummary
  }, null, 8, ["menu-items", "default-label"]);
}
//! src/DefaultSummaries/modules/util/SummaryDropdown.vue
SummaryDropdown_default.render = render;
SummaryDropdown_default.__file = "src\\DefaultSummaries\\modules\\util\\SummaryDropdown.vue";
var SummaryDropdown_default2 = SummaryDropdown_default;
//! src/DefaultSummaries/modules/util/generateSummaryDropdown.ts
var import_vue4 = require("vue");
var generateSummaryDropdown = ($wpSummary) => {
  const {
    wgNamespaceNumber
  } = mw.config.get();
  let summaries = COMMON_SUMMARIES;
  if (wgNamespaceNumber === 0) {
    summaries = summaries.concat(ARTICLE_SUMMARIES);
  } else if (wgNamespaceNumber % 2 !== 0 && wgNamespaceNumber !== 3) {
    summaries = summaries.concat(TALKPAGE_SUMMARIES);
  } else if (wgNamespaceNumber === 302) {
    summaries = summaries.concat(ARTICLE_SUMMARIES);
  }
  const root = document.createElement("div");
  root.id = dropdownId;
  (0, import_vue4.createApp)(SummaryDropdown_default2, {
    label: COMMON_SUMMARIES_LABEL,
    summaries,
    onSelect: (summary) => {
      var _$wpSummary$val;
      const originSummary = (_$wpSummary$val = $wpSummary.val()) !== null && _$wpSummary$val !== void 0 ? _$wpSummary$val : "";
      $wpSummary.val(originSummary.trim() ? "".concat(originSummary, " ").concat(summary) : summary).trigger("change");
    }
  }).mount(root);
  return $(root);
};
//! src/DefaultSummaries/modules/processVisualEditor.ts
var processVisualEditor = () => {
  if (mw.config.get(configKeyVe)) {
    return;
  }
  const {
    target
  } = window.ve.init;
  const {
    saveDialog
  } = target;
  const {
    $saveOptions
  } = saveDialog;
  if (!$saveOptions.length) {
    return;
  }
  mw.config.set(configKeyVe, true);
  const $dropdowns = generateSummaryDropdown(target.saveDialog.editSummaryInput.$input);
  if (!saveDialog.$element.find("#".concat(dropdownId)).length) {
    $saveOptions.before($dropdowns);
  }
  mw.hook("ve.activationComplete").add(() => {
    if (mw.config.get(configKeyVe)) {
      mw.config.set(configKeyVe, false);
    }
  });
};
//! src/DefaultSummaries/modules/processWikiEditor.ts
var processWikiEditor = ($editForm) => {
  if (mw.config.get(configKey)) {
    return;
  }
  mw.config.set(configKey, true);
  const $editCheckboxes = $editForm.find(".editCheckboxes");
  if (!$editCheckboxes.length) {
    return;
  }
  const $dropdowns = generateSummaryDropdown($editForm.find("input[name=wpSummary]"));
  $dropdowns.css({
    "padding-bottom": "1em",
    width: "48%"
  });
  if (!$editForm.find("#".concat(dropdownId)).length) {
    $editCheckboxes.before($dropdowns);
  }
};
//! src/DefaultSummaries/DefaultSummaries.ts
void (0, import_ext_gadget.getBody)().then(function defaultSummaries() {
  mw.hook("wikipage.editform").add(($editForm) => {
    processWikiEditor($editForm);
  });
  mw.hook("ve.saveDialog.stateChanged").add(() => {
    processVisualEditor();
  });
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL0RlZmF1bHRTdW1tYXJpZXMvRGVmYXVsdFN1bW1hcmllcy50cyIsICJzcmMvRGVmYXVsdFN1bW1hcmllcy9vcHRpb25zLmpzb24iLCAic3JjL0RlZmF1bHRTdW1tYXJpZXMvbW9kdWxlcy9tZXNzYWdlcy50cyIsICJkaXN0L0RlZmF1bHRTdW1tYXJpZXMvc3JjL0RlZmF1bHRTdW1tYXJpZXMvbW9kdWxlcy91dGlsL1N1bW1hcnlEcm9wZG93bi52dWUiLCAic2ZjLXRlbXBsYXRlOkU6XFxnaFJlcG9cXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcc3JjXFxEZWZhdWx0U3VtbWFyaWVzXFxtb2R1bGVzXFx1dGlsXFxTdW1tYXJ5RHJvcGRvd24udnVlP3R5cGU9dGVtcGxhdGUiLCAic3JjL0RlZmF1bHRTdW1tYXJpZXMvbW9kdWxlcy91dGlsL1N1bW1hcnlEcm9wZG93bi52dWUiLCAic3JjL0RlZmF1bHRTdW1tYXJpZXMvbW9kdWxlcy91dGlsL2dlbmVyYXRlU3VtbWFyeURyb3Bkb3duLnRzIiwgInNyYy9EZWZhdWx0U3VtbWFyaWVzL21vZHVsZXMvcHJvY2Vzc1Zpc3VhbEVkaXRvci50cyIsICJzcmMvRGVmYXVsdFN1bW1hcmllcy9tb2R1bGVzL3Byb2Nlc3NXaWtpRWRpdG9yLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQge2dldEJvZHl9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5pbXBvcnQge3Byb2Nlc3NWaXN1YWxFZGl0b3J9IGZyb20gJy4vbW9kdWxlcy9wcm9jZXNzVmlzdWFsRWRpdG9yJztcbmltcG9ydCB7cHJvY2Vzc1dpa2lFZGl0b3J9IGZyb20gJy4vbW9kdWxlcy9wcm9jZXNzV2lraUVkaXRvcic7XG5cbnZvaWQgZ2V0Qm9keSgpLnRoZW4oZnVuY3Rpb24gZGVmYXVsdFN1bW1hcmllcygpOiB2b2lkIHtcblx0bXcuaG9vaygnd2lraXBhZ2UuZWRpdGZvcm0nKS5hZGQoKCRlZGl0Rm9ybSk6IHZvaWQgPT4ge1xuXHRcdHByb2Nlc3NXaWtpRWRpdG9yKCRlZGl0Rm9ybSk7XG5cdH0pO1xuXG5cdG13Lmhvb2soJ3ZlLnNhdmVEaWFsb2cuc3RhdGVDaGFuZ2VkJykuYWRkKCgpOiB2b2lkID0+IHtcblx0XHRwcm9jZXNzVmlzdWFsRWRpdG9yKCk7XG5cdH0pO1xufSk7XG4iLCAie1xuXHRcImNvbmZpZ0tleVwiOiBcImdhZGdldC1EZWZhdWx0U3VtbWFyaWVzX19Jbml0aWFsaXplZFwiLFxuXHRcImNvbmZpZ0tleVZlXCI6IFwiZ2FkZ2V0LURlZmF1bHRTdW1tYXJpZXNfX0luaXRpYWxpemVkX19WRVwiLFxuXHRcImRyb3Bkb3duSWRcIjogXCJlZGl0Zm9ybV9kZWZhdWx0X3N1bW1hcnlcIlxufVxuIiwgImNvbnN0IHt3Z1VMU30gPSB3aW5kb3c7XG5jb25zdCB7d2dDdXJSZXZpc2lvbklkfSA9IG13LmNvbmZpZy5nZXQoKTtcblxuY29uc3QgQ09NTU9OX1NVTU1BUklFU19MQUJFTDogc3RyaW5nID0gd2dVTFMoJ+W4uOeUqOe8lui+keaRmOimgScsICfluLjnlKjnt6jovK/mkZjopoEnKTtcblxubGV0IENPTU1PTl9TVU1NQVJJRVM6IHN0cmluZ1tdID0gW1xuXHR3Z1VMUygn5L+u5q2j6K+t5rOVJywgJ+S/ruato+iqnuazlScpLFxuXHR3Z1VMUygn5L+u5q2j6ZSZ5a2XJywgJ+S/ruato+mMr+WtlycpLFxuXHR3Z1VMUygn6LCD5pW05qC85byPJywgJ+iqv+aVtOagvOW8jycpLFxuXHR3Z1VMUygn56e76Zmk56C05Z2PJywgJ+enu+mZpOegtOWjnicpLFxuXHR3Z1VMUygn56e76Zmk5rWL6K+VJywgJ+enu+mZpOa4rOippicpLFxuXTtcblxuaWYgKCF3Z0N1clJldmlzaW9uSWQpIHtcblx0Q09NTU9OX1NVTU1BUklFUyA9IFt3Z1VMUygn5paw6aG16Z2iJywgJ+aWsOmggemdoicpLCAuLi5DT01NT05fU1VNTUFSSUVTXTtcbn1cblxuY29uc3QgQVJUSUNMRV9TVU1NQVJJRVM6IHN0cmluZ1tdID0gW1xuXHR3Z1VMUygn5omp5YaZ5p2h55uuJywgJ+aTtOWvq+aineebricpLFxuXHR3Z1VMUygn6LCD5pW05p2l5rqQJywgJ+iqv+aVtOS+hua6kCcpLFxuXHR3Z1VMUygn6LCD5pW05YiG57G7JywgJ+iqv+aVtOWIhumhnicpLFxuXHR3Z1VMUygn6LCD5pW06ZO+5o6lJywgJ+iwg+aVtOmAo+e1kCcpLFxuXHR3Z1VMUygn5Yig6Zmk5peg5p2l5rqQ5YaF5a65JywgJ+WIqumZpOeEoeS+hua6kOWFp+WuuScpLFxuXHR3Z1VMUygn5oGi5aSN56e76Zmk55qE5YaF5a65JywgJ+aBouW+qeenu+mZpOeahOWFp+WuuScpLFxuXTtcblxuY29uc3QgVEFMS1BBR0VfU1VNTUFSSUVTOiBzdHJpbmdbXSA9IFtcblx0d2dVTFMoJ+WbnuWkjScsICflm57opoYnKSxcblx0d2dVTFMoJ+ivhOiuuicsICfoqZXoq5YnKSxcblx0d2dVTFMoJ+aEj+ingScsICfmhI/oposnKSxcblx0d2dVTFMoJ+ivt+axgicsICfoq4vmsYInKSxcbl07XG5cbmV4cG9ydCB7Q09NTU9OX1NVTU1BUklFU19MQUJFTCwgQ09NTU9OX1NVTU1BUklFUywgQVJUSUNMRV9TVU1NQVJJRVMsIFRBTEtQQUdFX1NVTU1BUklFU307XG4iLCAiPHNjcmlwdCBzZXR1cCBsYW5nPVwidHNcIj5cbmltcG9ydCB7Q2R4U2VsZWN0LCB0eXBlIE1lbnVJdGVtRGF0YX0gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5pbXBvcnQge2NvbXB1dGVkfSBmcm9tICd2dWUnO1xuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcblx0bGFiZWw6IHN0cmluZztcblx0c3VtbWFyaWVzOiBzdHJpbmdbXTtcblx0b25TZWxlY3Q6IChzdW1tYXJ5OiBzdHJpbmcpID0+IHZvaWQ7XG59PigpO1xuXG5jb25zdCBtZW51SXRlbXMgPSBjb21wdXRlZDxNZW51SXRlbURhdGFbXT4oKCkgPT5cblx0cHJvcHMuc3VtbWFyaWVzLm1hcCgoc3VtbWFyeSkgPT4gKHtcblx0XHR2YWx1ZTogc3VtbWFyeSxcblx0XHRsYWJlbDogc3VtbWFyeSxcblx0fSkpXG4pO1xuXG5jb25zdCBzZWxlY3RTdW1tYXJ5ID0gKHN1bW1hcnk6IHN0cmluZyB8IG51bWJlciB8IG51bGwpOiB2b2lkID0+IHtcblx0aWYgKHR5cGVvZiBzdW1tYXJ5ID09PSAnc3RyaW5nJykge1xuXHRcdHByb3BzLm9uU2VsZWN0KHN1bW1hcnkpO1xuXHR9XG59O1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1zZWxlY3QgOnNlbGVjdGVkPVwibnVsbFwiIDptZW51LWl0ZW1zPVwibWVudUl0ZW1zXCIgOmRlZmF1bHQtbGFiZWw9XCJsYWJlbFwiIEB1cGRhdGU6c2VsZWN0ZWQ9XCJzZWxlY3RTdW1tYXJ5XCIgLz5cbjwvdGVtcGxhdGU+XG4iLCAiaW1wb3J0IHsgb3BlbkJsb2NrIGFzIF9vcGVuQmxvY2ssIGNyZWF0ZUJsb2NrIGFzIF9jcmVhdGVCbG9jayB9IGZyb20gXCJ2dWVcIlxuXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVyKF9jdHgsIF9jYWNoZSwgJHByb3BzLCAkc2V0dXAsICRkYXRhLCAkb3B0aW9ucykge1xuICByZXR1cm4gKF9vcGVuQmxvY2soKSwgX2NyZWF0ZUJsb2NrKCRzZXR1cFtcIkNkeFNlbGVjdFwiXSwge1xuICAgIHNlbGVjdGVkOiBudWxsLFxuICAgIFwibWVudS1pdGVtc1wiOiAkc2V0dXAubWVudUl0ZW1zLFxuICAgIFwiZGVmYXVsdC1sYWJlbFwiOiAkcHJvcHMubGFiZWwsXG4gICAgXCJvblVwZGF0ZTpzZWxlY3RlZFwiOiAkc2V0dXAuc2VsZWN0U3VtbWFyeVxuICB9LCBudWxsLCA4IC8qIFBST1BTICovLCBbXCJtZW51LWl0ZW1zXCIsIFwiZGVmYXVsdC1sYWJlbFwiXSkpXG59IiwgImltcG9ydCBzY3JpcHQgZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxZc0FyY2hpdmVzLUdhZGdldHNcXFxcc3JjXFxcXERlZmF1bHRTdW1tYXJpZXNcXFxcbW9kdWxlc1xcXFx1dGlsXFxcXFN1bW1hcnlEcm9wZG93bi52dWU/dHlwZT1zY3JpcHRcIjtpbXBvcnQgeyByZW5kZXIgfSBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcRGVmYXVsdFN1bW1hcmllc1xcXFxtb2R1bGVzXFxcXHV0aWxcXFxcU3VtbWFyeURyb3Bkb3duLnZ1ZT90eXBlPXRlbXBsYXRlXCI7IHNjcmlwdC5yZW5kZXIgPSByZW5kZXI7c2NyaXB0Ll9fZmlsZSA9IFwic3JjXFxcXERlZmF1bHRTdW1tYXJpZXNcXFxcbW9kdWxlc1xcXFx1dGlsXFxcXFN1bW1hcnlEcm9wZG93bi52dWVcIjtleHBvcnQgZGVmYXVsdCBzY3JpcHQ7IiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7QVJUSUNMRV9TVU1NQVJJRVMsIENPTU1PTl9TVU1NQVJJRVMsIENPTU1PTl9TVU1NQVJJRVNfTEFCRUwsIFRBTEtQQUdFX1NVTU1BUklFU30gZnJvbSAnLi4vbWVzc2FnZXMnO1xuaW1wb3J0IFN1bW1hcnlEcm9wZG93biBmcm9tICcuL1N1bW1hcnlEcm9wZG93bi52dWUnO1xuaW1wb3J0IHtjcmVhdGVBcHB9IGZyb20gJ3Z1ZSc7XG5cbmNvbnN0IGdlbmVyYXRlU3VtbWFyeURyb3Bkb3duID0gKCR3cFN1bW1hcnk6IEpRdWVyeSk6IEpRdWVyeSA9PiB7XG5cdGNvbnN0IHt3Z05hbWVzcGFjZU51bWJlcn0gPSBtdy5jb25maWcuZ2V0KCk7XG5cdGxldCBzdW1tYXJpZXMgPSBDT01NT05fU1VNTUFSSUVTO1xuXG5cdGlmICh3Z05hbWVzcGFjZU51bWJlciA9PT0gMCkge1xuXHRcdHN1bW1hcmllcyA9IHN1bW1hcmllcy5jb25jYXQoQVJUSUNMRV9TVU1NQVJJRVMpO1xuXHR9IGVsc2UgaWYgKHdnTmFtZXNwYWNlTnVtYmVyICUgMiAhPT0gMCAmJiB3Z05hbWVzcGFjZU51bWJlciAhPT0gMykge1xuXHRcdHN1bW1hcmllcyA9IHN1bW1hcmllcy5jb25jYXQoVEFMS1BBR0VfU1VNTUFSSUVTKTtcblx0fSBlbHNlIGlmICh3Z05hbWVzcGFjZU51bWJlciA9PT0gMzAyKSB7XG5cdFx0c3VtbWFyaWVzID0gc3VtbWFyaWVzLmNvbmNhdChBUlRJQ0xFX1NVTU1BUklFUyk7XG5cdH1cblxuXHRjb25zdCByb290ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdHJvb3QuaWQgPSBPUFRJT05TLmRyb3Bkb3duSWQ7XG5cdGNyZWF0ZUFwcChTdW1tYXJ5RHJvcGRvd24sIHtcblx0XHRsYWJlbDogQ09NTU9OX1NVTU1BUklFU19MQUJFTCxcblx0XHRzdW1tYXJpZXMsXG5cdFx0b25TZWxlY3Q6IChzdW1tYXJ5OiBzdHJpbmcpOiB2b2lkID0+IHtcblx0XHRcdGNvbnN0IG9yaWdpblN1bW1hcnkgPSAoJHdwU3VtbWFyeS52YWwoKSBhcyBzdHJpbmcgfCB1bmRlZmluZWQpID8/ICcnO1xuXHRcdFx0JHdwU3VtbWFyeS52YWwob3JpZ2luU3VtbWFyeS50cmltKCkgPyBgJHtvcmlnaW5TdW1tYXJ5fSAke3N1bW1hcnl9YCA6IHN1bW1hcnkpLnRyaWdnZXIoJ2NoYW5nZScpO1xuXHRcdH0sXG5cdH0pLm1vdW50KHJvb3QpO1xuXG5cdHJldHVybiAkKHJvb3QpO1xufTtcblxuZXhwb3J0IHtnZW5lcmF0ZVN1bW1hcnlEcm9wZG93bn07XG4iLCAiaW1wb3J0ICogYXMgT1BUSU9OUyBmcm9tICd+L0RlZmF1bHRTdW1tYXJpZXMvb3B0aW9ucy5qc29uJztcbmltcG9ydCB7Z2VuZXJhdGVTdW1tYXJ5RHJvcGRvd259IGZyb20gJy4vdXRpbC9nZW5lcmF0ZVN1bW1hcnlEcm9wZG93bic7XG5cbmNvbnN0IHByb2Nlc3NWaXN1YWxFZGl0b3IgPSAoKTogdm9pZCA9PiB7XG5cdC8vIEd1YXJkIGFnYWluc3QgZG91YmxlIGluY2x1c2lvbnNcblx0aWYgKG13LmNvbmZpZy5nZXQoT1BUSU9OUy5jb25maWdLZXlWZSkpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCB7dGFyZ2V0fSA9IHdpbmRvdy52ZS5pbml0O1xuXHRjb25zdCB7c2F2ZURpYWxvZ30gPSB0YXJnZXQ7XG5cdGNvbnN0IHskc2F2ZU9wdGlvbnN9ID0gc2F2ZURpYWxvZztcblx0aWYgKCEkc2F2ZU9wdGlvbnMubGVuZ3RoKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Ly8gU2V0IGd1YXJkXG5cdG13LmNvbmZpZy5zZXQoT1BUSU9OUy5jb25maWdLZXlWZSwgdHJ1ZSk7XG5cblx0Y29uc3QgJGRyb3Bkb3duczogSlF1ZXJ5ID0gZ2VuZXJhdGVTdW1tYXJ5RHJvcGRvd24odGFyZ2V0LnNhdmVEaWFsb2cuZWRpdFN1bW1hcnlJbnB1dC4kaW5wdXQpO1xuXG5cdGlmICghc2F2ZURpYWxvZy4kZWxlbWVudC5maW5kKGAjJHtPUFRJT05TLmRyb3Bkb3duSWR9YCkubGVuZ3RoKSB7XG5cdFx0JHNhdmVPcHRpb25zLmJlZm9yZSgkZHJvcGRvd25zKTtcblx0fVxuXG5cdC8vIFJlaW5pdGlhbGl6YXRpb24gaXMgcmVxdWlyZWQgZm9yIHN3aXRjaGluZyBiZXR3ZWVuIFZpc3VhbEVkaXRvciBhbmQgTmV3IFdpa2l0ZXh0IEVkaXRvciAoMjAxNylcblx0bXcuaG9vaygndmUuYWN0aXZhdGlvbkNvbXBsZXRlJykuYWRkKCgpID0+IHtcblx0XHRpZiAobXcuY29uZmlnLmdldChPUFRJT05TLmNvbmZpZ0tleVZlKSkge1xuXHRcdFx0bXcuY29uZmlnLnNldChPUFRJT05TLmNvbmZpZ0tleVZlLCBmYWxzZSk7XG5cdFx0fVxuXHR9KTtcbn07XG5cbmV4cG9ydCB7cHJvY2Vzc1Zpc3VhbEVkaXRvcn07XG4iLCAiaW1wb3J0ICogYXMgT1BUSU9OUyBmcm9tICd+L0RlZmF1bHRTdW1tYXJpZXMvb3B0aW9ucy5qc29uJztcbmltcG9ydCB7Z2VuZXJhdGVTdW1tYXJ5RHJvcGRvd259IGZyb20gJy4vdXRpbC9nZW5lcmF0ZVN1bW1hcnlEcm9wZG93bic7XG5cbmNvbnN0IHByb2Nlc3NXaWtpRWRpdG9yID0gKCRlZGl0Rm9ybTogSlF1ZXJ5PEhUTUxFbGVtZW50Pik6IHZvaWQgPT4ge1xuXHQvLyBHdWFyZCBhZ2FpbnN0IGRvdWJsZSBpbmNsdXNpb25zXG5cdGlmIChtdy5jb25maWcuZ2V0KE9QVElPTlMuY29uZmlnS2V5KSkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdC8vIFNldCBndWFyZFxuXHRtdy5jb25maWcuc2V0KE9QVElPTlMuY29uZmlnS2V5LCB0cnVlKTtcblxuXHRjb25zdCAkZWRpdENoZWNrYm94ZXM6IEpRdWVyeSA9ICRlZGl0Rm9ybS5maW5kKCcuZWRpdENoZWNrYm94ZXMnKTtcblx0aWYgKCEkZWRpdENoZWNrYm94ZXMubGVuZ3RoKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgJGRyb3Bkb3duczogSlF1ZXJ5ID0gZ2VuZXJhdGVTdW1tYXJ5RHJvcGRvd24oJGVkaXRGb3JtLmZpbmQoJ2lucHV0W25hbWU9d3BTdW1tYXJ5XScpKTtcblxuXHQkZHJvcGRvd25zLmNzcyh7XG5cdFx0J3BhZGRpbmctYm90dG9tJzogJzFlbScsXG5cdFx0d2lkdGg6ICc0OCUnLFxuXHR9KTtcblxuXHRpZiAoISRlZGl0Rm9ybS5maW5kKGAjJHtPUFRJT05TLmRyb3Bkb3duSWR9YCkubGVuZ3RoKSB7XG5cdFx0JGVkaXRDaGVja2JveGVzLmJlZm9yZSgkZHJvcGRvd25zKTtcblx0fVxufTtcblxuZXhwb3J0IHtwcm9jZXNzV2lraUVkaXRvcn07XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFBQSxvQkFBc0JDLFFBQUEsaUJBQUE7O0FDQ3JCLElBQUFDLFlBQWE7QUFDYixJQUFBQyxjQUFlO0FBQ2YsSUFBQUMsYUFBYzs7QUNIZixJQUFNO0VBQUNDO0FBQUssSUFBSUM7QUFDaEIsSUFBTTtFQUFDQztBQUFlLElBQUlDLEdBQUdDLE9BQU9DLElBQUk7QUFFeEMsSUFBTUMseUJBQWlDTixNQUFNLFVBQVUsUUFBUTtBQUUvRCxJQUFJTyxtQkFBNkIsQ0FDaENQLE1BQU0sUUFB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ckRZLG9CQUFnQkwsT0FBT0wsVUFBVTtFQUNsQztBQUNEOztBUnZCQSxNQUFBLEdBQUtuRSxrQkFBQWdGLFNBQVEsRUFBRUMsS0FBSyxTQUFTQyxtQkFBeUI7QUFDckQxRSxLQUFHaUUsS0FBSyxtQkFBbUIsRUFBRUMsSUFBS0UsZUFBb0I7QUFDckRELHNCQUFrQkMsU0FBUztFQUM1QixDQUFDO0FBRURwRSxLQUFHaUUsS0FBSyw0QkFBNEIsRUFBRUMsSUFBSSxNQUFZO0FBQ3JEZix3QkFBb0I7RUFDckIsQ0FBQztBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbImltcG9ydF9leHRfZ2FkZ2V0IiwgInJlcXVpcmUiLCAiY29uZmlnS2V5IiwgImNvbmZpZ0tleVZlIiwgImRyb3Bkb3duSWQiLCAid2dVTFMiLCAid2luZG93IiwgIndnQ3VyUmV2aXNpb25JZCIsICJtdyIsICJjb25maWciLCAiZ2V0IiwgIkNPTU1PTl9TVU1NQVJJRVNfTEFCRUwiLCAiQ09NTU9OX1NVTU1BUklFUyIsICJBUlRJQ0xFX1NVTU1BUklFUyIsICJUQUxLUEFHRV9TVU1NQVJJRVMiLCAiaW1wb3J0X2NvZGV4IiwgImltcG9ydF92dWUyIiwgInByb3BzIiwgIl9fcHJvcHMiLCAibWVudUl0ZW1zIiwgImNvbXB1dGVkIiwgInN1bW1hcmllcyIsICJtYXAiLCAic3VtbWFyeSIsICJ2YWx1ZSIsICJsYWJlbCIsICJzZWxlY3RTdW1tYXJ5IiwgIm9uU2VsZWN0IiwgImltcG9ydF92dWUzIiwgInJlbmRlciIsICJfY3R4IiwgIl9jYWNoZSIsICIkcHJvcHMiLCAiJHNldHVwIiwgIiRkYXRhIiwgIiRvcHRpb25zIiwgIm9wZW5CbG9jayIsICJjcmVhdGVCbG9jayIsICJzZWxlY3RlZCIsICJTdW1tYXJ5RHJvcGRvd25fZGVmYXVsdCIsICJfX2ZpbGUiLCAiU3VtbWFyeURyb3Bkb3duX2RlZmF1bHQyIiwgImltcG9ydF92dWU0IiwgImdlbmVyYXRlU3VtbWFyeURyb3Bkb3duIiwgIiR3cFN1bW1hcnkiLCAid2dOYW1lc3BhY2VOdW1iZXIiLCAiY29uY2F0IiwgInJvb3QiLCAiZG9jdW1lbnQiLCAiY3JlYXRlRWxlbWVudCIsICJpZCIsICJjcmVhdGVBcHAiLCAiXyR3cFN1bW1hcnkkdmFsIiwgIm9yaWdpblN1bW1hcnkiLCAidmFsIiwgInRyaW0iLCAidHJpZ2dlciIsICJtb3VudCIsICIkIiwgInByb2Nlc3NWaXN1YWxFZGl0b3IiLCAidGFyZ2V0IiwgInZlIiwgImluaXQiLCAic2F2ZURpYWxvZyIsICIkc2F2ZU9wdGlvbnMiLCAibGVuZ3RoIiwgInNldCIsICIkZHJvcGRvd25zIiwgImVkaXRTdW1tYXJ5SW5wdXQiLCAiJGlucHV0IiwgIiRlbGVtZW50IiwgImZpbmQiLCAiYmVmb3JlIiwgImhvb2siLCAiYWRkIiwgInByb2Nlc3NXaWtpRWRpdG9yIiwgIiRlZGl0Rm9ybSIsICIkZWRpdENoZWNrYm94ZXMiLCAiY3NzIiwgIndpZHRoIiwgImdldEJvZHkiLCAidGhlbiIsICJkZWZhdWx0U3VtbWFyaWVzIl0KfQo=
