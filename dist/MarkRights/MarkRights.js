/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-MarkRights.js}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/MarkRights}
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

// dist/MarkRights/MarkRights.js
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
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all) __defProp(target, name, {
    get: all[name],
    enumerable: true
  });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    var _iterator = _createForOfIteratorHelper(__getOwnPropNames(from)), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        let key = _step.value;
        if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
          get: () => from[key],
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", {
  value: true
}), mod);
//! src/MarkRights/MarkRights.ts
var MarkRights_exports = {};
__export(MarkRights_exports, {
  getLocalUserGroups: () => getLocalUserGroups,
  queryUserGroups: () => queryUserGroups
});
module.exports = __toCommonJS(MarkRights_exports);
//! src/MarkRights/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    webmaster: (0, import_ext_gadget.localize)({
      en: "Webmaster",
      "zh-hans": "站长",
      "zh-hant": "站長"
    }),
    responsibleoperator: (0, import_ext_gadget.localize)({
      en: "Responsible Operator",
      "zh-hans": "责任运营",
      "zh-hant": "責任運營"
    }),
    steward: (0, import_ext_gadget.localize)({
      en: "Steward",
      "zh-hans": "档案理事员",
      "zh-hant": "檔案理事員"
    }),
    "honorary-maintainer": (0, import_ext_gadget.localize)({
      en: "Honorary Maintainer",
      "zh-hans": "荣誉维护员",
      "zh-hant": "榮譽維護員"
    }),
    checkuser: (0, import_ext_gadget.localize)({
      en: "CheckUser",
      "zh-hans": "用户查核",
      "zh-hant": "用戶查核"
    }),
    suppress: (0, import_ext_gadget.localize)({
      en: "Oversighter",
      "zh-hans": "监督员",
      "zh-hant": "監督員"
    }),
    sysop: (0, import_ext_gadget.localize)({
      en: "SysOp",
      "zh-hans": "管理员",
      "zh-hant": "管理員"
    }),
    "interface-admin": (0, import_ext_gadget.localize)({
      en: "Interface Administrator",
      "zh-hans": "界面管理员",
      "zh-hant": "介面管理員"
    }),
    templateeditor: (0, import_ext_gadget.localize)({
      en: "Template Editor",
      "zh-hans": "模板编辑员",
      "zh-hant": "模板編輯員"
    }),
    importer: (0, import_ext_gadget.localize)({
      en: "Importer",
      "zh-hans": "导入者",
      "zh-hant": "匯入者"
    }),
    patroller: (0, import_ext_gadget.localize)({
      en: "Patroller",
      "zh-hans": "巡查员",
      "zh-hant": "巡查員"
    }),
    autopatrolled: (0, import_ext_gadget.localize)({
      en: "Good Editor",
      "zh-hans": "优秀编辑者",
      "zh-hant": "優秀編輯者"
    }),
    eventsponsor: (0, import_ext_gadget.localize)({
      en: "Event Sponsor",
      "zh-hans": "活动组织者",
      "zh-hant": "活動組織者"
    }),
    "massmessage-sender": (0, import_ext_gadget.localize)({
      en: "MassMessage sender",
      "zh-hans": "大量消息发送者",
      "zh-hant": "大量訊息傳送者"
    }),
    confirmed: (0, import_ext_gadget.localize)({
      en: "Confirmed user",
      "zh-hans": "确认用户",
      "zh-hant": "確認用戶"
    }),
    autoconfirmed: (0, import_ext_gadget.localize)({
      en: "Auto-confirmed user",
      "zh-hans": "自动确认用户",
      "zh-hant": "自動確認用戶"
    }),
    bot: (0, import_ext_gadget.localize)({
      en: "Bot",
      "zh-hans": "机器人",
      "zh-hant": "機械人"
    }),
    flood: (0, import_ext_gadget.localize)({
      en: "Flooder",
      "zh-hans": "机器用户",
      "zh-hant": "機械用戶"
    }),
    "rnrsverify-exempt": (0, import_ext_gadget.localize)({
      en: "Exempted from real-name verification",
      "zh-hans": "实名制验证豁免",
      "zh-hant": "實名制驗證豁免"
    }),
    "ipblock-exempt": (0, import_ext_gadget.localize)({
      en: "Exempted from IP blocks",
      "zh-hans": "IP封禁豁免",
      "zh-hant": "IP封鎖豁免"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/MarkRights/modules/util/appendUserRightsMark.ts
var import_ext_gadget2 = require("ext.gadget.Util");
var supContainerCache = /* @__PURE__ */ new WeakMap();
var getSupContainer = ($element, user) => {
  var _element$closest, _supContainerCache$ge, _cached$;
  const element = $element[0];
  if (!element) {
    return null;
  }
  const container = (_element$closest = element.closest("li")) !== null && _element$closest !== void 0 ? _element$closest : element.parentElement;
  if (!container) {
    return null;
  }
  const cached = (_supContainerCache$ge = supContainerCache.get(container)) === null || _supContainerCache$ge === void 0 ? void 0 : _supContainerCache$ge.get(user);
  return cached !== null && cached !== void 0 && (_cached$ = cached[0]) !== null && _cached$ !== void 0 && _cached$.isConnected ? cached : null;
};
var appendUserRightsMark = (userLinks, userGroups) => {
  for (var _i = 0, _Object$entries = Object.entries(userGroups); _i < _Object$entries.length; _i++) {
    const [user, groups] = _Object$entries[_i];
    const groupsToMark = (0, import_ext_gadget2.uniqueArray)(groups);
    const $elements = userLinks[user];
    if (!groupsToMark.length || !($elements !== null && $elements !== void 0 && $elements.length)) {
      continue;
    }
    var _iterator2 = _createForOfIteratorHelper($elements), _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
        const $element = _step2.value;
        let $sups = getSupContainer($element, user);
        const groupsToAdd = groupsToMark.filter((group) => {
          const className = "gadgets-markrights__".concat(group);
          const deprecatedClassName = "gadgets-markrights-".concat(group);
          const $supsOfGroup = $sups === null || $sups === void 0 ? void 0 : $sups.children("sup");
          if (!$supsOfGroup) {
            return true;
          }
          return !$supsOfGroup.hasClass(className) && !$supsOfGroup.hasClass(deprecatedClassName);
        });
        if (!groupsToAdd.length) {
          continue;
        }
        if (!$sups) {
          var _element$closest2;
          const element = $element[0];
          $sups = $("<span>").addClass("gadgets-markrights").attr("data-user", user);
          $element.after($sups);
          const container = element ? (_element$closest2 = element.closest("li")) !== null && _element$closest2 !== void 0 ? _element$closest2 : element.parentElement : null;
          if (container) {
            var _supContainerCache$ge2;
            const containers = (_supContainerCache$ge2 = supContainerCache.get(container)) !== null && _supContainerCache$ge2 !== void 0 ? _supContainerCache$ge2 : /* @__PURE__ */ new Map();
            containers.set(user, $sups);
            supContainerCache.set(container, containers);
          }
        }
        var _iterator3 = _createForOfIteratorHelper(groupsToAdd), _step3;
        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
            const group = _step3.value;
            $sups.append(
              // The following classes are used here:
              // * see ../types.d.ts
              // * for more information
              $("<sup>").addClass("gadgets-markrights__".concat(group)).addClass("gadgets-markrights-".concat(group)).attr({
                "aria-label": getMessage(group),
                title: getMessage(group)
              })
            );
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
  }
};
//! src/MarkRights/modules/util/generateUserLinks.ts
var generateUserLinks = ($content) => {
  const userLinks = {};
  const $elements = $content.find("a.mw-userlink:not(.mw-anonuserlink)");
  var _iterator4 = _createForOfIteratorHelper($elements), _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done; ) {
      var _element$nextElementS, _element$textContent, _userLinks$user;
      const element = _step4.value;
      if ((_element$nextElementS = element.nextElementSibling) !== null && _element$nextElementS !== void 0 && _element$nextElementS.classList.contains("gadgets-markrights")) {
        continue;
      }
      const user = (_element$textContent = element.textContent) === null || _element$textContent === void 0 ? void 0 : _element$textContent.toString();
      if (!user) {
        continue;
      }
      if (mw.util.isIPv4Address(user) || mw.util.isIPv6Address(user)) {
        continue;
      }
      const $element = $(element);
      (_userLinks$user = userLinks[user]) !== null && _userLinks$user !== void 0 ? _userLinks$user : userLinks[user] = [];
      userLinks[user][userLinks[user].length] = $element;
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  return userLinks;
};
//! src/MarkRights/options.json
var storageKeyLocal = "ext.gadget.MarkRights_local-";
var version = 2.1;
//! src/MarkRights/modules/util/api.ts
var import_ext_gadget3 = require("ext.gadget.Util");
var api = (0, import_ext_gadget3.initMwApi)("MarkRights/".concat(version));
//! src/MarkRights/modules/util/getUserGroups.ts
var queryUserGroups = /* @__PURE__ */ (function() {
  var _ref = _asyncToGenerator(function* (ususers) {
    const params = {
      ususers,
      action: "query",
      format: "json",
      formatversion: "2",
      list: "users",
      usprop: "groups",
      smaxage: 600,
      maxage: 600
    };
    const response = yield api.get(params);
    return response;
  });
  return function queryUserGroups2(_x) {
    return _ref.apply(this, arguments);
  };
})();
var getLocalUserGroups = /* @__PURE__ */ (function() {
  var _ref2 = _asyncToGenerator(function* (ususers) {
    const userGroups = {};
    ususers = ususers.filter((username) => {
      if (mw.storage.getObject(storageKeyLocal + username)) {
        userGroups[username] = mw.storage.getObject(storageKeyLocal + username);
      }
      return !Object.keys(userGroups).includes(username);
    });
    try {
      if (ususers.length === 0) {
        return userGroups;
      }
      const response = yield queryUserGroups(ususers);
      const {
        users: queryUsers
      } = response["query"];
      var _iterator5 = _createForOfIteratorHelper(queryUsers), _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
          var _userGroups$name;
          const user = _step5.value;
          if (!(user !== null && user !== void 0 && user.name) || !(user !== null && user !== void 0 && user.groups)) {
            continue;
          }
          const {
            name,
            groups,
            implicitgroups
          } = user;
          (_userGroups$name = userGroups[name]) !== null && _userGroups$name !== void 0 ? _userGroups$name : userGroups[name] = [];
          userGroups[name] = [...userGroups[name], ...groups.filter((element) => {
            return element !== "*";
          }), ...(implicitgroups || []).filter((element) => {
            return element !== "*";
          })];
          mw.storage.setObject(storageKeyLocal + name, userGroups[name], 60 * 60);
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
    } catch (error) {
      console.error("[MarkRights] Ajax error:", error);
    }
    return userGroups;
  });
  return function getLocalUserGroups2(_x2) {
    return _ref2.apply(this, arguments);
  };
})();
//! src/MarkRights/modules/core.ts
var markUserRights = ($content) => {
  const userLinks = generateUserLinks($content);
  const users = Object.keys(userLinks);
  if (!users.length) {
    return;
  }
  const promises = [];
  while (users.length) {
    const ususers = users.splice(0, 25).filter((element) => {
      return !(mw.util.isIPv4Address(element) || mw.util.isIPv6Address(element));
    });
    if (!ususers.length) {
      continue;
    }
    promises[promises.length] = /* @__PURE__ */ _asyncToGenerator(function* () {
      let userGroups = {};
      try {
        userGroups = yield getLocalUserGroups(ususers);
      } catch (error) {
        console.error("[MarkRights] Ajax error:", error);
      }
      const batchUserLinks = {};
      var _iterator6 = _createForOfIteratorHelper(ususers), _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done; ) {
          const username = _step6.value;
          if (userLinks[username]) {
            batchUserLinks[username] = userLinks[username];
          }
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      appendUserRightsMark(batchUserLinks, userGroups);
    });
  }
  void _asyncToGenerator(function* () {
    for (var _i2 = 0, _promises = promises; _i2 < _promises.length; _i2++) {
      const promise = _promises[_i2];
      try {
        yield promise();
      } catch {
      }
    }
  })();
};
//! src/MarkRights/MarkRights.ts
mw.hook("wikipage.content").add(function markRights($content) {
  if ($content.attr("id") === "mw-content-text" || $content.hasClass("mw-changeslist")) {
    void markUserRights($content);
  }
});

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL01hcmtSaWdodHMvTWFya1JpZ2h0cy50cyIsICJzcmMvTWFya1JpZ2h0cy9tb2R1bGVzL2kxOG4udHMiLCAic3JjL01hcmtSaWdodHMvbW9kdWxlcy91dGlsL2FwcGVuZFVzZXJSaWdodHNNYXJrLnRzIiwgInNyYy9NYXJrUmlnaHRzL21vZHVsZXMvdXRpbC9nZW5lcmF0ZVVzZXJMaW5rcy50cyIsICJzcmMvTWFya1JpZ2h0cy9vcHRpb25zLmpzb24iLCAic3JjL01hcmtSaWdodHMvbW9kdWxlcy91dGlsL2FwaS50cyIsICJzcmMvTWFya1JpZ2h0cy9tb2R1bGVzL3V0aWwvZ2V0VXNlckdyb3Vwcy50cyIsICJzcmMvTWFya1JpZ2h0cy9tb2R1bGVzL2NvcmUudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIi8qKlxuICogQGRlc2NyaXB0aW9uIOWcqOacgOi/keS/ruaUueOAgeebkeinhuWIl+ihqOOAgeadoeebruWOhuWPsuiusOW9leetieS9jee9ruS7peeJueauiuagvOW8j+aYvuekuuacieeJueauiuadg+mZkOeahOeUqOaIt1xuICovXG5pbXBvcnQge21hcmtVc2VyUmlnaHRzfSBmcm9tICcuL21vZHVsZXMvY29yZSc7XG5cbm13Lmhvb2soJ3dpa2lwYWdlLmNvbnRlbnQnKS5hZGQoZnVuY3Rpb24gbWFya1JpZ2h0cygkY29udGVudCk6IHZvaWQge1xuXHRpZiAoJGNvbnRlbnQuYXR0cignaWQnKSA9PT0gJ213LWNvbnRlbnQtdGV4dCcgfHwgJGNvbnRlbnQuaGFzQ2xhc3MoJ213LWNoYW5nZXNsaXN0JykpIHtcblx0XHR2b2lkIG1hcmtVc2VyUmlnaHRzKCRjb250ZW50KTtcblx0fVxufSk7XG5cbmV4cG9ydCB7Z2V0TG9jYWxVc2VyR3JvdXBzLCBxdWVyeVVzZXJHcm91cHN9IGZyb20gJy4vbW9kdWxlcy91dGlsL2dldFVzZXJHcm91cHMnO1xuIiwgImltcG9ydCB7bG9jYWxpemV9IGZyb20gJ2V4dC5nYWRnZXQuaTE4bic7XG5cbmNvbnN0IGdldEkxOG5NZXNzYWdlcyA9ICgpID0+IHtcblx0cmV0dXJuIHtcblx0XHR3ZWJtYXN0ZXI6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnV2VibWFzdGVyJyxcblx0XHRcdCd6aC1oYW5zJzogJ+ermemVvycsXG5cdFx0XHQnemgtaGFudCc6ICfnq5nplbcnLFxuXHRcdH0pLFxuXHRcdHJlc3BvbnNpYmxlb3BlcmF0b3I6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnUmVzcG9uc2libGUgT3BlcmF0b3InLFxuXHRcdFx0J3poLWhhbnMnOiAn6LSj5Lu76L+Q6JClJyxcblx0XHRcdCd6aC1oYW50JzogJ+iyrOS7u+mBi+eHnycsXG5cdFx0fSksXG5cdFx0c3Rld2FyZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdTdGV3YXJkJyxcblx0XHRcdCd6aC1oYW5zJzogJ+aho+ahiOeQhuS6i+WRmCcsXG5cdFx0XHQnemgtaGFudCc6ICfmqpTmoYjnkIbkuovlk6EnLFxuXHRcdH0pLFxuXHRcdCdob25vcmFyeS1tYWludGFpbmVyJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdIb25vcmFyeSBNYWludGFpbmVyJyxcblx0XHRcdCd6aC1oYW5zJzogJ+iNo+iqiee7tOaKpOWRmCcsXG5cdFx0XHQnemgtaGFudCc6ICfmpq7orb3ntq3orbflk6EnLFxuXHRcdH0pLFxuXHRcdGNoZWNrdXNlcjogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdDaGVja1VzZXInLFxuXHRcdFx0J3poLWhhbnMnOiAn55So5oi35p+l5qC4Jyxcblx0XHRcdCd6aC1oYW50JzogJ+eUqOaItuafpeaguCcsXG5cdFx0fSksXG5cdFx0c3VwcHJlc3M6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnT3ZlcnNpZ2h0ZXInLFxuXHRcdFx0J3poLWhhbnMnOiAn55uR552j5ZGYJyxcblx0XHRcdCd6aC1oYW50JzogJ+ebo+edo+WToScsXG5cdFx0fSksXG5cdFx0c3lzb3A6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnU3lzT3AnLFxuXHRcdFx0J3poLWhhbnMnOiAn566h55CG5ZGYJyxcblx0XHRcdCd6aC1oYW50JzogJ+euoeeQhuWToScsXG5cdFx0fSksXG5cdFx0J2ludGVyZmFjZS1hZG1pbic6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnSW50ZXJmYWNlIEFkbWluaXN0cmF0b3InLFxuXHRcdFx0J3poLWhhbnMnOiAn55WM6Z2i566h55CG5ZGYJyxcblx0XHRcdCd6aC1oYW50JzogJ+S7i+mdoueuoeeQhuWToScsXG5cdFx0fSksXG5cdFx0dGVtcGxhdGVlZGl0b3I6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnVGVtcGxhdGUgRWRpdG9yJyxcblx0XHRcdCd6aC1oYW5zJzogJ+aooeadv+e8lui+keWRmCcsXG5cdFx0XHQnemgtaGFudCc6ICfmqKHmnb/nt6jovK/lk6EnLFxuXHRcdH0pLFxuXHRcdGltcG9ydGVyOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0ltcG9ydGVyJyxcblx0XHRcdCd6aC1oYW5zJzogJ+WvvOWFpeiAhScsXG5cdFx0XHQnemgtaGFudCc6ICfljK/lhaXogIUnLFxuXHRcdH0pLFxuXHRcdHBhdHJvbGxlcjogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdQYXRyb2xsZXInLFxuXHRcdFx0J3poLWhhbnMnOiAn5beh5p+l5ZGYJyxcblx0XHRcdCd6aC1oYW50JzogJ+W3oeafpeWToScsXG5cdFx0fSksXG5cdFx0YXV0b3BhdHJvbGxlZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdHb29kIEVkaXRvcicsXG5cdFx0XHQnemgtaGFucyc6ICfkvJjnp4DnvJbovpHogIUnLFxuXHRcdFx0J3poLWhhbnQnOiAn5YSq56eA57eo6Lyv6ICFJyxcblx0XHR9KSxcblx0XHRldmVudHNwb25zb3I6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnRXZlbnQgU3BvbnNvcicsXG5cdFx0XHQnemgtaGFucyc6ICfmtLvliqjnu4Tnu4fogIUnLFxuXHRcdFx0J3poLWhhbnQnOiAn5rS75YuV57WE57mU6ICFJyxcblx0XHR9KSxcblx0XHQnbWFzc21lc3NhZ2Utc2VuZGVyJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdNYXNzTWVzc2FnZSBzZW5kZXInLFxuXHRcdFx0J3poLWhhbnMnOiAn5aSn6YeP5raI5oGv5Y+R6YCB6ICFJyxcblx0XHRcdCd6aC1oYW50JzogJ+Wkp+mHj+ioiuaBr+WCs+mAgeiAhScsXG5cdFx0fSksXG5cdFx0Y29uZmlybWVkOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0NvbmZpcm1lZCB1c2VyJyxcblx0XHRcdCd6aC1oYW5zJzogJ+ehruiupOeUqOaItycsXG5cdFx0XHQnemgtaGFudCc6ICfnorroqo3nlKjmiLYnLFxuXHRcdH0pLFxuXHRcdGF1dG9jb25maXJtZWQ6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnQXV0by1jb25maXJtZWQgdXNlcicsXG5cdFx0XHQnemgtaGFucyc6ICfoh6rliqjnoa7orqTnlKjmiLcnLFxuXHRcdFx0J3poLWhhbnQnOiAn6Ieq5YuV56K66KqN55So5oi2Jyxcblx0XHR9KSxcblx0XHRib3Q6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnQm90Jyxcblx0XHRcdCd6aC1oYW5zJzogJ+acuuWZqOS6uicsXG5cdFx0XHQnemgtaGFudCc6ICfmqZ/morDkuronLFxuXHRcdH0pLFxuXHRcdGZsb29kOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ0Zsb29kZXInLFxuXHRcdFx0J3poLWhhbnMnOiAn5py65Zmo55So5oi3Jyxcblx0XHRcdCd6aC1oYW50JzogJ+apn+aisOeUqOaIticsXG5cdFx0fSksXG5cdFx0J3JucnN2ZXJpZnktZXhlbXB0JzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdFeGVtcHRlZCBmcm9tIHJlYWwtbmFtZSB2ZXJpZmljYXRpb24nLFxuXHRcdFx0J3poLWhhbnMnOiAn5a6e5ZCN5Yi26aqM6K+B6LGB5YWNJyxcblx0XHRcdCd6aC1oYW50JzogJ+WvpuWQjeWItumpl+itieixgeWFjScsXG5cdFx0fSksXG5cdFx0J2lwYmxvY2stZXhlbXB0JzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdFeGVtcHRlZCBmcm9tIElQIGJsb2NrcycsXG5cdFx0XHQnemgtaGFucyc6ICdJUOWwgeemgeixgeWFjScsXG5cdFx0XHQnemgtaGFudCc6ICdJUOWwgemOluixgeWFjScsXG5cdFx0fSksXG5cdH07XG59O1xuXG5jb25zdCBpMThuTWVzc2FnZXMgPSBnZXRJMThuTWVzc2FnZXMoKTtcblxuY29uc3QgZ2V0TWVzc2FnZTogR2V0TWVzc2FnZXM8dHlwZW9mIGkxOG5NZXNzYWdlcz4gPSAoa2V5KSA9PiB7XG5cdHJldHVybiBpMThuTWVzc2FnZXNba2V5XSB8fCBrZXk7XG59O1xuXG5leHBvcnQge2dldE1lc3NhZ2V9O1xuIiwgImltcG9ydCB0eXBlIHtVc2VyUmlnaHRzfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4uL2kxOG4nO1xuaW1wb3J0IHt1bmlxdWVBcnJheX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcblxudHlwZSBVc2VyTGlua3MgPSBSZWNvcmQ8c3RyaW5nLCBKUXVlcnk8SFRNTEFuY2hvckVsZW1lbnQ+W10+O1xuXG4vKipcbiAqIENhY2hlIG9mIHRoZSBgPHNwYW4gY2xhc3M9XCJnYWRnZXRzLW1hcmtyaWdodHNcIj5gIGNvbnRhaW5lcnMsIGtleWVkIGJ5IHRoZWlyIGNvbnRhaW5lciBlbGVtZW50XG4gKiAoYGxpYCwgb3IgdGhlIHBhcmVudCBvZiB0aGUgbGluayBmb3IgdGFibGUgcm93cykgYW5kIHRoZW4gYnkgdGhlIHVzZXIgbmFtZS5cbiAqXG4gKiBBIGNvbnRhaW5lciBjYW4gaG9sZCBzZXZlcmFsIHVzZXIgbGlua3MgKGUuZy4gdGhlIGBjaGFuZ2VkYnlgIGhlYWRlciBvZiBhIGdyb3VwZWQgUmVjZW50Q2hhbmdlc1xuICogcm93KSwgc28gdGhlIG1hcmtzIG9mIGRpZmZlcmVudCB1c2VycyBtdXN0IG5ldmVyIHNoYXJlIG9uZSBjb250YWluZXI6IGVhY2ggdXNlciBnZXRzIGFuIG93biBzcGFuLlxuICovXG5jb25zdCBzdXBDb250YWluZXJDYWNoZSA9IG5ldyBXZWFrTWFwPEVsZW1lbnQsIE1hcDxzdHJpbmcsIEpRdWVyeT4+KCk7XG5cbmNvbnN0IGdldFN1cENvbnRhaW5lciA9ICgkZWxlbWVudDogSlF1ZXJ5PEhUTUxBbmNob3JFbGVtZW50PiwgdXNlcjogc3RyaW5nKTogSlF1ZXJ5IHwgbnVsbCA9PiB7XG5cdGNvbnN0IGVsZW1lbnQgPSAkZWxlbWVudFswXTtcblx0aWYgKCFlbGVtZW50KSB7XG5cdFx0cmV0dXJuIG51bGw7XG5cdH1cblxuXHRjb25zdCBjb250YWluZXI6IEVsZW1lbnQgfCBudWxsID0gZWxlbWVudC5jbG9zZXN0KCdsaScpID8/IGVsZW1lbnQucGFyZW50RWxlbWVudDtcblx0aWYgKCFjb250YWluZXIpIHtcblx0XHRyZXR1cm4gbnVsbDtcblx0fVxuXG5cdGNvbnN0IGNhY2hlZCA9IHN1cENvbnRhaW5lckNhY2hlLmdldChjb250YWluZXIpPy5nZXQodXNlcik7XG5cdHJldHVybiBjYWNoZWQ/LlswXT8uaXNDb25uZWN0ZWQgPyBjYWNoZWQgOiBudWxsO1xufTtcblxuY29uc3QgYXBwZW5kVXNlclJpZ2h0c01hcmsgPSAodXNlckxpbmtzOiBVc2VyTGlua3MsIHVzZXJHcm91cHM6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPik6IHZvaWQgPT4ge1xuXHQvLyBPbmx5IHdhbGsgdGhlIHVzZXJzIG9mIHRoaXMgYmF0Y2g6IGB1c2VyR3JvdXBzYCBhbHNvIGNvbnRhaW5zIHRoZSBjYWNoZWQgZW50cmllcy5cblx0Zm9yIChjb25zdCBbdXNlciwgZ3JvdXBzXSBvZiBPYmplY3QuZW50cmllcyh1c2VyR3JvdXBzKSkge1xuXHRcdGNvbnN0IGdyb3Vwc1RvTWFyayA9IHVuaXF1ZUFycmF5KGdyb3Vwcyk7XG5cdFx0Y29uc3QgJGVsZW1lbnRzID0gdXNlckxpbmtzW3VzZXJdO1xuXG5cdFx0Ly8gTm8gZ3JvdXAgKG9yIG5vIGxpbmsgb24gdGhpcyBjb250ZW50KSBtZWFucyBub3RoaW5nIHRvIGFkZCDigJQgZG8gbm90IGNyZWF0ZSBhbiBlbXB0eSBjb250YWluZXIuXG5cdFx0aWYgKCFncm91cHNUb01hcmsubGVuZ3RoIHx8ICEkZWxlbWVudHM/Lmxlbmd0aCkge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXG5cdFx0Zm9yIChjb25zdCAkZWxlbWVudCBvZiAkZWxlbWVudHMpIHtcblx0XHRcdGxldCAkc3VwcyA9IGdldFN1cENvbnRhaW5lcigkZWxlbWVudCwgdXNlcik7XG5cblx0XHRcdGNvbnN0IGdyb3Vwc1RvQWRkID0gZ3JvdXBzVG9NYXJrLmZpbHRlcigoZ3JvdXApID0+IHtcblx0XHRcdFx0Y29uc3QgY2xhc3NOYW1lID0gYGdhZGdldHMtbWFya3JpZ2h0c19fJHtncm91cH1gO1xuXHRcdFx0XHRjb25zdCBkZXByZWNhdGVkQ2xhc3NOYW1lID0gYGdhZGdldHMtbWFya3JpZ2h0cy0ke2dyb3VwfWA7XG5cdFx0XHRcdGNvbnN0ICRzdXBzT2ZHcm91cCA9ICRzdXBzPy5jaGlsZHJlbignc3VwJyk7XG5cdFx0XHRcdGlmICghJHN1cHNPZkdyb3VwKSB7XG5cdFx0XHRcdFx0cmV0dXJuIHRydWU7XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuICEkc3Vwc09mR3JvdXAuaGFzQ2xhc3MoY2xhc3NOYW1lKSAmJiAhJHN1cHNPZkdyb3VwLmhhc0NsYXNzKGRlcHJlY2F0ZWRDbGFzc05hbWUpO1xuXHRcdFx0fSk7XG5cblx0XHRcdGlmICghZ3JvdXBzVG9BZGQubGVuZ3RoKSB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXG5cdFx0XHRpZiAoISRzdXBzKSB7XG5cdFx0XHRcdGNvbnN0IGVsZW1lbnQgPSAkZWxlbWVudFswXTtcblx0XHRcdFx0JHN1cHMgPSAkKCc8c3Bhbj4nKS5hZGRDbGFzcygnZ2FkZ2V0cy1tYXJrcmlnaHRzJykuYXR0cignZGF0YS11c2VyJywgdXNlcik7XG5cdFx0XHRcdCRlbGVtZW50LmFmdGVyKCRzdXBzKTtcblxuXHRcdFx0XHRjb25zdCBjb250YWluZXI6IEVsZW1lbnQgfCBudWxsID0gZWxlbWVudCA/IChlbGVtZW50LmNsb3Nlc3QoJ2xpJykgPz8gZWxlbWVudC5wYXJlbnRFbGVtZW50KSA6IG51bGw7XG5cdFx0XHRcdGlmIChjb250YWluZXIpIHtcblx0XHRcdFx0XHRjb25zdCBjb250YWluZXJzOiBNYXA8c3RyaW5nLCBKUXVlcnk+ID0gc3VwQ29udGFpbmVyQ2FjaGUuZ2V0KGNvbnRhaW5lcikgPz8gbmV3IE1hcCgpO1xuXHRcdFx0XHRcdGNvbnRhaW5lcnMuc2V0KHVzZXIsICRzdXBzKTtcblx0XHRcdFx0XHRzdXBDb250YWluZXJDYWNoZS5zZXQoY29udGFpbmVyLCBjb250YWluZXJzKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXG5cdFx0XHRmb3IgKGNvbnN0IGdyb3VwIG9mIGdyb3Vwc1RvQWRkKSB7XG5cdFx0XHRcdCRzdXBzLmFwcGVuZChcblx0XHRcdFx0XHQvLyBUaGUgZm9sbG93aW5nIGNsYXNzZXMgYXJlIHVzZWQgaGVyZTpcblx0XHRcdFx0XHQvLyAqIHNlZSAuLi90eXBlcy5kLnRzXG5cdFx0XHRcdFx0Ly8gKiBmb3IgbW9yZSBpbmZvcm1hdGlvblxuXHRcdFx0XHRcdCQoJzxzdXA+Jylcblx0XHRcdFx0XHRcdC5hZGRDbGFzcyhgZ2FkZ2V0cy1tYXJrcmlnaHRzX18ke2dyb3VwfWApXG5cdFx0XHRcdFx0XHQuYWRkQ2xhc3MoYGdhZGdldHMtbWFya3JpZ2h0cy0ke2dyb3VwfWApXG5cdFx0XHRcdFx0XHQuYXR0cih7XG5cdFx0XHRcdFx0XHRcdCdhcmlhLWxhYmVsJzogZ2V0TWVzc2FnZShncm91cCBhcyBVc2VyUmlnaHRzKSxcblx0XHRcdFx0XHRcdFx0dGl0bGU6IGdldE1lc3NhZ2UoZ3JvdXAgYXMgVXNlclJpZ2h0cyksXG5cdFx0XHRcdFx0XHR9KVxuXHRcdFx0XHQpO1xuXHRcdFx0fVxuXHRcdH1cblx0fVxufTtcblxuZXhwb3J0IHthcHBlbmRVc2VyUmlnaHRzTWFya307XG4iLCAiY29uc3QgZ2VuZXJhdGVVc2VyTGlua3MgPSAoJGNvbnRlbnQ6IEpRdWVyeSk6IFJlY29yZDxzdHJpbmcsIEpRdWVyeTxIVE1MQW5jaG9yRWxlbWVudD5bXT4gPT4ge1xuXHRjb25zdCB1c2VyTGlua3M6IFJlY29yZDxzdHJpbmcsIEpRdWVyeTxIVE1MQW5jaG9yRWxlbWVudD5bXT4gPSB7fTtcblx0Y29uc3QgJGVsZW1lbnRzID0gJGNvbnRlbnQuZmluZDxIVE1MQW5jaG9yRWxlbWVudD4oJ2EubXctdXNlcmxpbms6bm90KC5tdy1hbm9udXNlcmxpbmspJyk7XG5cblx0Zm9yIChjb25zdCBlbGVtZW50IG9mICRlbGVtZW50cykge1xuXHRcdC8vIE9ubHkgc2tpcCB0aGUgbGluayB3aGVuIGl0IGFscmVhZHkgb3ducyBhIG1hcmsgY29udGFpbmVyOiBhIGNvbnRhaW5lciBtYXkgaG9sZCBzZXZlcmFsXG5cdFx0Ly8gdXNlciBsaW5rcyAoZS5nLiBncm91cGVkIFJlY2VudENoYW5nZXMgcm93cyksIGFuZCBhIHNpYmxpbmcgc3BhbiBiZWxvbmdzIHRvIHRoYXQgYW5jaG9yIG9ubHkuXG5cdFx0aWYgKGVsZW1lbnQubmV4dEVsZW1lbnRTaWJsaW5nPy5jbGFzc0xpc3QuY29udGFpbnMoJ2dhZGdldHMtbWFya3JpZ2h0cycpKSB7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cblx0XHRjb25zdCB1c2VyOiBzdHJpbmcgfCB1bmRlZmluZWQgPSBlbGVtZW50LnRleHRDb250ZW50Py50b1N0cmluZygpO1xuXHRcdGlmICghdXNlcikge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXG5cdFx0aWYgKG13LnV0aWwuaXNJUHY0QWRkcmVzcyh1c2VyKSB8fCBtdy51dGlsLmlzSVB2NkFkZHJlc3ModXNlcikpIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblxuXHRcdGNvbnN0ICRlbGVtZW50ID0gJChlbGVtZW50KTtcblx0XHR1c2VyTGlua3NbdXNlcl0gPz89IFtdO1xuXHRcdHVzZXJMaW5rc1t1c2VyXVt1c2VyTGlua3NbdXNlcl0ubGVuZ3RoXSA9ICRlbGVtZW50OyAvLyBSZXBsYWNlIEFycmF5I3B1c2ggdG8gYXZvaWQgY29yZS1qcyBwb2x5ZmlsbGluZ1xuXHR9XG5cblx0cmV0dXJuIHVzZXJMaW5rcztcbn07XG5cbmV4cG9ydCB7Z2VuZXJhdGVVc2VyTGlua3N9O1xuIiwgIntcblx0XCJzdG9yYWdlS2V5R2xvYmFsXCI6IFwiZXh0LmdhZGdldC5NYXJrUmlnaHRzX2dsb2JhbC1cIixcblx0XCJzdG9yYWdlS2V5TG9jYWxcIjogXCJleHQuZ2FkZ2V0Lk1hcmtSaWdodHNfbG9jYWwtXCIsXG5cdFwidmVyc2lvblwiOiAyLjFcbn1cbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uLy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge2luaXRNd0FwaX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcblxuY29uc3QgYXBpOiBtdy5BcGkgPSBpbml0TXdBcGkoYE1hcmtSaWdodHMvJHtPUFRJT05TLnZlcnNpb259YCk7XG5cbmV4cG9ydCB7YXBpfTtcbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uLy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge2FwaX0gZnJvbSAnLi9hcGknO1xuXG5jb25zdCBxdWVyeVVzZXJHcm91cHMgPSBhc3luYyAodXN1c2Vyczogc3RyaW5nIHwgc3RyaW5nW10pID0+IHtcblx0Y29uc3QgcGFyYW1zOiBBcGlRdWVyeVVzZXJzUGFyYW1zID0ge1xuXHRcdHVzdXNlcnMsXG5cdFx0YWN0aW9uOiAncXVlcnknLFxuXHRcdGZvcm1hdDogJ2pzb24nLFxuXHRcdGZvcm1hdHZlcnNpb246ICcyJyxcblx0XHRsaXN0OiAndXNlcnMnLFxuXHRcdHVzcHJvcDogJ2dyb3VwcycsXG5cdFx0c21heGFnZTogNjAwLFxuXHRcdG1heGFnZTogNjAwLFxuXHR9O1xuXHRjb25zdCByZXNwb25zZSA9IGF3YWl0IGFwaS5nZXQocGFyYW1zKTtcblxuXHRyZXR1cm4gcmVzcG9uc2U7XG59O1xuXG5jb25zdCBnZXRMb2NhbFVzZXJHcm91cHMgPSBhc3luYyAodXN1c2Vyczogc3RyaW5nW10pOiBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPj4gPT4ge1xuXHRjb25zdCB1c2VyR3JvdXBzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmdbXT4gPSB7fTtcblxuXHR1c3VzZXJzID0gdXN1c2Vycy5maWx0ZXIoKHVzZXJuYW1lKSA9PiB7XG5cdFx0aWYgKG13LnN0b3JhZ2UuZ2V0T2JqZWN0KE9QVElPTlMuc3RvcmFnZUtleUxvY2FsICsgdXNlcm5hbWUpKSB7XG5cdFx0XHR1c2VyR3JvdXBzW3VzZXJuYW1lXSA9IG13LnN0b3JhZ2UuZ2V0T2JqZWN0KE9QVElPTlMuc3RvcmFnZUtleUxvY2FsICsgdXNlcm5hbWUpIGFzIHN0cmluZ1tdO1xuXHRcdH1cblxuXHRcdHJldHVybiAhT2JqZWN0LmtleXModXNlckdyb3VwcykuaW5jbHVkZXModXNlcm5hbWUpO1xuXHR9KTtcblxuXHR0cnkge1xuXHRcdGlmICh1c3VzZXJzLmxlbmd0aCA9PT0gMCkge1xuXHRcdFx0cmV0dXJuIHVzZXJHcm91cHM7XG5cdFx0fVxuXG5cdFx0Y29uc3QgcmVzcG9uc2UgPSBhd2FpdCBxdWVyeVVzZXJHcm91cHModXN1c2Vycyk7XG5cdFx0Y29uc3Qge3VzZXJzOiBxdWVyeVVzZXJzfSA9IHJlc3BvbnNlWydxdWVyeSddIGFzIHtcblx0XHRcdHVzZXJzOiB7Z3JvdXBzOiBzdHJpbmdbXTsgaW1wbGljaXRncm91cHM6IHN0cmluZ1tdOyBuYW1lOiBzdHJpbmd9W107XG5cdFx0fTtcblxuXHRcdGZvciAoY29uc3QgdXNlciBvZiBxdWVyeVVzZXJzKSB7XG5cdFx0XHRpZiAoIXVzZXI/Lm5hbWUgfHwgIXVzZXI/Lmdyb3Vwcykge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblxuXHRcdFx0Y29uc3Qge25hbWUsIGdyb3VwcywgaW1wbGljaXRncm91cHN9ID0gdXNlcjtcblxuXHRcdFx0dXNlckdyb3Vwc1tuYW1lXSA/Pz0gW107XG5cblx0XHRcdHVzZXJHcm91cHNbbmFtZV0gPSBbXG5cdFx0XHRcdC4uLnVzZXJHcm91cHNbbmFtZV0sXG5cdFx0XHRcdC4uLmdyb3Vwcy5maWx0ZXIoKGVsZW1lbnQpID0+IHtcblx0XHRcdFx0XHRyZXR1cm4gZWxlbWVudCAhPT0gJyonO1xuXHRcdFx0XHR9KSxcblx0XHRcdFx0Li4uKGltcGxpY2l0Z3JvdXBzIHx8IFtdKS5maWx0ZXIoKGVsZW1lbnQpID0+IHtcblx0XHRcdFx0XHRyZXR1cm4gZWxlbWVudCAhPT0gJyonO1xuXHRcdFx0XHR9KSxcblx0XHRcdF07XG5cblx0XHRcdC8vIENhY2hlIGZvciAxIGhvdXJcblx0XHRcdG13LnN0b3JhZ2Uuc2V0T2JqZWN0KE9QVElPTlMuc3RvcmFnZUtleUxvY2FsICsgbmFtZSwgdXNlckdyb3Vwc1tuYW1lXSwgNjAgKiA2MCk7XG5cdFx0fVxuXHR9IGNhdGNoIChlcnJvcjogdW5rbm93bikge1xuXHRcdGNvbnNvbGUuZXJyb3IoJ1tNYXJrUmlnaHRzXSBBamF4IGVycm9yOicsIGVycm9yKTtcblx0fVxuXG5cdHJldHVybiB1c2VyR3JvdXBzO1xufTtcblxuZXhwb3J0IHtnZXRMb2NhbFVzZXJHcm91cHMsIHF1ZXJ5VXNlckdyb3Vwc307XG4iLCAiaW1wb3J0IHthcHBlbmRVc2VyUmlnaHRzTWFya30gZnJvbSAnLi91dGlsL2FwcGVuZFVzZXJSaWdodHNNYXJrJztcbmltcG9ydCB7Z2VuZXJhdGVVc2VyTGlua3N9IGZyb20gJy4vdXRpbC9nZW5lcmF0ZVVzZXJMaW5rcyc7XG5pbXBvcnQge2dldExvY2FsVXNlckdyb3Vwc30gZnJvbSAnLi91dGlsL2dldFVzZXJHcm91cHMnO1xuXG5jb25zdCBtYXJrVXNlclJpZ2h0cyA9ICgkY29udGVudDogSlF1ZXJ5KTogdm9pZCA9PiB7XG5cdGNvbnN0IHVzZXJMaW5rcyA9IGdlbmVyYXRlVXNlckxpbmtzKCRjb250ZW50KTtcblxuXHQvLyBDb252ZXJ0IHVzZXJzIGludG8gYXJyYXlcblx0Y29uc3QgdXNlcnM6IHN0cmluZ1tdID0gT2JqZWN0LmtleXModXNlckxpbmtzKTtcblx0aWYgKCF1c2Vycy5sZW5ndGgpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCBwcm9taXNlczogKCgpID0+IFByb21pc2U8dm9pZD4pW10gPSBbXTtcblxuXHR3aGlsZSAodXNlcnMubGVuZ3RoKSB7XG5cdFx0Y29uc3QgdXN1c2VycyA9IHVzZXJzLnNwbGljZSgwLCAyNSkuZmlsdGVyKChlbGVtZW50KSA9PiB7XG5cdFx0XHRyZXR1cm4gIShtdy51dGlsLmlzSVB2NEFkZHJlc3MoZWxlbWVudCkgfHwgbXcudXRpbC5pc0lQdjZBZGRyZXNzKGVsZW1lbnQpKTtcblx0XHR9KTtcblxuXHRcdGlmICghdXN1c2Vycy5sZW5ndGgpIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblxuXHRcdHByb21pc2VzW3Byb21pc2VzLmxlbmd0aF0gPSBhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdFx0XHRsZXQgdXNlckdyb3VwczogUmVjb3JkPHN0cmluZywgc3RyaW5nW10+ID0ge307XG5cblx0XHRcdHRyeSB7XG5cdFx0XHRcdHVzZXJHcm91cHMgPSBhd2FpdCBnZXRMb2NhbFVzZXJHcm91cHModXN1c2Vycyk7XG5cdFx0XHR9IGNhdGNoIChlcnJvcjogdW5rbm93bikge1xuXHRcdFx0XHRjb25zb2xlLmVycm9yKCdbTWFya1JpZ2h0c10gQWpheCBlcnJvcjonLCBlcnJvcik7XG5cdFx0XHR9XG5cblx0XHRcdGNvbnN0IGJhdGNoVXNlckxpbmtzOiBSZWNvcmQ8c3RyaW5nLCBKUXVlcnk8SFRNTEFuY2hvckVsZW1lbnQ+W10+ID0ge307XG5cdFx0XHRmb3IgKGNvbnN0IHVzZXJuYW1lIG9mIHVzdXNlcnMpIHtcblx0XHRcdFx0aWYgKHVzZXJMaW5rc1t1c2VybmFtZV0pIHtcblx0XHRcdFx0XHRiYXRjaFVzZXJMaW5rc1t1c2VybmFtZV0gPSB1c2VyTGlua3NbdXNlcm5hbWVdO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cblx0XHRcdGFwcGVuZFVzZXJSaWdodHNNYXJrKGJhdGNoVXNlckxpbmtzLCB1c2VyR3JvdXBzKTtcblx0XHR9O1xuXHR9XG5cblx0dm9pZCAoYXN5bmMgKCkgPT4ge1xuXHRcdGZvciAoY29uc3QgcHJvbWlzZSBvZiBwcm9taXNlcykge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0YXdhaXQgcHJvbWlzZSgpO1xuXHRcdFx0fSBjYXRjaCB7fVxuXHRcdH1cblx0fSkoKTtcbn07XG5cbmV4cG9ydCB7bWFya1VzZXJSaWdodHN9O1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFBQSxxQkFBQSxDQUFBO0FBQUFDLFNBQUFELG9CQUFBO0VBQUFFLG9CQUFBQSxNQUFBQTtFQUFBQyxpQkFBQUEsTUFBQUE7QUFBQSxDQUFBO0FBQUFDLE9BQUFDLFVBQUFDLGFBQUFOLGtCQUFBOztBQ0FBLElBQUFPLG9CQUF1QkMsUUFBQSxpQkFBQTtBQUV2QixJQUFNQyxrQkFBa0JBLE1BQU07QUFDN0IsU0FBTztJQUNOQyxZQUFBLEdBQVdILGtCQUFBSSxVQUFTO01BQ25CQyxJQUFJO01BQ0osV0FBVztNQUNYLFdBQVc7SUFDWixDQUFDO0lBQ0RDLHNCQUFBLEdBQXFCTixrQkFBQUksVUFBUztNQUM3QkMsSUFBSTtNQUNKLFdBQVc7TUFDWCxXQUFXO0lBQ1osQ0FBQztJQUNERSxVQUFBLEdBQVNQLGtCQUFBSSxVQUFTO01BQ2pCQyxJQUFJO01BQ0osV0FBVztNQUNYLFdBQVc7SUFDWixDQUFDO0lBQ0Qsd0JBQUEsR0FBdUJMLGtCQUFBSSxVQUFTO01BQy9CQyxJQUFJO01BQ0osV0FBVztNQUNYLFdBQVc7SUFDWixDQUFDO0lBQ0RHLFlBQUEsR0FBV1Isa0JBQUFJLFVBQVM7TUFDbkJDLElBQUk7TUFDSixXQUFXO01BQ1gsV0FBVztJQUNaLENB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U0FBU2xCLFNBQVMsZ0JBQWdCLEdBQUc7QUFDckYsU0FBS3VFLGVBQWVyRCxRQUFRO0VBQzdCO0FBQ0QsQ0FBQzsiLAogICJuYW1lcyI6IFsiTWFya1JpZ2h0c19leHBvcnRzIiwgIl9fZXhwb3J0IiwgImdldExvY2FsVXNlckdyb3VwcyIsICJxdWVyeVVzZXJHcm91cHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAiX190b0NvbW1vbkpTIiwgImltcG9ydF9leHRfZ2FkZ2V0IiwgInJlcXVpcmUiLCAiZ2V0STE4bk1lc3NhZ2VzIiwgIndlYm1hc3RlciIsICJsb2NhbGl6ZSIsICJlbiIsICJyZXNwb25zaWJsZW9wZXJhdG9yIiwgInN0ZXdhcmQiLCAiY2hlY2t1c2VyIiwgInN1cHByZXNzIiwgInN5c29wIiwgInRlbXBsYXRlZWRpdG9yIiwgImltcG9ydGVyIiwgInBhdHJvbGxlciIsICJhdXRvcGF0cm9sbGVkIiwgImV2ZW50c3BvbnNvciIsICJjb25maXJtZWQiLCAiYXV0b2NvbmZpcm1lZCIsICJib3QiLCAiZmxvb2QiLCAiaTE4bk1lc3NhZ2VzIiwgImdldE1lc3NhZ2UiLCAia2V5IiwgImltcG9ydF9leHRfZ2FkZ2V0MiIsICJzdXBDb250YWluZXJDYWNoZSIsICJXZWFrTWFwIiwgImdldFN1cENvbnRhaW5lciIsICIkZWxlbWVudCIsICJ1c2VyIiwgIl9lbGVtZW50JGNsb3Nlc3QiLCAiX3N1cENvbnRhaW5lckNhY2hlJGdlIiwgIl9jYWNoZWQkIiwgImVsZW1lbnQiLCAiY29udGFpbmVyIiwgImNsb3Nlc3QiLCAicGFyZW50RWxlbWVudCIsICJjYWNoZWQiLCAiZ2V0IiwgImlzQ29ubmVjdGVkIiwgImFwcGVuZFVzZXJSaWdodHNNYXJrIiwgInVzZXJMaW5rcyIsICJ1c2VyR3JvdXBzIiwgIl9pIiwgIl9PYmplY3QkZW50cmllcyIsICJPYmplY3QiLCAiZW50cmllcyIsICJsZW5ndGgiLCAiZ3JvdXBzIiwgImdyb3Vwc1RvTWFyayIsICJ1bmlxdWVBcnJheSIsICIkZWxlbWVudHMiLCAiX2l0ZXJhdG9yMiIsICJfY3JlYXRlRm9yT2ZJdGVyYXRvckhlbHBlciIsICJfc3RlcDIiLCAicyIsICJuIiwgImRvbmUiLCAidmFsdWUiLCAiJHN1cHMiLCAiZ3JvdXBzVG9BZGQiLCAiZmlsdGVyIiwgImdyb3VwIiwgImNsYXNzTmFtZSIsICJjb25jYXQiLCAiZGVwcmVjYXRlZENsYXNzTmFtZSIsICIkc3Vwc09mR3JvdXAiLCAiY2hpbGRyZW4iLCAiaGFzQ2xhc3MiLCAiX2VsZW1lbnQkY2xvc2VzdDIiLCAiJCIsICJhZGRDbGFzcyIsICJhdHRyIiwgImFmdGVyIiwgIl9zdXBDb250YWluZXJDYWNoZSRnZTIiLCAiY29udGFpbmVycyIsICJNYXAiLCAic2V0IiwgIl9pdGVyYXRvcjMiLCAiX3N0ZXAzIiwgImFwcGVuZCIsICJ0aXRsZSIsICJlcnIiLCAiZSIsICJmIiwgImdlbmVyYXRlVXNlckxpbmtzIiwgIiRjb250ZW50IiwgImZpbmQiLCAiX2l0ZXJhdG9yNCIsICJfc3RlcDQiLCAiX2VsZW1lbnQkbmV4dEVsZW1lbnRTIiwgIl9lbGVtZW50JHRleHRDb250ZW50IiwgIl91c2VyTGlua3MkdXNlciIsICJuZXh0RWxlbWVudFNpYmxpbmciLCAiY2xhc3NMaXN0IiwgImNvbnRhaW5zIiwgInRleHRDb250ZW50IiwgInRvU3RyaW5nIiwgIm13IiwgInV0aWwiLCAiaXNJUHY0QWRkcmVzcyIsICJpc0lQdjZBZGRyZXNzIiwgInN0b3JhZ2VLZXlMb2NhbCIsICJ2ZXJzaW9uIiwgImltcG9ydF9leHRfZ2FkZ2V0MyIsICJhcGkiLCAiaW5pdE13QXBpIiwgIl9yZWYiLCAiX2FzeW5jVG9HZW5lcmF0b3IiLCAidXN1c2VycyIsICJwYXJhbXMiLCAiYWN0aW9uIiwgImZvcm1hdCIsICJmb3JtYXR2ZXJzaW9uIiwgImxpc3QiLCAidXNwcm9wIiwgInNtYXhhZ2UiLCAibWF4YWdlIiwgInJlc3BvbnNlIiwgIl94IiwgImFwcGx5IiwgImFyZ3VtZW50cyIsICJfcmVmMiIsICJ1c2VybmFtZSIsICJzdG9yYWdlIiwgImdldE9iamVjdCIsICJrZXlzIiwgImluY2x1ZGVzIiwgInVzZXJzIiwgInF1ZXJ5VXNlcnMiLCAiX2l0ZXJhdG9yNSIsICJfc3RlcDUiLCAiX3VzZXJHcm91cHMkbmFtZSIsICJuYW1lIiwgImltcGxpY2l0Z3JvdXBzIiwgInNldE9iamVjdCIsICJlcnJvciIsICJjb25zb2xlIiwgIl94MiIsICJtYXJrVXNlclJpZ2h0cyIsICJwcm9taXNlcyIsICJzcGxpY2UiLCAiYmF0Y2hVc2VyTGlua3MiLCAiX2l0ZXJhdG9yNiIsICJfc3RlcDYiLCAiX2kyIiwgIl9wcm9taXNlcyIsICJwcm9taXNlIiwgImhvb2siLCAiYWRkIiwgIm1hcmtSaWdodHMiXQp9Cg==
