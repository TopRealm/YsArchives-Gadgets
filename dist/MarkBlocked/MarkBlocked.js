/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://en.wikipedia.org/wiki/MediaWiki:Gadget-markblocked.js}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/MarkBlocked}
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

// dist/MarkBlocked/MarkBlocked.js
//! src/MarkBlocked/options.json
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
var contributionsPageAlias = "Special:Contributions";
var userNamespaceNumbers = [2, 3];
var storageKeyBlocked = "ext.gadget.MarkBlocked_blocked-";
var version = "2.0";
//! src/MarkBlocked/modules/util/api.ts
var import_ext_gadget = require("ext.gadget.Util");
var api = (0, import_ext_gadget.initMwApi)("MarkBlocked/".concat(version));
//! src/MarkBlocked/modules/util/query.ts
var queryIPBlocks = /* @__PURE__ */ (function() {
  var _ref = _asyncToGenerator(function* (bkip) {
    const params = {
      action: "query",
      format: "json",
      formatversion: "2",
      list: "blocks",
      bkip,
      bklimit: 100,
      bkprop: ["by", "expiry", "reason", "restrictions", "timestamp", "user"],
      smaxage: 600,
      maxage: 600
    };
    return yield api.get(params);
  });
  return function queryIPBlocks2(_x) {
    return _ref.apply(this, arguments);
  };
})();
var queryUserBlocks = /* @__PURE__ */ (function() {
  var _ref2 = _asyncToGenerator(function* (bkusers) {
    const params = {
      action: "query",
      format: "json",
      formatversion: "2",
      list: "blocks",
      bkusers,
      bklimit: 100,
      bkprop: ["by", "expiry", "reason", "restrictions", "timestamp", "user"],
      smaxage: 600,
      maxage: 600
    };
    return yield api.get(params);
  });
  return function queryUserBlocks2(_x2) {
    return _ref2.apply(this, arguments);
  };
})();
//! src/MarkBlocked/modules/i18n.ts
var import_ext_gadget2 = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    infinity: (0, import_ext_gadget2.localize)({
      en: "infinity",
      "zh-hans": "无限期",
      "zh-hant": "無限期"
    }),
    Blocked: (0, import_ext_gadget2.localize)({
      en: "; $5blocked ($1) by $2: $3 ($4 ago)",
      "zh-hans": "；由$2$5封禁$1：$3（$4前）",
      "zh-hant": "；由$2$5封鎖$1：$3（$4前）"
    }),
    partial: (0, import_ext_gadget2.localize)({
      en: "partial ",
      zh: "部分"
    }),
    d: (0, import_ext_gadget2.localize)({
      en: "day",
      zh: "天"
    }),
    s: (0, import_ext_gadget2.localize)({
      en: "second",
      zh: "秒"
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/MarkBlocked/modules/util/parseTime.ts
var addZero = (v) => {
  return v <= 9 ? "0".concat(v) : "".concat(v);
};
var inHours = (ms) => {
  let mm = Math.floor(ms / 6e4);
  if (!mm) {
    return "".concat(Math.floor(ms / 1e3)).concat(getMessage("s"));
  }
  let hh = Math.floor(mm / 60);
  mm %= 60;
  const dd = Math.floor(hh / 24);
  hh %= 24;
  if (dd) {
    return "".concat(dd + (dd < 10 ? ".".concat(addZero(hh)) : "")).concat(getMessage("d"));
  }
  return "".concat(hh, ":").concat(addZero(mm));
};
var parseTS = (string) => {
  const m = string.replace(/\D/g, "").match(/(\d\d\d\d)(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)/);
  return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6])).getTime();
};
//! src/MarkBlocked/modules/MarkBlocked.module.less
var userlinkIndef = "MarkBlocked-module__userlinkIndef_xtAfOG__4100";
var userlinkPartial = "MarkBlocked-module__userlinkPartial_xtAfOG__4100";
var userlinkTemp = "MarkBlocked-module__userlinkTemp_xtAfOG__4100";
//! src/MarkBlocked/modules/util/markLinks.ts
var markLocalBlocks = ({
  response,
  userLinks,
  bkip
}) => {
  var _response$query;
  if (!((_response$query = response["query"]) !== null && _response$query !== void 0 && _response$query.blocks)) {
    return;
  }
  var _iterator = _createForOfIteratorHelper(response["query"].blocks), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      const block = _step.value;
      const isPartialBlcok = typeof block.restrictions === "string" && block.restrictions !== "";
      let className = userlinkPartial;
      let blockTime = "";
      if (block.expiry.startsWith("in")) {
        if (!isPartialBlcok) {
          className = userlinkIndef;
        }
        blockTime = getMessage("infinity");
      } else {
        if (!isPartialBlcok) {
          className = userlinkTemp;
        }
        blockTime = inHours(parseTS(block.expiry) - parseTS(block.timestamp));
      }
      let tip = getMessage("Blocked").replace("$1", blockTime).replace("$2", block.by).replace("$3", block.reason).replace("$4", inHours(Date.now() - parseTS(block.timestamp)));
      tip = isPartialBlcok ? tip.replace("$5", getMessage("partial")) : tip.replace("$5", "");
      const $links = userLinks[bkip !== null && bkip !== void 0 ? bkip : block.user];
      if (!$links) {
        continue;
      }
      var _iterator2 = _createForOfIteratorHelper($links), _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
          const $link = _step2.value;
          $link.addClass(className).attr("title", $link.attr("title") + tip);
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
};
//! src/MarkBlocked/modules/util/markUserLinks.ts
var markBlockedUserLinks = (userLinks) => {
  let users = Object.keys(userLinks);
  if (!users.length) {
    return;
  }
  const promises = [];
  const usersToQuery = [];
  for (var _i = 0, _users = users; _i < _users.length; _i++) {
    var _cached$query;
    const user = _users[_i];
    let processed = false;
    const cached = mw.storage.getObject(storageKeyBlocked + user);
    if (cached && (_cached$query = cached["query"]) !== null && _cached$query !== void 0 && _cached$query.blocks) {
      markLocalBlocks({
        response: cached,
        userLinks
      });
      processed = true;
    }
    if (!processed) {
      usersToQuery[usersToQuery.length] = user;
    }
  }
  users = usersToQuery;
  while (users.length) {
    const bkusers = users.splice(0, 25);
    if (!bkusers.length) {
      continue;
    }
    promises[promises.length] = /* @__PURE__ */ _asyncToGenerator(function* () {
      try {
        var _response$query2;
        const response = yield queryUserBlocks(bkusers);
        const blockRecords = {};
        var _iterator3 = _createForOfIteratorHelper(bkusers), _step3;
        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
            const user = _step3.value;
            blockRecords[user] = {
              query: {
                blocks: []
              }
            };
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
        if ((_response$query2 = response["query"]) !== null && _response$query2 !== void 0 && _response$query2.blocks) {
          markLocalBlocks({
            response,
            userLinks
          });
          var _iterator4 = _createForOfIteratorHelper(response["query"].blocks), _step4;
          try {
            for (_iterator4.s(); !(_step4 = _iterator4.n()).done; ) {
              const block = _step4.value;
              if (block.user) {
                var _blockRecords$block$u;
                const blocks = (_blockRecords$block$u = blockRecords[block.user]) === null || _blockRecords$block$u === void 0 ? void 0 : _blockRecords$block$u.query.blocks;
                if (blocks) {
                  blocks[blocks.length] = block;
                }
              }
            }
          } catch (err) {
            _iterator4.e(err);
          } finally {
            _iterator4.f();
          }
        }
        for (var _i2 = 0, _Object$entries = Object.entries(blockRecords); _i2 < _Object$entries.length; _i2++) {
          const [user, value] = _Object$entries[_i2];
          mw.storage.setObject(storageKeyBlocked + user, value, 60 * 60);
        }
      } catch (error) {
        console.error("[MarkBlocked] Ajax error:", error);
      }
    });
  }
  void _asyncToGenerator(function* () {
    for (var _i3 = 0, _promises = promises; _i3 < _promises.length; _i3++) {
      const promise = _promises[_i3];
      try {
        yield promise();
      } catch {
      }
    }
  })();
};
var markBlockedIPLinks = (userLinks) => {
  const users = Object.keys(userLinks);
  if (!users.length) {
    return;
  }
  const promises = [];
  while (users.length) {
    const bkusers = users.splice(0, 25);
    if (!bkusers.length) {
      continue;
    }
    var _iterator5 = _createForOfIteratorHelper(bkusers), _step5;
    try {
      for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
        let bkip = _step5.value;
        if (!mw.util.isIPv4Address(bkip) && !mw.util.isIPv6Address(bkip)) {
          continue;
        }
        if (mw.util.isIPv6Address(bkip)) {
          bkip = bkip.toUpperCase();
        }
        const cached = mw.storage.getObject(storageKeyBlocked + bkip);
        if (cached) {
          var _cached$query2;
          if ((_cached$query2 = cached["query"]) !== null && _cached$query2 !== void 0 && _cached$query2.blocks) {
            markLocalBlocks({
              response: cached,
              userLinks
            });
          }
          continue;
        }
        promises[promises.length] = /* @__PURE__ */ _asyncToGenerator(function* () {
          try {
            var _response$query3;
            const response = yield queryIPBlocks(bkip);
            if ((_response$query3 = response["query"]) !== null && _response$query3 !== void 0 && _response$query3.blocks) {
              markLocalBlocks({
                response,
                userLinks,
                bkip
              });
              var _iterator6 = _createForOfIteratorHelper(response["query"].blocks), _step6;
              try {
                for (_iterator6.s(); !(_step6 = _iterator6.n()).done; ) {
                  const block = _step6.value;
                  if (block.user) {
                    mw.storage.setObject(storageKeyBlocked + block.user, response, 60 * 60);
                  }
                }
              } catch (err) {
                _iterator6.e(err);
              } finally {
                _iterator6.f();
              }
            }
          } catch (error) {
            console.error("[MarkBlocked] Ajax error:", error);
          }
        });
      }
    } catch (err) {
      _iterator5.e(err);
    } finally {
      _iterator5.f();
    }
  }
  void _asyncToGenerator(function* () {
    for (var _i4 = 0, _promises2 = promises; _i4 < _promises2.length; _i4++) {
      const promise = _promises2[_i4];
      try {
        yield promise();
      } catch {
      }
    }
  })();
};
//! src/MarkBlocked/modules/util/generateUserNamespaceTitles.ts
var generateUserNamespaceTitles = () => {
  const {
    wgNamespaceIds
  } = mw.config.get();
  const userNamespaceTitles2 = [];
  for (var _i5 = 0, _Object$entries2 = Object.entries(wgNamespaceIds); _i5 < _Object$entries2.length; _i5++) {
    const [namespace, id] = _Object$entries2[_i5];
    if (!userNamespaceNumbers.includes(id)) {
      continue;
    }
    userNamespaceTitles2[userNamespaceTitles2.length] = "".concat(mw.util.escapeRegExp(namespace.replace(/_/g, " ")), ":");
  }
  return userNamespaceTitles2;
};
//! src/MarkBlocked/modules/util/generateUserLinks.ts
var userNamespaceTitles = generateUserNamespaceTitles();
var userTitleRegex = new RegExp("^(".concat(userNamespaceTitles.join("|"), "|").concat(contributionsPageAlias, "\\/)+([^\\/#]+)$"), "i");
var {
  wgArticlePath,
  wgScript
} = mw.config.get();
var articleRegex = new RegExp("".concat(wgArticlePath.replace("$1", ""), "([^#]+)"));
var scriptRegex = new RegExp("^".concat(wgScript, "\\?title=([^#&]+)"));
var generateUserLinks = ($content) => {
  const userLinks = {};
  var _iterator7 = _createForOfIteratorHelper($content.find("a")), _step7;
  try {
    for (_iterator7.s(); !(_step7 = _iterator7.n()).done; ) {
      var _user, _userLinks$_user;
      const element = _step7.value;
      const $element = $(element);
      if ($element.hasClass("mw-changeslist-date") || $element.hasClass("ext-discussiontools-init-timestamplink") || $element.parent("span").hasClass("mw-history-undo") || $element.parent("span").hasClass("mw-rollback-link")) {
        continue;
      }
      const href = $element.attr("href");
      if (!href) {
        continue;
      }
      if (mw.util.isIPv6Address(href.replace(/^(?:https?:\/\/)/i, ""))) {
        continue;
      }
      if (!element.classList.contains("mw-userlink")) {
        try {
          if (href.includes("://") || href.startsWith("//")) {
            const url = new URL(href, location.href);
            if (url.host !== location.host) {
              continue;
            }
          }
        } catch {
          continue;
        }
      }
      let pageTitle;
      if (articleRegex.test(href)) {
        const match = articleRegex.exec(href);
        pageTitle = match[1];
      } else if (scriptRegex.test(href)) {
        const match = scriptRegex.exec(href);
        pageTitle = match[1];
      } else {
        continue;
      }
      pageTitle = decodeURIComponent(pageTitle).replace(/_/g, " ");
      const userExecArray = userTitleRegex.exec(pageTitle);
      if (!userExecArray || typeof userExecArray[2] !== "string") {
        continue;
      }
      let user = userExecArray[2].slice(0, 1).toUpperCase() + userExecArray[2].slice(1);
      if (mw.util.isIPv6Address(user)) {
        user = user.toUpperCase();
      }
      (_userLinks$_user = userLinks[_user = user]) !== null && _userLinks$_user !== void 0 ? _userLinks$_user : userLinks[_user] = [];
      userLinks[user][userLinks[user].length] = $element;
    }
  } catch (err) {
    _iterator7.e(err);
  } finally {
    _iterator7.f();
  }
  return userLinks;
};
//! src/MarkBlocked/modules/markBlockedUser.ts
var markBlockedUser = ($content) => {
  const userLinks = generateUserLinks($content);
  markBlockedUserLinks(userLinks);
  markBlockedIPLinks(userLinks);
};
//! src/MarkBlocked/modules/addHook.ts
var {
  wgAction,
  wgNamespaceNumber
} = mw.config.get();
var addHook = () => {
  let isInit = false;
  mw.hook("wikipage.content").add(function markBlocked($content) {
    if (isInit) {
      return;
    }
    isInit = true;
    if (wgAction === "view" && wgNamespaceNumber === 0) {
      $content = $content.find(".diff-title");
    }
    $content = $content.add("#ca-nstab-user");
    markBlockedUser($content);
  });
};
//! src/MarkBlocked/modules/util/clearOldKeys.ts
var clearOldKeys = () => {
  if (mw.storage.getObject("ext.gadget.MarkBlocked_oldKeysCleared")) {
    return;
  }
  for (const key in localStorage) {
    if (Object.hasOwn(localStorage, key)) {
      if (key.startsWith("ext.gadget.MarkBlocked_isLocked-") || key.startsWith("_EXPIRY_ext.gadget.MarkBlocked_isLocked-")) {
        localStorage.removeItem(key);
      }
    }
  }
  mw.storage.setObject("ext.gadget.MarkBlocked_oldKeysCleared", true);
};
//! src/MarkBlocked/MarkBlocked.ts
if (!["edit", "submit"].includes(mw.config.get("wgAction"))) {
  addHook();
}
if (!mw.storage.getObject("ext.gadget.MarkBlocked_oldKeysCleared")) {
  void clearOldKeys();
}

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL01hcmtCbG9ja2VkL29wdGlvbnMuanNvbiIsICJzcmMvTWFya0Jsb2NrZWQvbW9kdWxlcy91dGlsL2FwaS50cyIsICJzcmMvTWFya0Jsb2NrZWQvbW9kdWxlcy91dGlsL3F1ZXJ5LnRzIiwgInNyYy9NYXJrQmxvY2tlZC9tb2R1bGVzL2kxOG4udHMiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvdXRpbC9wYXJzZVRpbWUudHMiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvTWFya0Jsb2NrZWQubW9kdWxlLmxlc3MiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvdXRpbC9tYXJrTGlua3MudHMiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvdXRpbC9tYXJrVXNlckxpbmtzLnRzIiwgInNyYy9NYXJrQmxvY2tlZC9tb2R1bGVzL3V0aWwvZ2VuZXJhdGVVc2VyTmFtZXNwYWNlVGl0bGVzLnRzIiwgInNyYy9NYXJrQmxvY2tlZC9tb2R1bGVzL3V0aWwvZ2VuZXJhdGVVc2VyTGlua3MudHMiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvbWFya0Jsb2NrZWRVc2VyLnRzIiwgInNyYy9NYXJrQmxvY2tlZC9tb2R1bGVzL2FkZEhvb2sudHMiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvdXRpbC9jbGVhck9sZEtleXMudHMiLCAic3JjL01hcmtCbG9ja2VkL01hcmtCbG9ja2VkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJ7XG5cdFwiY29udHJpYnV0aW9uc1BhZ2VBbGlhc1wiOiBcIlNwZWNpYWw6Q29udHJpYnV0aW9uc1wiLFxuXHRcInVzZXJOYW1lc3BhY2VOdW1iZXJzXCI6IFsyLCAzXSxcblx0XCJzdG9yYWdlS2V5QmxvY2tlZFwiOiBcImV4dC5nYWRnZXQuTWFya0Jsb2NrZWRfYmxvY2tlZC1cIixcblx0XCJ2ZXJzaW9uXCI6IFwiMi4wXCJcbn1cbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uLy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge2luaXRNd0FwaX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcblxuY29uc3QgYXBpOiBtdy5BcGkgPSBpbml0TXdBcGkoYE1hcmtCbG9ja2VkLyR7T1BUSU9OUy52ZXJzaW9ufWApO1xuXG5leHBvcnQge2FwaX07XG4iLCAiaW1wb3J0IHthcGl9IGZyb20gJy4vYXBpJztcblxuY29uc3QgcXVlcnlJUEJsb2NrcyA9IGFzeW5jIChia2lwOiBzdHJpbmcpID0+IHtcblx0Y29uc3QgcGFyYW1zOiBBcGlRdWVyeUJsb2Nrc1BhcmFtcyA9IHtcblx0XHRhY3Rpb246ICdxdWVyeScsXG5cdFx0Zm9ybWF0OiAnanNvbicsXG5cdFx0Zm9ybWF0dmVyc2lvbjogJzInLFxuXHRcdGxpc3Q6ICdibG9ja3MnLFxuXHRcdGJraXAsXG5cdFx0YmtsaW1pdDogMTAwLFxuXHRcdGJrcHJvcDogWydieScsICdleHBpcnknLCAncmVhc29uJywgJ3Jlc3RyaWN0aW9ucycsICd0aW1lc3RhbXAnLCAndXNlciddLFxuXHRcdHNtYXhhZ2U6IDYwMCxcblx0XHRtYXhhZ2U6IDYwMCxcblx0fTtcblxuXHRyZXR1cm4gYXdhaXQgYXBpLmdldChwYXJhbXMpO1xufTtcblxuY29uc3QgcXVlcnlVc2VyQmxvY2tzID0gYXN5bmMgKGJrdXNlcnM6IHN0cmluZyB8IHN0cmluZ1tdKSA9PiB7XG5cdGNvbnN0IHBhcmFtczogQXBpUXVlcnlCbG9ja3NQYXJhbXMgPSB7XG5cdFx0YWN0aW9uOiAncXVlcnknLFxuXHRcdGZvcm1hdDogJ2pzb24nLFxuXHRcdGZvcm1hdHZlcnNpb246ICcyJyxcblx0XHRsaXN0OiAnYmxvY2tzJyxcblx0XHRia3VzZXJzLFxuXHRcdGJrbGltaXQ6IDEwMCxcblx0XHRia3Byb3A6IFsnYnknLCAnZXhwaXJ5JywgJ3JlYXNvbicsICdyZXN0cmljdGlvbnMnLCAndGltZXN0YW1wJywgJ3VzZXInXSxcblx0XHRzbWF4YWdlOiA2MDAsXG5cdFx0bWF4YWdlOiA2MDAsXG5cdH07XG5cblx0cmV0dXJuIGF3YWl0IGFwaS5nZXQocGFyYW1zKTtcbn07XG5cbmV4cG9ydCB7cXVlcnlJUEJsb2NrcywgcXVlcnlVc2VyQmxvY2tzfTtcbiIsICJpbXBvcnQge2xvY2FsaXplfSBmcm9tICdleHQuZ2FkZ2V0LmkxOG4nO1xuXG5jb25zdCBnZXRJMThuTWVzc2FnZXMgPSAoKSA9PiB7XG5cdHJldHVybiB7XG5cdFx0aW5maW5pdHk6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnaW5maW5pdHknLFxuXHRcdFx0J3poLWhhbnMnOiAn5peg6ZmQ5pyfJyxcblx0XHRcdCd6aC1oYW50JzogJ+eEoemZkOacnycsXG5cdFx0fSksXG5cdFx0QmxvY2tlZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICc7ICQ1YmxvY2tlZCAoJDEpIGJ5ICQyOiAkMyAoJDQgYWdvKScsXG5cdFx0XHQnemgtaGFucyc6ICfvvJvnlLEkMiQ15bCB56aBJDHvvJokM++8iCQ05YmN77yJJyxcblx0XHRcdCd6aC1oYW50JzogJ++8m+eUsSQyJDXlsIHpjpYkMe+8miQz77yIJDTliY3vvIknLFxuXHRcdH0pLFxuXHRcdHBhcnRpYWw6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAncGFydGlhbCAnLFxuXHRcdFx0emg6ICfpg6jliIYnLFxuXHRcdH0pLFxuXHRcdGQ6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnZGF5Jyxcblx0XHRcdHpoOiAn5aSpJyxcblx0XHR9KSxcblx0XHRzOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ3NlY29uZCcsXG5cdFx0XHR6aDogJ+enkicsXG5cdFx0fSksXG5cdH07XG59O1xuXG5jb25zdCBpMThuTWVzc2FnZXMgPSBnZXRJMThuTWVzc2FnZXMoKTtcblxuY29uc3QgZ2V0TWVzc2FnZTogR2V0TWVzc2FnZXM8dHlwZW9mIGkxOG5NZXNzYWdlcz4gPSAoa2V5KSA9PiB7XG5cdHJldHVybiBpMThuTWVzc2FnZXNba2V5XSB8fCBrZXk7XG59O1xuXG5leHBvcnQge2dldE1lc3NhZ2V9O1xuIiwgImltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi4vaTE4bic7XG5cbmNvbnN0IGFkZFplcm8gPSAodjogbnVtYmVyKTogc3RyaW5nID0+IHtcblx0cmV0dXJuIHYgPD0gOSA/IGAwJHt2fWAgOiBgJHt2fWA7XG59O1xuXG5jb25zdCBpbkhvdXJzID0gKG1zOiBudW1iZXIpOiBzdHJpbmcgPT4ge1xuXHRsZXQgbW06IG51bWJlciA9IE1hdGguZmxvb3IobXMgLyA2ZTQpO1xuXHRpZiAoIW1tKSB7XG5cdFx0cmV0dXJuIGAke01hdGguZmxvb3IobXMgLyAxZTMpfSR7Z2V0TWVzc2FnZSgncycpfWA7XG5cdH1cblxuXHRsZXQgaGg6IG51bWJlciA9IE1hdGguZmxvb3IobW0gLyA2MCk7XG5cdG1tICU9IDYwO1xuXG5cdGNvbnN0IGRkOiBudW1iZXIgPSBNYXRoLmZsb29yKGhoIC8gMjQpO1xuXHRoaCAlPSAyNDtcblxuXHRpZiAoZGQpIHtcblx0XHRyZXR1cm4gYCR7ZGQgKyAoZGQgPCAxMCA/IGAuJHthZGRaZXJvKGhoKX1gIDogJycpfSR7Z2V0TWVzc2FnZSgnZCcpfWA7XG5cdH1cblxuXHRyZXR1cm4gYCR7aGh9OiR7YWRkWmVybyhtbSl9YDtcbn07XG5cbi8vIDIwMDgxMjI2MjIwNjA1IG9yIDIwMDgtMDEtMjZUMDY6MzQ6MTlaIC0+IG51bWJlclxuY29uc3QgcGFyc2VUUyA9IChzdHJpbmc6IHN0cmluZyk6IG51bWJlciA9PiB7XG5cdGNvbnN0IG06IFJlZ0V4cE1hdGNoQXJyYXkgPSBzdHJpbmdcblx0XHQucmVwbGFjZSgvXFxEL2csICcnKVxuXHRcdC5tYXRjaCgvKFxcZFxcZFxcZFxcZCkoXFxkXFxkKShcXGRcXGQpKFxcZFxcZCkoXFxkXFxkKShcXGRcXGQpLykgYXMgUmVnRXhwTWF0Y2hBcnJheTtcblxuXHRyZXR1cm4gbmV3IERhdGUoXG5cdFx0RGF0ZS5VVEMoXG5cdFx0XHQrKG1bMV0gYXMgc3RyaW5nKSxcblx0XHRcdCsobVsyXSBhcyBzdHJpbmcpIC0gMSxcblx0XHRcdCsobVszXSBhcyBzdHJpbmcpLFxuXHRcdFx0KyhtWzRdIGFzIHN0cmluZyksXG5cdFx0XHQrKG1bNV0gYXMgc3RyaW5nKSxcblx0XHRcdCsobVs2XSBhcyBzdHJpbmcpXG5cdFx0KVxuXHQpLmdldFRpbWUoKTtcbn07XG5cbmV4cG9ydCB7aW5Ib3VycywgcGFyc2VUU307XG4iLCAiaW1wb3J0IFwiZXNidWlsZC1jc3MtbW9kdWxlcy1wbHVnaW4tbnMtY3NzOnNyYy9NYXJrQmxvY2tlZC9tb2R1bGVzL01hcmtCbG9ja2VkLm1vZHVsZS5sZXNzXCI7XG5leHBvcnQgY29uc3QgdXNlcmxpbmtJbmRlZiA9IFwiTWFya0Jsb2NrZWQtbW9kdWxlX191c2VybGlua0luZGVmX3h0QWZPR19fNDEwMFwiO1xuZXhwb3J0IGNvbnN0IHVzZXJsaW5rUGFydGlhbCA9IFwiTWFya0Jsb2NrZWQtbW9kdWxlX191c2VybGlua1BhcnRpYWxfeHRBZk9HX180MTAwXCI7XG5leHBvcnQgY29uc3QgdXNlcmxpbmtUZW1wID0gXCJNYXJrQmxvY2tlZC1tb2R1bGVfX3VzZXJsaW5rVGVtcF94dEFmT0dfXzQxMDBcIjtcblxuZXhwb3J0IGRlZmF1bHQge1xuICBcInVzZXJsaW5rSW5kZWZcIjogdXNlcmxpbmtJbmRlZixcbiAgXCJ1c2VybGlua1BhcnRpYWxcIjogdXNlcmxpbmtQYXJ0aWFsLFxuICBcInVzZXJsaW5rVGVtcFwiOiB1c2VybGlua1RlbXBcbn07XG4gICAgICAiLCAiaW1wb3J0IHtpbkhvdXJzLCBwYXJzZVRTfSBmcm9tICcuL3BhcnNlVGltZSc7XG5pbXBvcnQge3VzZXJsaW5rSW5kZWYsIHVzZXJsaW5rUGFydGlhbCwgdXNlcmxpbmtUZW1wfSBmcm9tICcuLi9NYXJrQmxvY2tlZC5tb2R1bGUubGVzcyc7XG5pbXBvcnQgdHlwZSB7UXVlcnlMb2NhbEFuZEdsb2JhbEJsb2Nrc1Jlc3BvbnNlfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4uL2kxOG4nO1xuXG4vKipcbiAqIEBkZXNjcmlwdGlvbiBDYWxsYmFjazogcmVjZWl2ZSBkYXRhIGFuZCBtYXJrIGxpbmtzXG4gKi9cblxuY29uc3QgbWFya0xvY2FsQmxvY2tzID0gKHtcblx0cmVzcG9uc2UsXG5cdHVzZXJMaW5rcyxcblx0YmtpcCxcbn06IHtcblx0cmVzcG9uc2U6IFF1ZXJ5TG9jYWxBbmRHbG9iYWxCbG9ja3NSZXNwb25zZTtcblx0dXNlckxpbmtzOiBSZWNvcmQ8c3RyaW5nLCBKUXVlcnlbXT47XG5cdGJraXA/OiBzdHJpbmc7XG59KTogdm9pZCA9PiB7XG5cdC8vIExvY2FsIGJsb2Nrc1xuXHRpZiAoIXJlc3BvbnNlWydxdWVyeSddPy5ibG9ja3MpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRmb3IgKGNvbnN0IGJsb2NrIG9mIHJlc3BvbnNlWydxdWVyeSddLmJsb2Nrcykge1xuXHRcdGNvbnN0IGlzUGFydGlhbEJsY29rOiBib29sZWFuID0gdHlwZW9mIGJsb2NrLnJlc3RyaWN0aW9ucyA9PT0gJ3N0cmluZycgJiYgYmxvY2sucmVzdHJpY3Rpb25zICE9PSAnJzsgLy8gUGFydGlhbCBibG9ja1xuXG5cdFx0bGV0IGNsYXNzTmFtZTogc3RyaW5nID0gdXNlcmxpbmtQYXJ0aWFsIGFzIHN0cmluZztcblx0XHRsZXQgYmxvY2tUaW1lOiBzdHJpbmcgPSAnJztcblx0XHRpZiAoYmxvY2suZXhwaXJ5LnN0YXJ0c1dpdGgoJ2luJykpIHtcblx0XHRcdGlmICghaXNQYXJ0aWFsQmxjb2spIHtcblx0XHRcdFx0Y2xhc3NOYW1lID0gdXNlcmxpbmtJbmRlZiBhcyBzdHJpbmc7XG5cdFx0XHR9XG5cdFx0XHRibG9ja1RpbWUgPSBnZXRNZXNzYWdlKCdpbmZpbml0eScpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpZiAoIWlzUGFydGlhbEJsY29rKSB7XG5cdFx0XHRcdGNsYXNzTmFtZSA9IHVzZXJsaW5rVGVtcCBhcyBzdHJpbmc7XG5cdFx0XHR9XG5cdFx0XHRibG9ja1RpbWUgPSBpbkhvdXJzKHBhcnNlVFMoYmxvY2suZXhwaXJ5KSAtIHBhcnNlVFMoYmxvY2sudGltZXN0YW1wKSk7XG5cdFx0fVxuXG5cdFx0bGV0IHRpcDogc3RyaW5nID0gZ2V0TWVzc2FnZSgnQmxvY2tlZCcpXG5cdFx0XHQucmVwbGFjZSgnJDEnLCBibG9ja1RpbWUpXG5cdFx0XHQucmVwbGFjZSgnJDInLCBibG9jay5ieSlcblx0XHRcdC5yZXBsYWNlKCckMycsIGJsb2NrLnJlYXNvbilcblx0XHRcdC5yZXBsYWNlKCckNCcsIGluSG91cnMoRGF0ZS5ub3coKSAtIHBhcnNlVFMoYmxvY2sudGltZXN0YW1wKSkpO1xuXHRcdHRpcCA9IGlzUGFydGlhbEJsY29rID8gdGlwLnJlcGxhY2UoJyQ1JywgZ2V0TWVzc2FnZSgncGFydGlhbCcpKSA6IHRpcC5yZXBsYWNlKCckNScsICcnKTtcblxuXHRcdGNvbnN0ICRsaW5rczogSlF1ZXJ5W10gfCB1bmRlZmluZWQgPSB1c2VyTGlua3NbYmtpcCA/PyBibG9jay51c2VyXTtcblx0XHRpZiAoISRsaW5rcykge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXG5cdFx0Zm9yIChjb25zdCAkbGluayBvZiAkbGlua3MpIHtcblx0XHRcdC8vIFRoZSBmb2xsb3dpbmcgY2xhc3NlcyBhcmUgdXNlZCBoZXJlOlxuXHRcdFx0Ly8gKiBzZWUgLi9NYXJrYmxvY2tlZC5tb2R1bGUubGVzc1xuXHRcdFx0Ly8gKiBmb3IgbW9yZSBpbmZvcm1hdGlvblxuXHRcdFx0JGxpbmsuYWRkQ2xhc3MoY2xhc3NOYW1lKS5hdHRyKCd0aXRsZScsICRsaW5rLmF0dHIoJ3RpdGxlJykgKyB0aXApO1xuXHRcdH1cblx0fVxufTtcblxuZXhwb3J0IHttYXJrTG9jYWxCbG9ja3N9O1xuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7cXVlcnlJUEJsb2NrcywgcXVlcnlVc2VyQmxvY2tzfSBmcm9tICcuL3F1ZXJ5JztcbmltcG9ydCB0eXBlIHtRdWVyeUxvY2FsQW5kR2xvYmFsQmxvY2tzUmVzcG9uc2V9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7bWFya0xvY2FsQmxvY2tzfSBmcm9tICcuL21hcmtMaW5rcyc7XG5cbmNvbnN0IG1hcmtCbG9ja2VkVXNlckxpbmtzID0gKHVzZXJMaW5rczogUmVjb3JkPHN0cmluZywgSlF1ZXJ5W10+KSA9PiB7XG5cdC8vIENvbnZlcnQgdXNlcnMgaW50byBhcnJheVxuXHRsZXQgdXNlcnM6IHN0cmluZ1tdID0gT2JqZWN0LmtleXModXNlckxpbmtzKTtcblx0aWYgKCF1c2Vycy5sZW5ndGgpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCBwcm9taXNlczogKCgpID0+IFByb21pc2U8dm9pZD4pW10gPSBbXTtcblxuXHRjb25zdCB1c2Vyc1RvUXVlcnk6IHN0cmluZ1tdID0gW107XG5cdGZvciAoY29uc3QgdXNlciBvZiB1c2Vycykge1xuXHRcdGxldCBwcm9jZXNzZWQgPSBmYWxzZTtcblxuXHRcdGNvbnN0IGNhY2hlZCA9IG13LnN0b3JhZ2UuZ2V0T2JqZWN0KE9QVElPTlMuc3RvcmFnZUtleUJsb2NrZWQgKyB1c2VyKSBhc1xuXHRcdFx0UXVlcnlMb2NhbEFuZEdsb2JhbEJsb2Nrc1Jlc3BvbnNlIHwgdW5kZWZpbmVkO1xuXG5cdFx0aWYgKGNhY2hlZCAmJiBjYWNoZWRbJ3F1ZXJ5J10/LmJsb2Nrcykge1xuXHRcdFx0bWFya0xvY2FsQmxvY2tzKHtyZXNwb25zZTogY2FjaGVkLCB1c2VyTGlua3N9KTtcblx0XHRcdHByb2Nlc3NlZCA9IHRydWU7XG5cdFx0fVxuXG5cdFx0aWYgKCFwcm9jZXNzZWQpIHtcblx0XHRcdHVzZXJzVG9RdWVyeVt1c2Vyc1RvUXVlcnkubGVuZ3RoXSA9IHVzZXI7IC8vIFJlcGxhY2UgQXJyYXkjcHVzaCB0byBhdm9pZCBjb3JlLWpzIHBvbHlmaWxsaW5nXG5cdFx0fVxuXHR9XG5cdHVzZXJzID0gdXNlcnNUb1F1ZXJ5O1xuXG5cdC8vIExvY2FsIGFuZCBnbG9iYWwgdXNlciBibG9jayBxdWVyaWVzXG5cdHdoaWxlICh1c2Vycy5sZW5ndGgpIHtcblx0XHRjb25zdCBia3VzZXJzID0gdXNlcnMuc3BsaWNlKDAsIDI1KTtcblx0XHRpZiAoIWJrdXNlcnMubGVuZ3RoKSB7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cblx0XHRwcm9taXNlc1twcm9taXNlcy5sZW5ndGhdID0gYXN5bmMgKCk6IFByb21pc2U8dm9pZD4gPT4ge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0Y29uc3QgcmVzcG9uc2UgPSAoYXdhaXQgcXVlcnlVc2VyQmxvY2tzKGJrdXNlcnMpKSBhcyBRdWVyeUxvY2FsQW5kR2xvYmFsQmxvY2tzUmVzcG9uc2U7XG5cdFx0XHRcdGNvbnN0IGJsb2NrUmVjb3JkczogUmVjb3JkPHN0cmluZywgUXVlcnlMb2NhbEFuZEdsb2JhbEJsb2Nrc1Jlc3BvbnNlPiA9IHt9O1xuXHRcdFx0XHRmb3IgKGNvbnN0IHVzZXIgb2YgYmt1c2Vycykge1xuXHRcdFx0XHRcdGJsb2NrUmVjb3Jkc1t1c2VyXSA9IHtxdWVyeToge2Jsb2NrczogW119fTtcblx0XHRcdFx0fVxuXG5cdFx0XHRcdGlmIChyZXNwb25zZVsncXVlcnknXT8uYmxvY2tzKSB7XG5cdFx0XHRcdFx0bWFya0xvY2FsQmxvY2tzKHtyZXNwb25zZSwgdXNlckxpbmtzfSk7XG5cblx0XHRcdFx0XHRmb3IgKGNvbnN0IGJsb2NrIG9mIHJlc3BvbnNlWydxdWVyeSddLmJsb2Nrcykge1xuXHRcdFx0XHRcdFx0aWYgKGJsb2NrLnVzZXIpIHtcblx0XHRcdFx0XHRcdFx0Y29uc3QgYmxvY2tzID0gYmxvY2tSZWNvcmRzW2Jsb2NrLnVzZXJdPy5xdWVyeS5ibG9ja3M7XG5cdFx0XHRcdFx0XHRcdGlmIChibG9ja3MpIHtcblx0XHRcdFx0XHRcdFx0XHRibG9ja3NbYmxvY2tzLmxlbmd0aF0gPSBibG9jazsgLy8gUmVwbGFjZSBBcnJheSNwdXNoIHRvIGF2b2lkIGNvcmUtanMgcG9seWZpbGxpbmdcblx0XHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXG5cdFx0XHRcdGZvciAoY29uc3QgW3VzZXIsIHZhbHVlXSBvZiBPYmplY3QuZW50cmllcyhibG9ja1JlY29yZHMpKSB7XG5cdFx0XHRcdFx0bXcuc3RvcmFnZS5zZXRPYmplY3QoT1BUSU9OUy5zdG9yYWdlS2V5QmxvY2tlZCArIHVzZXIsIHZhbHVlLCA2MCAqIDYwKTtcblx0XHRcdFx0fVxuXHRcdFx0fSBjYXRjaCAoZXJyb3I6IHVua25vd24pIHtcblx0XHRcdFx0Y29uc29sZS5lcnJvcignW01hcmtCbG9ja2VkXSBBamF4IGVycm9yOicsIGVycm9yKTtcblx0XHRcdH1cblx0XHR9O1xuXHR9XG5cblx0dm9pZCAoYXN5bmMgKCkgPT4ge1xuXHRcdGZvciAoY29uc3QgcHJvbWlzZSBvZiBwcm9taXNlcykge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0YXdhaXQgcHJvbWlzZSgpO1xuXHRcdFx0fSBjYXRjaCB7fVxuXHRcdH1cblx0fSkoKTtcbn07XG5cbmNvbnN0IG1hcmtCbG9ja2VkSVBMaW5rcyA9ICh1c2VyTGlua3M6IFJlY29yZDxzdHJpbmcsIEpRdWVyeVtdPikgPT4ge1xuXHQvLyBDb252ZXJ0IHVzZXJzIGludG8gYXJyYXlcblx0Y29uc3QgdXNlcnM6IHN0cmluZ1tdID0gT2JqZWN0LmtleXModXNlckxpbmtzKTtcblx0aWYgKCF1c2Vycy5sZW5ndGgpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCBwcm9taXNlczogKCgpID0+IFByb21pc2U8dm9pZD4pW10gPSBbXTtcblxuXHQvLyBMb2NhbCBhbmQgZ2xvYmFsIElQIGJsb2NrIHF1ZXJpZXNcblx0d2hpbGUgKHVzZXJzLmxlbmd0aCkge1xuXHRcdGNvbnN0IGJrdXNlcnMgPSB1c2Vycy5zcGxpY2UoMCwgMjUpO1xuXHRcdGlmICghYmt1c2Vycy5sZW5ndGgpIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblxuXHRcdGZvciAobGV0IGJraXAgb2YgYmt1c2Vycykge1xuXHRcdFx0aWYgKCFtdy51dGlsLmlzSVB2NEFkZHJlc3MoYmtpcCkgJiYgIW13LnV0aWwuaXNJUHY2QWRkcmVzcyhia2lwKSkge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblxuXHRcdFx0aWYgKG13LnV0aWwuaXNJUHY2QWRkcmVzcyhia2lwKSkge1xuXHRcdFx0XHRia2lwID0gYmtpcC50b1VwcGVyQ2FzZSgpO1xuXHRcdFx0fVxuXG5cdFx0XHRjb25zdCBjYWNoZWQgPSBtdy5zdG9yYWdlLmdldE9iamVjdChPUFRJT05TLnN0b3JhZ2VLZXlCbG9ja2VkICsgYmtpcCkgYXNcblx0XHRcdFx0UXVlcnlMb2NhbEFuZEdsb2JhbEJsb2Nrc1Jlc3BvbnNlIHwgdW5kZWZpbmVkO1xuXHRcdFx0aWYgKGNhY2hlZCkge1xuXHRcdFx0XHRpZiAoY2FjaGVkWydxdWVyeSddPy5ibG9ja3MpIHtcblx0XHRcdFx0XHRtYXJrTG9jYWxCbG9ja3Moe3Jlc3BvbnNlOiBjYWNoZWQsIHVzZXJMaW5rc30pO1xuXHRcdFx0XHR9XG5cblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cblx0XHRcdHByb21pc2VzW3Byb21pc2VzLmxlbmd0aF0gPSBhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0Y29uc3QgcmVzcG9uc2UgPSAoYXdhaXQgcXVlcnlJUEJsb2Nrcyhia2lwKSkgYXMgUXVlcnlMb2NhbEFuZEdsb2JhbEJsb2Nrc1Jlc3BvbnNlO1xuXG5cdFx0XHRcdFx0aWYgKHJlc3BvbnNlWydxdWVyeSddPy5ibG9ja3MpIHtcblx0XHRcdFx0XHRcdG1hcmtMb2NhbEJsb2Nrcyh7cmVzcG9uc2UsIHVzZXJMaW5rcywgYmtpcH0pO1xuXG5cdFx0XHRcdFx0XHRmb3IgKGNvbnN0IGJsb2NrIG9mIHJlc3BvbnNlWydxdWVyeSddLmJsb2Nrcykge1xuXHRcdFx0XHRcdFx0XHRpZiAoYmxvY2sudXNlcikge1xuXHRcdFx0XHRcdFx0XHRcdG13LnN0b3JhZ2Uuc2V0T2JqZWN0KE9QVElPTlMuc3RvcmFnZUtleUJsb2NrZWQgKyBibG9jay51c2VyLCByZXNwb25zZSwgNjAgKiA2MCk7XG5cdFx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0gY2F0Y2ggKGVycm9yOiB1bmtub3duKSB7XG5cdFx0XHRcdFx0Y29uc29sZS5lcnJvcignW01hcmtCbG9ja2VkXSBBamF4IGVycm9yOicsIGVycm9yKTtcblx0XHRcdFx0fVxuXHRcdFx0fTtcblx0XHR9XG5cdH1cblxuXHR2b2lkIChhc3luYyAoKSA9PiB7XG5cdFx0Zm9yIChjb25zdCBwcm9taXNlIG9mIHByb21pc2VzKSB7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHRhd2FpdCBwcm9taXNlKCk7XG5cdFx0XHR9IGNhdGNoIHt9XG5cdFx0fVxuXHR9KSgpO1xufTtcblxuZXhwb3J0IHttYXJrQmxvY2tlZFVzZXJMaW5rcywgbWFya0Jsb2NrZWRJUExpbmtzfTtcbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uLy4uL29wdGlvbnMuanNvbic7XG5cbmNvbnN0IGdlbmVyYXRlVXNlck5hbWVzcGFjZVRpdGxlcyA9ICgpOiBzdHJpbmdbXSA9PiB7XG5cdGNvbnN0IHt3Z05hbWVzcGFjZUlkc30gPSBtdy5jb25maWcuZ2V0KCk7XG5cblx0Y29uc3QgdXNlck5hbWVzcGFjZVRpdGxlczogc3RyaW5nW10gPSBbXTtcblxuXHRmb3IgKGNvbnN0IFtuYW1lc3BhY2UsIGlkXSBvZiBPYmplY3QuZW50cmllcyh3Z05hbWVzcGFjZUlkcykpIHtcblx0XHRpZiAoIU9QVElPTlMudXNlck5hbWVzcGFjZU51bWJlcnMuaW5jbHVkZXMoaWQpKSB7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cblx0XHR1c2VyTmFtZXNwYWNlVGl0bGVzW3VzZXJOYW1lc3BhY2VUaXRsZXMubGVuZ3RoXSA9IGAke213LnV0aWwuZXNjYXBlUmVnRXhwKG5hbWVzcGFjZS5yZXBsYWNlKC9fL2csICcgJykpfTpgOyAvLyBSZXBsYWNlIEFycmF5I3B1c2ggdG8gYXZvaWQgY29yZS1qcyBwb2x5ZmlsbGluZ1xuXHR9XG5cblx0cmV0dXJuIHVzZXJOYW1lc3BhY2VUaXRsZXM7XG59O1xuXG5leHBvcnQge2dlbmVyYXRlVXNlck5hbWVzcGFjZVRpdGxlc307XG4iLCAiaW1wb3J0ICogYXMgT1BUSU9OUyBmcm9tICcuLi8uLi9vcHRpb25zLmpzb24nO1xuaW1wb3J0IHtnZW5lcmF0ZVVzZXJOYW1lc3BhY2VUaXRsZXN9IGZyb20gJy4vZ2VuZXJhdGVVc2VyTmFtZXNwYWNlVGl0bGVzJztcblxuLy8gR2V0IGFsbCBhbGlhc2VzIGZvciB1c2VyOiAmIHVzZXJfdGFsazpcbmNvbnN0IHVzZXJOYW1lc3BhY2VUaXRsZXM6IHN0cmluZ1tdID0gZ2VuZXJhdGVVc2VyTmFtZXNwYWNlVGl0bGVzKCk7XG4vLyBSZWdFeHAgZm9yIGFsbCB0aXRsZXMgdGhhdCBhcmUgIFVzZXI6fCBVc2VyX3RhbGs6IHwgU3BlY2lhbDpDb250cmlidXRpb25zLyAoZm9yIHVzZXJzY3JpcHRzKVxuY29uc3QgdXNlclRpdGxlUmVnZXg6IFJlZ0V4cCA9IG5ldyBSZWdFeHAoXG5cdGBeKCR7dXNlck5hbWVzcGFjZVRpdGxlcy5qb2luKCd8Jyl9fCR7T1BUSU9OUy5jb250cmlidXRpb25zUGFnZUFsaWFzfVxcXFwvKSsoW15cXFxcLyNdKykkYCxcblx0J2knXG4pO1xuXG4vLyBSZWdFeHAgZm9yIGxpbmtzXG4vLyBhcnRpY2xlUmVnZXggYWxzbyBtYXRjaGVzIGV4dGVybmFsIGxpbmtzIGluIG9yZGVyIHRvIHN1cHBvcnQgdGhlIG5vcGluZyB0ZW1wbGF0ZVxuY29uc3Qge3dnQXJ0aWNsZVBhdGgsIHdnU2NyaXB0fSA9IG13LmNvbmZpZy5nZXQoKTtcbmNvbnN0IGFydGljbGVSZWdleDogUmVnRXhwID0gbmV3IFJlZ0V4cChgJHt3Z0FydGljbGVQYXRoLnJlcGxhY2UoJyQxJywgJycpfShbXiNdKylgKTtcbmNvbnN0IHNjcmlwdFJlZ2V4OiBSZWdFeHAgPSBuZXcgUmVnRXhwKGBeJHt3Z1NjcmlwdH1cXFxcP3RpdGxlPShbXiMmXSspYCk7XG5cbmNvbnN0IGdlbmVyYXRlVXNlckxpbmtzID0gKCRjb250ZW50OiBKUXVlcnkpOiBSZWNvcmQ8c3RyaW5nLCBKUXVlcnlbXT4gPT4ge1xuXHQvLyBGaW5kIGFsbCBcInVzZXJcIiBsaW5rcyBhbmQgc2F2ZSB0aGVtIGluIHVzZXJMaW5rcyA6IHsgJ3VzZXJzJzogWzxsaW5rMT4sIDxsaW5rMj4sIC4uLl0sICd1c2VyMic6IFs8bGluazM+LCA8bGluazM+LCAuLi5dLCAuLi4gfVxuXHRjb25zdCB1c2VyTGlua3M6IFJlY29yZDxzdHJpbmcsIEpRdWVyeVtdPiA9IHt9O1xuXG5cdGZvciAoY29uc3QgZWxlbWVudCBvZiAkY29udGVudC5maW5kKCdhJykpIHtcblx0XHRjb25zdCAkZWxlbWVudDogSlF1ZXJ5PEhUTUxBbmNob3JFbGVtZW50PiA9ICQoZWxlbWVudCk7XG5cdFx0aWYgKFxuXHRcdFx0JGVsZW1lbnQuaGFzQ2xhc3MoJ213LWNoYW5nZXNsaXN0LWRhdGUnKSB8fFxuXHRcdFx0JGVsZW1lbnQuaGFzQ2xhc3MoJ2V4dC1kaXNjdXNzaW9udG9vbHMtaW5pdC10aW1lc3RhbXBsaW5rJykgfHxcblx0XHRcdCRlbGVtZW50LnBhcmVudCgnc3BhbicpLmhhc0NsYXNzKCdtdy1oaXN0b3J5LXVuZG8nKSB8fFxuXHRcdFx0JGVsZW1lbnQucGFyZW50KCdzcGFuJykuaGFzQ2xhc3MoJ213LXJvbGxiYWNrLWxpbmsnKVxuXHRcdCkge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXG5cdFx0Y29uc3QgaHJlZjogc3RyaW5nIHwgdW5kZWZpbmVkID0gJGVsZW1lbnQuYXR0cignaHJlZicpO1xuXHRcdGlmICghaHJlZikge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXHRcdGlmIChtdy51dGlsLmlzSVB2NkFkZHJlc3MoaHJlZi5yZXBsYWNlKC9eKD86aHR0cHM/OlxcL1xcLykvaSwgJycpKSkge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXG5cdFx0Ly8gT3B0aW1pemF0aW9uOiBUcnVzdCBtdy11c2VybGluayBjbGFzcyB0byBiZSBpbnRlcm5hbCwgc2tpcCBleHBlbnNpdmUgY2hlY2tzXG5cdFx0aWYgKCFlbGVtZW50LmNsYXNzTGlzdC5jb250YWlucygnbXctdXNlcmxpbmsnKSkge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0Ly8gTWF5YmUgYWJzb2x1dGUgVVJMXG5cdFx0XHRcdC8vIFVzZSBuYXRpdmUgVVJMIGZvciBiZXR0ZXIgcGVyZm9ybWFuY2UgdGhhbiBNd1VyaSwgYW5kIGNoZWNrIG9ubHkgaWYgbG9va3MgbGlrZSBhYnNvbHV0ZVxuXHRcdFx0XHRpZiAoaHJlZi5pbmNsdWRlcygnOi8vJykgfHwgaHJlZi5zdGFydHNXaXRoKCcvLycpKSB7XG5cdFx0XHRcdFx0Y29uc3QgdXJsID0gbmV3IFVSTChocmVmLCBsb2NhdGlvbi5ocmVmKTtcblx0XHRcdFx0XHRpZiAodXJsLmhvc3QgIT09IGxvY2F0aW9uLmhvc3QpIHtcblx0XHRcdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0fSBjYXRjaCB7XG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdGxldCBwYWdlVGl0bGU6IHN0cmluZyB8IHVuZGVmaW5lZDtcblx0XHRpZiAoYXJ0aWNsZVJlZ2V4LnRlc3QoaHJlZikpIHtcblx0XHRcdGNvbnN0IG1hdGNoOiBSZWdFeHBFeGVjQXJyYXkgPSBhcnRpY2xlUmVnZXguZXhlYyhocmVmKSBhcyBSZWdFeHBFeGVjQXJyYXk7XG5cdFx0XHRwYWdlVGl0bGUgPSBtYXRjaFsxXSBhcyBzdHJpbmc7XG5cdFx0fSBlbHNlIGlmIChzY3JpcHRSZWdleC50ZXN0KGhyZWYpKSB7XG5cdFx0XHRjb25zdCBtYXRjaDogUmVnRXhwRXhlY0FycmF5ID0gc2NyaXB0UmVnZXguZXhlYyhocmVmKSBhcyBSZWdFeHBFeGVjQXJyYXk7XG5cdFx0XHRwYWdlVGl0bGUgPSBtYXRjaFsxXSBhcyBzdHJpbmc7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblxuXHRcdHBhZ2VUaXRsZSA9IGRlY29kZVVSSUNvbXBvbmVudChwYWdlVGl0bGUpLnJlcGxhY2UoL18vZywgJyAnKTtcblxuXHRcdGNvbnN0IHVzZXJFeGVjQXJyYXk6IFJlZ0V4cEV4ZWNBcnJheSB8IG51bGwgPSB1c2VyVGl0bGVSZWdleC5leGVjKHBhZ2VUaXRsZSk7XG5cdFx0aWYgKCF1c2VyRXhlY0FycmF5IHx8IHR5cGVvZiB1c2VyRXhlY0FycmF5WzJdICE9PSAnc3RyaW5nJykge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXG5cdFx0bGV0IHVzZXI6IHN0cmluZyA9IHVzZXJFeGVjQXJyYXlbMl0uc2xpY2UoMCwgMSkudG9VcHBlckNhc2UoKSArIHVzZXJFeGVjQXJyYXlbMl0uc2xpY2UoMSk7XG5cdFx0aWYgKG13LnV0aWwuaXNJUHY2QWRkcmVzcyh1c2VyKSkge1xuXHRcdFx0dXNlciA9IHVzZXIudG9VcHBlckNhc2UoKTtcblx0XHR9XG5cblx0XHR1c2VyTGlua3NbdXNlcl0gPz89IFtdO1xuXG5cdFx0KHVzZXJMaW5rc1t1c2VyXSBhcyAodHlwZW9mIHVzZXJMaW5rcylba2V5b2YgdHlwZW9mIHVzZXJMaW5rc10pW1xuXHRcdFx0KHVzZXJMaW5rc1t1c2VyXSBhcyAodHlwZW9mIHVzZXJMaW5rcylba2V5b2YgdHlwZW9mIHVzZXJMaW5rc10pLmxlbmd0aFxuXHRcdF0gPSAkZWxlbWVudDsgLy8gUmVwbGFjZSBBcnJheSNwdXNoIHRvIGF2b2lkIGNvcmUtanMgcG9seWZpbGxpbmdcblx0fVxuXG5cdHJldHVybiB1c2VyTGlua3M7XG59O1xuXG5leHBvcnQge2dlbmVyYXRlVXNlckxpbmtzfTtcbiIsICJpbXBvcnQge21hcmtCbG9ja2VkSVBMaW5rcywgbWFya0Jsb2NrZWRVc2VyTGlua3N9IGZyb20gJy4vdXRpbC9tYXJrVXNlckxpbmtzJztcbmltcG9ydCB7Z2VuZXJhdGVVc2VyTGlua3N9IGZyb20gJy4vdXRpbC9nZW5lcmF0ZVVzZXJMaW5rcyc7XG5cbmNvbnN0IG1hcmtCbG9ja2VkVXNlciA9ICgkY29udGVudDogSlF1ZXJ5KTogdm9pZCA9PiB7XG5cdC8vIEZpbmQgYWxsIFwidXNlclwiIGxpbmtzIGFuZCBzYXZlIHRoZW0gaW4gdXNlckxpbmtzIDogeyAndXNlcnMnOiBbPGxpbmsxPiwgPGxpbmsyPiwgLi4uXSwgJ3VzZXIyJzogWzxsaW5rMz4sIDxsaW5rMz4sIC4uLl0sIC4uLiB9XG5cdGNvbnN0IHVzZXJMaW5rczogUmVjb3JkPHN0cmluZywgSlF1ZXJ5W10+ID0gZ2VuZXJhdGVVc2VyTGlua3MoJGNvbnRlbnQpO1xuXG5cdG1hcmtCbG9ja2VkVXNlckxpbmtzKHVzZXJMaW5rcyk7XG5cdG1hcmtCbG9ja2VkSVBMaW5rcyh1c2VyTGlua3MpO1xufTtcblxuZXhwb3J0IHttYXJrQmxvY2tlZFVzZXJ9O1xuIiwgImltcG9ydCB7bWFya0Jsb2NrZWRVc2VyfSBmcm9tICcuL21hcmtCbG9ja2VkVXNlcic7XG5cbmNvbnN0IHt3Z0FjdGlvbiwgd2dOYW1lc3BhY2VOdW1iZXJ9ID0gbXcuY29uZmlnLmdldCgpO1xuXG5jb25zdCBhZGRIb29rID0gKCk6IHZvaWQgPT4ge1xuXHRsZXQgaXNJbml0OiBib29sZWFuID0gZmFsc2U7XG5cblx0bXcuaG9vaygnd2lraXBhZ2UuY29udGVudCcpLmFkZChmdW5jdGlvbiBtYXJrQmxvY2tlZCgkY29udGVudCk6IHZvaWQge1xuXHRcdGlmIChpc0luaXQpIHtcblx0XHRcdHJldHVybjtcblx0XHR9XG5cdFx0aXNJbml0ID0gdHJ1ZTtcblxuXHRcdC8vIE9uIHRoZSBmaXJzdCBjYWxsIGFmdGVyIGluaXRpYWwgcGFnZSBsb2FkLCBjb250YWluZXIgaXMgbXcudXRpbC4kY29udGVudFxuXHRcdC8vIFVzZWQgdG8gbGltaXQgbWFpbnNwYWNlIGFjdGl2aXR5IHRvIGp1c3QgdGhlIGRpZmYgZGVmaW5pdGlvbnNcblx0XHRpZiAod2dBY3Rpb24gPT09ICd2aWV3JyAmJiB3Z05hbWVzcGFjZU51bWJlciA9PT0gMCkge1xuXHRcdFx0JGNvbnRlbnQgPSAkY29udGVudC5maW5kKCcuZGlmZi10aXRsZScpO1xuXHRcdH1cblx0XHQvLyBPbiBwYWdlIGxvYWQsIGFsc28gdXBkYXRlIHRoZSBuYW1lc3BhY2UgdGFiXG5cdFx0JGNvbnRlbnQgPSAkY29udGVudC5hZGQoJyNjYS1uc3RhYi11c2VyJyk7XG5cblx0XHRtYXJrQmxvY2tlZFVzZXIoJGNvbnRlbnQpO1xuXHR9KTtcbn07XG5cbmV4cG9ydCB7YWRkSG9va307XG4iLCAiY29uc3QgY2xlYXJPbGRLZXlzID0gKCk6IHZvaWQgPT4ge1xuXHRpZiAobXcuc3RvcmFnZS5nZXRPYmplY3QoJ2V4dC5nYWRnZXQuTWFya0Jsb2NrZWRfb2xkS2V5c0NsZWFyZWQnKSkge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGZvciAoY29uc3Qga2V5IGluIGxvY2FsU3RvcmFnZSkge1xuXHRcdGlmIChPYmplY3QuaGFzT3duKGxvY2FsU3RvcmFnZSwga2V5KSkge1xuXHRcdFx0aWYgKFxuXHRcdFx0XHRrZXkuc3RhcnRzV2l0aCgnZXh0LmdhZGdldC5NYXJrQmxvY2tlZF9pc0xvY2tlZC0nKSB8fFxuXHRcdFx0XHRrZXkuc3RhcnRzV2l0aCgnX0VYUElSWV9leHQuZ2FkZ2V0Lk1hcmtCbG9ja2VkX2lzTG9ja2VkLScpXG5cdFx0XHQpIHtcblx0XHRcdFx0bG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oa2V5KTtcblx0XHRcdH1cblxuXHRcdFx0Ly8gaWYgKFxuXHRcdFx0Ly8gXHRrZXkuc3RhcnRzV2l0aCgnZXh0LmdhZGdldC5NYXJrQmxvY2tlZF9pc0Jsb2NrZWQtJykgfHxcblx0XHRcdC8vIFx0a2V5LnN0YXJ0c1dpdGgoJ19FWFBJUllfZXh0LmdhZGdldC5NYXJrQmxvY2tlZF9pc0Jsb2NrZWQtJylcblx0XHRcdC8vICkge1xuXHRcdFx0Ly8gXHRsb2NhbFN0b3JhZ2UucmVtb3ZlSXRlbShrZXkpO1xuXHRcdFx0Ly8gfVxuXHRcdH1cblx0fVxuXG5cdG13LnN0b3JhZ2Uuc2V0T2JqZWN0KCdleHQuZ2FkZ2V0Lk1hcmtCbG9ja2VkX29sZEtleXNDbGVhcmVkJywgdHJ1ZSk7XG59O1xuXG5leHBvcnQge2NsZWFyT2xkS2V5c307XG4iLCAiaW1wb3J0IHthZGRIb29rfSBmcm9tICcuL21vZHVsZXMvYWRkSG9vayc7XG5pbXBvcnQge2NsZWFyT2xkS2V5c30gZnJvbSAnLi9tb2R1bGVzL3V0aWwvY2xlYXJPbGRLZXlzJztcblxuaWYgKCFbJ2VkaXQnLCAnc3VibWl0J10uaW5jbHVkZXMobXcuY29uZmlnLmdldCgnd2dBY3Rpb24nKSkpIHtcblx0YWRkSG9vaygpO1xufVxuXG4vLyBhZGQgYSBvbmUtdGltZSBmdW5jdGlvbiB0byBjbGVhciBvbGQgbG9jYWxTdG9yYWdlIGtleXNcbmlmICghbXcuc3RvcmFnZS5nZXRPYmplY3QoJ2V4dC5nYWRnZXQuTWFya0Jsb2NrZWRfb2xkS2V5c0NsZWFyZWQnKSkge1xuXHR2b2lkIGNsZWFyT2xkS2V5cygpO1xufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0MsSUFBQUEseUJBQTBCO0FBQzFCLElBQUFDLHVCQUF3QixDQUFDLEdBQUcsQ0FBQztBQUM3QixJQUFBQyxvQkFBcUI7QUFDckIsSUFBQUMsVUFBVzs7QUNIWixJQUFBQyxvQkFBd0JDLFFBQUEsaUJBQUE7QUFFeEIsSUFBTUMsT0FBQSxHQUFjRixrQkFBQUcsV0FBQSxlQUFBQyxPQUFpQ0wsT0FBTyxDQUFFOztBQ0Q5RCxJQUFNTSxnQkFBQSw0QkFBQTtBQUFBLE1BQUFDLE9BQUFDLGtCQUFnQixXQUFPQyxNQUFpQjtBQUM3QyxVQUFNQyxTQUErQjtNQUNwQ0MsUUFBUTtNQUNSQyxRQUFRO01BQ1JDLGVBQWU7TUFDZkMsTUFBTTtNQUNOTDtNQUNBTSxTQUFTO01BQ1RDLFFBQVEsQ0FBQyxNQUFNLFVBQVUsVUFBVSxnQkFBZ0IsYUFBYSxNQUFNO01BQ3RFQyxTQUFTO01BQ1RDLFFBQVE7SUFDVDtBQUVBLFdBQUEsTUFBYWYsSUFBSWdCLElBQUlULE1BQU07RUFDNUIsQ0FBQTtBQUFBLFNBQUEsU0FkTUosZUFBQWMsSUFBQTtBQUFBLFdBQUFiLEtBQUFjLE1BQUEsTUFBQUMsU0FBQTtFQUFBO0FBQUEsR0FBQTtBQWdCTixJQUFNQyxrQkFBQSw0QkFBQTtBQUFBLE1BQUFDLFFBQUFoQixrQkFBa0IsV0FBT2lCLFNBQStCO0FBQzdELFVBQU1mLFNBQStCO01BQ3BDQyxRQUFRO01BQ1JDLFFBQVE7TUFDUkMsZUFBZTtNQUNmQyxNQUFNO01BQ05XO01BQ0FWLFNBQVM7TUFDVEMsUUFBUSxDQUFDLE1BQU0sVUFBVSxVQUFVLGdCQUFnQixhQUFhLE1BQU07TUFDdEVDLFNBQVM7TUFDVEMsUUFBUTtJQUNUO0FBRUEsV0FBQSxNQUFhZixJQUFJZ0IsSUFBSVQsTUFBTTtFQUM1QixDQUFBO0FBQUEsU0FBQSxTQWRNYSxpQkFBQUcsS0FBQTtBQUFBLFdBQUFGLE1BQUFILE1BQUEsTUFBQUMsU0FBQTtFQUFBO0FBQUEsR0FBQTs7QUNsQk4sSUFBQUsscUJBQXVCekIsUUFBQSxpQkFBQTtBQUV2QixJQUFNMEIsa0JBQWtCQSxNQUFNO0FBQzdCLFNBQU87SUFDTkMsV0FBQSxHQUFVRixtQkFBQUcsVUFBUztNQUNsQkMsSUFBSTtNQUNKLFdBQVc7TUFDWCxXQUFXO0lBQ1osQ0FBQztJQUNEQyxVQUFBLEdBQVNMLG1CQUFBRyxVQUFTO01BQ2pCQyxJQUFJO01BQ0osV0FBVztNQUNYLFdBQVc7SUFDWixDQUFDO0lBQ0RFLFVBQUEsR0FBU04sbUJBQUFHLFVBQVM7TUFDakJDLElBQUk7TUFDSkcsSUFBSTtJQUNMLENBQUM7SUFDREMsSUFBQSxHQUFHUixtQkFBQUcsVUFBUztNQUNYQyxJQUFJO01BQ0pHLElBQUk7SUFDTCxDQUFDO0lBQ0RFLElBQUEsR0FBR1QsbUJBQUFHLFVBQVM7TUFDWEMsSUFBSTtNQUNKRyxJQUFJO0lBQ0wsQ0FBQztFQUNGO0FBQ0Q7QUFFQSxJQUFNRyxlQUFlVCxnQkFBZ0I7QUFFckMsSUFBTVUsYUFBZ0RDLFNBQVE7QUFDN0QsU0FBT0YsYUFBYUUsR0FBRyxLQUFLQTtBQUM3Qjs7QUMvQkEsSUFBTUMsVUFBV0MsT0FBc0I7QUFDdEMsU0FBT0EsS0FBSyxJQUFBLElBQUFwQyxPQUFRb0MsQ0FBQyxJQUFBLEdBQUFwQyxPQUFRb0MsQ0FBQztBQUMvQjtBQUVBLElBQU1DLFVBQVdDLFFBQXVCO0FBQ3ZDLE1BQUlDLEtBQWFDLEtBQUtDLE1BQU1ILEtBQUssR0FBRztBQUNwQyxNQUFJLENBQUNDLElBQUk7QUFDUixXQUFBLEdBQUF2QyxPQUFVd0MsS0FBS0MsTUFBTUgsS0FBSyxHQUFHLENBQUMsRUFBQXRDLE9BQUdpQyxXQUFXLEdBQUcsQ0FBQztFQUNqRDtBQUVBLE1BQUlTLEtBQWFGLEtBQUtDLE1BQU1GLEtBQUssRUFBRTtBQUNuQ0EsUUFBTTtBQUVOLFFBQU1JLEtBQWFILEtBQUtDLE1BQU1DLEtBQUssRUFBRTtBQUNyQ0EsUUFBTTtBQUVOLE1BQUlDLElBQUk7QUFDUCxXQUFBLEdBQUEzQyxPQUFVMkMsTUFBTUEsS0FBSyxLQUFBLElBQUEzQyxPQUFTbUMsUUFBUU8sRUFBRSxDQUFDLElBQUssR0FBRyxFQUFBMUMsT0FBR2lDLFdBQVcsR0FBRyxDQUFDO0VBQ3BFO0FBRUEsU0FBQSxHQUFBakMsT0FBVTBDLElBQUUsR0FBQSxFQUFBMUMsT0FBSW1DLFFBQVFJLEVBQUUsQ0FBQztBQUM1QjtBQUdBLElBQU1LLFVBQVdDLFlBQTJCO0FBQzNDLFFBQU1DLElBQXNCRCxPQUMxQkUsUUFBUSxPQUFPLEVBQUUsRUFDakJDLE1BQU0sMENBQTBDO0FBRWxELFNBQU8sSUFBSUMsS0FDVkEsS0FBS0MsSUFDSixDQUFFSixFQUFFLENBQUMsR0FDTCxDQUFFQSxFQUFFLENBQUMsSUFBZSxHQUNwQixDQUFFQSxFQUFFLENBQUMsR0FDTCxDQUFFQSxFQUFFLENBQUMsR0FDTCxDQUFFQSxFQUFFLENBQUMsR0FDTCxDQUFFQSxFQUFFLENBQUMsQ0FDTixDQUNELEVBQUVLLFFBQVE7QUFDWDs7QUN4Q08sSUFBTUMsZ0JBQWdCO0FBQ3RCLElBQU1DLGtCQUFrQjtBQUN4QixJQUFNQyxlQUFlOztBQ001QixJQUFNQyxrQkFBa0JBLENBQUM7RUFDeEJDO0VBQ0FDO0VBQ0FyRDtBQUNELE1BSVk7QUFBQSxNQUFBc0Q7QUFFWCxNQUFJLEdBQUFBLGtCQUFDRixTQUFTLE9BQU8sT0FBQSxRQUFBRSxvQkFBQSxVQUFoQkEsZ0JBQW1CQyxTQUFRO0FBQy9CO0VBQ0Q7QUFBQSxNQUFBQyxZQUFBQywyQkFFb0JMLFNBQVMsT0FBTyxFQUFFRyxNQUFBLEdBQUFHO0FBQUEsTUFBQTtBQUF0QyxTQUFBRixVQUFBN0IsRUFBQSxHQUFBLEVBQUErQixRQUFBRixVQUFBRyxFQUFBLEdBQUFDLFFBQThDO0FBQUEsWUFBbkNDLFFBQUFILE1BQUFJO0FBQ1YsWUFBTUMsaUJBQTBCLE9BQU9GLE1BQU1HLGlCQUFpQixZQUFZSCxNQUFNRyxpQkFBaUI7QUFFakcsVUFBSUMsWUFBb0JoQjtBQUN4QixVQUFJaUIsWUFBb0I7QUFDeEIsVUFBSUwsTUFBTU0sT0FBT0MsV0FBVyxJQUFJLEdBQUc7QUFDbEMsWUFBSSxDQUFDTCxnQkFBZ0I7QUFDcEJFLHNCQUFZakI7UUFDYjtBQUNBa0Isb0JBQVlyQyxXQUFXLFVBQVU7TUFDbEMsT0FBTztBQUNOLFlBQUksQ0FBQ2tDLGdCQUFnQjtBQUNwQkUsc0JBQVlmO1FBQ2I7QUFDQWdCLG9CQUFZakMsUUFBUU8sUUFBUXFCLE1BQU1NLE1BQU0sSUFBSTNCLFFBQVFxQixNQUFNUSxTQUFTLENBQUM7TUFDckU7QUFFQSxVQUFJQyxNQUFjekMsV0FBVyxTQUFTLEVBQ3BDYyxRQUFRLE1BQU11QixTQUFTLEVBQ3ZCdkIsUUFBUSxNQUFNa0IsTUFBTVUsRUFBRSxFQUN0QjVCLFFBQVEsTUFBTWtCLE1BQU1XLE1BQU0sRUFDMUI3QixRQUFRLE1BQU1WLFFBQVFZLEtBQUs0QixJQUFJLElBQUlqQyxRQUFRcUIsTUFBTVEsU0FBUyxDQUFDLENBQUM7QUFDOURDLFlBQU1QLGlCQUFpQk8sSUFBSTNCLFFBQVEsTUFBTWQsV0FBVyxTQUFTLENBQUMsSUFBSXlDLElBQUkzQixRQUFRLE1BQU0sRUFBRTtBQUV0RixZQUFNK0IsU0FBK0JyQixVQUFVckQsU0FBQSxRQUFBQSxTQUFBLFNBQUFBLE9BQVE2RCxNQUFNYyxJQUFJO0FBQ2pFLFVBQUksQ0FBQ0QsUUFBUTtBQUNaO01BQ0Q7QUFBQSxVQUFBRSxhQUFBbkIsMkJBRW9CaUIsTUFBQSxHQUFBRztBQUFBLFVBQUE7QUFBcEIsYUFBQUQsV0FBQWpELEVBQUEsR0FBQSxFQUFBa0QsU0FBQUQsV0FBQWpCLEVBQUEsR0FBQUMsUUFBNEI7QUFBQSxnQkFBakJrQixRQUFBRCxPQUFBZjtBQUlWZ0IsZ0JBQU1DLFNBQVNkLFNBQVMsRUFBRWUsS0FBSyxTQUFTRixNQUFNRSxLQUFLLE9BQU8sSUFBSVYsR0FBRztRQUNsRTtNQUFBLFNBQUFXLEtBQUE7QUFBQUwsbUJBQUFNLEVBQUFELEdBQUE7TUFBQSxVQUFBO0FBQUFMLG1CQUFBTyxFQUFBO01BQUE7SUFDRDtFQUFBLFNBQUFGLEtBQUE7QUFBQXpCLGNBQUEwQixFQUFBRCxHQUFBO0VBQUEsVUFBQTtBQUFBekIsY0FBQTJCLEVBQUE7RUFBQTtBQUNEOztBQ3REQSxJQUFNQyx1QkFBd0IvQixlQUF3QztBQUVyRSxNQUFJZ0MsUUFBa0JDLE9BQU9DLEtBQUtsQyxTQUFTO0FBQzNDLE1BQUksQ0FBQ2dDLE1BQU1HLFFBQVE7QUFDbEI7RUFDRDtBQUVBLFFBQU1DLFdBQW9DLENBQUE7QUFFMUMsUUFBTUMsZUFBeUIsQ0FBQTtBQUMvQixXQUFBQyxLQUFBLEdBQUFDLFNBQW1CUCxPQUFBTSxLQUFBQyxPQUFBSixRQUFBRyxNQUFPO0FBQUEsUUFBQUU7QUFBMUIsVUFBV2xCLE9BQUFpQixPQUFBRCxFQUFBO0FBQ1YsUUFBSUcsWUFBWTtBQUVoQixVQUFNQyxTQUFTQyxHQUFHQyxRQUFRQyxVQUFrQjVHLG9CQUFvQnFGLElBQUk7QUFHcEUsUUFBSW9CLFdBQUFGLGdCQUFVRSxPQUFPLE9BQU8sT0FBQSxRQUFBRixrQkFBQSxVQUFkQSxjQUFpQnRDLFFBQVE7QUFDdENKLHNCQUFnQjtRQUFDQyxVQUFVMkM7UUFBUTFDO01BQVMsQ0FBQztBQUM3Q3lDLGtCQUFZO0lBQ2I7QUFFQSxRQUFJLENBQUNBLFdBQVc7QUFDZkosbUJBQWFBLGFBQWFGLE1BQU0sSUFBSWI7SUFDckM7RUFDRDtBQUNBVSxVQUFRSztBQUdSLFNBQU9MLE1BQU1HLFFBQVE7QUFDcEIsVUFBTXhFLFVBQVVxRSxNQUFNYyxPQUFPLEdBQUcsRUFBRTtBQUNsQyxRQUFJLENBQUNuRixRQUFRd0UsUUFBUTtBQUNwQjtJQUNEO0FBRUFDLGFBQVNBLFNBQVNELE1BQU0sSUFBQXpGLGtDQUFJLGFBQTJCO0FBQ3RELFVBQUk7QUFBQSxZQUFBcUc7QUFDSCxjQUFNaEQsV0FBQSxNQUFrQnRDLGdCQUFnQkUsT0FBTztBQUMvQyxjQUFNcUYsZUFBa0UsQ0FBQztBQUFBLFlBQUFDLGFBQUE3QywyQkFDdER6QyxPQUFBLEdBQUF1RjtBQUFBLFlBQUE7QUFBbkIsZUFBQUQsV0FBQTNFLEVBQUEsR0FBQSxFQUFBNEUsU0FBQUQsV0FBQTNDLEVBQUEsR0FBQUMsUUFBNEI7QUFBQSxrQkFBakJlLE9BQUE0QixPQUFBekM7QUFDVnVDLHlCQUFhMUIsSUFBSSxJQUFJO2NBQUM2QixPQUFPO2dCQUFDakQsUUFBUSxDQUFBO2NBQUU7WUFBQztVQUMxQztRQUFBLFNBQUEwQixLQUFBO0FBQUFxQixxQkFBQXBCLEVBQUFELEdBQUE7UUFBQSxVQUFBO0FBQUFxQixxQkFBQW5CLEVBQUE7UUFBQTtBQUVBLGFBQUFpQixtQkFBSWhELFNBQVMsT0FBTyxPQUFBLFFBQUFnRCxxQkFBQSxVQUFoQkEsaUJBQW1CN0MsUUFBUTtBQUM5QkosMEJBQWdCO1lBQUNDO1lBQVVDO1VBQVMsQ0FBQztBQUFBLGNBQUFvRCxhQUFBaEQsMkJBRWpCTCxTQUFTLE9BQU8sRUFBRUcsTUFBQSxHQUFBbUQ7QUFBQSxjQUFBO0FBQXRDLGlCQUFBRCxXQUFBOUUsRUFBQSxHQUFBLEVBQUErRSxTQUFBRCxXQUFBOUMsRUFBQSxHQUFBQyxRQUE4QztBQUFBLG9CQUFuQ0MsUUFBQTZDLE9BQUE1QztBQUNWLGtCQUFJRCxNQUFNYyxNQUFNO0FBQUEsb0JBQUFnQztBQUNmLHNCQUFNcEQsVUFBQW9ELHdCQUFTTixhQUFheEMsTUFBTWMsSUFBSSxPQUFBLFFBQUFnQywwQkFBQSxTQUFBLFNBQXZCQSxzQkFBMEJILE1BQU1qRDtBQUMvQyxvQkFBSUEsUUFBUTtBQUNYQSx5QkFBT0EsT0FBT2lDLE1BQU0sSUFBSTNCO2dCQUN6QjtjQUNEO1lBQ0Q7VUFBQSxTQUFBb0IsS0FBQTtBQUFBd0IsdUJBQUF2QixFQUFBRCxHQUFBO1VBQUEsVUFBQTtBQUFBd0IsdUJBQUF0QixFQUFBO1VBQUE7UUFDRDtBQUVBLGlCQUFBeUIsTUFBQSxHQUFBQyxrQkFBNEJ2QixPQUFPd0IsUUFBUVQsWUFBWSxHQUFBTyxNQUFBQyxnQkFBQXJCLFFBQUFvQixPQUFHO0FBQTFELGdCQUFXLENBQUNqQyxNQUFNYixLQUFLLElBQUErQyxnQkFBQUQsR0FBQTtBQUN0QlosYUFBR0MsUUFBUWMsVUFBa0J6SCxvQkFBb0JxRixNQUFNYixPQUFPLEtBQUssRUFBRTtRQUN0RTtNQUNELFNBQVNrRCxPQUFnQjtBQUN4QkMsZ0JBQVFELE1BQU0sNkJBQTZCQSxLQUFLO01BQ2pEO0lBQ0QsQ0FBQTtFQUNEO0FBRUEsT0FBQWpILGtCQUFNLGFBQVk7QUFDakIsYUFBQW1ILE1BQUEsR0FBQUMsWUFBc0IxQixVQUFBeUIsTUFBQUMsVUFBQTNCLFFBQUEwQixPQUFVO0FBQWhDLFlBQVdFLFVBQUFELFVBQUFELEdBQUE7QUFDVixVQUFJO0FBQ0gsY0FBTUUsUUFBUTtNQUNmLFFBQVE7TUFBQztJQUNWO0VBQ0QsQ0FBQSxFQUFHO0FBQ0o7QUFFQSxJQUFNQyxxQkFBc0JoRSxlQUF3QztBQUVuRSxRQUFNZ0MsUUFBa0JDLE9BQU9DLEtBQUtsQyxTQUFTO0FBQzdDLE1BQUksQ0FBQ2dDLE1BQU1HLFFBQVE7QUFDbEI7RUFDRDtBQUVBLFFBQU1DLFdBQW9DLENBQUE7QUFHMUMsU0FBT0osTUFBTUcsUUFBUTtBQUNwQixVQUFNeEUsVUFBVXFFLE1BQU1jLE9BQU8sR0FBRyxFQUFFO0FBQ2xDLFFBQUksQ0FBQ25GLFFBQVF3RSxRQUFRO0FBQ3BCO0lBQ0Q7QUFBQSxRQUFBOEIsYUFBQTdELDJCQUVpQnpDLE9BQUEsR0FBQXVHO0FBQUEsUUFBQTtBQUFqQixXQUFBRCxXQUFBM0YsRUFBQSxHQUFBLEVBQUE0RixTQUFBRCxXQUFBM0QsRUFBQSxHQUFBQyxRQUEwQjtBQUFBLFlBQWpCNUQsT0FBQXVILE9BQUF6RDtBQUNSLFlBQUksQ0FBQ2tDLEdBQUd3QixLQUFLQyxjQUFjekgsSUFBSSxLQUFLLENBQUNnRyxHQUFHd0IsS0FBS0UsY0FBYzFILElBQUksR0FBRztBQUNqRTtRQUNEO0FBRUEsWUFBSWdHLEdBQUd3QixLQUFLRSxjQUFjMUgsSUFBSSxHQUFHO0FBQ2hDQSxpQkFBT0EsS0FBSzJILFlBQVk7UUFDekI7QUFFQSxjQUFNNUIsU0FBU0MsR0FBR0MsUUFBUUMsVUFBa0I1RyxvQkFBb0JVLElBQUk7QUFFcEUsWUFBSStGLFFBQVE7QUFBQSxjQUFBNkI7QUFDWCxlQUFBQSxpQkFBSTdCLE9BQU8sT0FBTyxPQUFBLFFBQUE2QixtQkFBQSxVQUFkQSxlQUFpQnJFLFFBQVE7QUFDNUJKLDRCQUFnQjtjQUFDQyxVQUFVMkM7Y0FBUTFDO1lBQVMsQ0FBQztVQUM5QztBQUVBO1FBQ0Q7QUFFQW9DLGlCQUFTQSxTQUFTRCxNQUFNLElBQUF6RixrQ0FBSSxhQUEyQjtBQUN0RCxjQUFJO0FBQUEsZ0JBQUE4SDtBQUNILGtCQUFNekUsV0FBQSxNQUFrQnZELGNBQWNHLElBQUk7QUFFMUMsaUJBQUE2SCxtQkFBSXpFLFNBQVMsT0FBTyxPQUFBLFFBQUF5RSxxQkFBQSxVQUFoQkEsaUJBQW1CdEUsUUFBUTtBQUM5QkosOEJBQWdCO2dCQUFDQztnQkFBVUM7Z0JBQVdyRDtjQUFJLENBQUM7QUFBQSxrQkFBQThILGFBQUFyRSwyQkFFdkJMLFNBQVMsT0FBTyxFQUFFRyxNQUFBLEdBQUF3RTtBQUFBLGtCQUFBO0FBQXRDLHFCQUFBRCxXQUFBbkcsRUFBQSxHQUFBLEVBQUFvRyxTQUFBRCxXQUFBbkUsRUFBQSxHQUFBQyxRQUE4QztBQUFBLHdCQUFuQ0MsUUFBQWtFLE9BQUFqRTtBQUNWLHNCQUFJRCxNQUFNYyxNQUFNO0FBQ2ZxQix1QkFBR0MsUUFBUWMsVUFBa0J6SCxvQkFBb0J1RSxNQUFNYyxNQUFNdkIsVUFBVSxLQUFLLEVBQUU7a0JBQy9FO2dCQUNEO2NBQUEsU0FBQTZCLEtBQUE7QUFBQTZDLDJCQUFBNUMsRUFBQUQsR0FBQTtjQUFBLFVBQUE7QUFBQTZDLDJCQUFBM0MsRUFBQTtjQUFBO1lBQ0Q7VUFDRCxTQUFTNkIsT0FBZ0I7QUFDeEJDLG9CQUFRRCxNQUFNLDZCQUE2QkEsS0FBSztVQUNqRDtRQUNELENBQUE7TUFDRDtJQUFBLFNBQUEvQixLQUFBO0FBQUFxQyxpQkFBQXBDLEVBQUFELEdBQUE7SUFBQSxVQUFBO0FBQUFxQyxpQkFBQW5DLEVBQUE7SUFBQTtFQUNEO0FBRUEsT0FBQXBGLGtCQUFNLGFBQVk7QUFDakIsYUFBQWlJLE1BQUEsR0FBQUMsYUFBc0J4QyxVQUFBdUMsTUFBQUMsV0FBQXpDLFFBQUF3QyxPQUFVO0FBQWhDLFlBQVdaLFVBQUFhLFdBQUFELEdBQUE7QUFDVixVQUFJO0FBQ0gsY0FBTVosUUFBUTtNQUNmLFFBQVE7TUFBQztJQUNWO0VBQ0QsQ0FBQSxFQUFHO0FBQ0o7O0FDMUlBLElBQU1jLDhCQUE4QkEsTUFBZ0I7QUFDbkQsUUFBTTtJQUFDQztFQUFjLElBQUluQyxHQUFHb0MsT0FBTzFILElBQUk7QUFFdkMsUUFBTTJILHVCQUFnQyxDQUFBO0FBRXRDLFdBQUFDLE1BQUEsR0FBQUMsbUJBQThCakQsT0FBT3dCLFFBQVFxQixjQUFjLEdBQUFHLE1BQUFDLGlCQUFBL0MsUUFBQThDLE9BQUc7QUFBOUQsVUFBVyxDQUFDRSxXQUFXQyxFQUFFLElBQUFGLGlCQUFBRCxHQUFBO0FBQ3hCLFFBQUksQ0FBU2pKLHFCQUFxQnFKLFNBQVNELEVBQUUsR0FBRztBQUMvQztJQUNEO0FBRUFKLHlCQUFvQkEscUJBQW9CN0MsTUFBTSxJQUFBLEdBQUE1RixPQUFPb0csR0FBR3dCLEtBQUttQixhQUFhSCxVQUFVN0YsUUFBUSxNQUFNLEdBQUcsQ0FBQyxHQUFDLEdBQUE7RUFDeEc7QUFFQSxTQUFPMEY7QUFDUjs7QUNaQSxJQUFNTyxzQkFBZ0NWLDRCQUE0QjtBQUVsRSxJQUFNVyxpQkFBeUIsSUFBSUMsT0FBQSxLQUFBbEosT0FDN0JnSixvQkFBb0JHLEtBQUssR0FBRyxHQUFDLEdBQUEsRUFBQW5KLE9BQVlSLHdCQUFzQixrQkFBQSxHQUNwRSxHQUNEO0FBSUEsSUFBTTtFQUFDNEo7RUFBZUM7QUFBUSxJQUFJakQsR0FBR29DLE9BQU8xSCxJQUFJO0FBQ2hELElBQU13SSxlQUF1QixJQUFJSixPQUFBLEdBQUFsSixPQUFVb0osY0FBY3JHLFFBQVEsTUFBTSxFQUFFLEdBQUMsU0FBQSxDQUFTO0FBQ25GLElBQU13RyxjQUFzQixJQUFJTCxPQUFBLElBQUFsSixPQUFXcUosVUFBUSxtQkFBQSxDQUFtQjtBQUV0RSxJQUFNRyxvQkFBcUJDLGNBQStDO0FBRXpFLFFBQU1oRyxZQUFzQyxDQUFDO0FBQUEsTUFBQWlHLGFBQUE3RiwyQkFFdkI0RixTQUFTRSxLQUFLLEdBQUcsQ0FBQSxHQUFBQztBQUFBLE1BQUE7QUFBdkMsU0FBQUYsV0FBQTNILEVBQUEsR0FBQSxFQUFBNkgsU0FBQUYsV0FBQTNGLEVBQUEsR0FBQUMsUUFBMEM7QUFBQSxVQUFBNkYsT0FBQUM7QUFBQSxZQUEvQkMsVUFBQUgsT0FBQTFGO0FBQ1YsWUFBTThGLFdBQXNDQyxFQUFFRixPQUFPO0FBQ3JELFVBQ0NDLFNBQVNFLFNBQVMscUJBQXFCLEtBQ3ZDRixTQUFTRSxTQUFTLHdDQUF3QyxLQUMxREYsU0FBU0csT0FBTyxNQUFNLEVBQUVELFNBQVMsaUJBQWlCLEtBQ2xERixTQUFTRyxPQUFPLE1BQU0sRUFBRUQsU0FBUyxrQkFBa0IsR0FDbEQ7QUFDRDtNQUNEO0FBRUEsWUFBTUUsT0FBMkJKLFNBQVM1RSxLQUFLLE1BQU07QUFDckQsVUFBSSxDQUFDZ0YsTUFBTTtBQUNWO01BQ0Q7QUFDQSxVQUFJaEUsR0FBR3dCLEtBQUtFLGNBQWNzQyxLQUFLckgsUUFBUSxxQkFBcUIsRUFBRSxDQUFDLEdBQUc7QUFDakU7TUFDRDtBQUdBLFVBQUksQ0FBQ2dILFFBQVFNLFVBQVVDLFNBQVMsYUFBYSxHQUFHO0FBQy9DLFlBQUk7QUFHSCxjQUFJRixLQUFLdEIsU0FBUyxLQUFLLEtBQUtzQixLQUFLNUYsV0FBVyxJQUFJLEdBQUc7QUFDbEQsa0JBQU0rRixNQUFNLElBQUlDLElBQUlKLE1BQU1LLFNBQVNMLElBQUk7QUFDdkMsZ0JBQUlHLElBQUlHLFNBQVNELFNBQVNDLE1BQU07QUFDL0I7WUFDRDtVQUNEO1FBQ0QsUUFBUTtBQUNQO1FBQ0Q7TUFDRDtBQUVBLFVBQUlDO0FBQ0osVUFBSXJCLGFBQWFzQixLQUFLUixJQUFJLEdBQUc7QUFDNUIsY0FBTXBILFFBQXlCc0csYUFBYXVCLEtBQUtULElBQUk7QUFDckRPLG9CQUFZM0gsTUFBTSxDQUFDO01BQ3BCLFdBQVd1RyxZQUFZcUIsS0FBS1IsSUFBSSxHQUFHO0FBQ2xDLGNBQU1wSCxRQUF5QnVHLFlBQVlzQixLQUFLVCxJQUFJO0FBQ3BETyxvQkFBWTNILE1BQU0sQ0FBQztNQUNwQixPQUFPO0FBQ047TUFDRDtBQUVBMkgsa0JBQVlHLG1CQUFtQkgsU0FBUyxFQUFFNUgsUUFBUSxNQUFNLEdBQUc7QUFFM0QsWUFBTWdJLGdCQUF3QzlCLGVBQWU0QixLQUFLRixTQUFTO0FBQzNFLFVBQUksQ0FBQ0ksaUJBQWlCLE9BQU9BLGNBQWMsQ0FBQyxNQUFNLFVBQVU7QUFDM0Q7TUFDRDtBQUVBLFVBQUloRyxPQUFlZ0csY0FBYyxDQUFDLEVBQUVDLE1BQU0sR0FBRyxDQUFDLEVBQUVqRCxZQUFZLElBQUlnRCxjQUFjLENBQUMsRUFBRUMsTUFBTSxDQUFDO0FBQ3hGLFVBQUk1RSxHQUFHd0IsS0FBS0UsY0FBYy9DLElBQUksR0FBRztBQUNoQ0EsZUFBT0EsS0FBS2dELFlBQVk7TUFDekI7QUFFQSxPQUFBK0IsbUJBQUFyRyxVQUFBb0csUUFBVTlFLElBQUksT0FBQSxRQUFBK0UscUJBQUEsU0FBQUEsbUJBQWRyRyxVQUFBb0csS0FBQSxJQUFvQixDQUFBO0FBRW5CcEcsZ0JBQVVzQixJQUFJLEVBQ2J0QixVQUFVc0IsSUFBSSxFQUFpRGEsTUFDakUsSUFBSW9FO0lBQ0w7RUFBQSxTQUFBM0UsS0FBQTtBQUFBcUUsZUFBQXBFLEVBQUFELEdBQUE7RUFBQSxVQUFBO0FBQUFxRSxlQUFBbkUsRUFBQTtFQUFBO0FBRUEsU0FBTzlCO0FBQ1I7O0FDcEZBLElBQU13SCxrQkFBbUJ4QixjQUEyQjtBQUVuRCxRQUFNaEcsWUFBc0MrRixrQkFBa0JDLFFBQVE7QUFFdEVqRSx1QkFBcUIvQixTQUFTO0FBQzlCZ0UscUJBQW1CaEUsU0FBUztBQUM3Qjs7QUNQQSxJQUFNO0VBQUN5SDtFQUFVQztBQUFpQixJQUFJL0UsR0FBR29DLE9BQU8xSCxJQUFJO0FBRXBELElBQU1zSyxVQUFVQSxNQUFZO0FBQzNCLE1BQUlDLFNBQWtCO0FBRXRCakYsS0FBR2tGLEtBQUssa0JBQWtCLEVBQUVDLElBQUksU0FBU0MsWUFBWS9CLFVBQWdCO0FBQ3BFLFFBQUk0QixRQUFRO0FBQ1g7SUFDRDtBQUNBQSxhQUFTO0FBSVQsUUFBSUgsYUFBYSxVQUFVQyxzQkFBc0IsR0FBRztBQUNuRDFCLGlCQUFXQSxTQUFTRSxLQUFLLGFBQWE7SUFDdkM7QUFFQUYsZUFBV0EsU0FBUzhCLElBQUksZ0JBQWdCO0FBRXhDTixvQkFBZ0J4QixRQUFRO0VBQ3pCLENBQUM7QUFDRjs7QUN2QkEsSUFBTWdDLGVBQWVBLE1BQVk7QUFDaEMsTUFBSXJGLEdBQUdDLFFBQVFDLFVBQVUsdUNBQXVDLEdBQUc7QUFDbEU7RUFDRDtBQUVBLGFBQVdwRSxPQUFPd0osY0FBYztBQUMvQixRQUFJaEcsT0FBT2lHLE9BQU9ELGNBQWN4SixHQUFHLEdBQUc7QUFDckMsVUFDQ0EsSUFBSXNDLFdBQVcsa0NBQWtDLEtBQ2pEdEMsSUFBSXNDLFdBQVcsMENBQTBDLEdBQ3hEO0FBQ0RrSCxxQkFBYUUsV0FBVzFKLEdBQUc7TUFDNUI7SUFRRDtFQUNEO0FBRUFrRSxLQUFHQyxRQUFRYyxVQUFVLHlDQUF5QyxJQUFJO0FBQ25FOztBQ3JCQSxJQUFJLENBQUMsQ0FBQyxRQUFRLFFBQVEsRUFBRTJCLFNBQVMxQyxHQUFHb0MsT0FBTzFILElBQUksVUFBVSxDQUFDLEdBQUc7QUFDNURzSyxVQUFRO0FBQ1Q7QUFHQSxJQUFJLENBQUNoRixHQUFHQyxRQUFRQyxVQUFVLHVDQUF1QyxHQUFHO0FBQ25FLE9BQUttRixhQUFhO0FBQ25COyIsCiAgIm5hbWVzIjogWyJjb250cmlidXRpb25zUGFnZUFsaWFzIiwgInVzZXJOYW1lc3BhY2VOdW1iZXJzIiwgInN0b3JhZ2VLZXlCbG9ja2VkIiwgInZlcnNpb24iLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAicmVxdWlyZSIsICJhcGkiLCAiaW5pdE13QXBpIiwgImNvbmNhdCIsICJxdWVyeUlQQmxvY2tzIiwgIl9yZWYiLCAiX2FzeW5jVG9HZW5lcmF0b3IiLCAiYmtpcCIsICJwYXJhbXMiLCAiYWN0aW9uIiwgImZvcm1hdCIsICJmb3JtYXR2ZXJzaW9uIiwgImxpc3QiLCAiYmtsaW1pdCIsICJia3Byb3AiLCAic21heGFnZSIsICJtYXhhZ2UiLCAiZ2V0IiwgIl94IiwgImFwcGx5IiwgImFyZ3VtZW50cyIsICJxdWVyeVVzZXJCbG9ja3MiLCAiX3JlZjIiLCAiYmt1c2VycyIsICJfeDIiLCAiaW1wb3J0X2V4dF9nYWRnZXQyIiwgImdldEkxOG5NZXNzYWdlcyIsICJpbmZpbml0eSIsICJsb2NhbGl6ZSIsICJlbiIsICJCbG9ja2VkIiwgInBhcnRpYWwiLCAiemgiLCAiZCIsICJzIiwgImkxOG5NZXNzYWdlcyIsICJnZXRNZXNzYWdlIiwgImtleSIsICJhZGRaZXJvIiwgInYiLCAiaW5Ib3VycyIsICJtcyIsICJtbSIsICJNYXRoIiwgImZsb29yIiwgImhoIiwgImRkIiwgInBhcnNlVFMiLCAic3RyaW5nIiwgIm0iLCAicmVwbGFjZSIsICJtYXRjaCIsICJEYXRlIiwgIlVUQyIsICJnZXRUaW1lIiwgInVzZXJsaW5rSW5kZWYiLCAidXNlcmxpbmtQYXJ0aWFsIiwgInVzZXJsaW5rVGVtcCIsICJtYXJrTG9jYWxCbG9ja3MiLCAicmVzcG9uc2UiLCAidXNlckxpbmtzIiwgIl9yZXNwb25zZSRxdWVyeSIsICJibG9ja3MiLCAiX2l0ZXJhdG9yIiwgIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyIiwgIl9zdGVwIiwgIm4iLCAiZG9uZSIsICJibG9jayIsICJ2YWx1ZSIsICJpc1BhcnRpYWxCbGNvayIsICJyZXN0cmljdGlvbnMiLCAiY2xhc3NOYW1lIiwgImJsb2NrVGltZSIsICJleHBpcnkiLCAic3RhcnRzV2l0aCIsICJ0aW1lc3RhbXAiLCAidGlwIiwgImJ5IiwgInJlYXNvbiIsICJub3ciLCAiJGxpbmtzIiwgInVzZXIiLCAiX2l0ZXJhdG9yMiIsICJfc3RlcDIiLCAiJGxpbmsiLCAiYWRkQ2xhc3MiLCAiYXR0ciIsICJlcnIiLCAiZSIsICJmIiwgIm1hcmtCbG9ja2VkVXNlckxpbmtzIiwgInVzZXJzIiwgIk9iamVjdCIsICJrZXlzIiwgImxlbmd0aCIsICJwcm9taXNlcyIsICJ1c2Vyc1RvUXVlcnkiLCAiX2kiLCAiX3VzZXJzIiwgIl9jYWNoZWQkcXVlcnkiLCAicHJvY2Vzc2VkIiwgImNhY2hlZCIsICJtdyIsICJzdG9yYWdlIiwgImdldE9iamVjdCIsICJzcGxpY2UiLCAiX3Jlc3BvbnNlJHF1ZXJ5MiIsICJibG9ja1JlY29yZHMiLCAiX2l0ZXJhdG9yMyIsICJfc3RlcDMiLCAicXVlcnkiLCAiX2l0ZXJhdG9yNCIsICJfc3RlcDQiLCAiX2Jsb2NrUmVjb3JkcyRibG9jayR1IiwgIl9pMiIsICJfT2JqZWN0JGVudHJpZXMiLCAiZW50cmllcyIsICJzZXRPYmplY3QiLCAiZXJyb3IiLCAiY29uc29sZSIsICJfaTMiLCAiX3Byb21pc2VzIiwgInByb21pc2UiLCAibWFya0Jsb2NrZWRJUExpbmtzIiwgIl9pdGVyYXRvcjUiLCAiX3N0ZXA1IiwgInV0aWwiLCAiaXNJUHY0QWRkcmVzcyIsICJpc0lQdjZBZGRyZXNzIiwgInRvVXBwZXJDYXNlIiwgIl9jYWNoZWQkcXVlcnkyIiwgIl9yZXNwb25zZSRxdWVyeTMiLCAiX2l0ZXJhdG9yNiIsICJfc3RlcDYiLCAiX2k0IiwgIl9wcm9taXNlczIiLCAiZ2VuZXJhdGVVc2VyTmFtZXNwYWNlVGl0bGVzIiwgIndnTmFtZXNwYWNlSWRzIiwgImNvbmZpZyIsICJ1c2VyTmFtZXNwYWNlVGl0bGVzMiIsICJfaTUiLCAiX09iamVjdCRlbnRyaWVzMiIsICJuYW1lc3BhY2UiLCAiaWQiLCAiaW5jbHVkZXMiLCAiZXNjYXBlUmVnRXhwIiwgInVzZXJOYW1lc3BhY2VUaXRsZXMiLCAidXNlclRpdGxlUmVnZXgiLCAiUmVnRXhwIiwgImpvaW4iLCAid2dBcnRpY2xlUGF0aCIsICJ3Z1NjcmlwdCIsICJhcnRpY2xlUmVnZXgiLCAic2NyaXB0UmVnZXgiLCAiZ2VuZXJhdGVVc2VyTGlua3MiLCAiJGNvbnRlbnQiLCAiX2l0ZXJhdG9yNyIsICJmaW5kIiwgIl9zdGVwNyIsICJfdXNlciIsICJfdXNlckxpbmtzJF91c2VyIiwgImVsZW1lbnQiLCAiJGVsZW1lbnQiLCAiJCIsICJoYXNDbGFzcyIsICJwYXJlbnQiLCAiaHJlZiIsICJjbGFzc0xpc3QiLCAiY29udGFpbnMiLCAidXJsIiwgIlVSTCIsICJsb2NhdGlvbiIsICJob3N0IiwgInBhZ2VUaXRsZSIsICJ0ZXN0IiwgImV4ZWMiLCAiZGVjb2RlVVJJQ29tcG9uZW50IiwgInVzZXJFeGVjQXJyYXkiLCAic2xpY2UiLCAibWFya0Jsb2NrZWRVc2VyIiwgIndnQWN0aW9uIiwgIndnTmFtZXNwYWNlTnVtYmVyIiwgImFkZEhvb2siLCAiaXNJbml0IiwgImhvb2siLCAiYWRkIiwgIm1hcmtCbG9ja2VkIiwgImNsZWFyT2xkS2V5cyIsICJsb2NhbFN0b3JhZ2UiLCAiaGFzT3duIiwgInJlbW92ZUl0ZW0iXQp9Cg==
