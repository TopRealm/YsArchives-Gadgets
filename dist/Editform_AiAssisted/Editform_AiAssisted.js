/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/Editform_AiAssisted}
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

// dist/Editform_AiAssisted/Editform_AiAssisted.js
//! src/Editform_AiAssisted/Editform_AiAssisted.ts
var import_ext_gadget2 = require("ext.gadget.Util");
//! src/Editform_AiAssisted/options.json
var changeTag = "AI_assisted";
var configKey = "gadget-Editform_AiAssisted__Initialized";
var configKeyVe = "gadget-Editform_AiAssisted__Initialized__VE";
var inputId = "editform_ai_assisted";
var targetWikiEditor = ".editCheckboxes .oo-ui-horizontalLayout";
var import_vue = require("vue");
var import_vue2 = require("vue");
var import_codex = require("@wikimedia/codex");
var AssistedCheckbox_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "AssistedCheckbox",
  props: {
    label: {
      type: String,
      required: true
    },
    onChange: {
      type: Function,
      required: true
    }
  },
  setup(__props, {
    expose: __expose
  }) {
    __expose();
    const props = __props;
    const selected = (0, import_vue2.ref)(false);
    (0, import_vue2.watch)(selected, props.onChange);
    const __returned__ = {
      props,
      selected,
      get CdxCheckbox() {
        return import_codex.CdxCheckbox;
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
  return (0, import_vue3.openBlock)(), (0, import_vue3.createBlock)($setup["CdxCheckbox"], {
    modelValue: $setup.selected,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.selected = $event)
  }, {
    default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
      (0, import_vue3.toDisplayString)($props.label),
      1
      /* TEXT */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["modelValue"]);
}
//! src/Editform_AiAssisted/modules/AssistedCheckbox.vue
AssistedCheckbox_default.render = render;
AssistedCheckbox_default.__file = "src\\Editform_AiAssisted\\modules\\AssistedCheckbox.vue";
var AssistedCheckbox_default2 = AssistedCheckbox_default;
//! src/Editform_AiAssisted/modules/processVisualEditor.ts
var import_vue4 = require("vue");
//! src/Editform_AiAssisted/modules/generateChangeTags.ts
var generateChangeTags = ({
  selected,
  originalChangeTags,
  changeTag: changeTag2
}) => {
  return selected ? "".concat(originalChangeTags, ",").concat(changeTag2) : originalChangeTags.replace(",".concat(changeTag2), "");
};
//! src/Editform_AiAssisted/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    AiAssisted: (0, import_ext_gadget.localize)({
      en: "This edited content was assisted by artificial intelligence",
      ja: "この編集内容は人工知能による支援を受けています",
      "zh-hans": "此编辑由人工智能（AI）辅助",
      "zh-hant": "此編輯由人工智能（AI）輔助"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/Editform_AiAssisted/modules/processVisualEditor.ts
var processVisualEditor = () => {
  if (mw.config.get(configKeyVe)) {
    return;
  }
  const {
    target
  } = window.ve.init;
  const {
    saveDialog,
    saveFields
  } = target;
  const {
    $saveCheckboxes
  } = saveDialog;
  if (!$saveCheckboxes.length) {
    return;
  }
  mw.config.set(configKeyVe, true);
  const onChange = (selected) => {
    var _saveFields$wpChangeT, _saveFields$wpChangeT2;
    const originalChangeTags = (_saveFields$wpChangeT = (_saveFields$wpChangeT2 = saveFields.wpChangeTags) === null || _saveFields$wpChangeT2 === void 0 ? void 0 : _saveFields$wpChangeT2.call(saveFields)) !== null && _saveFields$wpChangeT !== void 0 ? _saveFields$wpChangeT : "";
    saveFields.wpChangeTags = () => {
      return generateChangeTags({
        selected,
        originalChangeTags,
        changeTag
      });
    };
  };
  if (!saveDialog.$element.find("#".concat(inputId)).length) {
    const root = document.createElement("div");
    root.id = inputId;
    $saveCheckboxes.append(root);
    (0, import_vue4.createApp)(AssistedCheckbox_default2, {
      label: getMessage("AiAssisted"),
      onChange
    }).mount(root);
  }
  mw.hook("ve.activationComplete").add(() => {
    if (mw.config.get(configKeyVe)) {
      mw.config.set(configKeyVe, false);
    }
  });
};
//! src/Editform_AiAssisted/modules/processWikiEditor.ts
var import_vue5 = require("vue");
var processWikiEditor = ({
  $body,
  $editForm
}) => {
  if (mw.config.get(configKey)) {
    return;
  }
  const $target = $editForm.find(targetWikiEditor);
  if (!$target.length) {
    return;
  }
  mw.config.set(configKey, true);
  let $wpChangeTags = $body.find("input[name=wpChangeTags]");
  if (!$wpChangeTags.length) {
    $wpChangeTags = $("<input>").attr({
      id: "wpChangeTags",
      name: "wpChangeTags",
      type: "hidden",
      value: ""
    });
    $body.prepend($wpChangeTags);
  }
  const onChange = (selected) => {
    var _$wpChangeTags$val$to, _$wpChangeTags$val;
    $wpChangeTags.val(generateChangeTags({
      selected,
      originalChangeTags: (_$wpChangeTags$val$to = (_$wpChangeTags$val = $wpChangeTags.val()) === null || _$wpChangeTags$val === void 0 ? void 0 : _$wpChangeTags$val.toString()) !== null && _$wpChangeTags$val$to !== void 0 ? _$wpChangeTags$val$to : "",
      changeTag
    }));
  };
  if (!$body.find("#".concat(inputId)).length) {
    const root = document.createElement("div");
    root.id = inputId;
    $target.append(root);
    (0, import_vue5.createApp)(AssistedCheckbox_default2, {
      label: getMessage("AiAssisted"),
      onChange
    }).mount(root);
  }
};
//! src/Editform_AiAssisted/Editform_AiAssisted.ts
void (0, import_ext_gadget2.getBody)().then(function editForm($body) {
  mw.hook("wikipage.editform").add(($editForm) => {
    processWikiEditor({
      $body,
      $editForm
    });
  });
  mw.hook("ve.saveDialog.stateChanged").add(() => {
    processVisualEditor();
  });
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL0VkaXRmb3JtX0FpQXNzaXN0ZWQvRWRpdGZvcm1fQWlBc3Npc3RlZC50cyIsICJzcmMvRWRpdGZvcm1fQWlBc3Npc3RlZC9vcHRpb25zLmpzb24iLCAiZGlzdC9FZGl0Zm9ybV9BaUFzc2lzdGVkL3NyYy9FZGl0Zm9ybV9BaUFzc2lzdGVkL21vZHVsZXMvQXNzaXN0ZWRDaGVja2JveC52dWUiLCAic2ZjLXRlbXBsYXRlOkU6XFxnaFJlcG9cXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcc3JjXFxFZGl0Zm9ybV9BaUFzc2lzdGVkXFxtb2R1bGVzXFxBc3Npc3RlZENoZWNrYm94LnZ1ZT90eXBlPXRlbXBsYXRlIiwgInNyYy9FZGl0Zm9ybV9BaUFzc2lzdGVkL21vZHVsZXMvQXNzaXN0ZWRDaGVja2JveC52dWUiLCAic3JjL0VkaXRmb3JtX0FpQXNzaXN0ZWQvbW9kdWxlcy9wcm9jZXNzVmlzdWFsRWRpdG9yLnRzIiwgInNyYy9FZGl0Zm9ybV9BaUFzc2lzdGVkL21vZHVsZXMvZ2VuZXJhdGVDaGFuZ2VUYWdzLnRzIiwgInNyYy9FZGl0Zm9ybV9BaUFzc2lzdGVkL21vZHVsZXMvaTE4bi50cyIsICJzcmMvRWRpdGZvcm1fQWlBc3Npc3RlZC9tb2R1bGVzL3Byb2Nlc3NXaWtpRWRpdG9yLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQge2dldEJvZHl9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5pbXBvcnQge3Byb2Nlc3NWaXN1YWxFZGl0b3J9IGZyb20gJy4vbW9kdWxlcy9wcm9jZXNzVmlzdWFsRWRpdG9yJztcbmltcG9ydCB7cHJvY2Vzc1dpa2lFZGl0b3J9IGZyb20gJy4vbW9kdWxlcy9wcm9jZXNzV2lraUVkaXRvcic7XG5cbi8qKlxuICogQGRlc2NyaXB0aW9uIEFJ6L6F5Yqp57yW6L6R54m55q6K5aOw5piOXG4gKi9cbnZvaWQgZ2V0Qm9keSgpLnRoZW4oZnVuY3Rpb24gZWRpdEZvcm0oJGJvZHk6IEpRdWVyeTxIVE1MQm9keUVsZW1lbnQ+KTogdm9pZCB7XG5cdG13Lmhvb2soJ3dpa2lwYWdlLmVkaXRmb3JtJykuYWRkKCgkZWRpdEZvcm0pOiB2b2lkID0+IHtcblx0XHRwcm9jZXNzV2lraUVkaXRvcih7XG5cdFx0XHQkYm9keSxcblx0XHRcdCRlZGl0Rm9ybSxcblx0XHR9KTtcblx0fSk7XG5cblx0bXcuaG9vaygndmUuc2F2ZURpYWxvZy5zdGF0ZUNoYW5nZWQnKS5hZGQoKCk6IHZvaWQgPT4ge1xuXHRcdHByb2Nlc3NWaXN1YWxFZGl0b3IoKTtcblx0fSk7XG59KTtcbiIsICJ7XG5cdFwiY2hhbmdlVGFnXCI6IFwiQUlfYXNzaXN0ZWRcIixcblx0XCJjb25maWdLZXlcIjogXCJnYWRnZXQtRWRpdGZvcm1fQWlBc3Npc3RlZF9fSW5pdGlhbGl6ZWRcIixcblx0XCJjb25maWdLZXlWZVwiOiBcImdhZGdldC1FZGl0Zm9ybV9BaUFzc2lzdGVkX19Jbml0aWFsaXplZF9fVkVcIixcblx0XCJpbnB1dElkXCI6IFwiZWRpdGZvcm1fYWlfYXNzaXN0ZWRcIixcblx0XCJ0YXJnZXRXaWtpRWRpdG9yXCI6IFwiLmVkaXRDaGVja2JveGVzIC5vby11aS1ob3Jpem9udGFsTGF5b3V0XCJcbn1cbiIsICI8c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHtyZWYsIHdhdGNofSBmcm9tICd2dWUnO1xuaW1wb3J0IHtDZHhDaGVja2JveH0gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuXHRsYWJlbDogc3RyaW5nO1xuXHRvbkNoYW5nZTogKHNlbGVjdGVkOiBib29sZWFuKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3Qgc2VsZWN0ZWQgPSByZWYoZmFsc2UpO1xuXG53YXRjaChzZWxlY3RlZCwgcHJvcHMub25DaGFuZ2UpO1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1jaGVja2JveCB2LW1vZGVsPVwic2VsZWN0ZWRcIj57eyBsYWJlbCB9fTwvY2R4LWNoZWNrYm94PlxuPC90ZW1wbGF0ZT5cbiIsICJpbXBvcnQgeyB0b0Rpc3BsYXlTdHJpbmcgYXMgX3RvRGlzcGxheVN0cmluZywgY3JlYXRlVGV4dFZOb2RlIGFzIF9jcmVhdGVUZXh0Vk5vZGUsIHdpdGhDdHggYXMgX3dpdGhDdHgsIG9wZW5CbG9jayBhcyBfb3BlbkJsb2NrLCBjcmVhdGVCbG9jayBhcyBfY3JlYXRlQmxvY2sgfSBmcm9tIFwidnVlXCJcblxuZXhwb3J0IGZ1bmN0aW9uIHJlbmRlcihfY3R4LCBfY2FjaGUsICRwcm9wcywgJHNldHVwLCAkZGF0YSwgJG9wdGlvbnMpIHtcbiAgcmV0dXJuIChfb3BlbkJsb2NrKCksIF9jcmVhdGVCbG9jaygkc2V0dXBbXCJDZHhDaGVja2JveFwiXSwge1xuICAgIG1vZGVsVmFsdWU6ICRzZXR1cC5zZWxlY3RlZCxcbiAgICBcIm9uVXBkYXRlOm1vZGVsVmFsdWVcIjogX2NhY2hlWzBdIHx8IChfY2FjaGVbMF0gPSAkZXZlbnQgPT4gKCgkc2V0dXAuc2VsZWN0ZWQpID0gJGV2ZW50KSlcbiAgfSwge1xuICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgIF9jcmVhdGVUZXh0Vk5vZGUoX3RvRGlzcGxheVN0cmluZygkcHJvcHMubGFiZWwpLCAxIC8qIFRFWFQgKi8pXG4gICAgXSksXG4gICAgXzogMSAvKiBTVEFCTEUgKi9cbiAgfSwgOCAvKiBQUk9QUyAqLywgW1wibW9kZWxWYWx1ZVwiXSkpXG59IiwgImltcG9ydCBzY3JpcHQgZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxZc0FyY2hpdmVzLUdhZGdldHNcXFxcc3JjXFxcXEVkaXRmb3JtX0FpQXNzaXN0ZWRcXFxcbW9kdWxlc1xcXFxBc3Npc3RlZENoZWNrYm94LnZ1ZT90eXBlPXNjcmlwdFwiO2ltcG9ydCB7IHJlbmRlciB9IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcWXNBcmNoaXZlcy1HYWRnZXRzXFxcXHNyY1xcXFxFZGl0Zm9ybV9BaUFzc2lzdGVkXFxcXG1vZHVsZXNcXFxcQXNzaXN0ZWRDaGVja2JveC52dWU/dHlwZT10ZW1wbGF0ZVwiOyBzY3JpcHQucmVuZGVyID0gcmVuZGVyO3NjcmlwdC5fX2ZpbGUgPSBcInNyY1xcXFxFZGl0Zm9ybV9BaUFzc2lzdGVkXFxcXG1vZHVsZXNcXFxcQXNzaXN0ZWRDaGVja2JveC52dWVcIjtleHBvcnQgZGVmYXVsdCBzY3JpcHQ7IiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnfi9FZGl0Zm9ybV9BaUFzc2lzdGVkL29wdGlvbnMuanNvbic7XG5pbXBvcnQgQXNzaXN0ZWRDaGVja2JveCBmcm9tICcuL0Fzc2lzdGVkQ2hlY2tib3gudnVlJztcbmltcG9ydCB7Y3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IHtnZW5lcmF0ZUNoYW5nZVRhZ3N9IGZyb20gJy4vZ2VuZXJhdGVDaGFuZ2VUYWdzJztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcblxuY29uc3QgcHJvY2Vzc1Zpc3VhbEVkaXRvciA9ICgpOiB2b2lkID0+IHtcblx0Ly8gR3VhcmQgYWdhaW5zdCBkb3VibGUgaW5jbHVzaW9uc1xuXHRpZiAobXcuY29uZmlnLmdldChPUFRJT05TLmNvbmZpZ0tleVZlKSkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGNvbnN0IHt0YXJnZXR9ID0gd2luZG93LnZlLmluaXQ7XG5cdGNvbnN0IHtzYXZlRGlhbG9nLCBzYXZlRmllbGRzfSA9IHRhcmdldDtcblx0Y29uc3QgeyRzYXZlQ2hlY2tib3hlc30gPSBzYXZlRGlhbG9nO1xuXHRpZiAoISRzYXZlQ2hlY2tib3hlcy5sZW5ndGgpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHQvLyBTZXQgZ3VhcmRcblx0bXcuY29uZmlnLnNldChPUFRJT05TLmNvbmZpZ0tleVZlLCB0cnVlKTtcblxuXHRjb25zdCBvbkNoYW5nZSA9IChzZWxlY3RlZDogYm9vbGVhbik6IHZvaWQgPT4ge1xuXHRcdGNvbnN0IG9yaWdpbmFsQ2hhbmdlVGFnczogc3RyaW5nID0gc2F2ZUZpZWxkcy53cENoYW5nZVRhZ3M/LigpID8/ICcnO1xuXHRcdHNhdmVGaWVsZHMud3BDaGFuZ2VUYWdzID0gKCk6IHN0cmluZyA9PiB7XG5cdFx0XHRyZXR1cm4gZ2VuZXJhdGVDaGFuZ2VUYWdzKHtcblx0XHRcdFx0c2VsZWN0ZWQsXG5cdFx0XHRcdG9yaWdpbmFsQ2hhbmdlVGFncyxcblx0XHRcdFx0Y2hhbmdlVGFnOiBPUFRJT05TLmNoYW5nZVRhZyxcblx0XHRcdH0pO1xuXHRcdH07XG5cdH07XG5cblx0aWYgKCFzYXZlRGlhbG9nLiRlbGVtZW50LmZpbmQoYCMke09QVElPTlMuaW5wdXRJZH1gKS5sZW5ndGgpIHtcblx0XHRjb25zdCByb290ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdFx0cm9vdC5pZCA9IE9QVElPTlMuaW5wdXRJZDtcblx0XHQkc2F2ZUNoZWNrYm94ZXMuYXBwZW5kKHJvb3QpO1xuXHRcdGNyZWF0ZUFwcChBc3Npc3RlZENoZWNrYm94LCB7XG5cdFx0XHRsYWJlbDogZ2V0TWVzc2FnZSgnQWlBc3Npc3RlZCcpLFxuXHRcdFx0b25DaGFuZ2UsXG5cdFx0fSkubW91bnQocm9vdCk7XG5cdH1cblxuXHQvLyBSZWluaXRpYWxpemF0aW9uIGlzIHJlcXVpcmVkIGZvciBzd2l0Y2hpbmcgYmV0d2VlbiBWaXN1YWxFZGl0b3IgYW5kIE5ldyBXaWtpdGV4dCBFZGl0b3IgKDIwMTcpXG5cdG13Lmhvb2soJ3ZlLmFjdGl2YXRpb25Db21wbGV0ZScpLmFkZCgoKSA9PiB7XG5cdFx0aWYgKG13LmNvbmZpZy5nZXQoT1BUSU9OUy5jb25maWdLZXlWZSkpIHtcblx0XHRcdG13LmNvbmZpZy5zZXQoT1BUSU9OUy5jb25maWdLZXlWZSwgZmFsc2UpO1xuXHRcdH1cblx0fSk7XG59O1xuXG5leHBvcnQge3Byb2Nlc3NWaXN1YWxFZGl0b3J9O1xuIiwgImNvbnN0IGdlbmVyYXRlQ2hhbmdlVGFncyA9ICh7XG5cdHNlbGVjdGVkLFxuXHRvcmlnaW5hbENoYW5nZVRhZ3MsXG5cdGNoYW5nZVRhZyxcbn06IHtcblx0c2VsZWN0ZWQ6IGJvb2xlYW47XG5cdG9yaWdpbmFsQ2hhbmdlVGFnczogc3RyaW5nO1xuXHRjaGFuZ2VUYWc6IHN0cmluZztcbn0pOiBzdHJpbmcgPT4ge1xuXHRyZXR1cm4gc2VsZWN0ZWQgPyBgJHtvcmlnaW5hbENoYW5nZVRhZ3N9LCR7Y2hhbmdlVGFnfWAgOiBvcmlnaW5hbENoYW5nZVRhZ3MucmVwbGFjZShgLCR7Y2hhbmdlVGFnfWAsICcnKTtcbn07XG5cbmV4cG9ydCB7Z2VuZXJhdGVDaGFuZ2VUYWdzfTtcbiIsICJpbXBvcnQge2xvY2FsaXplfSBmcm9tICdleHQuZ2FkZ2V0LmkxOG4nO1xuXG5jb25zdCBnZXRJMThuTWVzc2FnZXMgPSAoKSA9PiB7XG5cdHJldHVybiB7XG5cdFx0QWlBc3Npc3RlZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdUaGlzIGVkaXRlZCBjb250ZW50IHdhcyBhc3Npc3RlZCBieSBhcnRpZmljaWFsIGludGVsbGlnZW5jZScsXG5cdFx0XHRqYTogJ+OBk+OBrue3qOmbhuWGheWuueOBr+S6uuW3peefpeiDveOBq+OCiOOCi+aUr+aPtOOCkuWPl+OBkeOBpuOBhOOBvuOBmScsXG5cdFx0XHQnemgtaGFucyc6ICfmraTnvJbovpHnlLHkurrlt6Xmmbrog73vvIhBSe+8iei+heWKqScsXG5cdFx0XHQnemgtaGFudCc6ICfmraTnt6jovK/nlLHkurrlt6Xmmbrog73vvIhBSe+8iei8lOWKqScsXG5cdFx0fSksXG5cdH07XG59O1xuXG5jb25zdCBpMThuTWVzc2FnZXMgPSBnZXRJMThuTWVzc2FnZXMoKTtcblxuY29uc3QgZ2V0TWVzc2FnZTogR2V0TWVzc2FnZXM8dHlwZW9mIGkxOG5NZXNzYWdlcz4gPSAoa2V5KSA9PiB7XG5cdHJldHVybiBpMThuTWVzc2FnZXNba2V5XSB8fCBrZXk7XG59O1xuXG5leHBvcnQge2dldE1lc3NhZ2V9O1xuIiwgImltcG9ydCAnLi9wcm9jZXNzV2lraUVkaXRvci5sZXNzJztcbmltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnfi9FZGl0Zm9ybV9BaUFzc2lzdGVkL29wdGlvbnMuanNvbic7XG5pbXBvcnQgQXNzaXN0ZWRDaGVja2JveCBmcm9tICcuL0Fzc2lzdGVkQ2hlY2tib3gudnVlJztcbmltcG9ydCB7Y3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IHtnZW5lcmF0ZUNoYW5nZVRhZ3N9IGZyb20gJy4vZ2VuZXJhdGVDaGFuZ2VUYWdzJztcbmltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcblxuY29uc3QgcHJvY2Vzc1dpa2lFZGl0b3IgPSAoeyRib2R5LCAkZWRpdEZvcm19OiB7JGJvZHk6IEpRdWVyeTxIVE1MQm9keUVsZW1lbnQ+OyAkZWRpdEZvcm0/OiBKUXVlcnl9KTogdm9pZCA9PiB7XG5cdC8vIEd1YXJkIGFnYWluc3QgZG91YmxlIGluY2x1c2lvbnNcblx0aWYgKG13LmNvbmZpZy5nZXQoT1BUSU9OUy5jb25maWdLZXkpKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgJHRhcmdldDogSlF1ZXJ5ID0gKCRlZGl0Rm9ybSBhcyBKUXVlcnkpLmZpbmQoT1BUSU9OUy50YXJnZXRXaWtpRWRpdG9yKTtcblx0aWYgKCEkdGFyZ2V0Lmxlbmd0aCkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdG13LmNvbmZpZy5zZXQoT1BUSU9OUy5jb25maWdLZXksIHRydWUpO1xuXG5cdGxldCAkd3BDaGFuZ2VUYWdzOiBKUXVlcnkgPSAkYm9keS5maW5kKCdpbnB1dFtuYW1lPXdwQ2hhbmdlVGFnc10nKTtcblx0aWYgKCEkd3BDaGFuZ2VUYWdzLmxlbmd0aCkge1xuXHRcdCR3cENoYW5nZVRhZ3MgPSAkKCc8aW5wdXQ+JykuYXR0cih7XG5cdFx0XHRpZDogJ3dwQ2hhbmdlVGFncycsXG5cdFx0XHRuYW1lOiAnd3BDaGFuZ2VUYWdzJyxcblx0XHRcdHR5cGU6ICdoaWRkZW4nLFxuXHRcdFx0dmFsdWU6ICcnLFxuXHRcdH0pO1xuXHRcdCRib2R5LnByZXBlbmQoJHdwQ2hhbmdlVGFncyk7XG5cdH1cblxuXHRjb25zdCBvbkNoYW5nZSA9IChzZWxlY3RlZDogYm9vbGVhbik6IHZvaWQgPT4ge1xuXHRcdCR3cENoYW5nZVRhZ3MudmFsKFxuXHRcdFx0Z2VuZXJhdGVDaGFuZ2VUYWdzKHtcblx0XHRcdFx0c2VsZWN0ZWQsXG5cdFx0XHRcdG9yaWdpbmFsQ2hhbmdlVGFnczogJHdwQ2hhbmdlVGFncy52YWwoKT8udG9TdHJpbmcoKSA/PyAnJyxcblx0XHRcdFx0Y2hhbmdlVGFnOiBPUFRJT05TLmNoYW5nZVRhZyxcblx0XHRcdH0pXG5cdFx0KTtcblx0fTtcblxuXHRpZiAoISRib2R5LmZpbmQoYCMke09QVElPTlMuaW5wdXRJZH1gKS5sZW5ndGgpIHtcblx0XHRjb25zdCByb290ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG5cdFx0cm9vdC5pZCA9IE9QVElPTlMuaW5wdXRJZDtcblx0XHQkdGFyZ2V0LmFwcGVuZChyb290KTtcblx0XHRjcmVhdGVBcHAoQXNzaXN0ZWRDaGVja2JveCwge1xuXHRcdFx0bGFiZWw6IGdldE1lc3NhZ2UoJ0FpQXNzaXN0ZWQnKSxcblx0XHRcdG9uQ2hhbmdlLFxuXHRcdH0pLm1vdW50KHJvb3QpO1xuXHR9XG59O1xuXG5leHBvcnQge3Byb2Nlc3NXaWtpRWRpdG9yfTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEscUJBQXNCQyxRQUFBLGlCQUFBOztBQ0NyQixJQUFBQyxZQUFhO0FBQ2IsSUFBQUMsWUFBYTtBQUNiLElBQUFDLGNBQWU7QUFDZixJQUFBQyxVQUFXO0FBQ1gsSUFBQUMsbUJBQW9COztBQ0pyQixJQUFBQyxjQUF5Qk4sUUFBQSxLQUFBO0FBQ3pCLElBQUFPLGVBQTBCUCxRQUFBLGtCQUFBOzs7Ozs7Ozs7Ozs7Ozs7OztBQUUxQixVQUFNUSxRQUFRQztBQUtkLFVBQU1DLFlBQUEsR0FBV0osWUFBQUssS0FBSSxLQUFLO0FBRTFCLEtBQUEsR0FBQUwsWUFBQU0sT0FBTUYsVUFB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QVk7TUFDOUJuQztJQUNELENBQUMsRUFBRThELE1BQU1OLElBQUk7RUFDZDtBQUNEOztBUjNDQSxNQUFBLEdBQUt0RSxtQkFBQStGLFNBQVEsRUFBRUMsS0FBSyxTQUFTQyxTQUFTaEIsT0FBc0M7QUFDM0U3QixLQUFHeUIsS0FBSyxtQkFBbUIsRUFBRUMsSUFBS0ksZUFBb0I7QUFDckRGLHNCQUFrQjtNQUNqQkM7TUFDQUM7SUFDRCxDQUFDO0VBQ0YsQ0FBQztBQUVEOUIsS0FBR3lCLEtBQUssNEJBQTRCLEVBQUVDLElBQUksTUFBWTtBQUNyRDNCLHdCQUFvQjtFQUNyQixDQUFDO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X2V4dF9nYWRnZXQyIiwgInJlcXVpcmUiLCAiY2hhbmdlVGFnIiwgImNvbmZpZ0tleSIsICJjb25maWdLZXlWZSIsICJpbnB1dElkIiwgInRhcmdldFdpa2lFZGl0b3IiLCAiaW1wb3J0X3Z1ZTIiLCAiaW1wb3J0X2NvZGV4IiwgInByb3BzIiwgIl9fcHJvcHMiLCAic2VsZWN0ZWQiLCAicmVmIiwgIndhdGNoIiwgIm9uQ2hhbmdlIiwgImltcG9ydF92dWUzIiwgInJlbmRlciIsICJfY3R4IiwgIl9jYWNoZSIsICIkcHJvcHMiLCAiJHNldHVwIiwgIiRkYXRhIiwgIiRvcHRpb25zIiwgIm9wZW5CbG9jayIsICJjcmVhdGVCbG9jayIsICJtb2RlbFZhbHVlIiwgIiRldmVudCIsICJkZWZhdWx0IiwgIndpdGhDdHgiLCAiY3JlYXRlVGV4dFZOb2RlIiwgInRvRGlzcGxheVN0cmluZyIsICJsYWJlbCIsICJfIiwgIkFzc2lzdGVkQ2hlY2tib3hfZGVmYXVsdCIsICJfX2ZpbGUiLCAiQXNzaXN0ZWRDaGVja2JveF9kZWZhdWx0MiIsICJpbXBvcnRfdnVlNCIsICJnZW5lcmF0ZUNoYW5nZVRhZ3MiLCAib3JpZ2luYWxDaGFuZ2VUYWdzIiwgImNoYW5nZVRhZzIiLCAiY29uY2F0IiwgInJlcGxhY2UiLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAiZ2V0STE4bk1lc3NhZ2VzIiwgIkFpQXNzaXN0ZWQiLCAibG9jYWxpemUiLCAiZW4iLCAiamEiLCAiaTE4bk1lc3NhZ2VzIiwgImdldE1lc3NhZ2UiLCAia2V5IiwgInByb2Nlc3NWaXN1YWxFZGl0b3IiLCAibXciLCAiY29uZmlnIiwgImdldCIsICJ0YXJnZXQiLCAid2luZG93IiwgInZlIiwgImluaXQiLCAic2F2ZURpYWxvZyIsICJzYXZlRmllbGRzIiwgIiRzYXZlQ2hlY2tib3hlcyIsICJsZW5ndGgiLCAic2V0IiwgIl9zYXZlRmllbGRzJHdwQ2hhbmdlVCIsICJfc2F2ZUZpZWxkcyR3cENoYW5nZVQyIiwgIndwQ2hhbmdlVGFncyIsICJjYWxsIiwgIiRlbGVtZW50IiwgImZpbmQiLCAicm9vdCIsICJkb2N1bWVudCIsICJjcmVhdGVFbGVtZW50IiwgImlkIiwgImFwcGVuZCIsICJjcmVhdGVBcHAiLCAibW91bnQiLCAiaG9vayIsICJhZGQiLCAiaW1wb3J0X3Z1ZTUiLCAicHJvY2Vzc1dpa2lFZGl0b3IiLCAiJGJvZHkiLCAiJGVkaXRGb3JtIiwgIiR0YXJnZXQiLCAiJHdwQ2hhbmdlVGFncyIsICIkIiwgImF0dHIiLCAibmFtZSIsICJ0eXBlIiwgInZhbHVlIiwgInByZXBlbmQiLCAiXyR3cENoYW5nZVRhZ3MkdmFsJHRvIiwgIl8kd3BDaGFuZ2VUYWdzJHZhbCIsICJ2YWwiLCAidG9TdHJpbmciLCAiZ2V0Qm9keSIsICJ0aGVuIiwgImVkaXRGb3JtIl0KfQo=
