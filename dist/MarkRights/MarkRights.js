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
    for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
      get: () => from[key],
      enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
    });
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
  for (const [user, groups] of Object.entries(userGroups)) {
    const groupsToMark = (0, import_ext_gadget2.uniqueArray)(groups);
    const $elements = userLinks[user];
    if (!groupsToMark.length || !($elements !== null && $elements !== void 0 && $elements.length)) {
      continue;
    }
    for (const $element of $elements) {
      let $sups = getSupContainer($element, user);
      const groupsToAdd = groupsToMark.filter((group) => {
        const className = `gadgets-markrights__${group}`;
        const deprecatedClassName = `gadgets-markrights-${group}`;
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
      for (const group of groupsToAdd) {
        $sups.append(
          // The following classes are used here:
          // * see ../types.d.ts
          // * for more information
          $("<sup>").addClass(`gadgets-markrights__${group}`).addClass(`gadgets-markrights-${group}`).attr({
            "aria-label": getMessage(group),
            title: getMessage(group)
          })
        );
      }
    }
  }
};
//! src/MarkRights/modules/util/generateUserLinks.ts
var generateUserLinks = ($content) => {
  const userLinks = {};
  const $elements = $content.find("a.mw-userlink:not(.mw-anonuserlink)");
  for (const element of $elements) {
    var _element$nextElementS, _element$textContent, _userLinks$user;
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
  return userLinks;
};
//! src/MarkRights/options.json
var storageKeyLocal = "ext.gadget.MarkRights_local-";
var version = 2.1;
//! src/MarkRights/modules/util/api.ts
var import_ext_gadget3 = require("ext.gadget.Util");
var api = (0, import_ext_gadget3.initMwApi)(`MarkRights/${version}`);
//! src/MarkRights/modules/util/getUserGroups.ts
var queryUserGroups = async (ususers) => {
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
  const response = await api.get(params);
  return response;
};
var getLocalUserGroups = async (ususers) => {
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
    const response = await queryUserGroups(ususers);
    const {
      users: queryUsers
    } = response["query"];
    for (const user of queryUsers) {
      var _userGroups$name;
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
  } catch (error) {
    console.error("[MarkRights] Ajax error:", error);
  }
  return userGroups;
};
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
    promises[promises.length] = async () => {
      let userGroups = {};
      try {
        userGroups = await getLocalUserGroups(ususers);
      } catch (error) {
        console.error("[MarkRights] Ajax error:", error);
      }
      const batchUserLinks = {};
      for (const username of ususers) {
        if (userLinks[username]) {
          batchUserLinks[username] = userLinks[username];
        }
      }
      appendUserRightsMark(batchUserLinks, userGroups);
    };
  }
  void (async () => {
    for (const promise of promises) {
      try {
        await promise();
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

