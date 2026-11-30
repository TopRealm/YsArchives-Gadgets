/**
 * SPDX-License-Identifier: MIT + CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 * _addText: '{{Gadget Header|license=MIT|attribution=Diskdance, Lt2818}}'
 *
 * @base {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-PreviewWithVariant.js}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/PreviewWithVariant}
 * @license MIT {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-PreviewWithVariant.js}
 * @license CC-BY-SA-4.0 {@link https://youshou.wiki/wiki/H:CC-BY-SA-4.0}
 */

/**
 * Copyright Diskdance, Lt2818
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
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

// dist/PreviewWithVariant/PreviewWithVariant.js
//! src/PreviewWithVariant/options.json
var configKey = "gadget-PreviewWithVariant__Initialized";
//! src/PreviewWithVariant/modules/processWikiEditor.ts
var import_ext_gadget3 = require("ext.gadget.Util");
//! src/PreviewWithVariant/modules/constant.ts
var import_ext_gadget = require("ext.gadget.i18n");
var uls = (hans, hant = hans) => (0, import_ext_gadget.localize)({
  "zh-hans": hans,
  "zh-hant": hant,
  en: hans
});
var VARIANTS = [{
  data: "zh",
  label: uls("不转换", "不轉換")
}, {
  data: "zh-hans",
  label: "简体"
}, {
  data: "zh-hant",
  label: "繁體"
}, {
  data: "zh-cn",
  label: "中国大陆简体"
}, {
  data: "zh-hk",
  label: "中國香港繁體"
}, {
  data: "zh-mo",
  label: "中國澳門繁體"
}, {
  data: "zh-my",
  label: "马来西亚简体"
}, {
  data: "zh-sg",
  label: "新加坡简体"
}, {
  data: "zh-tw",
  label: "中國臺灣繁體"
}];
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
var import_vue2 = require("vue");
var VariantControls_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "VariantControls",
  props: {
    initialEnabled: {
      type: Boolean,
      required: true
    },
    initialVariant: {
      type: String,
      required: true
    },
    variants: {
      type: Array,
      required: true
    },
    checkboxLabel: {
      type: String,
      required: true
    },
    selectLabel: {
      type: String,
      required: true
    },
    onVariantChange: {
      type: Function,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    const props = __props;
    const enabled = (0, import_vue2.ref)(props.initialEnabled);
    const selectedVariant = (0, import_vue2.ref)(props.initialVariant);
    const menuItems = (0, import_vue2.computed)(() => props.variants);
    (0, import_vue2.watch)(selectedVariant, (variant) => {
      if (variant !== null) {
        props.onVariantChange(variant);
      }
    });
    const getSelectedVariant = () => {
      var _selectedVariant$valu;
      return enabled.value ? (_selectedVariant$valu = selectedVariant.value) !== null && _selectedVariant$valu !== void 0 ? _selectedVariant$valu : void 0 : void 0;
    };
    __expose({
      getSelectedVariant
    });
    const __returned__ = {
      props,
      enabled,
      selectedVariant,
      menuItems,
      getSelectedVariant,
      get CdxCheckbox() {
        return import_codex.CdxCheckbox;
      },
      get CdxField() {
        return import_codex.CdxField;
      },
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
var _hoisted_1 = {
  id: "pwv-area"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue3.openBlock)(), (0, import_vue3.createElementBlock)("div", _hoisted_1, [(0, import_vue3.createVNode)($setup["CdxCheckbox"], {
    modelValue: $setup.enabled,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.enabled = $event),
    class: "pwv-variant-switch"
  }, {
    default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
      (0, import_vue3.toDisplayString)($props.checkboxLabel),
      1
      /* TEXT */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["modelValue"]), (0, import_vue3.createVNode)($setup["CdxField"], {
    class: "pwv-variant-select"
  }, {
    label: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
      (0, import_vue3.toDisplayString)($props.selectLabel),
      1
      /* TEXT */
    )]),
    default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createVNode)($setup["CdxSelect"], {
      selected: $setup.selectedVariant,
      "onUpdate:selected": _cache[1] || (_cache[1] = ($event) => $setup.selectedVariant = $event),
      "menu-items": $setup.menuItems,
      disabled: !$setup.enabled
    }, null, 8, ["selected", "menu-items", "disabled"])]),
    _: 1
    /* STABLE */
  })]);
}
//! src/PreviewWithVariant/modules/VariantControls.vue
VariantControls_default.render = render;
VariantControls_default.__file = "src\\PreviewWithVariant\\modules\\VariantControls.vue";
VariantControls_default.__scopeId = "data-v-f153747f";
var VariantControls_default2 = VariantControls_default;
//! src/PreviewWithVariant/modules/processWikiEditor.ts
var import_vue4 = require("vue");
//! src/PreviewWithVariant/modules/i18n.ts
var import_ext_gadget2 = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    "Preview Chinese variant conversion": (0, import_ext_gadget2.localize)({
      en: "Preview Chinese variant conversion",
      "zh-hans": "预览字词转换",
      "zh-hant": "預覽字詞轉換"
    }),
    "Preview using this variant: ": (0, import_ext_gadget2.localize)({
      en: "Preview using this variant: ",
      "zh-hans": "使用该语言变体显示预览：",
      "zh-hant": "使用該語言變體顯示預覽："
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/PreviewWithVariant/modules/processWikiEditor.ts
var processWikiEditor = ($editForm) => {
  if (mw.config.get(configKey)) {
    return;
  }
  const {
    wgPageContentModel,
    wgUserVariant
  } = mw.config.get();
  const $templateSandboxPreview = $editForm.find('input[name="wpTemplateSandboxPreview"]');
  if (wgPageContentModel !== "wikitext" && !$templateSandboxPreview.length) {
    return;
  }
  const $layout = $editForm.find(".editCheckboxes .oo-ui-horizontalLayout");
  if (!$layout.length) {
    return;
  }
  mw.config.set(configKey, true);
  const uriVariant = mw.util.getParamValue("variant");
  const initialVariant = wgUserVariant || uriVariant || mw.user.options.get("variant");
  const root = document.createElement("div");
  root.id = "mw-editpage-pwv";
  $layout.append(root);
  const app = (0, import_vue4.createApp)(VariantControls_default2, {
    initialEnabled: Boolean(uriVariant),
    initialVariant,
    variants: VARIANTS.map(({
      data,
      label
    }) => ({
      value: data,
      label
    })),
    checkboxLabel: getMessage("Preview Chinese variant conversion"),
    selectLabel: getMessage("Preview using this variant: "),
    onVariantChange: (selectedVariant) => {
      mw.config.set("wgUserVariant", selectedVariant);
    }
  });
  const controls = app.mount(root);
  const manipulateActionUrl = () => {
    const selectedVariant = controls.getSelectedVariant();
    const originalAction = $editForm.attr("action");
    if (selectedVariant && originalAction) {
      $editForm.attr("action", new import_ext_gadget3.MwUri(originalAction).extend({
        variant: selectedVariant
      }).getRelativePath());
    }
  };
  const manipulateVariantConfig = () => {
    mw.config.set("wgUserVariant", controls.getSelectedVariant() || mw.user.options.get("variant"));
  };
  $editForm.find("input[name=wpPreview]").on("click", mw.user.options.get("uselivepreview") ? manipulateVariantConfig : manipulateActionUrl);
  $templateSandboxPreview.on("click", manipulateActionUrl);
};
//! src/PreviewWithVariant/PreviewWithVariant.ts
(function previewWithVariants() {
  mw.hook("wikipage.editform").add(($editForm) => {
    processWikiEditor($editForm);
  });
})();

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL1ByZXZpZXdXaXRoVmFyaWFudC9vcHRpb25zLmpzb24iLCAic3JjL1ByZXZpZXdXaXRoVmFyaWFudC9tb2R1bGVzL3Byb2Nlc3NXaWtpRWRpdG9yLnRzIiwgInNyYy9QcmV2aWV3V2l0aFZhcmlhbnQvbW9kdWxlcy9jb25zdGFudC50cyIsICJkaXN0L1ByZXZpZXdXaXRoVmFyaWFudC9zcmMvUHJldmlld1dpdGhWYXJpYW50L21vZHVsZXMvVmFyaWFudENvbnRyb2xzLnZ1ZSIsICJzZmMtdGVtcGxhdGU6RTpcXGdoUmVwb1xcWXNBcmNoaXZlcy1HYWRnZXRzXFxzcmNcXFByZXZpZXdXaXRoVmFyaWFudFxcbW9kdWxlc1xcVmFyaWFudENvbnRyb2xzLnZ1ZT90eXBlPXRlbXBsYXRlIiwgInNyYy9QcmV2aWV3V2l0aFZhcmlhbnQvbW9kdWxlcy9WYXJpYW50Q29udHJvbHMudnVlIiwgInNyYy9QcmV2aWV3V2l0aFZhcmlhbnQvbW9kdWxlcy9pMThuLnRzIiwgInNyYy9QcmV2aWV3V2l0aFZhcmlhbnQvUHJldmlld1dpdGhWYXJpYW50LnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJ7XG5cdFwiY29uZmlnS2V5XCI6IFwiZ2FkZ2V0LVByZXZpZXdXaXRoVmFyaWFudF9fSW5pdGlhbGl6ZWRcIlxufVxuIiwgImltcG9ydCAnLi9wcm9jZXNzV2lraUVkaXRvci5sZXNzJztcbmltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7TXdVcml9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5pbXBvcnQge1ZBUklBTlRTfSBmcm9tICcuL2NvbnN0YW50JztcbmltcG9ydCBWYXJpYW50Q29udHJvbHMgZnJvbSAnLi9WYXJpYW50Q29udHJvbHMudnVlJztcbmltcG9ydCB7Y3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IHtnZXRNZXNzYWdlfSBmcm9tICcuL2kxOG4nO1xuXG5pbnRlcmZhY2UgVmFyaWFudENvbnRyb2xzSW5zdGFuY2Uge1xuXHRnZXRTZWxlY3RlZFZhcmlhbnQ6ICgpID0+IHN0cmluZyB8IHVuZGVmaW5lZDtcbn1cblxuLyoqXG4gKiBAZGVzY3JpcHRpb24gQWRkIGEgXCJQcmV2aWV3IHdpdGggdmFyaWFudFwiIG9wdGlvbiB0byB0aGUgZWRpdCBmb3JtLlxuICpcbiAqIEBwYXJhbSB7SlF1ZXJ5fSAkZWRpdEZvcm1cbiAqL1xuY29uc3QgcHJvY2Vzc1dpa2lFZGl0b3IgPSAoJGVkaXRGb3JtOiBKUXVlcnk8SFRNTEVsZW1lbnQ+KTogdm9pZCA9PiB7XG5cdC8vIEd1YXJkIGFnYWluc3QgZG91YmxlIGluY2x1c2lvbnNcblx0aWYgKG13LmNvbmZpZy5nZXQoT1BUSU9OUy5jb25maWdLZXkpKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3Qge3dnUGFnZUNvbnRlbnRNb2RlbCwgd2dVc2VyVmFyaWFudH0gPSBtdy5jb25maWcuZ2V0KCk7XG5cdGNvbnN0ICR0ZW1wbGF0ZVNhbmRib3hQcmV2aWV3OiBKUXVlcnkgPSAkZWRpdEZvcm0uZmluZCgnaW5wdXRbbmFtZT1cIndwVGVtcGxhdGVTYW5kYm94UHJldmlld1wiXScpO1xuXG5cdC8vIEl0IGlzIHBvc3NpYmxlIHRoYXQgYSB1c2VyIHdhbnQgdG8gcHJldmlldyBhIHBhZ2Ugd2l0aCBhIG5vbi13aWtpdGV4dCBtb2R1bGVcblx0Ly8gRG8gbm90IHJldHVybiBpbiB0aGlzIGNhc2Vcblx0aWYgKHdnUGFnZUNvbnRlbnRNb2RlbCAhPT0gJ3dpa2l0ZXh0JyAmJiAhJHRlbXBsYXRlU2FuZGJveFByZXZpZXcubGVuZ3RoKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgJGxheW91dDogSlF1ZXJ5ID0gJGVkaXRGb3JtLmZpbmQoJy5lZGl0Q2hlY2tib3hlcyAub28tdWktaG9yaXpvbnRhbExheW91dCcpO1xuXHRpZiAoISRsYXlvdXQubGVuZ3RoKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0bXcuY29uZmlnLnNldChPUFRJT05TLmNvbmZpZ0tleSwgdHJ1ZSk7XG5cblx0Y29uc3QgdXJpVmFyaWFudDogc3RyaW5nIHwgbnVsbCA9IG13LnV0aWwuZ2V0UGFyYW1WYWx1ZSgndmFyaWFudCcpO1xuXHRjb25zdCBpbml0aWFsVmFyaWFudCA9ICh3Z1VzZXJWYXJpYW50IHx8IHVyaVZhcmlhbnQgfHwgbXcudXNlci5vcHRpb25zLmdldCgndmFyaWFudCcpKSBhcyBzdHJpbmc7XG5cdGNvbnN0IHJvb3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0cm9vdC5pZCA9ICdtdy1lZGl0cGFnZS1wd3YnO1xuXHQkbGF5b3V0LmFwcGVuZChyb290KTtcblx0Y29uc3QgYXBwID0gY3JlYXRlQXBwKFZhcmlhbnRDb250cm9scywge1xuXHRcdGluaXRpYWxFbmFibGVkOiBCb29sZWFuKHVyaVZhcmlhbnQpLFxuXHRcdGluaXRpYWxWYXJpYW50LFxuXHRcdHZhcmlhbnRzOiBWQVJJQU5UUy5tYXAoKHtkYXRhLCBsYWJlbH0pID0+ICh7dmFsdWU6IGRhdGEsIGxhYmVsfSkpLFxuXHRcdGNoZWNrYm94TGFiZWw6IGdldE1lc3NhZ2UoJ1ByZXZpZXcgQ2hpbmVzZSB2YXJpYW50IGNvbnZlcnNpb24nKSxcblx0XHRzZWxlY3RMYWJlbDogZ2V0TWVzc2FnZSgnUHJldmlldyB1c2luZyB0aGlzIHZhcmlhbnQ6ICcpLFxuXHRcdG9uVmFyaWFudENoYW5nZTogKHNlbGVjdGVkVmFyaWFudDogc3RyaW5nKTogdm9pZCA9PiB7XG5cdFx0XHRtdy5jb25maWcuc2V0KCd3Z1VzZXJWYXJpYW50Jywgc2VsZWN0ZWRWYXJpYW50KTtcblx0XHR9LFxuXHR9KTtcblx0Y29uc3QgY29udHJvbHMgPSBhcHAubW91bnQocm9vdCkgYXMgdW5rbm93biBhcyBWYXJpYW50Q29udHJvbHNJbnN0YW5jZTtcblxuXHRjb25zdCBtYW5pcHVsYXRlQWN0aW9uVXJsID0gKCk6IHZvaWQgPT4ge1xuXHRcdGNvbnN0IHNlbGVjdGVkVmFyaWFudDogc3RyaW5nIHwgdW5kZWZpbmVkID0gY29udHJvbHMuZ2V0U2VsZWN0ZWRWYXJpYW50KCk7XG5cdFx0Y29uc3Qgb3JpZ2luYWxBY3Rpb246IHN0cmluZyB8IHVuZGVmaW5lZCA9ICRlZGl0Rm9ybS5hdHRyKCdhY3Rpb24nKTtcblx0XHRpZiAoc2VsZWN0ZWRWYXJpYW50ICYmIG9yaWdpbmFsQWN0aW9uKSB7XG5cdFx0XHQkZWRpdEZvcm0uYXR0cihcblx0XHRcdFx0J2FjdGlvbicsXG5cdFx0XHRcdG5ldyBNd1VyaShvcmlnaW5hbEFjdGlvbilcblx0XHRcdFx0XHQuZXh0ZW5kKHtcblx0XHRcdFx0XHRcdHZhcmlhbnQ6IHNlbGVjdGVkVmFyaWFudCxcblx0XHRcdFx0XHR9KVxuXHRcdFx0XHRcdC5nZXRSZWxhdGl2ZVBhdGgoKVxuXHRcdFx0KTtcblx0XHR9XG5cdH07XG5cblx0Y29uc3QgbWFuaXB1bGF0ZVZhcmlhbnRDb25maWcgPSAoKTogdm9pZCA9PiB7XG5cdFx0bXcuY29uZmlnLnNldCgnd2dVc2VyVmFyaWFudCcsIGNvbnRyb2xzLmdldFNlbGVjdGVkVmFyaWFudCgpIHx8IChtdy51c2VyLm9wdGlvbnMuZ2V0KCd2YXJpYW50JykgYXMgc3RyaW5nKSk7XG5cdH07XG5cblx0JGVkaXRGb3JtXG5cdFx0LmZpbmQoJ2lucHV0W25hbWU9d3BQcmV2aWV3XScpXG5cdFx0Lm9uKCdjbGljaycsIG13LnVzZXIub3B0aW9ucy5nZXQoJ3VzZWxpdmVwcmV2aWV3JykgPyBtYW5pcHVsYXRlVmFyaWFudENvbmZpZyA6IG1hbmlwdWxhdGVBY3Rpb25VcmwpO1xuXG5cdCR0ZW1wbGF0ZVNhbmRib3hQcmV2aWV3Lm9uKCdjbGljaycsIG1hbmlwdWxhdGVBY3Rpb25VcmwpO1xufTtcblxuZXhwb3J0IHtwcm9jZXNzV2lraUVkaXRvcn07XG4iLCAiaW1wb3J0IHtsb2NhbGl6ZX0gZnJvbSAnZXh0LmdhZGdldC5pMThuJztcblxuY29uc3QgdWxzID0gKGhhbnM6IHN0cmluZywgaGFudDogc3RyaW5nID0gaGFucyk6IHN0cmluZyA9PiBsb2NhbGl6ZSh7J3poLWhhbnMnOiBoYW5zLCAnemgtaGFudCc6IGhhbnQsIGVuOiBoYW5zfSk7XG5cbmNvbnN0IFZBUklBTlRTOiB7XG5cdGRhdGE6IHN0cmluZztcblx0bGFiZWw6IHN0cmluZztcbn1bXSA9IFtcblx0e1xuXHRcdGRhdGE6ICd6aCcsXG5cdFx0bGFiZWw6IHVscygn5LiN6L2s5o2iJywgJ+S4jei9ieaPmycpLFxuXHR9LFxuXHR7XG5cdFx0ZGF0YTogJ3poLWhhbnMnLFxuXHRcdGxhYmVsOiAn566A5L2TJyxcblx0fSxcblx0e1xuXHRcdGRhdGE6ICd6aC1oYW50Jyxcblx0XHRsYWJlbDogJ+e5gemrlCcsXG5cdH0sXG5cdHtcblx0XHRkYXRhOiAnemgtY24nLFxuXHRcdGxhYmVsOiAn5Lit5Zu95aSn6ZmG566A5L2TJyxcblx0fSxcblx0e1xuXHRcdGRhdGE6ICd6aC1oaycsXG5cdFx0bGFiZWw6ICfkuK3lnIvpppnmuK/nuYHpq5QnLFxuXHR9LFxuXHR7XG5cdFx0ZGF0YTogJ3poLW1vJyxcblx0XHRsYWJlbDogJ+S4reWci+a+s+mWgOe5gemrlCcsXG5cdH0sXG5cdHtcblx0XHRkYXRhOiAnemgtbXknLFxuXHRcdGxhYmVsOiAn6ams5p2l6KW/5Lqa566A5L2TJyxcblx0fSxcblx0e1xuXHRcdGRhdGE6ICd6aC1zZycsXG5cdFx0bGFiZWw6ICfmlrDliqDlnaHnroDkvZMnLFxuXHR9LFxuXHR7XG5cdFx0ZGF0YTogJ3poLXR3Jyxcblx0XHRsYWJlbDogJ+S4reWci+iHuueBo+e5gemrlCcsXG5cdH0sXG5dO1xuXG5leHBvcnQge1ZBUklBTlRTfTtcbiIsICI8c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHtDZHhDaGVja2JveCwgQ2R4RmllbGQsIENkeFNlbGVjdCwgdHlwZSBNZW51SXRlbURhdGF9IGZyb20gJ0B3aWtpbWVkaWEvY29kZXgnO1xuaW1wb3J0IHtjb21wdXRlZCwgcmVmLCB3YXRjaH0gZnJvbSAndnVlJztcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG5cdGluaXRpYWxFbmFibGVkOiBib29sZWFuO1xuXHRpbml0aWFsVmFyaWFudDogc3RyaW5nO1xuXHR2YXJpYW50czogTWVudUl0ZW1EYXRhW107XG5cdGNoZWNrYm94TGFiZWw6IHN0cmluZztcblx0c2VsZWN0TGFiZWw6IHN0cmluZztcblx0b25WYXJpYW50Q2hhbmdlOiAodmFyaWFudDogc3RyaW5nKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3QgZW5hYmxlZCA9IHJlZihwcm9wcy5pbml0aWFsRW5hYmxlZCk7XG5jb25zdCBzZWxlY3RlZFZhcmlhbnQgPSByZWY8c3RyaW5nIHwgbnVsbD4ocHJvcHMuaW5pdGlhbFZhcmlhbnQpO1xuY29uc3QgbWVudUl0ZW1zID0gY29tcHV0ZWQoKCkgPT4gcHJvcHMudmFyaWFudHMpO1xuXG53YXRjaChzZWxlY3RlZFZhcmlhbnQsICh2YXJpYW50KSA9PiB7XG5cdGlmICh2YXJpYW50ICE9PSBudWxsKSB7XG5cdFx0cHJvcHMub25WYXJpYW50Q2hhbmdlKHZhcmlhbnQpO1xuXHR9XG59KTtcblxuY29uc3QgZ2V0U2VsZWN0ZWRWYXJpYW50ID0gKCk6IHN0cmluZyB8IHVuZGVmaW5lZCA9PiAoZW5hYmxlZC52YWx1ZSA/IChzZWxlY3RlZFZhcmlhbnQudmFsdWUgPz8gdW5kZWZpbmVkKSA6IHVuZGVmaW5lZCk7XG5cbmRlZmluZUV4cG9zZSh7Z2V0U2VsZWN0ZWRWYXJpYW50fSk7XG48L3NjcmlwdD5cblxuPHRlbXBsYXRlPlxuXHQ8ZGl2IGlkPVwicHd2LWFyZWFcIj5cblx0XHQ8Y2R4LWNoZWNrYm94IHYtbW9kZWw9XCJlbmFibGVkXCIgY2xhc3M9XCJwd3YtdmFyaWFudC1zd2l0Y2hcIj57eyBjaGVja2JveExhYmVsIH19PC9jZHgtY2hlY2tib3g+XG5cdFx0PGNkeC1maWVsZCBjbGFzcz1cInB3di12YXJpYW50LXNlbGVjdFwiPlxuXHRcdFx0PHRlbXBsYXRlICNsYWJlbD57eyBzZWxlY3RMYWJlbCB9fTwvdGVtcGxhdGU+XG5cdFx0XHQ8Y2R4LXNlbGVjdCB2LW1vZGVsOnNlbGVjdGVkPVwic2VsZWN0ZWRWYXJpYW50XCIgOm1lbnUtaXRlbXM9XCJtZW51SXRlbXNcIiA6ZGlzYWJsZWQ9XCIhZW5hYmxlZFwiIC8+XG5cdFx0PC9jZHgtZmllbGQ+XG5cdDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHN0eWxlIHNjb3BlZCBsYW5nPVwibGVzc1wiPlxuI3B3di1hcmVhIHtcblx0ZGlzcGxheTogZmxleDtcblx0ZmxleC1mbG93OiByb3cgd3JhcDtcblx0YWxpZ24taXRlbXM6IGJhc2VsaW5lO1xuXHRnYXA6IDAuNzVlbTtcblxuXHQucHd2LXZhcmlhbnQtc3dpdGNoLFxuXHQucHd2LXZhcmlhbnQtc2VsZWN0IHtcblx0XHRkaXNwbGF5OiBmbGV4O1xuXHRcdGZsZXgtd3JhcDogd3JhcDtcblx0XHRhbGlnbi1pdGVtczogYmFzZWxpbmU7XG5cdFx0ZmxleC1iYXNpczogY29udGVudDtcblx0XHRtYXJnaW46IDA7XG5cdH1cblxuXHQuY2R4LWNoZWNrYm94IHtcblx0XHRtYXJnaW4tYm90dG9tOiAwO1xuXHR9XG59XG48L3N0eWxlPlxuIiwgImltcG9ydCB7IHRvRGlzcGxheVN0cmluZyBhcyBfdG9EaXNwbGF5U3RyaW5nLCBjcmVhdGVUZXh0Vk5vZGUgYXMgX2NyZWF0ZVRleHRWTm9kZSwgd2l0aEN0eCBhcyBfd2l0aEN0eCwgY3JlYXRlVk5vZGUgYXMgX2NyZWF0ZVZOb2RlLCBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlRWxlbWVudEJsb2NrIGFzIF9jcmVhdGVFbGVtZW50QmxvY2sgfSBmcm9tIFwidnVlXCJcblxuY29uc3QgX2hvaXN0ZWRfMSA9IHsgaWQ6IFwicHd2LWFyZWFcIiB9XG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlRWxlbWVudEJsb2NrKFwiZGl2XCIsIF9ob2lzdGVkXzEsIFtcbiAgICBfY3JlYXRlVk5vZGUoJHNldHVwW1wiQ2R4Q2hlY2tib3hcIl0sIHtcbiAgICAgIG1vZGVsVmFsdWU6ICRzZXR1cC5lbmFibGVkLFxuICAgICAgXCJvblVwZGF0ZTptb2RlbFZhbHVlXCI6IF9jYWNoZVswXSB8fCAoX2NhY2hlWzBdID0gJGV2ZW50ID0+ICgoJHNldHVwLmVuYWJsZWQpID0gJGV2ZW50KSksXG4gICAgICBjbGFzczogXCJwd3YtdmFyaWFudC1zd2l0Y2hcIlxuICAgIH0sIHtcbiAgICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgICAgX2NyZWF0ZVRleHRWTm9kZShfdG9EaXNwbGF5U3RyaW5nKCRwcm9wcy5jaGVja2JveExhYmVsKSwgMSAvKiBURVhUICovKVxuICAgICAgXSksXG4gICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgIH0sIDggLyogUFJPUFMgKi8sIFtcIm1vZGVsVmFsdWVcIl0pLFxuICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhGaWVsZFwiXSwgeyBjbGFzczogXCJwd3YtdmFyaWFudC1zZWxlY3RcIiB9LCB7XG4gICAgICBsYWJlbDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICBfY3JlYXRlVGV4dFZOb2RlKF90b0Rpc3BsYXlTdHJpbmcoJHByb3BzLnNlbGVjdExhYmVsKSwgMSAvKiBURVhUICovKVxuICAgICAgXSksXG4gICAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhTZWxlY3RcIl0sIHtcbiAgICAgICAgICBzZWxlY3RlZDogJHNldHVwLnNlbGVjdGVkVmFyaWFudCxcbiAgICAgICAgICBcIm9uVXBkYXRlOnNlbGVjdGVkXCI6IF9jYWNoZVsxXSB8fCAoX2NhY2hlWzFdID0gJGV2ZW50ID0+ICgoJHNldHVwLnNlbGVjdGVkVmFyaWFudCkgPSAkZXZlbnQpKSxcbiAgICAgICAgICBcIm1lbnUtaXRlbXNcIjogJHNldHVwLm1lbnVJdGVtcyxcbiAgICAgICAgICBkaXNhYmxlZDogISRzZXR1cC5lbmFibGVkXG4gICAgICAgIH0sIG51bGwsIDggLyogUFJPUFMgKi8sIFtcInNlbGVjdGVkXCIsIFwibWVudS1pdGVtc1wiLCBcImRpc2FibGVkXCJdKVxuICAgICAgXSksXG4gICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgIH0pXG4gIF0pKVxufSIsICJpbXBvcnQgc2NyaXB0IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcWXNBcmNoaXZlcy1HYWRnZXRzXFxcXHNyY1xcXFxQcmV2aWV3V2l0aFZhcmlhbnRcXFxcbW9kdWxlc1xcXFxWYXJpYW50Q29udHJvbHMudnVlP3R5cGU9c2NyaXB0XCI7aW1wb3J0IFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcUHJldmlld1dpdGhWYXJpYW50XFxcXG1vZHVsZXNcXFxcVmFyaWFudENvbnRyb2xzLnZ1ZT90eXBlPXN0eWxlJmluZGV4PTBcIjtpbXBvcnQgeyByZW5kZXIgfSBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcUHJldmlld1dpdGhWYXJpYW50XFxcXG1vZHVsZXNcXFxcVmFyaWFudENvbnRyb2xzLnZ1ZT90eXBlPXRlbXBsYXRlXCI7IHNjcmlwdC5yZW5kZXIgPSByZW5kZXI7c2NyaXB0Ll9fZmlsZSA9IFwic3JjXFxcXFByZXZpZXdXaXRoVmFyaWFudFxcXFxtb2R1bGVzXFxcXFZhcmlhbnRDb250cm9scy52dWVcIjtzY3JpcHQuX19zY29wZUlkID0gXCJkYXRhLXYtZjE1Mzc0N2ZcIjtleHBvcnQgZGVmYXVsdCBzY3JpcHQ7IiwgImltcG9ydCB7bG9jYWxpemV9IGZyb20gJ2V4dC5nYWRnZXQuaTE4bic7XG5cbmNvbnN0IGdldEkxOG5NZXNzYWdlcyA9ICgpID0+IHtcblx0cmV0dXJuIHtcblx0XHQnUHJldmlldyBDaGluZXNlIHZhcmlhbnQgY29udmVyc2lvbic6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnUHJldmlldyBDaGluZXNlIHZhcmlhbnQgY29udmVyc2lvbicsXG5cdFx0XHQnemgtaGFucyc6ICfpooTop4jlrZfor43ovazmjaInLFxuXHRcdFx0J3poLWhhbnQnOiAn6aCQ6Ka95a2X6Kme6L2J5o+bJyxcblx0XHR9KSxcblx0XHQnUHJldmlldyB1c2luZyB0aGlzIHZhcmlhbnQ6ICc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnUHJldmlldyB1c2luZyB0aGlzIHZhcmlhbnQ6ICcsXG5cdFx0XHQnemgtaGFucyc6ICfkvb/nlKjor6Xor63oqIDlj5jkvZPmmL7npLrpooTop4jvvJonLFxuXHRcdFx0J3poLWhhbnQnOiAn5L2/55So6Kmy6Kqe6KiA6K6K6auU6aGv56S66aCQ6Ka977yaJyxcblx0XHR9KSxcblx0fTtcbn07XG5cbmNvbnN0IGkxOG5NZXNzYWdlcyA9IGdldEkxOG5NZXNzYWdlcygpO1xuXG5jb25zdCBnZXRNZXNzYWdlOiBHZXRNZXNzYWdlczx0eXBlb2YgaTE4bk1lc3NhZ2VzPiA9IChrZXkpID0+IHtcblx0cmV0dXJuIGkxOG5NZXNzYWdlc1trZXldIHx8IGtleTtcbn07XG5leHBvcnQge2dldE1lc3NhZ2V9O1xuIiwgImltcG9ydCB7cHJvY2Vzc1dpa2lFZGl0b3J9IGZyb20gJy4vbW9kdWxlcy9wcm9jZXNzV2lraUVkaXRvcic7XG5cbihmdW5jdGlvbiBwcmV2aWV3V2l0aFZhcmlhbnRzKCk6IHZvaWQge1xuXHRtdy5ob29rKCd3aWtpcGFnZS5lZGl0Zm9ybScpLmFkZCgoJGVkaXRGb3JtKTogdm9pZCA9PiB7XG5cdFx0cHJvY2Vzc1dpa2lFZGl0b3IoJGVkaXRGb3JtKTtcblx0fSk7XG59KSgpO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUNDLElBQUFBLFlBQWE7O0FDQ2QsSUFBQUMscUJBQW9CQyxRQUFBLGlCQUFBOztBQ0ZwQixJQUFBQyxvQkFBdUJELFFBQUEsaUJBQUE7QUFFdkIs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R2EsS0FBS0MsUUFBUVosSUFBSSxnQkFBZ0IsSUFBSTZCLDBCQUEwQk4sbUJBQW1CO0FBRW5HcEIsMEJBQXdCMkIsR0FBRyxTQUFTUCxtQkFBbUI7QUFDeEQ7O0NNOUVDLFNBQVNRLHNCQUE0QjtBQUNyQ2pDLEtBQUdrQyxLQUFLLG1CQUFtQixFQUFFQyxJQUFLcEMsZUFBb0I7QUFDckRELHNCQUFrQkMsU0FBUztFQUM1QixDQUFDO0FBQ0YsR0FBRzsiLAogICJuYW1lcyI6IFsiY29uZmlnS2V5IiwgImltcG9ydF9leHRfZ2FkZ2V0MyIsICJyZXF1aXJlIiwgImltcG9ydF9leHRfZ2FkZ2V0IiwgInVscyIsICJoYW5zIiwgImhhbnQiLCAibG9jYWxpemUiLCAiZW4iLCAiVkFSSUFOVFMiLCAiZGF0YSIsICJsYWJlbCIsICJpbXBvcnRfY29kZXgiLCAiaW1wb3J0X3Z1ZTIiLCAicHJvcHMiLCAiX19wcm9wcyIsICJlbmFibGVkIiwgInJlZiIsICJpbml0aWFsRW5hYmxlZCIsICJzZWxlY3RlZFZhcmlhbnQiLCAiaW5pdGlhbFZhcmlhbnQiLCAibWVudUl0ZW1zIiwgImNvbXB1dGVkIiwgInZhcmlhbnRzIiwgIndhdGNoIiwgInZhcmlhbnQiLCAib25WYXJpYW50Q2hhbmdlIiwgImdldFNlbGVjdGVkVmFyaWFudCIsICJfc2VsZWN0ZWRWYXJpYW50JHZhbHUiLCAidmFsdWUiLCAiX19leHBvc2UiLCAiaW1wb3J0X3Z1ZTMiLCAiX2hvaXN0ZWRfMSIsICJpZCIsICJyZW5kZXIiLCAiX2N0eCIsICJfY2FjaGUiLCAiJHByb3BzIiwgIiRzZXR1cCIsICIkZGF0YSIsICIkb3B0aW9ucyIsICJvcGVuQmxvY2siLCAiY3JlYXRlRWxlbWVudEJsb2NrIiwgImNyZWF0ZVZOb2RlIiwgIm1vZGVsVmFsdWUiLCAiJGV2ZW50IiwgImNsYXNzIiwgImRlZmF1bHQiLCAid2l0aEN0eCIsICJjcmVhdGVUZXh0Vk5vZGUiLCAidG9EaXNwbGF5U3RyaW5nIiwgImNoZWNrYm94TGFiZWwiLCAiXyIsICJzZWxlY3RMYWJlbCIsICJzZWxlY3RlZCIsICJkaXNhYmxlZCIsICJWYXJpYW50Q29udHJvbHNfZGVmYXVsdCIsICJfX2ZpbGUiLCAiX19zY29wZUlkIiwgIlZhcmlhbnRDb250cm9sc19kZWZhdWx0MiIsICJpbXBvcnRfdnVlNCIsICJpbXBvcnRfZXh0X2dhZGdldDIiLCAiZ2V0STE4bk1lc3NhZ2VzIiwgImkxOG5NZXNzYWdlcyIsICJnZXRNZXNzYWdlIiwgImtleSIsICJwcm9jZXNzV2lraUVkaXRvciIsICIkZWRpdEZvcm0iLCAibXciLCAiY29uZmlnIiwgImdldCIsICJ3Z1BhZ2VDb250ZW50TW9kZWwiLCAid2dVc2VyVmFyaWFudCIsICIkdGVtcGxhdGVTYW5kYm94UHJldmlldyIsICJmaW5kIiwgImxlbmd0aCIsICIkbGF5b3V0IiwgInNldCIsICJ1cmlWYXJpYW50IiwgInV0aWwiLCAiZ2V0UGFyYW1WYWx1ZSIsICJ1c2VyIiwgIm9wdGlvbnMiLCAicm9vdCIsICJkb2N1bWVudCIsICJjcmVhdGVFbGVtZW50IiwgImFwcGVuZCIsICJhcHAiLCAiY3JlYXRlQXBwIiwgIkJvb2xlYW4iLCAibWFwIiwgImNvbnRyb2xzIiwgIm1vdW50IiwgIm1hbmlwdWxhdGVBY3Rpb25VcmwiLCAib3JpZ2luYWxBY3Rpb24iLCAiYXR0ciIsICJNd1VyaSIsICJleHRlbmQiLCAiZ2V0UmVsYXRpdmVQYXRoIiwgIm1hbmlwdWxhdGVWYXJpYW50Q29uZmlnIiwgIm9uIiwgInByZXZpZXdXaXRoVmFyaWFudHMiLCAiaG9vayIsICJhZGQiXQp9Cg==
