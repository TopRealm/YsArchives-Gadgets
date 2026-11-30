/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * _addText: '{{Gadget Header|license=GPL-3.0-or-later}}'
 *
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/ShortURL}
 * @author 安忆 <i@anyi.in>; WaitSpring <me@waitspring.com>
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

// dist/ShortURL/ShortURL.js
//! src/ShortURL/modules/util/checkRevisionPage.ts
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
var checkRevisionPage = ($content) => {
  return ($content.find("#contentSub #mw-revision-nav").length || $content.find("main#content>.pre-content #mw-revision-nav").length) > 0;
};
//! src/ShortURL/modules/util/getShortDomains.ts
var getShortDomains = () => {
  const {
    wgWikiID
  } = mw.config.get();
  let domains3 = [];
  switch (wgWikiID) {
    case "zhysy":
      domains3 = ["ysymh.cc", "youshou.wiki"];
      break;
  }
  return domains3;
};
//! src/ShortURL/modules/addHeaderLink.ts
var import_ext_gadget2 = require("ext.gadget.Util");
//! src/ShortURL/modules/i18n.ts
var import_ext_gadget = require("ext.gadget.i18n");
var getI18nMessages = () => {
  return {
    "Network error": (0, import_ext_gadget.localize)({
      en: "Network error",
      ja: "ネットワークエラー",
      "zh-hans": "网络异常",
      "zh-hant": "網路異常"
    }),
    Close: (0, import_ext_gadget.localize)({
      en: "Close",
      ja: "閉じる",
      "zh-hans": "关闭",
      "zh-hant": "關閉"
    }),
    Copy: (0, import_ext_gadget.localize)({
      en: "Copy",
      "zh-hans": "复制",
      "zh-hant": "復製"
    }),
    "Copy failed": (0, import_ext_gadget.localize)({
      en: "Failed to copy.",
      ja: "コピーに失敗しました。",
      "zh-hans": "复制失败",
      "zh-hant": "複製失敗"
    }),
    "Page URL": (0, import_ext_gadget.localize)({
      en: "Permanent URL",
      "zh-hans": "页面链接",
      "zh-hant": "頁面網址"
    }),
    "Permanent URL": (0, import_ext_gadget.localize)({
      en: "Permanent URL",
      "zh-hans": "永久链接",
      "zh-hant": "永久網址"
    }),
    "Share URL for the page": (0, import_ext_gadget.localize)({
      en: "Share URL for the page",
      "zh-hans": "分享本页链接",
      "zh-hant": "分享本頁網址"
    }),
    "Short URL": (0, import_ext_gadget.localize)({
      en: "Short URL",
      "zh-hans": "短链接",
      "zh-hant": "短網址"
    }),
    "Show URL": (0, import_ext_gadget.localize)({
      en: "Show URL",
      "zh-hans": "显示该页链接",
      "zh-hant": "顯示該頁網址"
    }),
    "URL copied to clipboard": (0, import_ext_gadget.localize)({
      en: "The URL has been copied to clipboard:",
      "zh-hans": "已复制本页链接：",
      "zh-hant": "已復製本頁網址："
    })
  };
};
var i18nMessages = getI18nMessages();
var getMessage = (key) => {
  return i18nMessages[key] || key;
};
//! src/ShortURL/modules/copyText.ts
var copyText = /* @__PURE__ */ (function() {
  var _ref = _asyncToGenerator(function* (text) {
    const copyWithExecCommand = () => {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "true");
      helper.style.position = "fixed";
      helper.style.top = "-9999px";
      helper.style.left = "-9999px";
      document.body.append(helper);
      try {
        helper.select();
        if (!document.execCommand("copy")) {
          throw new Error('document.execCommand("copy") failed');
        }
      } finally {
        helper.remove();
      }
    };
    const copy = /* @__PURE__ */ (function() {
      var _ref2 = _asyncToGenerator(function* () {
        if (navigator.clipboard && window.isSecureContext) {
          try {
            yield navigator.clipboard.writeText(text);
            return;
          } catch (error) {
            try {
              copyWithExecCommand();
              return;
            } catch (fallbackError) {
              console.error("[ShortURL] Clipboard API and fallback copy failed:", error, fallbackError);
              throw fallbackError;
            }
          }
        }
        copyWithExecCommand();
      });
      return function copy2() {
        return _ref2.apply(this, arguments);
      };
    })();
    try {
      yield copy();
      const $notifyElement = $("<span>").append(getMessage("URL copied to clipboard"), "<br>", $("<a>").attr("href", "#").on("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
      }).text(text));
      void mw.notify($notifyElement, {
        tag: "shortURL",
        type: "info"
      });
    } catch (error) {
      console.error("[ShortURL] Failed to copy text:", error);
      void mw.notify(getMessage("Copy failed"), {
        type: "error",
        tag: "shortURL"
      });
    }
  });
  return function copyText2(_x) {
    return _ref.apply(this, arguments);
  };
})();
//! src/ShortURL/modules/addHeaderLink.ts
var import_ext_gadget3 = require("ext.gadget.Tippy");
var {
  wgUserName
} = mw.config.get();
var domains = getShortDomains();
var headerLinkEventListener = {
  remove: () => {
  }
};
var addHeaderLink = (link, permaLink) => {
  let headerLink = document.querySelector("#mw-indicator-shortURL a");
  if (!headerLink) {
    var _document$querySelect;
    headerLink = document.createElement("a");
    headerLink.href = "#";
    headerLink.setAttribute("aria-label", wgUserName ? getMessage("Short URL") : getMessage("Share URL for the page"));
    const icon = document.createElement("span");
    icon.className = "gadget-short-link__icon";
    icon.textContent = wgUserName ? getMessage("Short URL") : getMessage("Share URL for the page");
    headerLink.append(icon);
    (0, import_ext_gadget3.tippy)(headerLink, {
      arrow: true,
      content: wgUserName ? getMessage("Short URL") : getMessage("Share URL for the page"),
      placement: "bottom"
    });
    const headerElement = document.createElement("div");
    headerElement.className = "mw-indicator";
    headerElement.id = "mw-indicator-shortURL";
    headerElement.append(headerLink);
    (_document$querySelect = document.querySelector(".mw-indicators")) === null || _document$querySelect === void 0 || _document$querySelect.prepend(headerElement);
  }
  const fullLink = wgUserName ? "https://".concat(domains[0]).concat(link) : "https://".concat(location.host).concat(permaLink);
  const headerLinkClickListener = (event) => {
    event.preventDefault();
    void copyText(fullLink);
  };
  headerLinkEventListener.remove();
  headerLinkEventListener = (0, import_ext_gadget2.addEventListenerWithRemover)({
    target: headerLink,
    type: "click",
    listener: headerLinkClickListener
  });
};
//! src/ShortURL/modules/addPortletLink.ts
var import_ext_gadget4 = require("ext.gadget.Util");
var {
  skin,
  wgUserName: wgUserName2
} = mw.config.get();
var domains2 = getShortDomains();
var portletLinkEventListener = {
  remove: () => {
  }
};
var openDialog = /* @__PURE__ */ (function() {
  var _ref3 = _asyncToGenerator(function* (items) {
    try {
      const moduleName = "ext.gadget.CopyTextDialog";
      const require2 = yield mw.loader.using(moduleName);
      const {
        showCopyTextDialog
      } = require2(moduleName);
      showCopyTextDialog({
        title: getMessage("Share URL for the page"),
        items,
        copyLabel: getMessage("Copy"),
        closeLabel: getMessage("Close"),
        onCopy: copyText
      });
    } catch (error) {
      mw.log.warn("[ShortURL] ext.gadget.CopyTextDialog is unavailable; copying the first item instead.", error);
      const [firstItem] = items;
      if (firstItem) {
        yield copyText(firstItem.text);
      }
    }
  });
  return function openDialog2(_x2) {
    return _ref3.apply(this, arguments);
  };
})();
var addPortletLink = (link, permaLink) => {
  const portletId = document.querySelector("#p-cactions") ? "p-cactions" : "p-tb";
  let portletLink = document.querySelector("#t-shortlink");
  portletLink || (portletLink = mw.util.addPortletLink(portletId, "#", getMessage("Share URL for the page"), "t-shortlink", getMessage("Show URL")));
  if (portletLink) {
    var _portletLink$firstEle;
    const portletLinkClickListener = (event) => {
      event.preventDefault();
      const items = [{
        label: getMessage("Page URL"),
        text: location.href
      }, {
        label: getMessage("Permanent URL"),
        text: "https://".concat(location.host).concat(permaLink)
      }];
      if (wgUserName2) {
        var _iterator = _createForOfIteratorHelper(domains2.entries()), _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done; ) {
            const [i, domain] = _step.value;
            items.push({
              label: "".concat(getMessage("Short URL")).concat(i + 1),
              text: "https://".concat(domain).concat(link)
            });
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      }
      void openDialog(items);
    };
    portletLinkEventListener.remove();
    portletLinkEventListener = (0, import_ext_gadget4.addEventListenerWithRemover)({
      target: (_portletLink$firstEle = portletLink.firstElementChild) !== null && _portletLink$firstEle !== void 0 ? _portletLink$firstEle : portletLink,
      type: "click",
      listener: portletLinkClickListener
    });
    if (skin === "citizen" && !$(portletLink).find("#mw-ui-icon-wikimedia-shortlink").length) {
      $(portletLink).find("a").prepend('<span id="mw-ui-icon-wikimedia-shortlink" class="citizen-ui-icon mw-ui-icon-link mw-ui-icon-wikimedia-link"></span>');
    }
  }
};
//! src/ShortURL/modules/buildLink.ts
var buildLink = (oldId, diffId) => {
  let link = "/d";
  let permaLink = "/wiki/Special:Diff";
  if (oldId) {
    link += "/".concat(oldId);
    permaLink += "/".concat(oldId);
  }
  link += "/".concat(diffId);
  permaLink += "/".concat(diffId);
  addHeaderLink(link, permaLink);
  addPortletLink(link, permaLink);
};
//! src/ShortURL/options.json
var version = "2.0";
//! src/ShortURL/modules/api.ts
var import_ext_gadget5 = require("ext.gadget.Util");
var api = (0, import_ext_gadget5.initMwApi)("ShortURL/".concat(version));
//! src/ShortURL/modules/util/queryApi.ts
var import_ext_gadget6 = require("ext.gadget.Toastify");
var parameters = {
  action: "compare",
  format: "json",
  formatversion: "2",
  prop: "ids",
  torelative: "prev",
  smaxage: 600,
  maxage: 600
};
var queryApi = /* @__PURE__ */ (function() {
  var _ref4 = _asyncToGenerator(function* (diffId) {
    try {
      return yield api.get({
        ...parameters,
        fromrev: diffId
      });
    } catch (error) {
      console.error("[ShortURL] Ajax error:", error);
      (0, import_ext_gadget6.toastify)({
        text: getMessage("Network error"),
        close: true,
        duration: -1
      }, "error");
      return {};
    }
  });
  return function queryApi2(_x3) {
    return _ref4.apply(this, arguments);
  };
})();
//! src/ShortURL/modules/compareWithRemoteDiffId.ts
var compareWithRemoteDiffId = /* @__PURE__ */ (function() {
  var _ref5 = _asyncToGenerator(function* (diffId) {
    var _response$compare;
    const response = yield queryApi(diffId);
    if (diffId === mw.config.get("wgDiffNewId") && ((_response$compare = response["compare"]) === null || _response$compare === void 0 ? void 0 : _response$compare.fromrevid) === mw.config.get("wgDiffOldId")) {
      buildLink(0, diffId);
    }
  });
  return function compareWithRemoteDiffId2(_x4) {
    return _ref5.apply(this, arguments);
  };
})();
//! src/ShortURL/modules/processId.ts
var processId = (isRevisionPage, {
  articleId,
  diffId,
  oldId,
  revisionId
}) => {
  if (diffId) {
    buildLink(oldId, diffId);
    if (oldId) {
      void compareWithRemoteDiffId(diffId);
    }
  } else if (revisionId && isRevisionPage) {
    addHeaderLink("/p/".concat(revisionId), "/wiki/Special:Permalink/".concat(revisionId));
    addPortletLink("/p/".concat(revisionId), "/wiki/Special:Permalink/".concat(revisionId));
  } else if (articleId) {
    addHeaderLink("/c/".concat(articleId), "/index.php?curid=".concat(articleId));
    addPortletLink("/c/".concat(articleId), "/index.php?curid=".concat(articleId));
  }
};
//! src/ShortURL/ShortURL.ts
(function shortURL() {
  const {
    wgAction,
    wgArticleId,
    wgNamespaceNumber
  } = mw.config.get();
  const domains3 = getShortDomains();
  if (!domains3.length || wgNamespaceNumber < 0) {
    return;
  }
  if (wgAction === "view" && wgArticleId) {
    mw.hook("wikipage.content").add(($content) => {
      if ($content.attr("id") !== "mw-content-text") {
        return;
      }
      const isRevisionPage = checkRevisionPage($content);
      processId(isRevisionPage, {
        articleId: mw.config.get("wgArticleId"),
        diffId: mw.config.get("wgDiffNewId"),
        oldId: mw.config.get("wgDiffOldId"),
        revisionId: mw.config.get("wgRevisionId")
      });
    });
  }
})();

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL1Nob3J0VVJML21vZHVsZXMvdXRpbC9jaGVja1JldmlzaW9uUGFnZS50cyIsICJzcmMvU2hvcnRVUkwvbW9kdWxlcy91dGlsL2dldFNob3J0RG9tYWlucy50cyIsICJzcmMvU2hvcnRVUkwvbW9kdWxlcy9hZGRIZWFkZXJMaW5rLnRzIiwgInNyYy9TaG9ydFVSTC9tb2R1bGVzL2kxOG4udHMiLCAic3JjL1Nob3J0VVJML21vZHVsZXMvY29weVRleHQudHMiLCAic3JjL1Nob3J0VVJML21vZHVsZXMvYWRkUG9ydGxldExpbmsudHMiLCAic3JjL1Nob3J0VVJML21vZHVsZXMvYnVpbGRMaW5rLnRzIiwgInNyYy9TaG9ydFVSTC9vcHRpb25zLmpzb24iLCAic3JjL1Nob3J0VVJML21vZHVsZXMvYXBpLnRzIiwgInNyYy9TaG9ydFVSTC9tb2R1bGVzL3V0aWwvcXVlcnlBcGkudHMiLCAic3JjL1Nob3J0VVJML21vZHVsZXMvY29tcGFyZVdpdGhSZW1vdGVEaWZmSWQudHMiLCAic3JjL1Nob3J0VVJML21vZHVsZXMvcHJvY2Vzc0lkLnRzIiwgInNyYy9TaG9ydFVSTC9TaG9ydFVSTC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiY29uc3QgY2hlY2tSZXZpc2lvblBhZ2UgPSAoJGNvbnRlbnQ6IEpRdWVyeSk6IGJvb2xlYW4gPT4ge1xuXHRyZXR1cm4gKFxuXHRcdCgkY29udGVudC5maW5kKCcjY29udGVudFN1YiAjbXctcmV2aXNpb24tbmF2JykubGVuZ3RoIHx8XG5cdFx0XHQkY29udGVudC5maW5kKCdtYWluI2NvbnRlbnQ+LnByZS1jb250ZW50ICNtdy1yZXZpc2lvbi1uYXYnKS5sZW5ndGgpID4gMFxuXHQpO1xufTtcblxuZXhwb3J0IHtjaGVja1JldmlzaW9uUGFnZX07XG4iLCAiY29uc3QgZ2V0U2hvcnREb21haW5zID0gKCk6IHN0cmluZ1tdID0+IHtcblx0Y29uc3Qge3dnV2lraUlEfSA9IG13LmNvbmZpZy5nZXQoKTtcblx0bGV0IGRvbWFpbnM6IHN0cmluZ1tdID0gW107XG5cblx0c3dpdGNoICh3Z1dpa2lJRCkge1xuXHRcdGNhc2UgJ3poeXN5Jzpcblx0XHRcdGRvbWFpbnMgPSBbJ3lzeW1oLmNjJywgJ3lvdXNob3Uud2lraSddO1xuXHRcdFx0YnJlYWs7XG5cdH1cblxuXHRyZXR1cm4gZG9tYWlucztcbn07XG5cbmV4cG9ydCB7Z2V0U2hvcnREb21haW5zfTtcbiIsICJpbXBvcnQge2FkZEV2ZW50TGlzdGVuZXJXaXRoUmVtb3Zlcn0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcbmltcG9ydCB7Y29weVRleHR9IGZyb20gJy4vY29weVRleHQnO1xuaW1wb3J0IHtnZXRNZXNzYWdlfSBmcm9tICcuL2kxOG4nO1xuaW1wb3J0IHtnZXRTaG9ydERvbWFpbnN9IGZyb20gJy4vdXRpbC9nZXRTaG9ydERvbWFpbnMnO1xuaW1wb3J0IHt0aXBweX0gZnJvbSAnZXh0LmdhZGdldC5UaXBweSc7XG5cbmNvbnN0IHt3Z1VzZXJOYW1lfSA9IG13LmNvbmZpZy5nZXQoKTtcbmNvbnN0IGRvbWFpbnMgPSBnZXRTaG9ydERvbWFpbnMoKTtcblxubGV0IGhlYWRlckxpbmtFdmVudExpc3RlbmVyOiBSZXR1cm5UeXBlPHR5cGVvZiBhZGRFdmVudExpc3RlbmVyV2l0aFJlbW92ZXI+ID0ge1xuXHRyZW1vdmU6ICgpOiB2b2lkID0+IHt9LFxufTtcblxuY29uc3QgYWRkSGVhZGVyTGluayA9IChsaW5rOiBzdHJpbmcsIHBlcm1hTGluazogc3RyaW5nKTogdm9pZCA9PiB7XG5cdGxldCBoZWFkZXJMaW5rOiBIVE1MQW5jaG9yRWxlbWVudCB8IG51bGwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjbXctaW5kaWNhdG9yLXNob3J0VVJMIGEnKTtcblx0aWYgKCFoZWFkZXJMaW5rKSB7XG5cdFx0aGVhZGVyTGluayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2EnKTtcblx0XHRoZWFkZXJMaW5rLmhyZWYgPSAnIyc7XG5cdFx0aGVhZGVyTGluay5zZXRBdHRyaWJ1dGUoXG5cdFx0XHQnYXJpYS1sYWJlbCcsXG5cdFx0XHR3Z1VzZXJOYW1lID8gZ2V0TWVzc2FnZSgnU2hvcnQgVVJMJykgOiBnZXRNZXNzYWdlKCdTaGFyZSBVUkwgZm9yIHRoZSBwYWdlJylcblx0XHQpO1xuXHRcdGNvbnN0IGljb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG5cdFx0Ly8gVGhlIGZvbGxvd2luZyBjbGFzc2VzIGFyZSB1c2VkIGhlcmU6XG5cdFx0Ly8gKiBzZWUgU2hvcnRVUkwtcGFnZXN0eWxlc1xuXHRcdC8vICogZm9yIG1vcmUgaW5mb3JtYXRpb25cblx0XHRpY29uLmNsYXNzTmFtZSA9ICdnYWRnZXQtc2hvcnQtbGlua19faWNvbic7XG5cdFx0aWNvbi50ZXh0Q29udGVudCA9IHdnVXNlck5hbWUgPyBnZXRNZXNzYWdlKCdTaG9ydCBVUkwnKSA6IGdldE1lc3NhZ2UoJ1NoYXJlIFVSTCBmb3IgdGhlIHBhZ2UnKTtcblx0XHRoZWFkZXJMaW5rLmFwcGVuZChpY29uKTtcblxuXHRcdHRpcHB5KGhlYWRlckxpbmssIHtcblx0XHRcdGFycm93OiB0cnVlLFxuXHRcdFx0Y29udGVudDogd2dVc2VyTmFtZSA/IGdldE1lc3NhZ2UoJ1Nob3J0IFVSTCcpIDogZ2V0TWVzc2FnZSgnU2hhcmUgVVJMIGZvciB0aGUgcGFnZScpLFxuXHRcdFx0cGxhY2VtZW50OiAnYm90dG9tJyxcblx0XHR9KTtcblxuXHRcdGNvbnN0IGhlYWRlckVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcblx0XHRoZWFkZXJFbGVtZW50LmNsYXNzTmFtZSA9ICdtdy1pbmRpY2F0b3InO1xuXHRcdGhlYWRlckVsZW1lbnQuaWQgPSAnbXctaW5kaWNhdG9yLXNob3J0VVJMJztcblx0XHRoZWFkZXJFbGVtZW50LmFwcGVuZChoZWFkZXJMaW5rKTtcblx0XHRkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcubXctaW5kaWNhdG9ycycpPy5wcmVwZW5kKGhlYWRlckVsZW1lbnQpO1xuXHR9XG5cblx0Y29uc3QgZnVsbExpbms6IHN0cmluZyA9IHdnVXNlck5hbWUgPyBgaHR0cHM6Ly8ke2RvbWFpbnNbMF19JHtsaW5rfWAgOiBgaHR0cHM6Ly8ke2xvY2F0aW9uLmhvc3R9JHtwZXJtYUxpbmt9YDtcblxuXHRjb25zdCBoZWFkZXJMaW5rQ2xpY2tMaXN0ZW5lciA9IChldmVudDogTW91c2VFdmVudCk6IHZvaWQgPT4ge1xuXHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0dm9pZCBjb3B5VGV4dChmdWxsTGluayk7XG5cdH07XG5cblx0aGVhZGVyTGlua0V2ZW50TGlzdGVuZXIucmVtb3ZlKCk7XG5cdGhlYWRlckxpbmtFdmVudExpc3RlbmVyID0gYWRkRXZlbnRMaXN0ZW5lcldpdGhSZW1vdmVyKHtcblx0XHR0YXJnZXQ6IGhlYWRlckxpbmssXG5cdFx0dHlwZTogJ2NsaWNrJyxcblx0XHRsaXN0ZW5lcjogaGVhZGVyTGlua0NsaWNrTGlzdGVuZXIsXG5cdH0pO1xufTtcblxuZXhwb3J0IHthZGRIZWFkZXJMaW5rfTtcbiIsICJpbXBvcnQge2xvY2FsaXplfSBmcm9tICdleHQuZ2FkZ2V0LmkxOG4nO1xuXG5jb25zdCBnZXRJMThuTWVzc2FnZXMgPSAoKSA9PiB7XG5cdHJldHVybiB7XG5cdFx0J05ldHdvcmsgZXJyb3InOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ05ldHdvcmsgZXJyb3InLFxuXHRcdFx0amE6ICfjg43jg4Pjg4jjg6/jg7zjgq/jgqjjg6njg7wnLFxuXHRcdFx0J3poLWhhbnMnOiAn572R57uc5byC5bi4Jyxcblx0XHRcdCd6aC1oYW50JzogJ+e2sui3r+eVsOW4uCcsXG5cdFx0fSksXG5cdFx0Q2xvc2U6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnQ2xvc2UnLFxuXHRcdFx0amE6ICfplonjgZjjgosnLFxuXHRcdFx0J3poLWhhbnMnOiAn5YWz6ZetJyxcblx0XHRcdCd6aC1oYW50JzogJ+mXnOmWiScsXG5cdFx0fSksXG5cdFx0Q29weTogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdDb3B5Jyxcblx0XHRcdCd6aC1oYW5zJzogJ+WkjeWIticsXG5cdFx0XHQnemgtaGFudCc6ICflvqnoo70nLFxuXHRcdH0pLFxuXHRcdCdDb3B5IGZhaWxlZCc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnRmFpbGVkIHRvIGNvcHkuJyxcblx0XHRcdGphOiAn44Kz44OU44O844Gr5aSx5pWX44GX44G+44GX44Gf44CCJyxcblx0XHRcdCd6aC1oYW5zJzogJ+WkjeWItuWksei0pScsXG5cdFx0XHQnemgtaGFudCc6ICfopIfoo73lpLHmlZcnLFxuXHRcdH0pLFxuXHRcdCdQYWdlIFVSTCc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnUGVybWFuZW50IFVSTCcsXG5cdFx0XHQnemgtaGFucyc6ICfpobXpnaLpk77mjqUnLFxuXHRcdFx0J3poLWhhbnQnOiAn6aCB6Z2i57ay5Z2AJyxcblx0XHR9KSxcblx0XHQnUGVybWFuZW50IFVSTCc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnUGVybWFuZW50IFVSTCcsXG5cdFx0XHQnemgtaGFucyc6ICfmsLjkuYXpk77mjqUnLFxuXHRcdFx0J3poLWhhbnQnOiAn5rC45LmF57ay5Z2AJyxcblx0XHR9KSxcblx0XHQnU2hhcmUgVVJMIGZvciB0aGUgcGFnZSc6IGxvY2FsaXplKHtcblx0XHRcdGVuOiAnU2hhcmUgVVJMIGZvciB0aGUgcGFnZScsXG5cdFx0XHQnemgtaGFucyc6ICfliIbkuqvmnKzpobXpk77mjqUnLFxuXHRcdFx0J3poLWhhbnQnOiAn5YiG5Lqr5pys6aCB57ay5Z2AJyxcblx0XHR9KSxcblx0XHQnU2hvcnQgVVJMJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdTaG9ydCBVUkwnLFxuXHRcdFx0J3poLWhhbnMnOiAn55+t6ZO+5o6lJyxcblx0XHRcdCd6aC1oYW50JzogJ+efree2suWdgCcsXG5cdFx0fSksXG5cdFx0J1Nob3cgVVJMJzogbG9jYWxpemUoe1xuXHRcdFx0ZW46ICdTaG93IFVSTCcsXG5cdFx0XHQnemgtaGFucyc6ICfmmL7npLror6XpobXpk77mjqUnLFxuXHRcdFx0J3poLWhhbnQnOiAn6aGv56S66Kmy6aCB57ay5Z2AJyxcblx0XHR9KSxcblx0XHQnVVJMIGNvcGllZCB0byBjbGlwYm9hcmQnOiBsb2NhbGl6ZSh7XG5cdFx0XHRlbjogJ1RoZSBVUkwgaGFzIGJlZW4gY29waWVkIHRvIGNsaXBib2FyZDonLFxuXHRcdFx0J3poLWhhbnMnOiAn5bey5aSN5Yi25pys6aG16ZO+5o6l77yaJyxcblx0XHRcdCd6aC1oYW50JzogJ+W3suW+qeijveacrOmggee2suWdgO+8micsXG5cdFx0fSksXG5cdH07XG59O1xuXG5jb25zdCBpMThuTWVzc2FnZXMgPSBnZXRJMThuTWVzc2FnZXMoKTtcblxuY29uc3QgZ2V0TWVzc2FnZTogR2V0TWVzc2FnZXM8dHlwZW9mIGkxOG5NZXNzYWdlcz4gPSAoa2V5KSA9PiB7XG5cdHJldHVybiBpMThuTWVzc2FnZXNba2V5XSB8fCBrZXk7XG59O1xuXG5leHBvcnQge2dldE1lc3NhZ2V9O1xuIiwgImltcG9ydCB7Z2V0TWVzc2FnZX0gZnJvbSAnLi9pMThuJztcblxuY29uc3QgY29weVRleHQgPSBhc3luYyAodGV4dDogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdGNvbnN0IGNvcHlXaXRoRXhlY0NvbW1hbmQgPSAoKTogdm9pZCA9PiB7XG5cdFx0Y29uc3QgaGVscGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgndGV4dGFyZWEnKTtcblx0XHRoZWxwZXIudmFsdWUgPSB0ZXh0O1xuXHRcdGhlbHBlci5zZXRBdHRyaWJ1dGUoJ3JlYWRvbmx5JywgJ3RydWUnKTtcblx0XHRoZWxwZXIuc3R5bGUucG9zaXRpb24gPSAnZml4ZWQnO1xuXHRcdGhlbHBlci5zdHlsZS50b3AgPSAnLTk5OTlweCc7XG5cdFx0aGVscGVyLnN0eWxlLmxlZnQgPSAnLTk5OTlweCc7XG5cdFx0ZG9jdW1lbnQuYm9keS5hcHBlbmQoaGVscGVyKTtcblx0XHR0cnkge1xuXHRcdFx0aGVscGVyLnNlbGVjdCgpO1xuXHRcdFx0aWYgKCFkb2N1bWVudC5leGVjQ29tbWFuZCgnY29weScpKSB7XG5cdFx0XHRcdHRocm93IG5ldyBFcnJvcignZG9jdW1lbnQuZXhlY0NvbW1hbmQoXCJjb3B5XCIpIGZhaWxlZCcpO1xuXHRcdFx0fVxuXHRcdH0gZmluYWxseSB7XG5cdFx0XHRoZWxwZXIucmVtb3ZlKCk7XG5cdFx0fVxuXHR9O1xuXG5cdGNvbnN0IGNvcHkgPSBhc3luYyAoKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdFx0aWYgKG5hdmlnYXRvci5jbGlwYm9hcmQgJiYgd2luZG93LmlzU2VjdXJlQ29udGV4dCkge1xuXHRcdFx0dHJ5IHtcblx0XHRcdFx0YXdhaXQgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQodGV4dCk7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0XHRcdHRyeSB7XG5cdFx0XHRcdFx0Y29weVdpdGhFeGVjQ29tbWFuZCgpO1xuXHRcdFx0XHRcdHJldHVybjtcblx0XHRcdFx0fSBjYXRjaCAoZmFsbGJhY2tFcnJvcikge1xuXHRcdFx0XHRcdGNvbnNvbGUuZXJyb3IoJ1tTaG9ydFVSTF0gQ2xpcGJvYXJkIEFQSSBhbmQgZmFsbGJhY2sgY29weSBmYWlsZWQ6JywgZXJyb3IsIGZhbGxiYWNrRXJyb3IpO1xuXHRcdFx0XHRcdHRocm93IGZhbGxiYWNrRXJyb3I7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cblx0XHRjb3B5V2l0aEV4ZWNDb21tYW5kKCk7XG5cdH07XG5cblx0dHJ5IHtcblx0XHRhd2FpdCBjb3B5KCk7XG5cdFx0Y29uc3QgJG5vdGlmeUVsZW1lbnQ6IEpRdWVyeSA9ICQoJzxzcGFuPicpLmFwcGVuZChcblx0XHRcdGdldE1lc3NhZ2UoJ1VSTCBjb3BpZWQgdG8gY2xpcGJvYXJkJyksXG5cdFx0XHQnPGJyPicsXG5cdFx0XHQkKCc8YT4nKVxuXHRcdFx0XHQuYXR0cignaHJlZicsICcjJylcblx0XHRcdFx0Lm9uKCdjbGljaycsIChldmVudDogSlF1ZXJ5LkNsaWNrRXZlbnQpOiB2b2lkID0+IHtcblx0XHRcdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0XHRcdGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuXHRcdFx0XHR9KVxuXHRcdFx0XHQudGV4dCh0ZXh0KVxuXHRcdCk7XG5cdFx0dm9pZCBtdy5ub3RpZnkoJG5vdGlmeUVsZW1lbnQsIHtcblx0XHRcdHRhZzogJ3Nob3J0VVJMJyxcblx0XHRcdHR5cGU6ICdpbmZvJyxcblx0XHR9KTtcblx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRjb25zb2xlLmVycm9yKCdbU2hvcnRVUkxdIEZhaWxlZCB0byBjb3B5IHRleHQ6JywgZXJyb3IpO1xuXHRcdHZvaWQgbXcubm90aWZ5KGdldE1lc3NhZ2UoJ0NvcHkgZmFpbGVkJyksIHtcblx0XHRcdHR5cGU6ICdlcnJvcicsXG5cdFx0XHR0YWc6ICdzaG9ydFVSTCcsXG5cdFx0fSk7XG5cdH1cbn07XG5cbmV4cG9ydCB7Y29weVRleHR9O1xuIiwgImltcG9ydCB7YWRkRXZlbnRMaXN0ZW5lcldpdGhSZW1vdmVyfSBmcm9tICdleHQuZ2FkZ2V0LlV0aWwnO1xuaW1wb3J0IHtjb3B5VGV4dH0gZnJvbSAnLi9jb3B5VGV4dCc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4vaTE4bic7XG5pbXBvcnQge2dldFNob3J0RG9tYWluc30gZnJvbSAnLi91dGlsL2dldFNob3J0RG9tYWlucyc7XG5cbmludGVyZmFjZSBDb3B5SXRlbSB7XG5cdGxhYmVsOiBzdHJpbmc7XG5cdHRleHQ6IHN0cmluZztcbn1cblxuY29uc3Qge3NraW4sIHdnVXNlck5hbWV9ID0gbXcuY29uZmlnLmdldCgpO1xuY29uc3QgZG9tYWlucyA9IGdldFNob3J0RG9tYWlucygpO1xuXG5sZXQgcG9ydGxldExpbmtFdmVudExpc3RlbmVyOiBSZXR1cm5UeXBlPHR5cGVvZiBhZGRFdmVudExpc3RlbmVyV2l0aFJlbW92ZXI+ID0ge1xuXHRyZW1vdmU6ICgpOiB2b2lkID0+IHt9LFxufTtcblxuY29uc3Qgb3BlbkRpYWxvZyA9IGFzeW5jIChpdGVtczogQ29weUl0ZW1bXSk6IFByb21pc2U8dm9pZD4gPT4ge1xuXHR0cnkge1xuXHRcdGNvbnN0IG1vZHVsZU5hbWUgPSAnZXh0LmdhZGdldC5Db3B5VGV4dERpYWxvZyc7XG5cdFx0Y29uc3QgcmVxdWlyZSA9IGF3YWl0IG13LmxvYWRlci51c2luZyhtb2R1bGVOYW1lKTtcblx0XHRjb25zdCB7c2hvd0NvcHlUZXh0RGlhbG9nfSA9IHJlcXVpcmUobW9kdWxlTmFtZSkgYXMgdHlwZW9mIGltcG9ydCgnZXh0LmdhZGdldC5Db3B5VGV4dERpYWxvZycpO1xuXG5cdFx0c2hvd0NvcHlUZXh0RGlhbG9nKHtcblx0XHRcdHRpdGxlOiBnZXRNZXNzYWdlKCdTaGFyZSBVUkwgZm9yIHRoZSBwYWdlJyksXG5cdFx0XHRpdGVtcyxcblx0XHRcdGNvcHlMYWJlbDogZ2V0TWVzc2FnZSgnQ29weScpLFxuXHRcdFx0Y2xvc2VMYWJlbDogZ2V0TWVzc2FnZSgnQ2xvc2UnKSxcblx0XHRcdG9uQ29weTogY29weVRleHQsXG5cdFx0fSk7XG5cdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0Ly8gYGV4dC5nYWRnZXQuQ29weVRleHREaWFsb2dgIG1heSBiZSB1bmtub3duIGlmIHRoZSBnYWRnZXQgaXMgbm90IGRlcGxveWVkIG9uIHRoaXMgd2lraS5cblx0XHQvLyBGYWxsIGJhY2sgdG8gY29weWluZyB0aGUgZmlyc3QgaXRlbSAodGhlIHBhZ2UgVVJMKSBkaXJlY3RseS5cblx0XHRtdy5sb2cud2FybignW1Nob3J0VVJMXSBleHQuZ2FkZ2V0LkNvcHlUZXh0RGlhbG9nIGlzIHVuYXZhaWxhYmxlOyBjb3B5aW5nIHRoZSBmaXJzdCBpdGVtIGluc3RlYWQuJywgZXJyb3IpO1xuXHRcdGNvbnN0IFtmaXJzdEl0ZW1dID0gaXRlbXM7XG5cdFx0aWYgKGZpcnN0SXRlbSkge1xuXHRcdFx0YXdhaXQgY29weVRleHQoZmlyc3RJdGVtLnRleHQpO1xuXHRcdH1cblx0fVxufTtcblxuY29uc3QgYWRkUG9ydGxldExpbmsgPSAobGluazogc3RyaW5nLCBwZXJtYUxpbms6IHN0cmluZyk6IHZvaWQgPT4ge1xuXHRjb25zdCBwb3J0bGV0SWQ6ICdwLWNhY3Rpb25zJyB8ICdwLXRiJyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyNwLWNhY3Rpb25zJykgPyAncC1jYWN0aW9ucycgOiAncC10Yic7XG5cdGxldCBwb3J0bGV0TGluazogSFRNTExJRWxlbWVudCB8IG51bGwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcjdC1zaG9ydGxpbmsnKTtcblx0cG9ydGxldExpbmsgfHw9IG13LnV0aWwuYWRkUG9ydGxldExpbmsoXG5cdFx0cG9ydGxldElkLFxuXHRcdCcjJyxcblx0XHRnZXRNZXNzYWdlKCdTaGFyZSBVUkwgZm9yIHRoZSBwYWdlJyksXG5cdFx0J3Qtc2hvcnRsaW5rJyxcblx0XHRnZXRNZXNzYWdlKCdTaG93IFVSTCcpXG5cdCk7XG5cblx0aWYgKHBvcnRsZXRMaW5rKSB7XG5cdFx0Y29uc3QgcG9ydGxldExpbmtDbGlja0xpc3RlbmVyID0gKGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZCA9PiB7XG5cdFx0XHRldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuXHRcdFx0Y29uc3QgaXRlbXM6IENvcHlJdGVtW10gPSBbXG5cdFx0XHRcdHtsYWJlbDogZ2V0TWVzc2FnZSgnUGFnZSBVUkwnKSwgdGV4dDogbG9jYXRpb24uaHJlZn0sXG5cdFx0XHRcdHtsYWJlbDogZ2V0TWVzc2FnZSgnUGVybWFuZW50IFVSTCcpLCB0ZXh0OiBgaHR0cHM6Ly8ke2xvY2F0aW9uLmhvc3R9JHtwZXJtYUxpbmt9YH0sXG5cdFx0XHRdO1xuXHRcdFx0aWYgKHdnVXNlck5hbWUpIHtcblx0XHRcdFx0Zm9yIChjb25zdCBbaSwgZG9tYWluXSBvZiBkb21haW5zLmVudHJpZXMoKSkge1xuXHRcdFx0XHRcdGl0ZW1zLnB1c2goe2xhYmVsOiBgJHtnZXRNZXNzYWdlKCdTaG9ydCBVUkwnKX0ke2kgKyAxfWAsIHRleHQ6IGBodHRwczovLyR7ZG9tYWlufSR7bGlua31gfSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHZvaWQgb3BlbkRpYWxvZyhpdGVtcyk7XG5cdFx0fTtcblxuXHRcdHBvcnRsZXRMaW5rRXZlbnRMaXN0ZW5lci5yZW1vdmUoKTtcblx0XHRwb3J0bGV0TGlua0V2ZW50TGlzdGVuZXIgPSBhZGRFdmVudExpc3RlbmVyV2l0aFJlbW92ZXIoe1xuXHRcdFx0dGFyZ2V0OiAocG9ydGxldExpbmsuZmlyc3RFbGVtZW50Q2hpbGQgPz8gcG9ydGxldExpbmspIGFzIEhUTUxFbGVtZW50LFxuXHRcdFx0dHlwZTogJ2NsaWNrJyxcblx0XHRcdGxpc3RlbmVyOiBwb3J0bGV0TGlua0NsaWNrTGlzdGVuZXIsXG5cdFx0fSk7XG5cblx0XHRpZiAoc2tpbiA9PT0gJ2NpdGl6ZW4nICYmICEkKHBvcnRsZXRMaW5rKS5maW5kKCcjbXctdWktaWNvbi13aWtpbWVkaWEtc2hvcnRsaW5rJykubGVuZ3RoKSB7XG5cdFx0XHQkKHBvcnRsZXRMaW5rKVxuXHRcdFx0XHQuZmluZCgnYScpXG5cdFx0XHRcdC5wcmVwZW5kKFxuXHRcdFx0XHRcdCc8c3BhbiBpZD1cIm13LXVpLWljb24td2lraW1lZGlhLXNob3J0bGlua1wiIGNsYXNzPVwiY2l0aXplbi11aS1pY29uIG13LXVpLWljb24tbGluayBtdy11aS1pY29uLXdpa2ltZWRpYS1saW5rXCI+PC9zcGFuPidcblx0XHRcdFx0KTtcblx0XHR9XG5cdH1cbn07XG5cbmV4cG9ydCB7YWRkUG9ydGxldExpbmt9O1xuIiwgImltcG9ydCB7YWRkSGVhZGVyTGlua30gZnJvbSAnLi9hZGRIZWFkZXJMaW5rJztcbmltcG9ydCB7YWRkUG9ydGxldExpbmt9IGZyb20gJy4vYWRkUG9ydGxldExpbmsnO1xuXG5jb25zdCBidWlsZExpbmsgPSAob2xkSWQ6IG51bWJlciB8IG51bGwsIGRpZmZJZDogbnVtYmVyKTogdm9pZCA9PiB7XG5cdGxldCBsaW5rOiBzdHJpbmcgPSAnL2QnO1xuXHRsZXQgcGVybWFMaW5rOiBzdHJpbmcgPSAnL3dpa2kvU3BlY2lhbDpEaWZmJztcblx0aWYgKG9sZElkKSB7XG5cdFx0bGluayArPSBgLyR7b2xkSWR9YDtcblx0XHRwZXJtYUxpbmsgKz0gYC8ke29sZElkfWA7XG5cdH1cblx0bGluayArPSBgLyR7ZGlmZklkfWA7XG5cdHBlcm1hTGluayArPSBgLyR7ZGlmZklkfWA7XG5cblx0YWRkSGVhZGVyTGluayhsaW5rLCBwZXJtYUxpbmspO1xuXHRhZGRQb3J0bGV0TGluayhsaW5rLCBwZXJtYUxpbmspO1xufTtcblxuZXhwb3J0IHtidWlsZExpbmt9O1xuIiwgIntcblx0XCJ2ZXJzaW9uXCI6IFwiMi4wXCJcbn1cbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4uL29wdGlvbnMuanNvbic7XG5pbXBvcnQge2luaXRNd0FwaX0gZnJvbSAnZXh0LmdhZGdldC5VdGlsJztcblxuY29uc3QgYXBpOiBtdy5BcGkgPSBpbml0TXdBcGkoYFNob3J0VVJMLyR7T1BUSU9OUy52ZXJzaW9ufWApO1xuXG5leHBvcnQge2FwaX07XG4iLCAiaW1wb3J0IHthcGl9IGZyb20gJy4uL2FwaSc7XG5pbXBvcnQge2dldE1lc3NhZ2V9IGZyb20gJy4uL2kxOG4nO1xuaW1wb3J0IHt0b2FzdGlmeX0gZnJvbSAnZXh0LmdhZGdldC5Ub2FzdGlmeSc7XG5cbnR5cGUgQ29tcGFyZVJlc3BvbnNlID0ge1xuXHRjb21wYXJlPzoge1xuXHRcdGZyb21yZXZpZDogbnVtYmVyO1xuXHR9O1xufTtcblxuY29uc3QgcGFyYW1ldGVyczogQXBpQ29tcGFyZVBhZ2VzUGFyYW1zID0ge1xuXHRhY3Rpb246ICdjb21wYXJlJyxcblx0Zm9ybWF0OiAnanNvbicsXG5cdGZvcm1hdHZlcnNpb246ICcyJyxcblx0cHJvcDogJ2lkcycsXG5cdHRvcmVsYXRpdmU6ICdwcmV2Jyxcblx0c21heGFnZTogNjAwLFxuXHRtYXhhZ2U6IDYwMCxcbn07XG5cbmNvbnN0IHF1ZXJ5QXBpID0gYXN5bmMgKGRpZmZJZDogbnVtYmVyKTogUHJvbWlzZTxDb21wYXJlUmVzcG9uc2U+ID0+IHtcblx0dHJ5IHtcblx0XHRyZXR1cm4gYXdhaXQgYXBpLmdldCh7XG5cdFx0XHQuLi5wYXJhbWV0ZXJzLFxuXHRcdFx0ZnJvbXJldjogZGlmZklkLFxuXHRcdH0gYXMgdHlwZW9mIHBhcmFtZXRlcnMpO1xuXHR9IGNhdGNoIChlcnJvcjogdW5rbm93bikge1xuXHRcdGNvbnNvbGUuZXJyb3IoJ1tTaG9ydFVSTF0gQWpheCBlcnJvcjonLCBlcnJvcik7XG5cdFx0dG9hc3RpZnkoXG5cdFx0XHR7XG5cdFx0XHRcdHRleHQ6IGdldE1lc3NhZ2UoJ05ldHdvcmsgZXJyb3InKSxcblx0XHRcdFx0Y2xvc2U6IHRydWUsXG5cdFx0XHRcdGR1cmF0aW9uOiAtMSxcblx0XHRcdH0sXG5cdFx0XHQnZXJyb3InXG5cdFx0KTtcblxuXHRcdHJldHVybiB7fTtcblx0fVxufTtcblxuZXhwb3J0IHtxdWVyeUFwaX07XG4iLCAiaW1wb3J0IHtidWlsZExpbmt9IGZyb20gJy4vYnVpbGRMaW5rJztcbmltcG9ydCB7cXVlcnlBcGl9IGZyb20gJy4vdXRpbC9xdWVyeUFwaSc7XG5cbmNvbnN0IGNvbXBhcmVXaXRoUmVtb3RlRGlmZklkID0gYXN5bmMgKGRpZmZJZDogbnVtYmVyKTogUHJvbWlzZTx2b2lkPiA9PiB7XG5cdGNvbnN0IHJlc3BvbnNlOiBBd2FpdGVkPFJldHVyblR5cGU8dHlwZW9mIHF1ZXJ5QXBpPj4gPSBhd2FpdCBxdWVyeUFwaShkaWZmSWQpO1xuXHRpZiAoZGlmZklkID09PSBtdy5jb25maWcuZ2V0KCd3Z0RpZmZOZXdJZCcpICYmIHJlc3BvbnNlWydjb21wYXJlJ10/LmZyb21yZXZpZCA9PT0gbXcuY29uZmlnLmdldCgnd2dEaWZmT2xkSWQnKSkge1xuXHRcdGJ1aWxkTGluaygwLCBkaWZmSWQpO1xuXHR9XG59O1xuXG5leHBvcnQge2NvbXBhcmVXaXRoUmVtb3RlRGlmZklkfTtcbiIsICJpbXBvcnQge2FkZEhlYWRlckxpbmt9IGZyb20gJy4vYWRkSGVhZGVyTGluayc7XG5pbXBvcnQge2FkZFBvcnRsZXRMaW5rfSBmcm9tICcuL2FkZFBvcnRsZXRMaW5rJztcbmltcG9ydCB7YnVpbGRMaW5rfSBmcm9tICcuL2J1aWxkTGluayc7XG5pbXBvcnQge2NvbXBhcmVXaXRoUmVtb3RlRGlmZklkfSBmcm9tICcuL2NvbXBhcmVXaXRoUmVtb3RlRGlmZklkJztcblxuY29uc3QgcHJvY2Vzc0lkID0gKFxuXHRpc1JldmlzaW9uUGFnZTogYm9vbGVhbixcblx0e1xuXHRcdGFydGljbGVJZCxcblx0XHRkaWZmSWQsXG5cdFx0b2xkSWQsXG5cdFx0cmV2aXNpb25JZCxcblx0fToge1xuXHRcdGFydGljbGVJZDogbnVtYmVyO1xuXHRcdGRpZmZJZDogbnVtYmVyIHwgbnVsbDtcblx0XHRvbGRJZDogbnVtYmVyIHwgbnVsbDtcblx0XHRyZXZpc2lvbklkOiBudW1iZXIgfCBudWxsO1xuXHR9XG4pOiB2b2lkID0+IHtcblx0aWYgKGRpZmZJZCkge1xuXHRcdGJ1aWxkTGluayhvbGRJZCwgZGlmZklkKTtcblx0XHRpZiAob2xkSWQpIHtcblx0XHRcdHZvaWQgY29tcGFyZVdpdGhSZW1vdGVEaWZmSWQoZGlmZklkKTtcblx0XHR9XG5cdH0gZWxzZSBpZiAocmV2aXNpb25JZCAmJiBpc1JldmlzaW9uUGFnZSkge1xuXHRcdGFkZEhlYWRlckxpbmsoYC9wLyR7cmV2aXNpb25JZH1gLCBgL3dpa2kvU3BlY2lhbDpQZXJtYWxpbmsvJHtyZXZpc2lvbklkfWApO1xuXHRcdGFkZFBvcnRsZXRMaW5rKGAvcC8ke3JldmlzaW9uSWR9YCwgYC93aWtpL1NwZWNpYWw6UGVybWFsaW5rLyR7cmV2aXNpb25JZH1gKTtcblx0fSBlbHNlIGlmIChhcnRpY2xlSWQpIHtcblx0XHRhZGRIZWFkZXJMaW5rKGAvYy8ke2FydGljbGVJZH1gLCBgL2luZGV4LnBocD9jdXJpZD0ke2FydGljbGVJZH1gKTtcblx0XHRhZGRQb3J0bGV0TGluayhgL2MvJHthcnRpY2xlSWR9YCwgYC9pbmRleC5waHA/Y3VyaWQ9JHthcnRpY2xlSWR9YCk7XG5cdH1cbn07XG5cbmV4cG9ydCB7cHJvY2Vzc0lkfTtcbiIsICJpbXBvcnQge2NoZWNrUmV2aXNpb25QYWdlfSBmcm9tICcuL21vZHVsZXMvdXRpbC9jaGVja1JldmlzaW9uUGFnZSc7XG5pbXBvcnQge2dldFNob3J0RG9tYWluc30gZnJvbSAnLi9tb2R1bGVzL3V0aWwvZ2V0U2hvcnREb21haW5zJztcbmltcG9ydCB7cHJvY2Vzc0lkfSBmcm9tICcuL21vZHVsZXMvcHJvY2Vzc0lkJztcblxuKGZ1bmN0aW9uIHNob3J0VVJMKCkge1xuXHRjb25zdCB7d2dBY3Rpb24sIHdnQXJ0aWNsZUlkLCB3Z05hbWVzcGFjZU51bWJlcn0gPSBtdy5jb25maWcuZ2V0KCk7XG5cblx0Y29uc3QgZG9tYWlucyA9IGdldFNob3J0RG9tYWlucygpO1xuXG5cdGlmICghZG9tYWlucy5sZW5ndGggfHwgd2dOYW1lc3BhY2VOdW1iZXIgPCAwKSB7XG5cdFx0cmV0dXJuO1xuXHR9XG5cblx0aWYgKHdnQWN0aW9uID09PSAndmlldycgJiYgd2dBcnRpY2xlSWQpIHtcblx0XHRtdy5ob29rKCd3aWtpcGFnZS5jb250ZW50JykuYWRkKCgkY29udGVudCk6IHZvaWQgPT4ge1xuXHRcdFx0aWYgKCRjb250ZW50LmF0dHIoJ2lkJykgIT09ICdtdy1jb250ZW50LXRleHQnKSB7XG5cdFx0XHRcdHJldHVybjtcblx0XHRcdH1cblxuXHRcdFx0Y29uc3QgaXNSZXZpc2lvblBhZ2U6IGJvb2xlYW4gPSBjaGVja1JldmlzaW9uUGFnZSgkY29udGVudCk7XG5cblx0XHRcdHByb2Nlc3NJZChpc1JldmlzaW9uUGFnZSwge1xuXHRcdFx0XHRhcnRpY2xlSWQ6IG13LmNvbmZpZy5nZXQoJ3dnQXJ0aWNsZUlkJyksXG5cdFx0XHRcdGRpZmZJZDogbXcuY29uZmlnLmdldCgnd2dEaWZmTmV3SWQnKSxcblx0XHRcdFx0b2xkSWQ6IG13LmNvbmZpZy5nZXQoJ3dnRGlmZk9sZElkJyksXG5cdFx0XHRcdHJldmlzaW9uSWQ6IG13LmNvbmZpZy5nZXQoJ3dnUmV2aXNpb25JZCcpLFxuXHRcdFx0fSk7XG5cdFx0fSk7XG5cdH1cbn0pKCk7XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQU1BLG9CQUFxQkMsY0FBOEI7QUFDeEQsVUFDRUEsU0FBU0MsS0FBSyw4QkFBOEIsRUFBRUMsVUFDOUNGLFNBQVNDLEtBQUssNENBQTRDLEVBQUVDLFVBQVU7QUFFekU7O0FDTEEsSUFBTUMsa0JBQWtCQSxNQUFnQjtBQUN2QyxRQUFNO0lBQUNDO0VBQVEsSUFBSUMsR0FBR0MsT0FBT0MsSUFBSTtBQUNqQyxNQUFJQyxXQUFvQixDQUFBO0FBRXhCLFVBQVFKLFVBQUE7SUFDUCxLQUFLO0FBQ0pJLGlCQUFVLENBQUMsWUFBWSxjQUFjO0FBQ3JDO0VBQ0Y7QUFFQSxTQUFPQTtBQUNSOztBQ1hBLElBQUFDLHFCQUEwQ0MsUUFBQSxpQkFBQTs7QUNBMUMsSUFBQUMsb0JBQXVCRCxRQUFBLGlCQUFBO0FBRXZCLElBQU1FLGtCQUFrQkEsTUFBTTtBQUM3QixTQUFPO0lBQ04sa0JBQUEsR0FBaUJELGtCQUFBRSxVQUFTO01BQ3pCQyxJQUFJO01BQ0pDLElBQUk7TUFDSixXQUFXO01BQ1gsV0FBVztJQUNaLENBQUM7SUFDREMsUUFBQSxHQUFPTCxrQkFBQUUsVUFBUztNQUNmQyxJQUFJO01BQ0pDLElBQUk7TUFDSixXQUFXO01BQ1gsV0FBVztJQUNaLENBQUM7SUFDREUsT0FBQSxHQUFNTixrQkFBQUUsVUFBUztNQUNkQyxJQUFJO01BQ0osV0FBVztNQUNYLFdBQVc7SUFDWixDQUFDO0lBQ0QsZ0JBQUEsR0FBZUgsa0JBQUFFLFVBQVM7TUFDdkJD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ZCIsICJsZW5ndGgiLCAiZ2V0U2hvcnREb21haW5zIiwgIndnV2lraUlEIiwgIm13IiwgImNvbmZpZyIsICJnZXQiLCAiZG9tYWluczMiLCAiaW1wb3J0X2V4dF9nYWRnZXQyIiwgInJlcXVpcmUiLCAiaW1wb3J0X2V4dF9nYWRnZXQiLCAiZ2V0STE4bk1lc3NhZ2VzIiwgImxvY2FsaXplIiwgImVuIiwgImphIiwgIkNsb3NlIiwgIkNvcHkiLCAiaTE4bk1lc3NhZ2VzIiwgImdldE1lc3NhZ2UiLCAia2V5IiwgImNvcHlUZXh0IiwgIl9yZWYiLCAiX2FzeW5jVG9HZW5lcmF0b3IiLCAidGV4dCIsICJjb3B5V2l0aEV4ZWNDb21tYW5kIiwgImhlbHBlciIsICJkb2N1bWVudCIsICJjcmVhdGVFbGVtZW50IiwgInZhbHVlIiwgInNldEF0dHJpYnV0ZSIsICJzdHlsZSIsICJwb3NpdGlvbiIsICJ0b3AiLCAibGVmdCIsICJib2R5IiwgImFwcGVuZCIsICJzZWxlY3QiLCAiZXhlY0NvbW1hbmQiLCAiRXJyb3IiLCAicmVtb3ZlIiwgImNvcHkiLCAiX3JlZjIiLCAibmF2aWdhdG9yIiwgImNsaXBib2FyZCIsICJ3aW5kb3ciLCAiaXNTZWN1cmVDb250ZXh0IiwgIndyaXRlVGV4dCIsICJlcnJvciIsICJmYWxsYmFja0Vycm9yIiwgImNvbnNvbGUiLCAiYXBwbHkiLCAiYXJndW1lbnRzIiwgIiRub3RpZnlFbGVtZW50IiwgIiQiLCAiYXR0ciIsICJvbiIsICJldmVudCIsICJwcmV2ZW50RGVmYXVsdCIsICJzdG9wUHJvcGFnYXRpb24iLCAibm90aWZ5IiwgInRhZyIsICJ0eXBlIiwgIl94IiwgImltcG9ydF9leHRfZ2FkZ2V0MyIsICJ3Z1VzZXJOYW1lIiwgImRvbWFpbnMiLCAiaGVhZGVyTGlua0V2ZW50TGlzdGVuZXIiLCAiYWRkSGVhZGVyTGluayIsICJsaW5rIiwgInBlcm1hTGluayIsICJoZWFkZXJMaW5rIiwgInF1ZXJ5U2VsZWN0b3IiLCAiX2RvY3VtZW50JHF1ZXJ5U2VsZWN0IiwgImhyZWYiLCAiaWNvbiIsICJjbGFzc05hbWUiLCAidGV4dENvbnRlbnQiLCAidGlwcHkiLCAiYXJyb3ciLCAiY29udGVudCIsICJwbGFjZW1lbnQiLCAiaGVhZGVyRWxlbWVudCIsICJpZCIsICJwcmVwZW5kIiwgImZ1bGxMaW5rIiwgImNvbmNhdCIsICJsb2NhdGlvbiIsICJob3N0IiwgImhlYWRlckxpbmtDbGlja0xpc3RlbmVyIiwgImFkZEV2ZW50TGlzdGVuZXJXaXRoUmVtb3ZlciIsICJ0YXJnZXQiLCAibGlzdGVuZXIiLCAiaW1wb3J0X2V4dF9nYWRnZXQ0IiwgInNraW4iLCAid2dVc2VyTmFtZTIiLCAiZG9tYWluczIiLCAicG9ydGxldExpbmtFdmVudExpc3RlbmVyIiwgIm9wZW5EaWFsb2ciLCAiX3JlZjMiLCAiaXRlbXMiLCAibW9kdWxlTmFtZSIsICJyZXF1aXJlMiIsICJsb2FkZXIiLCAidXNpbmciLCAic2hvd0NvcHlUZXh0RGlhbG9nIiwgInRpdGxlIiwgImNvcHlMYWJlbCIsICJjbG9zZUxhYmVsIiwgIm9uQ29weSIsICJsb2ciLCAid2FybiIsICJmaXJzdEl0ZW0iLCAiX3gyIiwgImFkZFBvcnRsZXRMaW5rIiwgInBvcnRsZXRJZCIsICJwb3J0bGV0TGluayIsICJ1dGlsIiwgIl9wb3J0bGV0TGluayRmaXJzdEVsZSIsICJwb3J0bGV0TGlua0NsaWNrTGlzdGVuZXIiLCAibGFiZWwiLCAiX2l0ZXJhdG9yIiwgIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyIiwgImVudHJpZXMiLCAiX3N0ZXAiLCAicyIsICJuIiwgImRvbmUiLCAiaSIsICJkb21haW4iLCAicHVzaCIsICJlcnIiLCAiZSIsICJmIiwgImZpcnN0RWxlbWVudENoaWxkIiwgImJ1aWxkTGluayIsICJvbGRJZCIsICJkaWZmSWQiLCAidmVyc2lvbiIsICJpbXBvcnRfZXh0X2dhZGdldDUiLCAiYXBpIiwgImluaXRNd0FwaSIsICJpbXBvcnRfZXh0X2dhZGdldDYiLCAicGFyYW1ldGVycyIsICJhY3Rpb24iLCAiZm9ybWF0IiwgImZvcm1hdHZlcnNpb24iLCAicHJvcCIsICJ0b3JlbGF0aXZlIiwgInNtYXhhZ2UiLCAibWF4YWdlIiwgInF1ZXJ5QXBpIiwgIl9yZWY0IiwgImZyb21yZXYiLCAidG9hc3RpZnkiLCAiY2xvc2UiLCAiZHVyYXRpb24iLCAiX3gzIiwgImNvbXBhcmVXaXRoUmVtb3RlRGlmZklkIiwgIl9yZWY1IiwgIl9yZXNwb25zZSRjb21wYXJlIiwgInJlc3BvbnNlIiwgImZyb21yZXZpZCIsICJfeDQiLCAicHJvY2Vzc0lkIiwgImlzUmV2aXNpb25QYWdlIiwgImFydGljbGVJZCIsICJyZXZpc2lvbklkIiwgInNob3J0VVJMIiwgIndnQWN0aW9uIiwgIndnQXJ0aWNsZUlkIiwgIndnTmFtZXNwYWNlTnVtYmVyIiwgImhvb2siLCAiYWRkIl0KfQo=
