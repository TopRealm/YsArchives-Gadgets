/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * _addText: '{{Gadget Header|license=GPL-3.0-or-later}}'
 *
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/AjaxLogin}
 * @author 安忆 <i@anyi.in>
 * @license GPL-3.0-or-later {@link https://youshou.wiki/wiki/H:GPLV3}
 */

/**
 * Copyright (C)  安忆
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

// dist/AjaxLogin/AjaxLogin.js
//! src/AjaxLogin/options.json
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
var loginElementSelector = 'a:has(.ajaxlogin-mount-point),#pt-login>a,.vector-user-menu-login>a,#user-tools>a[href*="Special"],.mainpage-top-menu>li:nth-child(2) a';
var version = "4.1";
//! src/AjaxLogin/AjaxLogin.ts
var import_ext_gadget9 = require("ext.gadget.Util");
//! src/AjaxLogin/modules/addListener.ts
var import_ext_gadget = require("ext.gadget.FilterAlteredClicks");
var addListener = ($element, eventListener) => {
  $element.on("click", (0, import_ext_gadget.filterAlteredClicks)(eventListener));
  $element.on("keydown", eventListener);
};
//! src/AjaxLogin/modules/core.ts
var import_vue4 = require("vue");
var import_vue = require("vue");
var import_codex = require("@wikimedia/codex");
//! src/AjaxLogin/modules/api.ts
var import_ext_gadget2 = require("ext.gadget.Util");
var api = (0, import_ext_gadget2.initMwApi)("AjaxLogin/".concat(version));
var import_vue2 = require("vue");
var import_ext_gadget7 = require("ext.gadget.Util");
//! src/AjaxLogin/modules/i18n.ts
var import_ext_gadget3 = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    "6-digit number": (0, import_ext_gadget3.localize)({
      en: "6-digit number",
      ja: "6桁の数字",
      "zh-hans": "6位数字",
      "zh-hant": "6位數字"
    }),
    Cancel: (0, import_ext_gadget3.localize)({
      en: "Cancel",
      ja: "キャンセル",
      zh: "取消"
    }),
    "Enter password": (0, import_ext_gadget3.localize)({
      en: "Enter password",
      ja: "パスワード",
      "zh-hans": "请输入密码",
      "zh-hant": "請輸入密碼"
    }),
    "Enter 2FA verification code": (0, import_ext_gadget3.localize)({
      en: "2FA verification code",
      ja: "2FA認証コード",
      "zh-hans": "请输入2FA验证码",
      "zh-hant": "請輸入2FA驗證碼"
    }),
    "Forgot password?": (0, import_ext_gadget3.localize)({
      en: "Forgot password?",
      ja: "パスワードをお忘れですか？",
      "zh-hans": "忘记密码？",
      "zh-hant": "忘記密碼？"
    }),
    "Getting login token": (0, import_ext_gadget3.localize)({
      en: "Getting login token",
      ja: "ログイントークンを取得しています",
      "zh-hans": "正在获取登录令牌",
      "zh-hant": "正在獲取登入權杖"
    }),
    "help for I agree with the relevant terms": (0, import_ext_gadget3.localize)({
      en: 'When you login, it means that you have carefully read, fully understood and agreed to comply with the <a rel="noopener" target="_blank" href="/wiki/LIB:TOS" title="Terms of Service">Terms of Service</a>, <a rel="noopener" target="_blank" href="/wiki/LIB:PIPP" title="Personal Information Protection Policy">Personal Information Protection Policy</a> and <a rel="noopener" target="_blank" href="/wiki/LIB:DAGZC" title="YsArchives Association">YsArchives Association</a>.',
      ja: 'ログインをすると、あなたは本サイトの『<a rel="noopener" target="_blank" href="/wiki/LIB:TOS" title="利用規約">利用規約</a>』『<a rel="noopener" target="_blank" href="/wiki/LIB:PIPP" title="個人情報保護条例">個人情報保護条例</a>』『<a rel="noopener" target="_blank" href="/wiki/LIB:GP" title="档案馆章程">档案馆章程</a>』を十分に理解し、同意したことになります。',
      "zh-hans": '登录时，即代表您已仔细阅读、充分了解并同意遵守本网站的《<a rel="noopener" target="_blank" href="/wiki/LIB:TOS" title="用户协议">用户协议</a>》《<a rel="noopener" target="_blank" href="/wiki/LIB:PIPP" title="个人信息保护条例">个人信息保护条例</a>》《<a rel="noopener" target="_blank" href="/wiki/LIB:GP" title="档案馆章程">档案馆章程</a>》。',
      "zh-hant": '登錄時，即代表您已仔細閱讀、充分了解並同意遵守本網站的《<a rel="noopener" target="_blank" href="/wiki/LIB:TOS" title="用戶協議">用戶協議</a>》《<a rel="noopener" target="_blank" href="/wiki/LIB:PIPP" title="個人信息保護条例">個人信息保護条例</a>》《<a rel="noopener" target="_blank" href="/wiki/LIB:GP" title="档案馆章程">档案馆章程</a>》。'
    }),
    "I agree": (0, import_ext_gadget3.localize)({
      en: "I agree",
      ja: "同意する",
      zh: "我同意"
    }),
    "I agree with the relevant terms": (0, import_ext_gadget3.localize)({
      en: "I agree with the relevant terms",
      ja: "関連する規約を読み、同意",
      "zh-hans": "我已阅读并同意相关条款",
      "zh-hant": "我已閲讀並同意相關條款"
    }),
    "Invalid 2FA verification code": (0, import_ext_gadget3.localize)({
      en: "Invalid 2FA verification code",
      ja: "2FA認証コードが間違っています",
      "zh-hans": "2FA验证码错误",
      "zh-hant": "2FA驗證碼錯誤"
    }),
    "Invalid username or password": (0, import_ext_gadget3.localize)({
      en: "Invalid username or password",
      ja: "利用者名またはパスワードが間違っています",
      "zh-cn": "用户名或密码错误",
      "zh-hk": "用戶名稱或密碼錯誤",
      "zh-tw": "使用者名稱或密碼錯誤"
    }),
    "Keep me logged in": (0, import_ext_gadget3.localize)({
      en: "Keep me logged in",
      ja: "ログイン状態を保持",
      "zh-hans": "记住我的登录状态",
      "zh-hant": "記住我的登入狀態"
    }),
    "Logging in": (0, import_ext_gadget3.localize)({
      en: "Logging in",
      ja: "ログインしています",
      "zh-hans": "正在登录",
      "zh-hant": "正在登入"
    }),
    Login: (0, import_ext_gadget3.localize)({
      en: "Login",
      ja: "ログイン",
      "zh-hans": "登录",
      "zh-hant": "登入"
    }),
    "Login cancelled": (0, import_ext_gadget3.localize)({
      en: "Login cancelled",
      ja: "ログインキャンセル",
      "zh-hans": "登录取消",
      "zh-hant": "登入取消"
    }),
    "Login succeed": (0, import_ext_gadget3.localize)({
      en: "Login succeed",
      ja: "ログインに成功しました",
      "zh-hans": "登录成功",
      "zh-hant": "登入成功"
    }),
    "Login token got": (0, import_ext_gadget3.localize)({
      en: "Login token got",
      ja: "ログイントークンの取得に成功しました",
      "zh-hans": "获取登录令牌成功",
      "zh-hant": "獲取登入權杖成功"
    }),
    "New password": (0, import_ext_gadget3.localize)({
      en: "New password",
      ja: "新しいパスワード",
      "zh-hans": "新密码",
      "zh-hant": "新密碼"
    }),
    "New password is required": (0, import_ext_gadget3.localize)({
      en: "New password is required",
      ja: "新しいパスワードを設定してください",
      "zh-hans": "需要设置新密码",
      "zh-hant": "需要設置新密碼"
    }),
    Password: (0, import_ext_gadget3.localize)({
      en: "Password",
      ja: "パスワード",
      "zh-hans": "密码",
      "zh-hant": "密碼"
    }),
    "Reset password": (0, import_ext_gadget3.localize)({
      en: "Reset password",
      ja: "パスワードをリセット",
      "zh-hans": "重置密码",
      "zh-hant": "重新設定密碼"
    }),
    Username: (0, import_ext_gadget3.localize)({
      en: "Username",
      ja: "利用者名",
      "zh-cn": "用户名",
      "zh-hk": "用戶名稱",
      "zh-tw": "使用者名稱"
    }),
    AgreedOrNot: (0, import_ext_gadget3.localize)({
      en: "Please read the relevant terms. If you agree, check the checkbox to confirm",
      ja: "関連する規約をお読みいただき、同意される場合は、チェックボックスにチェックを入れて確認してください",
      "zh-hans": "请阅读相关条款。若同意，勾选复选框以确认",
      "zh-hant": "請閲讀相關條款。若同意，勾選複選框以確認"
    }),
    DoubleCheckAgreedOrNot: (0, import_ext_gadget3.localize)({
      en: 'You have carefully read, fully understood and agreed to comply with our <a rel="noopener" target="_blank" href="/wiki/LIB:TOS" title="Terms of Service">Terms of Service</a>, <a rel="noopener" target="_blank" href="/wiki/LIB:PIPP" title="Personal Information Protection Policy">Personal Information Protection Policy</a> and <a rel="noopener" target="_blank" href="/wiki/LIB:DAGZC" title="YsArchives Association">YsArchives Association</a>.',
      ja: 'あなたは本サイトの『<a rel="noopener" target="_blank" href="/wiki/LIB:TOS" title="利用規約">利用規約</a>』『<a rel="noopener" target="_blank" href="/wiki/LIB:PIPP" title="個人情報保護条例">個人情報保護条例</a>』『<a rel="noopener" target="_blank" href="/wiki/LIB:GP" title="档案馆章程">档案馆章程</a>』を十分に理解し、同意したことになります。',
      "zh-hans": '您已仔细阅读、充分了解并同意遵守本网站的《<a rel="noopener" target="_blank" href="/wiki/LIB:TOS" title="用户协议">用户协议</a>》《<a rel="noopener" target="_blank" href="/wiki/LIB:PIPP" title="个人信息保护条例">个人信息保护条例</a>》《<a rel="noopener" target="_blank" href="/wiki/LIB:GP" title="档案馆章程">档案馆章程</a>》。',
      "zh-hant": '您已仔細閱讀、充分了解並同意遵守本網站的《<a rel="noopener" target="_blank" href="/wiki/LIB:TOS" title="用戶協議">用戶協議</a>》《<a rel="noopener" target="_blank" href="/wiki/LIB:PIPP" title="個人信息保護条例">個人信息保護条例</a>》《<a rel="noopener" target="_blank" href="/wiki/LIB:GP" title="档案馆章程">档案馆章程</a>》。'
    }),
    Empty2FA: (0, import_ext_gadget3.localize)({
      en: "The 2FA verification code cannot be empty",
      ja: "2FA認証コードが入力されていません",
      "zh-hans": "2FA验证码不能为空",
      "zh-hant": "2FA驗證碼不能爲空"
    }),
    EmptyPassword: (0, import_ext_gadget3.localize)({
      en: "The password cannot be empty",
      ja: "パスワードが入力されていません",
      "zh-hans": "密码不能为空",
      "zh-hant": "密碼不能爲空"
    }),
    EmptyUsernameOrPassword: (0, import_ext_gadget3.localize)({
      en: "The username or password cannot be empty",
      ja: "利用者名またはパスワードが入力されていません",
      "zh-cn": "用户名或密码不能为空",
      "zh-hk": "用戶名稱或密碼不能爲空",
      "zh-tw": "使用者名稱或密碼不能爲空"
    }),
    "Network error": (0, import_ext_gadget3.localize)({
      en: "Network error. Redirecting...",
      ja: "ネットワークエラー、リダイレクト中...",
      "zh-hans": "网络异常。重定向中……",
      "zh-hant": "網路異常。重新導向中……"
    }),
    SelectedOrNot: (0, import_ext_gadget3.localize)({
      en: "Keep logged in for 6 months if selected; otherwise until the browser closes.",
      ja: "チェックを入れるとログイン状態が6ヶ月間保持され、入れない場合はブラウザを閉じるまで保持されます。",
      "zh-hans": "勾选则保持登录状态6个月，否则将在浏览器关闭时退出登录。",
      "zh-hant": "勾選则保持登入狀態6個月，否則將在瀏覽器關閉時登出。"
    }),
    TooFrequent: (0, import_ext_gadget3.localize)({
      en: "The user login is too frequent, please try again in five minutes",
      ja: "利用者が頻繁すぎるため、5分後に再試行してください",
      "zh-cn": "用户登录过于频繁，请五分钟后再试",
      "zh-hk": "用戶登入過於頻繁，請五分鐘後再試",
      "zh-tw": "使用者登入过于频繁，请五分钟后再试"
    }),
    "Unexpected API response": (0, import_ext_gadget3.localize)({
      en: "Unexpected API response: $1. Redirecting...",
      ja: "予期せぬAPIの応答：$1、リダイレクト中...",
      "zh-hans": "意外的API响应：$1。重定向中……",
      "zh-hant": "意外的API響應：$1。重新導向中……"
    }),
    "Login with QQ": (0, import_ext_gadget3.localize)({
      en: "Login with QQ",
      ja: "QQでログイン",
      "zh-hans": "QQ登录",
      "zh-hant": "QQ登入"
    }),
    Or: (0, import_ext_gadget3.localize)({
      en: "or",
      ja: "または",
      "zh-hans": "或",
      "zh-hant": "或"
    }),
    "QQ login description": (0, import_ext_gadget3.localize)({
      en: "Use your QQ account to log in quickly. You will be redirected to the QQ authorization page.",
      ja: "QQアカウントで素早くログインできます。QQ認証ページにリダイレクトします。",
      "zh-hans": "使用 QQ 账户快捷登录，即将跳转至 QQ 授权页面。",
      "zh-hant": "使用 QQ 賬戶快捷登入，即將跳轉至 QQ 授權頁面。"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/AjaxLogin/images/SimpleIconsQq.svg
var SimpleIconsQq_default = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24"><path fill="currentColor" d="M21.395 15.035a40 40 0 0 0-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.526 4.632 17.351 0 12 0S4.474 4.632 4.474 9.241c0 .274.013.804.014.836l-1.08 2.695a39 39 0 0 0-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673.54.065 2.103-2.472 2.103-2.472 0 1.469.756 3.387 2.394 4.771-.612.188-1.363.479-1.845.835-.434.32-.379.646-.301.778.343.578 5.883.369 7.482.189 1.6.18 7.14.389 7.483-.189.078-.132.132-.458-.301-.778-.483-.356-1.233-.646-1.846-.836 1.637-1.384 2.393-3.302 2.393-4.771 0 0 1.563 2.537 2.103 2.472.251-.03.581-1.39-.438-4.673"/></svg>';
//! src/AjaxLogin/modules/util/queryLoginToken.ts
var import_ext_gadget4 = require("ext.gadget.Toastify");
var queryLoginToken = /* @__PURE__ */ (function() {
  var _ref = _asyncToGenerator(function* (toastifyInstance) {
    toastifyInstance.hideToast();
    toastifyInstance = (0, import_ext_gadget4.toastify)({
      text: getMessage("Getting login token")
    });
    const loginToken = yield api.getToken("login");
    toastifyInstance.hideToast();
    toastifyInstance = (0, import_ext_gadget4.toastify)({
      text: getMessage("Login token got"),
      duration: -1
    });
    return {
      loginToken,
      toastifyInstance
    };
  });
  return function queryLoginToken2(_x) {
    return _ref.apply(this, arguments);
  };
})();
//! src/AjaxLogin/modules/util/redirectOriginLoginPage.ts
var import_ext_gadget5 = require("ext.gadget.Util");
var redirectOriginLoginPage = /* @__PURE__ */ (function() {
  var _ref2 = _asyncToGenerator(function* () {
    yield (0, import_ext_gadget5.delay)(3 * 1e3);
    location.href = mw.util.getUrl("Special:Userlogin");
  });
  return function redirectOriginLoginPage2() {
    return _ref2.apply(this, arguments);
  };
})();
//! src/AjaxLogin/modules/util/showError.ts
var import_ext_gadget6 = require("ext.gadget.Toastify");
var showError = (error, toastifyInstance) => {
  console.error("[AjaxLogin] Ajax error:", error);
  toastifyInstance.hideToast();
  (0, import_ext_gadget6.toastify)({
    text: getMessage("Network error"),
    close: true,
    duration: -1
  }, "error");
};
var import_ext_gadget8 = require("ext.gadget.Toastify");
var App_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
  ...{
    inheritAttrs: false
  },
  __name: "App",
  props: {
    initialAgreeTos: {
      type: Boolean,
      required: true
    },
    initialToastifyInstance: {
      type: null,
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
    let toastifyInstance = props.initialToastifyInstance;
    let loginToken = "";
    const open = (0, import_vue2.ref)(true);
    const confirmOpen = (0, import_vue2.ref)(false);
    const promptOpen = (0, import_vue2.ref)(false);
    const promptIsRetype = (0, import_vue2.ref)(false);
    const promptValue = (0, import_vue2.ref)("");
    const promptBox = (0, import_vue2.ref)();
    const username = (0, import_vue2.ref)("");
    const password = (0, import_vue2.ref)("");
    const agreeTos = (0, import_vue2.ref)(props.initialAgreeTos);
    const keepLogin = (0, import_vue2.ref)(false);
    const hasQqConnect = Boolean(mw.config.get("wgQQConnectAppId"));
    const passwordResetUrl = mw.util.getUrl("Special:PasswordReset");
    const qqLoginUrl = "".concat(mw.util.getUrl("Special:Userlogin"), "?returnto=").concat(encodeURIComponent(location.href));
    const qqIconDataUrl = (0, import_ext_gadget7.generateSvgDataUrl)(SimpleIconsQq_default);
    const htmlTosLabel = getMessage("help for I agree with the relevant terms");
    const htmlDoubleCheck = getMessage("DoubleCheckAgreedOrNot");
    let promptResolve;
    const prompt = (retypePassword) => new Promise((resolve) => {
      promptResolve = resolve;
      promptIsRetype.value = retypePassword;
      promptValue.value = "";
      promptOpen.value = true;
    });
    const settlePrompt = (value) => {
      promptOpen.value = false;
      const resolve = promptResolve;
      promptResolve = void 0;
      resolve === null || resolve === void 0 || resolve(value);
    };
    (0, import_vue2.watch)(promptOpen, /* @__PURE__ */ (function() {
      var _ref3 = _asyncToGenerator(function* (isOpen) {
        if (isOpen) {
          var _promptBox$value;
          yield (0, import_vue2.nextTick)();
          (_promptBox$value = promptBox.value) === null || _promptBox$value === void 0 || (_promptBox$value = _promptBox$value.querySelector("input")) === null || _promptBox$value === void 0 || _promptBox$value.focus();
        }
      });
      return function(_x2) {
        return _ref3.apply(this, arguments);
      };
    })());
    const closeAll = () => {
      open.value = false;
      confirmOpen.value = false;
      promptOpen.value = false;
      props.onClose();
    };
    const cancel = () => {
      toastifyInstance.hideToast();
      closeAll();
    };
    const reopenLogin = (isAgreeTos) => {
      username.value = "";
      password.value = "";
      agreeTos.value = isAgreeTos;
      confirmOpen.value = false;
      promptOpen.value = false;
      open.value = true;
    };
    const isFill = () => username.value.trim() !== "" && password.value.trim() !== "";
    const _login = /* @__PURE__ */ (function() {
      var _ref4 = _asyncToGenerator(function* ({
        loginContinue = false,
        retypePassword = false
      } = {}) {
        try {
          var _response$clientlogin, _response$clientlogin2;
          if (!loginContinue) {
            ({
              loginToken,
              toastifyInstance
            } = yield queryLoginToken(toastifyInstance));
          }
          const params = {
            action: "clientlogin",
            format: "json",
            formatversion: "2",
            logintoken: loginToken,
            loginreturnurl: location.href,
            username: username.value,
            password: password.value
          };
          if (keepLogin.value) {
            params.rememberMe = true;
          }
          if (loginContinue || retypePassword) {
            delete params.loginreturnurl;
            delete params.username;
            delete params.password;
            params.logincontinue = true;
            const value = yield prompt(retypePassword);
            toastifyInstance.hideToast();
            if (value === null) {
              (0, import_ext_gadget8.toastify)({
                text: getMessage("Login cancelled")
              }, "info");
              closeAll();
              return;
            } else if (value === "") {
              if (retypePassword) {
                toastifyInstance = (0, import_ext_gadget8.toastify)({
                  text: getMessage("EmptyPassword"),
                  duration: -1
                }, "warning");
                void _login({
                  retypePassword: true
                });
              } else {
                toastifyInstance = (0, import_ext_gadget8.toastify)({
                  text: getMessage("Empty2FA"),
                  duration: -1
                }, "warning");
                void _login({
                  loginContinue: true
                });
              }
              return;
            }
            if (retypePassword) {
              params.password = value;
              params.retype = value;
            } else {
              params.OATHToken = value;
            }
          }
          toastifyInstance.hideToast();
          toastifyInstance = (0, import_ext_gadget8.toastify)({
            text: getMessage("Logging in")
          }, "info");
          const response = yield api.post(params);
          toastifyInstance.hideToast();
          if (((_response$clientlogin = response["clientlogin"]) === null || _response$clientlogin === void 0 ? void 0 : _response$clientlogin.status) === "PASS") {
            (0, import_ext_gadget8.toastify)({
              text: getMessage("Login succeed")
            }, "success");
            location.reload();
          } else if ((_response$clientlogin2 = response["clientlogin"]) !== null && _response$clientlogin2 !== void 0 && _response$clientlogin2.messagecode) {
            const {
              messagecode
            } = response["clientlogin"];
            switch (messagecode) {
              case "login-throttled":
                toastifyInstance = (0, import_ext_gadget8.toastify)({
                  text: getMessage("TooFrequent"),
                  duration: -1
                }, "error");
                break;
              case "oathauth-auth-ui":
                void _login({
                  loginContinue: true
                });
                break;
              case "oathauth-login-failed":
                toastifyInstance = (0, import_ext_gadget8.toastify)({
                  text: getMessage("Invalid 2FA verification code"),
                  duration: -1
                }, "warning");
                void _login({
                  loginContinue: true
                });
                break;
              case "resetpass-temp-emailed":
                toastifyInstance = (0, import_ext_gadget8.toastify)({
                  text: getMessage("New password is required"),
                  duration: -1
                }, "warning");
                void _login({
                  retypePassword: true
                });
                break;
              case "wrongpassword":
                toastifyInstance = (0, import_ext_gadget8.toastify)({
                  text: getMessage("Invalid username or password"),
                  duration: -1
                }, "warning");
                reopenLogin(false);
                break;
              default:
                (0, import_ext_gadget8.toastify)({
                  text: getMessage("Unexpected API response").replace("$1", messagecode),
                  close: true,
                  duration: -1
                }, "error");
                void redirectOriginLoginPage();
            }
          }
        } catch (error) {
          showError(error, toastifyInstance);
          void redirectOriginLoginPage();
        }
      });
      return function login() {
        return _ref4.apply(this, arguments);
      };
    })();
    const check = () => {
      toastifyInstance.hideToast();
      if (!agreeTos.value) {
        open.value = false;
        confirmOpen.value = true;
        return;
      }
      if (!isFill()) {
        toastifyInstance = (0, import_ext_gadget8.toastify)({
          text: getMessage("EmptyUsernameOrPassword"),
          duration: -1
        }, "info");
        reopenLogin(true);
        return;
      }
      open.value = false;
      void _login();
    };
    const acceptConfirm = () => {
      agreeTos.value = true;
      confirmOpen.value = false;
      if (!isFill()) {
        toastifyInstance = (0, import_ext_gadget8.toastify)({
          text: getMessage("EmptyUsernameOrPassword"),
          duration: -1
        }, "info");
        reopenLogin(true);
        return;
      }
      void _login();
    };
    const cancelConfirm = () => {
      confirmOpen.value = false;
      toastifyInstance = (0, import_ext_gadget8.toastify)({
        text: getMessage("AgreedOrNot"),
        duration: -1
      }, "info");
      reopenLogin(false);
    };
    const onQqClick = (event) => {
      if (!agreeTos.value) {
        event.preventDefault();
        toastifyInstance = (0, import_ext_gadget8.toastify)({
          text: getMessage("AgreedOrNot"),
          duration: -1
        }, "info");
      }
    };
    const __returned__ = {
      props,
      get toastifyInstance() {
        return toastifyInstance;
      },
      set toastifyInstance(v) {
        toastifyInstance = v;
      },
      get loginToken() {
        return loginToken;
      },
      set loginToken(v) {
        loginToken = v;
      },
      open,
      confirmOpen,
      promptOpen,
      promptIsRetype,
      promptValue,
      promptBox,
      username,
      password,
      agreeTos,
      keepLogin,
      hasQqConnect,
      passwordResetUrl,
      qqLoginUrl,
      qqIconDataUrl,
      htmlTosLabel,
      htmlDoubleCheck,
      get promptResolve() {
        return promptResolve;
      },
      set promptResolve(v) {
        promptResolve = v;
      },
      prompt,
      settlePrompt,
      closeAll,
      cancel,
      reopenLogin,
      isFill,
      login: _login,
      check,
      acceptConfirm,
      cancelConfirm,
      onQqClick,
      get CdxCheckbox() {
        return import_codex.CdxCheckbox;
      },
      get CdxDialog() {
        return import_codex.CdxDialog;
      },
      get CdxTextInput() {
        return import_codex.CdxTextInput;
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
  class: "ajax-login__body"
};
var _hoisted_2 = {
  class: "ajax-login__inputs"
};
var _hoisted_3 = {
  class: "ajax-login__forgot"
};
var _hoisted_4 = ["href", "title"];
var _hoisted_5 = {
  class: "ajax-login__help"
};
var _hoisted_6 = ["innerHTML"];
var _hoisted_7 = {
  key: 0,
  class: "ajax-login__qq"
};
var _hoisted_8 = {
  class: "ajax-login__or"
};
var _hoisted_9 = ["title"];
var _hoisted_10 = ["src"];
var _hoisted_11 = ["innerHTML"];
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue3.openBlock)(), (0, import_vue3.createElementBlock)(
    import_vue3.Fragment,
    null,
    [(0, import_vue3.createVNode)($setup["CdxDialog"], {
      open: $setup.open,
      "onUpdate:open": [_cache[4] || (_cache[4] = ($event) => $setup.open = $event), _cache[5] || (_cache[5] = ($event) => $event === false && $setup.cancel())],
      title: $setup.getMessage("Login"),
      "use-close-button": true,
      "primary-action": {
        label: $setup.getMessage("Login"),
        actionType: "progressive"
      },
      "default-action": {
        label: $setup.getMessage("Cancel")
      },
      onPrimary: $setup.check,
      onDefault: $setup.cancel
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createElementVNode)("div", _hoisted_1, [(0, import_vue3.createElementVNode)("div", _hoisted_2, [(0, import_vue3.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.username,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.username = $event),
        placeholder: $setup.getMessage("Username")
      }, null, 8, ["modelValue", "placeholder"]), (0, import_vue3.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.password,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.password = $event),
        "input-type": "password",
        placeholder: $setup.getMessage("Password"),
        onKeydown: (0, import_vue3.withKeys)($setup.check, ["enter"])
      }, null, 8, ["modelValue", "placeholder"])]), (0, import_vue3.createElementVNode)("div", _hoisted_3, [(0, import_vue3.createElementVNode)("a", {
        href: $setup.passwordResetUrl,
        title: $setup.getMessage("Reset password")
      }, (0, import_vue3.toDisplayString)($setup.getMessage("Forgot password?")), 9, _hoisted_4)]), (0, import_vue3.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.keepLogin,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.keepLogin = $event)
      }, {
        default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
          (0, import_vue3.toDisplayString)($setup.getMessage("Keep me logged in")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue"]), (0, import_vue3.createElementVNode)(
        "p",
        _hoisted_5,
        (0, import_vue3.toDisplayString)($setup.getMessage("SelectedOrNot")),
        1
        /* TEXT */
      ), (0, import_vue3.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.agreeTos,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.agreeTos = $event)
      }, {
        default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createTextVNode)(
          (0, import_vue3.toDisplayString)($setup.getMessage("I agree with the relevant terms")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue"]), (0, import_vue3.createCommentVNode)(" eslint-disable-next-line vue/no-v-html "), (0, import_vue3.createElementVNode)("span", {
        class: "ajax-login__tos",
        innerHTML: $setup.htmlTosLabel
      }, null, 8, _hoisted_6), $setup.hasQqConnect ? ((0, import_vue3.openBlock)(), (0, import_vue3.createElementBlock)("div", _hoisted_7, [(0, import_vue3.createElementVNode)(
        "span",
        _hoisted_8,
        (0, import_vue3.toDisplayString)($setup.getMessage("Or")),
        1
        /* TEXT */
      ), (0, import_vue3.createElementVNode)("a", {
        href: $setup.qqLoginUrl,
        title: $setup.getMessage("QQ login description"),
        class: "ajax-login__qq-button",
        onClick: $setup.onQqClick
      }, [(0, import_vue3.createElementVNode)("img", {
        src: $setup.qqIconDataUrl,
        alt: "QQ",
        width: "20",
        height: "20"
      }, null, 8, _hoisted_10), (0, import_vue3.createTextVNode)(
        " " + (0, import_vue3.toDisplayString)($setup.getMessage("Login with QQ")),
        1
        /* TEXT */
      )], 8, _hoisted_9)])) : (0, import_vue3.createCommentVNode)("v-if", true)])]),
      _: 1
      /* STABLE */
    }, 8, ["open", "title", "primary-action", "default-action"]), (0, import_vue3.createVNode)($setup["CdxDialog"], {
      open: $setup.confirmOpen,
      "onUpdate:open": [_cache[6] || (_cache[6] = ($event) => $setup.confirmOpen = $event), _cache[7] || (_cache[7] = ($event) => $event === false && $setup.cancelConfirm())],
      title: $setup.getMessage("Login"),
      "hide-title": true,
      "use-close-button": true,
      "primary-action": {
        label: $setup.getMessage("I agree"),
        actionType: "progressive"
      },
      "default-action": {
        label: $setup.getMessage("Cancel")
      },
      onPrimary: $setup.acceptConfirm,
      onDefault: $setup.cancelConfirm
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createCommentVNode)(" eslint-disable-next-line vue/no-v-html "), (0, import_vue3.createElementVNode)("span", {
        innerHTML: $setup.htmlDoubleCheck
      }, null, 8, _hoisted_11)]),
      _: 1
      /* STABLE */
    }, 8, ["open", "title", "primary-action", "default-action"]), (0, import_vue3.createVNode)($setup["CdxDialog"], {
      open: $setup.promptOpen,
      "onUpdate:open": [_cache[10] || (_cache[10] = ($event) => $setup.promptOpen = $event), _cache[11] || (_cache[11] = ($event) => $event === false && $setup.settlePrompt(null))],
      title: $setup.promptIsRetype ? $setup.getMessage("Enter password") : $setup.getMessage("Enter 2FA verification code"),
      "use-close-button": true
    }, {
      default: (0, import_vue3.withCtx)(() => [(0, import_vue3.createElementVNode)(
        "div",
        {
          ref: "promptBox",
          onKeydown: _cache[9] || (_cache[9] = (0, import_vue3.withKeys)(($event) => $setup.settlePrompt($setup.promptValue), ["enter"]))
        },
        [(0, import_vue3.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.promptValue,
          "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.promptValue = $event),
          placeholder: $setup.promptIsRetype ? $setup.getMessage("New password") : $setup.getMessage("6-digit number")
        }, null, 8, ["modelValue", "placeholder"])],
        544
        /* NEED_HYDRATION, NEED_PATCH */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["open", "title"])],
    64
    /* STABLE_FRAGMENT */
  );
}
//! src/AjaxLogin/App.vue
App_default.render = render;
App_default.__file = "src\\AjaxLogin\\App.vue";
App_default.__scopeId = "data-v-dcfee6f0";
var App_default2 = App_default;
//! src/AjaxLogin/modules/core.ts
var app;
var root;
var ajaxLogin = (toastifyInstance, isAgreeTos = false) => {
  if (app) {
    app.unmount();
    app = void 0;
  }
  root === null || root === void 0 || root.remove();
  root = document.createElement("div");
  document.body.append(root);
  app = (0, import_vue4.createApp)(App_default2, {
    initialAgreeTos: isAgreeTos,
    initialToastifyInstance: toastifyInstance,
    onClose: () => {
      app === null || app === void 0 || app.unmount();
      app = void 0;
      root === null || root === void 0 || root.remove();
      root = void 0;
    }
  });
  app.mount(root);
};
//! src/AjaxLogin/AjaxLogin.ts
void (0, import_ext_gadget9.getBody)().then(function initAutoLogin($body) {
  const {
    wgUserName
  } = mw.config.get();
  if (wgUserName) {
    return;
  }
  const $loginElement = $body.find(loginElementSelector);
  if (!$loginElement.length) {
    return;
  }
  const fakeToastifyInstance = {
    hideToast: () => {
    }
  };
  const eventListener = (event) => {
    if (!(0, import_ext_gadget9.checkA11yConfirmKey)(event)) {
      return;
    }
    event.preventDefault();
    ajaxLogin(fakeToastifyInstance);
  };
  addListener($loginElement, eventListener);
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL0FqYXhMb2dpbi9vcHRpb25zLmpzb24iLCAic3JjL0FqYXhMb2dpbi9BamF4TG9naW4udHMiLCAic3JjL0FqYXhMb2dpbi9tb2R1bGVzL2FkZExpc3RlbmVyLnRzIiwgInNyYy9BamF4TG9naW4vbW9kdWxlcy9jb3JlLnRzIiwgImRpc3QvQWpheExvZ2luL3NyYy9BamF4TG9naW4vQXBwLnZ1ZSIsICJzcmMvQWpheExvZ2luL21vZHVsZXMvYXBpLnRzIiwgInNyYy9BamF4TG9naW4vbW9kdWxlcy9pMThuLnRzIiwgInNyYy9BamF4TG9naW4vaW1hZ2VzL1NpbXBsZUljb25zUXEuc3ZnIiwgInNyYy9BamF4TG9naW4vbW9kdWxlcy91dGlsL3F1ZXJ5TG9naW5Ub2tlbi50cyIsICJzcmMvQWpheExvZ2luL21vZHVsZXMvdXRpbC9yZWRpcmVjdE9yaWdpbkxvZ2luUGFnZS50cyIsICJzcmMvQWpheExvZ2luL21vZHVsZXMvdXRpbC9zaG93RXJyb3IudHMiLCAic2ZjLXRlbXBsYXRlOkU6XFxnaFJlcG9cXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcc3JjXFxBamF4TG9naW5cXEFwcC52dWU/dHlwZT10ZW1wbGF0ZSIsICJzcmMvQWpheExvZ2luL0FwcC52dWUiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIntcblx0XCJsb2dpbkVsZW1lbnRTZWxlY3RvclwiOiBcImE6aGFzKC5hamF4bG9naW4tbW91bnQtcG9pbnQpLCNwdC1sb2dpbj5hLC52ZWN0b3ItdXNlci1tZW51LWxvZ2luPmEsI3VzZXItdG9vbHM+YVtocmVmKj1cXFwiU3BlY2lhbFxcXCJdLC5tYWlucGFnZS10b3AtbWVudT5saTpudGgtY2hpbGQoMikgYVwiLFxuXHRcInZlcnNpb25cIjogXCI0LjFcIlxufVxuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi9vcHRpb25zLmpzb24nO1xuaW1wb3J0IHtjaGVja0ExMXlDb25maXJtS2V5LCBnZXRCb2R5fSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuaW1wb3J0IHthZGRMaXN0ZW5lcn0gZnJvbSAnLi9tb2R1bGVzL2FkZExpc3RlbmVyJztcbmltcG9ydCB7YWpheExvZ2lufSBmcm9tICcuL21vZHVsZXMvY29yZSc7XG5cbnZvaWQgZ2V0Qm9keSgpLnRoZW4oZnVuY3Rpb24gaW5pdEF1dG9Mb2dpbigkYm9keTogSlF1ZXJ5PEhUTUxCb2R5RWxlbWVudD4pOiB2b2lkIHtcblx0Y29uc3Qge3dnVXNlck5hbWV9ID0gbXcuY29uZmlnLmdldCgpO1xuXG5cdGlmICh3Z1VzZXJOYW1lKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgJGxvZ2luRWxlbWVudDogSlF1ZXJ5PEhUTUxBbmNob3JFbGVtZW50PiA9ICRib2R5LmZpbmQ8SFRNTEFuY2hvckVsZW1lbnQ+KE9QVElPTlMubG9naW5FbGVtZW50U2VsZWN0b3IpO1xuXHRpZiAoISRsb2dpbkVsZW1lbnQubGVuZ3RoKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgZmFrZVRvYXN0aWZ5SW5zdGFuY2U6IFRvYXN0aWZ5SW5zdGFuY2UgPSB7XG5cdFx0aGlkZVRvYXN0OiAoKSA9PiB7fSxcblx0fTtcblxuXHRjb25zdCBldmVudExpc3RlbmVyID0gKGV2ZW50OiBKUXVlcnkuQ2xpY2tFdmVudCB8IEpRdWVyeS5LZXlEb3duRXZlbnQpOiB2b2lkID0+IHtcblx0XHRpZiAoIWNoZWNrQTExeUNvbmZpcm1LZXkoZXZlbnQpKSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXG5cdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblx0XHRhamF4TG9naW4oZmFrZVRvYXN0aWZ5SW5zdGFuY2UpO1xuXHR9O1xuXHRhZGRMaXN0ZW5lcigkbG9naW5FbGVtZW50LCBldmVudExpc3RlbmVyKTtcbn0pO1xuIiwgImltcG9ydCB7ZmlsdGVyQWx0ZXJlZENsaWNrc30gZnJvbSAnZXh0LmdhZGdldC5GaWx0ZXJBbHRlcmVkQ2xpY2tzJztcblxuY29uc3QgYWRkTGlzdGVuZXIgPSAoXG5cdCRlbGVtZW50OiBKUXVlcnksXG5cdGV2ZW50TGlzdGVuZXI6IChldmVudDogSlF1ZXJ5LkNsaWNrRXZlbnQgfCBKUXVlcnkuS2V5RG93bkV2ZW50KSA9PiB2b2lkXG4pOiB2b2lkID0+IHtcblx0JGVsZW1lbnQub24oJ2NsaWNrJywgZmlsdGVyQWx0ZXJlZENsaWNrcyhldmVudExpc3RlbmVyKSk7XG5cdCRlbGVtZW50Lm9uKCdrZXlkb3duJywgZXZlbnRMaXN0ZW5lcik7XG59O1xuXG5leHBvcnQge2FkZExpc3RlbmVyfTtcbiIsICJpbXBvcnQge3R5cGUgQXBwIGFzIFZ1ZUFwcCwgY3JlYXRlQXBwfSBmcm9tICd2dWUnO1xuaW1wb3J0IEFwcCBmcm9tICcuLi9BcHAudnVlJztcblxubGV0IGFwcDogVnVlQXBwPEVsZW1lbnQ+IHwgdW5kZWZpbmVkO1xubGV0IHJvb3Q6IEhUTUxEaXZFbGVtZW50IHwgdW5kZWZpbmVkO1xuXG5jb25zdCBhamF4TG9naW4gPSAodG9hc3RpZnlJbnN0YW5jZTogVG9hc3RpZnlJbnN0YW5jZSwgaXNBZ3JlZVRvczogYm9vbGVhbiA9IGZhbHNlKTogdm9pZCA9PiB7XG5cdGlmIChhcHApIHtcblx0XHRhcHAudW5tb3VudCgpO1xuXHRcdGFwcCA9IHVuZGVmaW5lZDtcblx0fVxuXHRyb290Py5yZW1vdmUoKTtcblx0cm9vdCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuXHRkb2N1bWVudC5ib2R5LmFwcGVuZChyb290KTtcblx0YXBwID0gY3JlYXRlQXBwKEFwcCwge1xuXHRcdGluaXRpYWxBZ3JlZVRvczogaXNBZ3JlZVRvcyxcblx0XHRpbml0aWFsVG9hc3RpZnlJbnN0YW5jZTogdG9hc3RpZnlJbnN0YW5jZSxcblx0XHRvbkNsb3NlOiAoKSA9PiB7XG5cdFx0XHRhcHA/LnVubW91bnQoKTtcblx0XHRcdGFwcCA9IHVuZGVmaW5lZDtcblx0XHRcdHJvb3Q/LnJlbW92ZSgpO1xuXHRcdFx0cm9vdCA9IHVuZGVmaW5lZDtcblx0XHR9LFxuXHR9KTtcblx0YXBwLm1vdW50KHJvb3QpO1xufTtcblxuZXhwb3J0IHthamF4TG9naW59O1xuIiwgIjxzY3JpcHQgc2V0dXAgbGFuZz1cInRzXCI+XG5pbXBvcnQge0NkeENoZWNrYm94LCBDZHhEaWFsb2csIENkeFRleHRJbnB1dH0gZnJvbSAnQHdpa2ltZWRpYS9jb2RleCc7XG5pbXBvcnQge3R5cGUgQ2xpZW50TG9naW5QYXJhbXMsIGFwaX0gZnJvbSAnLi9tb2R1bGVzL2FwaSc7XG5pbXBvcnQge25leHRUaWNrLCByZWYsIHdhdGNofSBmcm9tICd2dWUnO1xuaW1wb3J0IHtnZW5lcmF0ZVN2Z0RhdGFVcmx9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4vbW9kdWxlcy9pMThuJztcbmltcG9ydCBxcUxvZ29TdmcgZnJvbSAnLi9pbWFnZXMvU2ltcGxlSWNvbnNRcS5zdmcnO1xuaW1wb3J0IHtxdWVyeUxvZ2luVG9rZW59IGZyb20gJy4vbW9kdWxlcy91dGlsL3F1ZXJ5TG9naW5Ub2tlbic7XG5pbXBvcnQge3JlZGlyZWN0T3JpZ2luTG9naW5QYWdlfSBmcm9tICcuL21vZHVsZXMvdXRpbC9yZWRpcmVjdE9yaWdpbkxvZ2luUGFnZSc7XG5pbXBvcnQge3Nob3dFcnJvcn0gZnJvbSAnLi9tb2R1bGVzL3V0aWwvc2hvd0Vycm9yJztcbmltcG9ydCB7dG9hc3RpZnl9IGZyb20gJ2V4dC5nYWRnZXQuVG9hc3RpZnknO1xuZGVmaW5lT3B0aW9ucyh7aW5oZXJpdEF0dHJzOiBmYWxzZX0pO1xuXG5jb25zdCBwcm9wcyA9IGRlZmluZVByb3BzPHtcblx0aW5pdGlhbEFncmVlVG9zOiBib29sZWFuO1xuXHRpbml0aWFsVG9hc3RpZnlJbnN0YW5jZTogVG9hc3RpZnlJbnN0YW5jZTtcblx0b25DbG9zZTogKCkgPT4gdm9pZDtcbn0+KCk7XG5cbmxldCB0b2FzdGlmeUluc3RhbmNlOiBUb2FzdGlmeUluc3RhbmNlID0gcHJvcHMuaW5pdGlhbFRvYXN0aWZ5SW5zdGFuY2U7XG5sZXQgbG9naW5Ub2tlbiA9ICcnO1xuXG5jb25zdCBvcGVuID0gcmVmKHRydWUpO1xuY29uc3QgY29uZmlybU9wZW4gPSByZWYoZmFsc2UpO1xuY29uc3QgcHJvbXB0T3BlbiA9IHJlZihmYWxzZSk7XG5jb25zdCBwcm9tcHRJc1JldHlwZSA9IHJlZihmYWxzZSk7XG5jb25zdCBwcm9tcHRWYWx1ZSA9IHJlZignJyk7XG5jb25zdCBwcm9tcHRCb3ggPSByZWY8SFRNTERpdkVsZW1lbnQ+KCk7XG5jb25zdCB1c2VybmFtZSA9IHJlZignJyk7XG5jb25zdCBwYXNzd29yZCA9IHJlZignJyk7XG5jb25zdCBhZ3JlZVRvcyA9IHJlZihwcm9wcy5pbml0aWFsQWdyZWVUb3MpO1xuY29uc3Qga2VlcExvZ2luID0gcmVmKGZhbHNlKTtcblxuLy8gQ2hlY2sgd2hldGhlciBRUUNvbm5lY3QgaXMgYXZhaWxhYmxlIChpdHMgQXBwSWQgaXMgcHVibGljIGluIGV4dGVuc2lvbi5qc29uKVxuY29uc3QgaGFzUXFDb25uZWN0OiBib29sZWFuID0gQm9vbGVhbihtdy5jb25maWcuZ2V0KCd3Z1FRQ29ubmVjdEFwcElkJykpO1xuY29uc3QgcGFzc3dvcmRSZXNldFVybDogc3RyaW5nID0gbXcudXRpbC5nZXRVcmwoJ1NwZWNpYWw6UGFzc3dvcmRSZXNldCcpO1xuLy8gUVEgbG9naW4gZWxlbWVudCDigJQgY29uZGl0aW9uYWxseSBpbmNsdWRlZCB3aGVuIFFRQ29ubmVjdCBpcyBhdmFpbGFibGUuXG4vLyBMaW5rcyB0byBTcGVjaWFsOlVzZXJsb2dpbiAobm90IFNwZWNpYWw6UVFDb25uZWN0TG9naW4gZGlyZWN0bHkpIHNvIHRoYXRcbi8vIHRoZSBBdXRoTWFuYWdlciBsb2dpbiBmbG93IGlzIHByb3Blcmx5IGluaXRpYXRlZC4gIFRoaXMgZW5zdXJlcyBzZWNvbmRhcnlcbi8vIGF1dGhlbnRpY2F0aW9uIHByb3ZpZGVycyAoZS5nLiBPQVRIQXV0aCAvIDJGQSkgYXJlIGhhbmRsZWQgY29ycmVjdGx5XG4vLyB0aHJvdWdoIFNwZWNpYWw6VXNlcmxvZ2luJ3MgbmF0aXZlIGZvcm0gY29udGludWF0aW9uIG1lY2hhbmlzbS5cbmNvbnN0IHFxTG9naW5Vcmw6IHN0cmluZyA9IGAke213LnV0aWwuZ2V0VXJsKCdTcGVjaWFsOlVzZXJsb2dpbicpfT9yZXR1cm50bz0ke2VuY29kZVVSSUNvbXBvbmVudChsb2NhdGlvbi5ocmVmKX1gO1xuY29uc3QgcXFJY29uRGF0YVVybDogc3RyaW5nID0gZ2VuZXJhdGVTdmdEYXRhVXJsKHFxTG9nb1N2ZyBhcyBzdHJpbmcpO1xuY29uc3QgaHRtbFRvc0xhYmVsOiBzdHJpbmcgPSBnZXRNZXNzYWdlKCdoZWxwIGZvciBJIGFncmVlIHdpdGggdGhlIHJlbGV2YW50IHRlcm1zJyk7XG5jb25zdCBodG1sRG91YmxlQ2hlY2s6IHN0cmluZyA9IGdldE1lc3NhZ2UoJ0RvdWJsZUNoZWNrQWdyZWVkT3JOb3QnKTtcblxubGV0IHByb21wdFJlc29sdmU6ICgodmFsdWU6IHN0cmluZyB8IG51bGwpID0+IHZvaWQpIHwgdW5kZWZpbmVkO1xuXG5jb25zdCBwcm9tcHQgPSAocmV0eXBlUGFzc3dvcmQ6IGJvb2xlYW4pOiBQcm9taXNlPHN0cmluZyB8IG51bGw+ID0+XG5cdG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG5cdFx0cHJvbXB0UmVzb2x2ZSA9IHJlc29sdmU7XG5cdFx0cHJvbXB0SXNSZXR5cGUudmFsdWUgPSByZXR5cGVQYXNzd29yZDtcblx0XHRwcm9tcHRWYWx1ZS52YWx1ZSA9ICcnO1xuXHRcdHByb21wdE9wZW4udmFsdWUgPSB0cnVlO1xuXHR9KTtcblxuY29uc3Qgc2V0dGxlUHJvbXB0ID0gKHZhbHVlOiBzdHJpbmcgfCBudWxsKTogdm9pZCA9PiB7XG5cdHByb21wdE9wZW4udmFsdWUgPSBmYWxzZTtcblx0Y29uc3QgcmVzb2x2ZSA9IHByb21wdFJlc29sdmU7XG5cdHByb21wdFJlc29sdmUgPSB1bmRlZmluZWQ7XG5cdHJlc29sdmU/Lih2YWx1ZSk7XG59O1xuXG53YXRjaChwcm9tcHRPcGVuLCBhc3luYyAoaXNPcGVuKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdGlmIChpc09wZW4pIHtcblx0XHRhd2FpdCBuZXh0VGljaygpO1xuXHRcdHByb21wdEJveC52YWx1ZT8ucXVlcnlTZWxlY3RvcignaW5wdXQnKT8uZm9jdXMoKTtcblx0fVxufSk7XG5cbmNvbnN0IGNsb3NlQWxsID0gKCk6IHZvaWQgPT4ge1xuXHRvcGVuLnZhbHVlID0gZmFsc2U7XG5cdGNvbmZpcm1PcGVuLnZhbHVlID0gZmFsc2U7XG5cdHByb21wdE9wZW4udmFsdWUgPSBmYWxzZTtcblx0cHJvcHMub25DbG9zZSgpO1xufTtcblxuY29uc3QgY2FuY2VsID0gKCk6IHZvaWQgPT4ge1xuXHR0b2FzdGlmeUluc3RhbmNlLmhpZGVUb2FzdCgpO1xuXHRjbG9zZUFsbCgpO1xufTtcblxuLy8gVGhlIGxlZ2FjeSBmbG93IHJlYnVpbHQgdGhlIGRpYWxvZyBmcm9tIHNjcmF0Y2ggb24gdmFsaWRhdGlvbiBmYWlsdXJlLFxuLy8gd2hpY2ggY2xlYXJlZCB0aGUgaW5wdXRzOyBtaXJyb3IgdGhhdCBieSByZXNldHRpbmcgdGhlIGZpZWxkcyBoZXJlLlxuY29uc3QgcmVvcGVuTG9naW4gPSAoaXNBZ3JlZVRvczogYm9vbGVhbik6IHZvaWQgPT4ge1xuXHR1c2VybmFtZS52YWx1ZSA9ICcnO1xuXHRwYXNzd29yZC52YWx1ZSA9ICcnO1xuXHRhZ3JlZVRvcy52YWx1ZSA9IGlzQWdyZWVUb3M7XG5cdGNvbmZpcm1PcGVuLnZhbHVlID0gZmFsc2U7XG5cdHByb21wdE9wZW4udmFsdWUgPSBmYWxzZTtcblx0b3Blbi52YWx1ZSA9IHRydWU7XG59O1xuXG5jb25zdCBpc0ZpbGwgPSAoKTogYm9vbGVhbiA9PiB1c2VybmFtZS52YWx1ZS50cmltKCkgIT09ICcnICYmIHBhc3N3b3JkLnZhbHVlLnRyaW0oKSAhPT0gJyc7XG5cbmNvbnN0IGxvZ2luID0gYXN5bmMgKHtsb2dpbkNvbnRpbnVlID0gZmFsc2UsIHJldHlwZVBhc3N3b3JkID0gZmFsc2V9ID0ge30pOiBQcm9taXNlPHZvaWQ+ID0+IHtcblx0dHJ5IHtcblx0XHRpZiAoIWxvZ2luQ29udGludWUpIHtcblx0XHRcdCh7bG9naW5Ub2tlbiwgdG9hc3RpZnlJbnN0YW5jZX0gPSBhd2FpdCBxdWVyeUxvZ2luVG9rZW4odG9hc3RpZnlJbnN0YW5jZSkpO1xuXHRcdH1cblxuXHRcdGNvbnN0IHBhcmFtczogQ2xpZW50TG9naW5QYXJhbXMgPSB7XG5cdFx0XHRhY3Rpb246ICdjbGllbnRsb2dpbicsXG5cdFx0XHRmb3JtYXQ6ICdqc29uJyxcblx0XHRcdGZvcm1hdHZlcnNpb246ICcyJyxcblx0XHRcdGxvZ2ludG9rZW46IGxvZ2luVG9rZW4sXG5cdFx0XHRsb2dpbnJldHVybnVybDogbG9jYXRpb24uaHJlZixcblx0XHRcdHVzZXJuYW1lOiB1c2VybmFtZS52YWx1ZSxcblx0XHRcdHBhc3N3b3JkOiBwYXNzd29yZC52YWx1ZSxcblx0XHR9O1xuXHRcdGlmIChrZWVwTG9naW4udmFsdWUpIHtcblx0XHRcdHBhcmFtcy5yZW1lbWJlck1lID0gdHJ1ZTtcblx0XHR9XG5cdFx0aWYgKGxvZ2luQ29udGludWUgfHwgcmV0eXBlUGFzc3dvcmQpIHtcblx0XHRcdGRlbGV0ZSBwYXJhbXMubG9naW5yZXR1cm51cmw7XG5cdFx0XHRkZWxldGUgcGFyYW1zLnVzZXJuYW1lO1xuXHRcdFx0ZGVsZXRlIHBhcmFtcy5wYXNzd29yZDtcblx0XHRcdHBhcmFtcy5sb2dpbmNvbnRpbnVlID0gdHJ1ZTtcblxuXHRcdFx0Y29uc3QgdmFsdWU6IHN0cmluZyB8IG51bGwgPSBhd2FpdCBwcm9tcHQocmV0eXBlUGFzc3dvcmQpO1xuXG5cdFx0XHR0b2FzdGlmeUluc3RhbmNlLmhpZGVUb2FzdCgpO1xuXG5cdFx0XHRpZiAodmFsdWUgPT09IG51bGwpIHtcblx0XHRcdFx0dG9hc3RpZnkoXG5cdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0dGV4dDogZ2V0TWVzc2FnZSgnTG9naW4gY2FuY2VsbGVkJyksXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0XHQnaW5mbydcblx0XHRcdFx0KTtcblx0XHRcdFx0Y2xvc2VBbGwoKTtcblxuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9IGVsc2UgaWYgKHZhbHVlID09PSAnJykge1xuXHRcdFx0XHRpZiAocmV0eXBlUGFzc3dvcmQpIHtcblx0XHRcdFx0XHR0b2FzdGlmeUluc3RhbmNlID0gdG9hc3RpZnkoXG5cdFx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0VtcHR5UGFzc3dvcmQnKSxcblx0XHRcdFx0XHRcdFx0ZHVyYXRpb246IC0xLFxuXHRcdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRcdCd3YXJuaW5nJ1xuXHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0dm9pZCBsb2dpbih7XG5cdFx0XHRcdFx0XHRyZXR5cGVQYXNzd29yZDogdHJ1ZSxcblx0XHRcdFx0XHR9KTtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHR0b2FzdGlmeUluc3RhbmNlID0gdG9hc3RpZnkoXG5cdFx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0VtcHR5MkZBJyksXG5cdFx0XHRcdFx0XHRcdGR1cmF0aW9uOiAtMSxcblx0XHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0XHQnd2FybmluZydcblx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdHZvaWQgbG9naW4oe1xuXHRcdFx0XHRcdFx0bG9naW5Db250aW51ZTogdHJ1ZSxcblx0XHRcdFx0XHR9KTtcblx0XHRcdFx0fVxuXG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblxuXHRcdFx0aWYgKHJldHlwZVBhc3N3b3JkKSB7XG5cdFx0XHRcdHBhcmFtcy5wYXNzd29yZCA9IHZhbHVlO1xuXHRcdFx0XHRwYXJhbXMucmV0eXBlID0gdmFsdWU7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRwYXJhbXMuT0FUSFRva2VuID0gdmFsdWU7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0dG9hc3RpZnlJbnN0YW5jZS5oaWRlVG9hc3QoKTtcblx0XHR0b2FzdGlmeUluc3RhbmNlID0gdG9hc3RpZnkoXG5cdFx0XHR7XG5cdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0xvZ2dpbmcgaW4nKSxcblx0XHRcdH0sXG5cdFx0XHQnaW5mbydcblx0XHQpO1xuXG5cdFx0Y29uc3QgcmVzcG9uc2UgPSAoYXdhaXQgYXBpLnBvc3QocGFyYW1zKSkgYXMge1xuXHRcdFx0Y2xpZW50bG9naW46IHtcblx0XHRcdFx0c3RhdHVzPzogc3RyaW5nO1xuXHRcdFx0XHRtZXNzYWdlY29kZT86IHN0cmluZztcblx0XHRcdH07XG5cdFx0fTtcblxuXHRcdHRvYXN0aWZ5SW5zdGFuY2UuaGlkZVRvYXN0KCk7XG5cblx0XHRpZiAocmVzcG9uc2VbJ2NsaWVudGxvZ2luJ10/LnN0YXR1cyA9PT0gJ1BBU1MnKSB7XG5cdFx0XHR0b2FzdGlmeShcblx0XHRcdFx0e1xuXHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0xvZ2luIHN1Y2NlZWQnKSxcblx0XHRcdFx0fSxcblx0XHRcdFx0J3N1Y2Nlc3MnXG5cdFx0XHQpO1xuXHRcdFx0bG9jYXRpb24ucmVsb2FkKCk7XG5cdFx0fSBlbHNlIGlmIChyZXNwb25zZVsnY2xpZW50bG9naW4nXT8ubWVzc2FnZWNvZGUpIHtcblx0XHRcdGNvbnN0IHttZXNzYWdlY29kZX0gPSByZXNwb25zZVsnY2xpZW50bG9naW4nXTtcblx0XHRcdHN3aXRjaCAobWVzc2FnZWNvZGUpIHtcblx0XHRcdFx0Y2FzZSAnbG9naW4tdGhyb3R0bGVkJzpcblx0XHRcdFx0XHR0b2FzdGlmeUluc3RhbmNlID0gdG9hc3RpZnkoXG5cdFx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ1Rvb0ZyZXF1ZW50JyksXG5cdFx0XHRcdFx0XHRcdGR1cmF0aW9uOiAtMSxcblx0XHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0XHQnZXJyb3InXG5cdFx0XHRcdFx0KTtcblx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0Y2FzZSAnb2F0aGF1dGgtYXV0aC11aSc6XG5cdFx0XHRcdFx0dm9pZCBsb2dpbih7XG5cdFx0XHRcdFx0XHRsb2dpbkNvbnRpbnVlOiB0cnVlLFxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdvYXRoYXV0aC1sb2dpbi1mYWlsZWQnOlxuXHRcdFx0XHRcdHRvYXN0aWZ5SW5zdGFuY2UgPSB0b2FzdGlmeShcblx0XHRcdFx0XHRcdHtcblx0XHRcdFx0XHRcdFx0dGV4dDogZ2V0TWVzc2FnZSgnSW52YWxpZCAyRkEgdmVyaWZpY2F0aW9uIGNvZGUnKSxcblx0XHRcdFx0XHRcdFx0ZHVyYXRpb246IC0xLFxuXHRcdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRcdCd3YXJuaW5nJ1xuXHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0dm9pZCBsb2dpbih7XG5cdFx0XHRcdFx0XHRsb2dpbkNvbnRpbnVlOiB0cnVlLFxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICdyZXNldHBhc3MtdGVtcC1lbWFpbGVkJzpcblx0XHRcdFx0XHR0b2FzdGlmeUluc3RhbmNlID0gdG9hc3RpZnkoXG5cdFx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ05ldyBwYXNzd29yZCBpcyByZXF1aXJlZCcpLFxuXHRcdFx0XHRcdFx0XHRkdXJhdGlvbjogLTEsXG5cdFx0XHRcdFx0XHR9LFxuXHRcdFx0XHRcdFx0J3dhcm5pbmcnXG5cdFx0XHRcdFx0KTtcblx0XHRcdFx0XHR2b2lkIGxvZ2luKHtcblx0XHRcdFx0XHRcdHJldHlwZVBhc3N3b3JkOiB0cnVlLFxuXHRcdFx0XHRcdH0pO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRjYXNlICd3cm9uZ3Bhc3N3b3JkJzpcblx0XHRcdFx0XHR0b2FzdGlmeUluc3RhbmNlID0gdG9hc3RpZnkoXG5cdFx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0ludmFsaWQgdXNlcm5hbWUgb3IgcGFzc3dvcmQnKSxcblx0XHRcdFx0XHRcdFx0ZHVyYXRpb246IC0xLFxuXHRcdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRcdCd3YXJuaW5nJ1xuXHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0cmVvcGVuTG9naW4oZmFsc2UpO1xuXHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRkZWZhdWx0OlxuXHRcdFx0XHRcdHRvYXN0aWZ5KFxuXHRcdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0XHR0ZXh0OiBnZXRNZXNzYWdlKCdVbmV4cGVjdGVkIEFQSSByZXNwb25zZScpLnJlcGxhY2UoJyQxJywgbWVzc2FnZWNvZGUpLFxuXHRcdFx0XHRcdFx0XHRjbG9zZTogdHJ1ZSxcblx0XHRcdFx0XHRcdFx0ZHVyYXRpb246IC0xLFxuXHRcdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRcdCdlcnJvcidcblx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdHZvaWQgcmVkaXJlY3RPcmlnaW5Mb2dpblBhZ2UoKTtcblx0XHRcdH1cblx0XHR9XG5cdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0c2hvd0Vycm9yKGVycm9yLCB0b2FzdGlmeUluc3RhbmNlKTtcblx0XHR2b2lkIHJlZGlyZWN0T3JpZ2luTG9naW5QYWdlKCk7XG5cdH1cbn07XG5cbmNvbnN0IGNoZWNrID0gKCk6IHZvaWQgPT4ge1xuXHR0b2FzdGlmeUluc3RhbmNlLmhpZGVUb2FzdCgpO1xuXG5cdGlmICghYWdyZWVUb3MudmFsdWUpIHtcblx0XHRvcGVuLnZhbHVlID0gZmFsc2U7XG5cdFx0Y29uZmlybU9wZW4udmFsdWUgPSB0cnVlO1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGlmICghaXNGaWxsKCkpIHtcblx0XHR0b2FzdGlmeUluc3RhbmNlID0gdG9hc3RpZnkoXG5cdFx0XHR7XG5cdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0VtcHR5VXNlcm5hbWVPclBhc3N3b3JkJyksXG5cdFx0XHRcdGR1cmF0aW9uOiAtMSxcblx0XHRcdH0sXG5cdFx0XHQnaW5mbydcblx0XHQpO1xuXHRcdHJlb3BlbkxvZ2luKHRydWUpO1xuXHRcdHJldHVybjtcblx0fVxuXG5cdG9wZW4udmFsdWUgPSBmYWxzZTtcblx0dm9pZCBsb2dpbigpO1xufTtcblxuY29uc3QgYWNjZXB0Q29uZmlybSA9ICgpOiB2b2lkID0+IHtcblx0YWdyZWVUb3MudmFsdWUgPSB0cnVlO1xuXHRjb25maXJtT3Blbi52YWx1ZSA9IGZhbHNlO1xuXG5cdGlmICghaXNGaWxsKCkpIHtcblx0XHR0b2FzdGlmeUluc3RhbmNlID0gdG9hc3RpZnkoXG5cdFx0XHR7XG5cdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ0VtcHR5VXNlcm5hbWVPclBhc3N3b3JkJyksXG5cdFx0XHRcdGR1cmF0aW9uOiAtMSxcblx0XHRcdH0sXG5cdFx0XHQnaW5mbydcblx0XHQpO1xuXHRcdHJlb3BlbkxvZ2luKHRydWUpO1xuXHRcdHJldHVybjtcblx0fVxuXG5cdHZvaWQgbG9naW4oKTtcbn07XG5cbmNvbnN0IGNhbmNlbENvbmZpcm0gPSAoKTogdm9pZCA9PiB7XG5cdGNvbmZpcm1PcGVuLnZhbHVlID0gZmFsc2U7XG5cdHRvYXN0aWZ5SW5zdGFuY2UgPSB0b2FzdGlmeShcblx0XHR7XG5cdFx0XHR0ZXh0OiBnZXRNZXNzYWdlKCdBZ3JlZWRPck5vdCcpLFxuXHRcdFx0ZHVyYXRpb246IC0xLFxuXHRcdH0sXG5cdFx0J2luZm8nXG5cdCk7XG5cdHJlb3BlbkxvZ2luKGZhbHNlKTtcbn07XG5cbi8vIEludGVyY2VwdCBRUSBsb2dpbiBjbGljazogcmVxdWlyZSBUb1MgYWdyZWVtZW50IGJlZm9yZSByZWRpcmVjdGluZ1xuY29uc3Qgb25RcUNsaWNrID0gKGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZCA9PiB7XG5cdGlmICghYWdyZWVUb3MudmFsdWUpIHtcblx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdHRvYXN0aWZ5SW5zdGFuY2UgPSB0b2FzdGlmeShcblx0XHRcdHtcblx0XHRcdFx0dGV4dDogZ2V0TWVzc2FnZSgnQWdyZWVkT3JOb3QnKSxcblx0XHRcdFx0ZHVyYXRpb246IC0xLFxuXHRcdFx0fSxcblx0XHRcdCdpbmZvJ1xuXHRcdCk7XG5cdH1cbn07XG48L3NjcmlwdD5cblxuPHRlbXBsYXRlPlxuXHQ8Y2R4LWRpYWxvZ1xuXHRcdHYtbW9kZWw6b3Blbj1cIm9wZW5cIlxuXHRcdDp0aXRsZT1cImdldE1lc3NhZ2UoJ0xvZ2luJylcIlxuXHRcdDp1c2UtY2xvc2UtYnV0dG9uPVwidHJ1ZVwiXG5cdFx0OnByaW1hcnktYWN0aW9uPVwie2xhYmVsOiBnZXRNZXNzYWdlKCdMb2dpbicpLCBhY3Rpb25UeXBlOiAncHJvZ3Jlc3NpdmUnfVwiXG5cdFx0OmRlZmF1bHQtYWN0aW9uPVwie2xhYmVsOiBnZXRNZXNzYWdlKCdDYW5jZWwnKX1cIlxuXHRcdEBwcmltYXJ5PVwiY2hlY2tcIlxuXHRcdEBkZWZhdWx0PVwiY2FuY2VsXCJcblx0XHRAdXBkYXRlOm9wZW49XCIkZXZlbnQgPT09IGZhbHNlICYmIGNhbmNlbCgpXCJcblx0PlxuXHRcdDxkaXYgY2xhc3M9XCJhamF4LWxvZ2luX19ib2R5XCI+XG5cdFx0XHQ8ZGl2IGNsYXNzPVwiYWpheC1sb2dpbl9faW5wdXRzXCI+XG5cdFx0XHRcdDxjZHgtdGV4dC1pbnB1dCB2LW1vZGVsPVwidXNlcm5hbWVcIiA6cGxhY2Vob2xkZXI9XCJnZXRNZXNzYWdlKCdVc2VybmFtZScpXCIgLz5cblx0XHRcdFx0PGNkeC10ZXh0LWlucHV0XG5cdFx0XHRcdFx0di1tb2RlbD1cInBhc3N3b3JkXCJcblx0XHRcdFx0XHRpbnB1dC10eXBlPVwicGFzc3dvcmRcIlxuXHRcdFx0XHRcdDpwbGFjZWhvbGRlcj1cImdldE1lc3NhZ2UoJ1Bhc3N3b3JkJylcIlxuXHRcdFx0XHRcdEBrZXlkb3duLmVudGVyPVwiY2hlY2tcIlxuXHRcdFx0XHQvPlxuXHRcdFx0PC9kaXY+XG5cdFx0XHQ8ZGl2IGNsYXNzPVwiYWpheC1sb2dpbl9fZm9yZ290XCI+XG5cdFx0XHRcdDxhIDpocmVmPVwicGFzc3dvcmRSZXNldFVybFwiIDp0aXRsZT1cImdldE1lc3NhZ2UoJ1Jlc2V0IHBhc3N3b3JkJylcIj57e1xuXHRcdFx0XHRcdGdldE1lc3NhZ2UoJ0ZvcmdvdCBwYXNzd29yZD8nKVxuXHRcdFx0XHR9fTwvYT5cblx0XHRcdDwvZGl2PlxuXHRcdFx0PGNkeC1jaGVja2JveCB2LW1vZGVsPVwia2VlcExvZ2luXCI+e3sgZ2V0TWVzc2FnZSgnS2VlcCBtZSBsb2dnZWQgaW4nKSB9fTwvY2R4LWNoZWNrYm94PlxuXHRcdFx0PHAgY2xhc3M9XCJhamF4LWxvZ2luX19oZWxwXCI+e3sgZ2V0TWVzc2FnZSgnU2VsZWN0ZWRPck5vdCcpIH19PC9wPlxuXHRcdFx0PGNkeC1jaGVja2JveCB2LW1vZGVsPVwiYWdyZWVUb3NcIj57eyBnZXRNZXNzYWdlKCdJIGFncmVlIHdpdGggdGhlIHJlbGV2YW50IHRlcm1zJykgfX08L2NkeC1jaGVja2JveD5cblx0XHRcdDwhLS0gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIHZ1ZS9uby12LWh0bWwgLS0+XG5cdFx0XHQ8c3BhbiBjbGFzcz1cImFqYXgtbG9naW5fX3Rvc1wiIHYtaHRtbD1cImh0bWxUb3NMYWJlbFwiPjwvc3Bhbj5cblx0XHRcdDxkaXYgdi1pZj1cImhhc1FxQ29ubmVjdFwiIGNsYXNzPVwiYWpheC1sb2dpbl9fcXFcIj5cblx0XHRcdFx0PHNwYW4gY2xhc3M9XCJhamF4LWxvZ2luX19vclwiPnt7IGdldE1lc3NhZ2UoJ09yJykgfX08L3NwYW4+XG5cdFx0XHRcdDxhXG5cdFx0XHRcdFx0OmhyZWY9XCJxcUxvZ2luVXJsXCJcblx0XHRcdFx0XHQ6dGl0bGU9XCJnZXRNZXNzYWdlKCdRUSBsb2dpbiBkZXNjcmlwdGlvbicpXCJcblx0XHRcdFx0XHRjbGFzcz1cImFqYXgtbG9naW5fX3FxLWJ1dHRvblwiXG5cdFx0XHRcdFx0QGNsaWNrPVwib25RcUNsaWNrXCJcblx0XHRcdFx0PlxuXHRcdFx0XHRcdDxpbWcgOnNyYz1cInFxSWNvbkRhdGFVcmxcIiBhbHQ9XCJRUVwiIHdpZHRoPVwiMjBcIiBoZWlnaHQ9XCIyMFwiIC8+XG5cdFx0XHRcdFx0e3sgZ2V0TWVzc2FnZSgnTG9naW4gd2l0aCBRUScpIH19XG5cdFx0XHRcdDwvYT5cblx0XHRcdDwvZGl2PlxuXHRcdDwvZGl2PlxuXHQ8L2NkeC1kaWFsb2c+XG5cdDxjZHgtZGlhbG9nXG5cdFx0di1tb2RlbDpvcGVuPVwiY29uZmlybU9wZW5cIlxuXHRcdDp0aXRsZT1cImdldE1lc3NhZ2UoJ0xvZ2luJylcIlxuXHRcdDpoaWRlLXRpdGxlPVwidHJ1ZVwiXG5cdFx0OnVzZS1jbG9zZS1idXR0b249XCJ0cnVlXCJcblx0XHQ6cHJpbWFyeS1hY3Rpb249XCJ7bGFiZWw6IGdldE1lc3NhZ2UoJ0kgYWdyZWUnKSwgYWN0aW9uVHlwZTogJ3Byb2dyZXNzaXZlJ31cIlxuXHRcdDpkZWZhdWx0LWFjdGlvbj1cIntsYWJlbDogZ2V0TWVzc2FnZSgnQ2FuY2VsJyl9XCJcblx0XHRAcHJpbWFyeT1cImFjY2VwdENvbmZpcm1cIlxuXHRcdEBkZWZhdWx0PVwiY2FuY2VsQ29uZmlybVwiXG5cdFx0QHVwZGF0ZTpvcGVuPVwiJGV2ZW50ID09PSBmYWxzZSAmJiBjYW5jZWxDb25maXJtKClcIlxuXHQ+XG5cdFx0PCEtLSBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgdnVlL25vLXYtaHRtbCAtLT5cblx0XHQ8c3BhbiB2LWh0bWw9XCJodG1sRG91YmxlQ2hlY2tcIj48L3NwYW4+XG5cdDwvY2R4LWRpYWxvZz5cblx0PGNkeC1kaWFsb2dcblx0XHR2LW1vZGVsOm9wZW49XCJwcm9tcHRPcGVuXCJcblx0XHQ6dGl0bGU9XCJwcm9tcHRJc1JldHlwZSA/IGdldE1lc3NhZ2UoJ0VudGVyIHBhc3N3b3JkJykgOiBnZXRNZXNzYWdlKCdFbnRlciAyRkEgdmVyaWZpY2F0aW9uIGNvZGUnKVwiXG5cdFx0OnVzZS1jbG9zZS1idXR0b249XCJ0cnVlXCJcblx0XHRAdXBkYXRlOm9wZW49XCIkZXZlbnQgPT09IGZhbHNlICYmIHNldHRsZVByb21wdChudWxsKVwiXG5cdD5cblx0XHQ8ZGl2IHJlZj1cInByb21wdEJveFwiIEBrZXlkb3duLmVudGVyPVwic2V0dGxlUHJvbXB0KHByb21wdFZhbHVlKVwiPlxuXHRcdFx0PGNkeC10ZXh0LWlucHV0XG5cdFx0XHRcdHYtbW9kZWw9XCJwcm9tcHRWYWx1ZVwiXG5cdFx0XHRcdDpwbGFjZWhvbGRlcj1cInByb21wdElzUmV0eXBlID8gZ2V0TWVzc2FnZSgnTmV3IHBhc3N3b3JkJykgOiBnZXRNZXNzYWdlKCc2LWRpZ2l0IG51bWJlcicpXCJcblx0XHRcdC8+XG5cdFx0PC9kaXY+XG5cdDwvY2R4LWRpYWxvZz5cbjwvdGVtcGxhdGU+XG5cbjxzdHlsZSBzY29wZWQgbGFuZz1cImxlc3NcIj5cbi5hamF4LWxvZ2luX19ib2R5IHtcblx0ZGlzcGxheTogZmxleDtcblx0ZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcblx0Z2FwOiAwLjRyZW07XG5cdG1pbi13aWR0aDogbWluKDg1dncsIDIwcmVtKTtcbn1cblxuLmFqYXgtbG9naW5fX2lucHV0cyB7XG5cdGRpc3BsYXk6IGZsZXg7XG5cdGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG5cdGdhcDogNnB4O1xuXHRwYWRkaW5nOiA2cHggMDtcbn1cblxuLmFqYXgtbG9naW5fX2ZvcmdvdCB7XG5cdHRleHQtYWxpZ246IHJpZ2h0O1xufVxuXG4uYWpheC1sb2dpbl9faGVscCB7XG5cdGZvbnQtc2l6ZTogOTAlO1xuXHRtYXJnaW46IDA7XG5cdHRleHQtYWxpZ246IGp1c3RpZnk7XG59XG5cbi5hamF4LWxvZ2luX190b3Mge1xuXHRkaXNwbGF5OiBibG9jaztcblx0Zm9udC1zaXplOiA5MCU7XG5cdHRleHQtYWxpZ246IGp1c3RpZnk7XG59XG5cbi5hamF4LWxvZ2luX19xcSB7XG5cdHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLmFqYXgtbG9naW5fX29yIHtcblx0Y29sb3I6ICM3Mjc3N2Q7XG5cdGRpc3BsYXk6IGJsb2NrO1xuXHRtYXJnaW46IDRweCAwO1xufVxuXG4uYWpheC1sb2dpbl9fcXEtYnV0dG9uIHtcblx0YWxpZ24taXRlbXM6IGNlbnRlcjtcblx0YmFja2dyb3VuZC1jb2xvcjogIzEyYjdmNTtcblx0Ym9yZGVyOiAxcHggc29saWQgIzEyYjdmNTtcblx0Ym9yZGVyLXJhZGl1czogMnB4O1xuXHRjb2xvcjogI2ZmZjtcblx0Y3Vyc29yOiBwb2ludGVyO1xuXHRkaXNwbGF5OiBpbmxpbmUtZmxleDtcblx0Zm9udC1zaXplOiAxZW07XG5cdGZvbnQtd2VpZ2h0OiBib2xkO1xuXHRnYXA6IDZweDtcblx0bGluZS1oZWlnaHQ6IDEuNDI4NTcxNDM7XG5cdHBhZGRpbmc6IDVweCAxMnB4O1xuXHR0ZXh0LWRlY29yYXRpb246IG5vbmU7XG5cdHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG48L3N0eWxlPlxuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7aW5pdE13QXBpfSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuXG50eXBlIENsaWVudExvZ2luUGFyYW1zID0gQXBpQ2xpZW50TG9naW5QYXJhbXMgJiB7XG5cdHVzZXJuYW1lPzogc3RyaW5nO1xuXHRwYXNzd29yZD86IHN0cmluZztcblx0cmVtZW1iZXJNZT86IGJvb2xlYW47XG5cdHJldHlwZT86IHN0cmluZztcblx0T0FUSFRva2VuPzogc3RyaW5nO1xufTtcblxuY29uc3QgYXBpOiBtdy5BcGkgPSBpbml0TXdBcGkoYEFqYXhMb2dpbi8ke09QVElPTlMudmVyc2lvbn1gKTtcblxuZXhwb3J0IHt0eXBlIENsaWVudExvZ2luUGFyYW1zLCBhcGl9O1xuIiwgImltcG9ydCB7bG9jYWxpemV9IGZyb20gJ2V4dC5nYWRnZXQuaTE4bic7XG5cbmNvbnN0IGdldEkxOG5NZXNzYWdlcyA9ICgpID0+IHtcblx0cmV0dXJuIHtcblx0XHQnNi1kaWdpdCBudW1iZXInOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJzYtZGlnaXQgbnVtYmVyJyxcblx0XHRcdGphOiAnNuahgeOBruaVsOWtlycsXG5cdFx0XHQnemgtaGFucyc6ICc25L2N5pWw5a2XJyxcblx0XHRcdCd6aC1oYW50JzogJzbkvY3mlbjlrZcnLFxuXHRcdH0pLFxuXHRcdENhbmNlbDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdDYW5jZWwnLFxuXHRcdFx0amE6ICfjgq3jg6Pjg7Pjgrvjg6snLFxuXHRcdFx0emg6ICflj5bmtognLFxuXHRcdH0pLFxuXHRcdCdFbnRlciBwYXNzd29yZCc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnRW50ZXIgcGFzc3dvcmQnLFxuXHRcdFx0amE6ICfjg5Hjgrnjg6/jg7zjg4knLFxuXHRcdFx0J3poLWhhbnMnOiAn6K+36L6T5YWl5a+G56CBJyxcblx0XHRcdCd6aC1oYW50JzogJ+iri+i8uOWFpeWvhueivCcsXG5cdFx0fSksXG5cdFx0J0VudGVyIDJGQSB2ZXJpZmljYXRpb24gY29kZSc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnMkZBIHZlcmlmaWNhdGlvbiBjb2RlJyxcblx0XHRcdGphOiAnMkZB6KqN6Ki844Kz44O844OJJyxcblx0XHRcdCd6aC1oYW5zJzogJ+ivt+i+k+WFpTJGQemqjOivgeeggScsXG5cdFx0XHQnemgtaGFudCc6ICfoq4vovLjlhaUyRkHpqZforYnnorwnLFxuXHRcdH0pLFxuXHRcdCdGb3Jnb3QgcGFzc3dvcmQ/JzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdGb3Jnb3QgcGFzc3dvcmQ/Jyxcblx0XHRcdGphOiAn44OR44K544Ov44O844OJ44KS44GK5b+Y44KM44Gn44GZ44GL77yfJyxcblx0XHRcdCd6aC1oYW5zJzogJ+W/mOiusOWvhuegge+8nycsXG5cdFx0XHQnemgtaGFudCc6ICflv5joqJjlr4bnorzvvJ8nLFxuXHRcdH0pLFxuXHRcdCdHZXR0aW5nIGxvZ2luIHRva2VuJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdHZXR0aW5nIGxvZ2luIHRva2VuJyxcblx0XHRcdGphOiAn44Ot44Kw44Kk44Oz44OI44O844Kv44Oz44KS5Y+W5b6X44GX44Gm44GE44G+44GZJyxcblx0XHRcdCd6aC1oYW5zJzogJ+ato+WcqOiOt+WPlueZu+W9leS7pOeJjCcsXG5cdFx0XHQnemgtaGFudCc6ICfmraPlnKjnjbLlj5bnmbvlhaXmrIrmnZYnLFxuXHRcdH0pLFxuXHRcdCdoZWxwIGZvciBJIGFncmVlIHdpdGggdGhlIHJlbGV2YW50IHRlcm1zJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdXaGVuIHlvdSBsb2dpbiwgaXQgbWVhbnMgdGhhdCB5b3UgaGF2ZSBjYXJlZnVsbHkgcmVhZCwgZnVsbHkgdW5kZXJzdG9vZCBhbmQgYWdyZWVkIHRvIGNvbXBseSB3aXRoIHRoZSA8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9MSUI6VE9TXCIgdGl0bGU9XCJUZXJtcyBvZiBTZXJ2aWNlXCI+VGVybXMgb2YgU2VydmljZTwvYT4sIDxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0xJQjpQSVBQXCIgdGl0bGU9XCJQZXJzb25hbCBJbmZvcm1hdGlvbiBQcm90ZWN0aW9uIFBvbGljeVwiPlBlcnNvbmFsIEluZm9ybWF0aW9uIFByb3RlY3Rpb24gUG9saWN5PC9hPiBhbmQgPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvTElCOkRBR1pDXCIgdGl0bGU9XCJZc0FyY2hpdmVzIEFzc29jaWF0aW9uXCI+WXNBcmNoaXZlcyBBc3NvY2lhdGlvbjwvYT4uJyxcblx0XHRcdGphOiAn44Ot44Kw44Kk44Oz44KS44GZ44KL44Go44CB44GC44Gq44Gf44Gv5pys44K144Kk44OI44Gu44COPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvTElCOlRPU1wiIHRpdGxlPVwi5Yip55So6KaP57SEXCI+5Yip55So6KaP57SEPC9hPuOAj+OAjjxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0xJQjpQSVBQXCIgdGl0bGU9XCLlgIvkurrmg4XloLHkv53orbfmnaHkvotcIj7lgIvkurrmg4XloLHkv53orbfmnaHkvos8L2E+44CP44COPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvTElCOkdQXCIgdGl0bGU9XCLmoaPmoYjppobnq6DnqItcIj7moaPmoYjppobnq6DnqIs8L2E+44CP44KS5Y2B5YiG44Gr55CG6Kej44GX44CB5ZCM5oSP44GX44Gf44GT44Go44Gr44Gq44KK44G+44GZ44CCJyxcblx0XHRcdCd6aC1oYW5zJzpcblx0XHRcdFx0J+eZu+W9leaXtu+8jOWNs+S7o+ihqOaCqOW3suS7lOe7humYheivu+OAgeWFheWIhuS6huino+W5tuWQjOaEj+mBteWuiOacrOe9keermeeahOOAijxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0xJQjpUT1NcIiB0aXRsZT1cIueUqOaIt+WNj+iurlwiPueUqOaIt+WNj+iurjwvYT7jgIvjgIo8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9MSUI6UElQUFwiIHRpdGxlPVwi5Liq5Lq65L+h5oGv5L+d5oqk5p2h5L6LXCI+5Liq5Lq65L+h5oGv5L+d5oqk5p2h5L6LPC9hPuOAi+OAijxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0xJQjpHUFwiIHRpdGxlPVwi5qGj5qGI6aaG56ug56iLXCI+5qGj5qGI6aaG56ug56iLPC9hPuOAi+OAgicsXG5cdFx0XHQnemgtaGFudCc6XG5cdFx0XHRcdCfnmbvpjITmmYLvvIzljbPku6Pooajmgqjlt7Lku5TntLDplrHoroDjgIHlhYXliIbkuobop6PkuKblkIzmhI/pgbXlrojmnKzntrLnq5nnmoTjgIo8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9MSUI6VE9TXCIgdGl0bGU9XCLnlKjmiLbljZTorbBcIj7nlKjmiLbljZTorbA8L2E+44CL44CKPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvTElCOlBJUFBcIiB0aXRsZT1cIuWAi+S6uuS/oeaBr+S/neitt+adoeS+i1wiPuWAi+S6uuS/oeaBr+S/neitt+adoeS+izwvYT7jgIvjgIo8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9MSUI6R1BcIiB0aXRsZT1cIuaho+ahiOmmhueroOeoi1wiPuaho+ahiOmmhueroOeoizwvYT7jgIvjgIInLFxuXHRcdH0pLFxuXHRcdCdJIGFncmVlJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdJIGFncmVlJyxcblx0XHRcdGphOiAn5ZCM5oSP44GZ44KLJyxcblx0XHRcdHpoOiAn5oiR5ZCM5oSPJyxcblx0XHR9KSxcblx0XHQnSSBhZ3JlZSB3aXRoIHRoZSByZWxldmFudCB0ZXJtcyc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnSSBhZ3JlZSB3aXRoIHRoZSByZWxldmFudCB0ZXJtcycsXG5cdFx0XHRqYTogJ+mWoumAo+OBmeOCi+imj+e0hOOCkuiqreOBv+OAgeWQjOaEjycsXG5cdFx0XHQnemgtaGFucyc6ICfmiJHlt7LpmIXor7vlubblkIzmhI/nm7jlhbPmnaHmrL4nLFxuXHRcdFx0J3poLWhhbnQnOiAn5oiR5bey6Zay6K6A5Lim5ZCM5oSP55u46Zec5qKd5qy+Jyxcblx0XHR9KSxcblx0XHQnSW52YWxpZCAyRkEgdmVyaWZpY2F0aW9uIGNvZGUnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0ludmFsaWQgMkZBIHZlcmlmaWNhdGlvbiBjb2RlJyxcblx0XHRcdGphOiAnMkZB6KqN6Ki844Kz44O844OJ44GM6ZaT6YGV44Gj44Gm44GE44G+44GZJyxcblx0XHRcdCd6aC1oYW5zJzogJzJGQemqjOivgeeggemUmeivrycsXG5cdFx0XHQnemgtaGFudCc6ICcyRkHpqZforYnnorzpjK/oqqQnLFxuXHRcdH0pLFxuXHRcdCdJbnZhbGlkIHVzZXJuYW1lIG9yIHBhc3N3b3JkJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdJbnZhbGlkIHVzZXJuYW1lIG9yIHBhc3N3b3JkJyxcblx0XHRcdGphOiAn5Yip55So6ICF5ZCN44G+44Gf44Gv44OR44K544Ov44O844OJ44GM6ZaT6YGV44Gj44Gm44GE44G+44GZJyxcblx0XHRcdCd6aC1jbic6ICfnlKjmiLflkI3miJblr4bnoIHplJnor68nLFxuXHRcdFx0J3poLWhrJzogJ+eUqOaItuWQjeeoseaIluWvhueivOmMr+iqpCcsXG5cdFx0XHQnemgtdHcnOiAn5L2/55So6ICF5ZCN56ix5oiW5a+G56K86Yyv6KqkJyxcblx0XHR9KSxcblx0XHQnS2VlcCBtZSBsb2dnZWQgaW4nOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0tlZXAgbWUgbG9nZ2VkIGluJyxcblx0XHRcdGphOiAn44Ot44Kw44Kk44Oz54q25oWL44KS5L+d5oyBJyxcblx0XHRcdCd6aC1oYW5zJzogJ+iusOS9j+aIkeeahOeZu+W9leeKtuaAgScsXG5cdFx0XHQnemgtaGFudCc6ICfoqJjkvY/miJHnmoTnmbvlhaXni4DmhYsnLFxuXHRcdH0pLFxuXHRcdCdMb2dnaW5nIGluJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdMb2dnaW5nIGluJyxcblx0XHRcdGphOiAn44Ot44Kw44Kk44Oz44GX44Gm44GE44G+44GZJyxcblx0XHRcdCd6aC1oYW5zJzogJ+ato+WcqOeZu+W9lScsXG5cdFx0XHQnemgtaGFudCc6ICfmraPlnKjnmbvlhaUnLFxuXHRcdH0pLFxuXHRcdExvZ2luOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0xvZ2luJyxcblx0XHRcdGphOiAn44Ot44Kw44Kk44OzJyxcblx0XHRcdCd6aC1oYW5zJzogJ+eZu+W9lScsXG5cdFx0XHQnemgtaGFudCc6ICfnmbvlhaUnLFxuXHRcdH0pLFxuXHRcdCdMb2dpbiBjYW5jZWxsZWQnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0xvZ2luIGNhbmNlbGxlZCcsXG5cdFx0XHRqYTogJ+ODreOCsOOCpOODs+OCreODo+ODs+OCu+ODqycsXG5cdFx0XHQnemgtaGFucyc6ICfnmbvlvZXlj5bmtognLFxuXHRcdFx0J3poLWhhbnQnOiAn55m75YWl5Y+W5raIJyxcblx0XHR9KSxcblx0XHQnTG9naW4gc3VjY2VlZCc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTG9naW4gc3VjY2VlZCcsXG5cdFx0XHRqYTogJ+ODreOCsOOCpOODs+OBq+aIkOWKn+OBl+OBvuOBl+OBnycsXG5cdFx0XHQnemgtaGFucyc6ICfnmbvlvZXmiJDlip8nLFxuXHRcdFx0J3poLWhhbnQnOiAn55m75YWl5oiQ5YqfJyxcblx0XHR9KSxcblx0XHQnTG9naW4gdG9rZW4gZ290JzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdMb2dpbiB0b2tlbiBnb3QnLFxuXHRcdFx0amE6ICfjg63jgrDjgqTjg7Pjg4jjg7zjgq/jg7Pjga7lj5blvpfjgavmiJDlip/jgZfjgb7jgZfjgZ8nLFxuXHRcdFx0J3poLWhhbnMnOiAn6I635Y+W55m75b2V5Luk54mM5oiQ5YqfJyxcblx0XHRcdCd6aC1oYW50JzogJ+eNsuWPlueZu+WFpeasiuadluaIkOWKnycsXG5cdFx0fSksXG5cdFx0J05ldyBwYXNzd29yZCc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTmV3IHBhc3N3b3JkJyxcblx0XHRcdGphOiAn5paw44GX44GE44OR44K544Ov44O844OJJyxcblx0XHRcdCd6aC1oYW5zJzogJ+aWsOWvhueggScsXG5cdFx0XHQnemgtaGFudCc6ICfmlrDlr4bnorwnLFxuXHRcdH0pLFxuXHRcdCdOZXcgcGFzc3dvcmQgaXMgcmVxdWlyZWQnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ05ldyBwYXNzd29yZCBpcyByZXF1aXJlZCcsXG5cdFx0XHRqYTogJ+aWsOOBl+OBhOODkeOCueODr+ODvOODieOCkuioreWumuOBl+OBpuOBj+OBoOOBleOBhCcsXG5cdFx0XHQnemgtaGFucyc6ICfpnIDopoHorr7nva7mlrDlr4bnoIEnLFxuXHRcdFx0J3poLWhhbnQnOiAn6ZyA6KaB6Kit572u5paw5a+G56K8Jyxcblx0XHR9KSxcblx0XHRQYXNzd29yZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdQYXNzd29yZCcsXG5cdFx0XHRqYTogJ+ODkeOCueODr+ODvOODiScsXG5cdFx0XHQnemgtaGFucyc6ICflr4bnoIEnLFxuXHRcdFx0J3poLWhhbnQnOiAn5a+G56K8Jyxcblx0XHR9KSxcblx0XHQnUmVzZXQgcGFzc3dvcmQnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1Jlc2V0IHBhc3N3b3JkJyxcblx0XHRcdGphOiAn44OR44K544Ov44O844OJ44KS44Oq44K744OD44OIJyxcblx0XHRcdCd6aC1oYW5zJzogJ+mHjee9ruWvhueggScsXG5cdFx0XHQnemgtaGFudCc6ICfph43mlrDoqK3lrprlr4bnorwnLFxuXHRcdH0pLFxuXHRcdFVzZXJuYW1lOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1VzZXJuYW1lJyxcblx0XHRcdGphOiAn5Yip55So6ICF5ZCNJyxcblx0XHRcdCd6aC1jbic6ICfnlKjmiLflkI0nLFxuXHRcdFx0J3poLWhrJzogJ+eUqOaItuWQjeeosScsXG5cdFx0XHQnemgtdHcnOiAn5L2/55So6ICF5ZCN56ixJyxcblx0XHR9KSxcblx0XHRBZ3JlZWRPck5vdDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdQbGVhc2UgcmVhZCB0aGUgcmVsZXZhbnQgdGVybXMuIElmIHlvdSBhZ3JlZSwgY2hlY2sgdGhlIGNoZWNrYm94IHRvIGNvbmZpcm0nLFxuXHRcdFx0amE6ICfplqLpgKPjgZnjgovopo/ntITjgpLjgYroqq3jgb/jgYTjgZ/jgaDjgY3jgIHlkIzmhI/jgZXjgozjgovloLTlkIjjga/jgIHjg4Hjgqfjg4Pjgq/jg5zjg4Pjgq/jgrnjgavjg4Hjgqfjg4Pjgq/jgpLlhaXjgozjgabnorroqo3jgZfjgabjgY/jgaDjgZXjgYQnLFxuXHRcdFx0J3poLWhhbnMnOiAn6K+36ZiF6K+755u45YWz5p2h5qy+44CC6Iul5ZCM5oSP77yM5Yu+6YCJ5aSN6YCJ5qGG5Lul56Gu6K6kJyxcblx0XHRcdCd6aC1oYW50JzogJ+iri+mWsuiugOebuOmXnOaineasvuOAguiLpeWQjOaEj++8jOWLvumBuOikh+mBuOahhuS7peeiuuiqjScsXG5cdFx0fSksXG5cdFx0RG91YmxlQ2hlY2tBZ3JlZWRPck5vdDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdZb3UgaGF2ZSBjYXJlZnVsbHkgcmVhZCwgZnVsbHkgdW5kZXJzdG9vZCBhbmQgYWdyZWVkIHRvIGNvbXBseSB3aXRoIG91ciA8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9MSUI6VE9TXCIgdGl0bGU9XCJUZXJtcyBvZiBTZXJ2aWNlXCI+VGVybXMgb2YgU2VydmljZTwvYT4sIDxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0xJQjpQSVBQXCIgdGl0bGU9XCJQZXJzb25hbCBJbmZvcm1hdGlvbiBQcm90ZWN0aW9uIFBvbGljeVwiPlBlcnNvbmFsIEluZm9ybWF0aW9uIFByb3RlY3Rpb24gUG9saWN5PC9hPiBhbmQgPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvTElCOkRBR1pDXCIgdGl0bGU9XCJZc0FyY2hpdmVzIEFzc29jaWF0aW9uXCI+WXNBcmNoaXZlcyBBc3NvY2lhdGlvbjwvYT4uJyxcblx0XHRcdGphOiAn44GC44Gq44Gf44Gv5pys44K144Kk44OI44Gu44COPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvTElCOlRPU1wiIHRpdGxlPVwi5Yip55So6KaP57SEXCI+5Yip55So6KaP57SEPC9hPuOAj+OAjjxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0xJQjpQSVBQXCIgdGl0bGU9XCLlgIvkurrmg4XloLHkv53orbfmnaHkvotcIj7lgIvkurrmg4XloLHkv53orbfmnaHkvos8L2E+44CP44COPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvTElCOkdQXCIgdGl0bGU9XCLmoaPmoYjppobnq6DnqItcIj7moaPmoYjppobnq6DnqIs8L2E+44CP44KS5Y2B5YiG44Gr55CG6Kej44GX44CB5ZCM5oSP44GX44Gf44GT44Go44Gr44Gq44KK44G+44GZ44CCJyxcblx0XHRcdCd6aC1oYW5zJzpcblx0XHRcdFx0J+aCqOW3suS7lOe7humYheivu+OAgeWFheWIhuS6huino+W5tuWQjOaEj+mBteWuiOacrOe9keermeeahOOAijxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0xJQjpUT1NcIiB0aXRsZT1cIueUqOaIt+WNj+iurlwiPueUqOaIt+WNj+iurjwvYT7jgIvjgIo8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9MSUI6UElQUFwiIHRpdGxlPVwi5Liq5Lq65L+h5oGv5L+d5oqk5p2h5L6LXCI+5Liq5Lq65L+h5oGv5L+d5oqk5p2h5L6LPC9hPuOAi+OAijxhIHJlbD1cIm5vb3BlbmVyXCIgdGFyZ2V0PVwiX2JsYW5rXCIgaHJlZj1cIi93aWtpL0xJQjpHUFwiIHRpdGxlPVwi5qGj5qGI6aaG56ug56iLXCI+5qGj5qGI6aaG56ug56iLPC9hPuOAi+OAgicsXG5cdFx0XHQnemgtaGFudCc6XG5cdFx0XHRcdCfmgqjlt7Lku5TntLDplrHoroDjgIHlhYXliIbkuobop6PkuKblkIzmhI/pgbXlrojmnKzntrLnq5nnmoTjgIo8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9MSUI6VE9TXCIgdGl0bGU9XCLnlKjmiLbljZTorbBcIj7nlKjmiLbljZTorbA8L2E+44CL44CKPGEgcmVsPVwibm9vcGVuZXJcIiB0YXJnZXQ9XCJfYmxhbmtcIiBocmVmPVwiL3dpa2kvTElCOlBJUFBcIiB0aXRsZT1cIuWAi+S6uuS/oeaBr+S/neitt+adoeS+i1wiPuWAi+S6uuS/oeaBr+S/neitt+adoeS+izwvYT7jgIvjgIo8YSByZWw9XCJub29wZW5lclwiIHRhcmdldD1cIl9ibGFua1wiIGhyZWY9XCIvd2lraS9MSUI6R1BcIiB0aXRsZT1cIuaho+ahiOmmhueroOeoi1wiPuaho+ahiOmmhueroOeoizwvYT7jgIvjgIInLFxuXHRcdH0pLFxuXHRcdEVtcHR5MkZBOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1RoZSAyRkEgdmVyaWZpY2F0aW9uIGNvZGUgY2Fubm90IGJlIGVtcHR5Jyxcblx0XHRcdGphOiAnMkZB6KqN6Ki844Kz44O844OJ44GM5YWl5Yqb44GV44KM44Gm44GE44G+44Gb44KTJyxcblx0XHRcdCd6aC1oYW5zJzogJzJGQemqjOivgeeggeS4jeiDveS4uuepuicsXG5cdFx0XHQnemgtaGFudCc6ICcyRkHpqZforYnnorzkuI3og73niLLnqbonLFxuXHRcdH0pLFxuXHRcdEVtcHR5UGFzc3dvcmQ6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnVGhlIHBhc3N3b3JkIGNhbm5vdCBiZSBlbXB0eScsXG5cdFx0XHRqYTogJ+ODkeOCueODr+ODvOODieOBjOWFpeWKm+OBleOCjOOBpuOBhOOBvuOBm+OCkycsXG5cdFx0XHQnemgtaGFucyc6ICflr4bnoIHkuI3og73kuLrnqbonLFxuXHRcdFx0J3poLWhhbnQnOiAn5a+G56K85LiN6IO954iy56m6Jyxcblx0XHR9KSxcblx0XHRFbXB0eVVzZXJuYW1lT3JQYXNzd29yZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdUaGUgdXNlcm5hbWUgb3IgcGFzc3dvcmQgY2Fubm90IGJlIGVtcHR5Jyxcblx0XHRcdGphOiAn5Yip55So6ICF5ZCN44G+44Gf44Gv44OR44K544Ov44O844OJ44GM5YWl5Yqb44GV44KM44Gm44GE44G+44Gb44KTJyxcblx0XHRcdCd6aC1jbic6ICfnlKjmiLflkI3miJblr4bnoIHkuI3og73kuLrnqbonLFxuXHRcdFx0J3poLWhrJzogJ+eUqOaItuWQjeeoseaIluWvhueivOS4jeiDveeIsuepuicsXG5cdFx0XHQnemgtdHcnOiAn5L2/55So6ICF5ZCN56ix5oiW5a+G56K85LiN6IO954iy56m6Jyxcblx0XHR9KSxcblx0XHQnTmV0d29yayBlcnJvcic6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnTmV0d29yayBlcnJvci4gUmVkaXJlY3RpbmcuLi4nLFxuXHRcdFx0amE6ICfjg43jg4Pjg4jjg6/jg7zjgq/jgqjjg6njg7zjgIHjg6rjg4DjgqTjg6zjgq/jg4jkuK0uLi4nLFxuXHRcdFx0J3poLWhhbnMnOiAn572R57uc5byC5bi444CC6YeN5a6a5ZCR5Lit4oCm4oCmJyxcblx0XHRcdCd6aC1oYW50JzogJ+e2sui3r+eVsOW4uOOAgumHjeaWsOWwjuWQkeS4reKApuKApicsXG5cdFx0fSksXG5cdFx0U2VsZWN0ZWRPck5vdDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdLZWVwIGxvZ2dlZCBpbiBmb3IgNiBtb250aHMgaWYgc2VsZWN0ZWQ7IG90aGVyd2lzZSB1bnRpbCB0aGUgYnJvd3NlciBjbG9zZXMuJyxcblx0XHRcdGphOiAn44OB44Kn44OD44Kv44KS5YWl44KM44KL44Go44Ot44Kw44Kk44Oz54q25oWL44GMNuODtuaciOmWk+S/neaMgeOBleOCjOOAgeWFpeOCjOOBquOBhOWgtOWQiOOBr+ODluODqeOCpuOCtuOCkumWieOBmOOCi+OBvuOBp+S/neaMgeOBleOCjOOBvuOBmeOAgicsXG5cdFx0XHQnemgtaGFucyc6ICfli77pgInliJnkv53mjIHnmbvlvZXnirbmgIE25Liq5pyI77yM5ZCm5YiZ5bCG5Zyo5rWP6KeI5Zmo5YWz6Zet5pe26YCA5Ye655m75b2V44CCJyxcblx0XHRcdCd6aC1oYW50JzogJ+WLvumBuOWImeS/neaMgeeZu+WFpeeLgOaFizblgIvmnIjvvIzlkKbliYflsIflnKjngI/opr3lmajpl5zplonmmYLnmbvlh7rjgIInLFxuXHRcdH0pLFxuXHRcdFRvb0ZyZXF1ZW50OiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1RoZSB1c2VyIGxvZ2luIGlzIHRvbyBmcmVxdWVudCwgcGxlYXNlIHRyeSBhZ2FpbiBpbiBmaXZlIG1pbnV0ZXMnLFxuXHRcdFx0amE6ICfliKnnlKjogIXjgYzpoLvnuYHjgZnjgY7jgovjgZ/jgoHjgIE15YiG5b6M44Gr5YaN6Kmm6KGM44GX44Gm44GP44Gg44GV44GEJyxcblx0XHRcdCd6aC1jbic6ICfnlKjmiLfnmbvlvZXov4fkuo7popHnuYHvvIzor7fkupTliIbpkp/lkI7lho3or5UnLFxuXHRcdFx0J3poLWhrJzogJ+eUqOaItueZu+WFpemBjuaWvOmgu+e5ge+8jOiri+S6lOWIhumQmOW+jOWGjeippicsXG5cdFx0XHQnemgtdHcnOiAn5L2/55So6ICF55m75YWl6L+H5LqO6aKR57mB77yM6K+35LqU5YiG6ZKf5ZCO5YaN6K+VJyxcblx0XHR9KSxcblx0XHQnVW5leHBlY3RlZCBBUEkgcmVzcG9uc2UnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1VuZXhwZWN0ZWQgQVBJIHJlc3BvbnNlOiAkMS4gUmVkaXJlY3RpbmcuLi4nLFxuXHRcdFx0amE6ICfkuojmnJ/jgZvjgaxBUEnjga7lv5znrZTvvJokMeOAgeODquODgOOCpOODrOOCr+ODiOS4rS4uLicsXG5cdFx0XHQnemgtaGFucyc6ICfmhI/lpJbnmoRBUEnlk43lupTvvJokMeOAgumHjeWumuWQkeS4reKApuKApicsXG5cdFx0XHQnemgtaGFudCc6ICfmhI/lpJbnmoRBUEnpn7/mh4nvvJokMeOAgumHjeaWsOWwjuWQkeS4reKApuKApicsXG5cdFx0fSksXG5cdFx0J0xvZ2luIHdpdGggUVEnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0xvZ2luIHdpdGggUVEnLFxuXHRcdFx0amE6ICdRUeOBp+ODreOCsOOCpOODsycsXG5cdFx0XHQnemgtaGFucyc6ICdRUeeZu+W9lScsXG5cdFx0XHQnemgtaGFudCc6ICdRUeeZu+WFpScsXG5cdFx0fSksXG5cdFx0T3I6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnb3InLFxuXHRcdFx0amE6ICfjgb7jgZ/jga8nLFxuXHRcdFx0J3poLWhhbnMnOiAn5oiWJyxcblx0XHRcdCd6aC1oYW50JzogJ+aIlicsXG5cdFx0fSksXG5cdFx0J1FRIGxvZ2luIGRlc2NyaXB0aW9uJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdVc2UgeW91ciBRUSBhY2NvdW50IHRvIGxvZyBpbiBxdWlja2x5LiBZb3Ugd2lsbCBiZSByZWRpcmVjdGVkIHRvIHRoZSBRUSBhdXRob3JpemF0aW9uIHBhZ2UuJyxcblx0XHRcdGphOiAnUVHjgqLjgqvjgqbjg7Pjg4jjgafntKDml6njgY/jg63jgrDjgqTjg7PjgafjgY3jgb7jgZnjgIJRUeiqjeiovOODmuODvOOCuOOBq+ODquODgOOCpOODrOOCr+ODiOOBl+OBvuOBmeOAgicsXG5cdFx0XHQnemgtaGFucyc6ICfkvb/nlKggUVEg6LSm5oi35b+r5o2355m75b2V77yM5Y2z5bCG6Lez6L2s6IezIFFRIOaOiOadg+mhtemdouOAgicsXG5cdFx0XHQnemgtaGFudCc6ICfkvb/nlKggUVEg6LOs5oi25b+r5o2355m75YWl77yM5Y2z5bCH6Lez6L2J6IezIFFRIOaOiOasiumggemdouOAgicsXG5cdFx0fSksXG5cdH07XG59O1xuY29uc3QgaTE4bk1lc3NhZ2VzID0gZ2V0STE4bk1lc3NhZ2VzKCk7XG5cbmNvbnN0IGdldE1lc3NhZ2U6IEdldE1lc3NhZ2VzPHR5cGVvZiBpMThuTWVzc2FnZXM+ID0gKGtleSkgPT4ge1xuXHRyZXR1cm4gaTE4bk1lc3NhZ2VzW2tleV0gfHwga2V5O1xufTtcblxuZXhwb3J0IHtnZXRNZXNzYWdlfTtcbiIsICI8c3ZnIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiB3aWR0aD1cIjEwMFwiIGhlaWdodD1cIjEwMFwiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIj48cGF0aCBmaWxsPVwiY3VycmVudENvbG9yXCIgZD1cIk0yMS4zOTUgMTUuMDM1YTQwIDQwIDAgMCAwLS44MDMtMi4yNjRsLTEuMDc5LTIuNjk1Yy4wMDEtLjAzMi4wMTQtLjU2Mi4wMTQtLjgzNkMxOS41MjYgNC42MzIgMTcuMzUxIDAgMTIgMFM0LjQ3NCA0LjYzMiA0LjQ3NCA5LjI0MWMwIC4yNzQuMDEzLjgwNC4wMTQuODM2bC0xLjA4IDIuNjk1YTM5IDM5IDAgMCAwLS44MDIgMi4yNjRjLTEuMDIxIDMuMjgzLS42OSA0LjY0My0uNDM4IDQuNjczLjU0LjA2NSAyLjEwMy0yLjQ3MiAyLjEwMy0yLjQ3MiAwIDEuNDY5Ljc1NiAzLjM4NyAyLjM5NCA0Ljc3MS0uNjEyLjE4OC0xLjM2My40NzktMS44NDUuODM1LS40MzQuMzItLjM3OS42NDYtLjMwMS43NzguMzQzLjU3OCA1Ljg4My4zNjkgNy40ODIuMTg5IDEuNi4xOCA3LjE0LjM4OSA3LjQ4My0uMTg5LjA3OC0uMTMyLjEzMi0uNDU4LS4zMDEtLjc3OC0uNDgzLS4zNTYtMS4yMzMtLjY0Ni0xLjg0Ni0uODM2IDEuNjM3LTEuMzg0IDIuMzkzLTMuMzAyIDIuMzkzLTQuNzcxIDAgMCAxLjU2MyAyLjUzNyAyLjEwMyAyLjQ3Mi4yNTEtLjAzLjU4MS0xLjM5LS40MzgtNC42NzNcIi8+PC9zdmc+IiwgImltcG9ydCB7YXBpfSBmcm9tICcuLi9hcGknO1xuaW1wb3J0IHtnZXRNZXNzYWdlfSBmcm9tICcuLi9pMThuJztcbmltcG9ydCB7dG9hc3RpZnl9IGZyb20gJ2V4dC5nYWRnZXQuVG9hc3RpZnknO1xuXG5jb25zdCBxdWVyeUxvZ2luVG9rZW4gPSBhc3luYyAoXG5cdHRvYXN0aWZ5SW5zdGFuY2U6IFRvYXN0aWZ5SW5zdGFuY2Vcbik6IFByb21pc2U8e1xuXHRsb2dpblRva2VuOiBzdHJpbmc7XG5cdHRvYXN0aWZ5SW5zdGFuY2U6IFRvYXN0aWZ5SW5zdGFuY2U7XG59PiA9PiB7XG5cdHRvYXN0aWZ5SW5zdGFuY2UuaGlkZVRvYXN0KCk7XG5cdHRvYXN0aWZ5SW5zdGFuY2UgPSB0b2FzdGlmeSh7XG5cdFx0dGV4dDogZ2V0TWVzc2FnZSgnR2V0dGluZyBsb2dpbiB0b2tlbicpLFxuXHR9KTtcblxuXHRjb25zdCBsb2dpblRva2VuOiBzdHJpbmcgPSBhd2FpdCBhcGkuZ2V0VG9rZW4oJ2xvZ2luJyk7XG5cblx0dG9hc3RpZnlJbnN0YW5jZS5oaWRlVG9hc3QoKTtcblx0dG9hc3RpZnlJbnN0YW5jZSA9IHRvYXN0aWZ5KHtcblx0XHR0ZXh0OiBnZXRNZXNzYWdlKCdMb2dpbiB0b2tlbiBnb3QnKSxcblx0XHRkdXJhdGlvbjogLTEsXG5cdH0pO1xuXG5cdHJldHVybiB7XG5cdFx0bG9naW5Ub2tlbixcblx0XHR0b2FzdGlmeUluc3RhbmNlLFxuXHR9O1xufTtcblxuZXhwb3J0IHtxdWVyeUxvZ2luVG9rZW59O1xuIiwgImltcG9ydCB7ZGVsYXl9IGZyb20gJ2V4dC5nYWRnZXQuVXRpbCc7XG5cbmNvbnN0IHJlZGlyZWN0T3JpZ2luTG9naW5QYWdlID0gYXN5bmMgKCk6IFByb21pc2U8dm9pZD4gPT4ge1xuXHRhd2FpdCBkZWxheSgzICogMTAwMCk7XG5cdGxvY2F0aW9uLmhyZWYgPSBtdy51dGlsLmdldFVybCgnU3BlY2lhbDpVc2VybG9naW4nKTtcbn07XG5cbmV4cG9ydCB7cmVkaXJlY3RPcmlnaW5Mb2dpblBhZ2V9O1xuIiwgImltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi4vaTE4bic7XG5pbXBvcnQge3RvYXN0aWZ5fSBmcm9tICdleHQuZ2FkZ2V0LlRvYXN0aWZ5JztcblxuY29uc3Qgc2hvd0Vycm9yID0gKGVycm9yOiB1bmtub3duLCB0b2FzdGlmeUluc3RhbmNlOiBUb2FzdGlmeUluc3RhbmNlKTogdm9pZCA9PiB7XG5cdGNvbnNvbGUuZXJyb3IoJ1tBamF4TG9naW5dIEFqYXggZXJyb3I6JywgZXJyb3IpO1xuXHR0b2FzdGlmeUluc3RhbmNlLmhpZGVUb2FzdCgpO1xuXHR0b2FzdGlmeShcblx0XHR7XG5cdFx0XHR0ZXh0OiBnZXRNZXNzYWdlKCdOZXR3b3JrIGVycm9yJyksXG5cdFx0XHRjbG9zZTogdHJ1ZSxcblx0XHRcdGR1cmF0aW9uOiAtMSxcblx0XHR9LFxuXHRcdCdlcnJvcidcblx0KTtcbn07XG5cbmV4cG9ydCB7c2hvd0Vycm9yfTtcbiIsICJpbXBvcnQgeyBjcmVhdGVWTm9kZSBhcyBfY3JlYXRlVk5vZGUsIHdpdGhLZXlzIGFzIF93aXRoS2V5cywgY3JlYXRlRWxlbWVudFZOb2RlIGFzIF9jcmVhdGVFbGVtZW50Vk5vZGUsIHRvRGlzcGxheVN0cmluZyBhcyBfdG9EaXNwbGF5U3RyaW5nLCBjcmVhdGVUZXh0Vk5vZGUgYXMgX2NyZWF0ZVRleHRWTm9kZSwgd2l0aEN0eCBhcyBfd2l0aEN0eCwgY3JlYXRlQ29tbWVudFZOb2RlIGFzIF9jcmVhdGVDb21tZW50Vk5vZGUsIG9wZW5CbG9jayBhcyBfb3BlbkJsb2NrLCBjcmVhdGVFbGVtZW50QmxvY2sgYXMgX2NyZWF0ZUVsZW1lbnRCbG9jaywgRnJhZ21lbnQgYXMgX0ZyYWdtZW50IH0gZnJvbSBcInZ1ZVwiXG5cbmNvbnN0IF9ob2lzdGVkXzEgPSB7IGNsYXNzOiBcImFqYXgtbG9naW5fX2JvZHlcIiB9XG5jb25zdCBfaG9pc3RlZF8yID0geyBjbGFzczogXCJhamF4LWxvZ2luX19pbnB1dHNcIiB9XG5jb25zdCBfaG9pc3RlZF8zID0geyBjbGFzczogXCJhamF4LWxvZ2luX19mb3Jnb3RcIiB9XG5jb25zdCBfaG9pc3RlZF80ID0gW1wiaHJlZlwiLCBcInRpdGxlXCJdXG5jb25zdCBfaG9pc3RlZF81ID0geyBjbGFzczogXCJhamF4LWxvZ2luX19oZWxwXCIgfVxuY29uc3QgX2hvaXN0ZWRfNiA9IFtcImlubmVySFRNTFwiXVxuY29uc3QgX2hvaXN0ZWRfNyA9IHtcbiAga2V5OiAwLFxuICBjbGFzczogXCJhamF4LWxvZ2luX19xcVwiXG59XG5jb25zdCBfaG9pc3RlZF84ID0geyBjbGFzczogXCJhamF4LWxvZ2luX19vclwiIH1cbmNvbnN0IF9ob2lzdGVkXzkgPSBbXCJ0aXRsZVwiXVxuY29uc3QgX2hvaXN0ZWRfMTAgPSBbXCJzcmNcIl1cbmNvbnN0IF9ob2lzdGVkXzExID0gW1wiaW5uZXJIVE1MXCJdXG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoX2N0eCwgX2NhY2hlLCAkcHJvcHMsICRzZXR1cCwgJGRhdGEsICRvcHRpb25zKSB7XG4gIHJldHVybiAoX29wZW5CbG9jaygpLCBfY3JlYXRlRWxlbWVudEJsb2NrKF9GcmFnbWVudCwgbnVsbCwgW1xuICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhEaWFsb2dcIl0sIHtcbiAgICAgIG9wZW46ICRzZXR1cC5vcGVuLFxuICAgICAgXCJvblVwZGF0ZTpvcGVuXCI6IFtcbiAgICAgICAgX2NhY2hlWzRdIHx8IChfY2FjaGVbNF0gPSAkZXZlbnQgPT4gKCgkc2V0dXAub3BlbikgPSAkZXZlbnQpKSxcbiAgICAgICAgX2NhY2hlWzVdIHx8IChfY2FjaGVbNV0gPSAkZXZlbnQgPT4gKCRldmVudCA9PT0gZmFsc2UgJiYgJHNldHVwLmNhbmNlbCgpKSlcbiAgICAgIF0sXG4gICAgICB0aXRsZTogJHNldHVwLmdldE1lc3NhZ2UoJ0xvZ2luJyksXG4gICAgICBcInVzZS1jbG9zZS1idXR0b25cIjogdHJ1ZSxcbiAgICAgIFwicHJpbWFyeS1hY3Rpb25cIjoge2xhYmVsOiAkc2V0dXAuZ2V0TWVzc2FnZSgnTG9naW4nKSwgYWN0aW9uVHlwZTogJ3Byb2dyZXNzaXZlJ30sXG4gICAgICBcImRlZmF1bHQtYWN0aW9uXCI6IHtsYWJlbDogJHNldHVwLmdldE1lc3NhZ2UoJ0NhbmNlbCcpfSxcbiAgICAgIG9uUHJpbWFyeTogJHNldHVwLmNoZWNrLFxuICAgICAgb25EZWZhdWx0OiAkc2V0dXAuY2FuY2VsXG4gICAgfSwge1xuICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIF9ob2lzdGVkXzEsIFtcbiAgICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIF9ob2lzdGVkXzIsIFtcbiAgICAgICAgICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhUZXh0SW5wdXRcIl0sIHtcbiAgICAgICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLnVzZXJuYW1lLFxuICAgICAgICAgICAgICBcIm9uVXBkYXRlOm1vZGVsVmFsdWVcIjogX2NhY2hlWzBdIHx8IChfY2FjaGVbMF0gPSAkZXZlbnQgPT4gKCgkc2V0dXAudXNlcm5hbWUpID0gJGV2ZW50KSksXG4gICAgICAgICAgICAgIHBsYWNlaG9sZGVyOiAkc2V0dXAuZ2V0TWVzc2FnZSgnVXNlcm5hbWUnKVxuICAgICAgICAgICAgfSwgbnVsbCwgOCAvKiBQUk9QUyAqLywgW1wibW9kZWxWYWx1ZVwiLCBcInBsYWNlaG9sZGVyXCJdKSxcbiAgICAgICAgICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhUZXh0SW5wdXRcIl0sIHtcbiAgICAgICAgICAgICAgbW9kZWxWYWx1ZTogJHNldHVwLnBhc3N3b3JkLFxuICAgICAgICAgICAgICBcIm9uVXBkYXRlOm1vZGVsVmFsdWVcIjogX2NhY2hlWzFdIHx8IChfY2FjaGVbMV0gPSAkZXZlbnQgPT4gKCgkc2V0dXAucGFzc3dvcmQpID0gJGV2ZW50KSksXG4gICAgICAgICAgICAgIFwiaW5wdXQtdHlwZVwiOiBcInBhc3N3b3JkXCIsXG4gICAgICAgICAgICAgIHBsYWNlaG9sZGVyOiAkc2V0dXAuZ2V0TWVzc2FnZSgnUGFzc3dvcmQnKSxcbiAgICAgICAgICAgICAgb25LZXlkb3duOiBfd2l0aEtleXMoJHNldHVwLmNoZWNrLCBbXCJlbnRlclwiXSlcbiAgICAgICAgICAgIH0sIG51bGwsIDggLyogUFJPUFMgKi8sIFtcIm1vZGVsVmFsdWVcIiwgXCJwbGFjZWhvbGRlclwiXSlcbiAgICAgICAgICBdKSxcbiAgICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIF9ob2lzdGVkXzMsIFtcbiAgICAgICAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJhXCIsIHtcbiAgICAgICAgICAgICAgaHJlZjogJHNldHVwLnBhc3N3b3JkUmVzZXRVcmwsXG4gICAgICAgICAgICAgIHRpdGxlOiAkc2V0dXAuZ2V0TWVzc2FnZSgnUmVzZXQgcGFzc3dvcmQnKVxuICAgICAgICAgICAgfSwgX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnRm9yZ290IHBhc3N3b3JkPycpKSwgOSAvKiBURVhULCBQUk9QUyAqLywgX2hvaXN0ZWRfNClcbiAgICAgICAgICBdKSxcbiAgICAgICAgICBfY3JlYXRlVk5vZGUoJHNldHVwW1wiQ2R4Q2hlY2tib3hcIl0sIHtcbiAgICAgICAgICAgIG1vZGVsVmFsdWU6ICRzZXR1cC5rZWVwTG9naW4sXG4gICAgICAgICAgICBcIm9uVXBkYXRlOm1vZGVsVmFsdWVcIjogX2NhY2hlWzJdIHx8IChfY2FjaGVbMl0gPSAkZXZlbnQgPT4gKCgkc2V0dXAua2VlcExvZ2luKSA9ICRldmVudCkpXG4gICAgICAgICAgfSwge1xuICAgICAgICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICAgICAgICBfY3JlYXRlVGV4dFZOb2RlKF90b0Rpc3BsYXlTdHJpbmcoJHNldHVwLmdldE1lc3NhZ2UoJ0tlZXAgbWUgbG9nZ2VkIGluJykpLCAxIC8qIFRFWFQgKi8pXG4gICAgICAgICAgICBdKSxcbiAgICAgICAgICAgIF86IDEgLyogU1RBQkxFICovXG4gICAgICAgICAgfSwgOCAvKiBQUk9QUyAqLywgW1wibW9kZWxWYWx1ZVwiXSksXG4gICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcInBcIiwgX2hvaXN0ZWRfNSwgX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnU2VsZWN0ZWRPck5vdCcpKSwgMSAvKiBURVhUICovKSxcbiAgICAgICAgICBfY3JlYXRlVk5vZGUoJHNldHVwW1wiQ2R4Q2hlY2tib3hcIl0sIHtcbiAgICAgICAgICAgIG1vZGVsVmFsdWU6ICRzZXR1cC5hZ3JlZVRvcyxcbiAgICAgICAgICAgIFwib25VcGRhdGU6bW9kZWxWYWx1ZVwiOiBfY2FjaGVbM10gfHwgKF9jYWNoZVszXSA9ICRldmVudCA9PiAoKCRzZXR1cC5hZ3JlZVRvcykgPSAkZXZlbnQpKVxuICAgICAgICAgIH0sIHtcbiAgICAgICAgICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgICAgICAgICAgX2NyZWF0ZVRleHRWTm9kZShfdG9EaXNwbGF5U3RyaW5nKCRzZXR1cC5nZXRNZXNzYWdlKCdJIGFncmVlIHdpdGggdGhlIHJlbGV2YW50IHRlcm1zJykpLCAxIC8qIFRFWFQgKi8pXG4gICAgICAgICAgICBdKSxcbiAgICAgICAgICAgIF86IDEgLyogU1RBQkxFICovXG4gICAgICAgICAgfSwgOCAvKiBQUk9QUyAqLywgW1wibW9kZWxWYWx1ZVwiXSksXG4gICAgICAgICAgX2NyZWF0ZUNvbW1lbnRWTm9kZShcIiBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgdnVlL25vLXYtaHRtbCBcIiksXG4gICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcInNwYW5cIiwge1xuICAgICAgICAgICAgY2xhc3M6IFwiYWpheC1sb2dpbl9fdG9zXCIsXG4gICAgICAgICAgICBpbm5lckhUTUw6ICRzZXR1cC5odG1sVG9zTGFiZWxcbiAgICAgICAgICB9LCBudWxsLCA4IC8qIFBST1BTICovLCBfaG9pc3RlZF82KSxcbiAgICAgICAgICAoJHNldHVwLmhhc1FxQ29ubmVjdClcbiAgICAgICAgICAgID8gKF9vcGVuQmxvY2soKSwgX2NyZWF0ZUVsZW1lbnRCbG9jayhcImRpdlwiLCBfaG9pc3RlZF83LCBbXG4gICAgICAgICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcInNwYW5cIiwgX2hvaXN0ZWRfOCwgX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnT3InKSksIDEgLyogVEVYVCAqLyksXG4gICAgICAgICAgICAgICAgX2NyZWF0ZUVsZW1lbnRWTm9kZShcImFcIiwge1xuICAgICAgICAgICAgICAgICAgaHJlZjogJHNldHVwLnFxTG9naW5VcmwsXG4gICAgICAgICAgICAgICAgICB0aXRsZTogJHNldHVwLmdldE1lc3NhZ2UoJ1FRIGxvZ2luIGRlc2NyaXB0aW9uJyksXG4gICAgICAgICAgICAgICAgICBjbGFzczogXCJhamF4LWxvZ2luX19xcS1idXR0b25cIixcbiAgICAgICAgICAgICAgICAgIG9uQ2xpY2s6ICRzZXR1cC5vblFxQ2xpY2tcbiAgICAgICAgICAgICAgICB9LCBbXG4gICAgICAgICAgICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiaW1nXCIsIHtcbiAgICAgICAgICAgICAgICAgICAgc3JjOiAkc2V0dXAucXFJY29uRGF0YVVybCxcbiAgICAgICAgICAgICAgICAgICAgYWx0OiBcIlFRXCIsXG4gICAgICAgICAgICAgICAgICAgIHdpZHRoOiBcIjIwXCIsXG4gICAgICAgICAgICAgICAgICAgIGhlaWdodDogXCIyMFwiXG4gICAgICAgICAgICAgICAgICB9LCBudWxsLCA4IC8qIFBST1BTICovLCBfaG9pc3RlZF8xMCksXG4gICAgICAgICAgICAgICAgICBfY3JlYXRlVGV4dFZOb2RlKFwiIFwiICsgX3RvRGlzcGxheVN0cmluZygkc2V0dXAuZ2V0TWVzc2FnZSgnTG9naW4gd2l0aCBRUScpKSwgMSAvKiBURVhUICovKVxuICAgICAgICAgICAgICAgIF0sIDggLyogUFJPUFMgKi8sIF9ob2lzdGVkXzkpXG4gICAgICAgICAgICAgIF0pKVxuICAgICAgICAgICAgOiBfY3JlYXRlQ29tbWVudFZOb2RlKFwidi1pZlwiLCB0cnVlKVxuICAgICAgICBdKVxuICAgICAgXSksXG4gICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgIH0sIDggLyogUFJPUFMgKi8sIFtcIm9wZW5cIiwgXCJ0aXRsZVwiLCBcInByaW1hcnktYWN0aW9uXCIsIFwiZGVmYXVsdC1hY3Rpb25cIl0pLFxuICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhEaWFsb2dcIl0sIHtcbiAgICAgIG9wZW46ICRzZXR1cC5jb25maXJtT3BlbixcbiAgICAgIFwib25VcGRhdGU6b3BlblwiOiBbXG4gICAgICAgIF9jYWNoZVs2XSB8fCAoX2NhY2hlWzZdID0gJGV2ZW50ID0+ICgoJHNldHVwLmNvbmZpcm1PcGVuKSA9ICRldmVudCkpLFxuICAgICAgICBfY2FjaGVbN10gfHwgKF9jYWNoZVs3XSA9ICRldmVudCA9PiAoJGV2ZW50ID09PSBmYWxzZSAmJiAkc2V0dXAuY2FuY2VsQ29uZmlybSgpKSlcbiAgICAgIF0sXG4gICAgICB0aXRsZTogJHNldHVwLmdldE1lc3NhZ2UoJ0xvZ2luJyksXG4gICAgICBcImhpZGUtdGl0bGVcIjogdHJ1ZSxcbiAgICAgIFwidXNlLWNsb3NlLWJ1dHRvblwiOiB0cnVlLFxuICAgICAgXCJwcmltYXJ5LWFjdGlvblwiOiB7bGFiZWw6ICRzZXR1cC5nZXRNZXNzYWdlKCdJIGFncmVlJyksIGFjdGlvblR5cGU6ICdwcm9ncmVzc2l2ZSd9LFxuICAgICAgXCJkZWZhdWx0LWFjdGlvblwiOiB7bGFiZWw6ICRzZXR1cC5nZXRNZXNzYWdlKCdDYW5jZWwnKX0sXG4gICAgICBvblByaW1hcnk6ICRzZXR1cC5hY2NlcHRDb25maXJtLFxuICAgICAgb25EZWZhdWx0OiAkc2V0dXAuY2FuY2VsQ29uZmlybVxuICAgIH0sIHtcbiAgICAgIGRlZmF1bHQ6IF93aXRoQ3R4KCgpID0+IFtcbiAgICAgICAgX2NyZWF0ZUNvbW1lbnRWTm9kZShcIiBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgdnVlL25vLXYtaHRtbCBcIiksXG4gICAgICAgIF9jcmVhdGVFbGVtZW50Vk5vZGUoXCJzcGFuXCIsIHsgaW5uZXJIVE1MOiAkc2V0dXAuaHRtbERvdWJsZUNoZWNrIH0sIG51bGwsIDggLyogUFJPUFMgKi8sIF9ob2lzdGVkXzExKVxuICAgICAgXSksXG4gICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgIH0sIDggLyogUFJPUFMgKi8sIFtcIm9wZW5cIiwgXCJ0aXRsZVwiLCBcInByaW1hcnktYWN0aW9uXCIsIFwiZGVmYXVsdC1hY3Rpb25cIl0pLFxuICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhEaWFsb2dcIl0sIHtcbiAgICAgIG9wZW46ICRzZXR1cC5wcm9tcHRPcGVuLFxuICAgICAgXCJvblVwZGF0ZTpvcGVuXCI6IFtcbiAgICAgICAgX2NhY2hlWzEwXSB8fCAoX2NhY2hlWzEwXSA9ICRldmVudCA9PiAoKCRzZXR1cC5wcm9tcHRPcGVuKSA9ICRldmVudCkpLFxuICAgICAgICBfY2FjaGVbMTFdIHx8IChfY2FjaGVbMTFdID0gJGV2ZW50ID0+ICgkZXZlbnQgPT09IGZhbHNlICYmICRzZXR1cC5zZXR0bGVQcm9tcHQobnVsbCkpKVxuICAgICAgXSxcbiAgICAgIHRpdGxlOiAkc2V0dXAucHJvbXB0SXNSZXR5cGUgPyAkc2V0dXAuZ2V0TWVzc2FnZSgnRW50ZXIgcGFzc3dvcmQnKSA6ICRzZXR1cC5nZXRNZXNzYWdlKCdFbnRlciAyRkEgdmVyaWZpY2F0aW9uIGNvZGUnKSxcbiAgICAgIFwidXNlLWNsb3NlLWJ1dHRvblwiOiB0cnVlXG4gICAgfSwge1xuICAgICAgZGVmYXVsdDogX3dpdGhDdHgoKCkgPT4gW1xuICAgICAgICBfY3JlYXRlRWxlbWVudFZOb2RlKFwiZGl2XCIsIHtcbiAgICAgICAgICByZWY6IFwicHJvbXB0Qm94XCIsXG4gICAgICAgICAgb25LZXlkb3duOiBfY2FjaGVbOV0gfHwgKF9jYWNoZVs5XSA9IF93aXRoS2V5cygkZXZlbnQgPT4gKCRzZXR1cC5zZXR0bGVQcm9tcHQoJHNldHVwLnByb21wdFZhbHVlKSksIFtcImVudGVyXCJdKSlcbiAgICAgICAgfSwgW1xuICAgICAgICAgIF9jcmVhdGVWTm9kZSgkc2V0dXBbXCJDZHhUZXh0SW5wdXRcIl0sIHtcbiAgICAgICAgICAgIG1vZGVsVmFsdWU6ICRzZXR1cC5wcm9tcHRWYWx1ZSxcbiAgICAgICAgICAgIFwib25VcGRhdGU6bW9kZWxWYWx1ZVwiOiBfY2FjaGVbOF0gfHwgKF9jYWNoZVs4XSA9ICRldmVudCA9PiAoKCRzZXR1cC5wcm9tcHRWYWx1ZSkgPSAkZXZlbnQpKSxcbiAgICAgICAgICAgIHBsYWNlaG9sZGVyOiAkc2V0dXAucHJvbXB0SXNSZXR5cGUgPyAkc2V0dXAuZ2V0TWVzc2FnZSgnTmV3IHBhc3N3b3JkJykgOiAkc2V0dXAuZ2V0TWVzc2FnZSgnNi1kaWdpdCBudW1iZXInKVxuICAgICAgICAgIH0sIG51bGwsIDggLyogUFJPUFMgKi8sIFtcIm1vZGVsVmFsdWVcIiwgXCJwbGFjZWhvbGRlclwiXSlcbiAgICAgICAgXSwgNTQ0IC8qIE5FRURfSFlEUkFUSU9OLCBORUVEX1BBVENIICovKVxuICAgICAgXSksXG4gICAgICBfOiAxIC8qIFNUQUJMRSAqL1xuICAgIH0sIDggLyogUFJPUFMgKi8sIFtcIm9wZW5cIiwgXCJ0aXRsZVwiXSlcbiAgXSwgNjQgLyogU1RBQkxFX0ZSQUdNRU5UICovKSlcbn0iLCAiaW1wb3J0IHNjcmlwdCBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcQWpheExvZ2luXFxcXEFwcC52dWU/dHlwZT1zY3JpcHRcIjtpbXBvcnQgXCJFOlxcXFxnaFJlcG9cXFxcWXNBcmNoaXZlcy1HYWRnZXRzXFxcXHNyY1xcXFxBamF4TG9naW5cXFxcQXBwLnZ1ZT90eXBlPXN0eWxlJmluZGV4PTBcIjtpbXBvcnQgeyByZW5kZXIgfSBmcm9tIFwiRTpcXFxcZ2hSZXBvXFxcXFlzQXJjaGl2ZXMtR2FkZ2V0c1xcXFxzcmNcXFxcQWpheExvZ2luXFxcXEFwcC52dWU/dHlwZT10ZW1wbGF0ZVwiOyBzY3JpcHQucmVuZGVyID0gcmVuZGVyO3NjcmlwdC5fX2ZpbGUgPSBcInNyY1xcXFxBamF4TG9naW5cXFxcQXBwLnZ1ZVwiO3NjcmlwdC5fX3Njb3BlSWQgPSBcImRhdGEtdi1kY2ZlZTZmMFwiO2V4cG9ydCBkZWZhdWx0IHNjcmlwdDsiXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0MsSUFBQUEsdUJBQXdCO0FBQ3hCLElBQUFDLFVBQVc7O0FDRFosSUFBQUMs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bXBvcnRfZXh0X2dhZGdldDkiLCAicmVxdWlyZSIsICJpbXBvcnRfZXh0X2dhZGdldCIsICJhZGRMaXN0ZW5lciIsICIkZWxlbWVudCIsICJldmVudExpc3RlbmVyIiwgIm9uIiwgImZpbHRlckFsdGVyZWRDbGlja3MiLCAiaW1wb3J0X3Z1ZTQiLCAiaW1wb3J0X2NvZGV4IiwgImltcG9ydF9leHRfZ2FkZ2V0MiIsICJhcGkiLCAiaW5pdE13QXBpIiwgImNvbmNhdCIsICJpbXBvcnRfdnVlMiIsICJpbXBvcnRfZXh0X2dhZGdldDciLCAiaW1wb3J0X2V4dF9nYWRnZXQzIiwgImdldEkxOG5NZXNzYWdlcyIsICJsb2NhbGl6ZSIsICJlbiIsICJqYSIsICJDYW5jZWwiLCAiemgiLCAiTG9naW4iLCAiUGFzc3dvcmQiLCAiVXNlcm5hbWUiLCAiQWdyZWVkT3JOb3QiLCAiRG91YmxlQ2hlY2tBZ3JlZWRPck5vdCIsICJFbXB0eTJGQSIsICJFbXB0eVBhc3N3b3JkIiwgIkVtcHR5VXNlcm5hbWVPclBhc3N3b3JkIiwgIlNlbGVjdGVkT3JOb3QiLCAiVG9vRnJlcXVlbnQiLCAiT3IiLCAiaTE4bk1lc3NhZ2VzIiwgImdldE1lc3NhZ2UiLCAia2V5IiwgIlNpbXBsZUljb25zUXFfZGVmYXVsdCIsICJpbXBvcnRfZXh0X2dhZGdldDQiLCAicXVlcnlMb2dpblRva2VuIiwgIl9yZWYiLCAiX2FzeW5jVG9HZW5lcmF0b3IiLCAidG9hc3RpZnlJbnN0YW5jZSIsICJoaWRlVG9hc3QiLCAidG9hc3RpZnkiLCAidGV4dCIsICJsb2dpblRva2VuIiwgImdldFRva2VuIiwgImR1cmF0aW9uIiwgIl94IiwgImFwcGx5IiwgImFyZ3VtZW50cyIsICJpbXBvcnRfZXh0X2dhZGdldDUiLCAicmVkaXJlY3RPcmlnaW5Mb2dpblBhZ2UiLCAiX3JlZjIiLCAiZGVsYXkiLCAibG9jYXRpb24iLCAiaHJlZiIsICJtdyIsICJ1dGlsIiwgImdldFVybCIsICJpbXBvcnRfZXh0X2dhZGdldDYiLCAic2hvd0Vycm9yIiwgImVycm9yIiwgImNvbnNvbGUiLCAiY2xvc2UiLCAiaW1wb3J0X2V4dF9nYWRnZXQ4IiwgInByb3BzIiwgIl9fcHJvcHMiLCAiaW5pdGlhbFRvYXN0aWZ5SW5zdGFuY2UiLCAib3BlbiIsICJyZWYiLCAiY29uZmlybU9wZW4iLCAicHJvbXB0T3BlbiIsICJwcm9tcHRJc1JldHlwZSIsICJwcm9tcHRWYWx1ZSIsICJwcm9tcHRCb3giLCAidXNlcm5hbWUiLCAicGFzc3dvcmQiLCAiYWdyZWVUb3MiLCAiaW5pdGlhbEFncmVlVG9zIiwgImtlZXBMb2dpbiIsICJoYXNRcUNvbm5lY3QiLCAiQm9vbGVhbiIsICJjb25maWciLCAiZ2V0IiwgInBhc3N3b3JkUmVzZXRVcmwiLCAicXFMb2dpblVybCIsICJlbmNvZGVVUklDb21wb25lbnQiLCAicXFJY29uRGF0YVVybCIsICJnZW5lcmF0ZVN2Z0RhdGFVcmwiLCAiaHRtbFRvc0xhYmVsIiwgImh0bWxEb3VibGVDaGVjayIsICJwcm9tcHRSZXNvbHZlIiwgInByb21wdCIsICJyZXR5cGVQYXNzd29yZCIsICJQcm9taXNlIiwgInJlc29sdmUiLCAidmFsdWUiLCAic2V0dGxlUHJvbXB0IiwgIndhdGNoIiwgIl9yZWYzIiwgImlzT3BlbiIsICJfcHJvbXB0Qm94JHZhbHVlIiwgIm5leHRUaWNrIiwgInF1ZXJ5U2VsZWN0b3IiLCAiZm9jdXMiLCAiX3gyIiwgImNsb3NlQWxsIiwgIm9uQ2xvc2UiLCAiY2FuY2VsIiwgInJlb3BlbkxvZ2luIiwgImlzQWdyZWVUb3MiLCAiaXNGaWxsIiwgInRyaW0iLCAibG9naW4iLCAiX3JlZjQiLCAibG9naW5Db250aW51ZSIsICJfcmVzcG9uc2UkY2xpZW50bG9naW4iLCAiX3Jlc3BvbnNlJGNsaWVudGxvZ2luMiIsICJwYXJhbXMiLCAiYWN0aW9uIiwgImZvcm1hdCIsICJmb3JtYXR2ZXJzaW9uIiwgImxvZ2ludG9rZW4iLCAibG9naW5yZXR1cm51cmwiLCAicmVtZW1iZXJNZSIsICJsb2dpbmNvbnRpbnVlIiwgInJldHlwZSIsICJPQVRIVG9rZW4iLCAicmVzcG9uc2UiLCAicG9zdCIsICJzdGF0dXMiLCAicmVsb2FkIiwgIm1lc3NhZ2Vjb2RlIiwgInJlcGxhY2UiLCAiY2hlY2siLCAiYWNjZXB0Q29uZmlybSIsICJjYW5jZWxDb25maXJtIiwgIm9uUXFDbGljayIsICJldmVudCIsICJwcmV2ZW50RGVmYXVsdCIsICJpbXBvcnRfdnVlMyIsICJfaG9pc3RlZF8xIiwgImNsYXNzIiwgIl9ob2lzdGVkXzIiLCAiX2hvaXN0ZWRfMyIsICJfaG9pc3RlZF80IiwgIl9ob2lzdGVkXzUiLCAiX2hvaXN0ZWRfNiIsICJfaG9pc3RlZF83IiwgIl9ob2lzdGVkXzgiLCAiX2hvaXN0ZWRfOSIsICJfaG9pc3RlZF8xMCIsICJfaG9pc3RlZF8xMSIsICJyZW5kZXIiLCAiX2N0eCIsICJfY2FjaGUiLCAiJHByb3BzIiwgIiRzZXR1cCIsICIkZGF0YSIsICIkb3B0aW9ucyIsICJvcGVuQmxvY2siLCAiY3JlYXRlRWxlbWVudEJsb2NrIiwgIkZyYWdtZW50IiwgImNyZWF0ZVZOb2RlIiwgIiRldmVudCIsICJ0aXRsZSIsICJsYWJlbCIsICJhY3Rpb25UeXBlIiwgIm9uUHJpbWFyeSIsICJvbkRlZmF1bHQiLCAiZGVmYXVsdCIsICJ3aXRoQ3R4IiwgImNyZWF0ZUVsZW1lbnRWTm9kZSIsICJtb2RlbFZhbHVlIiwgInBsYWNlaG9sZGVyIiwgIm9uS2V5ZG93biIsICJ3aXRoS2V5cyIsICJ0b0Rpc3BsYXlTdHJpbmciLCAiY3JlYXRlVGV4dFZOb2RlIiwgIl8iLCAiY3JlYXRlQ29tbWVudFZOb2RlIiwgImlubmVySFRNTCIsICJvbkNsaWNrIiwgInNyYyIsICJhbHQiLCAid2lkdGgiLCAiaGVpZ2h0IiwgIkFwcF9kZWZhdWx0IiwgIl9fZmlsZSIsICJfX3Njb3BlSWQiLCAiQXBwX2RlZmF1bHQyIiwgImFwcCIsICJyb290IiwgImFqYXhMb2dpbiIsICJ1bm1vdW50IiwgInJlbW92ZSIsICJkb2N1bWVudCIsICJjcmVhdGVFbGVtZW50IiwgImJvZHkiLCAiYXBwZW5kIiwgImNyZWF0ZUFwcCIsICJtb3VudCIsICJnZXRCb2R5IiwgInRoZW4iLCAiaW5pdEF1dG9Mb2dpbiIsICIkYm9keSIsICJ3Z1VzZXJOYW1lIiwgIiRsb2dpbkVsZW1lbnQiLCAiZmluZCIsICJsZW5ndGgiLCAiZmFrZVRvYXN0aWZ5SW5zdGFuY2UiLCAiY2hlY2tBMTF5Q29uZmlybUtleSJdCn0K
