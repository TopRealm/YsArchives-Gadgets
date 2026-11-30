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
      usersToQuery.push(user);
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
                (_blockRecords$block$u = blockRecords[block.user]) === null || _blockRecords$block$u === void 0 || _blockRecords$block$u.query.blocks.push(block);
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

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL01hcmtCbG9ja2VkL29wdGlvbnMuanNvbiIsICJzcmMvTWFya0Jsb2NrZWQvbW9kdWxlcy91dGlsL2FwaS50cyIsICJzcmMvTWFya0Jsb2NrZWQvbW9kdWxlcy91dGlsL3F1ZXJ5LnRzIiwgInNyYy9NYXJrQmxvY2tlZC9tb2R1bGVzL2kxOG4udHMiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvdXRpbC9wYXJzZVRpbWUudHMiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvTWFya0Jsb2NrZWQubW9kdWxlLmxlc3MiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvdXRpbC9tYXJrTGlua3MudHMiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvdXRpbC9tYXJrVXNlckxpbmtzLnRzIiwgInNyYy9NYXJrQmxvY2tlZC9tb2R1bGVzL3V0aWwvZ2VuZXJhdGVVc2VyTmFtZXNwYWNlVGl0bGVzLnRzIiwgInNyYy9NYXJrQmxvY2tlZC9tb2R1bGVzL3V0aWwvZ2VuZXJhdGVVc2VyTGlua3MudHMiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvbWFya0Jsb2NrZWRVc2VyLnRzIiwgInNyYy9NYXJrQmxvY2tlZC9tb2R1bGVzL2FkZEhvb2sudHMiLCAic3JjL01hcmtCbG9ja2VkL21vZHVsZXMvdXRpbC9jbGVhck9sZEtleXMudHMiLCAic3JjL01hcmtCbG9ja2VkL01hcmtCbG9ja2VkLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJ7XG5cdFwiY29udHJpYnV0aW9uc1BhZ2VBbGlhc1wiOiBcIlNwZWNpYWw6Q29udHJpYnV0aW9uc1wiLFxuXHRcInVzZXJOYW1lc3BhY2VOdW1iZXJzXCI6IFsyLCAzXSxcblx0XCJzdG9yYWdlS2V5QmxvY2tlZFwiOiBcImV4dC5nYWRnZXQuTWFya0Jsb2NrZWRfYmxvY2tlZC1cIixcblx0XCJ2ZXJzaW9uXCI6IFwiMi4wXCJcbn1cbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uLy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge2luaXRNd0FwaX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcblxuY29uc3QgYXBpOiBtdy5BcGkgPSBpbml0TXdBcGkoYE1hcmtCbG9ja2VkLyR7T1BUSU9OUy52ZXJzaW9ufWApO1xuXG5leHBvcnQge2FwaX07XG4iLCAiaW1wb3J0IHthcGl9IGZyb20gJy4vYXBpJztcblxuY29uc3QgcXVlcnlJUEJsb2NrcyA9IGFzeW5jIChia2lwOiBzdHJpbmcpID0+IHtcblx0Y29uc3QgcGFyYW1zOiBBcGlRdWVyeUJsb2Nrc1BhcmFtcyA9IHtcblx0XHRhY3Rpb246ICdxdWVyeScsXG5cdFx0Zm9ybWF0OiAnanNvbicsXG5cdFx0Zm9ybWF0dmVyc2lvbjogJzInLFxuXHRcdGxpc3Q6ICdibG9ja3MnLFxuXHRcdGJraXAsXG5cdFx0YmtsaW1pdDogMTAwLFxuXHRcdGJrcHJvcDogWydieScsICdleHBpcnknLCAncmVhc29uJywgJ3Jlc3RyaWN0aW9ucycsICd0aW1lc3RhbXAnLCAndXNlciddLFxuXHRcdHNtYXhhZ2U6IDYwMCxcblx0XHRtYXhhZ2U6IDYwMCxcblx0fTtcblxuXHRyZXR1cm4gYXdhaXQgYXBpLmdldChwYXJhbXMpO1xufTtcblxuY29uc3QgcXVlcnlVc2VyQmxvY2tzID0gYXN5bmMgKGJrdXNlcnM6IHN0cmluZyB8IHN0cmluZ1tdKSA9PiB7XG5cdGNvbnN0IHBhcmFtczogQXBpUXVlcnlCbG9ja3NQYXJhbXMgPSB7XG5cdFx0YWN0aW9uOiAncXVlcnknLFxuXHRcdGZvcm1hdDogJ2pzb24nLFxuXHRcdGZvcm1hdHZlcnNpb246ICcyJyxcblx0XHRsaXN0OiAnYmxvY2tzJyxcblx0XHRia3VzZXJzLFxuXHRcdGJrbGltaXQ6IDEwMCxcblx0XHRia3Byb3A6IFsnYnknLCAnZXhwaXJ5JywgJ3JlYXNvbicsICdyZXN0cmljdGlvbnMnLCAndGltZXN0YW1wJywgJ3VzZXInXSxcblx0XHRzbWF4YWdlOiA2MDAsXG5cdFx0bWF4YWdlOiA2MDAsXG5cdH07XG5cblx0cmV0dXJuIGF3YWl0IGFwaS5nZXQocGFyYW1zKTtcbn07XG5cbmV4cG9ydCB7cXVlcnlJUEJsb2NrcywgcXVlcnlVc2VyQmxvY2tzfTtcbiIsICJpbXBvcnQge2xvY2FsaXplfSBmcm9tICdleHQuZ2FkZ2V0LmkxOG4nO1xuXG5jb25zdCBnZXRJMThuTWVzc2FnZXMgPSAoKSA9PiB7XG5cdHJldHVybiB7XG5cdFx0aW5maW5pdHk6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnaW5maW5pdHknLFxuXHRcdFx0J3poLWhhbnMnOiAn5peg6ZmQ5pyfJyxcblx0XHRcdCd6aC1oYW50JzogJ+eEoemZkOacnycsXG5cdFx0fSksXG5cdFx0QmxvY2tlZDogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICc7ICQ1YmxvY2tlZCAoJDEpIGJ5ICQyOiAkMyAoJDQgYWdvKScsXG5cdFx0XHQnemgtaGFucyc6ICfvvJvnlLEkMiQ15bCB56aBJDHvvJokM++8iCQ05YmN77yJJyxcblx0XHRcdCd6aC1oYW50JzogJ++8m+eUsSQyJDXlsIHpjpYkMe+8miQz77yIJDTliY3vvIknLFxuXHRcdH0pLFxuXHRcdHBhcnRpYWw6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAncGFydGlhbCAnLFxuXHRcdFx0emg6ICfpg6jliIYnLFxuXHRcdH0pLFxuXHRcdGQ6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnZGF5Jyxcblx0XHRcdHpoOiAn5aSpJyxcblx0XHR9KSxcblx0XHRzOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ3NlY29uZCcsXG5cdFx0XHR6aDogJ+enkicsXG5cdFx0fSksXG5cdH07XG59O1xuXG5jb25zdCBpMThuTWVzc2FnZXMgPSBnZXRJMThuTWVzc2FnZXMoKTtcblxuY29uc3QgZ2V0TWVzc2FnZTogR2V0TWVzc2FnZXM8dHlwZW9mIGkxOG5NZXNzYWdlcz4gPSAoa2V5KSA9PiB7XG5cdHJldHVybiBpMThuTWVzc2FnZXNba2V5XSB8fCBrZXk7XG59O1xuXG5leHBvcnQge2dldE1lc3NhZ2V9O1xuIiwgImltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi4vaTE4bic7XG5cbmNvbnN0IGFkZFplcm8gPSAodjogbnVtYmVyKTogc3RyaW5nID0+IHtcblx0cmV0dXJuIHYgPD0gOSA/IGAwJHt2fWAgOiBgJHt2fWA7XG59O1xuXG5jb25zdCBpbkhvdXJzID0gKG1zOiBudW1iZXIpOiBzdHJpbmcgPT4ge1xuXHRsZXQgbW06IG51bWJlciA9IE1hdGguZmxvb3IobXMgLyA2ZTQpO1xuXHRpZiAoIW1tKSB7XG5cdFx0cmV0dXJuIGAke01hdGguZmxvb3IobXMgLyAxZTMpfSR7Z2V0TWVzc2FnZSgncycpfWA7XG5cdH1cblxuXHRsZXQgaGg6IG51bWJlciA9IE1hdGguZmxvb3IobW0gLyA2MCk7XG5cdG1tICU9IDYwO1xuXG5cdGNvbnN0IGRkOiBudW1iZXIgPSBNYXRoLmZsb29yKGhoIC8gMjQpO1xuXHRoaCAlPSAyNDtcblxuXHRpZiAoZGQpIHtcblx0XHRyZXR1cm4gYCR7ZGQgKyAoZGQgPCAxMCA/IGAuJHthZGRaZXJvKGhoKX1gIDogJycpfSR7Z2V0TWVzc2FnZSgnZCcpfWA7XG5cdH1cblxuXHRyZXR1cm4gYCR7aGh9OiR7YWRkWmVybyhtbSl9YDtcbn07XG5cbi8vIDIwMDgxMjI2MjIwNjA1IG9yIDIwMDgtMDEtMjZUMDY6MzQ6MTlaIC0+IG51bWJlclxuY29uc3QgcGFyc2VUUyA9IChzdHJpbmc6IHN0cmluZyk6IG51bWJlciA9PiB7XG5cdGNvbnN0IG06IFJlZ0V4cE1hdGNoQXJyYXkgPSBzdHJpbmdcblx0XHQucmVwbGFjZSgvXFxEL2csICcnKVxuXHRcdC5tYXRjaCgvKFxcZFxcZFxcZFxcZCkoXFxkXFxkKShcXGRcXGQpKFxcZFxcZCkoXFxkXFxkKShcXGRcXGQpLykgYXMgUmVnRXhwTWF0Y2hBcnJheTtcblxuXHRyZXR1cm4gbmV3IERhdGUoXG5cdFx0RGF0ZS5VVEMoXG5cdFx0XHQrKG1bMV0gYXMgc3RyaW5nKSxcblx0XHRcdCsobVsyXSBhcyBzdHJpbmcpIC0gMSxcblx0XHRcdCsobVszXSBhcyBzdHJpbmcpLFxuXHRcdFx0KyhtWzRdIGFzIHN0cmluZyksXG5cdFx0XHQrKG1bNV0gYXMgc3RyaW5nKSxcblx0XHRcdCsobVs2XSBhcyBzdHJpbmcpXG5cdFx0KVxuXHQpLmdldFRpbWUoKTtcbn07XG5cbmV4cG9ydCB7aW5Ib3VycywgcGFyc2VUU307XG4iLCAiaW1wb3J0IFwiZXNidWlsZC1jc3MtbW9kdWxlcy1wbHVnaW4tbnMtY3NzOnNyYy9NYXJrQmxvY2tlZC9tb2R1bGVzL01hcmtCbG9ja2VkLm1vZHVsZS5sZXNzXCI7XG5leHBvcnQgY29uc3QgdXNlcmxpbmtJbmRlZiA9IFwiTWFya0Jsb2NrZWQtbW9kdWxlX191c2VybGlua0luZGVmX3h0QWZPR19fNDEwMFwiO1xuZXhwb3J0IGNvbnN0IHVzZXJsaW5rUGFydGlhbCA9IFwiTWFya0Jsb2NrZWQtbW9kdWxlX191c2VybGlua1BhcnRpYWxfeHRBZk9HX180MTAwXCI7XG5leHBvcnQgY29uc3QgdXNlcmxpbmtUZW1wID0gXCJNYXJrQmxvY2tlZC1tb2R1bGVfX3VzZXJsaW5rVGVtcF94dEFmT0dfXzQxMDBcIjtcblxuZXhwb3J0IGRlZmF1bHQge1xuICBcInVzZXJsaW5rSW5kZWZcIjogdXNlcmxpbmtJbmRlZixcbiAgXCJ1c2VybGlua1BhcnRpYWxcIjogdXNlcmxpbmtQYXJ0aWFsLFxuICBcInVzZXJsaW5rVGVtcFwiOiB1c2VybGlua1RlbXBcbn07XG4gICAgICAiLCAiaW1wb3J0IHtpbkhvdXJzLCBwYXJzZVRTfSBmcm9tICcuL3BhcnNlVGltZSc7XG5pbXBvcnQge3VzZXJsaW5rSW5kZWYsIHVzZXJsaW5rUGFydGlhbCwgdXNlcmxpbmtUZW1wfSBmcm9tICcuLi9NYXJrQmxvY2tlZC5tb2R1bGUubGVzcyc7XG5pbXBvcnQgdHlwZSB7UXVlcnlMb2NhbEFuZEdsb2JhbEJsb2Nrc1Jlc3BvbnNlfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4uL2kxOG4nO1xuXG4vKipcbiAqIEBkZXNjcmlwdGlvbiBDYWxsYmFjazogcmVjZWl2ZSBkYXRhIGFuZCBtYXJrIGxpbmtzXG4gKi9cblxuY29uc3QgbWFya0xvY2FsQmxvY2tzID0gKHtcblx0cmVzcG9uc2UsXG5cdHVzZXJMaW5rcyxcblx0YmtpcCxcbn06IHtcblx0cmVzcG9uc2U6IFF1ZXJ5TG9jYWxBbmRHbG9iYWxCbG9ja3NSZXNwb25zZTtcblx0dXNlckxpbmtzOiBSZWNvcmQ8c3RyaW5nLCBKUXVlcnlbXT47XG5cdGJraXA/OiBzdHJpbmc7XG59KTogdm9pZCA9PiB7XG5cdC8vIExvY2FsIGJsb2Nrc1xuXHRpZiAoIXJlc3BvbnNlWydxdWVyeSddPy5ibG9ja3MpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRmb3IgKGNvbnN0IGJsb2NrIG9mIHJlc3BvbnNlWydxdWVyeSddLmJsb2Nrcykge1xuXHRcdGNvbnN0IGlzUGFydGlhbEJsY29rOiBib29sZWFuID0gdHlwZW9mIGJsb2NrLnJlc3RyaWN0aW9ucyA9PT0gJ3N0cmluZycgJiYgYmxvY2sucmVzdHJpY3Rpb25zICE9PSAnJzsgLy8gUGFydGlhbCBibG9ja1xuXG5cdFx0bGV0IGNsYXNzTmFtZTogc3RyaW5nID0gdXNlcmxpbmtQYXJ0aWFsIGFzIHN0cmluZztcblx0XHRsZXQgYmxvY2tUaW1lOiBzdHJpbmcgPSAnJztcblx0XHRpZiAoYmxvY2suZXhwaXJ5LnN0YXJ0c1dpdGgoJ2luJykpIHtcblx0XHRcdGlmICghaXNQYXJ0aWFsQmxjb2spIHtcblx0XHRcdFx0Y2xhc3NOYW1lID0gdXNlcmxpbmtJbmRlZiBhcyBzdHJpbmc7XG5cdFx0XHR9XG5cdFx0XHRibG9ja1RpbWUgPSBnZXRNZXNzYWdlKCdpbmZpbml0eScpO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRpZiAoIWlzUGFydGlhbEJsY29rKSB7XG5cdFx0XHRcdGNsYXNzTmFtZSA9IHVzZXJsaW5rVGVtcCBhcyBzdHJpbmc7XG5cdFx0XHR9XG5cdFx0XHRibG9ja1RpbWUgPSBpbkhvdXJzKHBhcnNlVFMoYmxvY2suZXhwaXJ5KSAtIHBhcnNlVFMoYmxvY2sudGltZXN0YW1wKSk7XG5cdFx0fVxuXG5cdFx0bGV0IHRpcDogc3RyaW5nID0gZ2V0TWVzc2FnZSgnQmxvY2tlZCcpXG5cdFx0XHQucmVwbGFjZSgnJDEnLCBibG9ja1RpbWUpXG5cdFx0XHQucmVwbGFjZSgnJDInLCBibG9jay5ieSlcblx0XHRcdC5yZXBsYWNlKCckMycsIGJsb2NrLnJlYXNvbilcblx0XHRcdC5yZXBsYWNlKCckNCcsIGluSG91cnMoRGF0ZS5ub3coKSAtIHBhcnNlVFMoYmxvY2sudGltZXN0YW1wKSkpO1xuXHRcdHRpcCA9IGlzUGFydGlhbEJsY29rID8gdGlwLnJlcGxhY2UoJyQ1JywgZ2V0TWVzc2FnZSgncGFydGlhbCcpKSA6IHRpcC5yZXBsYWNlKCckNScsICcnKTtcblxuXHRcdGNvbnN0ICRsaW5rczogSlF1ZXJ5W10gfCB1bmRlZmluZWQgPSB1c2VyTGlua3NbYmtpcCA/PyBibG9jay51c2VyXTtcblx0XHRpZiAoISRsaW5rcykge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXG5cdFx0Zm9yIChjb25zdCAkbGluayBvZiAkbGlua3MpIHtcblx0XHRcdC8vIFRoZSBmb2xsb3dpbmcgY2xhc3NlcyBhcmUgdXNlZCBoZXJlOlxuXHRcdFx0Ly8gKiBzZWUgLi9NYXJrYmxvY2tlZC5tb2R1bGUubGVzc1xuXHRcdFx0Ly8gKiBmb3IgbW9yZSBpbmZvcm1hdGlvblxuXHRcdFx0JGxpbmsuYWRkQ2xhc3MoY2xhc3NOYW1lKS5hdHRyKCd0aXRsZScsICRsaW5rLmF0dHIoJ3RpdGxlJykgKyB0aXApO1xuXHRcdH1cblx0fVxufTtcblxuZXhwb3J0IHttYXJrTG9jYWxCbG9ja3N9O1xuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7cXVlcnlJUEJsb2NrcywgcXVlcnlVc2VyQmxvY2tzfSBmcm9tICcuL3F1ZXJ5JztcbmltcG9ydCB0eXBlIHtRdWVyeUxvY2FsQW5kR2xvYmFsQmxvY2tzUmVzcG9uc2V9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7bWFya0xvY2FsQmxvY2tzfSBmcm9tICcuL21hcmtMaW5rcyc7XG5cbmNvbnN0IG1hcmtCbG9ja2VkVXNlckxpbmtzID0gKHVzZXJMaW5rczogUmVjb3JkPHN0cmluZywgSlF1ZXJ5W10+KSA9PiB7XG5cdC8vIENvbnZlcnQgdXNlcnMgaW50byBhcnJheVxuXHRsZXQgdXNlcnM6IHN0cmluZ1tdID0gT2JqZWN0LmtleXModXNlckxpbmtzKTtcblx0aWYgKCF1c2Vycy5sZW5ndGgpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRjb25zdCBwcm9taXNlczogKCgpID0+IFByb21pc2U8dm9pZD4pW10gPSBbXTtcblxuXHRjb25zdCB1c2Vyc1RvUXVlcnk6IHN0cmluZ1tdID0gW107XG5cdGZvciAoY29uc3QgdXNlciBvZiB1c2Vycykge1xuXHRcdGxldCBwcm9jZXNzZWQgPSBmYWxzZTtcblxuXHRcdGNvbnN0IGNhY2hlZCA9IG13LnN0b3JhZ2UuZ2V0T2JqZWN0KE9QVElPTlMuc3RvcmFnZUtleUJsb2NrZWQgKyB1c2VyKSBhc1xuXHRcdFx0UXVlcnlMb2NhbEFuZEdsb2JhbEJsb2Nrc1Jlc3BvbnNlIHwgdW5kZWZpbmVkO1xuXG5cdFx0aWYgKGNhY2hlZCAmJiBjYWNoZWRbJ3F1ZXJ5J10/LmJsb2Nrcykge1xuXHRcdFx0bWFya0xvY2FsQmxvY2tzKHtyZXNwb25zZTogY2FjaGVkLCB1c2VyTGlua3N9KTtcblx0XHRcdHByb2Nlc3NlZCA9IHRydWU7XG5cdFx0fVxuXG5cdFx0aWYgKCFwcm9jZXNzZWQpIHtcblx0XHRcdHVzZXJzVG9RdWVyeS5wdXNoKHVzZXIpO1xuXHRcdH1cblx0fVxuXHR1c2VycyA9IHVzZXJzVG9RdWVyeTtcblxuXHQvLyBMb2NhbCBhbmQgZ2xvYmFsIHVzZXIgYmxvY2sgcXVlcmllc1xuXHR3aGlsZSAodXNlcnMubGVuZ3RoKSB7XG5cdFx0Y29uc3QgYmt1c2VycyA9IHVzZXJzLnNwbGljZSgwLCAyNSk7XG5cdFx0aWYgKCFia3VzZXJzLmxlbmd0aCkge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXG5cdFx0cHJvbWlzZXNbcHJvbWlzZXMubGVuZ3RoXSA9IGFzeW5jICgpOiBQcm9taXNlPHZvaWQ+ID0+IHtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGNvbnN0IHJlc3BvbnNlID0gKGF3YWl0IHF1ZXJ5VXNlckJsb2Nrcyhia3VzZXJzKSkgYXMgUXVlcnlMb2NhbEFuZEdsb2JhbEJsb2Nrc1Jlc3BvbnNlO1xuXHRcdFx0XHRjb25zdCBibG9ja1JlY29yZHM6IFJlY29yZDxzdHJpbmcsIFF1ZXJ5TG9jYWxBbmRHbG9iYWxCbG9ja3NSZXNwb25zZT4gPSB7fTtcblx0XHRcdFx0Zm9yIChjb25zdCB1c2VyIG9mIGJrdXNlcnMpIHtcblx0XHRcdFx0XHRibG9ja1JlY29yZHNbdXNlcl0gPSB7cXVlcnk6IHtibG9ja3M6IFtdfX07XG5cdFx0XHRcdH1cblxuXHRcdFx0XHRpZiAocmVzcG9uc2VbJ3F1ZXJ5J10/LmJsb2Nrcykge1xuXHRcdFx0XHRcdG1hcmtMb2NhbEJsb2Nrcyh7cmVzcG9uc2UsIHVzZXJMaW5rc30pO1xuXG5cdFx0XHRcdFx0Zm9yIChjb25zdCBibG9jayBvZiByZXNwb25zZVsncXVlcnknXS5ibG9ja3MpIHtcblx0XHRcdFx0XHRcdGlmIChibG9jay51c2VyKSB7XG5cdFx0XHRcdFx0XHRcdGJsb2NrUmVjb3Jkc1tibG9jay51c2VyXT8ucXVlcnkuYmxvY2tzIS5wdXNoKGJsb2NrKTtcblx0XHRcdFx0XHRcdH1cblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblxuXHRcdFx0XHRmb3IgKGNvbnN0IFt1c2VyLCB2YWx1ZV0gb2YgT2JqZWN0LmVudHJpZXMoYmxvY2tSZWNvcmRzKSkge1xuXHRcdFx0XHRcdG13LnN0b3JhZ2Uuc2V0T2JqZWN0KE9QVElPTlMuc3RvcmFnZUtleUJsb2NrZWQgKyB1c2VyLCB2YWx1ZSwgNjAgKiA2MCk7XG5cdFx0XHRcdH1cblx0XHRcdH0gY2F0Y2ggKGVycm9yOiB1bmtub3duKSB7XG5cdFx0XHRcdGNvbnNvbGUuZXJyb3IoJ1tNYXJrQmxvY2tlZF0gQWpheCBlcnJvcjonLCBlcnJvcik7XG5cdFx0XHR9XG5cdFx0fTtcblx0fVxuXG5cdHZvaWQgKGFzeW5jICgpID0+IHtcblx0XHRmb3IgKGNvbnN0IHByb21pc2Ugb2YgcHJvbWlzZXMpIHtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdGF3YWl0IHByb21pc2UoKTtcblx0XHRcdH0gY2F0Y2gge31cblx0XHR9XG5cdH0pKCk7XG59O1xuXG5jb25zdCBtYXJrQmxvY2tlZElQTGlua3MgPSAodXNlckxpbmtzOiBSZWNvcmQ8c3RyaW5nLCBKUXVlcnlbXT4pID0+IHtcblx0Ly8gQ29udmVydCB1c2VycyBpbnRvIGFycmF5XG5cdGNvbnN0IHVzZXJzOiBzdHJpbmdbXSA9IE9iamVjdC5rZXlzKHVzZXJMaW5rcyk7XG5cdGlmICghdXNlcnMubGVuZ3RoKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0Y29uc3QgcHJvbWlzZXM6ICgoKSA9PiBQcm9taXNlPHZvaWQ+KVtdID0gW107XG5cblx0Ly8gTG9jYWwgYW5kIGdsb2JhbCBJUCBibG9jayBxdWVyaWVzXG5cdHdoaWxlICh1c2Vycy5sZW5ndGgpIHtcblx0XHRjb25zdCBia3VzZXJzID0gdXNlcnMuc3BsaWNlKDAsIDI1KTtcblx0XHRpZiAoIWJrdXNlcnMubGVuZ3RoKSB7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cblx0XHRmb3IgKGxldCBia2lwIG9mIGJrdXNlcnMpIHtcblx0XHRcdGlmICghbXcudXRpbC5pc0lQdjRBZGRyZXNzKGJraXApICYmICFtdy51dGlsLmlzSVB2NkFkZHJlc3MoYmtpcCkpIHtcblx0XHRcdFx0Y29udGludWU7XG5cdFx0XHR9XG5cblx0XHRcdGlmIChtdy51dGlsLmlzSVB2NkFkZHJlc3MoYmtpcCkpIHtcblx0XHRcdFx0YmtpcCA9IGJraXAudG9VcHBlckNhc2UoKTtcblx0XHRcdH1cblxuXHRcdFx0Y29uc3QgY2FjaGVkID0gbXcuc3RvcmFnZS5nZXRPYmplY3QoT1BUSU9OUy5zdG9yYWdlS2V5QmxvY2tlZCArIGJraXApIGFzXG5cdFx0XHRcdFF1ZXJ5TG9jYWxBbmRHbG9iYWxCbG9ja3NSZXNwb25zZSB8IHVuZGVmaW5lZDtcblx0XHRcdGlmIChjYWNoZWQpIHtcblx0XHRcdFx0aWYgKGNhY2hlZFsncXVlcnknXT8uYmxvY2tzKSB7XG5cdFx0XHRcdFx0bWFya0xvY2FsQmxvY2tzKHtyZXNwb25zZTogY2FjaGVkLCB1c2VyTGlua3N9KTtcblx0XHRcdFx0fVxuXG5cdFx0XHRcdGNvbnRpbnVlO1xuXHRcdFx0fVxuXG5cdFx0XHRwcm9taXNlc1twcm9taXNlcy5sZW5ndGhdID0gYXN5bmMgKCk6IFByb21pc2U8dm9pZD4gPT4ge1xuXHRcdFx0XHR0cnkge1xuXHRcdFx0XHRcdGNvbnN0IHJlc3BvbnNlID0gKGF3YWl0IHF1ZXJ5SVBCbG9ja3MoYmtpcCkpIGFzIFF1ZXJ5TG9jYWxBbmRHbG9iYWxCbG9ja3NSZXNwb25zZTtcblxuXHRcdFx0XHRcdGlmIChyZXNwb25zZVsncXVlcnknXT8uYmxvY2tzKSB7XG5cdFx0XHRcdFx0XHRtYXJrTG9jYWxCbG9ja3Moe3Jlc3BvbnNlLCB1c2VyTGlua3MsIGJraXB9KTtcblxuXHRcdFx0XHRcdFx0Zm9yIChjb25zdCBibG9jayBvZiByZXNwb25zZVsncXVlcnknXS5ibG9ja3MpIHtcblx0XHRcdFx0XHRcdFx0aWYgKGJsb2NrLnVzZXIpIHtcblx0XHRcdFx0XHRcdFx0XHRtdy5zdG9yYWdlLnNldE9iamVjdChPUFRJT05TLnN0b3JhZ2VLZXlCbG9ja2VkICsgYmxvY2sudXNlciwgcmVzcG9uc2UsIDYwICogNjApO1xuXHRcdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9IGNhdGNoIChlcnJvcjogdW5rbm93bikge1xuXHRcdFx0XHRcdGNvbnNvbGUuZXJyb3IoJ1tNYXJrQmxvY2tlZF0gQWpheCBlcnJvcjonLCBlcnJvcik7XG5cdFx0XHRcdH1cblx0XHRcdH07XG5cdFx0fVxuXHR9XG5cblx0dm9pZCAoYXN5bmMgKCkgPT4ge1xuXHRcdGZvciAoY29uc3QgcHJvbWlzZSBvZiBwcm9taXNlcykge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0YXdhaXQgcHJvbWlzZSgpO1xuXHRcdFx0fSBjYXRjaCB7fVxuXHRcdH1cblx0fSkoKTtcbn07XG5cbmV4cG9ydCB7bWFya0Jsb2NrZWRVc2VyTGlua3MsIG1hcmtCbG9ja2VkSVBMaW5rc307XG4iLCAiaW1wb3J0ICogYXMgT1BUSU9OUyBmcm9tICcuLi8uLi9vcHRpb25zLmpzb24nO1xuXG5jb25zdCBnZW5lcmF0ZVVzZXJOYW1lc3BhY2VUaXRsZXMgPSAoKTogc3RyaW5nW10gPT4ge1xuXHRjb25zdCB7d2dOYW1lc3BhY2VJZHN9ID0gbXcuY29uZmlnLmdldCgpO1xuXG5cdGNvbnN0IHVzZXJOYW1lc3BhY2VUaXRsZXM6IHN0cmluZ1tdID0gW107XG5cblx0Zm9yIChjb25zdCBbbmFtZXNwYWNlLCBpZF0gb2YgT2JqZWN0LmVudHJpZXMod2dOYW1lc3BhY2VJZHMpKSB7XG5cdFx0aWYgKCFPUFRJT05TLnVzZXJOYW1lc3BhY2VOdW1iZXJzLmluY2x1ZGVzKGlkKSkge1xuXHRcdFx0Y29udGludWU7XG5cdFx0fVxuXG5cdFx0dXNlck5hbWVzcGFjZVRpdGxlc1t1c2VyTmFtZXNwYWNlVGl0bGVzLmxlbmd0aF0gPSBgJHttdy51dGlsLmVzY2FwZVJlZ0V4cChuYW1lc3BhY2UucmVwbGFjZSgvXy9nLCAnICcpKX06YDsgLy8gUmVwbGFjZSBBcnJheSNwdXNoIHRvIGF2b2lkIGNvcmUtanMgcG9seWZpbGxpbmdcblx0fVxuXG5cdHJldHVybiB1c2VyTmFtZXNwYWNlVGl0bGVzO1xufTtcblxuZXhwb3J0IHtnZW5lcmF0ZVVzZXJOYW1lc3BhY2VUaXRsZXN9O1xuIiwgImltcG9ydCAqIGFzIE9QVElPTlMgZnJvbSAnLi4vLi4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7Z2VuZXJhdGVVc2VyTmFtZXNwYWNlVGl0bGVzfSBmcm9tICcuL2dlbmVyYXRlVXNlck5hbWVzcGFjZVRpdGxlcyc7XG5cbi8vIEdldCBhbGwgYWxpYXNlcyBmb3IgdXNlcjogJiB1c2VyX3RhbGs6XG5jb25zdCB1c2VyTmFtZXNwYWNlVGl0bGVzOiBzdHJpbmdbXSA9IGdlbmVyYXRlVXNlck5hbWVzcGFjZVRpdGxlcygpO1xuLy8gUmVnRXhwIGZvciBhbGwgdGl0bGVzIHRoYXQgYXJlICBVc2VyOnwgVXNlcl90YWxrOiB8IFNwZWNpYWw6Q29udHJpYnV0aW9ucy8gKGZvciB1c2Vyc2NyaXB0cylcbmNvbnN0IHVzZXJUaXRsZVJlZ2V4OiBSZWdFeHAgPSBuZXcgUmVnRXhwKFxuXHRgXigke3VzZXJOYW1lc3BhY2VUaXRsZXMuam9pbignfCcpfXwke09QVElPTlMuY29udHJpYnV0aW9uc1BhZ2VBbGlhc31cXFxcLykrKFteXFxcXC8jXSspJGAsXG5cdCdpJ1xuKTtcblxuLy8gUmVnRXhwIGZvciBsaW5rc1xuLy8gYXJ0aWNsZVJlZ2V4IGFsc28gbWF0Y2hlcyBleHRlcm5hbCBsaW5rcyBpbiBvcmRlciB0byBzdXBwb3J0IHRoZSBub3BpbmcgdGVtcGxhdGVcbmNvbnN0IHt3Z0FydGljbGVQYXRoLCB3Z1NjcmlwdH0gPSBtdy5jb25maWcuZ2V0KCk7XG5jb25zdCBhcnRpY2xlUmVnZXg6IFJlZ0V4cCA9IG5ldyBSZWdFeHAoYCR7d2dBcnRpY2xlUGF0aC5yZXBsYWNlKCckMScsICcnKX0oW14jXSspYCk7XG5jb25zdCBzY3JpcHRSZWdleDogUmVnRXhwID0gbmV3IFJlZ0V4cChgXiR7d2dTY3JpcHR9XFxcXD90aXRsZT0oW14jJl0rKWApO1xuXG5jb25zdCBnZW5lcmF0ZVVzZXJMaW5rcyA9ICgkY29udGVudDogSlF1ZXJ5KTogUmVjb3JkPHN0cmluZywgSlF1ZXJ5W10+ID0+IHtcblx0Ly8gRmluZCBhbGwgXCJ1c2VyXCIgbGlua3MgYW5kIHNhdmUgdGhlbSBpbiB1c2VyTGlua3MgOiB7ICd1c2Vycyc6IFs8bGluazE+LCA8bGluazI+LCAuLi5dLCAndXNlcjInOiBbPGxpbmszPiwgPGxpbmszPiwgLi4uXSwgLi4uIH1cblx0Y29uc3QgdXNlckxpbmtzOiBSZWNvcmQ8c3RyaW5nLCBKUXVlcnlbXT4gPSB7fTtcblxuXHRmb3IgKGNvbnN0IGVsZW1lbnQgb2YgJGNvbnRlbnQuZmluZCgnYScpKSB7XG5cdFx0Y29uc3QgJGVsZW1lbnQ6IEpRdWVyeTxIVE1MQW5jaG9yRWxlbWVudD4gPSAkKGVsZW1lbnQpO1xuXHRcdGlmIChcblx0XHRcdCRlbGVtZW50Lmhhc0NsYXNzKCdtdy1jaGFuZ2VzbGlzdC1kYXRlJykgfHxcblx0XHRcdCRlbGVtZW50Lmhhc0NsYXNzKCdleHQtZGlzY3Vzc2lvbnRvb2xzLWluaXQtdGltZXN0YW1wbGluaycpIHx8XG5cdFx0XHQkZWxlbWVudC5wYXJlbnQoJ3NwYW4nKS5oYXNDbGFzcygnbXctaGlzdG9yeS11bmRvJykgfHxcblx0XHRcdCRlbGVtZW50LnBhcmVudCgnc3BhbicpLmhhc0NsYXNzKCdtdy1yb2xsYmFjay1saW5rJylcblx0XHQpIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblxuXHRcdGNvbnN0IGhyZWY6IHN0cmluZyB8IHVuZGVmaW5lZCA9ICRlbGVtZW50LmF0dHIoJ2hyZWYnKTtcblx0XHRpZiAoIWhyZWYpIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblx0XHRpZiAobXcudXRpbC5pc0lQdjZBZGRyZXNzKGhyZWYucmVwbGFjZSgvXig/Omh0dHBzPzpcXC9cXC8pL2ksICcnKSkpIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblxuXHRcdC8vIE9wdGltaXphdGlvbjogVHJ1c3QgbXctdXNlcmxpbmsgY2xhc3MgdG8gYmUgaW50ZXJuYWwsIHNraXAgZXhwZW5zaXZlIGNoZWNrc1xuXHRcdGlmICghZWxlbWVudC5jbGFzc0xpc3QuY29udGFpbnMoJ213LXVzZXJsaW5rJykpIHtcblx0XHRcdHRyeSB7XG5cdFx0XHRcdC8vIE1heWJlIGFic29sdXRlIFVSTFxuXHRcdFx0XHQvLyBVc2UgbmF0aXZlIFVSTCBmb3IgYmV0dGVyIHBlcmZvcm1hbmNlIHRoYW4gTXdVcmksIGFuZCBjaGVjayBvbmx5IGlmIGxvb2tzIGxpa2UgYWJzb2x1dGVcblx0XHRcdFx0aWYgKGhyZWYuaW5jbHVkZXMoJzovLycpIHx8IGhyZWYuc3RhcnRzV2l0aCgnLy8nKSkge1xuXHRcdFx0XHRcdGNvbnN0IHVybCA9IG5ldyBVUkwoaHJlZiwgbG9jYXRpb24uaHJlZik7XG5cdFx0XHRcdFx0aWYgKHVybC5ob3N0ICE9PSBsb2NhdGlvbi5ob3N0KSB7XG5cdFx0XHRcdFx0XHRjb250aW51ZTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH1cblx0XHRcdH0gY2F0Y2gge1xuXHRcdFx0XHRjb250aW51ZTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHRsZXQgcGFnZVRpdGxlOiBzdHJpbmcgfCB1bmRlZmluZWQ7XG5cdFx0aWYgKGFydGljbGVSZWdleC50ZXN0KGhyZWYpKSB7XG5cdFx0XHRjb25zdCBtYXRjaDogUmVnRXhwRXhlY0FycmF5ID0gYXJ0aWNsZVJlZ2V4LmV4ZWMoaHJlZikgYXMgUmVnRXhwRXhlY0FycmF5O1xuXHRcdFx0cGFnZVRpdGxlID0gbWF0Y2hbMV0gYXMgc3RyaW5nO1xuXHRcdH0gZWxzZSBpZiAoc2NyaXB0UmVnZXgudGVzdChocmVmKSkge1xuXHRcdFx0Y29uc3QgbWF0Y2g6IFJlZ0V4cEV4ZWNBcnJheSA9IHNjcmlwdFJlZ2V4LmV4ZWMoaHJlZikgYXMgUmVnRXhwRXhlY0FycmF5O1xuXHRcdFx0cGFnZVRpdGxlID0gbWF0Y2hbMV0gYXMgc3RyaW5nO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHRjb250aW51ZTtcblx0XHR9XG5cblx0XHRwYWdlVGl0bGUgPSBkZWNvZGVVUklDb21wb25lbnQocGFnZVRpdGxlKS5yZXBsYWNlKC9fL2csICcgJyk7XG5cblx0XHRjb25zdCB1c2VyRXhlY0FycmF5OiBSZWdFeHBFeGVjQXJyYXkgfCBudWxsID0gdXNlclRpdGxlUmVnZXguZXhlYyhwYWdlVGl0bGUpO1xuXHRcdGlmICghdXNlckV4ZWNBcnJheSB8fCB0eXBlb2YgdXNlckV4ZWNBcnJheVsyXSAhPT0gJ3N0cmluZycpIHtcblx0XHRcdGNvbnRpbnVlO1xuXHRcdH1cblxuXHRcdGxldCB1c2VyOiBzdHJpbmcgPSB1c2VyRXhlY0FycmF5WzJdLnNsaWNlKDAsIDEpLnRvVXBwZXJDYXNlKCkgKyB1c2VyRXhlY0FycmF5WzJdLnNsaWNlKDEpO1xuXHRcdGlmIChtdy51dGlsLmlzSVB2NkFkZHJlc3ModXNlcikpIHtcblx0XHRcdHVzZXIgPSB1c2VyLnRvVXBwZXJDYXNlKCk7XG5cdFx0fVxuXG5cdFx0dXNlckxpbmtzW3VzZXJdID8/PSBbXTtcblxuXHRcdCh1c2VyTGlua3NbdXNlcl0gYXMgKHR5cGVvZiB1c2VyTGlua3MpW2tleW9mIHR5cGVvZiB1c2VyTGlua3NdKVtcblx0XHRcdCh1c2VyTGlua3NbdXNlcl0gYXMgKHR5cGVvZiB1c2VyTGlua3MpW2tleW9mIHR5cGVvZiB1c2VyTGlua3NdKS5sZW5ndGhcblx0XHRdID0gJGVsZW1lbnQ7IC8vIFJlcGxhY2UgQXJyYXkjcHVzaCB0byBhdm9pZCBjb3JlLWpzIHBvbHlmaWxsaW5nXG5cdH1cblxuXHRyZXR1cm4gdXNlckxpbmtzO1xufTtcblxuZXhwb3J0IHtnZW5lcmF0ZVVzZXJMaW5rc307XG4iLCAiaW1wb3J0IHttYXJrQmxvY2tlZElQTGlua3MsIG1hcmtCbG9ja2VkVXNlckxpbmtzfSBmcm9tICcuL3V0aWwvbWFya1VzZXJMaW5rcyc7XG5pbXBvcnQge2dlbmVyYXRlVXNlckxpbmtzfSBmcm9tICcuL3V0aWwvZ2VuZXJhdGVVc2VyTGlua3MnO1xuXG5jb25zdCBtYXJrQmxvY2tlZFVzZXIgPSAoJGNvbnRlbnQ6IEpRdWVyeSk6IHZvaWQgPT4ge1xuXHQvLyBGaW5kIGFsbCBcInVzZXJcIiBsaW5rcyBhbmQgc2F2ZSB0aGVtIGluIHVzZXJMaW5rcyA6IHsgJ3VzZXJzJzogWzxsaW5rMT4sIDxsaW5rMj4sIC4uLl0sICd1c2VyMic6IFs8bGluazM+LCA8bGluazM+LCAuLi5dLCAuLi4gfVxuXHRjb25zdCB1c2VyTGlua3M6IFJlY29yZDxzdHJpbmcsIEpRdWVyeVtdPiA9IGdlbmVyYXRlVXNlckxpbmtzKCRjb250ZW50KTtcblxuXHRtYXJrQmxvY2tlZFVzZXJMaW5rcyh1c2VyTGlua3MpO1xuXHRtYXJrQmxvY2tlZElQTGlua3ModXNlckxpbmtzKTtcbn07XG5cbmV4cG9ydCB7bWFya0Jsb2NrZWRVc2VyfTtcbiIsICJpbXBvcnQge21hcmtCbG9ja2VkVXNlcn0gZnJvbSAnLi9tYXJrQmxvY2tlZFVzZXInO1xuXG5jb25zdCB7d2dBY3Rpb24sIHdnTmFtZXNwYWNlTnVtYmVyfSA9IG13LmNvbmZpZy5nZXQoKTtcblxuY29uc3QgYWRkSG9vayA9ICgpOiB2b2lkID0+IHtcblx0bGV0IGlzSW5pdDogYm9vbGVhbiA9IGZhbHNlO1xuXG5cdG13Lmhvb2soJ3dpa2lwYWdlLmNvbnRlbnQnKS5hZGQoZnVuY3Rpb24gbWFya0Jsb2NrZWQoJGNvbnRlbnQpOiB2b2lkIHtcblx0XHRpZiAoaXNJbml0KSB7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHRcdGlzSW5pdCA9IHRydWU7XG5cblx0XHQvLyBPbiB0aGUgZmlyc3QgY2FsbCBhZnRlciBpbml0aWFsIHBhZ2UgbG9hZCwgY29udGFpbmVyIGlzIG13LnV0aWwuJGNvbnRlbnRcblx0XHQvLyBVc2VkIHRvIGxpbWl0IG1haW5zcGFjZSBhY3Rpdml0eSB0byBqdXN0IHRoZSBkaWZmIGRlZmluaXRpb25zXG5cdFx0aWYgKHdnQWN0aW9uID09PSAndmlldycgJiYgd2dOYW1lc3BhY2VOdW1iZXIgPT09IDApIHtcblx0XHRcdCRjb250ZW50ID0gJGNvbnRlbnQuZmluZCgnLmRpZmYtdGl0bGUnKTtcblx0XHR9XG5cdFx0Ly8gT24gcGFnZSBsb2FkLCBhbHNvIHVwZGF0ZSB0aGUgbmFtZXNwYWNlIHRhYlxuXHRcdCRjb250ZW50ID0gJGNvbnRlbnQuYWRkKCcjY2EtbnN0YWItdXNlcicpO1xuXG5cdFx0bWFya0Jsb2NrZWRVc2VyKCRjb250ZW50KTtcblx0fSk7XG59O1xuXG5leHBvcnQge2FkZEhvb2t9O1xuIiwgImNvbnN0IGNsZWFyT2xkS2V5cyA9ICgpOiB2b2lkID0+IHtcblx0aWYgKG13LnN0b3JhZ2UuZ2V0T2JqZWN0KCdleHQuZ2FkZ2V0Lk1hcmtCbG9ja2VkX29sZEtleXNDbGVhcmVkJykpIHtcblx0XHRyZXR1cm47XG5cdH1cblxuXHRmb3IgKGNvbnN0IGtleSBpbiBsb2NhbFN0b3JhZ2UpIHtcblx0XHRpZiAoT2JqZWN0Lmhhc093bihsb2NhbFN0b3JhZ2UsIGtleSkpIHtcblx0XHRcdGlmIChcblx0XHRcdFx0a2V5LnN0YXJ0c1dpdGgoJ2V4dC5nYWRnZXQuTWFya0Jsb2NrZWRfaXNMb2NrZWQtJykgfHxcblx0XHRcdFx0a2V5LnN0YXJ0c1dpdGgoJ19FWFBJUllfZXh0LmdhZGdldC5NYXJrQmxvY2tlZF9pc0xvY2tlZC0nKVxuXHRcdFx0KSB7XG5cdFx0XHRcdGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKGtleSk7XG5cdFx0XHR9XG5cblx0XHRcdC8vIGlmIChcblx0XHRcdC8vIFx0a2V5LnN0YXJ0c1dpdGgoJ2V4dC5nYWRnZXQuTWFya0Jsb2NrZWRfaXNCbG9ja2VkLScpIHx8XG5cdFx0XHQvLyBcdGtleS5zdGFydHNXaXRoKCdfRVhQSVJZX2V4dC5nYWRnZXQuTWFya0Jsb2NrZWRfaXNCbG9ja2VkLScpXG5cdFx0XHQvLyApIHtcblx0XHRcdC8vIFx0bG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oa2V5KTtcblx0XHRcdC8vIH1cblx0XHR9XG5cdH1cblxuXHRtdy5zdG9yYWdlLnNldE9iamVjdCgnZXh0LmdhZGdldC5NYXJrQmxvY2tlZF9vbGRLZXlzQ2xlYXJlZCcsIHRydWUpO1xufTtcblxuZXhwb3J0IHtjbGVhck9sZEtleXN9O1xuIiwgImltcG9ydCB7YWRkSG9va30gZnJvbSAnLi9tb2R1bGVzL2FkZEhvb2snO1xuaW1wb3J0IHtjbGVhck9sZEtleXN9IGZyb20gJy4vbW9kdWxlcy91dGlsL2NsZWFyT2xkS2V5cyc7XG5cbmlmICghWydlZGl0JywgJ3N1Ym1pdCddLmluY2x1ZGVzKG13LmNvbmZpZy5nZXQoJ3dnQWN0aW9uJykpKSB7XG5cdGFkZEhvb2soKTtcbn1cblxuLy8gYWRkIGEgb25lLXRpbWUgZnVuY3Rpb24gdG8gY2xlYXIgb2xkIGxvY2FsU3RvcmFnZSBrZXlzXG5pZiAoIW13LnN0b3JhZ2UuZ2V0T2JqZWN0KCdleHQuZ2FkZ2V0Lk1hcmtCbG9ja2VkX29sZEtleXNDbGVhcmVkJykpIHtcblx0dm9pZCBjbGVhck9sZEtleXMoKTtcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUNDLElBQUFBLHlCQUEwQjtBQUMxQixJQUFBQyx1QkFBd0IsQ0FBQyxHQUFHLENBQUM7QUFDN0IsSUFBQUMsb0JBQXFCO0FBQ3JCLElBQUFDLFVBQVc7O0FDSFosSUFBQUMsb0JBQXdCQyxRQUFBLGlCQUFBO0FBRXhCLElBQU1DLE9BQUEsR0FBY0Ysa0JBQUFHLFdBQUEsZUFBQUMsT0FBaUNMLE9BQU8sQ0FBRTs7QUNEOUQsSUFBTU0sZ0JBQUEsNEJBQUE7QUFBQSxNQUFBQyxPQUFBQyxrQkFBZ0IsV0FBT0MsTUFBaUI7QUFDN0MsVUFBTUMsU0FBK0I7TUFDcENDLFFBQVE7TUFDUkMsUUFBUTtNQUNSQyxlQUFlO01BQ2ZDLE1BQU07TUFDTkw7TUFDQU0sU0FBUztNQUNUQyxRQUFRLENBQUMsTUFBTSxVQUFVLFVBQVUsZ0JBQWdCLGFBQWEsTUFBTTtNQUN0RUMsU0FBUztNQUNUQyxRQUFRO0lBQ1Q7QUFFQSxXQUFBLE1BQWFmLElBQUlnQixJQUFJVCxNQUFNO0VBQzVCLENBQUE7QUFBQSxTQUFBLFNBZE1KLGVBQUFjLElBQUE7QUFBQSxXQUFBYixLQUFBYyxNQUFBLE1BQUFDLFNBQUE7RUFBQTtBQUFBLEdBQUE7QUFnQk4sSUFBTUMsa0JBQUEsNEJBQUE7QUFBQSxNQUFBQyxRQUFBaEIsa0JBQWtCLFdBQU9pQixTQUErQjtBQUM3RCxVQUFNZixTQUErQjtNQUNwQ0MsUUFBUTtNQUNSQyxRQUFRO01BQ1JDLGVBQWU7TUFDZkMsTUFBTTtNQUNOVztNQUNBVixTQUFTO01BQ1RDLFFBQVEsQ0FBQyxNQUFNLFVBQVUsVUFBVSxnQkFBZ0IsYUFBYSxNQUFNO01BQ3RFQyxTQUFTO01BQ1RDLFFBQVE7SUFDVDtBQUVBLFdBQUEsTUFBYWYsSUFBSWdCLElBQUlULE1BQU07RUFDNUIsQ0FBQTtBQUFBLFNBQUEsU0FkTWEsaUJBQUFHLEtBQUE7QUFBQSxXQUFBRixNQUFBSCxNQUFBLE1BQUFDLFNBQUE7RUFBQTtBQUFBLEdBQUE7O0FDbEJOLElBQUFLLHFCQUF1QnpCLFFBQUEsaUJBQUE7QUFFdkIsSUFBTTBCLGtCQUFrQkEsTUFBTTtBQUM3QixTQUFPO0lBQ05DLFdBQUEsR0FBVUYsbUJBQUFHLFVBQVM7TUFDbEJDLElBQUk7TUFDSixXQUFXO01BQ1gsV0FBVztJQUNaLENBQUM7SUFDREMsVUFBQSxHQUFTTCxtQkFBQUcsVUFBUztNQUNqQkMsSUFBSTtNQUNKLFdBQVc7TUFDWCxXQUFXO0lBQ1osQ0FBQztJQUNERSxVQUFBLEdBQVNOLG1CQUFBRyxVQUFTO01BQ2pCQyxJQUFJO01BQ0pHLElBQUk7SUFDTCxDQUFDO0lBQ0RDLElBQUEsR0FBR1IsbUJBQUFHLFVBQVM7TUFDWEMsSUFBSTtNQUNKRyxJQUFJO0lBQ0wsQ0FBQztJQUNERSxJQUFBLEdBQUdULG1CQUFBRyxVQUFTO01BQ1hDLElBQUk7TUFDSkcsSUFBSTtJQUNMLENBQUM7RUFDRjtBQUNEO0FBRUEsSUFBTUcsZUFBZVQsZ0JBQWdCO0FBRXJDLElBQU1VLGFBQWdEQyxTQUFRO0FBQzdELFNBQU9GLGFBQWFFLEdBQUcsS0FBS0E7QUFDN0I7O0FDL0JBLElBQU1DLFVBQVdDLE9BQXNCO0FBQ3RDLFNBQU9BLEtBQUssSUFBQSxJQUFBcEMsT0FBUW9DLENBQUMsSUFBQSxHQUFBcEMsT0FBUW9DLENBQUM7QUFDL0I7QUFFQSxJQUFNQyxVQUFXQyxRQUF1QjtBQUN2QyxNQUFJQyxLQUFhQyxLQUFLQyxNQUFNSCxLQUFLLEdBQUc7QUFDcEMsTUFBSSxDQUFDQyxJQUFJO0FBQ1IsV0FBQSxHQUFBdkMsT0FBVXdDLEtBQUtDLE1BQU1ILEtBQUssR0FBRyxDQUFDLEVBQUF0QyxPQUFHaUMsV0FBVyxHQUFHLENBQUM7RUFDakQ7QUFFQSxNQUFJUyxLQUFhRixLQUFLQyxNQUFNRixLQUFLLEVBQUU7QUFDbkNBLFFBQU07QUFFTixRQUFNSSxLQUFhSCxLQUFLQyxNQUFNQyxLQUFLLEVBQUU7QUFDckNBLFFBQU07QUFFTixNQUFJQyxJQUFJO0FBQ1AsV0FBQSxHQUFBM0MsT0FBVTJDLE1BQU1BLEtBQUssS0FBQSxJQUFBM0MsT0FBU21DLFFBQVFPLEVBQUUsQ0FBQyxJQUFLLEdBQUcsRUFBQTFDLE9BQUdpQyxXQUFXLEdBQUcsQ0FBQztFQUNwRTtBQUVBLFNBQUEsR0FBQWpDLE9BQVUwQyxJQUFFLEdBQUEsRUFBQTFDLE9BQUltQyxRQUFRSSxFQUFFLENBQUM7QUFDNUI7QUFHQSxJQUFNSyxVQUFXQyxZQUEyQjtBQUMzQyxRQUFNQyxJQUFzQkQsT0FDMUJFLFFBQVEsT0FBTyxFQUFFLEVBQ2pCQyxNQUFNLDBDQUEwQztBQUVsRCxTQUFPLElBQUlDLEtBQ1ZBLEtBQUtDLElBQ0osQ0FBRUosRUFBRSxDQUFDLEdBQ0wsQ0FBRUEsRUFBRSxDQUFDLElBQWUsR0FDcEIsQ0FBRUEsRUFBRSxDQUFDLEdBQ0wsQ0FBRUEsRUFBRSxDQUFDLEdBQ0wsQ0FBRUEsRUFBRSxDQUFDLEdBQ0wsQ0FBRUEsRUFBRSxDQUFDLENBQ04sQ0FDRCxFQUFFSyxRQUFRO0FBQ1g7O0FDeENPLElBQU1DLGdCQUFnQjtBQUN0QixJQUFNQyxrQkFBa0I7QUFDeEIsSUFBTUMsZUFBZTs7QUNNNUIsSUFBTUMsa0JBQWtCQSxDQUFDO0VBQ3hCQztFQUNBQztFQUNBckQ7QUFDRCxNQUlZO0FBQUEsTUFBQXNEO0FBRVgsTUFBSSxHQUFBQSxrQkFBQ0YsU0FBUyxPQUFPLE9BQUEsUUFBQUUsb0JBQUEsVUFBaEJBLGdCQUFtQkMsU0FBUTtBQUMvQjtFQUNEO0FBQUEsTUFBQUMsWUFBQUMsMkJBRW9CTCxTQUFTLE9BQU8sRUFBRUcsTUFBQSxHQUFBRztBQUFBLE1BQUE7QUFBdEMsU0FBQUYsVUFBQTdCLEVBQUEsR0FBQSxFQUFBK0IsUUFBQUYsVUFBQUcsRUFBQSxHQUFBQyxRQUE4QztBQUFBLFlBQW5DQyxRQUFBSCxNQUFBSTtBQUNWLFlBQU1DLGlCQUEwQixPQUFPRixNQUFNRyxpQkFBaUIsWUFBWUgsTUFBTUcsaUJBQWlCO0FBRWpHLFVBQUlDLFlBQW9CaEI7QUFDeEIsVUFBSWlCLFlBQW9CO0FBQ3hCLFVBQUlMLE1BQU1NLE9BQU9DLFdBQVcsSUFBSSxHQUFHO0FBQ2xDLFlBQUksQ0FBQ0wsZ0JBQWdCO0FBQ3BCRSxzQkFBWWpCO1FBQ2I7QUFDQWtCLG9CQUFZckMsV0FBVyxVQUFVO01BQ2xDLE9BQU87QUFDTixZQUFJLENBQUNrQyxnQkFBZ0I7QUFDcEJFLHNCQUFZZjtRQUNiO0FBQ0FnQixvQkFBWWpDLFFBQVFPLFFBQVFxQixNQUFNTSxNQUFNLElBQUkzQixRQUFRcUIsTUFBTVEsU0FBUyxDQUFDO01BQ3JFO0FBRUEsVUFBSUMsTUFBY3pDLFdBQVcsU0FBUyxFQUNwQ2MsUUFBUSxNQUFNdUIsU0FBUyxFQUN2QnZCLFFBQVEsTUFBTWtCLE1BQU1VLEVBQUUsRUFDdEI1QixRQUFRLE1BQU1rQixNQUFNVyxNQUFNLEVBQzFCN0IsUUFBUSxNQUFNVixRQUFRWSxLQUFLNEIsSUFBSSxJQUFJakMsUUFBUXFCLE1BQU1RLFNBQVMsQ0FBQyxDQUFDO0FBQzlEQyxZQUFNUCxpQkFBaUJPLElBQUkzQixRQUFRLE1BQU1kLFdBQVcsU0FBUyxDQUFDLElBQUl5QyxJQUFJM0IsUUFBUSxNQUFNLEVBQUU7QUFFdEYsWUFBTStCLFNBQStCckIsVUFBVXJELFNBQUEsUUFBQUEsU0FBQSxTQUFBQSxPQUFRNkQsTUFBTWMsSUFBSTtBQUNqRSxVQUFJLENBQUNELFFBQVE7QUFDWjtNQUNEO0FBQUEsVUFBQUUsYUFBQW5CLDJCQUVvQmlCLE1BQUEsR0FBQUc7QUFBQSxVQUFBO0FBQXBCLGFBQUFELFdBQUFqRCxFQUFBLEdBQUEsRUFBQWtELFNBQUFELFdBQUFqQixFQUFBLEdBQUFDLFFBQTRCO0FBQUEsZ0JBQWpCa0IsUUFBQUQsT0FBQWY7QUFJVmdCLGdCQUFNQyxTQUFTZCxTQUFTLEVBQUVlLEtBQUssU0FBU0YsTUFBTUUsS0FBSyxPQUFPLElBQUlWLEdBQUc7UUFDbEU7TUFBQSxTQUFBVyxLQUFBO0FBQUFMLG1CQUFBTSxFQUFBRCxHQUFBO01BQUEsVUFBQTtBQUFBTCxtQkFBQU8sRUFBQTtNQUFBO0lBQ0Q7RUFBQSxTQUFBRixLQUFBO0FBQUF6QixjQUFBMEIsRUFBQUQsR0FBQTtFQUFBLFVBQUE7QUFBQXpCLGNBQUEyQixFQUFBO0VBQUE7QUFDRDs7QUN0REEsSUFBTUMsdUJBQXdCL0IsZUFBd0M7QUFFckUsTUFBSWdDLFFBQWtCQyxPQUFPQyxLQUFLbEMsU0FBUztBQUMzQyxNQUFJLENBQUNnQyxNQUFNRyxRQUFRO0FBQ2xCO0VBQ0Q7QUFFQSxRQUFNQyxXQUFvQyxDQUFBO0FBRTFDLFFBQU1DLGVBQXlCLENBQUE7QUFDL0IsV0FBQUMsS0FBQSxHQUFBQyxTQUFtQlAsT0FBQU0sS0FBQUMsT0FBQUosUUFBQUcsTUFBTztBQUFBLFFBQUFFO0FBQTFCLFVBQVdsQixPQUFBaUIsT0FBQUQsRUFBQTtBQUNWLFFBQUlHLFlBQVk7QUFFaEIsVUFBTUMsU0FBU0MsR0FBR0MsUUFBUUMsVUFBa0I1RyxvQkFBb0JxRixJQUFJO0FBR3BFLFFBQUlvQixXQUFBRixnQkFBVUUsT0FBTyxPQUFPLE9BQUEsUUFBQUYsa0JBQUEsVUFBZEEsY0FBaUJ0QyxRQUFRO0FBQ3RDSixzQkFBZ0I7UUFBQ0MsVUFBVTJDO1FBQVExQztNQUFTLENBQUM7QUFDN0N5QyxrQkFBWTtJQUNiO0FBRUEsUUFBSSxDQUFDQSxXQUFXO0FBQ2ZKLG1CQUFhUyxLQUFLeEIsSUFBSTtJQUN2QjtFQUNEO0FBQ0FVLFVBQVFLO0FBR1IsU0FBT0wsTUFBTUcsUUFBUTtBQUNwQixVQUFNeEUsVUFBVXFFLE1BQU1lLE9BQU8sR0FBRyxFQUFFO0FBQ2xDLFFBQUksQ0FBQ3BGLFFBQVF3RSxRQUFRO0FBQ3BCO0lBQ0Q7QUFFQUMsYUFBU0EsU0FBU0QsTUFBTSxJQUFBekYsa0NBQUksYUFBMkI7QUFDdEQsVUFBSTtBQUFBLFlBQUFzRztBQUNILGNBQU1qRCxXQUFBLE1BQWtCdEMsZ0JBQWdCRSxPQUFPO0FBQy9DLGNBQU1zRixlQUFrRSxDQUFDO0FBQUEsWUFBQUMsYUFBQTlDLDJCQUN0RHpDLE9BQUEsR0FBQXdGO0FBQUEsWUFBQTtBQUFuQixlQUFBRCxXQUFBNUUsRUFBQSxHQUFBLEVBQUE2RSxTQUFBRCxXQUFBNUMsRUFBQSxHQUFBQyxRQUE0QjtBQUFBLGtCQUFqQmUsT0FBQTZCLE9BQUExQztBQUNWd0MseUJBQWEzQixJQUFJLElBQUk7Y0FBQzhCLE9BQU87Z0JBQUNsRCxRQUFRLENBQUE7Y0FBRTtZQUFDO1VBQzFDO1FBQUEsU0FBQTBCLEtBQUE7QUFBQXNCLHFCQUFBckIsRUFBQUQsR0FBQTtRQUFBLFVBQUE7QUFBQXNCLHFCQUFBcEIsRUFBQTtRQUFBO0FBRUEsYUFBQWtCLG1CQUFJakQsU0FBUyxPQUFPLE9BQUEsUUFBQWlELHFCQUFBLFVBQWhCQSxpQkFBbUI5QyxRQUFRO0FBQzlCSiwwQkFBZ0I7WUFBQ0M7WUFBVUM7VUFBUyxDQUFDO0FBQUEsY0FBQXFELGFBQUFqRCwyQkFFakJMLFNBQVMsT0FBTyxFQUFFRyxNQUFBLEdBQUFvRDtBQUFBLGNBQUE7QUFBdEMsaUJBQUFELFdBQUEvRSxFQUFBLEdBQUEsRUFBQWdGLFNBQUFELFdBQUEvQyxFQUFBLEdBQUFDLFFBQThDO0FBQUEsb0JBQW5DQyxRQUFBOEMsT0FBQTdDO0FBQ1Ysa0JBQUlELE1BQU1jLE1BQU07QUFBQSxvQkFBQWlDO0FBQ2YsaUJBQUFBLHdCQUFBTixhQUFhekMsTUFBTWMsSUFBSSxPQUFBLFFBQUFpQywwQkFBQSxVQUF2QkEsc0JBQTBCSCxNQUFNbEQsT0FBUTRDLEtBQUt0QyxLQUFLO2NBQ25EO1lBQ0Q7VUFBQSxTQUFBb0IsS0FBQTtBQUFBeUIsdUJBQUF4QixFQUFBRCxHQUFBO1VBQUEsVUFBQTtBQUFBeUIsdUJBQUF2QixFQUFBO1VBQUE7UUFDRDtBQUVBLGlCQUFBMEIsTUFBQSxHQUFBQyxrQkFBNEJ4QixPQUFPeUIsUUFBUVQsWUFBWSxHQUFBTyxNQUFBQyxnQkFBQXRCLFFBQUFxQixPQUFHO0FBQTFELGdCQUFXLENBQUNsQyxNQUFNYixLQUFLLElBQUFnRCxnQkFBQUQsR0FBQTtBQUN0QmIsYUFBR0MsUUFBUWUsVUFBa0IxSCxvQkFBb0JxRixNQUFNYixPQUFPLEtBQUssRUFBRTtRQUN0RTtNQUNELFNBQVNtRCxPQUFnQjtBQUN4QkMsZ0JBQVFELE1BQU0sNkJBQTZCQSxLQUFLO01BQ2pEO0lBQ0QsQ0FBQTtFQUNEO0FBRUEsT0FBQWxILGtCQUFNLGFBQVk7QUFDakIsYUFBQW9ILE1BQUEsR0FBQUMsWUFBc0IzQixVQUFBMEIsTUFBQUMsVUFBQTVCLFFBQUEyQixPQUFVO0FBQWhDLFlBQVdFLFVBQUFELFVBQUFELEdBQUE7QUFDVixVQUFJO0FBQ0gsY0FBTUUsUUFBUTtNQUNmLFFBQVE7TUFBQztJQUNWO0VBQ0QsQ0FBQSxFQUFHO0FBQ0o7QUFFQSxJQUFNQyxxQkFBc0JqRSxlQUF3QztBQUVuRSxRQUFNZ0MsUUFBa0JDLE9BQU9DLEtBQUtsQyxTQUFTO0FBQzdDLE1BQUksQ0FBQ2dDLE1BQU1HLFFBQVE7QUFDbEI7RUFDRDtBQUVBLFFBQU1DLFdBQW9DLENBQUE7QUFHMUMsU0FBT0osTUFBTUcsUUFBUTtBQUNwQixVQUFNeEUsVUFBVXFFLE1BQU1lLE9BQU8sR0FBRyxFQUFFO0FBQ2xDLFFBQUksQ0FBQ3BGLFFBQVF3RSxRQUFRO0FBQ3BCO0lBQ0Q7QUFBQSxRQUFBK0IsYUFBQTlELDJCQUVpQnpDLE9BQUEsR0FBQXdHO0FBQUEsUUFBQTtBQUFqQixXQUFBRCxXQUFBNUYsRUFBQSxHQUFBLEVBQUE2RixTQUFBRCxXQUFBNUQsRUFBQSxHQUFBQyxRQUEwQjtBQUFBLFlBQWpCNUQsT0FBQXdILE9BQUExRDtBQUNSLFlBQUksQ0FBQ2tDLEdBQUd5QixLQUFLQyxjQUFjMUgsSUFBSSxLQUFLLENBQUNnRyxHQUFHeUIsS0FBS0UsY0FBYzNILElBQUksR0FBRztBQUNqRTtRQUNEO0FBRUEsWUFBSWdHLEdBQUd5QixLQUFLRSxjQUFjM0gsSUFBSSxHQUFHO0FBQ2hDQSxpQkFBT0EsS0FBSzRILFlBQVk7UUFDekI7QUFFQSxjQUFNN0IsU0FBU0MsR0FBR0MsUUFBUUMsVUFBa0I1RyxvQkFBb0JVLElBQUk7QUFFcEUsWUFBSStGLFFBQVE7QUFBQSxjQUFBOEI7QUFDWCxlQUFBQSxpQkFBSTlCLE9BQU8sT0FBTyxPQUFBLFFBQUE4QixtQkFBQSxVQUFkQSxlQUFpQnRFLFFBQVE7QUFDNUJKLDRCQUFnQjtjQUFDQyxVQUFVMkM7Y0FBUTFDO1lBQVMsQ0FBQztVQUM5QztBQUVBO1FBQ0Q7QUFFQW9DLGlCQUFTQSxTQUFTRCxNQUFNLElBQUF6RixrQ0FBSSxhQUEyQjtBQUN0RCxjQUFJO0FBQUEsZ0JBQUErSDtBQUNILGtCQUFNMUUsV0FBQSxNQUFrQnZELGNBQWNHLElBQUk7QUFFMUMsaUJBQUE4SCxtQkFBSTFFLFNBQVMsT0FBTyxPQUFBLFFBQUEwRSxxQkFBQSxVQUFoQkEsaUJBQW1CdkUsUUFBUTtBQUM5QkosOEJBQWdCO2dCQUFDQztnQkFBVUM7Z0JBQVdyRDtjQUFJLENBQUM7QUFBQSxrQkFBQStILGFBQUF0RSwyQkFFdkJMLFNBQVMsT0FBTyxFQUFFRyxNQUFBLEdBQUF5RTtBQUFBLGtCQUFBO0FBQXRDLHFCQUFBRCxXQUFBcEcsRUFBQSxHQUFBLEVBQUFxRyxTQUFBRCxXQUFBcEUsRUFBQSxHQUFBQyxRQUE4QztBQUFBLHdCQUFuQ0MsUUFBQW1FLE9BQUFsRTtBQUNWLHNCQUFJRCxNQUFNYyxNQUFNO0FBQ2ZxQix1QkFBR0MsUUFBUWUsVUFBa0IxSCxvQkFBb0J1RSxNQUFNYyxNQUFNdkIsVUFBVSxLQUFLLEVBQUU7a0JBQy9FO2dCQUNEO2NBQUEsU0FBQTZCLEtBQUE7QUFBQThDLDJCQUFBN0MsRUFBQUQsR0FBQTtjQUFBLFVBQUE7QUFBQThDLDJCQUFBNUMsRUFBQTtjQUFBO1lBQ0Q7VUFDRCxTQUFTOEIsT0FBZ0I7QUFDeEJDLG9CQUFRRCxNQUFNLDZCQUE2QkEsS0FBSztVQUNqRDtRQUNELENBQUE7TUFDRDtJQUFBLFNBQUFoQyxLQUFBO0FBQUFzQyxpQkFBQXJDLEVBQUFELEdBQUE7SUFBQSxVQUFBO0FBQUFzQyxpQkFBQXBDLEVBQUE7SUFBQTtFQUNEO0FBRUEsT0FBQXBGLGtCQUFNLGFBQVk7QUFDakIsYUFBQWtJLE1BQUEsR0FBQUMsYUFBc0J6QyxVQUFBd0MsTUFBQUMsV0FBQTFDLFFBQUF5QyxPQUFVO0FBQWhDLFlBQVdaLFVBQUFhLFdBQUFELEdBQUE7QUFDVixVQUFJO0FBQ0gsY0FBTVosUUFBUTtNQUNmLFFBQVE7TUFBQztJQUNWO0VBQ0QsQ0FBQSxFQUFHO0FBQ0o7O0FDdklBLElBQU1jLDhCQUE4QkEsTUFBZ0I7QUFDbkQsUUFBTTtJQUFDQztFQUFjLElBQUlwQyxHQUFHcUMsT0FBTzNILElBQUk7QUFFdkMsUUFBTTRILHVCQUFnQyxDQUFBO0FBRXRDLFdBQUFDLE1BQUEsR0FBQUMsbUJBQThCbEQsT0FBT3lCLFFBQVFxQixjQUFjLEdBQUFHLE1BQUFDLGlCQUFBaEQsUUFBQStDLE9BQUc7QUFBOUQsVUFBVyxDQUFDRSxXQUFXQyxFQUFFLElBQUFGLGlCQUFBRCxHQUFBO0FBQ3hCLFFBQUksQ0FBU2xKLHFCQUFxQnNKLFNBQVNELEVBQUUsR0FBRztBQUMvQztJQUNEO0FBRUFKLHlCQUFvQkEscUJBQW9COUMsTUFBTSxJQUFBLEdBQUE1RixPQUFPb0csR0FBR3lCLEtBQUttQixhQUFhSCxVQUFVOUYsUUFBUSxNQUFNLEdBQUcsQ0FBQyxHQUFDLEdBQUE7RUFDeEc7QUFFQSxTQUFPMkY7QUFDUjs7QUNaQSxJQUFNTyxzQkFBZ0NWLDRCQUE0QjtBQUVsRSxJQUFNVyxpQkFBeUIsSUFBSUMsT0FBQSxLQUFBbkosT0FDN0JpSixvQkFBb0JHLEtBQUssR0FBRyxHQUFDLEdBQUEsRUFBQXBKLE9BQVlSLHdCQUFzQixrQkFBQSxHQUNwRSxHQUNEO0FBSUEsSUFBTTtFQUFDNko7RUFBZUM7QUFBUSxJQUFJbEQsR0FBR3FDLE9BQU8zSCxJQUFJO0FBQ2hELElBQU15SSxlQUF1QixJQUFJSixPQUFBLEdBQUFuSixPQUFVcUosY0FBY3RHLFFBQVEsTUFBTSxFQUFFLEdBQUMsU0FBQSxDQUFTO0FBQ25GLElBQU15RyxjQUFzQixJQUFJTCxPQUFBLElBQUFuSixPQUFXc0osVUFBUSxtQkFBQSxDQUFtQjtBQUV0RSxJQUFNRyxvQkFBcUJDLGNBQStDO0FBRXpFLFFBQU1qRyxZQUFzQyxDQUFDO0FBQUEsTUFBQWtHLGFBQUE5RiwyQkFFdkI2RixTQUFTRSxLQUFLLEdBQUcsQ0FBQSxHQUFBQztBQUFBLE1BQUE7QUFBdkMsU0FBQUYsV0FBQTVILEVBQUEsR0FBQSxFQUFBOEgsU0FBQUYsV0FBQTVGLEVBQUEsR0FBQUMsUUFBMEM7QUFBQSxVQUFBOEYsT0FBQUM7QUFBQSxZQUEvQkMsVUFBQUgsT0FBQTNGO0FBQ1YsWUFBTStGLFdBQXNDQyxFQUFFRixPQUFPO0FBQ3JELFVBQ0NDLFNBQVNFLFNBQVMscUJBQXFCLEtBQ3ZDRixTQUFTRSxTQUFTLHdDQUF3QyxLQUMxREYsU0FBU0csT0FBTyxNQUFNLEVBQUVELFNBQVMsaUJBQWlCLEtBQ2xERixTQUFTRyxPQUFPLE1BQU0sRUFBRUQsU0FBUyxrQkFBa0IsR0FDbEQ7QUFDRDtNQUNEO0FBRUEsWUFBTUUsT0FBMkJKLFNBQVM3RSxLQUFLLE1BQU07QUFDckQsVUFBSSxDQUFDaUYsTUFBTTtBQUNWO01BQ0Q7QUFDQSxVQUFJakUsR0FBR3lCLEtBQUtFLGNBQWNzQyxLQUFLdEgsUUFBUSxxQkFBcUIsRUFBRSxDQUFDLEdBQUc7QUFDakU7TUFDRDtBQUdBLFVBQUksQ0FBQ2lILFFBQVFNLFVBQVVDLFNBQVMsYUFBYSxHQUFHO0FBQy9DLFlBQUk7QUFHSCxjQUFJRixLQUFLdEIsU0FBUyxLQUFLLEtBQUtzQixLQUFLN0YsV0FBVyxJQUFJLEdBQUc7QUFDbEQsa0JBQU1nRyxNQUFNLElBQUlDLElBQUlKLE1BQU1LLFNBQVNMLElBQUk7QUFDdkMsZ0JBQUlHLElBQUlHLFNBQVNELFNBQVNDLE1BQU07QUFDL0I7WUFDRDtVQUNEO1FBQ0QsUUFBUTtBQUNQO1FBQ0Q7TUFDRDtBQUVBLFVBQUlDO0FBQ0osVUFBSXJCLGFBQWFzQixLQUFLUixJQUFJLEdBQUc7QUFDNUIsY0FBTXJILFFBQXlCdUcsYUFBYXVCLEtBQUtULElBQUk7QUFDckRPLG9CQUFZNUgsTUFBTSxDQUFDO01BQ3BCLFdBQVd3RyxZQUFZcUIsS0FBS1IsSUFBSSxHQUFHO0FBQ2xDLGNBQU1ySCxRQUF5QndHLFlBQVlzQixLQUFLVCxJQUFJO0FBQ3BETyxvQkFBWTVILE1BQU0sQ0FBQztNQUNwQixPQUFPO0FBQ047TUFDRDtBQUVBNEgsa0JBQVlHLG1CQUFtQkgsU0FBUyxFQUFFN0gsUUFBUSxNQUFNLEdBQUc7QUFFM0QsWUFBTWlJLGdCQUF3QzlCLGVBQWU0QixLQUFLRixTQUFTO0FBQzNFLFVBQUksQ0FBQ0ksaUJBQWlCLE9BQU9BLGNBQWMsQ0FBQyxNQUFNLFVBQVU7QUFDM0Q7TUFDRDtBQUVBLFVBQUlqRyxPQUFlaUcsY0FBYyxDQUFDLEVBQUVDLE1BQU0sR0FBRyxDQUFDLEVBQUVqRCxZQUFZLElBQUlnRCxjQUFjLENBQUMsRUFBRUMsTUFBTSxDQUFDO0FBQ3hGLFVBQUk3RSxHQUFHeUIsS0FBS0UsY0FBY2hELElBQUksR0FBRztBQUNoQ0EsZUFBT0EsS0FBS2lELFlBQVk7TUFDekI7QUFFQSxPQUFBK0IsbUJBQUF0RyxVQUFBcUcsUUFBVS9FLElBQUksT0FBQSxRQUFBZ0YscUJBQUEsU0FBQUEsbUJBQWR0RyxVQUFBcUcsS0FBQSxJQUFvQixDQUFBO0FBRW5CckcsZ0JBQVVzQixJQUFJLEVBQ2J0QixVQUFVc0IsSUFBSSxFQUFpRGEsTUFDakUsSUFBSXFFO0lBQ0w7RUFBQSxTQUFBNUUsS0FBQTtBQUFBc0UsZUFBQXJFLEVBQUFELEdBQUE7RUFBQSxVQUFBO0FBQUFzRSxlQUFBcEUsRUFBQTtFQUFBO0FBRUEsU0FBTzlCO0FBQ1I7O0FDcEZBLElBQU15SCxrQkFBbUJ4QixjQUEyQjtBQUVuRCxRQUFNakcsWUFBc0NnRyxrQkFBa0JDLFFBQVE7QUFFdEVsRSx1QkFBcUIvQixTQUFTO0FBQzlCaUUscUJBQW1CakUsU0FBUztBQUM3Qjs7QUNQQSxJQUFNO0VBQUMwSDtFQUFVQztBQUFpQixJQUFJaEYsR0FBR3FDLE9BQU8zSCxJQUFJO0FBRXBELElBQU11SyxVQUFVQSxNQUFZO0FBQzNCLE1BQUlDLFNBQWtCO0FBRXRCbEYsS0FBR21GLEtBQUssa0JBQWtCLEVBQUVDLElBQUksU0FBU0MsWUFBWS9CLFVBQWdCO0FBQ3BFLFFBQUk0QixRQUFRO0FBQ1g7SUFDRDtBQUNBQSxhQUFTO0FBSVQsUUFBSUgsYUFBYSxVQUFVQyxzQkFBc0IsR0FBRztBQUNuRDFCLGlCQUFXQSxTQUFTRSxLQUFLLGFBQWE7SUFDdkM7QUFFQUYsZUFBV0EsU0FBUzhCLElBQUksZ0JBQWdCO0FBRXhDTixvQkFBZ0J4QixRQUFRO0VBQ3pCLENBQUM7QUFDRjs7QUN2QkEsSUFBTWdDLGVBQWVBLE1BQVk7QUFDaEMsTUFBSXRGLEdBQUdDLFFBQVFDLFVBQVUsdUNBQXVDLEdBQUc7QUFDbEU7RUFDRDtBQUVBLGFBQVdwRSxPQUFPeUosY0FBYztBQUMvQixRQUFJakcsT0FBT2tHLE9BQU9ELGNBQWN6SixHQUFHLEdBQUc7QUFDckMsVUFDQ0EsSUFBSXNDLFdBQVcsa0NBQWtDLEtBQ2pEdEMsSUFBSXNDLFdBQVcsMENBQTBDLEdBQ3hEO0FBQ0RtSCxxQkFBYUUsV0FBVzNKLEdBQUc7TUFDNUI7SUFRRDtFQUNEO0FBRUFrRSxLQUFHQyxRQUFRZSxVQUFVLHlDQUF5QyxJQUFJO0FBQ25FOztBQ3JCQSxJQUFJLENBQUMsQ0FBQyxRQUFRLFFBQVEsRUFBRTJCLFNBQVMzQyxHQUFHcUMsT0FBTzNILElBQUksVUFBVSxDQUFDLEdBQUc7QUFDNUR1SyxVQUFRO0FBQ1Q7QUFHQSxJQUFJLENBQUNqRixHQUFHQyxRQUFRQyxVQUFVLHVDQUF1QyxHQUFHO0FBQ25FLE9BQUtvRixhQUFhO0FBQ25COyIsCiAgIm5hbWVzIjogWyJjb250cmlidXRpb25zUGFnZUFsaWFzIiwgInVzZXJOYW1lc3BhY2VOdW1iZXJzIiwgInN0b3JhZ2VLZXlCbG9ja2VkIiwgInZlcnNpb24iLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAicmVxdWlyZSIsICJhcGkiLCAiaW5pdE13QXBpIiwgImNvbmNhdCIsICJxdWVyeUlQQmxvY2tzIiwgIl9yZWYiLCAiX2FzeW5jVG9HZW5lcmF0b3IiLCAiYmtpcCIsICJwYXJhbXMiLCAiYWN0aW9uIiwgImZvcm1hdCIsICJmb3JtYXR2ZXJzaW9uIiwgImxpc3QiLCAiYmtsaW1pdCIsICJia3Byb3AiLCAic21heGFnZSIsICJtYXhhZ2UiLCAiZ2V0IiwgIl94IiwgImFwcGx5IiwgImFyZ3VtZW50cyIsICJxdWVyeVVzZXJCbG9ja3MiLCAiX3JlZjIiLCAiYmt1c2VycyIsICJfeDIiLCAiaW1wb3J0X2V4dF9nYWRnZXQyIiwgImdldEkxOG5NZXNzYWdlcyIsICJpbmZpbml0eSIsICJsb2NhbGl6ZSIsICJlbiIsICJCbG9ja2VkIiwgInBhcnRpYWwiLCAiemgiLCAiZCIsICJzIiwgImkxOG5NZXNzYWdlcyIsICJnZXRNZXNzYWdlIiwgImtleSIsICJhZGRaZXJvIiwgInYiLCAiaW5Ib3VycyIsICJtcyIsICJtbSIsICJNYXRoIiwgImZsb29yIiwgImhoIiwgImRkIiwgInBhcnNlVFMiLCAic3RyaW5nIiwgIm0iLCAicmVwbGFjZSIsICJtYXRjaCIsICJEYXRlIiwgIlVUQyIsICJnZXRUaW1lIiwgInVzZXJsaW5rSW5kZWYiLCAidXNlcmxpbmtQYXJ0aWFsIiwgInVzZXJsaW5rVGVtcCIsICJtYXJrTG9jYWxCbG9ja3MiLCAicmVzcG9uc2UiLCAidXNlckxpbmtzIiwgIl9yZXNwb25zZSRxdWVyeSIsICJibG9ja3MiLCAiX2l0ZXJhdG9yIiwgIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyIiwgIl9zdGVwIiwgIm4iLCAiZG9uZSIsICJibG9jayIsICJ2YWx1ZSIsICJpc1BhcnRpYWxCbGNvayIsICJyZXN0cmljdGlvbnMiLCAiY2xhc3NOYW1lIiwgImJsb2NrVGltZSIsICJleHBpcnkiLCAic3RhcnRzV2l0aCIsICJ0aW1lc3RhbXAiLCAidGlwIiwgImJ5IiwgInJlYXNvbiIsICJub3ciLCAiJGxpbmtzIiwgInVzZXIiLCAiX2l0ZXJhdG9yMiIsICJfc3RlcDIiLCAiJGxpbmsiLCAiYWRkQ2xhc3MiLCAiYXR0ciIsICJlcnIiLCAiZSIsICJmIiwgIm1hcmtCbG9ja2VkVXNlckxpbmtzIiwgInVzZXJzIiwgIk9iamVjdCIsICJrZXlzIiwgImxlbmd0aCIsICJwcm9taXNlcyIsICJ1c2Vyc1RvUXVlcnkiLCAiX2kiLCAiX3VzZXJzIiwgIl9jYWNoZWQkcXVlcnkiLCAicHJvY2Vzc2VkIiwgImNhY2hlZCIsICJtdyIsICJzdG9yYWdlIiwgImdldE9iamVjdCIsICJwdXNoIiwgInNwbGljZSIsICJfcmVzcG9uc2UkcXVlcnkyIiwgImJsb2NrUmVjb3JkcyIsICJfaXRlcmF0b3IzIiwgIl9zdGVwMyIsICJxdWVyeSIsICJfaXRlcmF0b3I0IiwgIl9zdGVwNCIsICJfYmxvY2tSZWNvcmRzJGJsb2NrJHUiLCAiX2kyIiwgIl9PYmplY3QkZW50cmllcyIsICJlbnRyaWVzIiwgInNldE9iamVjdCIsICJlcnJvciIsICJjb25zb2xlIiwgIl9pMyIsICJfcHJvbWlzZXMiLCAicHJvbWlzZSIsICJtYXJrQmxvY2tlZElQTGlua3MiLCAiX2l0ZXJhdG9yNSIsICJfc3RlcDUiLCAidXRpbCIsICJpc0lQdjRBZGRyZXNzIiwgImlzSVB2NkFkZHJlc3MiLCAidG9VcHBlckNhc2UiLCAiX2NhY2hlZCRxdWVyeTIiLCAiX3Jlc3BvbnNlJHF1ZXJ5MyIsICJfaXRlcmF0b3I2IiwgIl9zdGVwNiIsICJfaTQiLCAiX3Byb21pc2VzMiIsICJnZW5lcmF0ZVVzZXJOYW1lc3BhY2VUaXRsZXMiLCAid2dOYW1lc3BhY2VJZHMiLCAiY29uZmlnIiwgInVzZXJOYW1lc3BhY2VUaXRsZXMyIiwgIl9pNSIsICJfT2JqZWN0JGVudHJpZXMyIiwgIm5hbWVzcGFjZSIsICJpZCIsICJpbmNsdWRlcyIsICJlc2NhcGVSZWdFeHAiLCAidXNlck5hbWVzcGFjZVRpdGxlcyIsICJ1c2VyVGl0bGVSZWdleCIsICJSZWdFeHAiLCAiam9pbiIsICJ3Z0FydGljbGVQYXRoIiwgIndnU2NyaXB0IiwgImFydGljbGVSZWdleCIsICJzY3JpcHRSZWdleCIsICJnZW5lcmF0ZVVzZXJMaW5rcyIsICIkY29udGVudCIsICJfaXRlcmF0b3I3IiwgImZpbmQiLCAiX3N0ZXA3IiwgIl91c2VyIiwgIl91c2VyTGlua3MkX3VzZXIiLCAiZWxlbWVudCIsICIkZWxlbWVudCIsICIkIiwgImhhc0NsYXNzIiwgInBhcmVudCIsICJocmVmIiwgImNsYXNzTGlzdCIsICJjb250YWlucyIsICJ1cmwiLCAiVVJMIiwgImxvY2F0aW9uIiwgImhvc3QiLCAicGFnZVRpdGxlIiwgInRlc3QiLCAiZXhlYyIsICJkZWNvZGVVUklDb21wb25lbnQiLCAidXNlckV4ZWNBcnJheSIsICJzbGljZSIsICJtYXJrQmxvY2tlZFVzZXIiLCAid2dBY3Rpb24iLCAid2dOYW1lc3BhY2VOdW1iZXIiLCAiYWRkSG9vayIsICJpc0luaXQiLCAiaG9vayIsICJhZGQiLCAibWFya0Jsb2NrZWQiLCAiY2xlYXJPbGRLZXlzIiwgImxvY2FsU3RvcmFnZSIsICJoYXNPd24iLCAicmVtb3ZlSXRlbSJdCn0K
