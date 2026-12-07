/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/LoginToEdit}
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

// dist/LoginToEdit/LoginToEdit.js
//! src/LoginToEdit/LoginToEdit.ts
var import_ext_gadget2 = require("ext.gadget.Util");
//! src/AjaxLogin/options.json
var loginElementSelector = 'a:has(.ajaxlogin-mount-point),#pt-login>a,.vector-user-menu-login>a,#user-tools>a[href*="Special"],.mainpage-top-menu>li:nth-child(2) a';
//! src/LoginToEdit/modules/initDialog.ts
var import_vue3 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
//! src/LoginToEdit/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    Cancel: (0, import_ext_gadget.localize)({
      en: "Cancel",
      ja: "キャンセル",
      "zh-hans": "暂不登录账号",
      "zh-hant": "暫不登入賬號"
    }),
    Edit: (0, import_ext_gadget.localize)({
      en: "Edit",
      ja: "編集",
      "zh-hans": "编辑",
      "zh-hant": "編輯"
    }),
    Login: (0, import_ext_gadget.localize)({
      en: "Login",
      ja: "ログイン",
      "zh-hans": "登录已有账号",
      "zh-hant": "登入已有賬號"
    }),
    Register: (0, import_ext_gadget.localize)({
      en: "Register",
      ja: "アカウントを作成",
      "zh-hans": "注册新的账号",
      "zh-hant": "註冊新的賬號"
    }),
    DialogTitle: (0, import_ext_gadget.localize)({
      en: "Welcome to Youshou Archives!",
      ja: "「有兽档案馆」へようこそです！",
      "zh-hans": "欢迎来到有兽档案馆！",
      "zh-hant": "歡迎來到有獸檔案館！"
    }),
    DialogMessage: (0, import_ext_gadget.localize)({
      en: "You have not yet logged in. Register and log in to your account to contribute.",
      ja: "あなたはまだ有獣アーカイブスにログインしていません。アカウントを作成し、ログインして有獣アーカイブスを改善することができます。",
      "zh-hans": "您尚未登录到有兽档案馆。您可以注册并登录账号，帮助完善有兽档案馆。",
      "zh-hant": "您尚未登錄到有獸檔案館。您可以注冊並登錄賬戶，幫助完善有獸檔案館。"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
var App_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  __name: "App",
  props: {
    onLogin: {
      type: Function,
      required: true
    },
    onRegister: {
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
    const runLogin = () => {
      close();
      props.onLogin();
    };
    const runRegister = () => {
      close();
      props.onRegister();
    };
    const __returned__ = {
      props,
      close,
      handleOpenChange,
      runLogin,
      runRegister,
      get CdxButton() {
        return import_codex.CdxButton;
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
var import_vue2 = require("vue");
var _hoisted_1 = {
  class: "login-to-edit__actions"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue2.openBlock)(), (0, import_vue2.createBlock)($setup["CdxDialog"], {
    open: true,
    title: $setup.getMessage("DialogTitle"),
    "primary-action": {
      label: $setup.getMessage("Login"),
      actionType: "progressive"
    },
    "default-action": {
      label: $setup.getMessage("Cancel")
    },
    "use-close-button": true,
    "onUpdate:open": $setup.handleOpenChange,
    onDefault: $setup.close,
    onPrimary: $setup.runLogin
  }, {
    default: (0, import_vue2.withCtx)(() => [(0, import_vue2.createElementVNode)(
      "p",
      null,
      (0, import_vue2.toDisplayString)($setup.getMessage("DialogMessage")),
      1
      /* TEXT */
    ), (0, import_vue2.createElementVNode)("div", _hoisted_1, [(0, import_vue2.createVNode)($setup["CdxButton"], {
      weight: "normal",
      action: "progressive",
      onClick: $setup.runRegister
    }, {
      default: (0, import_vue2.withCtx)(() => [(0, import_vue2.createTextVNode)(
        (0, import_vue2.toDisplayString)($setup.getMessage("Register")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    })])]),
    _: 1
    /* STABLE */
  }, 8, ["title", "primary-action", "default-action"]);
}
//! src/LoginToEdit/App.vue
App_default.render = render;
App_default.__file = "src\\LoginToEdit\\App.vue";
App_default.__scopeId = "data-v-cb4aa3cd";
var App_default2 = App_default;
//! src/LoginToEdit/modules/initDialog.ts
var {
  skin,
  wgAction,
  wgPageName
} = mw.config.get();
var isCitizen = skin === "citizen";
var loginURL = mw.util.getUrl("Special:UserLogin", {
  returnto: wgPageName
});
var registerURL = mw.util.getUrl("Special:CreateAccount", {
  returnto: wgPageName
});
var app;
var root;
var closeDialog = () => {
  app === null || app === void 0 || app.unmount();
  app = void 0;
  root === null || root === void 0 || root.remove();
  root = void 0;
};
var openDialog = () => {
  if (app) {
    closeDialog();
    return;
  }
  root = document.createElement("div");
  document.body.append(root);
  app = (0, import_vue3.createApp)(App_default2, {
    onLogin: () => {
      const $element = $(loginElementSelector);
      if ($element.length) {
        $element.trigger("click");
      } else {
        location.href = loginURL;
      }
    },
    onRegister: () => {
      location.href = registerURL;
    },
    onClose: closeDialog
  });
  app.mount(root);
};
var initDialog = ($body) => {
  const $caViewsource = $body.find("#ca-viewsource");
  if ($caViewsource.length) {
    const editIcon = isCitizen ? '<span class="citizen-ui-icon mw-ui-icon-wikimedia-edit"></span>' : "";
    $caViewsource.attr("id", "ca-edit").find("a").attr("aria-label", getMessage("DialogMessage")).html(editIcon + getMessage("Edit")).on("click", (event) => {
      event.preventDefault();
      openDialog();
    });
  }
  if (["edit", "submit"].includes(wgAction)) {
    openDialog();
  }
};
//! src/LoginToEdit/LoginToEdit.ts
void (0, import_ext_gadget2.getBody)().then(function loginToEdit($body) {
  const {
    wgUserName
  } = mw.config.get();
  if (wgUserName) {
    return;
  }
  initDialog($body);
});

})();

/* </nowiki> */

