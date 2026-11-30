/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://zh.wikipedia.org/wiki/User:Xiplus/js/userRightsManager.js}
 * @base {@link https://en.wikipedia.org/wiki/User:MusikAnimal/userRightsManager.js}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/src/branch/master/src/UserRightsManager}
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

// dist/UserRightsManager/UserRightsManager.js
//! src/UserRightsManager/UserRightsManager.ts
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
var import_ext_gadget3 = require("ext.gadget.Util");
//! src/UserRightsManager/modules/getPagePermissions.ts
var getPagePermissions = () => {
  const {
    wgPageName
  } = mw.config.get();
  const pagePermissions = {
    "LIB_talk:权限申请/申请巡查回退权": "patroller",
    "LIB_talk:权限申请/申请优质编辑者": "autopatrolled",
    "LIB_talk:权限申请/申请确认用户权": "confirmed",
    "LIB_talk:权限申请/申请大量消息发送权": "massmessage-sender",
    "LIB_talk:权限申请/申请导入权": "importer",
    "LIB_talk:权限申请/申请模板编辑权": "templateeditor",
    "LIB_talk:权限申请/申请机器人权限": "bot"
  };
  let permission = null;
  for (var _i = 0, _Object$entries = Object.entries(pagePermissions); _i < _Object$entries.length; _i++) {
    const [pageName, pagePermission] = _Object$entries[_i];
    if (pageName === wgPageName) {
      permission = pagePermission;
    } else {
      continue;
    }
  }
  return permission;
};
//! src/UserRightsManager/modules/showDialog.ts
var import_vue4 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
var import_vue2 = require("vue");
//! src/UserRightsManager/modules/morebits.ts
var Morebits = window.Morebits;
//! src/UserRightsManager/options.json
var userRightsManagerSummary = "（[[MediaWiki:Gadget-UserRightsManager.js|UserRightsManager]]）";
var version = "2.0";
//! src/UserRightsManager/modules/api.ts
var import_ext_gadget = require("ext.gadget.Util");
var api = (0, import_ext_gadget.initMwApi)("morebits.js; UserRightsManager/".concat(version));
//! src/UserRightsManager/modules/getPermissionNames.ts
var getPermissionNames = (permission) => {
  const permissionNames = {
    patroller: "巡查员",
    autopatrolled: "优质编辑者",
    confirmed: "确认用户",
    "massmessage-sender": "大量消息发送者",
    importer: "导入者",
    templateeditor: "模板编辑员",
    bot: "机器人",
    "rnrsverify-exempt": "实名制验证豁免",
    "ipblock-exempt": "IP封禁豁免"
  };
  let permissionName = null;
  for (var _i2 = 0, _Object$entries2 = Object.entries(permissionNames); _i2 < _Object$entries2.length; _i2++) {
    const [right, name] = _Object$entries2[_i2];
    if (permission === right) {
      permissionName = name;
    } else {
      continue;
    }
  }
  return permissionName;
};
//! src/UserRightsManager/modules/assignPermission.ts
var assignPermission = ({
  userName,
  permission,
  summary,
  revId,
  expiry
}) => {
  const permaLink = "[[Special:PermaLink/".concat(revId, "#User:").concat(userName, "|权限申请]]");
  let fullSummary = "+".concat(getPermissionNames(permission), "；").concat(permaLink);
  if (summary !== "") {
    fullSummary += "；".concat(summary);
  }
  fullSummary += userRightsManagerSummary;
  const params = {
    action: "userrights",
    user: userName.replace(/ /g, "_"),
    reason: fullSummary,
    add: [permission],
    expiry: expiry === "" ? "infinity" : expiry
  };
  if (permission === "patroller" && expiry === "infinite") {
    params.remove = "autoreviewer";
  }
  return api.postWithToken("userrights", params);
};
//! src/UserRightsManager/modules/getTemplates.ts
var getPermissionTemplate = (permission) => {
  const permissionTemplates = {
    patroller: "Patrol granted",
    autopatrolled: "Autopatrol granted",
    "massmessage-sender": "MMS granted",
    templateeditor: "Template editor granted",
    importer: "Importer granted"
  };
  let template = null;
  for (var _i3 = 0, _Object$entries3 = Object.entries(permissionTemplates); _i3 < _Object$entries3.length; _i3++) {
    const [pagePermission, templateName] = _Object$entries3[_i3];
    if (permission === pagePermission) {
      template = templateName;
    } else {
      continue;
    }
  }
  return template;
};
//! src/UserRightsManager/modules/issueTemplate.ts
var issueTemplate = ({
  userName,
  permission,
  watch
}) => {
  const permissionTemplate = getPermissionTemplate(permission);
  if (!permissionTemplate) {
    return;
  }
  const permissionName = getPermissionNames(permission);
  const talkPage = "User talk:".concat(userName.replace(/ /g, "_"));
  const params = {
    action: "edit",
    format: "json",
    title: talkPage,
    appendtext: "\n\n{{".concat("subst:", permissionTemplate, "}}"),
    summary: "根据共识授予".concat(permissionName).concat(userRightsManagerSummary),
    watchlist: watch ? "watch" : "unwatch"
  };
  return api.postWithEditToken(params);
};
//! src/UserRightsManager/modules/markAsDone.ts
var tagLine = userRightsManagerSummary;
var queryRevisions = /* @__PURE__ */ (function() {
  var _ref = _asyncToGenerator(function* (titles, rvsection) {
    const params = {
      titles,
      rvsection,
      action: "query",
      format: "json",
      formatversion: "2",
      prop: "revisions",
      curtimestamp: true,
      rvprop: ["content", "timestamp"],
      rvslots: "main"
    };
    return yield api.get(params);
  });
  return function queryRevisions2(_x, _x2) {
    return _ref.apply(this, arguments);
  };
})();
var markAsDone = ({
  userName,
  index,
  closingRemarks
}) => {
  const {
    wgPageName,
    wgUserName
  } = mw.config.get();
  const sectionNode = document.getElementById("User:".concat(userName.replace(/"/g, ".22").replace(/ /g, "_")).concat(index !== null && index !== void 0 ? index : ""));
  const sectionNumber = $(sectionNode).siblings(".mw-editsection").find("a:not(.mw-editsection-visualeditor)[href*=edit]").prop("href").match(/section=(\d+)/)[1];
  let basetimestamp;
  let curtimestamp;
  let content;
  let revision;
  return queryRevisions(wgPageName, sectionNumber).then((data) => {
    if (!data["query"] || !data["query"].pages) {
      return $.Deferred().reject("unknown");
    }
    const {
      pages
    } = data["query"];
    const [page] = pages;
    if (!page || page.invalid) {
      return $.Deferred().reject("invalidtitle");
    }
    if (page.missing) {
      return $.Deferred().reject("nocreate-missing");
    }
    [revision] = page.revisions;
    if (revision) {
      ({
        slots: {
          main: {
            content
          }
        },
        timestamp: basetimestamp
      } = revision);
    }
    curtimestamp = data["curtimestamp"];
    return $.Deferred().resolve();
  }).then(() => {
    content = content.trim();
    content = content.replace(/(:\s*{{Status)(\|.*?)?}}/i, "$1|+}}");
    content += closingRemarks;
    const editParams = {
      action: "edit",
      format: "json",
      formatversion: "2",
      title: wgPageName,
      section: sectionNumber,
      text: content,
      summary: "/* User:".concat(userName, " */ 完成").concat(tagLine),
      basetimestamp,
      starttimestamp: curtimestamp,
      nocreate: true
    };
    if (wgUserName) {
      editParams.assert = "user";
    }
    return api.postWithEditToken(editParams);
  });
};
//! src/UserRightsManager/modules/useUls.ts
var import_ext_gadget2 = require("ext.gadget.i18n");
var uls = (hans, hant = hans) => (0, import_ext_gadget2.localize)({
  "zh-hans": hans,
  "zh-hant": hant,
  en: hans
});
var App_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  ...{
    inheritAttrs: false
  },
  __name: "App",
  props: {
    userName: {
      type: String,
      required: true
    },
    permission: {
      type: null,
      required: true
    },
    index: {
      type: String,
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
    var _getPermissionNames;
    __expose();
    const props = __props;
    const open = (0, import_vue2.ref)(true);
    const submitting = (0, import_vue2.ref)(false);
    const rightsChangeSummary = (0, import_vue2.ref)("");
    const expiry = (0, import_vue2.ref)("infinite");
    const customExpiry = (0, import_vue2.ref)("");
    const closingRemarks = (0, import_vue2.ref)("{{done}}--~~~~");
    const watchTalkPage = (0, import_vue2.ref)(false);
    const rightLog = (0, import_vue2.ref)(uls("获取中", "取得中"));
    const permissionName = (_getPermissionNames = getPermissionNames(props.permission)) !== null && _getPermissionNames !== void 0 ? _getPermissionNames : "";
    const permissionTemplate = getPermissionTemplate(props.permission);
    const logUrl = mw.util.getUrl("Special:Log/rights", {
      type: "rights",
      page: "User:".concat(props.userName)
    });
    const expiryItems = [{
      value: "1 day",
      label: "1天"
    }, {
      value: "1 week",
      label: uls("1周", "1週")
    }, {
      value: "1 month",
      label: uls("1个月", "1個月")
    }, {
      value: "3 months",
      label: uls("3个月", "3個月")
    }, {
      value: "6 months",
      label: uls("6个月", "6個月")
    }, {
      value: "1 year",
      label: "1年"
    }, {
      value: "infinite",
      label: uls("没有期限", "沒有期限")
    }, {
      value: "other",
      label: uls("其他时间", "其他時間")
    }];
    const loadRightLog = () => {
      const params = {
        action: "query",
        format: "json",
        list: "logevents",
        leaction: "rights/rights",
        letitle: "User:".concat(props.userName),
        lelimit: 1
      };
      void api.get(params).done((data) => {
        const {
          logevents: logs
        } = data["query"];
        const log = logs[0];
        if (!log) {
          rightLog.value = uls("没有任何日志", "沒有任何日誌");
          return;
        }
        const timestamp = new Morebits.date(log.timestamp).calendar();
        const rights = log.params.newgroups.join("、") || uls("（无）", "（無）");
        rightLog.value = "".concat(timestamp, " ").concat(log.user).concat(uls("将用户组改为", "將使用者群組改為")).concat(rights);
      });
    };
    const close = () => {
      if (!submitting.value) {
        open.value = false;
        props.onClose();
      }
    };
    const submit = /* @__PURE__ */ (function() {
      var _ref2 = _asyncToGenerator(function* () {
        if (submitting.value) {
          return;
        }
        submitting.value = true;
        try {
          const doneData = yield markAsDone({
            userName: props.userName,
            index: props.index,
            closingRemarks: "\n:".concat(closingRemarks.value)
          });
          yield assignPermission({
            userName: props.userName,
            permission: props.permission,
            summary: rightsChangeSummary.value,
            revId: Number.parseInt(doneData["edit"].newrevid, 10),
            expiry: expiry.value === "other" ? customExpiry.value : expiry.value
          });
          if (permissionTemplate) {
            yield issueTemplate({
              userName: props.userName,
              permission: props.permission,
              watch: watchTalkPage.value
            });
          }
          setTimeout(() => location.reload(), 1e3);
        } catch (error) {
          submitting.value = false;
          void mw.notify(String(error), {
            tag: "UserRightsManager",
            type: "error"
          });
        }
      });
      return function submit2() {
        return _ref2.apply(this, arguments);
      };
    })();
    (0, import_vue2.onMounted)(loadRightLog);
    const __returned__ = {
      props,
      open,
      submitting,
      rightsChangeSummary,
      expiry,
      customExpiry,
      closingRemarks,
      watchTalkPage,
      rightLog,
      permissionName,
      permissionTemplate,
      logUrl,
      expiryItems,
      loadRightLog,
      close,
      submit,
      get CdxCheckbox() {
        return import_codex.CdxCheckbox;
      },
      get CdxDialog() {
        return import_codex.CdxDialog;
      },
      get CdxField() {
        return import_codex.CdxField;
      },
      get CdxSelect() {
        return import_codex.CdxSelect;
      },
      get CdxTextInput() {
        return import_codex.CdxTextInput;
      },
      get uls() {
        return uls;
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
  class: "user-rights-manager__body"
};
var _hoisted_2 = {
  class: "user-rights-manager__log"
};
var _hoisted_3 = ["href"];
var _hoisted_4 = {
  for: "user-rights-manager-summary"
};
var _hoisted_5 = {
  for: "user-rights-manager-summary"
};
var _hoisted_6 = {
  for: "user-rights-manager-custom-expiry"
};
var _hoisted_7 = {
  for: "user-rights-manager-remarks"
};
var _hoisted_8 = {
  key: 2,
  class: "user-rights-manager__status"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue3.openBlock)(), (0, import_vue3.createBlock)($setup["CdxDialog"], {
    open: $setup.open,
    "onUpdate:open": [_cache[5] || (_cache[5] = ($event) => $setup.open = $event), _cache[6] || (_cache[6] = ($event) => $event === false && $setup.close())],
    title: "授予".concat($setup.permissionName).concat($setup.uls("给", "給")).concat($props.userName),
    "use-close-button": true,
    "primary-action": {
      label: $setup.uls("授权", "授權"),
      actionType: "progressive",
      disabled: $setup.submitting
    },
    "default-action": {
      label: "取消",
      disabled: $setup.submitting
    },
    onPrimary: $setup.submit,
    onDefault: $setup.close
  }, {
    default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createElementVNode)("div", _hoisted_1, [(0, import_vue3.createElementVNode)("p", _hoisted_2, [(0, import_vue3.createElementVNode)("a", {
      href: $setup.logUrl,
      target: "_blank",
      rel: "noopener noreferrer"
    }, (0, import_vue3.toDisplayString)($setup.uls("最近权限日志", "最近權限日誌")), 9, _hoisted_3), (0, import_vue3.createTextVNode)(
      " ：" + (0, import_vue3.toDisplayString)($setup.rightLog),
      1
      /* TEXT */
    )]), (0, import_vue3.createVNode)($setup["CdxField"], null, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createElementVNode)(
        "label",
        _hoisted_4,
        (0, import_vue3.toDisplayString)($setup.uls("授权原因", "授權原因")),
        1
        /* TEXT */
      ), (0, import_vue3.createVNode)($setup["CdxTextInput"], {
        id: "user-rights-manager-summary",
        modelValue: $setup.rightsChangeSummary,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.rightsChangeSummary = $event),
        placeholder: "可留空",
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue3.createVNode)($setup["CdxField"], null, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createElementVNode)(
        "label",
        _hoisted_5,
        (0, import_vue3.toDisplayString)($setup.uls("授权期限", "授權期限")),
        1
        /* TEXT */
      ), (0, import_vue3.createVNode)($setup["CdxSelect"], {
        selected: $setup.expiry,
        "onUpdate:selected": _cache[1] || (_cache[1] = ($event) => $setup.expiry = $event),
        "menu-items": $setup.expiryItems,
        disabled: $setup.submitting
      }, null, 8, ["selected", "disabled"])]),
      _: 1
      /* STABLE */
    }), $setup.expiry === "other" ? ((0, import_vue3.openBlock)(), (0, import_vue3.createBlock)($setup["CdxField"], {
      key: 0
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createElementVNode)(
        "label",
        _hoisted_6,
        (0, import_vue3.toDisplayString)($setup.uls("自定义时间", "自訂時間")),
        1
        /* TEXT */
      ), (0, import_vue3.createVNode)($setup["CdxTextInput"], {
        id: "user-rights-manager-custom-expiry",
        modelValue: $setup.customExpiry,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.customExpiry = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    })) : (0, import_vue3.createCommentVNode)("v-if", true), (0, import_vue3.createVNode)($setup["CdxField"], null, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createElementVNode)(
        "label",
        _hoisted_7,
        (0, import_vue3.toDisplayString)($setup.uls("关闭请求留言", "關閉請求留言")),
        1
        /* TEXT */
      ), (0, import_vue3.createVNode)($setup["CdxTextInput"], {
        id: "user-rights-manager-remarks",
        modelValue: $setup.closingRemarks,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.closingRemarks = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), $setup.permissionTemplate ? ((0, import_vue3.openBlock)(), (0, import_vue3.createBlock)($setup["CdxField"], {
      key: 1
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.watchTalkPage,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.watchTalkPage = $event),
        disabled: $setup.submitting
      }, {
        default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
          (0, import_vue3.toDisplayString)($setup.uls("监视用户讨论页", "監視使用者討論頁")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    })) : (0, import_vue3.createCommentVNode)("v-if", true), $setup.submitting ? ((0, import_vue3.openBlock)(), (0, import_vue3.createElementBlock)(
      "p",
      _hoisted_8,
      (0, import_vue3.toDisplayString)($setup.uls("处理中……", "處理中……")),
      1
      /* TEXT */
    )) : (0, import_vue3.createCommentVNode)("v-if", true)])]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "primary-action", "default-action"]);
}
//! src/UserRightsManager/App.vue
App_default.render = render;
App_default.__file = "src\\UserRightsManager\\App.vue";
App_default.__scopeId = "data-v-e1cb351c";
var App_default2 = App_default;
//! src/UserRightsManager/modules/showDialog.ts
var app;
var root;
var showDialog = function showDialog2({
  $body,
  userName,
  permission,
  index
}) {
  if (app) {
    app.unmount();
    app = void 0;
  }
  root === null || root === void 0 || root.remove();
  root = document.createElement("div");
  $body.append(root);
  app = (0, import_vue4.createApp)(App_default2, {
    userName,
    permission,
    index,
    onClose: () => {
      app === null || app === void 0 || app.unmount();
      app = void 0;
      root === null || root === void 0 || root.remove();
      root = void 0;
    }
  });
  app.mount(root);
};
//! src/UserRightsManager/UserRightsManager.ts
void (0, import_ext_gadget3.getBody)().then(($body) => {
  const permission = getPagePermissions();
  if (!permission) {
    return;
  }
  $body.find(".perm-assign-permissions a").on("click", function(event) {
    var _$element$parents$pre;
    event.preventDefault();
    const $element = $(this);
    const userName = mw.util.getParamValue("user", $element.attr("href"));
    if (!userName) {
      return;
    }
    const sectionId = (_$element$parents$pre = $element.parents("dl").prev("h4").find(".mw-headline").attr("id")) !== null && _$element$parents$pre !== void 0 ? _$element$parents$pre : "";
    const index = sectionId === "User:".concat(userName) || sectionId === "User:".concat(userName).replace(/"/g, ".22").replace(/ /g, "_") ? "" : sectionId.replace("User:", "").replace(userName, "").replace(userName.replace(/"/g, ".22").replace(/ /g, "_"), "");
    showDialog({
      $body,
      userName,
      permission,
      index
    });
  });
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL1VzZXJSaWdodHNNYW5hZ2VyL1VzZXJSaWdodHNNYW5hZ2VyLnRzIiwgInNyYy9Vc2VyUmlnaHRzTWFuYWdlci9tb2R1bGVzL2dldFBhZ2VQZXJtaXNzaW9ucy50cyIsICJzcmMvVXNlclJpZ2h0c01hbmFnZXIvbW9kdWxlcy9zaG93RGlhbG9nLnRzIiwgImRpc3QvVXNlclJpZ2h0c01hbmFnZXIvc3JjL1VzZXJSaWdodHNNYW5hZ2VyL0FwcC52dWUiLCAic3JjL1VzZXJSaWdodHNNYW5hZ2VyL21vZHVsZXMvbW9yZWJpdHMudHMiLCAic3JjL1VzZXJSaWdodHNNYW5hZ2VyL29wdGlvbnMuanNvbiIsICJzcmMvVXNlclJpZ2h0c01hbmFnZXIvbW9kdWxlcy9hcGkudHMiLCAic3JjL1VzZXJSaWdodHNNYW5hZ2VyL21vZHVsZXMvZ2V0UGVybWlzc2lvbk5hbWVzLnRzIiwgInNyYy9Vc2VyUmlnaHRzTWFuYWdlci9tb2R1bGVzL2Fzc2lnblBlcm1pc3Npb24udHMiLCAic3JjL1VzZXJSaWdodHNNYW5hZ2VyL21vZHVsZXMvZ2V0VGVtcGxhdGVzLnRzIiwgInNyYy9Vc2VyUmlnaHRzTWFuYWdlci9tb2R1bGVzL2lzc3VlVGVtcGxhdGUudHMiLCAic3JjL1VzZXJSaWdodHNNYW5hZ2VyL21vZHVsZXMvbWFya0FzRG9uZS50cyIsICJzcmMvVXNlclJpZ2h0c01hbmFnZXIvbW9kdWxlcy91c2VVbHMudHMiLCAic2ZjLXRlbXBsYXRlOkU6XFxnaFJlcG9cXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcc3JjXFxVc2VyUmlnaHRzTWFuYWdlclxcQXBwLnZ1ZT90eXBlPXRlbXBsYXRlIiwgInNyYy9Vc2VyUmlnaHRzTWFuYWdlci9BcHAudnVlIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQge2dldEJvZHl9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5pbXBvcnQge2dldFBhZ2VQZXJtaXNzaW9uc30gZnJvbSAnLi9tb2R1bGVzL2dldFBhZ2VQZXJtaXNzaW9ucyc7XG5pbXBvcnQge3Nob3dEaWFsb2d9IGZyb20gJy4vbW9kdWxlcy9zaG93RGlhbG9nJztcblxudm9pZCBnZXRCb2R5KCkudGhlbigoJGJvZHk6IEpRdWVyeTxIVE1MQm9keUVsZW1lbnQ+KTogdm9pZCA9PiB7XG5cdGNvbnN0IHBlcm1pc3Npb24gPSBnZXRQYWdlUGVybWlzc2lvbnMoKTtcblx0aWYgKCFwZXJtaXNzaW9uKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0JGJvZHkuZmluZCgnLnBlcm0tYXNzaWduLXBlcm1pc3Npb25zIGEnKS5vbignY2xpY2snLCBmdW5jdGlvbiAoZXZlbnQpIHtcblx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXG5cdFx0Y29uc3QgJGVsZW1lbnQ6IEpRdWVyeTxIVE1MQW5jaG9yRWxlbWVudD4gPSAkKHRoaXMgYXMgSFRNTEFuY2hvckVsZW1lbnQpO1xuXHRcdGNvbnN0IHVzZXJOYW1lID0gbXcudXRpbC5nZXRQYXJhbVZhbHVlKCd1c2VyJywgJGVsZW1lbnQuYXR0cignaHJlZicpKTtcblx0XHRpZiAoIXVzZXJOYW1lKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0Y29uc3Qgc2VjdGlvbklkOiBzdHJpbmcgPSAkZWxlbWVudC5wYXJlbnRzKCdkbCcpLnByZXYoJ2g0JykuZmluZCgnLm13LWhlYWRsaW5lJykuYXR0cignaWQnKSA/PyAnJztcblx0XHRjb25zdCBpbmRleDogc3RyaW5nID1cblx0XHRcdHNlY3Rpb25JZCA9PT0gYFVzZXI6JHt1c2VyTmFtZX1gIHx8IHNlY3Rpb25JZCA9PT0gYFVzZXI6JHt1c2VyTmFtZX1gLnJlcGxhY2UoL1wiL2csICcuMjInKS5yZXBsYWNlKC8gL2csICdfJylcblx0XHRcdFx0PyAnJ1xuXHRcdFx0XHQ6IHNlY3Rpb25JZFxuXHRcdFx0XHRcdFx0LnJlcGxhY2UoJ1VzZXI6JywgJycpXG5cdFx0XHRcdFx0XHQucmVwbGFjZSh1c2VyTmFtZSwgJycpXG5cdFx0XHRcdFx0XHQucmVwbGFjZSh1c2VyTmFtZS5yZXBsYWNlKC9cIi9nLCAnLjIyJykucmVwbGFjZSgvIC9nLCAnXycpLCAnJyk7XG5cblx0XHRzaG93RGlhbG9nKHskYm9keSwgdXNlck5hbWUsIHBlcm1pc3Npb24sIGluZGV4fSk7XG5cdH0pO1xufSk7XG4iLCAiaW1wb3J0IHR5cGUge1VzZXJSaWdodHN9IGZyb20gJ34vTWFya1JpZ2h0cy9tb2R1bGVzL3R5cGVzJztcblxuY29uc3QgZ2V0UGFnZVBlcm1pc3Npb25zID0gKCk6IFVzZXJSaWdodHMgfCBudWxsID0+IHtcblx0Y29uc3Qge3dnUGFnZU5hbWV9ID0gbXcuY29uZmlnLmdldCgpO1xuXG5cdGNvbnN0IHBhZ2VQZXJtaXNzaW9ucyA9IHtcblx0XHQnTElCX3RhbGs65p2D6ZmQ55Sz6K+3L+eUs+ivt+W3oeafpeWbnumAgOadgyc6ICdwYXRyb2xsZXInLFxuXHRcdCdMSUJfdGFsazrmnYPpmZDnlLPor7cv55Sz6K+35LyY6LSo57yW6L6R6ICFJzogJ2F1dG9wYXRyb2xsZWQnLFxuXHRcdCdMSUJfdGFsazrmnYPpmZDnlLPor7cv55Sz6K+356Gu6K6k55So5oi35p2DJzogJ2NvbmZpcm1lZCcsXG5cdFx0J0xJQl90YWxrOuadg+mZkOeUs+ivty/nlLPor7flpKfph4/mtojmga/lj5HpgIHmnYMnOiAnbWFzc21lc3NhZ2Utc2VuZGVyJyxcblx0XHQnTElCX3RhbGs65p2D6ZmQ55Sz6K+3L+eUs+ivt+WvvOWFpeadgyc6ICdpbXBvcnRlcicsXG5cdFx0J0xJQl90YWxrOuadg+mZkOeUs+ivty/nlLPor7fmqKHmnb/nvJbovpHmnYMnOiAndGVtcGxhdGVlZGl0b3InLFxuXHRcdCdMSUJfdGFsazrmnYPpmZDnlLPor7cv55Sz6K+35py65Zmo5Lq65p2D6ZmQJzogJ2JvdCcsXG5cdH0gYXMgY29uc3Qgc2F0aXNmaWVzIFBhcnRpYWw8UmVjb3JkPHN0cmluZywgVXNlclJpZ2h0cz4+O1xuXG5cdGxldCBwZXJtaXNzaW9uOiBVc2VyUmlnaHRzIHwgbnVsbCA9IG51bGw7XG5cdGZvciAoY29uc3QgW3BhZ2VOYW1lLCBwYWdlUGVybWlzc2lvbl0gb2YgT2JqZWN0LmVudHJpZXMocGFnZVBlcm1pc3Npb25zKSkge1xuXHRcdGlmIChwYWdlTmFtZSA9PT0gd2dQYWdlTmFtZSkge1xuXHRcdFx0cGVybWlzc2lvbiA9IHBhZ2VQZXJtaXNzaW9uO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cdH1cblxuXHRyZXR1cm4gcGVybWlzc2lvbjtcbn07XG5cbmV4cG9ydCB7Z2V0UGFnZVBlcm1pc3Npb25zfTtcbiIsICJpbXBvcnQge3R5cGUgQXBwIGFzIFZ1ZUFwcCwgY3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IEFwcCBmcm9tICcuLi9BcHAudnVlJztcbmltcG9ydCB7VXNlclJpZ2h0c30gZnJvbSAnfi9NYXJrUmlnaHRzL21vZHVsZXMvdHlwZXMnO1xuXG5sZXQgYXBwOiBWdWVBcHA8RWxlbWVudD4gfCB1bmRlZmluZWQ7XG5sZXQgcm9vdDogSFRNTERpdkVsZW1lbnQgfCB1bmRlZmluZWQ7XG5cbmNvbnN0IHNob3dEaWFsb2cgPSBmdW5jdGlvbiBzaG93RGlhbG9nKHtcblx0JGJvZHksXG5cdHVzZXJOYW1lLFxuXHRwZXJtaXNzaW9uLFxuXHRpbmRleCxcbn06IHtcblx0JGJvZHk6IEpRdWVyeTxIVE1MQm9keUVsZW1lbnQ+O1xuXHR1c2VyTmFtZTogc3RyaW5nO1xuXHRwZXJtaXNzaW9uOiBVc2VyUmlnaHRzO1xuXHRpbmRleDogc3RyaW5nO1xufSkge1xuXHRpZiAoYXBwKSB7XG5cdFx0YXBwLnVubW91bnQoKTtcblx0XHRhcHAgPSB1bmRlZmluZWQ7XG5cdH1cblx0cm9vdD8ucmVtb3ZlKCk7XG5cdHJvb3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0JGJvZHkuYXBwZW5kKHJvb3QpO1xuXHRhcHAgPSBjcmVhdGVBcHAoQXBwLCB7XG5cdFx0dXNlck5hbWUsXG5cdFx0cGVybWlzc2lvbixcblx0XHRpbmRleCxcblx0XHRvbkNsb3NlOiAoKSA9PiB7XG5cdFx0XHRhcHA/LnVubW91bnQoKTtcblx0XHRcdGFwcCA9IHVuZGVmaW5lZDtcblx0XHRcdHJvb3Q/LnJlbW92ZSgpO1xuXHRcdFx0cm9vdCA9IHVuZGVmaW5lZDtcblx0XHR9LFxuXHR9KTtcblx0YXBwLm1vdW50KHJvb3QpO1xufTtcblxuZXhwb3J0IHtzaG93RGlhbG9nfTtcbiIsICI8c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHtDZHhDaGVja2JveCwgQ2R4RGlhbG9nLCBDZHhGaWVsZCwgQ2R4U2VsZWN0LCBDZHhUZXh0SW5wdXQsIHR5cGUgTWVudUl0ZW1EYXRhfSBmcm9tICdAd2lraW1lZGlhL2NvZGV4JztcbmltcG9ydCB7b25Nb3VudGVkLCByZWZ9IGZyb20gJ3Z1ZSc7XG5pbXBvcnQge01vcmViaXRzfSBmcm9tICcuL21vZHVsZXMvbW9yZWJpdHMnO1xuaW1wb3J0IHtVc2VyUmlnaHRzfSBmcm9tICd+L01hcmtSaWdodHMvbW9kdWxlcy90eXBlcyc7XG5pbXBvcnQge2FwaX0gZnJvbSAnLi9tb2R1bGVzL2FwaSc7XG5pbXBvcnQge2Fzc2lnblBlcm1pc3Npb259IGZyb20gJy4vbW9kdWxlcy9hc3NpZ25QZXJtaXNzaW9uJztcbmltcG9ydCB7Z2V0UGVybWlzc2lvbk5hbWVzfSBmcm9tICcuL21vZHVsZXMvZ2V0UGVybWlzc2lvbk5hbWVzJztcbmltcG9ydCB7Z2V0UGVybWlzc2lvblRlbXBsYXRlfSBmcm9tICcuL21vZHVsZXMvZ2V0VGVtcGxhdGVzJztcbmltcG9ydCB7aXNzdWVUZW1wbGF0ZX0gZnJvbSAnLi9tb2R1bGVzL2lzc3VlVGVtcGxhdGUnO1xuaW1wb3J0IHttYXJrQXNEb25lfSBmcm9tICcuL21vZHVsZXMvbWFya0FzRG9uZSc7XG5pbXBvcnQge3Vsc30gZnJvbSAnLi9tb2R1bGVzL3VzZVVscyc7XG5kZWZpbmVPcHRpb25zKHtpbmhlcml0QXR0cnM6IGZhbHNlfSk7XG5cbmNvbnN0IHByb3BzID0gZGVmaW5lUHJvcHM8e1xuXHR1c2VyTmFtZTogc3RyaW5nO1xuXHRwZXJtaXNzaW9uOiBVc2VyUmlnaHRzO1xuXHRpbmRleDogc3RyaW5nO1xuXHRvbkNsb3NlOiAoKSA9PiB2b2lkO1xufT4oKTtcblxuY29uc3Qgb3BlbiA9IHJlZih0cnVlKTtcbmNvbnN0IHN1Ym1pdHRpbmcgPSByZWYoZmFsc2UpO1xuY29uc3QgcmlnaHRzQ2hhbmdlU3VtbWFyeSA9IHJlZignJyk7XG5jb25zdCBleHBpcnkgPSByZWYoJ2luZmluaXRlJyk7XG5jb25zdCBjdXN0b21FeHBpcnkgPSByZWYoJycpO1xuY29uc3QgY2xvc2luZ1JlbWFya3MgPSByZWYoJ3t7ZG9uZX19LS1+fn5+Jyk7XG5jb25zdCB3YXRjaFRhbGtQYWdlID0gcmVmKGZhbHNlKTtcbmNvbnN0IHJpZ2h0TG9nID0gcmVmKHVscygn6I635Y+W5LitJywgJ+WPluW+l+S4rScpKTtcblxuY29uc3QgcGVybWlzc2lvbk5hbWUgPSBnZXRQZXJtaXNzaW9uTmFtZXMocHJvcHMucGVybWlzc2lvbikgPz8gJyc7XG5jb25zdCBwZXJtaXNzaW9uVGVtcGxhdGUgPSBnZXRQZXJtaXNzaW9uVGVtcGxhdGUocHJvcHMucGVybWlzc2lvbik7XG5jb25zdCBsb2dVcmwgPSBtdy51dGlsLmdldFVybCgnU3BlY2lhbDpMb2cvcmlnaHRzJywge3R5cGU6ICdyaWdodHMnLCBwYWdlOiBgVXNlcjoke3Byb3BzLnVzZXJOYW1lfWB9KTtcbmNvbnN0IGV4cGlyeUl0ZW1zOiBNZW51SXRlbURhdGFbXSA9IFtcblx0e3ZhbHVlOiAnMSBkYXknLCBsYWJlbDogJzHlpKknfSxcblx0e3ZhbHVlOiAnMSB3ZWVrJywgbGFiZWw6IHVscygnMeWRqCcsICcx6YCxJyl9LFxuXHR7dmFsdWU6ICcxIG1vbnRoJywgbGFiZWw6IHVscygnMeS4quaciCcsICcx5YCL5pyIJyl9LFxuXHR7dmFsdWU6ICczIG1vbnRocycsIGxhYmVsOiB1bHMoJzPkuKrmnIgnLCAnM+WAi+aciCcpfSxcblx0e3ZhbHVlOiAnNiBtb250aHMnLCBsYWJlbDogdWxzKCc25Liq5pyIJywgJzblgIvmnIgnKX0sXG5cdHt2YWx1ZTogJzEgeWVhcicsIGxhYmVsOiAnMeW5tCd9LFxuXHR7dmFsdWU6ICdpbmZpbml0ZScsIGxhYmVsOiB1bHMoJ+ayoeacieacn+mZkCcsICfmspLmnInmnJ/pmZAnKX0sXG5cdHt2YWx1ZTogJ290aGVyJywgbGFiZWw6IHVscygn5YW25LuW5pe26Ze0JywgJ+WFtuS7luaZgumWkycpfSxcbl07XG5cbmNvbnN0IGxvYWRSaWdodExvZyA9ICgpOiB2b2lkID0+IHtcblx0Y29uc3QgcGFyYW1zOiBBcGlRdWVyeUxvZ0V2ZW50c1BhcmFtcyA9IHtcblx0XHRhY3Rpb246ICdxdWVyeScsXG5cdFx0Zm9ybWF0OiAnanNvbicsXG5cdFx0bGlzdDogJ2xvZ2V2ZW50cycsXG5cdFx0bGVhY3Rpb246ICdyaWdodHMvcmlnaHRzJyxcblx0XHRsZXRpdGxlOiBgVXNlcjoke3Byb3BzLnVzZXJOYW1lfWAsXG5cdFx0bGVsaW1pdDogMSxcblx0fTtcblxuXHR2b2lkIGFwaS5nZXQocGFyYW1zKS5kb25lKChkYXRhKSA9PiB7XG5cdFx0Y29uc3Qge2xvZ2V2ZW50czogbG9nc30gPSBkYXRhWydxdWVyeSddIGFzIHtcblx0XHRcdGxvZ2V2ZW50czoge3BhcmFtczoge25ld2dyb3Vwczogc3RyaW5nW119OyB1c2VyOiBzdHJpbmc7IHRpbWVzdGFtcDogc3RyaW5nfVtdO1xuXHRcdH07XG5cdFx0Y29uc3QgbG9nID0gbG9nc1swXTtcblx0XHRpZiAoIWxvZykge1xuXHRcdFx0cmlnaHRMb2cudmFsdWUgPSB1bHMoJ+ayoeacieS7u+S9leaXpeW/lycsICfmspLmnInku7vkvZXml6XoqownKTtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0Y29uc3QgdGltZXN0YW1wID0gbmV3IE1vcmViaXRzLmRhdGUobG9nLnRpbWVzdGFtcCkuY2FsZW5kYXIoKTtcblx0XHRjb25zdCByaWdodHMgPSBsb2cucGFyYW1zLm5ld2dyb3Vwcy5qb2luKCfjgIEnKSB8fCB1bHMoJ++8iOaXoO+8iScsICfvvIjnhKHvvIknKTtcblx0XHRyaWdodExvZy52YWx1ZSA9IGAke3RpbWVzdGFtcH0gJHtsb2cudXNlcn0ke3Vscygn5bCG55So5oi357uE5pS55Li6JywgJ+Wwh+S9v+eUqOiAhee+pOe1hOaUueeCuicpfSR7cmlnaHRzfWA7XG5cdH0pO1xufTtcblxuY29uc3QgY2xvc2UgPSAoKTogdm9pZCA9PiB7XG5cdGlmICghc3VibWl0dGluZy52YWx1ZSkge1xuXHRcdG9wZW4udmFsdWUgPSBmYWxzZTtcblx0XHRwcm9wcy5vbkNsb3NlKCk7XG5cdH1cbn07XG5cbmNvbnN0IHN1Ym1pdCA9IGFzeW5jICgpOiBQcm9taXNlPHZvaWQ+ID0+IHtcblx0aWYgKHN1Ym1pdHRpbmcudmFsdWUpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRzdWJtaXR0aW5nLnZhbHVlID0gdHJ1ZTtcblx0dHJ5IHtcblx0XHRjb25zdCBkb25lRGF0YSA9IGF3YWl0IG1hcmtBc0RvbmUoe1xuXHRcdFx0dXNlck5hbWU6IHByb3BzLnVzZXJOYW1lLFxuXHRcdFx0aW5kZXg6IHByb3BzLmluZGV4LFxuXHRcdFx0Y2xvc2luZ1JlbWFya3M6IGBcXG46JHtjbG9zaW5nUmVtYXJrcy52YWx1ZX1gLFxuXHRcdH0pO1xuXHRcdGF3YWl0IGFzc2lnblBlcm1pc3Npb24oe1xuXHRcdFx0dXNlck5hbWU6IHByb3BzLnVzZXJOYW1lLFxuXHRcdFx0cGVybWlzc2lvbjogcHJvcHMucGVybWlzc2lvbixcblx0XHRcdHN1bW1hcnk6IHJpZ2h0c0NoYW5nZVN1bW1hcnkudmFsdWUsXG5cdFx0XHRyZXZJZDogTnVtYmVyLnBhcnNlSW50KGRvbmVEYXRhWydlZGl0J10ubmV3cmV2aWQgYXMgc3RyaW5nLCAxMCksXG5cdFx0XHRleHBpcnk6IGV4cGlyeS52YWx1ZSA9PT0gJ290aGVyJyA/IGN1c3RvbUV4cGlyeS52YWx1ZSA6IGV4cGlyeS52YWx1ZSxcblx0XHR9KTtcblx0XHRpZiAocGVybWlzc2lvblRlbXBsYXRlKSB7XG5cdFx0XHRhd2FpdCBpc3N1ZVRlbXBsYXRlKHt1c2VyTmFtZTogcHJvcHMudXNlck5hbWUsIHBlcm1pc3Npb246IHByb3BzLnBlcm1pc3Npb24sIHdhdGNoOiB3YXRjaFRhbGtQYWdlLnZhbHVlfSk7XG5cdFx0fVxuXHRcdHNldFRpbWVvdXQoKCkgPT4gbG9jYXRpb24ucmVsb2FkKCksIDEwMDApO1xuXHR9IGNhdGNoIChlcnJvcikge1xuXHRcdHN1Ym1pdHRpbmcudmFsdWUgPSBmYWxzZTtcblx0XHR2b2lkIG13Lm5vdGlmeShTdHJpbmcoZXJyb3IpLCB7dGFnOiAnVXNlclJpZ2h0c01hbmFnZXInLCB0eXBlOiAnZXJyb3InfSk7XG5cdH1cbn07XG5cbm9uTW91bnRlZChsb2FkUmlnaHRMb2cpO1xuPC9zY3JpcHQ+XG5cbjx0ZW1wbGF0ZT5cblx0PGNkeC1kaWFsb2dcblx0XHR2LW1vZGVsOm9wZW49XCJvcGVuXCJcblx0XHQ6dGl0bGU9XCJg5o6I5LqIJHtwZXJtaXNzaW9uTmFtZX0ke3Vscygn57uZJywgJ+e1picpfSR7dXNlck5hbWV9YFwiXG5cdFx0OnVzZS1jbG9zZS1idXR0b249XCJ0cnVlXCJcblx0XHQ6cHJpbWFyeS1hY3Rpb249XCJ7bGFiZWw6IHVscygn5o6I5p2DJywgJ+aOiOasiicpLCBhY3Rpb25UeXBlOiAncHJvZ3Jlc3NpdmUnLCBkaXNhYmxlZDogc3VibWl0dGluZ31cIlxuXHRcdDpkZWZhdWx0LWFjdGlvbj1cIntsYWJlbDogJ+WPlua2iCcsIGRpc2FibGVkOiBzdWJtaXR0aW5nfVwiXG5cdFx0QHByaW1hcnk9XCJzdWJtaXRcIlxuXHRcdEBkZWZhdWx0PVwiY2xvc2VcIlxuXHRcdEB1cGRhdGU6b3Blbj1cIiRldmVudCA9PT0gZmFsc2UgJiYgY2xvc2UoKVwiXG5cdD5cblx0XHQ8ZGl2IGNsYXNzPVwidXNlci1yaWdodHMtbWFuYWdlcl9fYm9keVwiPlxuXHRcdFx0PHAgY2xhc3M9XCJ1c2VyLXJpZ2h0cy1tYW5hZ2VyX19sb2dcIj5cblx0XHRcdFx0PGEgOmhyZWY9XCJsb2dVcmxcIiB0YXJnZXQ9XCJfYmxhbmtcIiByZWw9XCJub29wZW5lciBub3JlZmVycmVyXCI+XG5cdFx0XHRcdFx0e3sgdWxzKCfmnIDov5HmnYPpmZDml6Xlv5cnLCAn5pyA6L+R5qyK6ZmQ5pel6KqMJykgfX1cblx0XHRcdFx0PC9hPlxuXHRcdFx0XHTvvJp7eyByaWdodExvZyB9fVxuXHRcdFx0PC9wPlxuXHRcdFx0PGNkeC1maWVsZD5cblx0XHRcdFx0PGxhYmVsIGZvcj1cInVzZXItcmlnaHRzLW1hbmFnZXItc3VtbWFyeVwiPnt7IHVscygn5o6I5p2D5Y6f5ZugJywgJ+aOiOasiuWOn+WboCcpIH19PC9sYWJlbD5cblx0XHRcdFx0PGNkeC10ZXh0LWlucHV0XG5cdFx0XHRcdFx0aWQ9XCJ1c2VyLXJpZ2h0cy1tYW5hZ2VyLXN1bW1hcnlcIlxuXHRcdFx0XHRcdHYtbW9kZWw9XCJyaWdodHNDaGFuZ2VTdW1tYXJ5XCJcblx0XHRcdFx0XHRwbGFjZWhvbGRlcj1cIuWPr+eVmeepulwiXG5cdFx0XHRcdFx0OmRpc2FibGVkPVwic3VibWl0dGluZ1wiXG5cdFx0XHRcdC8+XG5cdFx0XHQ8L2NkeC1maWVsZD5cblx0XHRcdDxjZHgtZmllbGQ+XG5cdFx0XHRcdDxsYWJlbCBmb3I9XCJ1c2VyLXJpZ2h0cy1tYW5hZ2VyLXN1bW1hcnlcIj57eyB1bHMoJ+aOiOadg+acn+mZkCcsICfmjojmrIrmnJ/pmZAnKSB9fTwvbGFiZWw+XG5cdFx0XHRcdDxjZHgtc2VsZWN0IHYtbW9kZWw6c2VsZWN0ZWQ9XCJleHBpcnlcIiA6bWVudS1pdGVtcz1cImV4cGlyeUl0ZW1zXCIgOmRpc2FibGVkPVwic3VibWl0dGluZ1wiIC8+XG5cdFx0XHQ8L2NkeC1maWVsZD5cblx0XHRcdDxjZHgtZmllbGQgdi1pZj1cImV4cGlyeSA9PT0gJ290aGVyJ1wiPlxuXHRcdFx0XHQ8bGFiZWwgZm9yPVwidXNlci1yaWdodHMtbWFuYWdlci1jdXN0b20tZXhwaXJ5XCI+e3sgdWxzKCfoh6rlrprkuYnml7bpl7QnLCAn6Ieq6KiC5pmC6ZaTJykgfX08L2xhYmVsPlxuXHRcdFx0XHQ8Y2R4LXRleHQtaW5wdXQgaWQ9XCJ1c2VyLXJpZ2h0cy1tYW5hZ2VyLWN1c3RvbS1leHBpcnlcIiB2LW1vZGVsPVwiY3VzdG9tRXhwaXJ5XCIgOmRpc2FibGVkPVwic3VibWl0dGluZ1wiIC8+XG5cdFx0XHQ8L2NkeC1maWVsZD5cblx0XHRcdDxjZHgtZmllbGQ+XG5cdFx0XHRcdDxsYWJlbCBmb3I9XCJ1c2VyLXJpZ2h0cy1tYW5hZ2VyLXJlbWFya3NcIj57eyB1bHMoJ+WFs+mXreivt+axgueVmeiogCcsICfpl5zplonoq4vmsYLnlZnoqIAnKSB9fTwvbGFiZWw+XG5cdFx0XHRcdDxjZHgtdGV4dC1pbnB1dCBpZD1cInVzZXItcmlnaHRzLW1hbmFnZXItcmVtYXJrc1wiIHYtbW9kZWw9XCJjbG9zaW5nUmVtYXJrc1wiIDpkaXNhYmxlZD1cInN1Ym1pdHRpbmdcIiAvPlxuXHRcdFx0PC9jZHgtZmllbGQ+XG5cdFx0XHQ8Y2R4LWZpZWxkIHYtaWY9XCJwZXJtaXNzaW9uVGVtcGxhdGVcIj5cblx0XHRcdFx0PGNkeC1jaGVja2JveCB2LW1vZGVsPVwid2F0Y2hUYWxrUGFnZVwiIDpkaXNhYmxlZD1cInN1Ym1pdHRpbmdcIj5cblx0XHRcdFx0XHR7eyB1bHMoJ+ebkeinhueUqOaIt+iuqOiuuumhtScsICfnm6Poppbkvb/nlKjogIXoqI7oq5bpoIEnKSB9fVxuXHRcdFx0XHQ8L2NkeC1jaGVja2JveD5cblx0XHRcdDwvY2R4LWZpZWxkPlxuXHRcdFx0PHAgdi1pZj1cInN1Ym1pdHRpbmdcIiBjbGFzcz1cInVzZXItcmlnaHRzLW1hbmFnZXJfX3N0YXR1c1wiPnt7IHVscygn5aSE55CG5Lit4oCm4oCmJywgJ+iZleeQhuS4reKApuKApicpIH19PC9wPlxuXHRcdDwvZGl2PlxuXHQ8L2NkeC1kaWFsb2c+XG48L3RlbXBsYXRlPlxuXG48c3R5bGUgc2NvcGVkIGxhbmc9XCJsZXNzXCI+XG4udXNlci1yaWdodHMtbWFuYWdlcl9fYm9keSB7XG5cdGRpc3BsYXk6IGZsZXg7XG5cdGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5cdGdhcDogMC43NXJlbTtcblx0bWluLXdpZHRoOiBtaW4oODV2dywgMjVyZW0pO1xufVxuXG4udXNlci1yaWdodHMtbWFuYWdlcl9fbG9nLFxuLnVzZXItcmlnaHRzLW1hbmFnZXJfX3N0YXR1cyB7XG5cdG1hcmdpbjogMDtcbn1cbjwvc3R5bGU+XG4iLCAiLyoqXG4gKiBNaW5pbWFsIHR5cGluZyBmb3IgdGhlIHZlbmRvcmVkIGBleHQuZ2FkZ2V0Lm1vcmViaXRzYCBnbG9iYWwsIGNvdmVyaW5nIG9ubHlcbiAqIHRoZSBzdXJmYWNlIHVzZWQgYnkgdGhpcyBnYWRnZXQgKGBNb3JlYml0cy5kYXRlYCkuXG4gKi9cbmRlY2xhcmUgZ2xvYmFsIHtcblx0aW50ZXJmYWNlIFdpbmRvdyB7XG5cdFx0TW9yZWJpdHM6IHtcblx0XHRcdGRhdGU6IG5ldyAoaW5wdXQ/OiBzdHJpbmcgfCBudW1iZXIgfCBEYXRlKSA9PiB7XG5cdFx0XHRcdGNhbGVuZGFyKCk6IHN0cmluZztcblx0XHRcdH07XG5cdFx0fTtcblx0fVxufVxuXG5jb25zdCBNb3JlYml0cyA9IHdpbmRvdy5Nb3JlYml0cztcblxuZXhwb3J0IHtNb3JlYml0c307XG4iLCAie1xuXHRcInVzZXJSaWdodHNNYW5hZ2VyU3VtbWFyeVwiOiBcIu+8iFtbTWVkaWFXaWtpOkdhZGdldC1Vc2VyUmlnaHRzTWFuYWdlci5qc3xVc2VyUmlnaHRzTWFuYWdlcl1d77yJXCIsXG5cdFwidmVyc2lvblwiOiBcIjIuMFwiXG59XG4iLCAiaW1wb3J0ICogYXMgT1BUSU9OUyBmcm9tICcuLi9vcHRpb25zLmpzb24nO1xuaW1wb3J0IHtpbml0TXdBcGl9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5cbmNvbnN0IGFwaTogbXcuQXBpID0gaW5pdE13QXBpKGBtb3JlYml0cy5qczsgVXNlclJpZ2h0c01hbmFnZXIvJHtPUFRJT05TLnZlcnNpb259YCk7XG5cbmV4cG9ydCB7YXBpfTtcbiIsICJpbXBvcnQgdHlwZSB7VXNlclJpZ2h0c30gZnJvbSAnfi9NYXJrUmlnaHRzL21vZHVsZXMvdHlwZXMnO1xuXG5jb25zdCBnZXRQZXJtaXNzaW9uTmFtZXMgPSAocGVybWlzc2lvbjogVXNlclJpZ2h0cyk6IHN0cmluZyB8IG51bGwgPT4ge1xuXHRjb25zdCBwZXJtaXNzaW9uTmFtZXMgPSB7XG5cdFx0cGF0cm9sbGVyOiAn5beh5p+l5ZGYJyxcblx0XHRhdXRvcGF0cm9sbGVkOiAn5LyY6LSo57yW6L6R6ICFJyxcblx0XHRjb25maXJtZWQ6ICfnoa7orqTnlKjmiLcnLFxuXHRcdCdtYXNzbWVzc2FnZS1zZW5kZXInOiAn5aSn6YeP5raI5oGv5Y+R6YCB6ICFJyxcblx0XHRpbXBvcnRlcjogJ+WvvOWFpeiAhScsXG5cdFx0dGVtcGxhdGVlZGl0b3I6ICfmqKHmnb/nvJbovpHlkZgnLFxuXHRcdGJvdDogJ+acuuWZqOS6uicsXG5cdFx0J3JucnN2ZXJpZnktZXhlbXB0JzogJ+WunuWQjeWItumqjOivgeixgeWFjScsXG5cdFx0J2lwYmxvY2stZXhlbXB0JzogJ0lQ5bCB56aB6LGB5YWNJyxcblx0fSBhcyBjb25zdCBzYXRpc2ZpZXMgUGFydGlhbDxSZWNvcmQ8VXNlclJpZ2h0cywgc3RyaW5nPj47XG5cblx0bGV0IHBlcm1pc3Npb25OYW1lOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcblx0Zm9yIChjb25zdCBbcmlnaHQsIG5hbWVdIG9mIE9iamVjdC5lbnRyaWVzKHBlcm1pc3Npb25OYW1lcykpIHtcblx0XHRpZiAocGVybWlzc2lvbiA9PT0gcmlnaHQpIHtcblx0XHRcdHBlcm1pc3Npb25OYW1lID0gbmFtZTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHR9XG5cblx0cmV0dXJuIHBlcm1pc3Npb25OYW1lO1xufTtcblxuZXhwb3J0IHtnZXRQZXJtaXNzaW9uTmFtZXN9O1xuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7VXNlclJpZ2h0c30gZnJvbSAnfi9NYXJrUmlnaHRzL21vZHVsZXMvdHlwZXMnO1xuaW1wb3J0IHthcGl9IGZyb20gJy4vYXBpJztcbmltcG9ydCB7Z2V0UGVybWlzc2lvbk5hbWVzfSBmcm9tICcuL2dldFBlcm1pc3Npb25OYW1lcyc7XG5cbmNvbnN0IGFzc2lnblBlcm1pc3Npb24gPSAoe1xuXHR1c2VyTmFtZSxcblx0cGVybWlzc2lvbixcblx0c3VtbWFyeSxcblx0cmV2SWQsXG5cdGV4cGlyeSxcbn06IHtcblx0dXNlck5hbWU6IHN0cmluZztcblx0cGVybWlzc2lvbjogVXNlclJpZ2h0cztcblx0c3VtbWFyeTogc3RyaW5nO1xuXHRyZXZJZDogbnVtYmVyO1xuXHRleHBpcnk6IHN0cmluZztcbn0pID0+IHtcblx0Y29uc3QgcGVybWFMaW5rID0gYFtbU3BlY2lhbDpQZXJtYUxpbmsvJHtyZXZJZH0jVXNlcjoke3VzZXJOYW1lfXzmnYPpmZDnlLPor7ddXWA7XG5cdGxldCBmdWxsU3VtbWFyeSA9IGArJHtnZXRQZXJtaXNzaW9uTmFtZXMocGVybWlzc2lvbil977ybJHtwZXJtYUxpbmt9YDtcblx0aWYgKHN1bW1hcnkgIT09ICcnKSB7XG5cdFx0ZnVsbFN1bW1hcnkgKz0gYO+8myR7c3VtbWFyeX1gO1xuXHR9XG5cdGZ1bGxTdW1tYXJ5ICs9IE9QVElPTlMudXNlclJpZ2h0c01hbmFnZXJTdW1tYXJ5O1xuXHRjb25zdCBwYXJhbXM6IEFwaVVzZXJyaWdodHNQYXJhbXMgPSB7XG5cdFx0YWN0aW9uOiAndXNlcnJpZ2h0cycsXG5cdFx0dXNlcjogdXNlck5hbWUucmVwbGFjZSgvIC9nLCAnXycpLFxuXHRcdHJlYXNvbjogZnVsbFN1bW1hcnksXG5cdFx0YWRkOiBbcGVybWlzc2lvbl0sXG5cdFx0ZXhwaXJ5OiBleHBpcnkgPT09ICcnID8gJ2luZmluaXR5JyA6IGV4cGlyeSxcblx0fTtcblx0aWYgKHBlcm1pc3Npb24gPT09ICdwYXRyb2xsZXInICYmIGV4cGlyeSA9PT0gJ2luZmluaXRlJykge1xuXHRcdHBhcmFtcy5yZW1vdmUgPSAnYXV0b3Jldmlld2VyJztcblx0fVxuXHRyZXR1cm4gYXBpLnBvc3RXaXRoVG9rZW4oJ3VzZXJyaWdodHMnLCBwYXJhbXMpO1xufTtcblxuZXhwb3J0IHthc3NpZ25QZXJtaXNzaW9ufTtcbiIsICJpbXBvcnQgdHlwZSB7VXNlclJpZ2h0c30gZnJvbSAnfi9NYXJrUmlnaHRzL21vZHVsZXMvdHlwZXMnO1xuXG5jb25zdCBnZXRQZXJtaXNzaW9uVGVtcGxhdGUgPSAocGVybWlzc2lvbjogVXNlclJpZ2h0cyk6IHN0cmluZyB8IG51bGwgPT4ge1xuXHRjb25zdCBwZXJtaXNzaW9uVGVtcGxhdGVzID0ge1xuXHRcdHBhdHJvbGxlcjogJ1BhdHJvbCBncmFudGVkJyxcblx0XHRhdXRvcGF0cm9sbGVkOiAnQXV0b3BhdHJvbCBncmFudGVkJyxcblx0XHQnbWFzc21lc3NhZ2Utc2VuZGVyJzogJ01NUyBncmFudGVkJyxcblx0XHR0ZW1wbGF0ZWVkaXRvcjogJ1RlbXBsYXRlIGVkaXRvciBncmFudGVkJyxcblx0XHRpbXBvcnRlcjogJ0ltcG9ydGVyIGdyYW50ZWQnLFxuXHR9IGFzIGNvbnN0IHNhdGlzZmllcyBQYXJ0aWFsPFJlY29yZDxVc2VyUmlnaHRzLCBzdHJpbmc+PjtcblxuXHRsZXQgdGVtcGxhdGU6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuXHRmb3IgKGNvbnN0IFtwYWdlUGVybWlzc2lvbiwgdGVtcGxhdGVOYW1lXSBvZiBPYmplY3QuZW50cmllcyhwZXJtaXNzaW9uVGVtcGxhdGVzKSkge1xuXHRcdGlmIChwZXJtaXNzaW9uID09PSBwYWdlUGVybWlzc2lvbikge1xuXHRcdFx0dGVtcGxhdGUgPSB0ZW1wbGF0ZU5hbWU7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0fVxuXG5cdHJldHVybiB0ZW1wbGF0ZTtcbn07XG5cbmV4cG9ydCB7Z2V0UGVybWlzc2lvblRlbXBsYXRlfTtcbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge1VzZXJSaWdodHN9IGZyb20gJ34vTWFya1JpZ2h0cy9tb2R1bGVzL3R5cGVzJztcbmltcG9ydCB7YXBpfSBmcm9tICcuL2FwaSc7XG5pbXBvcnQge2dldFBlcm1pc3Npb25OYW1lc30gZnJvbSAnLi9nZXRQZXJtaXNzaW9uTmFtZXMnO1xuaW1wb3J0IHtnZXRQZXJtaXNzaW9uVGVtcGxhdGV9IGZyb20gJy4vZ2V0VGVtcGxhdGVzJztcblxuY29uc3QgaXNzdWVUZW1wbGF0ZSA9ICh7XG5cdHVzZXJOYW1lLFxuXHRwZXJtaXNzaW9uLFxuXHR3YXRjaCxcbn06IHtcblx0dXNlck5hbWU6IHN0cmluZztcblx0cGVybWlzc2lvbjogVXNlclJpZ2h0cztcblx0d2F0Y2g6IGJvb2xlYW4gfCAnd2F0Y2gnIHwgJ3Vud2F0Y2gnO1xufSkgPT4ge1xuXHRjb25zdCBwZXJtaXNzaW9uVGVtcGxhdGUgPSBnZXRQZXJtaXNzaW9uVGVtcGxhdGUocGVybWlzc2lvbik7XG5cdGlmICghcGVybWlzc2lvblRlbXBsYXRlKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgcGVybWlzc2lvbk5hbWUgPSBnZXRQZXJtaXNzaW9uTmFtZXMocGVybWlzc2lvbik7XG5cdGNvbnN0IHRhbGtQYWdlID0gYFVzZXIgdGFsazoke3VzZXJOYW1lLnJlcGxhY2UoLyAvZywgJ18nKX1gO1xuXHRjb25zdCBwYXJhbXM6IEFwaUVkaXRQYWdlUGFyYW1zID0ge1xuXHRcdGFjdGlvbjogJ2VkaXQnLFxuXHRcdGZvcm1hdDogJ2pzb24nLFxuXHRcdHRpdGxlOiB0YWxrUGFnZSxcblx0XHRhcHBlbmR0ZXh0OiAnXFxuXFxue3snLmNvbmNhdCgnc3Vic3Q6JywgcGVybWlzc2lvblRlbXBsYXRlLCAnfX0nKSxcblx0XHRzdW1tYXJ5OiBg5qC55o2u5YWx6K+G5o6I5LqIJHtwZXJtaXNzaW9uTmFtZX0ke09QVElPTlMudXNlclJpZ2h0c01hbmFnZXJTdW1tYXJ5fWAsXG5cdFx0d2F0Y2hsaXN0OiB3YXRjaCA/ICd3YXRjaCcgOiAndW53YXRjaCcsXG5cdH07XG5cdHJldHVybiBhcGkucG9zdFdpdGhFZGl0VG9rZW4ocGFyYW1zKTtcbn07XG5cbmV4cG9ydCB7aXNzdWVUZW1wbGF0ZX07XG4iLCAiaW1wb3J0ICogYXMgT1BUSU9OUyBmcm9tICcuLi9vcHRpb25zLmpzb24nO1xuaW1wb3J0IHthcGl9IGZyb20gJy4vYXBpJztcbmNvbnN0IHRhZ0xpbmUgPSBPUFRJT05TLnVzZXJSaWdodHNNYW5hZ2VyU3VtbWFyeTtcblxuY29uc3QgcXVlcnlSZXZpc2lvbnMgPSBhc3luYyAodGl0bGVzOiBzdHJpbmcgfCBzdHJpbmdbXSwgcnZzZWN0aW9uOiBzdHJpbmcpID0+IHtcblx0Y29uc3QgcGFyYW1zOiBBcGlRdWVyeVJldmlzaW9uc1BhcmFtcyA9IHtcblx0XHR0aXRsZXMsXG5cdFx0cnZzZWN0aW9uLFxuXHRcdGFjdGlvbjogJ3F1ZXJ5Jyxcblx0XHRmb3JtYXQ6ICdqc29uJyxcblx0XHRmb3JtYXR2ZXJzaW9uOiAnMicsXG5cdFx0cHJvcDogJ3JldmlzaW9ucycsXG5cdFx0Y3VydGltZXN0YW1wOiB0cnVlLFxuXHRcdHJ2cHJvcDogWydjb250ZW50JywgJ3RpbWVzdGFtcCddLFxuXHRcdHJ2c2xvdHM6ICdtYWluJyxcblx0fTtcblxuXHRyZXR1cm4gYXdhaXQgYXBpLmdldChwYXJhbXMpO1xufTtcblxuY29uc3QgbWFya0FzRG9uZSA9ICh7dXNlck5hbWUsIGluZGV4LCBjbG9zaW5nUmVtYXJrc306IHt1c2VyTmFtZTogc3RyaW5nOyBpbmRleDogc3RyaW5nOyBjbG9zaW5nUmVtYXJrczogc3RyaW5nfSkgPT4ge1xuXHRjb25zdCB7d2dQYWdlTmFtZSwgd2dVc2VyTmFtZX0gPSBtdy5jb25maWcuZ2V0KCk7XG5cblx0Y29uc3Qgc2VjdGlvbk5vZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcblx0XHRgVXNlcjoke3VzZXJOYW1lLnJlcGxhY2UoL1wiL2csICcuMjInKS5yZXBsYWNlKC8gL2csICdfJyl9JHtpbmRleCA/PyAnJ31gXG5cdCk7XG5cblx0Y29uc3Qgc2VjdGlvbk51bWJlciA9IChcblx0XHQoXG5cdFx0XHQkKHNlY3Rpb25Ob2RlIGFzIEhUTUxFbGVtZW50KVxuXHRcdFx0XHQuc2libGluZ3MoJy5tdy1lZGl0c2VjdGlvbicpXG5cdFx0XHRcdC5maW5kKCdhOm5vdCgubXctZWRpdHNlY3Rpb24tdmlzdWFsZWRpdG9yKVtocmVmKj1lZGl0XScpXG5cdFx0XHRcdC5wcm9wKCdocmVmJykgYXMgc3RyaW5nXG5cdFx0KS5tYXRjaCgvc2VjdGlvbj0oXFxkKykvKSBhcyBSZWdFeHBNYXRjaEFycmF5XG5cdClbMV0gYXMgc3RyaW5nO1xuXG5cdGxldCBiYXNldGltZXN0YW1wOiBzdHJpbmc7XG5cdGxldCBjdXJ0aW1lc3RhbXA6IHN0cmluZztcblx0bGV0IGNvbnRlbnQ6IHN0cmluZztcblx0bGV0IHJldmlzaW9uO1xuXG5cdHJldHVybiBxdWVyeVJldmlzaW9ucyh3Z1BhZ2VOYW1lLCBzZWN0aW9uTnVtYmVyKVxuXHRcdC50aGVuKChkYXRhKSA9PiB7XG5cdFx0XHRpZiAoIWRhdGFbJ3F1ZXJ5J10gfHwgIWRhdGFbJ3F1ZXJ5J10ucGFnZXMpIHtcblx0XHRcdFx0cmV0dXJuICQuRGVmZXJyZWQoKS5yZWplY3QoJ3Vua25vd24nKTtcblx0XHRcdH1cblxuXHRcdFx0Y29uc3Qge3BhZ2VzfSA9IGRhdGFbJ3F1ZXJ5J10gYXMge1xuXHRcdFx0XHRwYWdlczoge1xuXHRcdFx0XHRcdGludmFsaWQ/OiBib29sZWFuO1xuXHRcdFx0XHRcdG1pc3Npbmc/OiBib29sZWFuO1xuXHRcdFx0XHRcdHJldmlzaW9uczoge1xuXHRcdFx0XHRcdFx0dGltZXN0YW1wOiBzdHJpbmc7XG5cdFx0XHRcdFx0XHRzbG90czoge1xuXHRcdFx0XHRcdFx0XHRtYWluOiB7XG5cdFx0XHRcdFx0XHRcdFx0Y29udGVudDogc3RyaW5nO1xuXHRcdFx0XHRcdFx0XHR9O1xuXHRcdFx0XHRcdFx0fTtcblx0XHRcdFx0XHR9W107XG5cdFx0XHRcdH1bXTtcblx0XHRcdH07XG5cdFx0XHRjb25zdCBbcGFnZV0gPSBwYWdlcztcblxuXHRcdFx0aWYgKCFwYWdlIHx8IHBhZ2UuaW52YWxpZCkge1xuXHRcdFx0XHRyZXR1cm4gJC5EZWZlcnJlZCgpLnJlamVjdCgnaW52YWxpZHRpdGxlJyk7XG5cdFx0XHR9XG5cblx0XHRcdGlmIChwYWdlLm1pc3NpbmcpIHtcblx0XHRcdFx0cmV0dXJuICQuRGVmZXJyZWQoKS5yZWplY3QoJ25vY3JlYXRlLW1pc3NpbmcnKTtcblx0XHRcdH1cblxuXHRcdFx0W3JldmlzaW9uXSA9IHBhZ2UucmV2aXNpb25zO1xuXHRcdFx0aWYgKHJldmlzaW9uKSB7XG5cdFx0XHRcdCh7XG5cdFx0XHRcdFx0c2xvdHM6IHtcblx0XHRcdFx0XHRcdG1haW46IHtjb250ZW50fSxcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdHRpbWVzdGFtcDogYmFzZXRpbWVzdGFtcCxcblx0XHRcdFx0fSA9IHJldmlzaW9uKTtcblx0XHRcdH1cblx0XHRcdGN1cnRpbWVzdGFtcCA9IGRhdGFbJ2N1cnRpbWVzdGFtcCddIGFzIHN0cmluZztcblx0XHRcdHJldHVybiAkLkRlZmVycmVkKCkucmVzb2x2ZSgpO1xuXHRcdH0pXG5cdFx0LnRoZW4oKCkgPT4ge1xuXHRcdFx0Y29udGVudCA9IGNvbnRlbnQudHJpbSgpO1xuXHRcdFx0Y29udGVudCA9IGNvbnRlbnQucmVwbGFjZSgvKDpcXHMqe3tTdGF0dXMpKFxcfC4qPyk/fX0vaSwgJyQxfCt9fScpO1xuXHRcdFx0Y29udGVudCArPSBjbG9zaW5nUmVtYXJrcztcblxuXHRcdFx0Y29uc3QgZWRpdFBhcmFtczogQXBpRWRpdFBhZ2VQYXJhbXMgPSB7XG5cdFx0XHRcdGFjdGlvbjogJ2VkaXQnLFxuXHRcdFx0XHRmb3JtYXQ6ICdqc29uJyxcblx0XHRcdFx0Zm9ybWF0dmVyc2lvbjogJzInLFxuXHRcdFx0XHR0aXRsZTogd2dQYWdlTmFtZSxcblx0XHRcdFx0c2VjdGlvbjogc2VjdGlvbk51bWJlcixcblx0XHRcdFx0dGV4dDogY29udGVudCxcblx0XHRcdFx0c3VtbWFyeTogYC8qIFVzZXI6JHt1c2VyTmFtZX0gKi8g5a6M5oiQJHt0YWdMaW5lfWAsXG5cdFx0XHRcdGJhc2V0aW1lc3RhbXAsXG5cdFx0XHRcdHN0YXJ0dGltZXN0YW1wOiBjdXJ0aW1lc3RhbXAsXG5cdFx0XHRcdG5vY3JlYXRlOiB0cnVlLFxuXHRcdFx0fTtcblx0XHRcdGlmICh3Z1VzZXJOYW1lKSB7XG5cdFx0XHRcdGVkaXRQYXJhbXMuYXNzZXJ0ID0gJ3VzZXInO1xuXHRcdFx0fVxuXG5cdFx0XHRyZXR1cm4gYXBpLnBvc3RXaXRoRWRpdFRva2VuKGVkaXRQYXJhbXMpO1xuXHRcdH0pO1xufTtcblxuZXhwb3J0IHttYXJrQXNEb25lfTtcbiIsICJpbXBvcnQge2xvY2FsaXplfSBmcm9tICdleHQuZ2FkZ2V0LmkxOG4nO1xuLyoqXG4gKiBCcmlkZ2UgZm9yIHNpbXBsaWZpZWQvdHJhZGl0aW9uYWwgQ2hpbmVzZSBpbnRlcmZhY2UgdGV4dCBpbnNpZGUgVnVlIGNvbXBvbmVudHMuXG4gKlxuICogVGhlIHZhcmlhbnQgaXMgZml4ZWQgYXQgcGFnZSBsb2FkIChzd2l0Y2hpbmcgdmFyaWFudHMgcmVsb2FkcyB0aGUgcGFnZSksIHNvIG5vXG4gKiByZWFjdGl2aXR5IGlzIHJlcXVpcmVkOiBjYWxsIGB1bHMoKWAgZHVyaW5nIGBzZXR1cCgpYC5cbiAqL1xuXG5leHBvcnQgY29uc3QgdWxzID0gKGhhbnM6IHN0cmluZywgaGFudDogc3RyaW5nID0gaGFucyk6IHN0cmluZyA9PlxuXHRsb2NhbGl6ZSh7J3poLWhhbnMnOiBoYW5zLCAnemgtaGFudCc6IGhhbnQsIGVuOiBoYW5zfSk7XG4iLCAiaW1wb3J0IHsgdG9EaXNwbGF5U3RyaW5nIGFzIF90b0Rpc3BsYXlTdHJpbmcsIGNyZWF0ZUVsZW1lbnRWTm9kZSBhcyBfY3JlYXRlRWxlbWVudFZOb2RlLCBjcmVhdGVUZXh0Vk5vZGUgYXMgX2NyZWF0ZVRleHRWTm9kZSwgY3JlYXRlVk5vZGUgYXMgX2NyZWF0ZVZOb2RlLCB3aXRoQ3R4IGFzIF93aXRoQ3R4LCBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlQmxvY2sgYXMgX2NyZWF0ZUJsb2NrLCBjcmVhdGVDb21tZW50Vk5vZGUgYXMgX2NyZWF0ZUNvbW1lbnRWTm9kZSwgY3JlYXRlRWxlbWVudEJsb2NrIGFzIF9jcmVhdGVFbGVtZW50QmxvY2sgfSBmcm9tIFwidnVlXCJcblxuY29uc3QgX2hvaXN0ZWRfMSA9IHsgY2xhc3M6IFwidXNlci1yaWdodHMtbWFuYWdlcl9fYm9keVwiIH1cbmNvbnN0IF9ob2lzdGVkXzIgPSB7IGNsYXNzOiBcInVzZXItcmlnaHRzLW1hbmFnZXJfX2xvZ1wiIH1cbmNvbnN0IF9ob2lzdGVkXzMgPSBbXCJocmVmXCJdXG5jb25zdCBfaG9pc3RlZF80ID0geyBmb3I6IFwidXNlci1yaWdodHMtbWFuYWdlci1zdW1tYXJ5XCIgfVxuY29uc3QgX2hvaXN0ZWRfNSA9IHsgZm9yOiBcInVzZXItcmlnaHRzLW1hbmFnZXItc3VtbWFyeVwiIH1cbmNvbnN0IF9ob2lzdGVkXzYgPSB7IGZvcjogXCJ1c2VyLXJpZ2h0cy1tYW5hZ2VyLWN1c3RvbS1leHBpcnlcIiB9XG5jb25zdCBfaG9pc3RlZF83ID0geyBmb3I6IFwidXNlci1yaWdodHMtbWFuYWdlci1yZW1hcmtzXCIgfVxuY29uc3QgX2hvaXN0ZWRfOCA9IHtcbiAga2V5OiAyLFxuICBjbGFzczogXCJ1c2VyLXJpZ2h0cy1tYW5hZ2VyX19zdGF0dXNcIlxufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVyKF9jdHgsIF9jYWNoZSwgJHByb3BzLCAkc2V0dXAsICRkYXRhLCAkb3B0aW9ucykge1xuICByZXR1cm4gKF9vcGVuQmxvY2soKSwgX2NyZWF0ZUJsb2NrKCRzZXR1cFtcIkNkeERpYWxvZ1wiXSwge1xuICAgIG9wZW46ICRzZXR1cC5vcGVuLFxuICAgIFwib25VcGRhdGU6b3BlblwiOiBbXG4gICAgICBfY2FjaGVbNV0gfHwgKF9jYWNoZVs1XSA9ICRldmVudCA9PiAoKCRzZXR1cC5vcGVuKSA9ICRldmVudCkpLFxuICAgICAgX2NhY2hlWzZdIHx8IChfY2FjaGVbNl0gPSAkZXZlbnQgPT4gKCRldmVudCA9PT0gZmFsc2UgJiYgJHNldHVwLmNsb3NlKCkpKVxuICAgIF0sXG4gICAgdGl0bGU6IGDmjojkuogkeyRzZXR1cC5wZXJtaXNzaW9uTmFtZX0keyRzZXR1cC51bHMoJ+e7mScsICfntaYnKX0keyRwcm9wcy51c2VyTmFtZX1gLFxuICAgIFwidXNlLWNsb3NlLWJ1dHRvblwiOiB0cnVlLFxuICAgIFwicHJpbWFyeS1hY3Rpb25cIjoge2xhYmVsOiAkc2V0dXAudWxzKCfmjojmnYMnLCAn5o6I5qyKJyksIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZScsIGRpc2FibGVkOiAkc2V0dXAuc3VibWl0dGluZ30sXG4gICAgXCJkZWZhdWx0LWFjdGlvblwiOiB7bGFiZWw6ICflj5bmtognLCBkaXNhYmxlZDogJHNldHVwLnN1Ym1pdHRpbmd9LFxuICAgIG9uUHJpbWFyeTogJHNldHVwLnN1Ym1pdCxcbiAgICBvbkRlZmF1bHQ6ICRzZXR1cC5jbG9zZVxuICB9LCB7XG4gICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcImRpdlwiLCBfaG9pc3RlZF8xLCBbXG4gICAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJwXCIsIF9ob2lzdGVkXzIsIFtcbiAgICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiYVwiLCB7XG4gICAgICAgICAgICBocmVmOiAkc2V0dXAubG9nVXJsLFxuICAgICAgICAgICAgdGFyZ2V0OiBcIl9ibGFua1wiLFxuICAgICAgICAgICAgcmVsOiBcIm5vb3BlbmVyIG5vcmVmZXJyZXJcIlxuICAgICAgICAgIH0sIF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLnVscygn5pyA6L+R5p2D6ZmQ5pel5b+XJywgJ+acgOi/keasiumZkOaXpeiqjCcpKSwgOSAvKiBURVhULCBQUk9QUyAqLywgX2hvaXN0ZWRfMyksXG4gICAgICAgICAgX2NyZWF0ZVRleHRWTm9kZShcIiDvvJpcIiArIF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLnJpZ2h0TG9nKSwgMSAvKiBURVhUICovKVxuICAgICAgICBdKSxcbiAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeEZpZWxkXCJdLCBudWxsLCB7XG4gICAgICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcImxhYmVsXCIsIF9ob2lzdGVkXzQsIF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLnVscygn5o6I5p2D5Y6f5ZugJywgJ+aOiOasiuWOn+WboCcpKSwgMSAvKiBURVhUICovKSxcbiAgICAgICAgICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhUZXh0SW5wdXRcIl0sIHtcbiAgICAgICAgICAgICAgaWQ6IFwidXNlci1yaWdodHMtbWFuYWdlci1zdW1tYXJ5XCIsXG4gICAgICAgICAgICAgIG1vZGVsVmFsdWU6ICRzZXR1cC5yaWdodHNDaGFuZ2VTdW1tYXJ5LFxuICAgICAgICAgICAgICBcIm9uVXBkYXRlOm1vZGVsVmFsdWVcIjogX2NhY2hlWzBdIHx8IChfY2FjaGVbMF0gPSAkZXZlbnQgPT4gKCgkc2V0dXAucmlnaHRzQ2hhbmdlU3VtbWFyeSkgPSAkZXZlbnQpKSxcbiAgICAgICAgICAgICAgcGxhY2Vob2xkZXI6IFwi5Y+v55WZ56m6XCIsXG4gICAgICAgICAgICAgIGRpc2FibGVkOiAkc2V0dXAuc3VibWl0dGluZ1xuICAgICAgICAgICAgfSwgbnVsbCwgOCAvKiBQUk9QUyAqLywgW1wibW9kZWxWYWx1ZVwiLCBcImRpc2FibGVkXCJdKVxuICAgICAgICAgIF0pLFxuICAgICAgICAgIF86IDEgLyogU1RBQkxFICovXG4gICAgICAgIH0pLFxuICAgICAgICBfY3JlYXRlVk5vZGUoJHNldHVwW1wiQ2R4RmllbGRcIl0sIG51bGwsIHtcbiAgICAgICAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwibGFiZWxcIiwgX2hvaXN0ZWRfNSwgX3RvRGlzcGxheVN0cmluZygkc2V0dXAudWxzKCfmjojmnYPmnJ/pmZAnLCAn5o6I5qyK5pyf6ZmQJykpLCAxIC8qIFRFWFQgKi8pLFxuICAgICAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeFNlbGVjdFwiXSwge1xuICAgICAgICAgICAgICBzZWxlY3RlZDogJHNldHVwLmV4cGlyeSxcbiAgICAgICAgICAgICAgXCJvblVwZGF0ZTpzZWxlY3RlZFwiOiBfY2FjaGVbMV0gfHwgKF9jYWNoZVsxXSA9ICRldmVudCA9PiAoKCRzZXR1cC5leHBpcnkpID0gJGV2ZW50KSksXG4gICAgICAgICAgICAgIFwibWVudS1pdGVtc1wiOiAkc2V0dXAuZXhwaXJ5SXRlbXMsXG4gICAgICAgICAgICAgIGRpc2FibGVkOiAkc2V0dXAuc3VibWl0dGluZ1xuICAgICAgICAgICAgfSwgbnVsbCwgOCAvKiBQUk9QUyAqLywgW1wic2VsZWN0ZWRcIiwgXCJkaXNhYmxlZFwiXSlcbiAgICAgICAgICBdKSxcbiAgICAgICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgICAgICB9KSxcbiAgICAgICAgKCRzZXR1cC5leHBpcnkgPT09ICdvdGhlcicpXG4gICAgICAgICAgPyAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RmllbGRcIl0sIHsga2V5OiAwIH0sIHtcbiAgICAgICAgICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICAgICAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJsYWJlbFwiLCBfaG9pc3RlZF82LCBfdG9EaXNwbGF5U3RyaW5nKCRzZXR1cC51bHMoJ+iHquWumuS5ieaXtumXtCcsICfoh6roqILmmYLplpMnKSksIDEgLyogVEVYVCAqLyksXG4gICAgICAgICAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeFRleHRJbnB1dFwiXSwge1xuICAgICAgICAgICAgICAgICAgaWQ6IFwidXNlci1yaWdodHMtbWFuYWdlci1jdXN0b20tZXhwaXJ5XCIsXG4gICAgICAgICAgICAgICAgICBtb2RlbFZhbHVlOiAkc2V0dXAuY3VzdG9tRXhwaXJ5LFxuICAgICAgICAgICAgICAgICAgXCJvblVwZGF0ZTptb2RlbFZhbHVlXCI6IF9jYWNoZVsyXSB8fCAoX2NhY2hlWzJdID0gJGV2ZW50ID0+ICgoJHNldHVwLmN1c3RvbUV4cGlyeSkgPSAkZXZlbnQpKSxcbiAgICAgICAgICAgICAgICAgIGRpc2FibGVkOiAkc2V0dXAuc3VibWl0dGluZ1xuICAgICAgICAgICAgICAgIH0sIG51bGwsIDggLyogUFJPUFMgKi8sIFtcIm1vZGVsVmFsdWVcIiwgXCJkaXNhYmxlZFwiXSlcbiAgICAgICAgICAgICAgXSksXG4gICAgICAgICAgICAgIF86IDEgLyogU1RBQkxFICovXG4gICAgICAgICAgICB9KSlcbiAgICAgICAgICA6IF9jcmVhdGVDb21tZW50Vk5vZGUoXCJ2LWlmXCIsIHRydWUpLFxuICAgICAgICBfY3JlYXRlVk5vZGUoJHNldHVwW1wiQ2R4RmllbGRcIl0sIG51bGwsIHtcbiAgICAgICAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwibGFiZWxcIiwgX2hvaXN0ZWRfNywgX3RvRGlzcGxheVN0cmluZygkc2V0dXAudWxzKCflhbPpl63or7fmsYLnlZnoqIAnLCAn6Zec6ZaJ6KuL5rGC55WZ6KiAJykpLCAxIC8qIFRFWFQgKi8pLFxuICAgICAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeFRleHRJbnB1dFwiXSwge1xuICAgICAgICAgICAgICBpZDogXCJ1c2VyLXJpZ2h0cy1tYW5hZ2VyLXJlbWFya3NcIixcbiAgICAgICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLmNsb3NpbmdSZW1hcmtzLFxuICAgICAgICAgICAgICBcIm9uVXBkYXRlOm1vZGVsVmFsdWVcIjogX2NhY2hlWzNdIHx8IChfY2FjaGVbM10gPSAkZXZlbnQgPT4gKCgkc2V0dXAuY2xvc2luZ1JlbWFya3MpID0gJGV2ZW50KSksXG4gICAgICAgICAgICAgIGRpc2FibGVkOiAkc2V0dXAuc3VibWl0dGluZ1xuICAgICAgICAgICAgfSwgbnVsbCwgOCAvKiBQUk9QUyAqLywgW1wibW9kZWxWYWx1ZVwiLCBcImRpc2FibGVkXCJdKVxuICAgICAgICAgIF0pLFxuICAgICAgICAgIF86IDEgLyogU1RBQkxFICovXG4gICAgICAgIH0pLFxuICAgICAgICAoJHNldHVwLnBlcm1pc3Npb25UZW1wbGF0ZSlcbiAgICAgICAgICA/IChfb3BlbkJsb2NrKCksIF9jcmVhdGVCbG9jaygkc2V0dXBbXCJDZHhGaWVsZFwiXSwgeyBrZXk6IDEgfSwge1xuICAgICAgICAgICAgICBkZWZhdWx0OiBfd2l0aEN0eCgoKSA9PiBbXG4gICAgICAgICAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeENoZWNrYm94XCJdLCB7XG4gICAgICAgICAgICAgICAgICBtb2RlbFZhbHVlOiAkc2V0dXAud2F0Y2hUYWxrUGFnZSxcbiAgICAgICAgICAgICAgICAgIFwib25VcGRhdGU6bW9kZWxWYWx1ZVwiOiBfY2FjaGVbNF0gfHwgKF9jYWNoZVs0XSA9ICRldmVudCA9PiAoKCRzZXR1cC53YXRjaFRhbGtQYWdlKSA9ICRldmVudCkpLFxuICAgICAgICAgICAgICAgICAgZGlzYWJsZWQ6ICRzZXR1cC5zdWJtaXR0aW5nXG4gICAgICAgICAgICAgICAgfSwge1xuICAgICAgICAgICAgICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICAgICAgICAgICAgICBfY3JlYXRlVGV4dFZOb2RlKF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLnVscygn55uR6KeG55So5oi36K6o6K666aG1JywgJ+ebo+imluS9v+eUqOiAheiojuirlumggScpKSwgMSAvKiBURVhUICovKVxuICAgICAgICAgICAgICAgICAgXSksXG4gICAgICAgICAgICAgICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgICAgICAgICAgICAgIH0sIDggLyogUFJPUFMgKi8sIFtcIm1vZGVsVmFsdWVcIiwgXCJkaXNhYmxlZFwiXSlcbiAgICAgICAgICAgICAgXSksXG4gICAgICAgICAgICAgIF86IDEgLyogU1RBQkxFICovXG4gICAgICAgICAgICB9KSlcbiAgICAgICAgICA6IF9jcmVhdGVDb21tZW50Vk5vZGUoXCJ2LWlmXCIsIHRydWUpLFxuICAgICAgICAoJHNldHVwLnN1Ym1pdHRpbmcpXG4gICAgICAgICAgPyAoX29wZW5CbG9jaygpLCBfY3JlYXRlRWxlbWVudEJsb2NrKFwicFwiLCBfaG9pc3RlZF84LCBfdG9EaXNwbGF5U3RyaW5nKCRzZXR1cC51bHMoJ+WkhOeQhuS4reKApuKApicsICfomZXnkIbkuK3igKbigKYnKSksIDEgLyogVEVYVCAqLykpXG4gICAgICAgICAgOiBfY3JlYXRlQ29tbWVudFZOb2RlKFwidi1pZlwiLCB0cnVlKVxuICAgICAgXSlcbiAgICBdKSxcbiAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICB9LCA4IC8qIFBST1BTICovLCBbXCJvcGVuXCIsIFwidGl0bGVcIiwgXCJwcmltYXJ5LWFjdGlvblwiLCBcImRlZmF1bHQtYWN0aW9uXCJdKSlcbn0iLCAiaW1wb3J0IHNjcmlwdCBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcVXNlclJpZ2h0c01hbmFnZXJcXFxcQXBwLnZ1ZT90eXBlPXNjcmlwdFwiO2ltcG9ydCBcIkU6XFxcXGdoUmVwb1xcXFxZc0FyY2hpdmVzLUdhZGdldHNcXFxcc3JjXFxcXFVzZXJSaWdodHNNYW5hZ2VyXFxcXEFwcC52dWU/dHlwZT1zdHlsZSZpbmRleD0wXCI7aW1wb3J0IHsgcmVuZGVyIH0gZnJvbSBcIkU6XFxcXGdoUmVwb1xcXFxZc0FyY2hpdmVzLUdhZGdldHNcXFxcc3JjXFxcXFVzZXJSaWdodHNNYW5hZ2VyXFxcXEFwcC52dWU/dHlwZT10ZW1wbGF0ZVwiOyBzY3JpcHQucmVuZGVyID0gcmVuZGVyO3NjcmlwdC5fX2ZpbGUgPSBcInNyY1xcXFxVc2VyUmlnaHRzTWFuYWdlclxcXFxBcHAudnVlXCI7c2NyaXB0Ll9fc2NvcGVJZCA9IFwiZGF0YS12LWUxY2IzNTFjXCI7ZXhwb3J0IGRlZmF1bHQgc2NyaXB0OyJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQUFBLHFCQUFzQkMsUUFBQSxpQkFBQTs7QUNFdEIsSUFBTUMscUJBQXFCQSxNQUF5QjtBQUNuRCxRQUFNO0lBQUNDO0VBQVUsSUFBSUMsR0FBR0MsT0FBT0MsSUFBSTtBQUVuQyxRQUFNQyxrQkFBa0I7SUFDdkIseUJBQXlCO0lBQ3pCLHlCQUF5QjtJQUN6Qix5QkFBeUI7SUFDekIsMkJBQTJCO0lBQzNCLHVCQUF1QjtJQUN2Qix5QkFBeUI7SUFDekIseUJBQXlCO0VBQzFCO0FBRUEsTUFBSUMsYUFBZ0M7QUFDcEMsV0FBQUMsS0FBQSxHQUFBQyxrQkFBeUNDLE9BQU9DLFFBQVFMLGVBQWUsR0FBQUUsS0FBQUMsZ0JBQUFHLFFBQUFKLE1BQUc7QUFBMUUsVUFBVyxDQUFDSyxVQUFVQyxjQUFjLElBQUFMLGdCQUFBRCxFQUFBO0FBQ25DLFFBQUlLLGFBQWFYLFlBQVk7QUFDNUJLLG1CQUFhTztJQUNkLE9BQU87QUFDTjtJQUNEO0VBQ0Q7QUFFQSxTQUFPUDtBQUNSOztBQ3pCQSxJQUFBUSxjQUE0Q2YsUUFBQSxLQUFBOztBQ0M1QyxJQUFBZ0IsZUFBMkZoQixRQUFBLGtCQUFBO0FBQzNGLElBQUFpQixjQUE2QmpCLFFBQUEsS0FBQTs7QUNZN0IsSUFBTWtCLFdBQVdDLE9BQU9EOztBQ2J2QixJQUFBRSwyQkFBNEI7QUFDNUIsSUFBQUMsVUFBVzs7QUNEWixJQUFBQyxvQkFBd0J0QixRQUFBLGlCQUFBO0FBRXhCLElBQU11QixPQUFBLEdBQWNELGtCQUFBRSxXQUFBLGtDQUFBQyxPQUFvREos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U0UsS0FBSyxNQUFNLENBQUM7QUFDcEUsUUFBSSxDQUFDbk0sVUFBVTtBQUNkO0lBQ0Q7QUFFQSxVQUFNb00sYUFBQUwsd0JBQW9CRSxTQUFTSSxRQUFRLElBQUksRUFBRUMsS0FBSyxJQUFJLEVBQUVoSixLQUFLLGNBQWMsRUFBRTZJLEtBQUssSUFBSSxPQUFBLFFBQUFKLDBCQUFBLFNBQUFBLHdCQUFLO0FBQy9GLFVBQU1sSixRQUNMdUosY0FBQSxRQUFBbk4sT0FBc0JlLFFBQVEsS0FBTW9NLGNBQWMsUUFBQW5OLE9BQVFlLFFBQVEsRUFBR1MsUUFBUSxNQUFNLEtBQUssRUFBRUEsUUFBUSxNQUFNLEdBQUcsSUFDeEcsS0FDQTJMLFVBQ0MzTCxRQUFRLFNBQVMsRUFBRSxFQUNuQkEsUUFBUVQsVUFBVSxFQUFFLEVBQ3BCUyxRQUFRVCxTQUFTUyxRQUFRLE1BQU0sS0FBSyxFQUFFQSxRQUFRLE1BQU0sR0FBRyxHQUFHLEVBQUU7QUFFakUySyxlQUFXO01BQUNFO01BQU90TDtNQUFVakM7TUFBWThFO0lBQUssQ0FBQztFQUNoRCxDQUFDO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X2V4dF9nYWRnZXQzIiwgInJlcXVpcmUiLCAiZ2V0UGFnZVBlcm1pc3Npb25zIiwgIndnUGFnZU5hbWUiLCAibXciLCAiY29uZmlnIiwgImdldCIsICJwYWdlUGVybWlzc2lvbnMiLCAicGVybWlzc2lvbiIsICJfaSIsICJfT2JqZWN0JGVudHJpZXMiLCAiT2JqZWN0IiwgImVudHJpZXMiLCAibGVuZ3RoIiwgInBhZ2VOYW1lIiwgInBhZ2VQZXJtaXNzaW9uIiwgImltcG9ydF92dWU0IiwgImltcG9ydF9jb2RleCIsICJpbXBvcnRfdnVlMiIsICJNb3JlYml0cyIsICJ3aW5kb3ciLCAidXNlclJpZ2h0c01hbmFnZXJTdW1tYXJ5IiwgInZlcnNpb24iLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAiYXBpIiwgImluaXRNd0FwaSIsICJjb25jYXQiLCAiZ2V0UGVybWlzc2lvbk5hbWVzIiwgInBlcm1pc3Npb25OYW1lcyIsICJwYXRyb2xsZXIiLCAiYXV0b3BhdHJvbGxlZCIsICJjb25maXJtZWQiLCAiaW1wb3J0ZXIiLCAidGVtcGxhdGVlZGl0b3IiLCAiYm90IiwgInBlcm1pc3Npb25OYW1lIiwgIl9pMiIsICJfT2JqZWN0JGVudHJpZXMyIiwgInJpZ2h0IiwgIm5hbWUiLCAiYXNzaWduUGVybWlzc2lvbiIsICJ1c2VyTmFtZSIsICJzdW1tYXJ5IiwgInJldklkIiwgImV4cGlyeSIsICJwZXJtYUxpbmsiLCAiZnVsbFN1bW1hcnkiLCAicGFyYW1zIiwgImFjdGlvbiIsICJ1c2VyIiwgInJlcGxhY2UiLCAicmVhc29uIiwgImFkZCIsICJyZW1vdmUiLCAicG9zdFdpdGhUb2tlbiIsICJnZXRQZXJtaXNzaW9uVGVtcGxhdGUiLCAicGVybWlzc2lvblRlbXBsYXRlcyIsICJ0ZW1wbGF0ZSIsICJfaTMiLCAiX09iamVjdCRlbnRyaWVzMyIsICJ0ZW1wbGF0ZU5hbWUiLCAiaXNzdWVUZW1wbGF0ZSIsICJ3YXRjaCIsICJwZXJtaXNzaW9uVGVtcGxhdGUiLCAidGFsa1BhZ2UiLCAiZm9ybWF0IiwgInRpdGxlIiwgImFwcGVuZHRleHQiLCAid2F0Y2hsaXN0IiwgInBvc3RXaXRoRWRpdFRva2VuIiwgInRhZ0xpbmUiLCAicXVlcnlSZXZpc2lvbnMiLCAiX3JlZiIsICJfYXN5bmNUb0dlbmVyYXRvciIsICJ0aXRsZXMiLCAicnZzZWN0aW9uIiwgImZvcm1hdHZlcnNpb24iLCAicHJvcCIsICJjdXJ0aW1lc3RhbXAiLCAicnZwcm9wIiwgInJ2c2xvdHMiLCAiX3giLCAiX3gyIiwgImFwcGx5IiwgImFyZ3VtZW50cyIsICJtYXJrQXNEb25lIiwgImluZGV4IiwgImNsb3NpbmdSZW1hcmtzIiwgIndnVXNlck5hbWUiLCAic2VjdGlvbk5vZGUiLCAiZG9jdW1lbnQiLCAiZ2V0RWxlbWVudEJ5SWQiLCAic2VjdGlvbk51bWJlciIsICIkIiwgInNpYmxpbmdzIiwgImZpbmQiLCAibWF0Y2giLCAiYmFzZXRpbWVzdGFtcCIsICJjb250ZW50IiwgInJldmlzaW9uIiwgInRoZW4iLCAiZGF0YSIsICJwYWdlcyIsICJEZWZlcnJlZCIsICJyZWplY3QiLCAicGFnZSIsICJpbnZhbGlkIiwgIm1pc3NpbmciLCAicmV2aXNpb25zIiwgInNsb3RzIiwgIm1haW4iLCAidGltZXN0YW1wIiwgInJlc29sdmUiLCAidHJpbSIsICJlZGl0UGFyYW1zIiwgInNlY3Rpb24iLCAidGV4dCIsICJzdGFydHRpbWVzdGFtcCIsICJub2NyZWF0ZSIsICJhc3NlcnQiLCAiaW1wb3J0X2V4dF9nYWRnZXQyIiwgInVscyIsICJoYW5zIiwgImhhbnQiLCAibG9jYWxpemUiLCAiZW4iLCAicHJvcHMiLCAiX19wcm9wcyIsICJvcGVuIiwgInJlZiIsICJzdWJtaXR0aW5nIiwgInJpZ2h0c0NoYW5nZVN1bW1hcnkiLCAiY3VzdG9tRXhwaXJ5IiwgIndhdGNoVGFsa1BhZ2UiLCAicmlnaHRMb2ciLCAiX2dldFBlcm1pc3Npb25OYW1lcyIsICJsb2dVcmwiLCAidXRpbCIsICJnZXRVcmwiLCAidHlwZSIsICJleHBpcnlJdGVtcyIsICJ2YWx1ZSIsICJsYWJlbCIsICJsb2FkUmlnaHRMb2ciLCAibGlzdCIsICJsZWFjdGlvbiIsICJsZXRpdGxlIiwgImxlbGltaXQiLCAiZG9uZSIsICJsb2dldmVudHMiLCAibG9ncyIsICJsb2ciLCAiZGF0ZSIsICJjYWxlbmRhciIsICJyaWdodHMiLCAibmV3Z3JvdXBzIiwgImpvaW4iLCAiY2xvc2UiLCAib25DbG9zZSIsICJzdWJtaXQiLCAiX3JlZjIiLCAiZG9uZURhdGEiLCAiTnVtYmVyIiwgInBhcnNlSW50IiwgIm5ld3JldmlkIiwgInNldFRpbWVvdXQiLCAibG9jYXRpb24iLCAicmVsb2FkIiwgImVycm9yIiwgIm5vdGlmeSIsICJTdHJpbmciLCAidGFnIiwgIm9uTW91bnRlZCIsICJpbXBvcnRfdnVlMyIsICJfaG9pc3RlZF8xIiwgImNsYXNzIiwgIl9ob2lzdGVkXzIiLCAiX2hvaXN0ZWRfMyIsICJfaG9pc3RlZF80IiwgImZvciIsICJfaG9pc3RlZF81IiwgIl9ob2lzdGVkXzYiLCAiX2hvaXN0ZWRfNyIsICJfaG9pc3RlZF84IiwgImtleSIsICJyZW5kZXIiLCAiX2N0eCIsICJfY2FjaGUiLCAiJHByb3BzIiwgIiRzZXR1cCIsICIkZGF0YSIsICIkb3B0aW9ucyIsICJvcGVuQmxvY2siLCAiY3JlYXRlQmxvY2siLCAiJGV2ZW50IiwgImFjdGlvblR5cGUiLCAiZGlzYWJsZWQiLCAib25QcmltYXJ5IiwgIm9uRGVmYXVsdCIsICJkZWZhdWx0IiwgIndpdGhDdHgiLCAiY3JlYXRlRWxlbWVudFZOb2RlIiwgImhyZWYiLCAidGFyZ2V0IiwgInJlbCIsICJ0b0Rpc3BsYXlTdHJpbmciLCAiY3JlYXRlVGV4dFZOb2RlIiwgImNyZWF0ZVZOb2RlIiwgImlkIiwgIm1vZGVsVmFsdWUiLCAicGxhY2Vob2xkZXIiLCAiXyIsICJzZWxlY3RlZCIsICJjcmVhdGVDb21tZW50Vk5vZGUiLCAiY3JlYXRlRWxlbWVudEJsb2NrIiwgIkFwcF9kZWZhdWx0IiwgIl9fZmlsZSIsICJfX3Njb3BlSWQiLCAiQXBwX2RlZmF1bHQyIiwgImFwcCIsICJyb290IiwgInNob3dEaWFsb2ciLCAic2hvd0RpYWxvZzIiLCAiJGJvZHkiLCAidW5tb3VudCIsICJjcmVhdGVFbGVtZW50IiwgImFwcGVuZCIsICJjcmVhdGVBcHAiLCAibW91bnQiLCAiZ2V0Qm9keSIsICJvbiIsICJldmVudCIsICJfJGVsZW1lbnQkcGFyZW50cyRwcmUiLCAicHJldmVudERlZmF1bHQiLCAiJGVsZW1lbnQiLCAiZ2V0UGFyYW1WYWx1ZSIsICJhdHRyIiwgInNlY3Rpb25JZCIsICJwYXJlbnRzIiwgInByZXYiXQp9Cg==
