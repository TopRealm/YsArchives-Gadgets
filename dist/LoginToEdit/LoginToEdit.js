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

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL0xvZ2luVG9FZGl0L0xvZ2luVG9FZGl0LnRzIiwgInNyYy9BamF4TG9naW4vb3B0aW9ucy5qc29uIiwgInNyYy9Mb2dpblRvRWRpdC9tb2R1bGVzL2luaXREaWFsb2cudHMiLCAiZGlzdC9Mb2dpblRvRWRpdC9zcmMvTG9naW5Ub0VkaXQvQXBwLnZ1ZSIsICJzcmMvTG9naW5Ub0VkaXQvbW9kdWxlcy9pMThuLnRzIiwgInNmYy10ZW1wbGF0ZTpFOlxcZ2hSZXBvXFxZc0FyY2hpdmVzLUdhZGdldHNcXHNyY1xcTG9naW5Ub0VkaXRcXEFwcC52dWU/dHlwZT10ZW1wbGF0ZSIsICJzcmMvTG9naW5Ub0VkaXQvQXBwLnZ1ZSJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHtnZXRCb2R5fSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuaW1wb3J0IHtpbml0RGlhbG9nfSBmcm9tICcuL21vZHVsZXMvaW5pdERpYWxvZyc7XG5cbnZvaWQgZ2V0Qm9keSgpLnRoZW4oZnVuY3Rpb24gbG9naW5Ub0VkaXQoJGJvZHk6IEpRdWVyeTxIVE1MQm9keUVsZW1lbnQ+KTogdm9pZCB7XG5cdGNvbnN0IHt3Z1VzZXJOYW1lfSA9IG13LmNvbmZpZy5nZXQoKTtcblxuXHRpZiAod2dVc2VyTmFtZSkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGluaXREaWFsb2coJGJvZHkpO1xufSk7XG4iLCAie1xuXHRcImxvZ2luRWxlbWVudFNlbGVjdG9yXCI6IFwiYTpoYXMoLmFqYXhsb2dpbi1tb3VudC1wb2ludCksI3B0LWxvZ2luPmEsLnZlY3Rvci11c2VyLW1lbnUtbG9naW4+YSwjdXNlci10b29scz5hW2hyZWYqPVxcXCJTcGVjaWFsXFxcIl0sLm1haW5wYWdlLXRvcC1tZW51PmxpOm50aC1jaGlsZCgyKSBhXCIsXG5cdFwidmVyc2lvblwiOiBcIjQuMVwiXG59XG4iLCAiaW1wb3J0ICogYXMgT1BUSU9OUyBmcm9tICd+L0FqYXhMb2dpbi9vcHRpb25zLmpzb24nO1xuaW1wb3J0IHt0eXBlIEFwcCBhcyBWdWVBcHAsIGNyZWF0ZUFwcH0gZnJvbSAndnVlJztcbmltcG9ydCBBcHAgZnJvbSAnLi4vQXBwLnZ1ZSc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4vaTE4bic7XG5cbmNvbnN0IHtza2luLCB3Z0FjdGlvbiwgd2dQYWdlTmFtZX0gPSBtdy5jb25maWcuZ2V0KCk7XG5jb25zdCBpc0NpdGl6ZW46IGJvb2xlYW4gPSBza2luID09PSAnY2l0aXplbic7XG5jb25zdCBsb2dpblVSTDogc3RyaW5nID0gbXcudXRpbC5nZXRVcmwoJ1NwZWNpYWw6VXNlckxvZ2luJywge1xuXHRyZXR1cm50bzogd2dQYWdlTmFtZSxcbn0pO1xuY29uc3QgcmVnaXN0ZXJVUkw6IHN0cmluZyA9IG13LnV0aWwuZ2V0VXJsKCdTcGVjaWFsOkNyZWF0ZUFjY291bnQnLCB7XG5cdHJldHVybnRvOiB3Z1BhZ2VOYW1lLFxufSk7XG5cbmxldCBhcHA6IFZ1ZUFwcDxFbGVtZW50PiB8IHVuZGVmaW5lZDtcbmxldCByb290OiBIVE1MRGl2RWxlbWVudCB8IHVuZGVmaW5lZDtcblxuY29uc3QgY2xvc2VEaWFsb2cgPSAoKTogdm9pZCA9PiB7XG5cdGFwcD8udW5tb3VudCgpO1xuXHRhcHAgPSB1bmRlZmluZWQ7XG5cdHJvb3Q/LnJlbW92ZSgpO1xuXHRyb290ID0gdW5kZWZpbmVkO1xufTtcblxuY29uc3Qgb3BlbkRpYWxvZyA9ICgpOiB2b2lkID0+IHtcblx0aWYgKGFwcCkge1xuXHRcdGNsb3NlRGlhbG9nKCk7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0cm9vdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHRkb2N1bWVudC5ib2R5LmFwcGVuZChyb290KTtcblx0YXBwID0gY3JlYXRlQXBwKEFwcCwge1xuXHRcdG9uTG9naW46ICgpOiB2b2lkID0+IHtcblx0XHRcdGNvbnN0ICRlbGVtZW50OiBKUXVlcnk8SFRNTEFuY2hvckVsZW1lbnQ+ID0gJChPUFRJT05TLmxvZ2luRWxlbWVudFNlbGVjdG9yKTtcblx0XHRcdGlmICgkZWxlbWVudC5sZW5ndGgpIHtcblx0XHRcdFx0JGVsZW1lbnQudHJpZ2dlcignY2xpY2snKTtcblx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdGxvY2F0aW9uLmhyZWYgPSBsb2dpblVSTDtcblx0XHRcdH1cblx0XHR9LFxuXHRcdG9uUmVnaXN0ZXI6ICgpOiB2b2lkID0+IHtcblx0XHRcdGxvY2F0aW9uLmhyZWYgPSByZWdpc3RlclVSTDtcblx0XHR9LFxuXHRcdG9uQ2xvc2U6IGNsb3NlRGlhbG9nLFxuXHR9KTtcblx0YXBwLm1vdW50KHJvb3QpO1xufTtcblxuY29uc3QgaW5pdERpYWxvZyA9ICgkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4pOiB2b2lkID0+IHtcblx0Y29uc3QgJGNhVmlld3NvdXJjZTogSlF1ZXJ5ID0gJGJvZHkuZmluZCgnI2NhLXZpZXdzb3VyY2UnKTtcblx0aWYgKCRjYVZpZXdzb3VyY2UubGVuZ3RoKSB7XG5cdFx0Y29uc3QgZWRpdEljb246IHN0cmluZyA9IGlzQ2l0aXplbiA/ICc8c3BhbiBjbGFzcz1cImNpdGl6ZW4tdWktaWNvbiBtdy11aS1pY29uLXdpa2ltZWRpYS1lZGl0XCI+PC9zcGFuPicgOiAnJztcblx0XHQkY2FWaWV3c291cmNlXG5cdFx0XHQuYXR0cignaWQnLCAnY2EtZWRpdCcpXG5cdFx0XHQuZmluZCgnYScpXG5cdFx0XHQuYXR0cignYXJpYS1sYWJlbCcsIGdldE1lc3NhZ2UoJ0RpYWxvZ01lc3NhZ2UnKSlcblx0XHRcdC5odG1sKGVkaXRJY29uICsgZ2V0TWVzc2FnZSgnRWRpdCcpKVxuXHRcdFx0Lm9uKCdjbGljaycsIChldmVudDogSlF1ZXJ5LkNsaWNrRXZlbnQpOiB2b2lkID0+IHtcblx0XHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRcdFx0b3BlbkRpYWxvZygpO1xuXHRcdFx0fSk7XG5cdH1cblxuXHRpZiAoWydlZGl0JywgJ3N1Ym1pdCddLmluY2x1ZGVzKHdnQWN0aW9uKSkge1xuXHRcdG9wZW5EaWFsb2coKTtcblx0fVxufTtcblxuZXhwb3J0IHtpbml0RGlhbG9nfTtcbiIsICI8c2NyaXB0IHNldHVwIGxhbmc9XCJ0c1wiPlxuaW1wb3J0IHtDZHhCdXR0b24sIENkeERpYWxvZ30gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4vbW9kdWxlcy9pMThuJztcblxuY29uc3QgcHJvcHMgPSBkZWZpbmVQcm9wczx7XG5cdG9uTG9naW46ICgpID0+IHZvaWQ7XG5cdG9uUmVnaXN0ZXI6ICgpID0+IHZvaWQ7XG5cdG9uQ2xvc2U6ICgpID0+IHZvaWQ7XG59PigpO1xuXG5jb25zdCBjbG9zZSA9ICgpOiB2b2lkID0+IHtcblx0cHJvcHMub25DbG9zZSgpO1xufTtcblxuY29uc3QgaGFuZGxlT3BlbkNoYW5nZSA9IChvcGVuOiBib29sZWFuKTogdm9pZCA9PiB7XG5cdGlmICghb3Blbikge1xuXHRcdGNsb3NlKCk7XG5cdH1cbn07XG5cbmNvbnN0IHJ1bkxvZ2luID0gKCk6IHZvaWQgPT4ge1xuXHRjbG9zZSgpO1xuXHRwcm9wcy5vbkxvZ2luKCk7XG59O1xuXG5jb25zdCBydW5SZWdpc3RlciA9ICgpOiB2b2lkID0+IHtcblx0Y2xvc2UoKTtcblx0cHJvcHMub25SZWdpc3RlcigpO1xufTtcbjwvc2NyaXB0PlxuXG48dGVtcGxhdGU+XG5cdDxjZHgtZGlhbG9nXG5cdFx0Om9wZW49XCJ0cnVlXCJcblx0XHQ6dGl0bGU9XCJnZXRNZXNzYWdlKCdEaWFsb2dUaXRsZScpXCJcblx0XHQ6cHJpbWFyeS1hY3Rpb249XCJ7bGFiZWw6IGdldE1lc3NhZ2UoJ0xvZ2luJyksIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9XCJcblx0XHQ6ZGVmYXVsdC1hY3Rpb249XCJ7bGFiZWw6IGdldE1lc3NhZ2UoJ0NhbmNlbCcpfVwiXG5cdFx0OnVzZS1jbG9zZS1idXR0b249XCJ0cnVlXCJcblx0XHRAdXBkYXRlOm9wZW49XCJoYW5kbGVPcGVuQ2hhbmdlXCJcblx0XHRAZGVmYXVsdD1cImNsb3NlXCJcblx0XHRAcHJpbWFyeT1cInJ1bkxvZ2luXCJcblx0PlxuXHRcdDxwPnt7IGdldE1lc3NhZ2UoJ0RpYWxvZ01lc3NhZ2UnKSB9fTwvcD5cblx0XHQ8ZGl2IGNsYXNzPVwibG9naW4tdG8tZWRpdF9fYWN0aW9uc1wiPlxuXHRcdFx0PGNkeC1idXR0b24gd2VpZ2h0PVwibm9ybWFsXCIgYWN0aW9uPVwicHJvZ3Jlc3NpdmVcIiBAY2xpY2s9XCJydW5SZWdpc3RlclwiPlxuXHRcdFx0XHR7eyBnZXRNZXNzYWdlKCdSZWdpc3RlcicpIH19XG5cdFx0XHQ8L2NkeC1idXR0b24+XG5cdFx0PC9kaXY+XG5cdDwvY2R4LWRpYWxvZz5cbjwvdGVtcGxhdGU+XG5cbjxzdHlsZSBzY29wZWQgbGFuZz1cImxlc3NcIj5cbi5sb2dpbi10by1lZGl0X19hY3Rpb25zIHtcblx0ZGlzcGxheTogZmxleDtcblx0ZmxleC1mbG93OiByb3cgd3JhcDtcblx0Z2FwOiAxZW07XG5cdG1hcmdpbi10b3A6IDAuNzVyZW07XG5cdHBsYWNlLWNvbnRlbnQ6IHNwYWNlLWJldHdlZW4gY2VudGVyO1xufVxuPC9zdHlsZT5cbiIsICJpbXBvcnQge2xvY2FsaXplfSBmcm9tICdleHQuZ2FkZ2V0LmkxOG4nO1xuXG5jb25zdCBnZXRJMThuTWVzc2FnZXMgPSAoKSA9PiB7XG5cdHJldHVybiB7XG5cdFx0Q2FuY2VsOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0NhbmNlbCcsXG5cdFx0XHRqYTogJ+OCreODo+ODs+OCu+ODqycsXG5cdFx0XHQnemgtaGFucyc6ICfmmoLkuI3nmbvlvZXotKblj7cnLFxuXHRcdFx0J3poLWhhbnQnOiAn5pqr5LiN55m75YWl6LOs6JmfJyxcblx0XHR9KSxcblx0XHRFZGl0OiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0VkaXQnLFxuXHRcdFx0amE6ICfnt6jpm4YnLFxuXHRcdFx0J3poLWhhbnMnOiAn57yW6L6RJyxcblx0XHRcdCd6aC1oYW50JzogJ+e3qOi8rycsXG5cdFx0fSksXG5cdFx0TG9naW46IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTG9naW4nLFxuXHRcdFx0amE6ICfjg63jgrDjgqTjg7MnLFxuXHRcdFx0J3poLWhhbnMnOiAn55m75b2V5bey5pyJ6LSm5Y+3Jyxcblx0XHRcdCd6aC1oYW50JzogJ+eZu+WFpeW3suacieizrOiZnycsXG5cdFx0fSksXG5cdFx0UmVnaXN0ZXI6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnUmVnaXN0ZXInLFxuXHRcdFx0amE6ICfjgqLjgqvjgqbjg7Pjg4jjgpLkvZzmiJAnLFxuXHRcdFx0J3poLWhhbnMnOiAn5rOo5YaM5paw55qE6LSm5Y+3Jyxcblx0XHRcdCd6aC1oYW50JzogJ+iou+WGiuaWsOeahOizrOiZnycsXG5cdFx0fSksXG5cdFx0RGlhbG9nVGl0bGU6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnV2VsY29tZSB0byBZb3VzaG91IEFyY2hpdmVzIScsXG5cdFx0XHRqYTogJ+OAjOacieWFveaho+ahiOmmhuOAjeOBuOOCiOOBhuOBk+OBneOBp+OBme+8gScsXG5cdFx0XHQnemgtaGFucyc6ICfmrKLov47mnaXliLDmnInlhb3moaPmoYjppobvvIEnLFxuXHRcdFx0J3poLWhhbnQnOiAn5q2h6L+O5L6G5Yiw5pyJ54245qqU5qGI6aSo77yBJyxcblx0XHR9KSxcblx0XHREaWFsb2dNZXNzYWdlOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1lvdSBoYXZlIG5vdCB5ZXQgbG9nZ2VkIGluLiBSZWdpc3RlciBhbmQgbG9nIGluIHRvIHlvdXIgYWNjb3VudCB0byBjb250cmlidXRlLicsXG5cdFx0XHRqYTogJ+OBguOBquOBn+OBr+OBvuOBoOacieeNo+OCouODvOOCq+OCpOODluOCueOBq+ODreOCsOOCpOODs+OBl+OBpuOBhOOBvuOBm+OCk+OAguOCouOCq+OCpuODs+ODiOOCkuS9nOaIkOOBl+OAgeODreOCsOOCpOODs+OBl+OBpuacieeNo+OCouODvOOCq+OCpOODluOCueOCkuaUueWWhOOBmeOCi+OBk+OBqOOBjOOBp+OBjeOBvuOBmeOAgicsXG5cdFx0XHQnemgtaGFucyc6ICfmgqjlsJrmnKrnmbvlvZXliLDmnInlhb3moaPmoYjppobjgILmgqjlj6/ku6Xms6jlhozlubbnmbvlvZXotKblj7fvvIzluK7liqnlrozlloTmnInlhb3moaPmoYjppobjgIInLFxuXHRcdFx0J3poLWhhbnQnOiAn5oKo5bCa5pyq55m76YyE5Yiw5pyJ54245qqU5qGI6aSo44CC5oKo5Y+v5Lul5rOo5YaK5Lim55m76YyE6LOs5oi277yM5bmr5Yqp5a6M5ZaE5pyJ54245qqU5qGI6aSo44CCJyxcblx0XHR9KSxcblx0fTtcbn07XG5cbmNvbnN0IGkxOG5NZXNzYWdlcyA9IGdldEkxOG5NZXNzYWdlcygpO1xuXG5jb25zdCBnZXRNZXNzYWdlOiBHZXRNZXNzYWdlczx0eXBlb2YgaTE4bk1lc3NhZ2VzPiA9IChrZXkpID0+IHtcblx0cmV0dXJuIGkxOG5NZXNzYWdlc1trZXldIHx8IGtleTtcbn07XG5cbmV4cG9ydCB7Z2V0TWVzc2FnZX07XG4iLCAiaW1wb3J0IHsgdG9EaXNwbGF5U3RyaW5nIGFzIF90b0Rpc3BsYXlTdHJpbmcsIGNyZWF0ZUVsZW1lbnRWTm9kZSBhcyBfY3JlYXRlRWxlbWVudFZOb2RlLCBjcmVhdGVUZXh0Vk5vZGUgYXMgX2NyZWF0ZVRleHRWTm9kZSwgd2l0aEN0eCBhcyBfd2l0aEN0eCwgY3JlYXRlVk5vZGUgYXMgX2NyZWF0ZVZOb2RlLCBvcGVuQmxvY2sgYXMgX29wZW5CbG9jaywgY3JlYXRlQmxvY2sgYXMgX2NyZWF0ZUJsb2NrIH0gZnJvbSBcInZ1ZVwiXG5cbmNvbnN0IF9ob2lzdGVkXzEgPSB7IGNsYXNzOiBcImxvZ2luLXRvLWVkaXRfX2FjdGlvbnNcIiB9XG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlQmxvY2soJHNldHVwW1wiQ2R4RGlhbG9nXCJdLCB7XG4gICAgb3BlbjogdHJ1ZSxcbiAgICB0aXRsZTogJHNldHVwLmdldE1lc3NhZ2UoJ0RpYWxvZ1RpdGxlJyksXG4gICAgXCJwcmltYXJ5LWFjdGlvblwiOiB7bGFiZWw6ICRzZXR1cC5nZXRNZXNzYWdlKCdMb2dpbicpLCBhY3Rpb25UeXBlOiAncHJvZ3Jlc3NpdmUnfSxcbiAgICBcImRlZmF1bHQtYWN0aW9uXCI6IHtsYWJlbDogJHNldHVwLmdldE1lc3NhZ2UoJ0NhbmNlbCcpfSxcbiAgICBcInVzZS1jbG9zZS1idXR0b25cIjogdHJ1ZSxcbiAgICBcIm9uVXBkYXRlOm9wZW5cIjogJHNldHVwLmhhbmRsZU9wZW5DaGFuZ2UsXG4gICAgb25EZWZhdWx0OiAkc2V0dXAuY2xvc2UsXG4gICAgb25QcmltYXJ5OiAkc2V0dXAucnVuTG9naW5cbiAgfSwge1xuICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJwXCIsIG51bGwsIF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLmdldE1lc3NhZ2UoJ0RpYWxvZ01lc3NhZ2UnKSksIDEgLyogVEVYVCAqLyksXG4gICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIF9ob2lzdGVkXzEsIFtcbiAgICAgICAgX2NyZWF0ZVZOb2RlKCRzZXR1cFtcIkNkeEJ1dHRvblwiXSwge1xuICAgICAgICAgIHdlaWdodDogXCJub3JtYWxcIixcbiAgICAgICAgICBhY3Rpb246IFwicHJvZ3Jlc3NpdmVcIixcbiAgICAgICAgICBvbkNsaWNrOiAkc2V0dXAucnVuUmVnaXN0ZXJcbiAgICAgICAgfSwge1xuICAgICAgICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgICAgICAgIF9jcmVhdGVUZXh0Vk5vZGUoX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnUmVnaXN0ZXInKSksIDEgLyogVEVYVCAqLylcbiAgICAgICAgICBdKSxcbiAgICAgICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgICAgICB9KVxuICAgICAgXSlcbiAgICBdKSxcbiAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICB9LCA4IC8qIFBST1BTICovLCBbXCJ0aXRsZVwiLCBcInByaW1hcnktYWN0aW9uXCIsIFwiZGVmYXVsdC1hY3Rpb25cIl0pKVxufSIsICJpbXBvcnQgc2NyaXB0IGZyb20gXCJFOlxcXFxnaFJlcG9cXFxcWXNBcmNoaXZlcy1HYWRnZXRzXFxcXHNyY1xcXFxMb2dpblRvRWRpdFxcXFxBcHAudnVlP3R5cGU9c2NyaXB0XCI7aW1wb3J0IFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcTG9naW5Ub0VkaXRcXFxcQXBwLnZ1ZT90eXBlPXN0eWxlJmluZGV4PTBcIjtpbXBvcnQgeyByZW5kZXIgfSBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcTG9naW5Ub0VkaXRcXFxcQXBwLnZ1ZT90eXBlPXRlbXBsYXRlXCI7IHNjcmlwdC5yZW5kZXIgPSByZW5kZXI7c2NyaXB0Ll9fZmlsZSA9IFwic3JjXFxcXExvZ2luVG9FZGl0XFxcXEFwcC52dWVcIjtzY3JpcHQuX19zY29wZUlkID0gXCJkYXRhLXYtY2I0YWEzY2RcIjtleHBvcnQgZGVmYXVsdCBzY3JpcHQ7Il0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFBQSxxQkFBc0JDLFFBQUEsaUJBQUE7O0FDQ3JCLElBQUFDLHVCQUF3Qjs7QUNBekIsSUFBQUMsY0FBNENGLFFBQUEsS0FBQTs7QUNBNUMsSUFBQUcsZUFBbUNILFFBQUEsa0JBQUE7O0FDRG5DLElBQUFJLG9CQUF1QkosUUFBQSxpQkFBQTtBQUV2QixJQUFNSyxrQkFBa0JBLE1BQU07QUFDN0IsU0FBTztJQUNOQyxTQUFBLEdBQVFGLGtCQUFBRyxVQUFTO01BQ2hCQyxJQUFJO01BQ0pDLElBQUk7TUFDSixXQUFXO01BQ1gsV0FBVztJQUNaLENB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QUcsRUFDUkUsS0FBSyxjQUFjOUUsV0FBVyxlQUFlLENBQUMsRUFDOUMrRSxLQUFLRixXQUFXN0UsV0FBVyxNQUFNLENBQUMsRUFDbENnRixHQUFHLFNBQVVDLFdBQW1DO0FBQ2hEQSxZQUFNQyxlQUFlO0FBQ3JCdEIsaUJBQVc7SUFDWixDQUFDO0VBQ0g7QUFFQSxNQUFJLENBQUMsUUFBUSxRQUFRLEVBQUV1QixTQUFTdkMsUUFBUSxHQUFHO0FBQzFDZ0IsZUFBVztFQUNaO0FBQ0Q7O0FGaEVBLE1BQUEsR0FBSzdFLG1CQUFBcUcsU0FBUSxFQUFFQyxLQUFLLFNBQVNDLFlBQVlaLE9BQXNDO0FBQzlFLFFBQU07SUFBQ2E7RUFBVSxJQUFJekMsR0FBR0MsT0FBT0MsSUFBSTtBQUVuQyxNQUFJdUMsWUFBWTtBQUNmO0VBQ0Q7QUFFQWQsYUFBV0MsS0FBSztBQUNqQixDQUFDOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfZXh0X2dhZGdldDIiLCAicmVxdWlyZSIsICJsb2dpbkVsZW1lbnRTZWxlY3RvciIsICJpbXBvcnRfdnVlMyIsICJpbXBvcnRfY29kZXgiLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAiZ2V0STE4bk1lc3NhZ2VzIiwgIkNhbmNlbCIsICJsb2NhbGl6ZSIsICJlbiIsICJqYSIsICJFZGl0IiwgIkxvZ2luIiwgIlJlZ2lzdGVyIiwgIkRpYWxvZ1RpdGxlIiwgIkRpYWxvZ01lc3NhZ2UiLCAiaTE4bk1lc3NhZ2VzIiwgImdldE1lc3NhZ2UiLCAia2V5IiwgInByb3BzIiwgIl9fcHJvcHMiLCAiY2xvc2UiLCAib25DbG9zZSIsICJoYW5kbGVPcGVuQ2hhbmdlIiwgIm9wZW4iLCAicnVuTG9naW4iLCAib25Mb2dpbiIsICJydW5SZWdpc3RlciIsICJvblJlZ2lzdGVyIiwgImltcG9ydF92dWUyIiwgIl9ob2lzdGVkXzEiLCAiY2xhc3MiLCAicmVuZGVyIiwgIl9jdHgiLCAiX2NhY2hlIiwgIiRwcm9wcyIsICIkc2V0dXAiLCAiJGRhdGEiLCAiJG9wdGlvbnMiLCAib3BlbkJsb2NrIiwgImNyZWF0ZUJsb2NrIiwgInRpdGxlIiwgImxhYmVsIiwgImFjdGlvblR5cGUiLCAib25EZWZhdWx0IiwgIm9uUHJpbWFyeSIsICJkZWZhdWx0IiwgIndpdGhDdHgiLCAiY3JlYXRlRWxlbWVudFZOb2RlIiwgInRvRGlzcGxheVN0cmluZyIsICJjcmVhdGVWTm9kZSIsICJ3ZWlnaHQiLCAiYWN0aW9uIiwgIm9uQ2xpY2siLCAiY3JlYXRlVGV4dFZOb2RlIiwgIl8iLCAiQXBwX2RlZmF1bHQiLCAiX19maWxlIiwgIl9fc2NvcGVJZCIsICJBcHBfZGVmYXVsdDIiLCAic2tpbiIsICJ3Z0FjdGlvbiIsICJ3Z1BhZ2VOYW1lIiwgIm13IiwgImNvbmZpZyIsICJnZXQiLCAiaXNDaXRpemVuIiwgImxvZ2luVVJMIiwgInV0aWwiLCAiZ2V0VXJsIiwgInJldHVybnRvIiwgInJlZ2lzdGVyVVJMIiwgImFwcCIsICJyb290IiwgImNsb3NlRGlhbG9nIiwgInVubW91bnQiLCAicmVtb3ZlIiwgIm9wZW5EaWFsb2ciLCAiZG9jdW1lbnQiLCAiY3JlYXRlRWxlbWVudCIsICJib2R5IiwgImFwcGVuZCIsICJjcmVhdGVBcHAiLCAiJGVsZW1lbnQiLCAiJCIsICJsZW5ndGgiLCAidHJpZ2dlciIsICJsb2NhdGlvbiIsICJocmVmIiwgIm1vdW50IiwgImluaXREaWFsb2ciLCAiJGJvZHkiLCAiJGNhVmlld3NvdXJjZSIsICJmaW5kIiwgImVkaXRJY29uIiwgImF0dHIiLCAiaHRtbCIsICJvbiIsICJldmVudCIsICJwcmV2ZW50RGVmYXVsdCIsICJpbmNsdWRlcyIsICJnZXRCb2R5IiwgInRoZW4iLCAibG9naW5Ub0VkaXQiLCAid2dVc2VyTmFtZSJdCn0K
