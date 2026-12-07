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

