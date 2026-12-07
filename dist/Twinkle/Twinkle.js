/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://git.qiuwen.net.cn/Mirror/xiplus-twinkle}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/Twinkle}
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

// dist/Twinkle/Twinkle.js
var _templateObject;
function _taggedTemplateLiteral(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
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
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
//! src/Twinkle/modules/api.ts
var import_ext_gadget;
var api;
var init_api = __esm({
  "src/Twinkle/modules/api.ts"() {
    "use strict";
    import_ext_gadget = require("ext.gadget.Util");
    api = (0, import_ext_gadget.initMwApi)("morebits.js; Twinkle/1.1");
  }
});
//! src/Twinkle/modules/twinkle.js
var twinkle_exports = {};
var init_twinkle = __esm({
  "src/Twinkle/modules/twinkle.js"() {
    "use strict";
    init_api();
    /*! Twinkle.js - twinkle.js */
    (function twinkle() {
      var _window;
      const $body = $("body");
      const Twinkle2 = {};
      (_window = window).Twinkle || (_window.Twinkle = Twinkle2);
      if (!Morebits.userIsInGroup("autoconfirmed") && !Morebits.userIsInGroup("confirmed")) {
        console.warn("[Twinkle] 非确认用户或自动确认用户，Twinkle不会运行。");
        return;
      }
      Twinkle2.changeTags = "Twinkle";
      Twinkle2.summaryAd = "（[[H:TW|Twinkle]]）";
      Twinkle2.hatnoteRegex = "(?:Short[ _]description)|(?:Rellink|Hatnote|HAT)|(?:Main|[细細][节節]|Main[ _]articles|主[条條]目|Hurricane[ _]main|[条條]目|主|[頁页]面|主[頁页]面|主[頁页]|主[題题]目|Main[ _]article|AP)|(?:Wrongtitle|Correct[ _]title)|(?:主条目消歧义|主條目消歧義|消歧义链接|消歧義鏈接|消歧義連結|消连|消連|消歧义连结|DisambLink|Noteref|Dablink)|(?:Distinguish|不是|Not|提示|混淆|分別|分别|區別|区别|本条目的主题不是|本條目的主題不是|本条目主题不是|本條目主題不是|条目主题不是|條目主題不是|主题不是|主題不是|Confused|区分|區分|Confusion|Confuse|RedirectNOT|Misspelling)|(?:Distinguish2|SelfDistinguish|Not2|不是2)|(?:For)|(?:Details|Further|See|另见|另見|More|相關條目|相关条目|Detail|见|見|更多资料|更多資料|Further[ _]information|更多资讯|更多資訊|More[ _]information|更多信息)|(?:Selfref)|(?:About|Otheruses4|关于|關於)|(?:Other[ _]uses|Otheruse|条目消歧义|條目消歧義|他用|Otheruses)|(?:Other[ _]uses list|Otheruselist|主條目消歧義列表|主条目消歧义列表|Otheruseslist|Aboutlist|About[ _]list|Otheruses[ _]list)|(?:Redirect|重定向至此|Redirects[ _]here|Redirect[ _]to)|(?:Redirect2|主條目消歧義2|主条目消歧义2|Redir|重定向至此2)|(?:Redirect3)|(?:Redirect4)|(?:Redirect-distinguish)|(?:Redirect-synonym)|(?:Redirect-multi)|(?:See[ _]Wiktionary|Seewikt)|(?:Seealso|参看|參看|See[ _]also|参见|參見|Also)|(?:See[ _]also2|Seealso2|不轉換參見|不转换参见)|(?:Other[ _]places)|(?:Contrast|對比|对比)";
      Twinkle2.initCallbacks = [];
      Twinkle2.addInitCallback = (func, name) => {
        Twinkle2.initCallbacks[Twinkle2.initCallbacks.length] = {
          func,
          name
        };
      };
      Twinkle2.defaultConfig = {};
      Twinkle2.defaultConfig = {
        // General
        userTalkPageMode: "tab",
        dialogLargeFont: false,
        disabledModules: Morebits.userIsSysop ? [] : ["block"],
        // default to disable block for non-sysop, if enable manually, they can only use it to tag userpage
        disabledSysopModules: [],
        // ARV
        spiWatchReport: "yes",
        // Block
        defaultToBlock64: false,
        defaultToPartialBlocks: false,
        blankTalkpageOnIndefBlock: false,
        watchBlockNotices: "yes",
        customBlockReasonList: [],
        // Fluff (revert and rollback)
        openTalkPage: [],
        openTalkPageOnAutoRevert: false,
        rollbackInPlace: false,
        markRevertedPagesAsMinor: ["vand"],
        watchRevertedPages: ["norm", "vand", "torev"],
        watchRevertedExpiry: "yes",
        offerReasonOnNormalRevert: true,
        confirmOnFluff: false,
        showRollbackLinks: ["diff", "others"],
        customRevertSummary: [],
        // DI (twinkleimage)
        notifyUserOnDeli: true,
        deliWatchPage: "default",
        deliWatchUser: "default",
        // Protect
        watchRequestedPages: "yes",
        watchPPTaggedPages: "default",
        watchProtectedPages: "default",
        // CSD
        speedySelectionStyle: "buttonClick",
        watchSpeedyPages: ["g1", "g3", "g4", "g7", "g8"],
        watchSpeedyExpiry: "yes",
        markSpeedyPagesAsPatrolled: false,
        watchSpeedyUser: "1 month",
        // these next two should probably be identical by default
        notifyUserOnSpeedyDeletionNomination: ["db", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9", "a1", "a2", "a3", "r1", "r2", "f1", "f2", "f3", "f4", "f5", "o1", "o2", "o3"],
        warnUserOnSpeedyDelete: ["db", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9", "a1", "a2", "a3", "r1", "r2", "f1", "f2", "f3", "f4", "f5", "o1", "o2", "o3"],
        promptForSpeedyDeletionSummary: [],
        openUserTalkPageOnSpeedyDelete: [],
        deleteTalkPageOnDelete: true,
        deleteRedirectsOnDelete: true,
        deleteSysopDefaultToDelete: false,
        speedyWindowHeight: 500,
        speedyWindowWidth: 800,
        logSpeedyNominations: true,
        speedyLogPageName: "CSD日志",
        noLogOnSpeedyNomination: ["o1"],
        enlargeG7Input: false,
        // Unlink
        unlinkNamespaces: ["0", "6", "10", "302"],
        // Warn
        defaultWarningGroup: "1",
        combinedSingletMenus: false,
        watchWarnings: "yes",
        oldSelect: false,
        customWarningList: [],
        autoMenuAfterRollback: false,
        // XfD
        logXfdNominations: true,
        xfdLogPageName: "XfD日志",
        noLogOnXfdNomination: [],
        xfdWatchDiscussion: "default",
        xfdWatchPage: "default",
        xfdWatchUser: "default",
        markXfdPagesAsPatrolled: true,
        FwdCsdToXfd: Morebits.userIsSysop,
        afdDefaultCategory: "delete",
        afdFameDefaultReason: "没有足够的可靠来源证明此条目符合[[LIB:收录标准|收录标准]]",
        afdSubstubDefaultReason: "过期小小作品",
        XfdClose: Morebits.userIsSysop ? "all" : "hide",
        // Copyvio
        copyvioWatchPage: "yes",
        copyvioWatchUser: "yes",
        markCopyvioPagesAsPatrolled: true,
        // Hidden preferences
        autolevelStaleDays: 3,
        revertMaxRevisions: 50,
        // intentionally limited
        batchMax: 5e3,
        batchChunks: 50,
        configPage: "Help:Twinkle/参数设置",
        projectNamespaceName: mw.config.get("wgFormattedNamespaces")[4],
        sandboxPage: "LIB:沙盒",
        // Deprecated options, as a fallback for add-on scripts/modules
        summaryAd: "（[[H:TW|Twinkle]]）",
        deletionSummaryAd: "（[[H:TW|Twinkle]]）",
        protectionSummaryAd: "（[[H:TW|Twinkle]]）",
        blockSummaryAd: "（[[H:TW|Twinkle]]）",
        // Tag
        groupByDefault: true,
        watchTaggedPages: "yes",
        watchMergeDiscussions: "yes",
        markTaggedPagesAsMinor: false,
        markTaggedPagesAsPatrolled: true,
        tagArticleSortOrder: "cat",
        customTagList: [],
        customFileTagList: [],
        customRedirectTagList: [],
        // Stub
        watchStubbedPages: false,
        markStubbedPagesAsMinor: false,
        markStubbedPagesAsPatrolled: true,
        stubArticleSortOrder: "cat",
        customStubList: [],
        // Talkback
        markTalkbackAsMinor: true,
        insertTalkbackSignature: true,
        // always sign talkback templates
        talkbackHeading: window.wgULS("回复通告", "回覆通告"),
        mailHeading: window.wgULS("您有新邮件！", "您有新郵件！")
      };
      switch (mw.config.get("skin")) {
        case "vector":
        case "vector-2022":
          Twinkle2.defaultConfig.portletArea = "right-navigation";
          Twinkle2.defaultConfig.portletId = "p-twinkle";
          Twinkle2.defaultConfig.portletName = "TW";
          Twinkle2.defaultConfig.portletType = "menu";
          Twinkle2.defaultConfig.portletNext = "p-search";
          break;
        case "gongbi":
          Twinkle2.defaultConfig.portletArea = $body.find("#page-tools .sidebar-inner").length > 0 ? "#page-tools .sidebar-inner" : "#page-more .sidebar-inner";
          Twinkle2.defaultConfig.portletId = "p-twinkle";
          Twinkle2.defaultConfig.portletName = "Twinkle";
          Twinkle2.defaultConfig.portletType = null;
          Twinkle2.defaultConfig.portletNext = $body.find("#page-tools .sidebar-inner").length > 0 ? "page-more" : null;
          break;
        case "citizen":
          Twinkle2.defaultConfig.portletArea = "#citizen-page-actions-more__card .citizen-menu__card-content";
          Twinkle2.defaultConfig.portletId = "p-twinkle";
          Twinkle2.defaultConfig.portletName = "Twinkle";
          Twinkle2.defaultConfig.portletType = "nav";
          Twinkle2.defaultConfig.portletNext = "p-tb";
          break;
        default:
          Twinkle2.defaultConfig.portletArea = null;
          Twinkle2.defaultConfig.portletId = "p-cactions";
          Twinkle2.defaultConfig.portletName = null;
          Twinkle2.defaultConfig.portletType = null;
          Twinkle2.defaultConfig.portletNext = null;
      }
      Twinkle2.getPref = (name) => {
        if (typeof Twinkle2.prefs === "object" && Twinkle2.prefs[name] !== void 0) {
          return Twinkle2.prefs[name];
        }
        if (typeof window.TwinkleConfig === "object" && window.TwinkleConfig[name] !== void 0) {
          return window.TwinkleConfig[name];
        }
        return Twinkle2.defaultConfig[name];
      };
      Twinkle2.addPortlet = (navigation, id, text, type, nextnodeid) => {
        const root = document.querySelector(/^(?:#|\.)/.test(navigation) ? navigation : "#".concat(navigation));
        if (!root) {
          return null;
        }
        const item = document.querySelector("#".concat(id));
        if (item) {
          if (item.parentNode && item.parentNode === root) {
            return item;
          }
          return null;
        }
        let nextnode;
        if (nextnodeid) {
          nextnode = document.querySelector("#".concat(nextnodeid));
        }
        const skin = mw.config.get("skin");
        if (skin !== "vector" && skin !== "vector-2022" || navigation !== "left-navigation" && navigation !== "right-navigation") {
          type = null;
        }
        let outerNavClass;
        let innerDivClass;
        let ulClassName;
        switch (skin) {
          case "vector":
          case "vector-2022":
            if (navigation !== "portal" && navigation !== "left-navigation" && navigation !== "right-navigation") {
              navigation = "mw-panel";
            }
            outerNavClass = "mw-portlet vector-menu";
            if (navigation === "mw-panel") {
              outerNavClass += " vector-menu-portal";
            } else if (type === "menu") {
              outerNavClass += " vector-menu-dropdown vector-dropdown vector-menu-dropdown-noicon";
            } else {
              outerNavClass += " vector-menu-tabs";
            }
            innerDivClass = "vector-menu-content vector-dropdown-content";
            ulClassName = "vector-menu-content-list";
            break;
          case "gongbi":
            outerNavClass = "mw-portlet";
            innerDivClass = "mw-portlet-body";
            break;
          case "citizen":
            outerNavClass = "citizen-menu mw-portlet";
            innerDivClass = "citizen-menu__content mw-portlet-twinkle";
            ulClassName = "citizen-menu__content-list";
            break;
          default:
            navigation = "column-one";
            outerNavClass = "portlet";
            break;
        }
        let outerNav;
        let heading;
        if (skin === "vector-2022") {
          outerNav = document.createElement("div");
          heading = document.createElement("label");
        } else {
          outerNav = document.createElement("nav");
          heading = document.createElement("h3");
        }
        outerNav.setAttribute("aria-labelledby", "".concat(id, "-label"));
        outerNav.className = "".concat(outerNavClass, " emptyPortlet");
        outerNav.id = id;
        if (nextnode && nextnode.parentNode === root) {
          root.insertBefore(outerNav, nextnode);
        } else {
          root.appendChild(outerNav);
        }
        heading.id = "".concat(id, "-label");
        const ul = document.createElement("ul");
        if (skin === "vector" || skin === "vector-2022") {
          heading.setAttribute("for", "".concat(id, "-dropdown-checkbox"));
          ul.className = "vector-menu-content-list";
          heading.className = "vector-menu-heading vector-dropdown-label";
          if (outerNavClass.includes("vector-menu-dropdown")) {
            const chkbox = document.createElement("input");
            chkbox.id = "".concat(id, "-dropdown-checkbox");
            chkbox.className = "vector-menu-checkbox vector-dropdown-checkbox";
            chkbox.setAttribute("type", "checkbox");
            chkbox.setAttribute("aria-labelledby", "".concat(id, "-label"));
            outerNav.appendChild(chkbox);
            const span = document.createElement("span");
            span.appendChild(document.createTextNode(text));
            heading.appendChild(span);
            const a = document.createElement("a");
            a.href = "#";
            $(a).on("click", (e) => {
              e.preventDefault();
            });
            heading.appendChild(a);
          }
        } else {
          if (ulClassName) {
            ul.className = ulClassName;
          }
          heading.appendChild(document.createTextNode(text));
        }
        outerNav.appendChild(heading);
        if (innerDivClass) {
          const innerDiv = document.createElement("div");
          innerDiv.className = innerDivClass;
          innerDiv.appendChild(ul);
          outerNav.appendChild(innerDiv);
        } else {
          outerNav.appendChild(ul);
        }
        return outerNav;
      };
      Twinkle2.addPortletLink = (task, text, id, tooltip) => {
        if (Twinkle2.getPref("portletArea") !== null) {
          Twinkle2.addPortlet(Twinkle2.getPref("portletArea"), Twinkle2.getPref("portletId"), Twinkle2.getPref("portletName"), Twinkle2.getPref("portletType"), Twinkle2.getPref("portletNext"));
        }
        const link = mw.util.addPortletLink(Twinkle2.getPref("portletId"), typeof task === "string" ? task : "#", text, id, tooltip);
        $body.find(".client-js .skin-vector #p-cactions").css("margin-right", "initial");
        if (typeof task === "function") {
          $(link).find("a").on("click", (ev) => {
            task();
            ev.preventDefault();
          });
        }
        if ($.collapsibleTabs) {
          $.collapsibleTabs.handleResize();
        }
        return link;
      };
      Twinkle2.prefs || (Twinkle2.prefs = {});
      void api.get({
        action: "query",
        prop: ["revisions"],
        rvprop: "content",
        format: "json",
        formatversion: "2",
        titles: "User:".concat(mw.config.get("wgUserName"), "/twinkleoptions.js"),
        rvlimit: "1",
        rvslots: "main"
      }).then((response) => {
        if (!response["query"].pages[0].missing) {
          var _response$query$pages;
          const content = (_response$query$pages = response["query"].pages[0].revisions[0].slots.main.content) !== null && _response$query$pages !== void 0 ? _response$query$pages : "";
          if (content !== "") {
            try {
              window.eval(content);
            } catch {
              void mw.notify(window.wgULS("未能加载您的Twinkle参数设置", "未能載入您的Twinkle偏好設定"), {
                type: "error",
                tag: "twinkle"
              });
            }
          }
        }
      }).fail(() => {
        void mw.notify(window.wgULS("未能加载您的Twinkle参数设置", "未能載入您的Twinkle偏好設定"), {
          type: "error",
          tag: "twinkle"
        });
      }).always(() => {
        $(Twinkle2.load);
      });
      Twinkle2.load = () => {
        let activeSpecialPageList = ["Block", "Contributions", "AbuseLog", "Recentchanges", "Recentchangeslinked"];
        if (Morebits.userIsSysop) {
          activeSpecialPageList = [...activeSpecialPageList, "DeletedContributions", "Prefixindex", "BrokenRedirects"];
        }
        if (mw.config.get("wgNamespaceNumber") === -1 && !activeSpecialPageList.includes(mw.config.get("wgCanonicalSpecialPageName"))) {
          return;
        }
        if (window.top !== window.self) {
          return;
        }
        Twinkle2.userAgent = "Twinkle/1.1";
        Morebits.wiki.api.setApiUserAgent(Twinkle2.userAgent);
        Twinkle2.disabledModules = [...Twinkle2.getPref("disabledModules"), ...Twinkle2.getPref("disabledSysopModules")];
        Twinkle2.addInitCallback = (func, name) => {
          if (!name || !Twinkle2.disabledModules.includes(name)) {
            func();
          }
        };
        var _iterator = _createForOfIteratorHelper(Twinkle2.initCallbacks), _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done; ) {
            const module2 = _step.value;
            Twinkle2.addInitCallback(module2.func, module2.name);
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        if (Twinkle2.getPref("dialogLargeFont")) {
          mw.util.addCSS(".morebits-dialog-content,.morebits-dialog-footerlinks{font-size:100%!important}.morebits-dialog input,.morebits-dialog select,.morebits-dialog-content button{font-size:inherit !important}");
        }
        const isVector = ["vector", "vector-2022"].includes(mw.config.get("skin"));
        if (isVector && Twinkle2.getPref("portletType") === "menu" && $body.find("#p-twinkle").length === 0) {
          $body.find("#p-cactions").css("margin-right", "initial");
        }
      };
      Twinkle2.sortByNamespace = (first, second) => {
        return first.ns - second.ns || (first.title > second.title ? 1 : -1);
      };
      Twinkle2.generateBatchPageLinks = (checkbox) => {
        const $checkbox = $(checkbox);
        const link = Morebits.htmlNode("a", $checkbox.val());
        link.setAttribute("class", "tw-batchpage-link");
        link.setAttribute("href", mw.util.getUrl($checkbox.val()));
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        $checkbox.next().prepend([link, " "]);
      };
    })();
  }
});
var import_vue;
var import_codex;
var import_vue2;
var TwDialog_default;
var init_TwDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwDialog.vue?type=script"() {
    import_vue = require("vue");
    import_codex = require("@wikimedia/codex");
    import_vue2 = require("vue");
    TwDialog_default = /* @__PURE__ */ (0, import_vue.defineComponent)({
      __name: "TwDialog",
      props: {
        open: {
          type: Boolean,
          required: true
        },
        title: {
          type: String,
          required: true
        },
        scriptName: {
          type: String,
          required: false
        },
        subtitle: {
          type: String,
          required: false
        },
        footerLinks: {
          type: Array,
          required: false
        },
        primaryAction: {
          type: null,
          required: false
        },
        defaultAction: {
          type: Object,
          required: false
        }
      },
      emits: ["update:open", "primary", "default"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const resolvedTitle = (0, import_vue2.computed)(() => props.scriptName ? "".concat(props.scriptName, " · ").concat(props.title) : props.title);
        const __returned__ = {
          props,
          emit,
          resolvedTitle,
          get CdxDialog() {
            return import_codex.CdxDialog;
          }
        };
        Object.defineProperty(__returned__, "__isScriptSetup", {
          enumerable: false,
          value: true
        });
        return __returned__;
      }
    });
  }
});
var init_TwDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwDialog.vue?type=style&index=0"() {
  }
});
function render(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue3.openBlock)(), (0, import_vue3.createBlock)($setup["CdxDialog"], {
    open: $props.open,
    title: $setup.resolvedTitle,
    subtitle: $props.subtitle,
    "primary-action": $props.primaryAction,
    "default-action": $props.defaultAction,
    "use-close-button": true,
    "onUpdate:open": _cache[0] || (_cache[0] = ($event) => $setup.emit("update:open", $event)),
    onPrimary: _cache[1] || (_cache[1] = ($event) => $setup.emit("primary")),
    onDefault: _cache[2] || (_cache[2] = ($event) => $setup.emit("default"))
  }, (0, import_vue3.createSlots)({
    default: (0, import_vue3.withCtx)(() => [(0, import_vue3.renderSlot)(_ctx.$slots, "default")]),
    _: 2
    /* DYNAMIC */
  }, [$props.footerLinks && $props.footerLinks.length > 0 ? {
    name: "footer-text",
    fn: (0, import_vue3.withCtx)(() => [((0, import_vue3.openBlock)(true), (0, import_vue3.createElementBlock)(
      import_vue3.Fragment,
      null,
      (0, import_vue3.renderList)($props.footerLinks, (link, index) => {
        return (0, import_vue3.openBlock)(), (0, import_vue3.createElementBlock)("span", {
          key: link.href
        }, [index > 0 ? ((0, import_vue3.openBlock)(), (0, import_vue3.createElementBlock)("span", _hoisted_1, " • ")) : (0, import_vue3.createCommentVNode)("v-if", true), (0, import_vue3.createElementVNode)("a", {
          href: link.href,
          target: "_blank",
          rel: "noopener noreferrer"
        }, (0, import_vue3.toDisplayString)(link.text), 9, _hoisted_2)]);
      }),
      128
      /* KEYED_FRAGMENT */
    ))]),
    key: "0"
  } : void 0]), 1032, ["open", "title", "subtitle", "primary-action", "default-action"]);
}
var import_vue3;
var _hoisted_1;
var _hoisted_2;
var init_TwDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwDialog.vue?type=template"() {
    import_vue3 = require("vue");
    _hoisted_1 = {
      key: 0
    };
    _hoisted_2 = ["href"];
  }
});
//! src/Twinkle/modules/ui/TwDialog.vue
var TwDialog_default2;
var init_TwDialog4 = __esm({
  "src/Twinkle/modules/ui/TwDialog.vue"() {
    init_TwDialog();
    init_TwDialog2();
    init_TwDialog3();
    TwDialog_default.render = render;
    TwDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwDialog.vue";
    TwDialog_default2 = TwDialog_default;
  }
});
var import_vue4;
var import_vue5;
var import_codex2;
var TwStatus_default;
var init_TwStatus = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwStatus.vue?type=script"() {
    import_vue4 = require("vue");
    import_vue5 = require("vue");
    import_codex2 = require("@wikimedia/codex");
    TwStatus_default = /* @__PURE__ */ (0, import_vue4.defineComponent)({
      __name: "TwStatus",
      setup(__props, {
        expose: __expose
      }) {
        const raw = (0, import_vue5.ref)(null);
        const messagesRoot = (0, import_vue5.ref)(null);
        const messages = (0, import_vue5.ref)([]);
        let observer = null;
        const sync = () => {
          if (!raw.value) {
            return;
          }
          const items = [];
          var _iterator2 = _createForOfIteratorHelper(raw.value.children), _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
              const node = _step2.value;
              const element = node;
              const type = element.className.includes("morebits_status_warn") ? "warning" : element.className.includes("morebits_status_error") ? "error" : element.className.includes("morebits_status_info") ? "success" : "notice";
              items.push({
                type,
                html: element.innerHTML
              });
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          messages.value = items;
        };
        const hasClickHandler = (element) => {
          var _$2$_data;
          if (typeof element.onclick === "function") {
            return true;
          }
          const $2 = window.$;
          const events = $2 === null || $2 === void 0 || (_$2$_data = $2._data) === null || _$2$_data === void 0 ? void 0 : _$2$_data.call($2, element, "events");
          return Array.isArray(events === null || events === void 0 ? void 0 : events.click) && events.click.length > 0;
        };
        const forwardActionLinks = () => {
          if (!raw.value || !messagesRoot.value) {
            return;
          }
          const originals = raw.value.children;
          const rendered = messagesRoot.value.children;
          var _iterator3 = _createForOfIteratorHelper([...rendered].entries()), _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
              var _originals$index$quer, _originals$index;
              const [index, messageElement] = _step3.value;
              const originalLinks = (_originals$index$quer = (_originals$index = originals[index]) === null || _originals$index === void 0 ? void 0 : _originals$index.querySelectorAll("a")) !== null && _originals$index$quer !== void 0 ? _originals$index$quer : [];
              const renderedLinks = messageElement.querySelectorAll("a");
              var _iterator4 = _createForOfIteratorHelper([...renderedLinks].entries()), _step4;
              try {
                for (_iterator4.s(); !(_step4 = _iterator4.n()).done; ) {
                  const [linkIndex, link] = _step4.value;
                  const original = originalLinks[linkIndex];
                  if (!original || link.dataset["twForwarded"] === "1" || !hasClickHandler(original)) {
                    continue;
                  }
                  link.dataset["twForwarded"] = "1";
                  if (link.getAttribute("href") === "#") {
                    link.addEventListener("click", (event) => {
                      event.preventDefault();
                      original.click();
                    });
                  }
                }
              } catch (err) {
                _iterator4.e(err);
              } finally {
                _iterator4.f();
              }
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
        };
        (0, import_vue5.watch)(messages, /* @__PURE__ */ _asyncToGenerator(function* () {
          yield (0, import_vue5.nextTick)();
          forwardActionLinks();
          if (messages.value.length > 0) {
            var _messagesRoot$value;
            (_messagesRoot$value = messagesRoot.value) === null || _messagesRoot$value === void 0 || _messagesRoot$value.scrollIntoView({
              block: "start"
            });
          }
        }));
        (0, import_vue5.onMounted)(() => {
          if (raw.value) {
            observer = new MutationObserver(sync);
            observer.observe(raw.value, {
              childList: true,
              subtree: true
            });
          }
        });
        (0, import_vue5.onBeforeUnmount)(() => {
          observer === null || observer === void 0 || observer.disconnect();
        });
        const exposed = {
          getStatusRoot: () => raw.value
        };
        __expose(exposed);
        const __returned__ = {
          raw,
          messagesRoot,
          messages,
          get observer() {
            return observer;
          },
          set observer(v) {
            observer = v;
          },
          sync,
          hasClickHandler,
          forwardActionLinks,
          exposed,
          get CdxMessage() {
            return import_codex2.CdxMessage;
          }
        };
        Object.defineProperty(__returned__, "__isScriptSetup", {
          enumerable: false,
          value: true
        });
        return __returned__;
      }
    });
  }
});
var init_TwStatus2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwStatus.vue?type=style&index=0"() {
  }
});
function render2(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue6.openBlock)(), (0, import_vue6.createElementBlock)(
    import_vue6.Fragment,
    null,
    [(0, import_vue6.createElementVNode)(
      "div",
      _hoisted_12,
      null,
      512
      /* NEED_PATCH */
    ), (0, import_vue6.createElementVNode)(
      "div",
      _hoisted_22,
      [((0, import_vue6.openBlock)(true), (0, import_vue6.createElementBlock)(
        import_vue6.Fragment,
        null,
        (0, import_vue6.renderList)($setup.messages, (message, index) => {
          return (0, import_vue6.openBlock)(), (0, import_vue6.createBlock)($setup["CdxMessage"], {
            key: index,
            type: message.type
          }, {
            default: (0, import_vue6.withCtx)(() => [(0, import_vue6.createCommentVNode)(" eslint-disable-next-line vue/no-v-html -- content comes from Morebits.status (already sanitized by Morebits.createHtml or explicitly appended elements) "), (0, import_vue6.createElementVNode)("span", {
              innerHTML: message.html
            }, null, 8, _hoisted_3)]),
            _: 2
            /* DYNAMIC */
          }, 1032, ["type"]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))],
      512
      /* NEED_PATCH */
    )],
    64
    /* STABLE_FRAGMENT */
  );
}
var import_vue6;
var _hoisted_12;
var _hoisted_22;
var _hoisted_3;
var init_TwStatus3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwStatus.vue?type=template"() {
    import_vue6 = require("vue");
    _hoisted_12 = {
      ref: "raw",
      hidden: ""
    };
    _hoisted_22 = {
      ref: "messagesRoot",
      class: "tw-status-messages"
    };
    _hoisted_3 = ["innerHTML"];
  }
});
//! src/Twinkle/modules/ui/TwStatus.vue
var TwStatus_default2;
var init_TwStatus4 = __esm({
  "src/Twinkle/modules/ui/TwStatus.vue"() {
    init_TwStatus();
    init_TwStatus2();
    init_TwStatus3();
    TwStatus_default.render = render2;
    TwStatus_default.__file = "src\\Twinkle\\modules\\ui\\TwStatus.vue";
    TwStatus_default.__scopeId = "data-v-dc2c89b3";
    TwStatus_default2 = TwStatus_default;
  }
});
//! src/Twinkle/modules/ui/useUls.ts
var uls;
var init_useUls = __esm({
  "src/Twinkle/modules/ui/useUls.ts"() {
    "use strict";
    uls = (simplified, traditional) => {
      return typeof wgULS === "function" ? wgULS(simplified, traditional) : simplified;
    };
  }
});
var import_vue7;
var import_codex3;
var import_vue8;
var TwArvDialog_default;
var init_TwArvDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwArvDialog.vue?type=script"() {
    import_vue7 = require("vue");
    import_codex3 = require("@wikimedia/codex");
    import_vue8 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwArvDialog_default = /* @__PURE__ */ (0, import_vue7.defineComponent)({
      __name: "TwArvDialog",
      props: {
        uid: {
          type: String,
          required: true
        },
        isIP: {
          type: Boolean,
          required: true
        },
        title: {
          type: String,
          required: true
        },
        blockNotice: {
          type: Object,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "preview", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue8.ref)(true);
        const submitting = (0, import_vue8.ref)(false);
        const category = (0, import_vue8.ref)("aiv");
        const pages = (0, import_vue8.ref)([""]);
        const reason = (0, import_vue8.ref)("");
        const hidename = (0, import_vue8.ref)(false);
        const arvtype = (0, import_vue8.ref)([]);
        const sockmaster = (0, import_vue8.ref)(props.uid);
        const sockpuppets = (0, import_vue8.ref)([props.uid, ""]);
        const checkuser = (0, import_vue8.ref)(false);
        const page = (0, import_vue8.ref)(mw.util.getParamValue("vanarticle") || "");
        const badid = (0, import_vue8.ref)(mw.util.getParamValue("vanarticlerevid") || "");
        const goodid = (0, import_vue8.ref)(mw.util.getParamValue("vanarticlegoodrevid") || "");
        const statusRef = (0, import_vue8.ref)(null);
        const previewBox = (0, import_vue8.ref)(null);
        const categoryItems = [{
          value: "aiv",
          label: uls("破坏（LIB:VIP）", "破壞（LIB:VIP）")
        }, {
          value: "ewip",
          label: uls("编辑争议（LIB:EWIP）", "編輯爭議（LIB:EWIP）")
        }, {
          value: "username",
          label: uls("用户名（LIB:UAA）", "使用者名稱（LIB:UAA）"),
          disabled: props.isIP
        }, {
          value: "spi",
          label: uls("傀儡调查（LIB:SPI）", "傀儡調查（LIB:SPI）"),
          disabled: props.isIP
        }];
        const usernameTypes = [{
          value: uls("误导性", "誤導性"),
          label: uls("误导性用户名", "誤導性使用者名稱"),
          tooltip: uls("误导性用户名隐含着与贡献者相关或误导他人的事情。例如︰不实观点、暗示账号拥有特定权限或暗示该账号并非由一人拥有而是由一个组群、一个项目或一个集体运作。", "誤導性使用者名稱隱含著與貢獻者相關或誤導他人的事情。例如︰不實觀點、暗示賬號擁有特定權限或暗示該賬號並非由一人擁有而是由一個群組、一個計畫或一個集體運作。")
        }, {
          value: uls("宣传性", "宣傳性"),
          label: uls("宣传性用户名", "宣傳性使用者名稱"),
          tooltip: uls("宣传性用户名会于有兽档案馆上起推销一个组群或一间公司的作用。", "宣傳性使用者名稱會於有獸檔案館上起推銷一個群組或一間公司的作用。")
        }, {
          value: "shared",
          label: uls("暗示并非由一人拥有", "暗示並非由一人擁有"),
          tooltip: uls("每个账号只可以代表个人（容许一些例外情况），所有与他人分享账号的行为（包括分享账号密码）均被禁止。", "每個賬號只可以代表個人（容許一些例外情況），所有與他人分享賬號的行為（包括分享賬號密碼）均被禁止。")
        }, {
          value: "侮辱性",
          label: uls("侮辱性用户名", "侮辱性使用者名稱"),
          tooltip: uls("侮辱性用户名令协调编辑变得困难，甚至无可能。", "侮辱性使用者名稱令協調編輯變得困難，甚至無可能。")
        }, {
          value: uls("破坏性", "破壞性"),
          label: uls("破坏性用户名", "破壞性使用者名稱"),
          tooltip: uls("破坏性用户名包括人身攻击、伪冒他人或其他一切有着清晰可见的破坏有兽档案馆意图的用户名。", "破壞性使用者名稱包括人身攻擊、偽冒他人或其他一切有著清晰可見的破壞有獸檔案館意圖的使用者名稱。")
        }];
        const aivTypes = [{
          value: "final",
          label: uls("已发出最后警告", "已發出最後警告")
        }, {
          value: "postblock",
          label: uls("封禁过期后随即破坏", "封鎖過期後隨即破壞")
        }, {
          value: "vandalonly",
          label: uls("显而易见的纯破坏用户", "顯而易見的純破壞使用者"),
          disabled: props.isIP
        }, {
          value: "spambot",
          label: uls("显而易见的spambot或失窃账号", "顯而易見的spambot或失竊賬號")
        }, {
          value: "promoonly",
          label: uls("仅用来散发广告宣传的用户", "僅用來散發廣告宣傳的使用者"),
          disabled: props.isIP
        }];
        const badidDisabled = (0, import_vue8.computed)(() => page.value === "");
        const goodidDisabled = (0, import_vue8.computed)(() => badidDisabled.value || badid.value === "");
        const addPage = () => {
          if (pages.value.length < 10) {
            pages.value.push("");
          }
        };
        const removePage = (index) => {
          if (pages.value.length > 1) {
            pages.value.splice(index, 1);
          }
        };
        const addSockpuppet = () => {
          if (sockpuppets.value.length < 9) {
            sockpuppets.value.push("");
          }
        };
        const sockmasterNotice = (0, import_vue8.computed)(() => "{{".concat("subst:", "Socksuspectnotice|1=".concat(sockmaster.value, "}}")));
        const removeSockpuppet = (index) => {
          if (sockpuppets.value.length > 2) {
            sockpuppets.value.splice(index, 1);
          }
        };
        const onTypeToggle = (value, modelValue) => {
          if (Array.isArray(modelValue)) {
            arvtype.value = modelValue.filter((item) => typeof item === "string");
          } else if (modelValue) {
            arvtype.value = [...arvtype.value, value];
          } else {
            arvtype.value = arvtype.value.filter((item) => item !== value);
          }
        };
        const updatePage = (index, value) => {
          pages.value[index] = String(value);
        };
        const updateSockpuppet = (index, value) => {
          sockpuppets.value[index] = String(value);
        };
        const buildParams = () => ({
          category: category.value,
          uid: props.uid,
          pages: [...pages.value],
          arvtype: [...arvtype.value],
          hidename: hidename.value,
          reason: reason.value,
          sockmaster: sockmaster.value,
          sockpuppets: [...sockpuppets.value],
          checkuser: checkuser.value,
          page: page.value,
          badid: badid.value,
          goodid: goodid.value
        });
        const primaryAction = (0, import_vue8.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const onPreview = () => {
          emit("preview", buildParams(), previewBox.value);
        };
        const submit = () => {
          var _statusRef$value$getS, _statusRef$value;
          if (submitting.value) {
            return;
          }
          submitting.value = true;
          emit("submit", buildParams(), (_statusRef$value$getS = (_statusRef$value = statusRef.value) === null || _statusRef$value === void 0 ? void 0 : _statusRef$value.getStatusRoot()) !== null && _statusRef$value$getS !== void 0 ? _statusRef$value$getS : null, () => {
            submitting.value = false;
          });
        };
        (0, import_vue8.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          submitting,
          category,
          pages,
          reason,
          hidename,
          arvtype,
          sockmaster,
          sockpuppets,
          checkuser,
          page,
          badid,
          goodid,
          statusRef,
          previewBox,
          categoryItems,
          usernameTypes,
          aivTypes,
          badidDisabled,
          goodidDisabled,
          addPage,
          removePage,
          addSockpuppet,
          sockmasterNotice,
          removeSockpuppet,
          onTypeToggle,
          updatePage,
          updateSockpuppet,
          buildParams,
          primaryAction,
          onPreview,
          submit,
          get CdxButton() {
            return import_codex3.CdxButton;
          },
          get CdxCheckbox() {
            return import_codex3.CdxCheckbox;
          },
          get CdxField() {
            return import_codex3.CdxField;
          },
          get CdxSelect() {
            return import_codex3.CdxSelect;
          },
          get CdxTextArea() {
            return import_codex3.CdxTextArea;
          },
          get CdxTextInput() {
            return import_codex3.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwArvDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwArvDialog.vue?type=style&index=0"() {
  }
});
function render3(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue9.openBlock)(), (0, import_vue9.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[12] || (_cache[12] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
        (0, import_vue9.toDisplayString)($setup.uls("选择报告类型：", "選擇報告類別：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createVNode)($setup["CdxSelect"], {
        selected: $setup.category,
        "onUpdate:selected": _cache[0] || (_cache[0] = ($event) => $setup.category = $event),
        "menu-items": $setup.categoryItems,
        disabled: $setup.submitting
      }, null, 8, ["selected", "disabled"])]),
      _: 1
      /* STABLE */
    }), $props.blockNotice.text ? ((0, import_vue9.openBlock)(), (0, import_vue9.createElementBlock)(
      "div",
      {
        key: 0,
        style: (0, import_vue9.normalizeStyle)({
          color: $props.blockNotice.severe ? "#f00" : "black"
        }),
        class: "tw-arv-blockwarning"
      },
      (0, import_vue9.toDisplayString)($props.blockNotice.text),
      5
      /* TEXT, STYLE */
    )) : (0, import_vue9.createCommentVNode)("v-if", true), (0, import_vue9.createCommentVNode)(" 编辑争议 "), $setup.category === "ewip" ? ((0, import_vue9.openBlock)(), (0, import_vue9.createElementBlock)(
      import_vue9.Fragment,
      {
        key: 1
      },
      [(0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("相关页面：", "相關頁面：")),
          1
          /* TEXT */
        )]),
        description: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("如不希望让报告链接到页面，请留空", "如不希望讓報告連結到頁面，請留空")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [((0, import_vue9.openBlock)(true), (0, import_vue9.createElementBlock)(
          import_vue9.Fragment,
          null,
          (0, import_vue9.renderList)($setup.pages, (_, index) => {
            var _$setup$pages$index;
            return (0, import_vue9.openBlock)(), (0, import_vue9.createElementBlock)("div", {
              key: index,
              class: "tw-arv-dyninput"
            }, [(0, import_vue9.createVNode)($setup["CdxTextInput"], {
              "model-value": (_$setup$pages$index = $setup.pages[index]) !== null && _$setup$pages$index !== void 0 ? _$setup$pages$index : "",
              "aria-label": "".concat($setup.uls("页面：", "頁面："), " ").concat(index + 1),
              disabled: $setup.submitting,
              "onUpdate:modelValue": ($event) => $setup.updatePage(index, $event)
            }, null, 8, ["model-value", "aria-label", "disabled", "onUpdate:modelValue"]), $setup.pages.length > 1 ? ((0, import_vue9.openBlock)(), (0, import_vue9.createBlock)($setup["CdxButton"], {
              key: 0,
              weight: "quiet",
              disabled: $setup.submitting,
              onClick: ($event) => $setup.removePage(index)
            }, {
              default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
                (0, import_vue9.toDisplayString)($setup.uls("移除", "移除")),
                1
                /* TEXT */
              )]),
              _: 1
              /* STABLE */
            }, 8, ["disabled", "onClick"])) : (0, import_vue9.createCommentVNode)("v-if", true)]);
          }),
          128
          /* KEYED_FRAGMENT */
        )), $setup.pages.length < 10 ? ((0, import_vue9.openBlock)(), (0, import_vue9.createBlock)($setup["CdxButton"], {
          key: 0,
          weight: "quiet",
          disabled: $setup.submitting,
          onClick: $setup.addPage
        }, {
          default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
            (0, import_vue9.toDisplayString)($setup.uls("添加页面", "新增頁面")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["disabled"])) : (0, import_vue9.createCommentVNode)("v-if", true)]),
        _: 1
        /* STABLE */
      }), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("评论：", "評論：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.reason,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.reason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })],
      64
      /* STABLE_FRAGMENT */
    )) : $setup.category === "username" ? ((0, import_vue9.openBlock)(), (0, import_vue9.createElementBlock)(
      import_vue9.Fragment,
      {
        key: 2
      },
      [(0, import_vue9.createCommentVNode)(" 不当用户名 "), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("不当用户名类型", "不當使用者名稱類別")),
          1
          /* TEXT */
        )]),
        description: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("有兽档案馆不允许使用带有误导性、宣传性、侮辱性或破坏性的用户名。此外，使用域名及邮箱地址的用户名亦被禁止。这些准则俱应应用至用户名及签名。在其他语言中不当的用户名或通过错拼、替代、暗示、拆字或任何间接方法达成的非妥当用户名同样视为违规。", "有獸檔案館不允許使用帶有誤導性、宣傳性、侮辱性或破壞性的使用者名稱。此外，使用域名及電子信箱位址的使用者名稱亦被禁止。這些準則俱應應用至使用者名稱及簽名。在其他語言中不當的使用者名稱或通過錯拼、替代、暗示、拆字或任何間接方法達成的非妥當使用者名稱同樣視為違規。")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [((0, import_vue9.openBlock)(), (0, import_vue9.createElementBlock)(
          import_vue9.Fragment,
          null,
          (0, import_vue9.renderList)($setup.usernameTypes, (item) => {
            return (0, import_vue9.createVNode)($setup["CdxCheckbox"], {
              key: item.value,
              "model-value": $setup.arvtype,
              "input-value": item.value,
              name: "twinklearv-username-types",
              disabled: $setup.submitting,
              "onUpdate:modelValue": ($event) => $setup.onTypeToggle(item.value, $event)
            }, {
              default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createElementVNode)("span", {
                title: item.tooltip
              }, (0, import_vue9.toDisplayString)(item.label), 9, _hoisted_13)]),
              _: 2
              /* DYNAMIC */
            }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))]),
        _: 1
        /* STABLE */
      }), (0, import_vue9.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.hidename,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.hidename = $event),
        disabled: $setup.submitting,
        title: $setup.uls("若用户名不当请勾选此项，注意：请考虑私下联系管理员处理。", "若使用者名稱不當請勾選此項，注意：請考慮私下聯絡管理員處理。")
      }, {
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("在页面上隐藏用户名（需监督的用户名请勿于站内报告，勾选此项并不构成能在站内报告的理由）", "在頁面上隱藏使用者名稱（需監督的使用者名稱請勿於站內報告，勾選此項並不構成能在站內報告的理由）")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled", "title"]), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("评论：", "評論：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.reason,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.reason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })],
      64
      /* STABLE_FRAGMENT */
    )) : $setup.category === "spi" ? ((0, import_vue9.openBlock)(), (0, import_vue9.createElementBlock)(
      import_vue9.Fragment,
      {
        key: 3
      },
      [(0, import_vue9.createCommentVNode)(" 傀儡调查 "), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("主账号：", "主賬號：")),
          1
          /* TEXT */
        )]),
        description: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("主账号的用户名（不含User:前缀）", "主賬號的使用者名稱（不含User:字首）")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.sockmaster,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.sockmaster = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      }), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("傀儡：", "傀儡：")),
          1
          /* TEXT */
        )]),
        description: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("傀儡的用户名（不含User:前缀）", "傀儡的使用者名稱（不含User:字首）")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [((0, import_vue9.openBlock)(true), (0, import_vue9.createElementBlock)(
          import_vue9.Fragment,
          null,
          (0, import_vue9.renderList)($setup.sockpuppets, (_, index) => {
            var _$setup$sockpuppets$i;
            return (0, import_vue9.openBlock)(), (0, import_vue9.createElementBlock)("div", {
              key: index,
              class: "tw-arv-dyninput"
            }, [(0, import_vue9.createVNode)($setup["CdxTextInput"], {
              "model-value": (_$setup$sockpuppets$i = $setup.sockpuppets[index]) !== null && _$setup$sockpuppets$i !== void 0 ? _$setup$sockpuppets$i : "",
              "aria-label": "".concat($setup.uls("傀儡：", "傀儡："), " ").concat(index + 1),
              disabled: $setup.submitting,
              "onUpdate:modelValue": ($event) => $setup.updateSockpuppet(index, $event)
            }, null, 8, ["model-value", "aria-label", "disabled", "onUpdate:modelValue"]), $setup.sockpuppets.length > 2 ? ((0, import_vue9.openBlock)(), (0, import_vue9.createBlock)($setup["CdxButton"], {
              key: 0,
              weight: "quiet",
              disabled: $setup.submitting,
              onClick: ($event) => $setup.removeSockpuppet(index)
            }, {
              default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
                (0, import_vue9.toDisplayString)($setup.uls("移除", "移除")),
                1
                /* TEXT */
              )]),
              _: 1
              /* STABLE */
            }, 8, ["disabled", "onClick"])) : (0, import_vue9.createCommentVNode)("v-if", true)]);
          }),
          128
          /* KEYED_FRAGMENT */
        )), $setup.sockpuppets.length < 9 ? ((0, import_vue9.openBlock)(), (0, import_vue9.createBlock)($setup["CdxButton"], {
          key: 0,
          weight: "quiet",
          disabled: $setup.submitting,
          onClick: $setup.addSockpuppet
        }, {
          default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
            (0, import_vue9.toDisplayString)($setup.uls("添加傀儡", "新增傀儡")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["disabled"])) : (0, import_vue9.createCommentVNode)("v-if", true)]),
        _: 1
        /* STABLE */
      }), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("证据：", "證據：")),
          1
          /* TEXT */
        )]),
        description: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("输入能够用来体现这些用户可能滥用多重账号的证据，这通常包括茶馆发言、页面历史或其他有关的信息。请避免在此处提供非与傀儡或滥用多重账号相关的其他讨论。", "輸入能夠用來體現這些使用者可能濫用多重賬號的證據，這通常包括茶館發言、頁面歷史或其他有關的資訊。請避免在此處提供非與傀儡或濫用多重賬號相關的其他討論。")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.reason,
          "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.reason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      }), (0, import_vue9.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.checkuser,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.checkuser = $event),
        disabled: $setup.submitting,
        title: $setup.uls("用户查核是一种用于获取傀儡指控相关技术证据的工具，若没有正当理由则不会使用，您必须在证据字段充分解释为什么需要使用该工具。用户查核不会用于公开连接用户账号使用的IP地址。", "使用者查核是一種用於獲取傀儡指控相關技術證據的工具，若沒有正當理由則不會使用，您必須在證據欄位充分解釋為什麼需要使用該工具。使用者查核不會用於公開連接使用者賬號使用的IP位址。")
      }, {
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("请求用户查核", "請求使用者查核")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled", "title"]), (0, import_vue9.createElementVNode)("div", _hoisted_23, [(0, import_vue9.createTextVNode)(
        (0, import_vue9.toDisplayString)($setup.uls("请使用常识决定是否以", "請使用常識決定是否以")) + " ",
        1
        /* TEXT */
      ), (0, import_vue9.createElementVNode)(
        "code",
        null,
        (0, import_vue9.toDisplayString)($setup.sockmasterNotice),
        1
        /* TEXT */
      ), (0, import_vue9.createTextVNode)(
        " " + (0, import_vue9.toDisplayString)($setup.uls("通知用户。这不是必须的，对于涉及新用户的报告而言，通知他们能让报告显得更公平，但是许多情况下（如长期破坏者）通知更可能适得其反。", "通知使用者。這不是必須的，對於涉及新使用者的報告而言，通知他們能讓報告顯得更公平，但是許多情況下（如長期破壞者）通知更可能適得其反。")),
        1
        /* TEXT */
      )])],
      64
      /* STABLE_FRAGMENT */
    )) : ((0, import_vue9.openBlock)(), (0, import_vue9.createElementBlock)(
      import_vue9.Fragment,
      {
        key: 4
      },
      [(0, import_vue9.createCommentVNode)(" 破坏 "), (0, import_vue9.createElementVNode)(
        "div",
        _hoisted_32,
        (0, import_vue9.toDisplayString)($setup.uls("提报傀儡应优先发送至傀儡调查，除非相关的账号有高频率、涉及多个页面等紧急严重的破坏行为。", "提報傀儡應優先發送至傀儡調查，除非相關的賬號有高頻率、涉及多個頁面等緊急嚴重的破壞行為。")),
        1
        /* TEXT */
      ), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("相关页面：", "相關頁面：")),
          1
          /* TEXT */
        )]),
        description: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("如不希望让报告链接到页面，请留空", "如不希望讓報告連結到頁面，請留空")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.page,
          "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.page = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      }), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("受到破坏的修订版本：", "受到破壞的修訂版本：")),
          1
          /* TEXT */
        )]),
        description: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("留空以略过差异", "留空以略過差異")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.badid,
          "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.badid = $event),
          disabled: $setup.submitting || $setup.badidDisabled
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      }), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("破坏前的修订版本：", "破壞前的修訂版本：")),
          1
          /* TEXT */
        )]),
        description: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("留空以略过差异的较早版本", "留空以略過差異的較早版本")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.goodid,
          "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.goodid = $event),
          disabled: $setup.submitting || $setup.goodidDisabled
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      }), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("破坏类型：", "破壞類型：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [((0, import_vue9.openBlock)(), (0, import_vue9.createElementBlock)(
          import_vue9.Fragment,
          null,
          (0, import_vue9.renderList)($setup.aivTypes, (item) => {
            return (0, import_vue9.createVNode)($setup["CdxCheckbox"], {
              key: item.value,
              "model-value": $setup.arvtype,
              "input-value": item.value,
              name: "twinklearv-aiv-types",
              disabled: $setup.submitting || item.disabled,
              "onUpdate:modelValue": ($event) => $setup.onTypeToggle(item.value, $event)
            }, {
              default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
                (0, import_vue9.toDisplayString)(item.label),
                1
                /* TEXT */
              )]),
              _: 2
              /* DYNAMIC */
            }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))]),
        _: 1
        /* STABLE */
      }), !$props.isIP ? ((0, import_vue9.openBlock)(), (0, import_vue9.createBlock)($setup["CdxCheckbox"], {
        key: 0,
        modelValue: $setup.hidename,
        "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.hidename = $event),
        disabled: $setup.submitting,
        title: $setup.uls("若用户名不当请勾选此项，注意：请考虑私下联系管理员处理。", "若使用者名稱不當請勾選此項，注意：請考慮私下聯絡管理員處理。")
      }, {
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("在页面上及编辑摘要隐藏用户名", "在頁面上及編輯摘要隱藏使用者名稱")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled", "title"])) : (0, import_vue9.createCommentVNode)("v-if", true), (0, import_vue9.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
          (0, import_vue9.toDisplayString)($setup.uls("评论：", "評論：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.reason,
          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => $setup.reason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })],
      64
      /* STABLE_FRAGMENT */
    )), (0, import_vue9.createVNode)($setup["CdxButton"], {
      disabled: $setup.submitting,
      weight: "quiet",
      onClick: $setup.onPreview
    }, {
      default: (0, import_vue9.withCtx)(() => [(0, import_vue9.createTextVNode)(
        (0, import_vue9.toDisplayString)($setup.uls("预览", "預覽")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["disabled"]), (0, import_vue9.createElementVNode)(
      "div",
      _hoisted_4,
      null,
      512
      /* NEED_PATCH */
    ), (0, import_vue9.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue9;
var _hoisted_13;
var _hoisted_23;
var _hoisted_32;
var _hoisted_4;
var init_TwArvDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwArvDialog.vue?type=template"() {
    import_vue9 = require("vue");
    _hoisted_13 = ["title"];
    _hoisted_23 = {
      class: "tw-arv-spinotice"
    };
    _hoisted_32 = {
      class: "tw-arv-aiv-notice"
    };
    _hoisted_4 = {
      ref: "previewBox",
      hidden: ""
    };
  }
});
//! src/Twinkle/modules/ui/TwArvDialog.vue
var TwArvDialog_default2;
var init_TwArvDialog4 = __esm({
  "src/Twinkle/modules/ui/TwArvDialog.vue"() {
    init_TwArvDialog();
    init_TwArvDialog2();
    init_TwArvDialog3();
    TwArvDialog_default.render = render3;
    TwArvDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwArvDialog.vue";
    TwArvDialog_default.__scopeId = "data-v-90e99a11";
    TwArvDialog_default2 = TwArvDialog_default;
  }
});
//! src/Twinkle/modules/twinklearv.js
var twinklearv_exports = {};
var import_vue10;
var init_twinklearv = __esm({
  "src/Twinkle/modules/twinklearv.js"() {
    "use strict";
    import_vue10 = require("vue");
    init_TwArvDialog4();
    /*! Twinkle.js - twinklearv.js */
    (function twinklearv() {
      Twinkle.arv = () => {
        const username = mw.config.get("wgRelevantUserName");
        if (!username) {
          return;
        }
        const isIP = mw.util.isIPAddress(username);
        const title = isIP ? window.wgULS("报告IP给管理员", "報告IP給管理員") : window.wgULS("报告用户给管理人员", "報告使用者給管理人員");
        Twinkle.addPortletLink(() => {
          Twinkle.arv.callback(username, isIP);
        }, window.wgULS("告状", "告狀"), "tw-arv", title);
      };
      Twinkle.arv.callback = (uid, isIP) => {
        if (uid === mw.config.get("wgUserName")) {
          void mw.notify(window.wgULS("你不想报告你自己，对吧？", "你不想報告你自己，對吧？"), {
            type: "warn",
            tag: "twinklearv"
          });
          return;
        }
        const root = document.createElement("div");
        document.body.append(root);
        const blockNotice = (0, import_vue10.reactive)({
          text: "",
          severe: true
        });
        let previewer = null;
        const app = (0, import_vue10.createApp)({
          render: () => {
            return (0, import_vue10.h)(TwArvDialog_default2, {
              uid,
              isIP,
              blockNotice,
              title: window.wgULS("报告用户给管理人员", "報告使用者給管理人員"),
              footerLinks: [{
                text: window.wgULS("告状设置", "告狀設定"),
                href: mw.util.getUrl("H:TW/PREF#arv")
              }, {
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW#告狀")
              }],
              onSubmit: (params, statusContainer, restore) => {
                Twinkle.arv.callback.evaluate(params, statusContainer, restore);
              },
              onPreview: (params, previewBox) => {
                const reason = Twinkle.arv.callback.getReportWikitext(params);
                if (reason === void 0) {
                  return;
                }
                if (previewer) {
                  previewer.closePreview();
                }
                previewer = new Morebits.wiki.preview(previewBox);
                let title;
                switch (params.category) {
                  case "vip":
                    title = "LIB_talk:报告当前破坏";
                    break;
                  case "ewip":
                    title = "LIB_talk:管理员告示板";
                    break;
                  case "username":
                    title = "LIB_talk:管理员告示板";
                    break;
                  case "spi":
                    title = "LIB_talk:管理员告示板";
                    break;
                  default:
                    title = mw.config.get("wgPageName");
                    break;
                }
                previewer.beginRender("__NOTOC__".concat(reason[0]), title);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
        const query = {
          action: "query",
          list: "blocks",
          bkprop: "range|flags",
          format: "json"
        };
        if (isIP) {
          query.bkip = uid;
        } else {
          query.bkusers = uid;
        }
        new Morebits.wiki.api(window.wgULS("检查用户的封禁状态", "檢查使用者的封鎖狀態"), query, (apiobj) => {
          const blocklist = apiobj.getResponse().query.blocks;
          if (blocklist.length) {
            const [block] = blocklist;
            let message = (isIP ? window.wgULS("此IP地址", "此IP位址") : window.wgULS("此账号", "此賬號")) + window.wgULS("已经被", "已經被") + (block.partial ? "部分" : "");
            message += block.rangestart === (block.rangeend ? "段" : "") + window.wgULS("封禁。", "封鎖。");
            blockNotice.severe = !block.partial;
            blockNotice.text = message;
          }
        }).post();
      };
      Twinkle.arv.lta_list = [{
        value: "",
        label: window.wgULS("请选择", "請選擇")
      }];
      Twinkle.arv.callback.getReportWikitext = (input) => {
        let reason = "";
        let comment = "";
        const {
          uid
        } = input;
        const checkTitle = (title, revid) => {
          if (/https?:\/\//.test(title)) {
            void mw.notify(window.wgULS("页面名称不能使用网址。", "頁面名稱不能使用網址。"), {
              type: "warn",
              tag: "twinklearv"
            });
            return false;
          }
          let page_;
          try {
            page_ = new mw.Title(title);
          } catch {
            void mw.notify("".concat(window.wgULS("“", "「") + title + window.wgULS("”不是一个有效的页面名称，如要使用差异链接请放在“评论”", "」不是一個有效的頁面名稱，如要使用差異連結請放在「評論」") + (revid ? window.wgULS("，或正确输入“修订版本”", "，或正確輸入「修訂版本」") : ""), "。"), {
              type: "warn",
              tag: "twinklearv"
            });
            return false;
          }
          if (page_.namespace === -1) {
            void mw.notify("".concat(window.wgULS("“", "「") + title + window.wgULS("”属于特殊页面，如要使用差异链接请放在“评论”", "」屬於特殊頁面，如要使用差異連結請放在「評論」") + (revid ? window.wgULS("，或正确输入“修订版本”", "，或正確輸入「修訂版本」") : ""), "。"), {
              type: "warn",
              tag: "twinklearv"
            });
            return false;
          }
          return page_;
        };
        let page;
        switch (input.category) {
          // Report 3RR
          case "ewip": {
            if (input.reason === "") {
              void mw.notify(window.wgULS("您必须指定理由", "您必須指定理由"), {
                type: "warn",
                tag: "twinklearv"
              });
              return;
            }
            reason += "== 编辑战举报（".concat(uid, "） ==\n");
            reason += "* '''{{vandal|".concat(/[=]/.test(uid) ? "1=" : "").concat(uid, "}}'''\n");
            const pages = input.pages.map((value) => {
              return value || null;
            });
            var _iterator5 = _createForOfIteratorHelper(pages), _step5;
            try {
              for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
                const page_ = _step5.value;
                page = checkTitle(page_, false);
                if (!page) {
                  return;
                }
                comment += "* {{pagelinks|".concat(page.getPrefixedText().includes("=") ? "1=" : "").concat(page.getPrefixedText(), "}}\n");
              }
            } catch (err) {
              _iterator5.e(err);
            } finally {
              _iterator5.f();
            }
            input.reason = input.reason.replace(/\n\n+/g, "\n");
            input.reason = input.reason.replace(/\r?\n/g, "\n*:");
            comment += "* ".concat(input.reason, "\n");
            comment = comment.trim();
            comment = Morebits.string.appendPunctuation(comment);
            reason += "".concat(comment, "\n* 提报人：~~").concat("~~\n* 处理：");
            break;
          }
          // Report inappropriate username
          case "username": {
            let types = input.arvtype.map(Morebits.string.toLowerCaseFirstChar);
            const hasShared = types.includes("shared");
            if (hasShared) {
              types.splice(types.indexOf("shared"), 1);
            }
            if (types.includes("侮辱性") && !confirm(window.wgULS("警告：严重的侮辱性用户名和针对特定个人的侮辱性用户名不应在公开页面报告，而是应当私下联系监督员处理。是否继续？", "警告：嚴重的侮辱性使用者名稱和針對特定個人的侮辱性使用者名稱不應在公開頁面報告，而是應當私下聯絡監督員處理。是否繼續？"))) {
              return;
            }
            if (types.length <= 2) {
              types = types.join("和");
            } else {
              types = [types.slice(0, -1).join("、"), types.slice(-1)].join("和");
            }
            comment += "*{{user-uaa|1=".concat(uid);
            if (input.hidename) {
              comment += "|hidename=1";
            }
            comment += "}} &ndash; ";
            if (types.length) {
              comment += types + window.wgULS("用户名", "使用者名稱");
            }
            if (types.length && hasShared) {
              comment += "，";
            }
            if (hasShared) {
              comment += window.wgULS("暗示该账号并非由一人拥有", "暗示該賬號並非由一人擁有");
            }
            if (types.length || hasShared) {
              comment += "。";
            }
            if (input.reason) {
              comment += Morebits.string.toUpperCaseFirstChar(input.reason);
            }
            comment = Morebits.string.appendPunctuation(comment);
            comment += "--~~".concat("~~");
            comment = comment.replace(/\r?\n/g, "\n*:");
            reason = "== 不当用户名报告（".concat(input.hidename ? window.wgULS("已隐藏用户名", "已隱藏使用者名稱") : uid, "） ==\n");
            reason += comment;
            break;
          }
          // LIB:SPI
          case "spi": {
            if (!input.reason) {
              void mw.notify(window.wgULS("请输入证据。", "請輸入證據。"), {
                type: "warn",
                tag: "twinklearv"
              });
              return;
            }
            const sockpuppets = Morebits.array.uniq(input.sockpuppets.map((o) => {
              return o.trim() || null;
            }));
            if (!sockpuppets[0]) {
              void mw.notify(window.wgULS("您没有指定任何傀儡。", "您沒有指定任何傀儡。"), {
                type: "warn",
                tag: "twinklearv"
              });
              return;
            }
            comment += "{{".concat("subst:", "SPI report|");
            if (!sockpuppets.includes(input.sockmaster)) {
              comment += "1={{".concat("subst:", "#ifexist:{{", "subst:", "FULLPAGENAME}}||".concat(input.sockmaster, "}}|"));
            }
            comment += "".concat(sockpuppets.map((sock, index) => {
              return "".concat(index + 2, "=").concat(sock);
            }).join("|"), "\n|evidence=").concat(Morebits.string.appendPunctuation(input.reason), "\n");
            if (input.checkuser) {
              comment += "|checkuser=yes";
            }
            comment += "}}";
            reason = comment;
            break;
          }
          // Report user for vandalism
          /* case 'aiv': */
          /* falls through */
          default: {
            if (!input.arvtype.length && input.reason === "") {
              void mw.notify(window.wgULS("您必须指定理由", "您必須指定理由"), {
                type: "warn",
                tag: "twinklearv"
              });
              return;
            }
            reason += "== ".concat(input.hidename ? window.wgULS("已隐藏用户名", "已隱藏使用者名稱") : uid, " ==\n");
            reason += "* '''{{vandal|".concat(/[=]/.test(uid) ? "1=" : "").concat(uid);
            if (input.hidename) {
              reason += "|hidename=1";
            }
            reason += "}}'''\n";
            const types = input.arvtype.map((v) => {
              switch (v) {
                case "final":
                  return "已发出最后警告";
                case "postblock":
                  return "封禁过期后随即破坏";
                case "spambot":
                  return "显而易见的spambot或失窃账号";
                case "vandalonly":
                  return "显而易见的纯破坏用户";
                case "promoonly":
                  return "仅用来散发广告宣传的用户";
                default:
                  return "未知理由";
              }
            }).join("，");
            if (input.page !== "") {
              page = checkTitle(input.page, true);
              if (!page) {
                return;
              }
              comment += "* {{pagelinks|".concat(page.getPrefixedText().includes("=") ? "1=" : "").concat(page.getPrefixedText(), "}}");
              if (input.badid) {
                var _input$goodid;
                comment += "（{{diff|".concat(page.getPrefixedText(), "|").concat(input.badid, "|").concat((_input$goodid = input.goodid) !== null && _input$goodid !== void 0 ? _input$goodid : "", "|diff}}）");
              }
              comment += "\n";
            }
            if (types) {
              comment += "* ".concat(types);
            }
            if (input.reason !== "") {
              input.reason = input.reason.replace(/\n\n+/g, "\n");
              input.reason = input.reason.replace(/\r?\n/g, "\n*:");
              comment += (types ? "。" : "* ") + input.reason;
            }
            comment = comment.trim();
            comment = Morebits.string.appendPunctuation(comment);
            reason += "".concat(comment, "\n* 发现人：~~").concat("~~\n* 处理：");
            break;
          }
        }
        return [reason, comment];
      };
      Twinkle.arv.callback.evaluate = (params, statusContainer, restore) => {
        const input = params;
        const {
          uid
        } = input;
        let reason;
        let summary;
        switch (input.category) {
          // Report 3RR
          case "ewip": {
            reason = Twinkle.arv.callback.getReportWikitext(input);
            if (reason === void 0) {
              if (restore) {
                restore();
              }
              return;
            }
            summary = "".concat(window.wgULS("报告", "報告"), "[[Special:Contribs/").concat(uid, "|").concat(uid, "]]");
            Morebits.status.init(statusContainer);
            Morebits.wiki.actionCompleted.redirect = "LIB_talk:管理员告示板";
            Morebits.wiki.actionCompleted.notice = window.wgULS("报告完成", "報告完成");
            const ewipPage = new Morebits.wiki.page("LIB_talk:管理员告示板", window.wgULS("处理EWIP请求", "處理EWIP請求"));
            ewipPage.setFollowRedirect(true);
            ewipPage.load(() => {
              const text = ewipPage.getPageText();
              const $ewipLink = '<a rel="noopener" target="_blank" href="/wiki/LIB:EWIP">LIB:EWIP</a>';
              if (new RegExp("===\\s*\\{\\{\\s*(?:[Vv]andal)\\s*\\|\\s*(?:1=)?\\s*".concat(Morebits.string.escapeRegExp(uid), "\\s*\\}\\}\\s*===")).test(text)) {
                ewipPage.getStatusElement().error(window.wgULS("报告已存在，将不会加入新的", "報告已存在，將不會加入新的"));
                Morebits.status.printUserText(reason[1], window.wgULS("您输入的评论已在下方提供，您可以将其加入到", "您輸入的評論已在下方提供，您可以將其加入到") + $ewipLink + window.wgULS("已存在的小节中：", "已存在的小節中："));
                return;
              }
              ewipPage.setPageSection(0);
              ewipPage.getStatusElement().status(window.wgULS("加入新报告…", "加入新報告…"));
              ewipPage.setEditSummary(summary);
              ewipPage.setChangeTags(Twinkle.changeTags);
              ewipPage.setAppendText("\n".concat(reason[0]));
              ewipPage.append();
            });
            break;
          }
          // Report inappropriate username
          case "username": {
            reason = Twinkle.arv.callback.getReportWikitext(input);
            if (reason === void 0) {
              if (restore) {
                restore();
              }
              return;
            }
            Morebits.status.init(statusContainer);
            Morebits.wiki.actionCompleted.redirect = "LIB_talk:管理员告示板";
            Morebits.wiki.actionCompleted.notice = window.wgULS("报告完成", "報告完成");
            const uaaPage = new Morebits.wiki.page("LIB_talk:管理员告示板", window.wgULS("处理UAA请求", "處理UAA請求"));
            uaaPage.setFollowRedirect(true);
            uaaPage.load(() => {
              const text = uaaPage.getPageText();
              if (new RegExp("\\{\\{\\s*user-uaa\\s*\\|\\s*(1\\s*=\\s*)?".concat(Morebits.string.escapeRegExp(uid), "\\s*(\\||\\})")).test(text)) {
                uaaPage.getStatusElement().error(window.wgULS("用户已被列入。", "使用者已被列入。"));
                const $uaaLink = '<a rel="noopener" target="_blank" href="/wiki/LIB:UAA">LIB:UAA</a>';
                Morebits.status.printUserText(reason[1], window.wgULS("您输入的评论已在下方提供，您可以将其手工加入", "您輸入的評論已在下方提供，您可以將其手工加入") + $uaaLink + window.wgULS("上该用户的报告中：", "上該使用者的報告中："));
                return;
              }
              uaaPage.getStatusElement().status(window.wgULS("加入新报告…", "加入新報告…"));
              uaaPage.setEditSummary(window.wgULS("新提报", "新提報"));
              uaaPage.setChangeTags(Twinkle.changeTags);
              uaaPage.setAppendText("\n\n".concat(reason[0]));
              uaaPage.append();
            });
            break;
          }
          // LIB:SPI
          case "spi": {
            reason = Twinkle.arv.callback.getReportWikitext(input);
            if (reason === void 0) {
              if (restore) {
                restore();
              }
              return;
            }
            Morebits.status.init(statusContainer);
            const reportpage = "LIB_talk:管理员告示板";
            Morebits.wiki.actionCompleted.redirect = reportpage;
            Morebits.wiki.actionCompleted.notice = window.wgULS("报告完成", "報告完成");
            const spiPage = new Morebits.wiki.page(reportpage, window.wgULS("抓取讨论页面", "抓取討論頁面"));
            spiPage.setFollowRedirect(true);
            spiPage.setEditSummary(window.wgULS("加入新提报", "加入新提報"));
            spiPage.setChangeTags(Twinkle.changeTags);
            spiPage.setAppendText(reason[0]);
            spiPage.setWatchlist(Twinkle.getPref("spiWatchReport"));
            spiPage.append();
            break;
          }
          // Report user for vandalism
          /* case 'aiv': */
          /* falls through */
          default: {
            reason = Twinkle.arv.callback.getReportWikitext(input);
            if (reason === void 0) {
              if (restore) {
                restore();
              }
              return;
            }
            summary = "".concat(window.wgULS("报告", "報告"), "[[Special:Contribs/").concat(uid, "|").concat(uid, "]]");
            if (input.hidename) {
              summary = window.wgULS("报告一名用户", "報告一名使用者");
            }
            Morebits.status.init(statusContainer);
            Morebits.wiki.actionCompleted.redirect = "LIB_talk:报告当前破坏";
            Morebits.wiki.actionCompleted.notice = window.wgULS("报告完成", "報告完成");
            const aivPage = new Morebits.wiki.page("LIB_talk:报告当前破坏", window.wgULS("处理VIP请求", "處理VIP請求"));
            aivPage.setFollowRedirect(true);
            aivPage.load(() => {
              const text = aivPage.getPageText();
              const $aivLink = '<a rel="noopener" target="_blank" href="/wiki/LIB:VIP">LIB:VIP</a>';
              if (new RegExp("===\\s*\\{\\{\\s*(?:[Vv]andal)\\s*\\|\\s*(?:1=)?\\s*".concat(Morebits.string.escapeRegExp(uid), "\\s*\\}\\}\\s*===")).test(text)) {
                aivPage.getStatusElement().error(window.wgULS("报告已存在，将不会加入新的", "報告已存在，將不會加入新的"));
                Morebits.status.printUserText(reason[1], window.wgULS("您输入的评论已在下方提供，您可以将其加入到", "您輸入的評論已在下方提供，您可以將其加入到") + $aivLink + window.wgULS("已存在的小节中：", "已存在的小節中："));
                return;
              }
              aivPage.setPageSection(0);
              aivPage.getStatusElement().status(window.wgULS("加入新报告…", "加入新報告…"));
              aivPage.setEditSummary(summary);
              aivPage.setChangeTags(Twinkle.changeTags);
              aivPage.setAppendText("\n".concat(reason[0]));
              aivPage.append();
            });
            break;
          }
        }
      };
      Twinkle.addInitCallback(Twinkle.arv, "arv");
    })();
  }
});
var import_vue11;
var import_codex4;
var import_vue12;
var TwWarnDialog_default;
var init_TwWarnDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwWarnDialog.vue?type=script"() {
    import_vue11 = require("vue");
    import_codex4 = require("@wikimedia/codex");
    import_vue12 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwWarnDialog_default = /* @__PURE__ */ (0, import_vue11.defineComponent)({
      __name: "TwWarnDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        mainGroupOptions: {
          type: Array,
          required: true
        },
        initialMainGroup: {
          type: String,
          required: true
        },
        initialArticle: {
          type: String,
          required: true
        },
        messages: {
          type: Object,
          required: true
        },
        customWarningList: {
          type: Array,
          required: true
        },
        notice: {
          type: Object,
          required: true
        },
        autolevelInfo: {
          type: [Object, null],
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "preview", "autolevel", "openArv", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue12.ref)(true);
        const submitting = (0, import_vue12.ref)(false);
        const mainGroup = (0, import_vue12.ref)(props.initialMainGroup);
        const subGroup = (0, import_vue12.ref)(null);
        const article = (0, import_vue12.ref)(props.initialArticle);
        const reason = (0, import_vue12.ref)("");
        const previewBox = (0, import_vue12.ref)(null);
        const statusRef = (0, import_vue12.ref)(null);
        const subMessageData = (0, import_vue12.ref)({});
        const lookupInput = (0, import_vue12.ref)("");
        const notLinkedArticle = {
          "uw-bite": uls("被“咬到”的用户（不含User:） ", "被「咬到」的使用者（不含User:） "),
          "uw-aiv": uls("可选输入被警告的用户名（不含User:） ", "可選輸入被警告的使用者名稱（不含User:） ")
        };
        const prevArticle = (0, import_vue12.ref)(null);
        const mainGroupItems = (0, import_vue12.computed)(() => props.mainGroupOptions.map((option) => ({
          value: option.value,
          label: option.label
        })));
        const createEntries = (contents, val) => {
          const level = val.replace(/^\D+/g, "");
          const entries = [];
          for (var _i2 = 0, _Object$entries = Object.entries(contents); _i2 < _Object$entries.length; _i2++) {
            var _itemProperties$label;
            const [itemKey, itemPropertiesRaw] = _Object$entries[_i2];
            const itemProperties = itemPropertiesRaw;
            if (level && !itemProperties[val]) {
              continue;
            }
            const key = typeof itemKey === "string" ? itemKey : String(itemProperties.value);
            const template = key + level;
            const levelData = level ? itemProperties[val] : null;
            entries.push({
              value: template,
              label: "{{".concat(template, "}}: ").concat(levelData ? levelData.label : String((_itemProperties$label = itemProperties["label"]) !== null && _itemProperties$label !== void 0 ? _itemProperties$label : "")),
              messageData: itemProperties
            });
          }
          return entries;
        };
        const subGroups = (0, import_vue12.computed)(() => {
          var _props$autolevelInfo$, _props$autolevelInfo;
          switch (mainGroup.value) {
            case "singlenotice":
            case "singlewarn":
              return [{
                key: null,
                entries: createEntries(props.messages[mainGroup.value], mainGroup.value)
              }];
            case "singlecombined": {
              const unSortedSinglets = {
                ...props.messages.singlenotice,
                ...props.messages.singlewarn
              };
              const sortedSingletMessages = {};
              var _iterator6 = _createForOfIteratorHelper(Object.keys(unSortedSinglets).sort()), _step6;
              try {
                for (_iterator6.s(); !(_step6 = _iterator6.n()).done; ) {
                  const key = _step6.value;
                  sortedSingletMessages[key] = unSortedSinglets[key];
                }
              } catch (err) {
                _iterator6.e(err);
              } finally {
                _iterator6.f();
              }
              return [{
                key: null,
                entries: createEntries(sortedSingletMessages, mainGroup.value)
              }];
            }
            case "custom":
              return [{
                key: null,
                entries: props.customWarningList.map((item) => ({
                  value: item.value,
                  label: item.label,
                  messageData: item
                }))
              }];
            case "kitchensink": {
              const groups = [];
              for (var _i3 = 0, _arr = ["level1", "level2"]; _i3 < _arr.length; _i3++) {
                const lvl = _arr[_i3];
                var _iterator7 = _createForOfIteratorHelper(props.messages.levels), _step7;
                try {
                  for (_iterator7.s(); !(_step7 = _iterator7.n()).done; ) {
                    const levelGroup = _step7.value;
                    groups.push({
                      key: levelGroup.category,
                      entries: createEntries(levelGroup.list, lvl)
                    });
                  }
                } catch (err) {
                  _iterator7.e(err);
                } finally {
                  _iterator7.f();
                }
              }
              groups.push({
                key: null,
                entries: createEntries(props.messages.singlenotice, "singlenotice")
              }, {
                key: null,
                entries: createEntries(props.messages.singlewarn, "singlewarn")
              });
              if (props.customWarningList.length) {
                groups.push({
                  key: null,
                  entries: props.customWarningList.map((item) => ({
                    value: item.value,
                    label: item.label,
                    messageData: item
                  }))
                });
              }
              return groups;
            }
            case "level1":
            case "level2":
              return props.messages.levels.map((levelGroup) => ({
                key: levelGroup.category,
                entries: createEntries(levelGroup.list, mainGroup.value)
              }));
            case "autolevel":
              return (_props$autolevelInfo$ = (_props$autolevelInfo = props.autolevelInfo) === null || _props$autolevelInfo === void 0 ? void 0 : _props$autolevelInfo.groups) !== null && _props$autolevelInfo$ !== void 0 ? _props$autolevelInfo$ : [];
            default:
              return [];
          }
        });
        (0, import_vue12.watch)(subGroups, (groups) => {
          const mapping = {};
          var _iterator8 = _createForOfIteratorHelper(groups), _step8;
          try {
            for (_iterator8.s(); !(_step8 = _iterator8.n()).done; ) {
              const group = _step8.value;
              var _iterator9 = _createForOfIteratorHelper(group.entries), _step9;
              try {
                for (_iterator9.s(); !(_step9 = _iterator9.n()).done; ) {
                  const entry = _step9.value;
                  mapping[entry.value] = entry.messageData;
                }
              } catch (err) {
                _iterator9.e(err);
              } finally {
                _iterator9.f();
              }
            }
          } catch (err) {
            _iterator8.e(err);
          } finally {
            _iterator8.f();
          }
          subMessageData.value = mapping;
        }, {
          immediate: true,
          deep: true
        });
        const lookupMenuItems = (0, import_vue12.computed)(() => {
          const items = [];
          var _iterator0 = _createForOfIteratorHelper(subGroups.value.entries()), _step0;
          try {
            for (_iterator0.s(); !(_step0 = _iterator0.n()).done; ) {
              const [groupIndex, group] = _step0.value;
              if (group.key) {
                items.push({
                  value: "__group_".concat(groupIndex),
                  label: group.key,
                  disabled: true
                });
              }
              var _iterator1 = _createForOfIteratorHelper(group.entries), _step1;
              try {
                for (_iterator1.s(); !(_step1 = _iterator1.n()).done; ) {
                  const entry = _step1.value;
                  items.push({
                    value: entry.value,
                    label: entry.label
                  });
                }
              } catch (err) {
                _iterator1.e(err);
              } finally {
                _iterator1.f();
              }
            }
          } catch (err) {
            _iterator0.e(err);
          } finally {
            _iterator0.f();
          }
          return items;
        });
        const filteredLookupItems = (0, import_vue12.computed)(() => {
          const query = lookupInput.value.trim().toLowerCase();
          if (!query) {
            return lookupMenuItems.value;
          }
          return lookupMenuItems.value.filter((item) => {
            return !item.disabled && String(item.label).toLowerCase().includes(query);
          });
        });
        (0, import_vue12.watch)(subGroup, (value) => {
          if (!["singlenotice", "singlewarn", "singlecombined", "kitchensink"].includes(mainGroup.value)) {
            return;
          }
          if (value && notLinkedArticle[value]) {
            if (prevArticle.value === null) {
              prevArticle.value = article.value;
            }
            article.value = "";
          } else if (prevArticle.value !== null) {
            article.value = prevArticle.value;
            prevArticle.value = null;
          }
        });
        const articleLabel = (0, import_vue12.computed)(() => {
          if (subGroup.value && ["singlenotice", "singlewarn", "singlecombined", "kitchensink"].includes(mainGroup.value)) {
            var _notLinkedArticle$sub;
            return (_notLinkedArticle$sub = notLinkedArticle[subGroup.value]) !== null && _notLinkedArticle$sub !== void 0 ? _notLinkedArticle$sub : uls("页面链接", "頁面連結");
          }
          return uls("页面链接", "頁面連結");
        });
        (0, import_vue12.watch)(mainGroup, (value) => {
          var _subGroup$value;
          const oldSub = (_subGroup$value = subGroup.value) !== null && _subGroup$value !== void 0 ? _subGroup$value : "";
          subGroup.value = null;
          lookupInput.value = "";
          if (value === "autolevel") {
            emit("autolevel", oldSub);
          }
        });
        const buildParams = () => {
          var _subGroup$value2;
          return {
            main_group: mainGroup.value,
            sub_group: (_subGroup$value2 = subGroup.value) !== null && _subGroup$value2 !== void 0 ? _subGroup$value2 : "",
            article: article.value,
            reason: reason.value,
            messageData: subGroup.value ? subMessageData.value[subGroup.value] : void 0
          };
        };
        const primaryAction = (0, import_vue12.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const onPreview = () => {
          emit("preview", buildParams(), previewBox.value);
        };
        const submit = () => {
          var _statusRef$value$getS2, _statusRef$value2;
          if (submitting.value) {
            return;
          }
          submitting.value = true;
          emit("submit", buildParams(), (_statusRef$value$getS2 = (_statusRef$value2 = statusRef.value) === null || _statusRef$value2 === void 0 ? void 0 : _statusRef$value2.getStatusRoot()) !== null && _statusRef$value$getS2 !== void 0 ? _statusRef$value$getS2 : null, () => {
            submitting.value = false;
          });
        };
        (0, import_vue12.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          submitting,
          mainGroup,
          subGroup,
          article,
          reason,
          previewBox,
          statusRef,
          subMessageData,
          lookupInput,
          notLinkedArticle,
          prevArticle,
          mainGroupItems,
          createEntries,
          subGroups,
          lookupMenuItems,
          filteredLookupItems,
          articleLabel,
          buildParams,
          primaryAction,
          onPreview,
          submit,
          get CdxButton() {
            return import_codex4.CdxButton;
          },
          get CdxField() {
            return import_codex4.CdxField;
          },
          get CdxLookup() {
            return import_codex4.CdxLookup;
          },
          get CdxSelect() {
            return import_codex4.CdxSelect;
          },
          get CdxTextArea() {
            return import_codex4.CdxTextArea;
          },
          get CdxTextInput() {
            return import_codex4.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwWarnDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwWarnDialog.vue?type=style&index=0"() {
  }
});
function render4(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue13.openBlock)(), (0, import_vue13.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[6] || (_cache[6] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue13.withCtx)(() => [(0, import_vue13.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue13.withCtx)(() => [(0, import_vue13.createTextVNode)(
        (0, import_vue13.toDisplayString)($setup.uls("选择要发送的警告或提醒类型", "選擇要傳送的警告或提醒類別")),
        1
        /* TEXT */
      )]),
      description: (0, import_vue13.withCtx)(() => [(0, import_vue13.createTextVNode)(
        (0, import_vue13.toDisplayString)($setup.uls("首先选择一组，再选择具体的警告模板。", "首先選擇一組，再選擇具體的警告模板。")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue13.withCtx)(() => [(0, import_vue13.createVNode)($setup["CdxSelect"], {
        selected: $setup.mainGroup,
        "onUpdate:selected": _cache[0] || (_cache[0] = ($event) => $setup.mainGroup = $event),
        "menu-items": $setup.mainGroupItems,
        disabled: $setup.submitting
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue13.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue13.withCtx)(() => [(0, import_vue13.createTextVNode)(
        (0, import_vue13.toDisplayString)($setup.uls("警告模板：", "警告模板：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue13.withCtx)(() => [(0, import_vue13.createVNode)($setup["CdxLookup"], {
        selected: $setup.subGroup,
        "onUpdate:selected": _cache[1] || (_cache[1] = ($event) => $setup.subGroup = $event),
        "input-value": $setup.lookupInput,
        "onUpdate:inputValue": _cache[2] || (_cache[2] = ($event) => $setup.lookupInput = $event),
        "menu-items": $setup.filteredLookupItems,
        disabled: $setup.submitting
      }, null, 8, ["selected", "input-value", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue13.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue13.withCtx)(() => [(0, import_vue13.createTextVNode)(
        (0, import_vue13.toDisplayString)($setup.articleLabel),
        1
        /* TEXT */
      )]),
      description: (0, import_vue13.withCtx)(() => [(0, import_vue13.createTextVNode)(
        (0, import_vue13.toDisplayString)($setup.uls("仅限一个，勿使用网址、[[ ]]，可使用Special:Diff", "僅限一個，勿使用網址、[[ ]]，可使用Special:Diff")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue13.withCtx)(() => [(0, import_vue13.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.article,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.article = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), $props.notice.text ? ((0, import_vue13.openBlock)(), (0, import_vue13.createElementBlock)(
      "div",
      _hoisted_14,
      (0, import_vue13.toDisplayString)($props.notice.text),
      1
      /* TEXT */
    )) : (0, import_vue13.createCommentVNode)("v-if", true), $props.autolevelInfo ? ((0, import_vue13.openBlock)(), (0, import_vue13.createElementBlock)("div", _hoisted_24, [(0, import_vue13.createElementVNode)("div", null, [(0, import_vue13.createTextVNode)(
      (0, import_vue13.toDisplayString)($setup.uls("将发送", "將發送")),
      1
      /* TEXT */
    ), (0, import_vue13.createElementVNode)(
      "b",
      null,
      (0, import_vue13.toDisplayString)($setup.uls("层级", "層級")) + (0, import_vue13.toDisplayString)($props.autolevelInfo.level),
      1
      /* TEXT */
    ), (0, import_vue13.createTextVNode)(
      (0, import_vue13.toDisplayString)($setup.uls("警告模板。", "警告模板。")),
      1
      /* TEXT */
    )]), $props.autolevelInfo.showArv ? ((0, import_vue13.openBlock)(), (0, import_vue13.createElementBlock)("div", _hoisted_33, [(0, import_vue13.createTextVNode)(
      (0, import_vue13.toDisplayString)($props.autolevelInfo.username + $setup.uls("最后收到了一个层级2警告（", "最後收到了一個層級2警告（") + $props.autolevelInfo.latestType + $setup.uls("），所以将其报告给管理人员会比较好；", "），所以將其報告給管理人員會比較好；")) + " ",
      1
      /* TEXT */
    ), (0, import_vue13.createElementVNode)(
      "a",
      {
        href: "#",
        class: "tw-warn-arv-link",
        onClick: _cache[4] || (_cache[4] = (0, import_vue13.withModifiers)(($event) => $setup.emit("openArv"), ["prevent"]))
      },
      (0, import_vue13.toDisplayString)($setup.uls("单击此处打开告状工具", "點擊此處打開告狀工具")),
      1
      /* TEXT */
    )])) : (0, import_vue13.createCommentVNode)("v-if", true)])) : (0, import_vue13.createCommentVNode)("v-if", true), (0, import_vue13.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue13.withCtx)(() => [(0, import_vue13.createTextVNode)(
        (0, import_vue13.toDisplayString)($setup.uls("可选信息：", "可選資訊：")),
        1
        /* TEXT */
      )]),
      description: (0, import_vue13.withCtx)(() => [(0, import_vue13.createTextVNode)(
        (0, import_vue13.toDisplayString)($setup.uls("理由或是附加信息", "理由或是附加資訊")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue13.withCtx)(() => [(0, import_vue13.createVNode)($setup["CdxTextArea"], {
        modelValue: $setup.reason,
        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.reason = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue13.createVNode)($setup["CdxButton"], {
      disabled: $setup.submitting,
      weight: "quiet",
      onClick: $setup.onPreview
    }, {
      default: (0, import_vue13.withCtx)(() => [(0, import_vue13.createTextVNode)(
        (0, import_vue13.toDisplayString)($setup.uls("预览", "預覽")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["disabled"]), (0, import_vue13.createElementVNode)(
      "div",
      _hoisted_42,
      null,
      512
      /* NEED_PATCH */
    ), (0, import_vue13.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue13;
var _hoisted_14;
var _hoisted_24;
var _hoisted_33;
var _hoisted_42;
var init_TwWarnDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwWarnDialog.vue?type=template"() {
    import_vue13 = require("vue");
    _hoisted_14 = {
      key: 0,
      class: "tw-warn-notice"
    };
    _hoisted_24 = {
      key: 1,
      class: "tw-warn-autolevel"
    };
    _hoisted_33 = {
      key: 0
    };
    _hoisted_42 = {
      ref: "previewBox",
      hidden: ""
    };
  }
});
//! src/Twinkle/modules/ui/TwWarnDialog.vue
var TwWarnDialog_default2;
var init_TwWarnDialog4 = __esm({
  "src/Twinkle/modules/ui/TwWarnDialog.vue"() {
    init_TwWarnDialog();
    init_TwWarnDialog2();
    init_TwWarnDialog3();
    TwWarnDialog_default.render = render4;
    TwWarnDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwWarnDialog.vue";
    TwWarnDialog_default.__scopeId = "data-v-9fc64c53";
    TwWarnDialog_default2 = TwWarnDialog_default;
  }
});
//! src/Twinkle/modules/twinklewarn.js
var twinklewarn_exports = {};
var import_vue14;
var init_twinklewarn = __esm({
  "src/Twinkle/modules/twinklewarn.js"() {
    "use strict";
    import_vue14 = require("vue");
    init_TwWarnDialog4();
    /*! Twinkle.js - twinklewarn.js */
    (function twinklewarn() {
      const $body = $("body");
      const relevantUserName = mw.config.get("wgRelevantUserName");
      Twinkle.warn = () => {
        if (relevantUserName) {
          Twinkle.addPortletLink(Twinkle.warn.callback, "警告", "tw-warn", window.wgULS("警告或提醒用户", "警告或提醒使用者"));
          if (Twinkle.getPref("autoMenuAfterRollback") && mw.config.get("wgNamespaceNumber") === 3 && mw.util.getParamValue("vanarticle") && !mw.util.getParamValue("noautowarn")) {
            Twinkle.warn.callback();
          }
        }
        if (mw.config.get("wgAction") === "rollback") {
          const $vandalTalkLink = $body.find("#mw-rollback-success").find(".mw-usertoollinks a").first();
          if ($vandalTalkLink.length) {
            Twinkle.warn.makeVandalTalkLink($vandalTalkLink, Morebits.pageNameNorm);
            $vandalTalkLink.css("font-weight", "bold");
          }
        }
        if (mw.config.get("wgCanonicalSpecialPageName") === "AbuseLog" && mw.config.get("wgAbuseFilterVariables") !== null) {
          const afTalkLink = $body.find(".mw-usertoollinks-talk").first();
          if (afTalkLink.length) {
            Twinkle.warn.makeVandalTalkLink(afTalkLink, mw.config.get("wgAbuseFilterVariables").page_prefixedtitle);
            afTalkLink.css("font-weight", "bold");
          }
        }
      };
      Twinkle.warn.makeVandalTalkLink = ($vandalTalkLink, pagename) => {
        $vandalTalkLink.wrapInner($("<span>").attr("title", window.wgULS("如果合适，您可以用Twinkle在该用户讨论页上做出警告。", "如果合適，您可以用Twinkle在該使用者討論頁上做出警告。")));
        const extraParam = "vanarticle=".concat(mw.util.rawurlencode(pagename));
        const href = $vandalTalkLink.attr("href");
        if (href.includes("?")) {
          $vandalTalkLink.attr("href", "".concat(href, "&").concat(extraParam));
        } else {
          $vandalTalkLink.attr("href", "".concat(href, "?").concat(extraParam));
        }
      };
      Twinkle.warn.dialog = null;
      let previewer = null;
      Twinkle.warn.callback = () => {
        if (relevantUserName === mw.config.get("wgUserName") && !confirm(window.wgULS("您将要警告自己！您确定要继续吗？", "您將要警告自己！您確定要繼續嗎？"))) {
          return;
        }
        const root = document.createElement("div");
        document.body.append(root);
        const notice = (0, import_vue14.reactive)({
          text: ""
        });
        const autolevelInfo = (0, import_vue14.reactive)({
          data: null
        });
        const closeDialog = () => {
          app.unmount();
          root.remove();
        };
        const app = (0, import_vue14.createApp)({
          render: () => {
            var _mainGroupOptions$fin, _mainGroupOptions$fin2;
            const defaultGroup = Number.parseInt(Twinkle.getPref("defaultWarningGroup"), 6);
            const mainGroupOptions = [{
              value: "autolevel",
              label: window.wgULS("自动选择层级", "自動選擇層級"),
              selected: defaultGroup === 7
            }, {
              value: "level1",
              label: "1：提醒",
              selected: defaultGroup === 1
            }, {
              value: "level2",
              label: "2：警告",
              selected: defaultGroup === 2
            }];
            if (Twinkle.getPref("combinedSingletMenus")) {
              mainGroupOptions.push({
                value: "singlecombined",
                label: window.wgULS("单层级消息", "單層級訊息"),
                selected: defaultGroup === 3 || defaultGroup === 4
              });
            } else {
              mainGroupOptions.push({
                value: "singlenotice",
                label: window.wgULS("单层级提醒", "單層級提醒"),
                selected: defaultGroup === 3
              }, {
                value: "singlewarn",
                label: window.wgULS("单层级警告", "單層級警告"),
                selected: defaultGroup === 4
              });
            }
            if (Twinkle.getPref("customWarningList").length) {
              mainGroupOptions.push({
                value: "custom",
                label: window.wgULS("自定义警告", "自訂警告"),
                selected: defaultGroup === 5
              });
            }
            mainGroupOptions.push({
              value: "kitchensink",
              label: "所有警告模板",
              selected: defaultGroup === 6
            });
            const initialMainGroup = (_mainGroupOptions$fin = (_mainGroupOptions$fin2 = mainGroupOptions.find((option) => {
              return option.selected;
            })) === null || _mainGroupOptions$fin2 === void 0 ? void 0 : _mainGroupOptions$fin2.value) !== null && _mainGroupOptions$fin !== void 0 ? _mainGroupOptions$fin : "autolevel";
            return (0, import_vue14.h)(TwWarnDialog_default2, {
              title: window.wgULS("警告、提醒用户", "警告、提醒使用者"),
              mainGroupOptions,
              initialMainGroup,
              initialArticle: mw.util.getParamValue("vanarticle") || "",
              messages: Twinkle.warn.messages,
              customWarningList: Twinkle.getPref("customWarningList"),
              notice,
              autolevelInfo: autolevelInfo.data,
              footerLinks: [{
                text: window.wgULS("警告设置", "警告設定"),
                href: mw.util.getUrl("H:TW/PREF#warn")
              }, {
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#warn")
              }],
              onSubmit: (params, statusContainer, restore) => {
                Twinkle.warn.callback.evaluate(params, statusContainer, restore);
              },
              onPreview: (params, previewBox) => {
                Twinkle.warn.callbacks.preview(params, previewBox);
              },
              onAutolevel: (oldSubValue) => {
                const autolevelProc = () => {
                  const wikitext = Twinkle.warn.talkpageObj.getPageText();
                  const [latest] = Twinkle.warn.callbacks.dateProcessing(wikitext);
                  const pseudoParams = {
                    sub_group: oldSubValue,
                    article: mw.util.getParamValue("vanarticle") || ""
                  };
                  const parsed = Twinkle.warn.callbacks.autolevelParse(wikitext, pseudoParams, latest);
                  autolevelInfo.data = parsed ? parsed.notice : null;
                };
                if (Twinkle.warn.talkpageObj) {
                  autolevelProc();
                } else {
                  const usertalk_page = new Morebits.wiki.page("User_talk:".concat(relevantUserName), window.wgULS("加载上次警告", "載入上次警告"));
                  usertalk_page.setFollowRedirect(true, false);
                  usertalk_page.load((pageobj) => {
                    Twinkle.warn.talkpageObj = pageobj;
                    autolevelProc();
                  });
                }
              },
              onOpenArv: () => {
                Morebits.wiki.actionCompleted.redirect = null;
                closeDialog();
                Twinkle.arv.callback(relevantUserName);
              },
              onClose: () => {
                closeDialog();
              }
            });
          }
        });
        app.mount(root);
        let message = "";
        let query = {};
        const vanrevid = mw.util.getParamValue("vanarticlerevid");
        if (vanrevid) {
          if (!mw.util.getParamValue("noautowarn") && mw.util.getParamValue("vanarticle")) {
            query = {
              action: "query",
              titles: mw.util.getParamValue("vanarticle"),
              prop: "revisions",
              rvstartid: vanrevid,
              rvlimit: 2,
              rvdir: "newer",
              rvprop: "user"
            };
            new Morebits.wiki.api(window.wgULS("检查您是否成功回退该页面", "檢查您是否成功回退該頁面"), query, (apiobj) => {
              const revertUser = $(apiobj.getResponse()).find("revisions rev")[1].getAttribute("user");
              if (revertUser && revertUser !== mw.config.get("wgUserName")) {
                message += window.wgULS("其他人回退了该页面，并可能已经警告该用户。", "其他人回退了該頁面，並可能已經警告該使用者。");
                notice.text = "警告：".concat(message);
              }
            }).post();
          }
          const checkStale = (vantimestamp_) => {
            const revDate = new Morebits.date(vantimestamp_);
            if (vantimestamp_ && revDate.isValid() && revDate.add(24, "hours").isBefore(/* @__PURE__ */ new Date())) {
              message += window.wgULS("这笔编辑是在24小时前做出的，现在警告可能已过时。", "這筆編輯是在24小時前做出的，現在警告可能已過時。");
              notice.text = "警告：".concat(message);
            }
          };
          let vantimestamp = mw.util.getParamValue("vantimestamp");
          if (vantimestamp) {
            checkStale(vantimestamp);
          } else {
            query = {
              action: "query",
              prop: "revisions",
              rvprop: "timestamp",
              revids: vanrevid
            };
            new Morebits.wiki.api(window.wgULS("获取版本时间戳", "取得版本時間戳"), query, (apiobj) => {
              vantimestamp = $(apiobj.getResponse()).find("revisions rev").attr("timestamp");
              checkStale(vantimestamp);
            }).post();
          }
        }
      };
      Twinkle.warn.messages = {
        levels: [{
          category: window.wgULS("不同类型的非建设编辑", "不同類別的非建設編輯"),
          list: {
            "uw-addpaid": {
              level1: {
                label: window.wgULS("加入付费内容", "加入付費內容"),
                summary: window.wgULS("注意：加入付费内容", "注意：加入付費內容")
              },
              level2: {
                label: window.wgULS("多次加入付费内容", "多次加入付費內容"),
                summary: window.wgULS("警告：多次加入付费内容", "警告：多次加入付費內容")
              }
            },
            "uw-copyright": {
              level1: {
                label: window.wgULS("侵犯著作权", "侵犯版權"),
                summary: window.wgULS("注意：侵犯著作权", "注意：侵犯版權")
              },
              level2: {
                label: window.wgULS("多次侵犯著作权", "多次侵犯版權"),
                summary: window.wgULS("警告：多次侵犯著作权", "警告：多次侵犯版權")
              }
            },
            "uw-crystal": {
              level1: {
                label: window.wgULS("加入臆测或未确认的消息", "加入臆測或未確認的訊息"),
                summary: window.wgULS("注意：加入臆测或未确认的消息", "注意：加入臆測或未確認的訊息")
              },
              level2: {
                label: window.wgULS("多次加入臆测或未确认的消息", "多次加入臆測或未確認的訊息"),
                summary: window.wgULS("警告：多次加入臆测或未确认的消息", "警告：多次加入臆測或未確認的訊息")
              }
            },
            "uw-delete": {
              level1: {
                label: window.wgULS("不恰当地移除页面内容、模板或资料", "不恰當地移除頁面內容、模板或資料"),
                summary: window.wgULS("注意：不恰当地移除页面内容、模板或资料", "注意：不恰當地移除頁面內容、模板或資料")
              },
              level2: {
                label: window.wgULS("不恰当地移除页面内容、模板或资料", "不恰當地移除頁面內容、模板或資料"),
                summary: window.wgULS("警告：不恰当地移除页面内容、模板或资料", "警告：不恰當地移除頁面內容、模板或資料")
              }
            },
            "uw-image": {
              level1: {
                label: window.wgULS("在页面中加入不当图片", "在頁面中加入不當圖片"),
                summary: window.wgULS("注意：在页面中加入不当图片", "注意：在頁面中加入不當圖片")
              },
              level2: {
                label: window.wgULS("在页面中加入不当图片", "在頁面中加入不當圖片"),
                summary: window.wgULS("警告：在页面中加入不当图片", "警告：在頁面中加入不當圖片")
              }
            },
            "uw-newpage": {
              level1: {
                label: window.wgULS("创建不当页面", "建立不當頁面"),
                summary: window.wgULS("注意：创建不当页面", "注意：建立不當頁面")
              },
              level2: {
                label: window.wgULS("创建不当页面", "建立不當頁面"),
                summary: window.wgULS("警告：创建不当页面", "警告：建立不當頁面")
              }
            },
            "uw-nor": {
              level1: {
                label: window.wgULS("在条目中加入原创研究", "在條目中加入原創研究"),
                summary: window.wgULS("注意：在条目中加入原创研究", "注意：在條目中加入原創研究")
              },
              level2: {
                label: window.wgULS("在条目中加入原创研究", "在條目中加入原創研究"),
                summary: window.wgULS("警告：在条目中加入原创研究", "警告：在條目中加入原創研究")
              }
            },
            "uw-opov": {
              level1: {
                label: window.wgULS("违反客观原则", "違反客觀原則"),
                summary: window.wgULS("注意：违反客观原则", "注意：違反客觀原則")
              },
              level2: {
                label: window.wgULS("违反客观原则", "違反客觀原則"),
                summary: window.wgULS("警告：违反客观原则", "警告：違反客觀原則")
              }
            },
            "uw-redirect": {
              level1: {
                label: window.wgULS("创建破坏性的重定向", "建立破壞性的重定向"),
                summary: window.wgULS("注意：创建破坏性的重定向", "注意：建立破壞性的重定向")
              },
              level2: {
                label: window.wgULS("创建恶意重定向", "建立惡意重定向"),
                summary: window.wgULS("警告：创建恶意重定向", "警告：建立惡意重定向")
              }
            },
            "uw-upload": {
              level1: {
                label: window.wgULS("上传不当图像", "上傳不當圖像"),
                summary: window.wgULS("注意：上传不当图像", "注意：上傳不當圖像")
              },
              level2: {
                label: window.wgULS("上传不当图像", "上傳不當圖像"),
                summary: window.wgULS("警告：上传不当图像", "警告：上傳不當圖像")
              }
            },
            "uw-vandalism": {
              level1: {
                label: window.wgULS("明显的破坏", "明顯的破壞"),
                summary: window.wgULS("注意：明显破坏", "注意：明顯破壞")
              },
              level2: {
                label: window.wgULS("明显的破坏", "明顯的破壞"),
                summary: window.wgULS("警告：明显破坏", "警告：明顯破壞")
              }
            },
            "uw-tdel": {
              level1: {
                label: window.wgULS("在问题仍未解决的情况下移除维护性模板", "在問題仍未解決的情況下移除維護性模板"),
                summary: window.wgULS("注意：移除维护性模板", "注意：移除維護性模板")
              },
              level2: {
                label: window.wgULS("在问题仍未解决的情况下移除维护性模板", "在問題仍未解決的情況下移除維護性模板"),
                summary: window.wgULS("警告：移除维护性模板", "警告：移除維護性模板")
              }
            }
          }
        }, {
          category: window.wgULS("增加广告", "增加廣告"),
          list: {
            "uw-spam": {
              level1: {
                label: window.wgULS("增加不合适的外部链接", "增加不合適的外部連結"),
                summary: window.wgULS("注意：增加不合适的外部链接", "注意：增加不合適的外部連結")
              },
              level2: {
                label: window.wgULS("增加垃圾链接", "增加垃圾連結"),
                summary: window.wgULS("警告：增加垃圾链接", "警告：增加垃圾連結")
              }
            },
            "uw-advert": {
              level1: {
                label: window.wgULS("利用有兽档案馆来发布广告或推广", "利用有獸檔案館來發布廣告或推廣"),
                summary: window.wgULS("注意：利用有兽档案馆来发布广告或推广", "注意：利用有獸檔案館來發布廣告或推廣")
              },
              level2: {
                label: window.wgULS("利用有兽档案馆来发布广告或推广", "利用有獸檔案館來發布廣告或推廣"),
                summary: window.wgULS("警告：利用有兽档案馆来发布广告或推广", "警告：利用有獸檔案館來發布廣告或推廣")
              }
            }
          }
        }, {
          category: window.wgULS("加插不实、诽谤文字", "加插不實、誹謗文字"),
          list: {
            "uw-biog": {
              level1: {
                label: window.wgULS("在人物传记中加入没有可靠来源佐证而且可能引发争议的内容", "在人物傳記中加入沒有可靠來源佐證而且可能引發爭議的內容"),
                summary: window.wgULS("注意：在人物传记中加入没有可靠来源佐证而且可能引发争议的内容", "注意：在人物傳記中加入沒有可靠來源佐證而且可能引發爭議的內容")
              },
              level2: {
                label: window.wgULS("在人物传记中加入没有可靠来源佐证而且可能引发争议的内容", "在人物傳記中加入沒有可靠來源佐證而且可能引發爭議的內容"),
                summary: window.wgULS("警告：在人物传记中加入没有可靠来源佐证而且可能引发争议的内容", "警告：在人物傳記中加入沒有可靠來源佐證而且可能引發爭議的內容")
              }
            },
            "uw-error": {
              level1: {
                label: window.wgULS("故意加入不实内容", "故意加入不實內容"),
                summary: window.wgULS("注意：故意加入不实内容", "注意：故意加入不實內容")
              },
              level2: {
                label: window.wgULS("故意加入不实内容", "故意加入不實內容"),
                summary: window.wgULS("警告：故意加入不实内容", "警告：故意加入不實內容")
              }
            },
            "uw-unsourced": {
              level1: {
                label: window.wgULS("加入没有可靠来源佐证的内容", "加入沒有可靠來源佐證的內容"),
                summary: window.wgULS("注意：加入没有可靠来源佐证的内容", "注意：加入沒有可靠來源佐證的內容")
              },
              level2: {
                label: window.wgULS("加入没有可靠来源佐证的内容", "加入沒有可靠來源佐證的內容"),
                summary: window.wgULS("警告：加入没有可靠来源佐证的内容", "警告：加入沒有可靠來源佐證的內容")
              }
            }
          }
        }, {
          category: window.wgULS("翻译品质", "翻譯品質"),
          list: {
            "uw-roughtranslation": {
              level1: {
                label: window.wgULS("您翻译的质量有待改善", "您翻譯的質量有待改善"),
                summary: window.wgULS("注意：您翻译的质量有待改善", "注意：您翻譯的質量有待改善")
              },
              level2: {
                label: window.wgULS("粗劣翻译", "粗劣翻譯"),
                summary: window.wgULS("警告：粗劣翻译", "警告：粗劣翻譯")
              }
            }
          }
        }, {
          category: window.wgULS("非能接受且违反条例的单方面行为或操作", "非能接受且違反條例的單方面行為或操作"),
          list: {
            "uw-afd": {
              level1: {
                label: window.wgULS("移除{{afd}}（页面存废讨论）模板", "移除{{afd}}（頁面存廢討論）模板"),
                summary: window.wgULS("注意：移除{{afd}}（页面存废讨论）模板", "注意：移除{{afd}}（頁面存廢討論）模板")
              },
              level2: {
                label: window.wgULS("移除{{afd}}（页面存废讨论）模板", "移除{{afd}}（頁面存廢討論）模板"),
                summary: window.wgULS("警告：移除{{afd}}（页面存废讨论）模板", "警告：移除{{afd}}（頁面存廢討論）模板")
              }
            },
            "uw-mos": {
              level1: {
                label: window.wgULS("不恰当的条目格式、日期、语言等", "不恰當的條目格式、日期、語言等"),
                summary: window.wgULS("注意：不恰当的条目格式、日期、语言等", "注意：不恰當的條目格式、日期、語言等")
              },
              level2: {
                label: window.wgULS("不恰当的条目格式、日期、语言等", "不恰當的條目格式、日期、語言等"),
                summary: window.wgULS("警告：不恰当的条目格式、日期、语言等", "警告：不恰當的條目格式、日期、語言等")
              }
            },
            "uw-move": {
              level1: {
                label: window.wgULS("无故移动条目/新名称不符合命名规范", "無故移動條目/新名稱不符合命名規範"),
                summary: window.wgULS("注意：不恰当地移动页面", "注意：不恰當地移動頁面")
              },
              level2: {
                label: window.wgULS("把页面移动到不恰当、违反命名常规或违反共识的标题", "把頁面移動到不恰當、違反命名常規或違反共識的標題"),
                summary: window.wgULS("警告：不恰当地移动页面", "警告：不恰當地移動頁面")
              }
            },
            "uw-speedy": {
              level1: {
                label: window.wgULS("移除{{delete}}（快速删除）模板", "移除{{delete}}（快速刪除）模板"),
                summary: window.wgULS("注意：移除{{delete}}（快速删除）模板", "注意：移除{{delete}}（快速刪除）模板")
              },
              level2: {
                label: window.wgULS("移除{{delete}}（快速删除）模板", "移除{{delete}}（快速刪除）模板"),
                summary: window.wgULS("警告：移除{{delete}}（快速删除）模板", "警告：移除{{delete}}（快速刪除）模板")
              }
            },
            "uw-talkpage": {
              level1: {
                label: window.wgULS("违反讨论页规范", "違反討論頁規範"),
                summary: window.wgULS("注意：违反讨论页规范", "注意：違反討論頁規範")
              },
              level2: {
                label: window.wgULS("违反讨论页规范", "違反討論頁規範"),
                summary: window.wgULS("警告：违反讨论页规范", "警告：違反討論頁規範")
              }
            },
            "uw-tpv": {
              level1: {
                label: "修改他人留言",
                summary: "注意：修改他人留言"
              },
              level2: {
                label: "修改他人留言",
                summary: "警告：修改他人留言"
              }
            }
          }
        }, {
          category: window.wgULS("对其他用户和条目的态度", "對其他用戶和條目的態度"),
          list: {
            "uw-illegal": {
              level1: {
                label: window.wgULS("加入违法违规内容", "加入違法違規內容"),
                summary: window.wgULS("注意：加入违法违规内容", "注意：加入違法違規內容")
              },
              level2: {
                label: window.wgULS("加入违法违规内容", "加入違法違規內容"),
                summary: window.wgULS("警告：加入违法违规内容", "警告：加入違法違規內容")
              }
            },
            "uw-own": {
              level1: {
                label: window.wgULS("主张条目所有权", "主張條目所有權"),
                summary: window.wgULS("注意：主张条目所有权", "注意：主張條目所有權")
              },
              level2: {
                label: window.wgULS("主张条目的所有权", "主張條目的所有權"),
                summary: window.wgULS("警告：主张条目的所有权", "警告：主張條目的所有權")
              }
            },
            "uw-socialmedia": {
              level1: {
                label: window.wgULS("将有兽档案馆当作社交媒体使用", "將有獸檔案館當作社交媒體使用"),
                summary: window.wgULS("注意：将有兽档案馆当作社交媒体使用", "注意：將有獸檔案館當作社交媒體使用")
              },
              level2: {
                label: window.wgULS("将有兽档案馆当作社交媒体使用", "將有獸檔案館當作社交媒體使用"),
                summary: window.wgULS("警告：将有兽档案馆当作社交媒体使用", "警告：將有獸檔案館當作社交媒體使用")
              }
            }
          }
        }],
        singlenotice: {
          "uw-2redirect": {
            label: window.wgULS("在移动页面后应该修复双重重定向", "在移動頁面後應該修復雙重重定向"),
            summary: window.wgULS("注意：在移动页面后应该修复双重重定向", "注意：在移動頁面後應該修復雙重重定向")
          },
          "uw-aiv": {
            label: window.wgULS("举报事项并不是破坏行为", "舉報事項並不是破壞行为"),
            summary: window.wgULS("注意：不恰当地举报破坏", "注意：不恰當地舉報破壞")
          },
          "uw-articlesig": {
            label: window.wgULS("在条目中签名", "在條目中簽名"),
            summary: window.wgULS("注意：在条目中签名", "注意：在條目中簽名")
          },
          "uw-autobiography": {
            label: window.wgULS("创建自传", "建立自傳"),
            summary: window.wgULS("注意：创建自传", "注意：建立自傳")
          },
          "uw-badcat": {
            label: window.wgULS("加入错误的页面分类", "加入錯誤的頁面分類"),
            summary: window.wgULS("注意：加入错误的页面分类", "注意：加入錯誤的頁面分類")
          },
          "uw-bite": {
            label: window.wgULS("伤害新手", "傷害新手"),
            summary: window.wgULS("注意：伤害新手", "注意：傷害新手")
          },
          "uw-chinese": {
            label: window.wgULS("请使用标准汉语沟通", "請使用標準漢語溝通"),
            summary: window.wgULS("注意：请使用标准汉语沟通", "注意：請使用標準漢語溝通")
          },
          "uw-cpmove": {
            label: window.wgULS("剪贴移动", "剪貼移動"),
            summary: window.wgULS("注意：剪贴移动", "注意：剪貼移動")
          },
          "uw-dab": {
            label: window.wgULS("消歧义页格式错误", "消歧義頁格式錯誤"),
            summary: window.wgULS("注意：消歧义页格式错误", "注意：消歧義頁格式錯誤")
          },
          "uw-newpage-draft": {
            label: window.wgULS("最近创建的页面被移动到草稿", "最近建立的頁面被移動到草稿"),
            summary: window.wgULS("注意：最近创建的页面被移动到草稿", "注意：最近建立的頁面被移動到草稿")
          },
          "uw-selfrevert": {
            label: window.wgULS("感谢您自行回退自己的测试，以后不要再这样做了", "感謝您自行回退自己的測試，以後不要再這樣做了"),
            summary: window.wgULS("注意：回退个人的测试", "注意：回退個人的測試")
          },
          "uw-substub": {
            label: window.wgULS("创建小小作品", "建立小小作品"),
            summary: window.wgULS("警告：创建小小作品", "警告：建立小小作品")
          },
          "uw-talkinarticle": {
            label: window.wgULS("在条目页中留下意见", "在條目頁中留下意見"),
            summary: window.wgULS("注意：在条目页中留下意见", "注意：在條目頁中留下意見")
          },
          "uw-unsigned": {
            label: window.wgULS("没有在讨论页上签名", "沒有在討論頁上簽名"),
            summary: window.wgULS("注意：没有在讨论页上签名", "注意：沒有在討論頁上簽名")
          },
          "uw-wrongcsd": {
            label: window.wgULS("快速删除理由不当", "快速刪除理由不當"),
            summary: window.wgULS("注意：快速删除理由不当", "注意：快速刪除理由不當")
          },
          "uw-wrongsummary": {
            label: window.wgULS("在编辑摘要制造不适当的内容", "在編輯摘要製造不適當的內容"),
            summary: window.wgULS("警告：在编辑摘要制造不适当的内容", "警告：在編輯摘要製造不適當的內容")
          }
        },
        singlewarn: {
          "uw-3rr": {
            label: window.wgULS("用户潜在违反回退不过三原则的可能性", "用戶潛在違反回退不過三原則的可能性"),
            summary: window.wgULS("警告：用户潜在违反回退不过三原则的可能性", "警告：用戶潛在違反回退不過三原則的可能性")
          },
          "uw-attack": {
            label: window.wgULS("人身攻击", "人身攻擊"),
            summary: window.wgULS("警告：人身攻击", "警告：人身攻擊"),
            suppressArticleInSummary: true
          },
          "uw-coi": {
            label: window.wgULS("利益冲突", "利益衝突"),
            summary: window.wgULS("注意：利益冲突", "注意：利益衝突")
          },
          "uw-fakesource": {
            label: window.wgULS("虚构数据源或引文", "虛構資料來源或引文"),
            summary: window.wgULS("警告：虚构数据源或引文", "警告：虛構資料來源或引文")
          },
          "uw-pinfo": {
            label: window.wgULS("张贴他人隐私", "張貼他人隱私"),
            summary: window.wgULS("警告：张贴他人隐私", "警告：張貼他人隱私")
          },
          "uw-illegalavatar": {
            label: window.wgULS("头像违规", "頭像違規"),
            summary: window.wgULS("您近期上传的头像违规", "您近期上傳的頭像違規")
          }
        }
      };
      Twinkle.warn.talkpageObj = null;
      Twinkle.warn.callbacks = {
        getWarningWikitext: (templateName, article, reason, isCustom, noSign) => {
          let text = "{{".concat("subst:", templateName);
          if (article) {
            text += "|1=".concat(article);
          }
          if (reason) {
            text += "|2=".concat(reason);
          }
          text += "|subst=".concat("subst:");
          if (!noSign) {
            text += "|sig=~~".concat("~~");
          }
          text += "}}";
          return text;
        },
        showPreview: (params, previewBox, templatename) => {
          templatename || (templatename = params.sub_group);
          const linkedarticle = params.article;
          const templatetext = Twinkle.warn.callbacks.getWarningWikitext(templatename, linkedarticle, params.reason, params.main_group === "custom");
          if (previewer) {
            previewer.closePreview();
          }
          previewer = new Morebits.wiki.preview(previewBox);
          previewer.beginRender(templatetext, "User_talk:".concat(relevantUserName));
        },
        // Just a pass-through unless the autolevel option was selected
        preview: (params, previewBox) => {
          if (params.main_group === "autolevel") {
            const usertalk_page = new Morebits.wiki.page("User_talk:".concat(relevantUserName), window.wgULS("加载上次警告", "載入上次警告"));
            usertalk_page.setFollowRedirect(true, false);
            usertalk_page.load((pageobj) => {
              Twinkle.warn.talkpageObj = pageobj;
              const wikitext = pageobj.getPageText();
              const [latest] = Twinkle.warn.callbacks.dateProcessing(wikitext);
              const parsed = Twinkle.warn.callbacks.autolevelParse(wikitext, params, latest);
              if (parsed) {
                Twinkle.warn.callbacks.showPreview(params, previewBox, parsed.template);
              }
            });
          } else {
            Twinkle.warn.callbacks.showPreview(params, previewBox);
          }
        },
        /**
         * Used in the main and autolevel loops to determine when to warn
         * about excessively recent, stale, or identical warnings.
         *
         * @param {string} wikitext  The text of a user's talk page, from getPageText()
         * @returns {Object[]} - Array of objects: latest contains most recent
         * warning and date; history lists all prior warnings
         */
        dateProcessing: (wikitext) => {
          const history_re = /<!--\s?Template:([uU]w-.*?)\s?-->.*?(\d{4})年(\d{1,2})月(\d{1,2})日 \([日一二三四五六]\) (\d{1,2}):(\d{1,2}) \(CST\)/g;
          const history = {};
          const latest = {
            date: new Morebits.date(0),
            type: ""
          };
          let current;
          while ((current = history_re.exec(wikitext)) !== null) {
            const [, template] = current;
            const current_date = new Morebits.date("".concat(current[2], "-").concat(current[3], "-").concat(current[4], " ").concat(current[5], ":").concat(current[6], " (CST)"));
            if (!(template in history) || history[template].isBefore(current_date)) {
              history[template] = current_date;
            }
            if (!latest.date.isAfter(current_date)) {
              latest.date = current_date;
              latest.type = template;
            }
          }
          return [latest, history];
        },
        /**
         * Main loop for deciding what the level should increment to. Most of
         * this is really just error catching and updating the subsequent data.
         * May produce up to two notices in a twinkle-warn-autolevel-messages div
         *
         * @param {string} wikitext  The text of a user's talk page, from getPageText() (required)
         * @param {Object} params  Params object: sub_group is the template (required);
         * article is the user-provided article (form.article) used to link ARV on recent level2 warnings;
         * messageData is only necessary if getting the full template, as it's
         * used to ensure a valid template of that level exists
         * @param {Object} latest  First element of the array returned from
         * dateProcessing. Provided here rather than processed within to avoid
         * repeated call to dateProcessing
         * @param {(Date|Morebits.date)} date  Date from which staleness is determined
         * @param {Morebits.status} statelem  Status element, only used for handling error in final execution
         *
         * @returns {Array} - Array that contains the full template and just the warning level
         */
        autolevelParseWikitext: (wikitext, params, latest, date, statelem) => {
          const parsed = Twinkle.warn.callbacks.autolevelParse(wikitext, params, latest, date, statelem);
          if (parsed) {
            return [parsed.template, parsed.level];
          }
        },
        /**
         * Data-oriented version of autolevelParseWikitext. Returns an object
         * describing the resolved level/template and, when no status element
         * is provided, the notice data to be rendered by the Vue dialog.
         *
         * @param wikitext
         * @param params
         * @param latest
         * @param date
         * @param statelem
         */
        autolevelParse: (wikitext, params, latest, date, statelem) => {
          let noticeData = null;
          let level;
          if (/\d?$/.test(latest.type)) {
            level = Number.parseInt(latest.type.replace(/.*(\d)?$/, "$1"), 10);
          } else if (latest.type) {
            level = 1;
          }
          if (Number.isNaN(level)) {
            level = 1;
          } else if (level > 2 || level < 1) {
            const message = window.wgULS("无法解析上次的警告层级，请手动选择一个警告层级。", "無法解析上次的警告層級，請手動選擇一個警告層級。");
            if (statelem) {
              statelem.error(message);
            } else {
              void mw.notify(message, {
                type: "warn",
                tag: "twinklewarn"
              });
            }
            return;
          } else {
            date || (date = /* @__PURE__ */ new Date());
            const autoTimeout = new Morebits.date(latest.date.getTime()).add(Number.parseInt(Twinkle.getPref("autolevelStaleDays"), 10), "day");
            if (autoTimeout.isAfter(date)) {
              if (level === 2) {
                level = 2;
                if (statelem) {
                } else {
                  noticeData = {
                    level,
                    latestType: latest.type,
                    showArv: true,
                    username: relevantUserName
                  };
                }
              } else {
                level += 1;
              }
            } else {
              level = 1;
            }
          }
          let template = params.sub_group.replace(/(.*)\d$/, "$1");
          if (params.messageData && !params.messageData["level".concat(level)]) {
            template = "uw-generic";
          }
          template += level;
          if (!statelem) {
            const groups = Twinkle.warn.messages.levels.map((levelGroup) => {
              const entries = [];
              const createLevelEntries = (contents, val) => {
                for (var _i4 = 0, _Object$entries2 = Object.entries(contents); _i4 < _Object$entries2.length; _i4++) {
                  const [itemKey, itemProperties] = _Object$entries2[_i4];
                  if (!!val && !itemProperties[val]) {
                    continue;
                  }
                  const key = typeof itemKey === "string" ? itemKey : itemProperties.value;
                  const subTemplate = key + val;
                  entries.push({
                    value: subTemplate,
                    label: "{{".concat(subTemplate, "}}: ").concat(val ? itemProperties[val].label : itemProperties.label),
                    messageData: itemProperties
                  });
                }
              };
              createLevelEntries(levelGroup.list, "level".concat(level));
              return {
                key: levelGroup.category,
                entries
              };
            });
            return {
              level,
              template,
              notice: {
                level,
                latestType: latest.type,
                showArv: noticeData ? noticeData.showArv : false,
                username: relevantUserName,
                groups
              }
            };
          }
          return {
            level,
            template,
            notice: null
          };
        },
        main: (pageobj) => {
          const text = pageobj.getPageText();
          const statelem = pageobj.getStatusElement();
          const params = pageobj.getCallbackParameters();
          let {
            messageData
          } = params;
          const warningHistory = Twinkle.warn.callbacks.dateProcessing(text);
          const [latest, history] = warningHistory;
          const now = new Morebits.date(pageobj.getLoadTime());
          Twinkle.warn.talkpageObj = pageobj;
          if (params.main_group === "autolevel") {
            const parsed = Twinkle.warn.callbacks.autolevelParse(text, params, latest, now, statelem);
            if (!parsed) {
              return;
            }
            if (params.sub_group !== parsed.template && !confirm(window.wgULS("将发送给用户{{", "將發送給使用者{{") + parsed.template + window.wgULS("}}模板，好吗？", "}}模板，好嗎？"))) {
              statelem.error(window.wgULS("用户取消", "使用者取消"));
              return;
            }
            params.sub_group = parsed.template;
            messageData = params.messageData["level".concat(parsed.level)];
          } else if (params.sub_group in history && new Morebits.date(history[params.sub_group]).add(1, "day").isAfter(now) && !confirm(window.wgULS("近24小时内一个同样的 ", "近24小時內一個同樣的 ") + params.sub_group + window.wgULS(" 模板已被发出。\n是否继续？", " 模板已被發出。\n是否繼續？"))) {
            statelem.error(window.wgULS("用户取消", "使用者取消"));
            return;
          }
          latest.date.add(1, "minute");
          if (latest.date.isAfter(now) && !confirm(window.wgULS("近1分钟内 ", "近1分鐘內 ") + latest.type + window.wgULS(" 模板已被发出。\n是否继续？", " 模板已被發出。\n是否繼續？"))) {
            statelem.error(window.wgULS("用户取消", "使用者取消"));
            return;
          }
          const customProcess = (template) => {
            [template] = template.split("|");
            let prefix;
            switch (template.slice(-1)) {
              case "1":
                prefix = "注意";
                break;
              case "2":
                prefix = "警告";
                break;
              // falls through
              default:
                prefix = "提醒";
                break;
            }
            return "".concat(prefix, "：").concat(Morebits.string.toUpperCaseFirstChar(messageData.label));
          };
          let summary;
          if (params.main_group === "custom") {
            summary = customProcess(params.sub_group);
          } else {
            if (params.main_group === "kitchensink" && !/^D+$/.test(params.sub_group)) {
              let sub = params.sub_group.slice(-1);
              if (sub === "m") {
                sub = params.sub_group.slice(-3);
              }
              if (/\d/.test(sub)) {
                params.main_group = "level".concat(sub);
              }
            }
            summary = messageData.summary || messageData[params.main_group] && messageData[params.main_group].summary;
            summary || (summary = customProcess(params.sub_group));
            if (messageData.suppressArticleInSummary !== true && params.article) {
              if (params.sub_group === "uw-aiv") {
                summary += "（".concat(window.wgULS("对于", "對於"), "[[User:").concat(params.article, "]]）");
              } else if (params.sub_group === "uw-bite") {
                summary += "，".concat(window.wgULS("于", "於"), "[[User talk:").concat(params.article, "]]");
              } else {
                summary += "".concat(window.wgULS("，于[[", "，於[[") + params.article, "]]");
              }
            }
          }
          pageobj.setEditSummary(summary);
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setWatchlist(Twinkle.getPref("watchWarnings"));
          const warningText = Twinkle.warn.callbacks.getWarningWikitext(params.sub_group, params.article, params.reason, params.main_group === "custom");
          let sectionExists = false;
          let sectionNumber = 0;
          if (!messageData.heading && text.length) {
            const sections = text.match(/^(==*).+\1/gm);
            if (sections && sections.length !== 0) {
              const dateHeaderRegex = now.monthHeaderRegex();
              sectionNumber = 0;
              sectionExists = sections.reverse().some((sec, idx) => {
                return /^(==)[^=].+\1/m.test(sec) && dateHeaderRegex.test(sec) && typeof (sectionNumber = sections.length - 1 - idx) === "number";
              });
            }
          }
          if (sectionExists) {
            pageobj.setPageSection(sectionNumber + 1);
            pageobj.setAppendText("\n\n".concat(warningText));
            pageobj.append();
          } else {
            if (messageData.heading) {
              pageobj.setNewSectionTitle(messageData.heading);
            } else {
              Morebits.status.info(window.wgULS("信息", "資訊"), window.wgULS("未找到当月的二级标题，将创建新的", "未找到當月的二級標題，將建立新的"));
              pageobj.setNewSectionTitle(now.monthHeader(0));
            }
            pageobj.setNewSectionText(warningText);
            pageobj.newSection();
          }
        }
      };
      Twinkle.warn.callback.evaluate = (params, statusContainer, restore) => {
        const userTalkPage = "User_talk:".concat(relevantUserName);
        if (params.article) {
          if (/https?:\/\//.test(params.article)) {
            void mw.notify(window.wgULS("“页面链接”不能使用网址。", "「頁面連結」不能使用網址。"), {
              type: "warn",
              tag: "warn"
            });
            if (restore) {
              restore();
            }
            return;
          }
          try {
            const article = new mw.Title(params.article);
            params.article = article.getPrefixedText();
            if (article.getFragment()) {
              params.article += "#".concat(article.getFragment());
            }
          } catch {
            alert(window.wgULS("“页面链接”不合法，仅能输入一个页面名称，勿使用网址、[[ ]]，可使用Special:Diff。", "「頁面連結」不合法，僅能輸入一個頁面名稱，勿使用網址、[[ ]]，可使用Special:Diff。"));
            if (restore) {
              restore();
            }
            return;
          }
        }
        if (params.messageData === void 0) {
          void mw.notify(window.wgULS("请选择警告模板。", "請選擇警告模板。"), {
            type: "warn",
            tag: "warn"
          });
          if (restore) {
            restore();
          }
          return;
        }
        Morebits.status.init(statusContainer);
        Morebits.wiki.actionCompleted.redirect = userTalkPage;
        Morebits.wiki.actionCompleted.notice = window.wgULS("警告完成，将在几秒后刷新", "警告完成，將在幾秒後重新整理");
        const ysarchives_page = new Morebits.wiki.page(userTalkPage, window.wgULS("用户讨论页修改", "使用者討論頁修改"));
        ysarchives_page.setCallbackParameters(params);
        ysarchives_page.setFollowRedirect(true, false);
        ysarchives_page.load(Twinkle.warn.callbacks.main);
      };
      Twinkle.addInitCallback(Twinkle.warn, "warn");
    })();
  }
});
//! src/Twinkle/modules/utc8.ts
var UTC8_OFFSET_MINUTES;
var beijingCompactToISO;
var beijingDateToISO;
var normalizeExpiry;
var init_utc8 = __esm({
  "src/Twinkle/modules/utc8.ts"() {
    "use strict";
    UTC8_OFFSET_MINUTES = 8 * 60;
    beijingCompactToISO = (input) => {
      const match = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(input.trim());
      if (!match) {
        return input;
      }
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const hour = Number(match[4]);
      const minute = Number(match[5]);
      const utcMillis = Date.UTC(year, month - 1, day, hour, minute) - UTC8_OFFSET_MINUTES * 6e4;
      const date = new Date(utcMillis);
      if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
        return input;
      }
      return date.toISOString();
    };
    beijingDateToISO = (input) => {
      const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(input.trim());
      if (!match) {
        return input;
      }
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const utcMillis = Date.UTC(year, month - 1, day) - UTC8_OFFSET_MINUTES * 6e4;
      return new Date(utcMillis).toISOString();
    };
    normalizeExpiry = (value) => {
      const trimmed = value.trim();
      return /^\d{12}$/.test(trimmed) ? beijingCompactToISO(trimmed) : value;
    };
  }
});
var import_vue15;
var import_codex5;
var import_vue16;
var TwBlockDialog_default;
var init_TwBlockDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBlockDialog.vue?type=script"() {
    import_vue15 = require("vue");
    import_codex5 = require("@wikimedia/codex");
    import_vue16 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwBlockDialog_default = /* @__PURE__ */ (0, import_vue15.defineComponent)({
      __name: "TwBlockDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        showBlock: {
          type: Boolean,
          required: true
        },
        showTemplate: {
          type: Boolean,
          required: true
        },
        showTag: {
          type: Boolean,
          required: true
        },
        showProtect: {
          type: Boolean,
          required: true
        },
        showUnblock: {
          type: Boolean,
          required: true
        },
        initialBlock: {
          type: Boolean,
          required: true
        },
        initialTemplate: {
          type: Boolean,
          required: true
        },
        initialPartial: {
          type: Boolean,
          required: true
        },
        initialUnblock: {
          type: Boolean,
          required: true
        },
        sixtyFourAvailable: {
          type: Boolean,
          required: true
        },
        initialBlock64: {
          type: Boolean,
          required: true
        },
        presetGroups: {
          type: Array,
          required: true
        },
        templateGroups: {
          type: Array,
          required: true
        },
        presetsInfo: {
          type: Object,
          required: true
        },
        expiryPresetOptions: {
          type: Array,
          required: true
        },
        namespaces: {
          type: Array,
          required: true
        },
        isRegistered: {
          type: Boolean,
          required: true
        },
        userIsBot: {
          type: Boolean,
          required: true
        },
        notices: {
          type: Object,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "preview", "block64Changed", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue16.ref)(true);
        const submitting = (0, import_vue16.ref)(false);
        const actiontype = (0, import_vue16.ref)([]);
        const block64 = (0, import_vue16.ref)(props.initialBlock64);
        const preset = (0, import_vue16.ref)("");
        const expiryPreset = (0, import_vue16.ref)("custom");
        const expiry = (0, import_vue16.ref)("");
        const pagerestrictionsInput = (0, import_vue16.ref)("");
        const namespacerestrictions = (0, import_vue16.ref)([]);
        const nocreate = (0, import_vue16.ref)(false);
        const noemail = (0, import_vue16.ref)(false);
        const disabletalk = (0, import_vue16.ref)(false);
        const autoblock = (0, import_vue16.ref)(false);
        const hardblock = (0, import_vue16.ref)(false);
        const watchuser = (0, import_vue16.ref)(false);
        const closevip = (0, import_vue16.ref)(true);
        const reason = (0, import_vue16.ref)("");
        const template = (0, import_vue16.ref)("");
        const article = (0, import_vue16.ref)("");
        const area = (0, import_vue16.ref)("");
        const templateExpiry = (0, import_vue16.ref)("");
        const blockReason = (0, import_vue16.ref)("");
        const blankDuration = (0, import_vue16.ref)(false);
        const notalk = (0, import_vue16.ref)(false);
        const noemailTemplate = (0, import_vue16.ref)(false);
        const nocreateTemplate = (0, import_vue16.ref)(false);
        const tag = (0, import_vue16.ref)([]);
        const sppUsername = (0, import_vue16.ref)("");
        const sppType = (0, import_vue16.ref)("blocked");
        const sppEvidence = (0, import_vue16.ref)("");
        const spmChecked = (0, import_vue16.ref)(false);
        const spmEvidence = (0, import_vue16.ref)("");
        const unblockReason = (0, import_vue16.ref)("");
        const previewBox = (0, import_vue16.ref)(null);
        const statusRef = (0, import_vue16.ref)(null);
        actiontype.value = [...props.initialBlock ? ["block"] : [], ...props.initialTemplate ? ["template"] : [], ...props.initialPartial ? ["partial"] : [], ...props.initialUnblock ? ["unblock"] : []];
        const toBlock = (0, import_vue16.computed)(() => actiontype.value.includes("block"));
        const toTemplate = (0, import_vue16.computed)(() => actiontype.value.includes("template"));
        const toPartial = (0, import_vue16.computed)(() => actiontype.value.includes("partial"));
        const toTag = (0, import_vue16.computed)(() => actiontype.value.includes("tag"));
        const toUnblock = (0, import_vue16.computed)(() => actiontype.value.includes("unblock"));
        const partialDisabled = (0, import_vue16.computed)(() => !toBlock.value && !toTemplate.value);
        const toggleAction = (value, modelValue) => {
          let next;
          if (Array.isArray(modelValue)) {
            next = modelValue.filter((item) => typeof item === "string");
          } else if (modelValue) {
            next = [...actiontype.value, value];
          } else {
            next = actiontype.value.filter((item) => item !== value);
          }
          if (value === "unblock" && next.includes("unblock")) {
            next = ["unblock"];
          } else if (value !== "unblock" && next.includes("unblock")) {
            next = next.filter((item) => item !== "unblock");
          }
          actiontype.value = next;
        };
        const presetItems = (0, import_vue16.computed)(() => {
          const items = [];
          var _iterator10 = _createForOfIteratorHelper(props.presetGroups.entries()), _step10;
          try {
            for (_iterator10.s(); !(_step10 = _iterator10.n()).done; ) {
              const [groupIndex, group] = _step10.value;
              if (group.list.length === 0) {
                continue;
              }
              if (group.list.length > 0 && props.presetGroups.length > 1) {
                items.push({
                  value: "__group_".concat(groupIndex),
                  label: group.label,
                  disabled: true
                });
              }
              var _iterator11 = _createForOfIteratorHelper(group.list), _step11;
              try {
                for (_iterator11.s(); !(_step11 = _iterator11.n()).done; ) {
                  const item = _step11.value;
                  items.push({
                    value: item.value,
                    label: item.label,
                    disabled: item.disabled
                  });
                }
              } catch (err) {
                _iterator11.e(err);
              } finally {
                _iterator11.f();
              }
            }
          } catch (err) {
            _iterator10.e(err);
          } finally {
            _iterator10.f();
          }
          return items;
        });
        const templateItems = (0, import_vue16.computed)(() => {
          const items = [];
          var _iterator12 = _createForOfIteratorHelper(props.templateGroups.entries()), _step12;
          try {
            for (_iterator12.s(); !(_step12 = _iterator12.n()).done; ) {
              const [groupIndex, group] = _step12.value;
              if (group.list.length === 0) {
                continue;
              }
              if (props.templateGroups.length > 1) {
                items.push({
                  value: "__group_".concat(groupIndex),
                  label: group.label,
                  disabled: true
                });
              }
              var _iterator13 = _createForOfIteratorHelper(group.list), _step13;
              try {
                for (_iterator13.s(); !(_step13 = _iterator13.n()).done; ) {
                  const item = _step13.value;
                  items.push({
                    value: item.value,
                    label: item.label,
                    disabled: item.disabled
                  });
                }
              } catch (err) {
                _iterator13.e(err);
              } finally {
                _iterator13.f();
              }
            }
          } catch (err) {
            _iterator12.e(err);
          } finally {
            _iterator12.f();
          }
          return items;
        });
        const expiryPresetItems = (0, import_vue16.computed)(() => props.expiryPresetOptions.map((option) => ({
          value: option.value,
          label: option.label
        })));
        const seeAlsoOptions = [{
          value: uls("过滤器日志", "過濾器日誌"),
          label: uls("过滤器日志", "過濾器日誌")
        }, {
          value: uls("用户讨论页", "使用者討論頁"),
          label: uls("用户讨论页", "使用者討論頁")
        }, {
          value: uls("过去的封禁记录", "過去的封鎖記錄"),
          label: uls("过去的封禁记录", "過去的封鎖記錄")
        }];
        const seeAlsoValues = (0, import_vue16.ref)([]);
        const updateNamespaces = (value) => {
          namespacerestrictions.value = Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
        };
        const updateTag = (value) => {
          tag.value = Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
        };
        const toggleSeeAlso = (value, modelValue) => {
          let next;
          if (Array.isArray(modelValue)) {
            next = modelValue.filter((item) => typeof item === "string");
          } else if (modelValue) {
            next = [...seeAlsoValues.value, value];
          } else {
            next = seeAlsoValues.value.filter((item) => item !== value);
          }
          reason.value = reason.value.replace(new RegExp("(<!-- )(参见|參見)".concat(seeAlsoValues.value.join("、"), "( -->)")), "");
          seeAlsoValues.value = next;
          if (seeAlsoValues.value.length) {
            reason.value = "".concat(reason.value, "<!-- ").concat(uls("参见", "參見")).concat(seeAlsoValues.value.join("、"), " -->");
          }
        };
        const applyPreset = (key) => {
          if (!key) {
            return;
          }
          const data = props.presetsInfo[key];
          if (!data) {
            return;
          }
          if (!data["useInitialOptions"]) {
            var _data$expiry;
            let presetExpiry = String((_data$expiry = data["expiry"]) !== null && _data$expiry !== void 0 ? _data$expiry : "");
            if (Date.parse(presetExpiry)) {
              presetExpiry = new Date(presetExpiry).toUTCString();
              expiryPreset.value = "custom";
            } else {
              expiryPreset.value = presetExpiry || "custom";
            }
            expiry.value = presetExpiry;
          }
          const checkValue = (name) => {
            const value = data[name];
            return value === "" || !!value;
          };
          nocreate.value = checkValue("nocreate");
          noemail.value = checkValue("noemail");
          disabletalk.value = checkValue("disabletalk");
          hardblock.value = checkValue("hardblock");
          watchuser.value = checkValue("watchuser");
          if (props.userIsBot || /bot\b/i.test(mw.config.get("wgRelevantUserName") || "")) {
            autoblock.value = false;
          } else {
            autoblock.value = checkValue("autoblock");
          }
          if (data["prependReason"] && data["reason"]) {
            reason.value = "".concat(String(data["reason"]), "；").concat(reason.value);
          } else {
            var _data$reason;
            reason.value = String((_data$reason = data["reason"]) !== null && _data$reason !== void 0 ? _data$reason : "");
          }
          if (!data["useInitialOptions"]) {
            pagerestrictionsInput.value = "";
            namespacerestrictions.value = [];
          }
          const restrictions = data["restrictions"];
          if (restrictions !== null && restrictions !== void 0 && restrictions.pages && pagerestrictionsInput.value === "") {
            pagerestrictionsInput.value = restrictions.pages.map((pr) => pr.title).join("、");
          }
          if (restrictions !== null && restrictions !== void 0 && restrictions.namespaces) {
            namespacerestrictions.value = restrictions.namespaces.map(String);
          }
          const templateName = String(data["templateName"] || key);
          if (templateItems.value.some((item) => item.value === templateName)) {
            template.value = templateName;
          } else {
            template.value = key;
          }
          applyTemplate();
        };
        const applyTemplate = () => {
          var _props$presetsInfo$te;
          const settings = (_props$presetsInfo$te = props.presetsInfo[template.value]) !== null && _props$presetsInfo$te !== void 0 ? _props$presetsInfo$te : {};
          if (!toBlock.value) {
            if (settings["indefinite"] || settings["nonstandard"]) {
              templateExpiry.value = "infinity";
            } else if (templateExpiry.value === "infinity") {
              templateExpiry.value = "";
            }
          }
          if (settings["reasonParam"]) {
            var _props$presetsInfo$pr, _props$presetsInfo$pr2;
            blockReason.value = String((_props$presetsInfo$pr = (_props$presetsInfo$pr2 = props.presetsInfo[preset.value]) === null || _props$presetsInfo$pr2 === void 0 ? void 0 : _props$presetsInfo$pr2["reason"]) !== null && _props$presetsInfo$pr !== void 0 ? _props$presetsInfo$pr : "");
          } else {
            blockReason.value = "";
          }
        };
        const templateExpiryHidden = (0, import_vue16.computed)(() => {
          var _props$presetsInfo$te2;
          const settings = (_props$presetsInfo$te2 = props.presetsInfo[template.value]) !== null && _props$presetsInfo$te2 !== void 0 ? _props$presetsInfo$te2 : {};
          return !toBlock.value && (settings["indefinite"] || settings["nonstandard"]);
        });
        const blankDurationVisible = (0, import_vue16.computed)(() => {
          var _props$presetsInfo$te3;
          const settings = (_props$presetsInfo$te3 = props.presetsInfo[template.value]) !== null && _props$presetsInfo$te3 !== void 0 ? _props$presetsInfo$te3 : {};
          return !settings["indefinite"] && !settings["nonstandard"];
        });
        const notalkVisible = (0, import_vue16.computed)(() => {
          var _props$presetsInfo$te4;
          const settings = (_props$presetsInfo$te4 = props.presetsInfo[template.value]) !== null && _props$presetsInfo$te4 !== void 0 ? _props$presetsInfo$te4 : {};
          return !settings["nonstandard"];
        });
        const articleVisible = (0, import_vue16.computed)(() => {
          var _props$presetsInfo$te5;
          const settings = (_props$presetsInfo$te5 = props.presetsInfo[template.value]) !== null && _props$presetsInfo$te5 !== void 0 ? _props$presetsInfo$te5 : {};
          return !!settings["pageParam"];
        });
        const blockReasonVisible = (0, import_vue16.computed)(() => {
          var _props$presetsInfo$te6;
          const settings = (_props$presetsInfo$te6 = props.presetsInfo[template.value]) !== null && _props$presetsInfo$te6 !== void 0 ? _props$presetsInfo$te6 : {};
          return !!settings["reasonParam"];
        });
        const areaVisible = (0, import_vue16.computed)(() => toPartial.value && !toBlock.value);
        const expiryInputVisible = (0, import_vue16.computed)(() => expiryPreset.value === "custom");
        (0, import_vue16.watch)(expiryPreset, (value) => {
          if (value !== "custom") {
            expiry.value = value;
          }
        });
        (0, import_vue16.watch)(preset, (value) => {
          if (value && !value.startsWith("__group_")) {
            applyPreset(value);
          }
        });
        (0, import_vue16.watch)(template, (value) => {
          if (value && !value.startsWith("__group_")) {
            applyTemplate();
          }
        });
        (0, import_vue16.watch)(block64, (checked) => {
          emit("block64Changed", checked);
        });
        const primaryAction = (0, import_vue16.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const buildParams = () => ({
          actiontype: [...actiontype.value],
          preset: preset.value,
          expiry_preset: expiryPreset.value,
          expiry: expiry.value,
          pagerestrictions: pagerestrictionsInput.value,
          namespacerestrictions: [...namespacerestrictions.value],
          nocreate: nocreate.value,
          noemail: noemail.value,
          disabletalk: disabletalk.value,
          autoblock: autoblock.value,
          hardblock: hardblock.value,
          watchuser: watchuser.value,
          closevip: closevip.value,
          reason: reason.value,
          template: template.value,
          article: article.value,
          area: area.value,
          template_expiry: templateExpiry.value,
          block_reason: blockReason.value,
          blank_duration: blankDuration.value,
          notalk: notalk.value,
          noemail_template: noemailTemplate.value,
          nocreate_template: nocreateTemplate.value,
          tag: [...tag.value],
          sppUsername: sppUsername.value,
          sppType: sppType.value,
          sppEvidence: sppEvidence.value,
          spmChecked: spmChecked.value,
          spmEvidence: spmEvidence.value,
          unblock_reason: unblockReason.value,
          block64: block64.value
        });
        const onPreview = () => {
          emit("preview", buildParams(), previewBox.value);
        };
        const submit = () => {
          var _statusRef$value$getS3, _statusRef$value3;
          if (submitting.value) {
            return;
          }
          submitting.value = true;
          emit("submit", buildParams(), (_statusRef$value$getS3 = (_statusRef$value3 = statusRef.value) === null || _statusRef$value3 === void 0 ? void 0 : _statusRef$value3.getStatusRoot()) !== null && _statusRef$value$getS3 !== void 0 ? _statusRef$value$getS3 : null, () => {
            submitting.value = false;
          });
        };
        (0, import_vue16.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const tagLabels = {
          "Blocked user": "{{Blocked user}}：".concat(uls("一般永久封禁", "一般永久封鎖")),
          Sockpuppet: "{{Sockpuppet}}：".concat(uls("傀儡账号", "傀儡賬號")),
          Sockpuppeteer: "{{Sockpuppeteer|blocked}}：".concat(uls("傀儡主账号", "傀儡主賬號"))
        };
        const __returned__ = {
          props,
          emit,
          open,
          submitting,
          actiontype,
          block64,
          preset,
          expiryPreset,
          expiry,
          pagerestrictionsInput,
          namespacerestrictions,
          nocreate,
          noemail,
          disabletalk,
          autoblock,
          hardblock,
          watchuser,
          closevip,
          reason,
          template,
          article,
          area,
          templateExpiry,
          blockReason,
          blankDuration,
          notalk,
          noemailTemplate,
          nocreateTemplate,
          tag,
          sppUsername,
          sppType,
          sppEvidence,
          spmChecked,
          spmEvidence,
          unblockReason,
          previewBox,
          statusRef,
          toBlock,
          toTemplate,
          toPartial,
          toTag,
          toUnblock,
          partialDisabled,
          toggleAction,
          presetItems,
          templateItems,
          expiryPresetItems,
          seeAlsoOptions,
          seeAlsoValues,
          updateNamespaces,
          updateTag,
          toggleSeeAlso,
          applyPreset,
          applyTemplate,
          templateExpiryHidden,
          blankDurationVisible,
          notalkVisible,
          articleVisible,
          blockReasonVisible,
          areaVisible,
          expiryInputVisible,
          primaryAction,
          buildParams,
          onPreview,
          submit,
          tagLabels,
          get CdxButton() {
            return import_codex5.CdxButton;
          },
          get CdxCheckbox() {
            return import_codex5.CdxCheckbox;
          },
          get CdxField() {
            return import_codex5.CdxField;
          },
          get CdxSelect() {
            return import_codex5.CdxSelect;
          },
          get CdxTextArea() {
            return import_codex5.CdxTextArea;
          },
          get CdxTextInput() {
            return import_codex5.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwBlockDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBlockDialog.vue?type=style&index=0"() {
  }
});
function render5(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[34] || (_cache[34] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxField"], {
      "is-fieldset": ""
    }, {
      label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
        (0, import_vue17.toDisplayString)($setup.uls("操作类型", "操作類別")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue17.withCtx)(() => [$props.showBlock ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
        key: 0,
        "model-value": $setup.actiontype,
        "input-value": "block",
        name: "twinkleblock-actiontype",
        disabled: $setup.submitting,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.toggleAction("block", $event))
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("封禁用户", "封鎖使用者")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["model-value", "disabled"])) : (0, import_vue17.createCommentVNode)("v-if", true), $props.showBlock ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
        key: 1,
        "model-value": $setup.actiontype,
        "input-value": "partial",
        name: "twinkleblock-actiontype",
        disabled: $setup.submitting || $setup.partialDisabled,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.toggleAction("partial", $event))
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("部分封禁", "部分封鎖")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["model-value", "disabled"])) : (0, import_vue17.createCommentVNode)("v-if", true), $props.showTemplate ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
        key: 2,
        "model-value": $setup.actiontype,
        "input-value": "template",
        name: "twinkleblock-actiontype",
        disabled: $setup.submitting,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.toggleAction("template", $event))
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("加入封禁模板到用户讨论页", "加入封鎖模板到使用者討論頁")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["model-value", "disabled"])) : (0, import_vue17.createCommentVNode)("v-if", true), $props.showTag ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
        key: 3,
        "model-value": $setup.actiontype,
        "input-value": "tag",
        name: "twinkleblock-actiontype",
        disabled: $setup.submitting,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.toggleAction("tag", $event))
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("标记用户页", "標記使用者頁面")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["model-value", "disabled"])) : (0, import_vue17.createCommentVNode)("v-if", true), $props.showProtect ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
        key: 4,
        "model-value": $setup.actiontype,
        "input-value": "protect",
        name: "twinkleblock-actiontype",
        disabled: $setup.submitting,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.toggleAction("protect", $event))
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("保护用户页", "保護使用者頁面")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["model-value", "disabled"])) : (0, import_vue17.createCommentVNode)("v-if", true), $props.showUnblock ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
        key: 5,
        "model-value": $setup.actiontype,
        "input-value": "unblock",
        name: "twinkleblock-actiontype",
        disabled: $setup.submitting,
        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.toggleAction("unblock", $event))
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("解除封禁用户", "解除封鎖使用者")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["model-value", "disabled"])) : (0, import_vue17.createCommentVNode)("v-if", true)]),
      _: 1
      /* STABLE */
    }), $props.sixtyFourAvailable ? ((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)(
      import_vue17.Fragment,
      {
        key: 0
      },
      [(0, import_vue17.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.block64,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.block64 = $event),
        disabled: $setup.submitting
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("改成封禁/64", "改成封鎖/64")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled"]), (0, import_vue17.createElementVNode)(
        "div",
        _hoisted_15,
        (0, import_vue17.toDisplayString)($setup.uls("直接封禁/64段有益无害。", "直接封鎖/64段有益無害。")),
        1
        /* TEXT */
      )],
      64
      /* STABLE_FRAGMENT */
    )) : (0, import_vue17.createCommentVNode)("v-if", true), $setup.toBlock ? ((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)(
      import_vue17.Fragment,
      {
        key: 1
      },
      [(0, import_vue17.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("选择默认：", "選擇預設：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxSelect"], {
          selected: $setup.preset,
          "onUpdate:selected": _cache[7] || (_cache[7] = ($event) => $setup.preset = $event),
          "menu-items": $setup.presetItems,
          disabled: $setup.submitting
        }, null, 8, ["selected", "menu-items", "disabled"])]),
        _: 1
        /* STABLE */
      }), $props.notices.currentBlock ? ((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)("div", _hoisted_25, [(0, import_vue17.createElementVNode)(
        "b",
        null,
        (0, import_vue17.toDisplayString)($props.notices.currentBlock),
        1
        /* TEXT */
      ), $props.notices.currentInfo ? ((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)(
        "span",
        _hoisted_34,
        (0, import_vue17.toDisplayString)($props.notices.currentInfo),
        1
        /* TEXT */
      )) : (0, import_vue17.createCommentVNode)("v-if", true)])) : (0, import_vue17.createCommentVNode)("v-if", true), $props.notices.blockLog ? ((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)("div", _hoisted_43, [(0, import_vue17.createTextVNode)(
        (0, import_vue17.toDisplayString)($props.notices.blockLog) + " ",
        1
        /* TEXT */
      ), (0, import_vue17.createElementVNode)("a", {
        href: $props.notices.blockLogLink,
        target: "_blank",
        rel: "noopener noreferrer"
      }, (0, import_vue17.toDisplayString)($setup.uls("封禁日志", "封鎖日誌")), 9, _hoisted_5)])) : (0, import_vue17.createCommentVNode)("v-if", true), (0, import_vue17.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("过期时间：", "過期時間：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxSelect"], {
          selected: $setup.expiryPreset,
          "onUpdate:selected": _cache[8] || (_cache[8] = ($event) => $setup.expiryPreset = $event),
          "menu-items": $setup.expiryPresetItems,
          disabled: $setup.submitting
        }, null, 8, ["selected", "menu-items", "disabled"])]),
        _: 1
        /* STABLE */
      }), $setup.expiryInputVisible ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxField"], {
        key: 2
      }, {
        label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("自定义过期时间", "自訂過期時間")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.expiry,
          "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.expiry = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue17.createCommentVNode)("v-if", true), $setup.toPartial ? ((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)(
        import_vue17.Fragment,
        {
          key: 3
        },
        [(0, import_vue17.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("页面封禁", "頁面封鎖")),
            1
            /* TEXT */
          )]),
          description: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("最多10个页面，用顿号或逗号分隔。", "最多10個頁面，用頓號或逗號分隔。")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextInput"], {
            modelValue: $setup.pagerestrictionsInput,
            "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.pagerestrictionsInput = $event),
            placeholder: $setup.uls("输入要阻止用户编辑的页面", "輸入要阻止使用者編輯的頁面"),
            disabled: $setup.submitting
          }, null, 8, ["modelValue", "placeholder", "disabled"])]),
          _: 1
          /* STABLE */
        }), (0, import_vue17.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("命名空间封禁", "命名空間封鎖")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue17.withCtx)(() => [((0, import_vue17.openBlock)(true), (0, import_vue17.createElementBlock)(
            import_vue17.Fragment,
            null,
            (0, import_vue17.renderList)($props.namespaces, (ns) => {
              return (0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
                key: ns.value,
                "model-value": $setup.namespacerestrictions,
                "input-value": String(ns.value),
                name: "twinkleblock-namespaces",
                disabled: $setup.submitting,
                "onUpdate:modelValue": $setup.updateNamespaces
              }, {
                default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
                  (0, import_vue17.toDisplayString)(ns.label),
                  1
                  /* TEXT */
                )]),
                _: 2
                /* DYNAMIC */
              }, 1032, ["model-value", "input-value", "disabled"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))]),
          _: 1
          /* STABLE */
        })],
        64
        /* STABLE_FRAGMENT */
      )) : (0, import_vue17.createCommentVNode)("v-if", true), (0, import_vue17.createVNode)($setup["CdxField"], {
        "is-fieldset": ""
      }, {
        label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("封禁选项", "封鎖選項")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxCheckbox"], {
          modelValue: $setup.nocreate,
          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => $setup.nocreate = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("禁止创建账号", "禁止建立賬號")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"]), (0, import_vue17.createVNode)($setup["CdxCheckbox"], {
          modelValue: $setup.noemail,
          "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => $setup.noemail = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("电子邮件停用", "電子郵件停用")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"]), (0, import_vue17.createVNode)($setup["CdxCheckbox"], {
          modelValue: $setup.disabletalk,
          "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => $setup.disabletalk = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("不能编辑自己的讨论页", "不能編輯自己的討論頁")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"]), $props.isRegistered ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
          key: 0,
          modelValue: $setup.autoblock,
          "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => $setup.autoblock = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("自动封禁", "自動封鎖")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"])) : ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
          key: 1,
          modelValue: $setup.hardblock,
          "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => $setup.hardblock = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("阻止登录用户使用该IP地址编辑", "阻止登入使用者使用該IP位址編輯")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"])), (0, import_vue17.createVNode)($setup["CdxCheckbox"], {
          modelValue: $setup.watchuser,
          "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => $setup.watchuser = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("监视该用户的用户页和讨论页", "監視該使用者的使用者頁面和討論頁")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"]), (0, import_vue17.createVNode)($setup["CdxCheckbox"], {
          modelValue: $setup.closevip,
          "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => $setup.closevip = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("标记当前的破坏中的请求", "標記當前的破壞中的請求")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      }), (0, import_vue17.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("理由（用于封禁日志）：", "理由（用於封鎖日誌）：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.reason,
          "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => $setup.reason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      }), (0, import_vue17.createVNode)($setup["CdxField"], {
        "is-fieldset": ""
      }, {
        label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("参见：", "參見：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue17.withCtx)(() => [((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)(
          import_vue17.Fragment,
          null,
          (0, import_vue17.renderList)($setup.seeAlsoOptions, (option) => {
            return (0, import_vue17.createVNode)($setup["CdxCheckbox"], {
              key: option.value,
              "model-value": $setup.seeAlsoValues,
              "input-value": option.value,
              name: "twinkleblock-seealso",
              disabled: $setup.submitting,
              "onUpdate:modelValue": ($event) => $setup.toggleSeeAlso(option.value, $event)
            }, {
              default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
                (0, import_vue17.toDisplayString)(option.label),
                1
                /* TEXT */
              )]),
              _: 2
              /* DYNAMIC */
            }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))]),
        _: 1
        /* STABLE */
      })],
      64
      /* STABLE_FRAGMENT */
    )) : (0, import_vue17.createCommentVNode)("v-if", true), $setup.toTemplate ? ((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)(
      import_vue17.Fragment,
      {
        key: 2
      },
      [(0, import_vue17.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("选择讨论页模板：", "選擇討論頁模板：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxSelect"], {
          selected: $setup.template,
          "onUpdate:selected": _cache[19] || (_cache[19] = ($event) => $setup.template = $event),
          "menu-items": $setup.templateItems,
          disabled: $setup.submitting
        }, null, 8, ["selected", "menu-items", "disabled"])]),
        _: 1
        /* STABLE */
      }), $setup.articleVisible ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxField"], {
        key: 0
      }, {
        label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("链接页面", "連結頁面")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.article,
          "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => $setup.article = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue17.createCommentVNode)("v-if", true), $setup.areaVisible ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxField"], {
        key: 1
      }, {
        label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("封禁范围", "封鎖範圍")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.area,
          "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => $setup.area = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue17.createCommentVNode)("v-if", true), !$setup.toBlock && !$setup.templateExpiryHidden ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxField"], {
        key: 2
      }, {
        label: (0, import_vue17.withCtx)(() => [..._cache[35] || (_cache[35] = [(0, import_vue17.createTextVNode)(
          "封禁期限：",
          -1
          /* CACHED */
        )])]),
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.templateExpiry,
          "onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => $setup.templateExpiry = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue17.createCommentVNode)("v-if", true), $setup.blockReasonVisible ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxField"], {
        key: 3
      }, {
        label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("“由于……您已被封禁”", "「由於……您已被封鎖」")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.blockReason,
          "onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => $setup.blockReason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue17.createCommentVNode)("v-if", true), $setup.toBlock && $setup.blankDurationVisible ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
        key: 4,
        modelValue: $setup.blankDuration,
        "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => $setup.blankDuration = $event),
        disabled: $setup.submitting
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("不在模板中包含封禁期限", "不在模板中包含封鎖期限")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled"])) : (0, import_vue17.createCommentVNode)("v-if", true), !$setup.toBlock ? ((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)(
        import_vue17.Fragment,
        {
          key: 5
        },
        [$setup.notalkVisible ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
          key: 0,
          modelValue: $setup.notalk,
          "onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => $setup.notalk = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("不能编辑自己的讨论页", "不能編輯自己的討論頁")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"])) : (0, import_vue17.createCommentVNode)("v-if", true), $setup.toPartial ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
          key: 1,
          modelValue: $setup.noemailTemplate,
          "onUpdate:modelValue": _cache[26] || (_cache[26] = ($event) => $setup.noemailTemplate = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("不能发送电子邮件", "不能傳送電子郵件")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"])) : (0, import_vue17.createCommentVNode)("v-if", true), $setup.toPartial ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxCheckbox"], {
          key: 2,
          modelValue: $setup.nocreateTemplate,
          "onUpdate:modelValue": _cache[27] || (_cache[27] = ($event) => $setup.nocreateTemplate = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("不能创建账号", "不能建立賬號")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"])) : (0, import_vue17.createCommentVNode)("v-if", true)],
        64
        /* STABLE_FRAGMENT */
      )) : (0, import_vue17.createCommentVNode)("v-if", true), (0, import_vue17.createVNode)($setup["CdxButton"], {
        disabled: $setup.submitting,
        weight: "quiet",
        onClick: $setup.onPreview
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.uls("预览", "預覽")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["disabled"]), (0, import_vue17.createElementVNode)(
        "div",
        _hoisted_6,
        null,
        512
        /* NEED_PATCH */
      )],
      64
      /* STABLE_FRAGMENT */
    )) : (0, import_vue17.createCommentVNode)("v-if", true), $setup.toTag ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxField"], {
      key: 3,
      "is-fieldset": ""
    }, {
      label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
        (0, import_vue17.toDisplayString)($setup.uls("选择用户页模板：", "選擇使用者頁面模板：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxCheckbox"], {
        "model-value": $setup.tag,
        "input-value": "Blocked user",
        name: "twinkleblock-tag",
        disabled: $setup.submitting,
        "onUpdate:modelValue": $setup.updateTag
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.tagLabels["Blocked user"]),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["model-value", "disabled"]), (0, import_vue17.createVNode)($setup["CdxCheckbox"], {
        "model-value": $setup.tag,
        "input-value": "Sockpuppet",
        name: "twinkleblock-tag",
        disabled: $setup.submitting,
        "onUpdate:modelValue": $setup.updateTag
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.tagLabels.Sockpuppet),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["model-value", "disabled"]), $setup.tag.includes("Sockpuppet") ? ((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)(
        import_vue17.Fragment,
        {
          key: 0
        },
        [(0, import_vue17.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("主账号用户名：", "主賬號使用者名稱：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextInput"], {
            modelValue: $setup.sppUsername,
            "onUpdate:modelValue": _cache[28] || (_cache[28] = ($event) => $setup.sppUsername = $event),
            disabled: $setup.submitting
          }, null, 8, ["modelValue", "disabled"])]),
          _: 1
          /* STABLE */
        }), (0, import_vue17.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("状态：", "狀態：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxSelect"], {
            selected: $setup.sppType,
            "onUpdate:selected": _cache[29] || (_cache[29] = ($event) => $setup.sppType = $event),
            "menu-items": [{
              value: "blocked",
              label: "blocked - ".concat($setup.uls("仅依行为证据认定", "僅依行為證據認定"))
            }, {
              value: "proven",
              label: "proven - ".concat($setup.uls("经傀儡调查确认", "經傀儡調查確認"))
            }, {
              value: "confirmed",
              label: "confirmed - ".concat($setup.uls("经查核确认", "經查核確認"))
            }],
            disabled: $setup.submitting
          }, null, 8, ["selected", "menu-items", "disabled"])]),
          _: 1
          /* STABLE */
        }), (0, import_vue17.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("根据……确定：", "根據……確定：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextInput"], {
            modelValue: $setup.sppEvidence,
            "onUpdate:modelValue": _cache[30] || (_cache[30] = ($event) => $setup.sppEvidence = $event),
            disabled: $setup.submitting
          }, null, 8, ["modelValue", "disabled"])]),
          _: 1
          /* STABLE */
        })],
        64
        /* STABLE_FRAGMENT */
      )) : (0, import_vue17.createCommentVNode)("v-if", true), (0, import_vue17.createVNode)($setup["CdxCheckbox"], {
        "model-value": $setup.tag,
        "input-value": "Sockpuppeteer",
        name: "twinkleblock-tag",
        disabled: $setup.submitting,
        "onUpdate:modelValue": $setup.updateTag
      }, {
        default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
          (0, import_vue17.toDisplayString)($setup.tagLabels.Sockpuppeteer),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["model-value", "disabled"]), $setup.tag.includes("Sockpuppeteer") ? ((0, import_vue17.openBlock)(), (0, import_vue17.createElementBlock)(
        import_vue17.Fragment,
        {
          key: 1
        },
        [(0, import_vue17.createVNode)($setup["CdxCheckbox"], {
          modelValue: $setup.spmChecked,
          "onUpdate:modelValue": _cache[31] || (_cache[31] = ($event) => $setup.spmChecked = $event),
          disabled: $setup.submitting
        }, {
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("经用户查核确认", "經使用者查核確認")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled"]), (0, import_vue17.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
            (0, import_vue17.toDisplayString)($setup.uls("额外理由：", "額外理由：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextInput"], {
            modelValue: $setup.spmEvidence,
            "onUpdate:modelValue": _cache[32] || (_cache[32] = ($event) => $setup.spmEvidence = $event),
            disabled: $setup.submitting
          }, null, 8, ["modelValue", "disabled"])]),
          _: 1
          /* STABLE */
        })],
        64
        /* STABLE_FRAGMENT */
      )) : (0, import_vue17.createCommentVNode)("v-if", true)]),
      _: 1
      /* STABLE */
    })) : (0, import_vue17.createCommentVNode)("v-if", true), $setup.toUnblock ? ((0, import_vue17.openBlock)(), (0, import_vue17.createBlock)($setup["CdxField"], {
      key: 4
    }, {
      label: (0, import_vue17.withCtx)(() => [(0, import_vue17.createTextVNode)(
        (0, import_vue17.toDisplayString)($setup.uls("理由（用于封禁日志）：", "理由（用於封鎖日誌）：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue17.withCtx)(() => [(0, import_vue17.createVNode)($setup["CdxTextArea"], {
        modelValue: $setup.unblockReason,
        "onUpdate:modelValue": _cache[33] || (_cache[33] = ($event) => $setup.unblockReason = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    })) : (0, import_vue17.createCommentVNode)("v-if", true), (0, import_vue17.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue17;
var _hoisted_15;
var _hoisted_25;
var _hoisted_34;
var _hoisted_43;
var _hoisted_5;
var _hoisted_6;
var init_TwBlockDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBlockDialog.vue?type=template"() {
    import_vue17 = require("vue");
    _hoisted_15 = {
      class: "tw-block-64-note"
    };
    _hoisted_25 = {
      key: 0,
      class: "tw-block-notice"
    };
    _hoisted_34 = {
      key: 0
    };
    _hoisted_43 = {
      key: 1,
      class: "tw-block-notice"
    };
    _hoisted_5 = ["href"];
    _hoisted_6 = {
      ref: "previewBox",
      hidden: ""
    };
  }
});
//! src/Twinkle/modules/ui/TwBlockDialog.vue
var TwBlockDialog_default2;
var init_TwBlockDialog4 = __esm({
  "src/Twinkle/modules/ui/TwBlockDialog.vue"() {
    init_TwBlockDialog();
    init_TwBlockDialog2();
    init_TwBlockDialog3();
    TwBlockDialog_default.render = render5;
    TwBlockDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwBlockDialog.vue";
    TwBlockDialog_default.__scopeId = "data-v-8d257111";
    TwBlockDialog_default2 = TwBlockDialog_default;
  }
});
//! src/Twinkle/modules/twinkleblock.js
var twinkleblock_exports = {};
var import_vue18;
var init_twinkleblock = __esm({
  "src/Twinkle/modules/twinkleblock.js"() {
    "use strict";
    init_utc8();
    import_vue18 = require("vue");
    init_TwBlockDialog4();
    init_api();
    /*! Twinkle.js - twinkleblock.js */
    (function twinkleblock() {
      const $body = $("body");
      let relevantUserName;
      let blockedUserName;
      const menuFormattedNamespaces = {
        ...mw.config.get("wgFormattedNamespaces")
      };
      menuFormattedNamespaces[0] = window.wgULS("（条目）", "（條目）");
      const blockActionText = {
        block: window.wgULS("封禁", "封鎖"),
        reblock: window.wgULS("重新封禁", "重新封鎖"),
        unblock: window.wgULS("解除封禁", "解除封鎖")
      };
      Twinkle.block = () => {
        relevantUserName = mw.config.get("wgRelevantUserName");
        if ((Morebits.userIsSysop || !mw.util.isIPAddress(relevantUserName, true)) && relevantUserName && (!Morebits.ip.isRange(relevantUserName) || Morebits.ip.validCIDR(relevantUserName))) {
          Twinkle.addPortletLink(Twinkle.block.callback, window.wgULS("封禁", "封鎖"), "tw-block", window.wgULS("封禁相关用户", "封鎖相關使用者"));
        }
      };
      let dialogData = null;
      let dialogEpoch = 0;
      let previewer = null;
      const buildNotices = () => {
        const notices = {
          currentBlock: null,
          currentInfo: null,
          blockLog: null,
          blockLogLink: mw.util.getUrl("Special:Log", {
            action: "view",
            page: relevantUserName,
            type: "block"
          })
        };
        if (Twinkle.block.currentBlockInfo) {
          const sameUser = blockedUserName === relevantUserName;
          let statusStr = "".concat(relevantUserName, "已被").concat(Twinkle.block.currentBlockInfo.partial === "" ? window.wgULS("部分封禁", "部分封鎖") : window.wgULS("全站封禁", "全站封鎖"));
          if (Twinkle.block.currentBlockInfo.rangestart !== Twinkle.block.currentBlockInfo.rangeend) {
            if (sameUser) {
              statusStr += window.wgULS("（段封禁）", "（段封鎖）");
            } else {
              const rangeLabel = Morebits.ip.get64(relevantUserName) === blockedUserName ? "/64" : blockedUserName;
              statusStr += window.wgULS("（位于", "（位於") + rangeLabel + window.wgULS("段封禁内）", "段封鎖內）");
            }
          }
          if (Twinkle.block.currentBlockInfo.expiry === "infinity") {
            statusStr += window.wgULS("（无限期）", "（無限期）");
          } else if (new Morebits.date(Twinkle.block.currentBlockInfo.expiry).isValid()) {
            statusStr += "".concat(window.wgULS("（终止于", "（終止於") + new Morebits.date(Twinkle.block.currentBlockInfo.expiry).calendar(UTC8_OFFSET_MINUTES), "）");
          }
          let infoStr = window.wgULS("此表单将", "此表單將");
          if (sameUser) {
            infoStr += window.wgULS("更改封禁", "變更封鎖");
            infoStr += "。";
          } else {
            infoStr += window.wgULS("加上额外的", "加上額外的") + window.wgULS("封禁。", "封鎖。");
          }
          notices.currentBlock = statusStr;
          notices.currentInfo = infoStr;
        }
        if (Twinkle.block.hasBlockLog) {
          if (Twinkle.block.currentBlockInfo) {
            notices.blockLog = window.wgULS("封禁详情", "封鎖詳情");
          } else {
            const [lastBlockAction] = Twinkle.block.blockLog;
            const blockAction = lastBlockAction.action === "unblock" ? Twinkle.block.blockLog[1] : lastBlockAction;
            let logText = "此".concat(Morebits.ip.isRange(relevantUserName) ? window.wgULS("IP范围", "IP範圍") : window.wgULS("用户", "使用者"), "曾在").concat(new Morebits.date(blockAction.timestamp).calendar(UTC8_OFFSET_MINUTES), "被").concat(blockAction.user).concat(window.wgULS("封禁", "封鎖")).concat(Morebits.string.formatTime(blockAction.params.duration));
            if (lastBlockAction.action === "unblock") {
              logText += "，".concat(new Morebits.date(lastBlockAction.timestamp).calendar(UTC8_OFFSET_MINUTES), "解封");
            } else {
              logText += "，".concat(new Morebits.date(blockAction.params.expiry).calendar(UTC8_OFFSET_MINUTES)).concat(window.wgULS("过期", "過期"));
            }
            notices.blockLog = logText;
          }
        }
        return notices;
      };
      const buildPresetGroups = (partialBox) => {
        let blockGroup = partialBox ? Twinkle.block.blockGroupsPartial : Twinkle.block.blockGroups;
        const prior = {
          label: window.wgULS("当前封禁", "目前封鎖")
        };
        if (blockedUserName === relevantUserName && Twinkle.block.currentBlockInfo) {
          Twinkle.block.blockPresetsInfo.prior = Twinkle.block.currentBlockInfo;
          prior.list = [{
            label: window.wgULS("当前封禁设置", "目前封鎖設定"),
            value: "prior",
            selected: true
          }];
          if (!blockGroup.some((bg) => {
            return bg.label === prior.label;
          })) {
            blockGroup = [...blockGroup, prior];
          }
          if (partialBox) {
            Twinkle.block.blockPresetsInfo.prior.templateName = Morebits.string.isInfinity(Twinkle.block.currentBlockInfo.expiry) ? "uw-pblockindef" : "uw-pblock";
          } else if (Twinkle.block.isRegistered) {
            Twinkle.block.blockPresetsInfo.prior.templateName = Morebits.string.isInfinity(Twinkle.block.currentBlockInfo.expiry) ? "uw-blockindef" : "uw-block";
          } else {
            Twinkle.block.blockPresetsInfo.prior.templateName = "uw-ablock";
          }
        } else {
          blockGroup = blockGroup.filter((bg) => {
            return bg.label !== prior.label;
          });
        }
        return {
          presetGroups: Twinkle.block.callback.filtered_block_groups(blockGroup),
          templateGroups: Twinkle.block.callback.filtered_block_groups(blockGroup, true)
        };
      };
      Twinkle.block.callback = () => {
        if (relevantUserName === mw.config.get("wgUserName") && !confirm(window.wgULS("您即将对自己执行封禁相关操作！确认要继续吗？", "您即將對自己執行封鎖相關操作！確認要繼續嗎？"))) {
          return;
        }
        Twinkle.block.currentBlockInfo = void 0;
        let app = null;
        let root = null;
        const mountDialog = () => {
          Twinkle.block.transformBlockPresets();
          if (root) {
            app.unmount();
            root.remove();
          }
          root = document.createElement("div");
          document.body.append(root);
          const partialChecked = blockedUserName === relevantUserName && Twinkle.block.currentBlockInfo ? Twinkle.block.currentBlockInfo.partial === "" : Twinkle.getPref("defaultToPartialBlocks");
          const groups = buildPresetGroups(partialChecked);
          dialogData = (0, import_vue18.reactive)({
            isRegistered: Twinkle.block.isRegistered,
            userIsBot: Twinkle.block.userIsBot,
            partialChecked,
            presetGroups: groups.presetGroups,
            templateGroups: groups.templateGroups,
            notices: buildNotices()
          });
          const sixtyFour = Morebits.ip.get64(mw.config.get("wgRelevantUserName"));
          const sixtyFourAvailable = !!sixtyFour && sixtyFour !== mw.config.get("wgRelevantUserName");
          app = (0, import_vue18.createApp)({
            render: () => {
              return (0, import_vue18.h)(TwBlockDialog_default2, {
                key: dialogEpoch,
                title: window.wgULS("封禁或向", "封鎖或向") + relevantUserName + window.wgULS("发出封禁模板", "發出封鎖模板"),
                showBlock: Morebits.userIsSysop,
                showTemplate: Morebits.userIsSysop,
                showTag: Twinkle.block.isRegistered,
                showProtect: Twinkle.block.isRegistered && Morebits.userIsSysop,
                showUnblock: Morebits.userIsSysop,
                initialBlock: Morebits.userIsSysop,
                initialTemplate: Morebits.userIsSysop && !Morebits.ip.isRange(relevantUserName),
                initialPartial: partialChecked,
                initialUnblock: false,
                sixtyFourAvailable,
                initialBlock64: Twinkle.getPref("defaultToBlock64"),
                presetGroups: dialogData.presetGroups,
                templateGroups: dialogData.templateGroups,
                presetsInfo: Twinkle.block.blockPresetsInfo,
                expiryPresetOptions: Twinkle.block.expiryPresetOptions,
                namespaces: Twinkle.block.namespaceOptions,
                isRegistered: dialogData.isRegistered,
                userIsBot: dialogData.userIsBot,
                notices: dialogData.notices,
                footerLinks: [{
                  text: window.wgULS("封禁条例", "封鎖條例"),
                  href: mw.util.getUrl("LIB:BLOCK")
                }, {
                  text: window.wgULS("封禁设置", "封鎖設定"),
                  href: mw.util.getUrl("H:TW/PREF#block")
                }, {
                  text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                  href: mw.util.getUrl("H:TW/DOC#block")
                }],
                onSubmit: (params, statusContainer, restore) => {
                  Twinkle.block.callback.evaluate(params, statusContainer, restore);
                },
                onPreview: (params, previewBox) => {
                  Twinkle.block.callback.preview(params, previewBox);
                },
                onBlock64Changed: (checked) => {
                  const originalIsRange = Morebits.ip.isRange(mw.config.get("wgRelevantUserName"));
                  relevantUserName = checked ? Morebits.ip.get64(mw.config.get("wgRelevantUserName")) : mw.config.get("wgRelevantUserName");
                  const regenerate = () => {
                    dialogEpoch += 1;
                    mountDialog();
                  };
                  if (Twinkle.block.fetchedData[relevantUserName]) {
                    Twinkle.block.processUserInfo(Twinkle.block.fetchedData[relevantUserName], regenerate);
                  } else {
                    Twinkle.block.fetchUserInfo(regenerate);
                  }
                  if (!checked) {
                    dialogData.templateCheck = originalIsRange;
                  }
                },
                onClose: () => {
                  app.unmount();
                  root.remove();
                }
              });
            }
          });
          app.mount(root);
        };
        Twinkle.block.fetchUserInfo(mountDialog);
      };
      Twinkle.block.fetchedData = {};
      Twinkle.block.processUserInfo = (data, fn) => {
        let [blockinfo] = data.query.blocks;
        const [userinfo] = data.query.users;
        if (data.query.blocks.length > 1 && blockinfo.user !== relevantUserName) {
          [, blockinfo] = data.query.blocks;
        }
        Twinkle.block.fetchedData[userinfo.name] = data;
        Twinkle.block.isRegistered = !!userinfo.userid;
        if (Twinkle.block.isRegistered) {
          Twinkle.block.userIsBot = !!userinfo.groupmemberships && userinfo.groupmemberships.map((e) => {
            return e.group;
          }).includes("bot");
        } else {
          Twinkle.block.userIsBot = false;
        }
        if (blockinfo) {
          blockinfo.disabletalk = blockinfo.allowusertalk === void 0;
          blockinfo.hardblock = blockinfo.anononly === void 0;
        }
        Twinkle.block.currentBlockInfo = blockinfo;
        blockedUserName = Twinkle.block.currentBlockInfo && Twinkle.block.currentBlockInfo.user;
        Twinkle.block.hasBlockLog = !!data.query.logevents.length;
        Twinkle.block.blockLog = Twinkle.block.hasBlockLog && data.query.logevents;
        Twinkle.block.blockLogId = Twinkle.block.hasBlockLog ? data.query.logevents[0].logid : false;
        if (typeof fn === "function") {
          return fn();
        }
      };
      Twinkle.block.fetchUserInfo = (fn) => {
        const query = {
          format: "json",
          action: "query",
          list: "blocks|users|logevents",
          letype: "block",
          lelimit: 2,
          letitle: "User:".concat(relevantUserName),
          bkprop: "expiry|reason|flags|restrictions|range|user",
          ususers: relevantUserName
        };
        if (mw.util.isIPAddress(relevantUserName, true)) {
          query.bkip = relevantUserName;
        } else {
          query.bkusers = relevantUserName;
          query.usprop = "groupmemberships";
        }
        void api.get(query).then((data) => {
          Twinkle.block.processUserInfo(data, fn);
        }, (error) => {
          Morebits.status.init($body.find('div[name="currentblock"] span').last()[0]);
          Morebits.status.warn(window.wgULS("抓取用户信息出错", "抓取使用者資訊出錯"), error);
        });
      };
      Twinkle.block.expiryPresetOptions = [{
        label: window.wgULS("自定义", "自訂"),
        value: "custom"
      }, {
        label: window.wgULS("无限期", "無限期"),
        value: "infinity"
      }, {
        label: window.wgULS("3小时", "3小時"),
        value: "3 hours"
      }, {
        label: window.wgULS("12小时", "12小時"),
        value: "12 hours"
      }, {
        label: "1天",
        value: "1 day"
      }, {
        label: window.wgULS("31小时", "31小時"),
        value: "31 hours"
      }, {
        label: "2天",
        value: "2 days"
      }, {
        label: "3天",
        value: "3 days"
      }, {
        label: window.wgULS("1周", "1週"),
        value: "1 week"
      }, {
        label: window.wgULS("2周", "2週"),
        value: "2 weeks"
      }, {
        label: window.wgULS("1个月", "1個月"),
        value: "1 month"
      }, {
        label: window.wgULS("3个月", "3個月"),
        value: "3 months"
      }, {
        label: window.wgULS("6个月", "6個月"),
        value: "6 months"
      }, {
        label: "1年",
        value: "1 year"
      }, {
        label: "2年",
        value: "2 years"
      }, {
        label: "3年",
        value: "3 years"
      }];
      Twinkle.block.namespaceOptions = Object.entries(menuFormattedNamespaces).filter(([number]) => {
        return Number(number) >= 0 && Number(number) < 830;
      }).map(([number, name]) => {
        return {
          value: Number(number),
          label: name
        };
      });
      Twinkle.block.blockPresetsInfo = {
        // uw-prefixed
        "uw-block": {
          autoblock: true,
          expiry: "1 day",
          forRegisteredOnly: true,
          nocreate: true,
          pageParam: true,
          reasonParam: true,
          summary: window.wgULS("封禁通知", "封鎖通知"),
          suppressArticleInSummary: true
        },
        "uw-blockindef": {
          autoblock: true,
          expiry: "infinity",
          forRegisteredOnly: true,
          nocreate: true,
          pageParam: true,
          reasonParam: true,
          summary: window.wgULS("封禁通知", "封鎖通知"),
          suppressArticleInSummary: true
        },
        "uw-blocknotalk": {
          disabletalk: true,
          pageParam: true,
          reasonParam: true,
          summary: window.wgULS("封禁通知：禁止编辑讨论页", "封鎖通知：禁止編輯討論頁"),
          suppressArticleInSummary: true
        },
        "uw-3block": {
          autoblock: true,
          expiry: "1 day",
          nocreate: true,
          pageParam: true,
          reason: window.wgULS("违反[[LIB:3RR|回退不过三原则]]", "違反[[LIB:3RR|回退不過三原則]]"),
          summary: window.wgULS("封禁通知：违反[[LIB:3RR|回退不过三原则]]", "封鎖通知：違反[[LIB:3RR|回退不過三原則]]")
        },
        "uw-adblock": {
          autoblock: true,
          nocreate: true,
          pageParam: true,
          reason: window.wgULS("散发[[LIB:SOAP|散发广告或宣传]]", "散發[[LIB:SOAP|散發廣告或宣傳]]"),
          summary: window.wgULS("封禁通知：散发[[LIB:SOAP|散发广告或宣传]]", "封鎖通知：散發[[LIB:SOAP|散發廣告或宣傳]]")
        },
        "uw-attackblock": {
          autoblock: true,
          expiry: "1 day",
          nocreate: true,
          reason: window.wgULS("[[LIB:CIV|行为无礼]]或[[LIB:NPA|人身攻击]]", "[[LIB:CIV|行為無禮]]或[[LIB:NPA|人身攻擊]]"),
          summary: window.wgULS("封禁通知：[[LIB:CIV|行为无礼]]或[[LIB:NPA|人身攻击]]", "封鎖通知：[[LIB:CIV|行為無禮]]或[[LIB:NPA|人身攻擊]]")
        },
        "uw-copyrightblock": {
          autoblock: true,
          expiry: "infinity",
          nocreate: true,
          pageParam: true,
          reason: window.wgULS("持续[[LIB:COPYVIO|侵犯著作权]]", "持續[[LIB:COPYVIO|侵犯著作權]]"),
          summary: window.wgULS("封禁通知：持续[[LIB:COPYVIO|侵犯著作权]]", "封鎖通知：持續[[LIB:COPYVIO|侵犯著作權]]"),
          templateName: "uw-blockindef"
        },
        "uw-dblock": {
          autoblock: true,
          nocreate: true,
          pageParam: true,
          reason: window.wgULS("持续[[LIB:VAN|删除内容]]", "持續[[LIB:VAN|刪除內容]]"),
          summary: window.wgULS("封禁通知：持续[[LIB:VAN|删除内容]]", "封鎖通知：持續[[LIB:VAN|刪除內容]]")
        },
        "uw-hblock": {
          autoblock: true,
          nocreate: true,
          pageParam: true,
          reason: window.wgULS("[[LIB:骚扰|骚扰]]其他用户", "[[LIB:騷擾|騷擾]]其他使用者"),
          summary: window.wgULS("封禁通知：[[LIB:骚扰|骚扰]]其他用户", "封鎖通知：[[LIB:騷擾|騷擾]]其他使用者")
        },
        "uw-vblock": {
          autoblock: true,
          expiry: "1 day",
          nocreate: true,
          pageParam: true,
          reason: window.wgULS("[[LIB:VAN|破坏]]", "[[LIB:VAN|破壞]]"),
          summary: window.wgULS("封禁通知：[[LIB:VAN|破坏]]", "封鎖通知：[[LIB:VAN|破壞]]")
        },
        "uw-illegalblock": {
          autoblock: true,
          expiry: "1 day",
          nocreate: true,
          pageParam: true,
          reason: window.wgULS("持续加入非法内容", "持續加入非法內容"),
          summary: window.wgULS("封禁通知：持续加入非法内容", "封鎖通知：持續加入非法內容")
        },
        "uw-sockblock": {
          autoblock: true,
          expiry: "1 week",
          forRegisteredOnly: true,
          nocreate: true,
          reason: window.wgULS("滥用[[LIB:SOCK|多个账号]]", "濫用[[LIB:SOCK|多個賬號]]"),
          summary: window.wgULS("封禁通知：滥用[[LIB:SOCK|多个账号]]", "封鎖通知：濫用[[LIB:SOCK|多個賬號]]"),
          templateName: "uw-block"
        },
        // uw-u-prefixed
        "uw-ublock": {
          expiry: "infinity",
          forRegisteredOnly: true,
          reason: "{{uw-ublock}}<!-- ".concat(window.wgULS("不当用户名、软封禁", "不當使用者名稱"), " -->"),
          summary: window.wgULS("封禁通知：您的用户名违反[[LIB:U|用户名条例]]", "封鎖通知：您的使用者名稱違反[[LIB:U|使用者名稱條例]]")
        },
        "uw-ublock-illegal": {
          autoblock: true,
          expiry: "infinity",
          forRegisteredOnly: true,
          nocreate: true,
          reason: "{{uw-ublock-illegal}}<!-- ".concat(window.wgULS("不合规的用户名", "不合規的使用者名稱"), " -->"),
          summary: window.wgULS("封禁通知：您的用户名违反[[LIB:U|用户名条例]]", "封鎖通知：您的使用者名稱違反[[LIB:U|使用者名稱條例]]")
        },
        "uw-ublock-suggestive": {
          autoblock: true,
          expiry: "infinity",
          forRegisteredOnly: true,
          nocreate: true,
          reason: "{{uw-ublock-suggestive}}<!-- ".concat(window.wgULS("误导、混淆性用户名", "誤導、混淆性使用者名稱"), " -->"),
          summary: window.wgULS("封禁通知：您的用户名违反[[LIB:U|用户名条例]]", "封鎖通知：您的使用者名稱違反[[LIB:U|使用者名稱條例]]")
        },
        "uw-ublock-spam": {
          autoblock: true,
          expiry: "infinity",
          forRegisteredOnly: true,
          nocreate: true,
          reason: "{{uw-ublock-spam}}<!-- ".concat(window.wgULS("宣传性用户名或宣传性编辑", "宣傳性使用者名稱或宣傳性編輯"), " -->"),
          summary: window.wgULS("封禁通知：您的用户名违反[[LIB:U|用户名条例]]", "封鎖通知：您的使用者名稱違反[[LIB:U|使用者名稱條例]]")
        },
        // other block templates
        "range block": {
          expiry: "1 week",
          reason: "{{range block}}",
          nocreate: true,
          nonstandard: true,
          forAnonOnly: true,
          sig: "~~".concat("~~")
        },
        "blocked proxy": {
          expiry: "2 years",
          forAnonOnly: true,
          nocreate: true,
          nonstandard: true,
          hardblock: true,
          reason: "{{blocked proxy}}",
          sig: null
        },
        checkuserblock: {
          expiry: "1 week",
          forAnonOnly: true,
          nocreate: true,
          nonstandard: true,
          reason: "{{checkuserblock}}",
          sig: "~~".concat("~~")
        },
        "checkuserblock-account": {
          autoblock: true,
          expiry: "infinity",
          forRegisteredOnly: true,
          nocreate: true,
          nonstandard: true,
          reason: "{{checkuserblock-account}}",
          sig: "~~".concat("~~")
        },
        "school block": {
          expiry: "1 week",
          forAnonOnly: true,
          nocreate: true,
          nonstandard: true,
          reason: "{{school block}}",
          sig: "~~".concat("~~")
        },
        "Bot block message": {
          expiry: "infinity",
          forRegisteredOnly: true,
          reason: window.wgULS("机器人故障", "機器人故障"),
          summary: window.wgULS("封禁通知：机器人故障", "封鎖通知：機器人故障"),
          sig: "~~".concat("~~")
        },
        // other block reasons
        bioblock: {
          autoblock: true,
          expiry: "1 day",
          nocreate: true,
          pageParam: true,
          reason: window.wgULS("违反生者传记条例", "違反生者傳記條例"),
          summary: window.wgULS("封禁通知：违反生者传记条例", "封鎖通知：違反生者傳記條例"),
          templateName: "uw-vblock"
        },
        ucblock: {
          autoblock: true,
          expiry: "1 day",
          nocreate: true,
          pageParam: true,
          reason: window.wgULS("屡次增加没有[[LIB:RS|可靠来源]]的资料", "屢次增加沒有[[LIB:RS|可靠來源]]的資料"),
          summary: window.wgULS("封禁通知：屡次增加没有[[LIB:RS|可靠来源]]的资料", "封鎖通知：屢次增加沒有[[LIB:RS|可靠來源]]的資料"),
          templateName: "uw-block"
        },
        npblock: {
          autoblock: true,
          expiry: "1 day",
          nocreate: true,
          pageParam: true,
          reason: window.wgULS("在条目中增加无意义文字", "在條目中增加無意義文字"),
          summary: window.wgULS("封禁通知：在条目中增加无意义文字", "封鎖通知：在條目中增加無意義文字"),
          templateName: "uw-vblock"
        },
        "point-block": {
          autoblock: true,
          expiry: "1 day",
          nocreate: true,
          pageParam: true,
          reasonParam: true,
          reason: window.wgULS("持续打制度擦边球", "持續打制度擦邊球"),
          summary: window.wgULS("封禁通知：持续打制度擦边球", "封鎖通知：持續打制度擦邊球"),
          templateName: "uw-block"
        },
        "sock-contribs": {
          autoblock: true,
          expiry: "infinity",
          forRegisteredOnly: true,
          nocreate: true,
          reasonParam: true,
          reason: window.wgULS("确认为[[LIB:SOCK|傀儡]]或真人傀儡 - 根据用户贡献确定", "確認為[[LIB:SOCK|傀儡]]或真人傀儡 - 根據使用者貢獻確定"),
          summary: window.wgULS("封禁通知：确认为[[LIB:SOCK|傀儡]]或真人傀儡", "封鎖通知：確認為[[LIB:SOCK|傀儡]]或真人傀儡"),
          templateName: "uw-blockindef"
        },
        "sock-cu": {
          autoblock: true,
          expiry: "infinity",
          forRegisteredOnly: true,
          nocreate: true,
          reasonParam: true,
          reason: window.wgULS("确认为[[LIB:SOCK|傀儡]]或真人傀儡 - 用户查核确认", "確認為[[LIB:SOCK|傀儡]]或真人傀儡 - 使用者查核確認"),
          summary: window.wgULS("封禁通知：确认为[[LIB:SOCK|傀儡]]或真人傀儡", "封鎖通知：確認為[[LIB:SOCK|傀儡]]或真人傀儡"),
          templateName: "uw-blockindef"
        },
        "uw-ublock-attack": {
          autoblock: true,
          expiry: "infinity",
          forRegisteredOnly: true,
          nocreate: true,
          reason: "{{uw-ublock-attack}}<!-- ".concat(window.wgULS("攻击性用户名", "攻擊性使用者名稱"), " -->"),
          summary: window.wgULS("封禁通知：攻击性用户名", "封鎖通知：攻擊性使用者名稱")
        },
        // Begin partial block templates, accessed in Twinkle.block.blockGroupsPartial
        "uw-pblock": {
          autoblock: true,
          expiry: "1 day",
          nocreate: false,
          pageParam: false,
          reasonParam: true,
          summary: window.wgULS("封禁通知：您已被禁止编辑有兽档案馆的部分区域", "封鎖通知：您已被禁止編輯有獸檔案館的部分區域")
        },
        "uw-pblockindef": {
          autoblock: true,
          expiry: "infinity",
          nocreate: false,
          pageParam: false,
          reasonParam: true,
          summary: window.wgULS("封禁通知：您已被永久禁止编辑有兽档案馆的部分区域", "封鎖通知：您已被永久禁止編輯有獸檔案館的部分區域")
        }
      };
      Twinkle.block.transformBlockPresets = () => {
        var _iterator14 = _createForOfIteratorHelper(Twinkle.getPref("customBlockReasonList")), _step14;
        try {
          for (_iterator14.s(); !(_step14 = _iterator14.n()).done; ) {
            const item = _step14.value;
            const newKey = "".concat(item.value, "|").concat(item.label);
            Twinkle.block.blockPresetsInfo[newKey] = {
              autoblock: true,
              nocreate: true,
              ...Twinkle.block.blockPresetsInfo[item.value],
              reason: item.label,
              templateName: item.value
            };
            if (Twinkle.block.blockPresetsInfo[item.value] === void 0) {
              Twinkle.block.blockPresetsInfo[item.value] = {
                pageParam: true,
                reasonParam: true,
                custom: true
              };
            }
          }
        } catch (err) {
          _iterator14.e(err);
        } finally {
          _iterator14.f();
        }
        for (var _i5 = 0, _Object$entries3 = Object.entries(Twinkle.block.blockPresetsInfo); _i5 < _Object$entries3.length; _i5++) {
          const [preset, settings] = _Object$entries3[_i5];
          settings.summary || (settings.summary = settings.reason);
          settings.sig = settings.sig === void 0 ? "yes" : settings.sig;
          settings.indefinite || (settings.indefinite = Morebits.string.isInfinity(settings.expiry));
          if (!Twinkle.block.isRegistered && settings.indefinite) {
            settings.expiry = "1 day";
          } else {
            settings.expiry || (settings.expiry = "1 day");
          }
          Twinkle.block.blockPresetsInfo[preset] = settings;
        }
      };
      Twinkle.block.blockGroups = [{
        label: window.wgULS("普通封禁", "普通封鎖"),
        list: [
          {
            label: window.wgULS("通用封禁（自定义理由）", "通用封鎖（自訂理由）"),
            value: "uw-block"
          },
          {
            label: window.wgULS("无限期封禁（自定义理由）", "無限期封鎖（自訂理由）"),
            value: "uw-blockindef"
          },
          {
            label: window.wgULS("禁止编辑讨论页", "禁止編輯討論頁"),
            value: "uw-blocknotalk",
            meta: true
          },
          {
            label: window.wgULS("违反回退不过三原则", "違反回退不過三原則"),
            value: "uw-3block"
          },
          {
            label: window.wgULS("散发广告或宣传", "散發廣告或宣傳"),
            value: "uw-adblock"
          },
          {
            label: window.wgULS("行为无礼或人身攻击", "行為無禮或人身攻擊"),
            value: "uw-attackblock"
          },
          {
            label: window.wgULS("多次加入侵犯著作权的内容", "多次加入侵犯著作權的內容"),
            value: "uw-copyrightblock"
          },
          {
            label: window.wgULS("无故删除内容", "無故刪除內容"),
            value: "uw-dblock"
          },
          {
            label: window.wgULS("骚扰用户", "騷擾使用者"),
            value: "uw-hblock"
          },
          {
            label: window.wgULS("破坏", "破壞"),
            value: "uw-vblock",
            selected: true
          },
          {
            label: window.wgULS("持续加入非法内容", "持續加入非法內容"),
            value: "uw-illegalblock"
          },
          {
            label: window.wgULS("滥用多个账号", "濫用多個賬號"),
            value: "uw-sockblock"
          },
          // other block reasons
          {
            label: window.wgULS("违反生者传记条例", "違反生者傳記條例"),
            value: "bioblock"
          },
          {
            label: window.wgULS("屡次增加没有可靠来源的资料", "屢次增加沒有可靠來源的資料"),
            value: "ucblock"
          },
          {
            label: window.wgULS("在条目中增加无意义文字", "在條目中增加無意義文字"),
            value: "npblock"
          },
          {
            label: window.wgULS("持续打制度擦边球", "持續打制度擦邊球"),
            value: "point-block"
          },
          {
            label: window.wgULS("确认为傀儡或真人傀儡（根据用户贡献确定）", "確認為傀儡或真人傀儡（根據使用者貢獻確定）"),
            value: "sock-contribs"
          },
          {
            label: window.wgULS("确认为傀儡或真人傀儡（用户查核确认）", "確認為傀儡或真人傀儡（使用者查核確認）"),
            value: "sock-cu"
          },
          {
            label: window.wgULS("机器人发生故障并必须紧急停止", "機器人發生故障並必須緊急停止"),
            value: "Bot block message"
          }
        ]
      }, {
        custom: true,
        label: window.wgULS("自定义封禁理由", "自訂封鎖理由")
      }, {
        label: window.wgULS("用户名封禁", "使用者名稱封鎖"),
        list: [{
          label: window.wgULS("违反用户名条例", "違反使用者名稱條例"),
          value: "uw-ublock"
        }, {
          label: window.wgULS("不合规的用户名", "不合規的使用者名稱"),
          value: "uw-ublock-illegal"
        }, {
          label: window.wgULS("宣传性用户名", "宣傳性使用者名稱"),
          value: "uw-ublock-spam"
        }, {
          label: window.wgULS("攻击性用户名", "攻擊性使用者名稱"),
          value: "uw-ublock-attack"
        }, {
          label: window.wgULS("混淆性或误导性用户名", "混淆性或誤導性使用者名稱"),
          value: "uw-ublock-suggestive"
        }]
      }, {
        label: "其他模板",
        list: [{
          label: "range block",
          value: "range block",
          forAnonOnly: true
        }, {
          label: "school block",
          value: "school block",
          forAnonOnly: true
        }, {
          label: "blocked proxy",
          value: "blocked proxy",
          forAnonOnly: true
        }, {
          label: window.wgULS("用户查核封禁（主用户）", "使用者查核封鎖（主使用者）"),
          value: "checkuserblock",
          forAnonOnly: true
        }, {
          label: window.wgULS("用户查核封禁（子用户）", "使用者查核封鎖（子使用者）"),
          value: "checkuserblock-account",
          forRegisteredOnly: true
        }]
      }];
      Twinkle.block.blockGroupsPartial = [{
        label: window.wgULS("常见部分封禁理由", "常見部分封鎖理由"),
        list: [{
          label: window.wgULS("通用部分封禁（自定义理由）", "通用部分封鎖（自訂理由）"),
          value: "uw-pblock",
          selected: true
        }, {
          label: window.wgULS("无限期部分封禁（自定义理由）", "無限期部分封鎖（自訂理由）"),
          value: "uw-pblockindef"
        }]
      }];
      Twinkle.block.callback.filtered_block_groups = (group, show_template) => {
        return $.map(group, (blockGroup) => {
          if (blockGroup.custom) {
            if (show_template) {
              let templates = Array.prototype.map.call(Twinkle.getPref("customBlockReasonList"), (item) => {
                if (Twinkle.block.blockPresetsInfo[item.value].custom) {
                  return item.value;
                }
              });
              templates = Morebits.array.uniq(templates);
              blockGroup.list = Array.prototype.map.call(templates, (template) => {
                return {
                  label: window.wgULS("自定义模板", "自訂模板"),
                  value: template
                };
              });
            } else {
              blockGroup.list = Array.prototype.map.call(Twinkle.getPref("customBlockReasonList"), (item) => {
                return {
                  label: item.label,
                  value: "".concat(item.value, "|").concat(item.label)
                };
              });
            }
          }
          const list = $.map(blockGroup.list, (blockPreset) => {
            if (!show_template && blockPreset.meta) {
              return;
            }
            switch (blockPreset.value) {
              case "range block":
                if (!Morebits.ip.isRange(relevantUserName)) {
                  return;
                }
                blockPreset.selected = !Morebits.ip.get64(relevantUserName);
                break;
              default:
                break;
            }
            const blockSettings = Twinkle.block.blockPresetsInfo[blockPreset.value];
            let registrationRestrict;
            if (blockSettings.forRegisteredOnly) {
              registrationRestrict = Twinkle.block.isRegistered;
            } else if (blockSettings.forAnonOnly) {
              registrationRestrict = !Twinkle.block.isRegistered;
            } else {
              registrationRestrict = true;
            }
            if (!(blockSettings.templateName && show_template) && registrationRestrict) {
              const templateName = blockSettings.templateName || blockPreset.value;
              return {
                label: (show_template ? "{{".concat(templateName, "}}: ") : "") + blockPreset.label,
                value: blockPreset.value,
                data: [{
                  name: "template-name",
                  value: templateName
                }],
                selected: !!blockPreset.selected,
                disabled: !!blockPreset.disabled
              };
            }
          });
          if (list.length) {
            return {
              label: blockGroup.label,
              list
            };
          }
        });
      };
      Twinkle.block.callback.preview = (params, previewBox) => {
        const pageRestrictions = params.pagerestrictions.split(/[、,，\n]/).map((item) => {
          return item.trim();
        }).filter(Boolean);
        const templateParams = {
          article: params.article,
          blank_duration: params.blank_duration,
          disabletalk: params.disabletalk || params.notalk,
          expiry: params.template_expiry || params.expiry,
          hardblock: Twinkle.block.isRegistered ? params.autoblock : params.hardblock,
          indefinite: Morebits.string.isInfinity(params.template_expiry || params.expiry),
          reason: params.block_reason,
          template: params.template,
          partial: params.actiontype.includes("partial"),
          pagerestrictions: pageRestrictions,
          namespacerestrictions: params.namespacerestrictions,
          noemail: params.noemail || params.noemail_template,
          nocreate: params.nocreate || params.nocreate_template,
          area: params.area
        };
        const templateText = Twinkle.block.callback.getBlockNoticeWikitext(templateParams);
        if (previewer) {
          previewer.closePreview();
        }
        previewer = new Morebits.wiki.preview(previewBox);
        previewer.beginRender(templateText, "User_talk:".concat(relevantUserName, "/Wikitext"));
      };
      Twinkle.block.callback.evaluate = (params, statusContainer, restore) => {
        var _params$expiry;
        relevantUserName = params.block64 ? Morebits.ip.get64(mw.config.get("wgRelevantUserName")) : mw.config.get("wgRelevantUserName");
        const toBlock = params.actiontype.includes("block");
        const toWarn = params.actiontype.includes("template");
        const toPartial = params.actiontype.includes("partial");
        const toTag = params.actiontype.includes("tag");
        const toProtect = params.actiontype.includes("protect");
        const toUnblock = params.actiontype.includes("unblock");
        const pageRestrictions = params.pagerestrictions.split(/[、,，\n]/).map((item) => {
          return item.trim();
        }).filter(Boolean);
        const blockoptions = {
          partial: toPartial,
          nocreate: params.nocreate,
          noemail: params.noemail,
          disabletalk: params.disabletalk,
          autoblock: params.autoblock,
          hardblock: params.hardblock,
          watchuser: params.watchuser,
          // Interpret a 12-digit absolute expiry (yyyymmddhhmm) as Beijing time
          expiry: normalizeExpiry((_params$expiry = params.expiry) !== null && _params$expiry !== void 0 ? _params$expiry : ""),
          reason: params.reason
        };
        const templateoptions = {
          template: params.template,
          article: params.article,
          area: params.area,
          template_expiry: params.template_expiry,
          block_reason: params.block_reason,
          blank_duration: params.blank_duration,
          notalk: params.notalk,
          noemail_template: params.noemail_template,
          nocreate_template: params.nocreate_template,
          partial: toPartial,
          disabletalk: !!(params.notalk || params.disabletalk),
          hardblock: !!params.hardblock
        };
        const unblockoptions = {
          reason: params.unblock_reason
        };
        const toClosevip = !!params.closevip;
        templateoptions.pagerestrictions = pageRestrictions;
        templateoptions.namespacerestrictions = params.namespacerestrictions;
        blockoptions.pagerestrictions = pageRestrictions.join("|");
        blockoptions.namespacerestrictions = params.namespacerestrictions.join("|");
        templateoptions.summary || (templateoptions.summary = blockoptions.reason);
        templateoptions.expiry = templateoptions.template_expiry || blockoptions.expiry;
        templateoptions.preset = toBlock ? params.preset : null;
        const checkIncompatible = (conflicts, extra) => {
          const count = conflicts.reduce((sum, tag) => {
            return sum += params.tag.includes(tag);
          }, 0);
          if (count > 1) {
            let message = "".concat(window.wgULS("请在以下标签中择一使用", "請在以下標籤中擇一使用"), "：{{").concat(conflicts.join("}}、{{"), "}}。");
            message += extra || "";
            void mw.notify(message, {
              type: "warn",
              tag: "twinkleblock"
            });
            return true;
          }
        };
        if (toTag) {
          if (params.tag.length === 0) {
            void mw.notify(window.wgULS("请至少选择一个用户页标记！", "請至少選擇一個使用者頁面標記！"), {
              type: "warn",
              tag: "twinkleblock"
            });
            if (restore) {
              restore();
            }
            return;
          }
          if (checkIncompatible(["Blocked user", "Sockpuppet"], window.wgULS("{{Sockpuppet}}已涵盖{{Blocked user}}的功能。", "{{Sockpuppet}}已涵蓋{{Blocked user}}的功能。"))) {
            if (restore) {
              restore();
            }
            return;
          }
          if (checkIncompatible(["Blocked user", "Sockpuppeteer"], window.wgULS("{{Sockpuppeteer}}已涵盖{{Blocked user}}的功能。", "{{Sockpuppeteer}}已涵蓋{{Blocked user}}的功能。"))) {
            if (restore) {
              restore();
            }
            return;
          }
          if (checkIncompatible(["Sockpuppet", "Sockpuppeteer"], window.wgULS("请从主账号和分身账号中选择一个。", "請從主賬號和分身賬號中選擇一個。"))) {
            if (restore) {
              restore();
            }
            return;
          }
          if (params.tag.includes("Sockpuppet") && params.sppUsername.trim() === "") {
            void mw.notify(window.wgULS("请提供傀儡账号的主账号用户名！", "請提供傀儡賬號的主賬號使用者名稱！"), {
              type: "warn",
              tag: "twinkleblock"
            });
            if (restore) {
              restore();
            }
            return;
          }
        }
        if (toBlock) {
          if (blockoptions.partial) {
            if (blockoptions.disabletalk && !blockoptions.namespacerestrictions.includes("3")) {
              void mw.notify(window.wgULS("部分封禁无法阻止编辑自己的讨论页，除非也封禁了User talk命名空间！", "部分封鎖無法阻止編輯自己的討論頁，除非也封鎖了User talk命名空間！"), {
                type: "warn",
                tag: "twinkleblock"
              });
              if (restore) {
                restore();
              }
              return;
            }
            if (!blockoptions.namespacerestrictions && !blockoptions.pagerestrictions) {
              if (!blockoptions.noemail && !blockoptions.nocreate) {
                void mw.notify(window.wgULS("没有选择页面或命名空间，也没有停用电子邮件或禁止创建账号；请选择至少一个选项以应用部分封禁！", "沒有選擇頁面或命名空間，也沒有停用電子郵件或禁止建立賬號；請選擇至少一個選項以應用部分封鎖！"), {
                  type: "warn",
                  tag: "twinkleblock"
                });
                if (restore) {
                  restore();
                }
                return;
              } else if (!confirm(window.wgULS("您将要进行封禁，但没有阻止任何页面或命名空间的编辑，确定要继续？", "您將要進行封鎖，但沒有阻止任何頁面或命名空間的編輯，確定要繼續？"))) {
                return;
              }
            }
          }
          if (!blockoptions.expiry) {
            void mw.notify(window.wgULS("请提供过期时间！", "請提供過期時間！"), {
              type: "warn",
              tag: "twinkleblock"
            });
            if (restore) {
              restore();
            }
            return;
          } else if (Morebits.string.isInfinity(blockoptions.expiry) && !Twinkle.block.isRegistered) {
            void mw.notify(window.wgULS("禁止无限期封禁IP地址！", "禁止無限期封鎖IP位址！"), {
              type: "warn",
              tag: "twinkleblock"
            });
            if (restore) {
              restore();
            }
            return;
          }
          if (!blockoptions.reason) {
            void mw.notify(window.wgULS("请提供封禁理由！", "請提供封鎖理由！"), {
              type: "warn",
              tag: "twinkleblock"
            });
            if (restore) {
              restore();
            }
            return;
          }
          Morebits.status.init(statusContainer);
          const statusElement = new Morebits.status(window.wgULS("执行封禁", "執行封鎖"));
          blockoptions.action = "block";
          blockoptions.user = relevantUserName;
          blockoptions.anononly = blockoptions.hardblock ? void 0 : true;
          blockoptions.allowusertalk = blockoptions.disabletalk ? void 0 : true;
          const query = {
            format: "json",
            action: "query",
            list: "blocks|logevents",
            letype: "block",
            lelimit: 1,
            letitle: "User:".concat(blockoptions.user)
          };
          if (mw.util.isIPAddress(blockoptions.user, true)) {
            query.bkip = blockoptions.user;
          } else {
            query.bkusers = blockoptions.user;
            query.list += "|users";
            query.usprop = "groups";
            query.ususers = blockoptions.user;
            query.meta = "tokens";
            query.type = "userrights";
          }
          void api.get(query).then((data) => {
            let [block] = data.query.blocks;
            if (data.query.blocks.length > 1 && block.user !== relevantUserName) {
              [, block] = data.query.blocks;
            }
            const [logevents] = data.query.logevents;
            const user = data.query.users ? data.query.users[0] : null;
            const logid = data.query.logevents.length ? logevents.logid : false;
            if (logid !== Twinkle.block.blockLogId || !!block !== !!Twinkle.block.currentBlockInfo) {
              let message = blockoptions.user + window.wgULS("的封禁状态已被修改。", "的封鎖狀態已被修改。");
              if (block) {
                message += window.wgULS("新状态：", "新狀態：");
              } else {
                message += window.wgULS("最新日志：", "最新日誌：");
              }
              let logExpiry = "";
              if (logevents.params.duration) {
                if (logevents.params.duration === "infinity") {
                  logExpiry = window.wgULS("无限期", "無限期");
                } else {
                  const expiryDate = new Morebits.date(logevents.params.expiry);
                  logExpiry += (expiryDate.isBefore(/* @__PURE__ */ new Date()) ? window.wgULS("过期于", "過期於") : "直到") + expiryDate.calendar(UTC8_OFFSET_MINUTES);
                }
              } else {
                logExpiry = "於".concat(new Morebits.date(logevents.timestamp).calendar(UTC8_OFFSET_MINUTES));
              }
              message += "由".concat(logevents.user).concat(window.wgULS("以“", "以「")).concat(logevents.comment).concat(window.wgULS("”", "」")).concat(blockActionText[logevents.action]).concat(logExpiry).concat(window.wgULS("，你想要以你的设置更改封禁吗？", "，你想要以你的設定變更封鎖嗎？"));
              if (!confirm(message)) {
                Morebits.status.info(window.wgULS("执行封禁", "執行封鎖"), window.wgULS("用户取消操作", "使用者取消操作"));
                return;
              }
              blockoptions.reblock = 1;
            }
            const groupsCanBeRemoved = ["autopatrolled", "confirmed", "rnrsverify-exempt", "massmessage-sender", "patroller", "templateeditor", "importer"];
            let groupsToBeRemoved = [];
            if (user && Morebits.string.isInfinity(blockoptions.expiry)) {
              groupsToBeRemoved = user.groups.filter((group) => {
                return groupsCanBeRemoved.includes(group);
              });
            }
            blockoptions.tags = Twinkle.changeTags;
            blockoptions.token = mw.user.tokens.get("csrfToken");
            const mbApi = new Morebits.wiki.api(window.wgULS("执行封禁", "執行封鎖"), blockoptions, () => {
              statusElement.info("完成");
              if (toWarn) {
                Twinkle.block.callback.issue_template(templateoptions);
              }
              if (toClosevip) {
                const vipPage = new Morebits.wiki.page("LIB_talk:报告当前破坏", window.wgULS("关闭请求", "關閉請求"));
                vipPage.setFollowRedirect(true);
                vipPage.setCallbackParameters(blockoptions);
                vipPage.load(Twinkle.block.callback.closeRequest);
              }
              if (groupsToBeRemoved.length > 0) {
                const rightStatusElement = new Morebits.status(window.wgULS("移除权限", "移除權限"));
                if (confirm(window.wgULS("该用户有以下权限：", "該使用者有以下權限：") + groupsToBeRemoved.join("、") + window.wgULS("，您是否想要同时移除这些权限？", "，您是否想要同時移除這些權限？"))) {
                  const revokeOptions = {
                    action: "userrights",
                    user: blockoptions.user,
                    remove: groupsToBeRemoved.join("|"),
                    reason: window.wgULS("用户已被无限期封禁", "使用者已被無限期封鎖"),
                    token: data.query.tokens.userrightstoken,
                    tags: Twinkle.changeTags
                  };
                  const mrApi = new Morebits.wiki.api(window.wgULS("移除权限", "移除權限"), revokeOptions, () => {
                    rightStatusElement.info("已移除".concat(groupsToBeRemoved.join("、")));
                  });
                  mrApi.post();
                } else {
                  rightStatusElement.error(window.wgULS("用户取消操作。", "使用者取消操作。"));
                }
              }
            });
            mbApi.post();
          });
        } else if (toWarn) {
          Morebits.status.init(statusContainer);
          Twinkle.block.callback.issue_template(templateoptions);
        }
        if (toTag || toProtect) {
          Morebits.status.init(statusContainer);
          const userPage = "User:".concat(mw.config.get("wgRelevantUserName"));
          const ysarchives_page = new Morebits.wiki.page(userPage, window.wgULS("标记或保护用户页", "標記或保護使用者頁面"));
          ysarchives_page.setCallbackParameters(params);
          ysarchives_page.load(Twinkle.block.callback.taguserpage);
        }
        if (toUnblock) {
          if (!unblockoptions.reason) {
            void mw.notify(window.wgULS("请提供解除封禁理由！", "請提供解除封鎖理由！"), {
              type: "warn",
              tag: "twinkleblock"
            });
            if (restore) {
              restore();
            }
            return;
          }
          Morebits.status.init(statusContainer);
          const unblockStatusElement = new Morebits.status(window.wgULS("执行解除封禁", "執行解除封鎖"));
          unblockoptions.action = "unblock";
          unblockoptions.user = mw.config.get("wgRelevantUserName");
          unblockoptions.tags = Twinkle.changeTags;
          unblockoptions.token = mw.user.tokens.get("csrfToken");
          const unblockMbApi = new Morebits.wiki.api(window.wgULS("执行解除封禁", "執行解除封鎖"), unblockoptions, () => {
            unblockStatusElement.info("完成");
          });
          unblockMbApi.post();
        }
        if (!toBlock && !toWarn && !toTag && !toProtect && !toUnblock) {
          void mw.notify(window.wgULS("请给Twinkle点事做！", "請給Twinkle點事做！"), {
            type: "warn",
            tag: "twinkleblock"
          });
          if (restore) {
            restore();
          }
        }
      };
      Twinkle.block.callback.taguserpage = (pageobj) => {
        const params = pageobj.getCallbackParameters();
        const statelem = pageobj.getStatusElement();
        if (params.actiontype.includes("tag")) {
          const tags = [];
          var _iterator15 = _createForOfIteratorHelper(params.tag), _step15;
          try {
            for (_iterator15.s(); !(_step15 = _iterator15.n()).done; ) {
              const tag = _step15.value;
              let tagtext = "{{".concat(tag);
              switch (tag) {
                case "Blocked user":
                  break;
                case "Sockpuppet":
                  tagtext += "\n| 1 = ".concat(params.sppUsername.trim());
                  tagtext += "\n| 2 = ".concat(params.sppType.trim());
                  if (params.sppEvidence.trim()) {
                    tagtext += "\n| evidence = ".concat(params.sppEvidence.trim());
                  }
                  tagtext += "\n| locked = no";
                  tagtext += "\n| notblocked = no";
                  tagtext += "\n";
                  break;
                case "Sockpuppeteer":
                  tagtext += "\n| 1 = blocked";
                  tagtext += "\n| checked = ".concat(params.spmChecked ? "yes" : "");
                  if (params.spmEvidence.trim()) {
                    tagtext += "\n| evidence = ".concat(params.spmEvidence.trim());
                  }
                  tagtext += "\n";
                  break;
                default:
                  void mw.notify(window.wgULS("未知的用户页模板！", "未知的使用者頁面模板！"), {
                    type: "warn",
                    tag: "twinkleblock"
                  });
                  continue;
              }
              tagtext += "}}";
              tags[tags.length] = tagtext;
            }
          } catch (err) {
            _iterator15.e(err);
          } finally {
            _iterator15.f();
          }
          const text = tags.join("\n");
          pageobj.setPageText(text);
          pageobj.setEditSummary(window.wgULS("标记被永久封禁的用户页", "標記被永久封鎖的使用者頁面"));
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.save(() => {
            Morebits.status.info(window.wgULS("标记用户页", "標記使用者頁面"), "完成");
            statelem.status(window.wgULS("正在保护页面", "正在保護頁面"));
            pageobj.load(Twinkle.block.callback.protectuserpage);
          });
        } else {
          Twinkle.block.callback.protectuserpage(pageobj);
        }
      };
      Twinkle.block.callback.protectuserpage = (pageobj) => {
        const params = pageobj.getCallbackParameters();
        const statelem = pageobj.getStatusElement();
        if (params.actiontype.includes("protect")) {
          if (pageobj.exists()) {
            pageobj.setEditProtection("sysop", "indefinite");
            pageobj.setMoveProtection("sysop", "indefinite");
          } else {
            pageobj.setCreateProtection("sysop", "indefinite");
          }
          pageobj.setEditSummary(window.wgULS("被永久封禁的用户页", "被永久封鎖的使用者頁面"));
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.protect(() => {
            Morebits.status.info(window.wgULS("保护用户页", "保護使用者頁面"), pageobj.exists() ? window.wgULS("已全保护", "已全保護") : window.wgULS("已白纸保护", "已白紙保護"));
            statelem.info("全部完成");
          });
        } else {
          statelem.info("全部完成");
        }
      };
      Twinkle.block.callback.issue_template = (formData) => {
        const userTalkPage = "User_talk:".concat(mw.config.get("wgRelevantUserName"));
        const params = {
          ...formData,
          messageData: Twinkle.block.blockPresetsInfo[formData.template],
          usertalk_summary: Twinkle.block.blockPresetsInfo[formData.preset || formData.template].summary,
          reason: formData.block_reason,
          disabletalk: formData.notalk,
          noemail: formData.noemail_template,
          nocreate: formData.nocreate_template
        };
        Morebits.wiki.actionCompleted.redirect = userTalkPage;
        Morebits.wiki.actionCompleted.notice = window.wgULS("完成，将在几秒后加载用户讨论页", "完成，將在幾秒後載入使用者討論頁");
        const ysarchives_page = new Morebits.wiki.page(userTalkPage, window.wgULS("用户讨论页修改", "使用者討論頁修改"));
        ysarchives_page.setCallbackParameters(params);
        ysarchives_page.load(Twinkle.block.callback.main);
      };
      Twinkle.block.callback.closeRequest = (vipPage) => {
        const params = vipPage.getCallbackParameters();
        let text = vipPage.getPageText();
        const statusElement = vipPage.getStatusElement();
        const userName = mw.config.get("wgRelevantUserName");
        const expiryText = Morebits.string.formatTime(params.expiry);
        const comment = "{{Blocked|".concat(Morebits.string.isInfinity(params.expiry) ? "indef" : expiryText, "}}。");
        const requestList = text.split(/(?=\n===.+===\s*\n)/);
        let found = false;
        let hidename = false;
        const vipRe = new RegExp("{{\\s*[Vv]andal\\s*\\|\\s*(1\\s*=\\s*)?".concat(Morebits.pageNameRegex(userName), "\\s*(\\|\\s*hidename\\s*=[^|]+)?}}"), "m");
        var _iterator16 = _createForOfIteratorHelper(requestList), _step16;
        try {
          for (_iterator16.s(); !(_step16 = _iterator16.n()).done; ) {
            let request = _step16.value;
            if (vipRe.exec(request)) {
              hidename = /\|\s*hidename\s*=[^|]+/.test(request);
              request = request.trimEnd();
              let newText = request.replace(/^(\*\s*处理：)[ \t]*(<!-- 非管理員僅可標記已執行的封禁，針對提報的意見請放在下一行 -->)?[ \t]*$/m, "$1".concat(comment, "--~~").concat("~~"));
              if (request === newText) {
                newText = "".concat(request, "\n* 处理：").concat(comment, "--~~").concat("~~");
              }
              request = "".concat(newText, "\n");
              found = true;
              break;
            }
          }
        } catch (err) {
          _iterator16.e(err);
        } finally {
          _iterator16.f();
        }
        if (!found) {
          statusElement.warn(window.wgULS("没有找到相关的请求", "沒有找到相關的請求"));
          return;
        }
        text = requestList.join("");
        let summary;
        if (hidename) {
          summary = window.wgULS("标记为已处理", "標記為已處理");
        } else {
          summary = "/* ".concat(userName, " */ ");
          if (Morebits.string.isInfinity(params.expiry)) {
            summary += window.wgULS("不限期封禁", "不限期封鎖");
          } else {
            summary += window.wgULS("封禁", "封鎖") + expiryText;
          }
        }
        vipPage.setEditSummary(summary);
        vipPage.setChangeTags(Twinkle.changeTags);
        vipPage.setPageText(text);
        vipPage.save();
      };
      Twinkle.block.callback.getBlockNoticeWikitext = (params) => {
        let text = "{{";
        const settings = Twinkle.block.blockPresetsInfo[params.template];
        if (settings.nonstandard) {
          text += params.template;
        } else {
          text += "subst:".concat(params.template);
          if (params.article && settings.pageParam) {
            text += "|page=".concat(params.article);
          }
          if (!/te?mp|^\s*$|min/.exec(params.expiry)) {
            if (params.indefinite) {
              text += "|indef=yes";
            } else if (!params.blank_duration) {
              text += "|time=".concat(Morebits.string.formatTime(params.expiry));
            }
          }
          if (!Twinkle.block.isRegistered && !params.hardblock) {
            text += "|anon=yes";
          }
          if (params.reason) {
            text += "|reason=".concat(params.reason);
          }
          if (params.disabletalk) {
            text += "|notalk=yes";
          }
          if (params.partial) {
            if (params.pagerestrictions.length || params.namespacerestrictions.length) {
              const makeSentence = (array) => {
                if (array.length < 3) {
                  return array.join("和");
                }
                const last = array.pop();
                return "".concat(array.join("、"), "和").concat(last);
              };
              text += "|area=某些";
              if (params.pagerestrictions.length) {
                text += "頁面（".concat(makeSentence(params.pagerestrictions.map((p) => {
                  return "[[:".concat(p, "]]");
                })));
                text += params.namespacerestrictions.length ? "）和某些" : "）";
              }
              if (params.namespacerestrictions.length) {
                const namespaceNames = params.namespacerestrictions.map((id) => {
                  return menuFormattedNamespaces[id];
                });
                text += "".concat(window.wgULS("[[Help:命名空间|命名空间]]（", "[[Help:命名空間|命名空間]]（") + makeSentence(namespaceNames), "）");
              }
            } else if (params.area) {
              text += "|area=".concat(params.area);
            } else {
              if (params.noemail) {
                text += "|email=yes";
              }
              if (params.nocreate) {
                text += "|accountcreate=yes";
              }
            }
          }
        }
        if (settings.sig) {
          text += "|sig=".concat(settings.sig);
        }
        return "".concat(text, "}}");
      };
      Twinkle.block.callback.main = (pageobj) => {
        const params = pageobj.getCallbackParameters();
        const date = new Morebits.date(pageobj.getLoadTime());
        const {
          messageData
        } = params;
        let text;
        params.indefinite = Morebits.string.isInfinity(params.expiry);
        if (Twinkle.getPref("blankTalkpageOnIndefBlock") && params.template !== "uw-lblock" && params.indefinite) {
          Morebits.status.info(window.wgULS("信息", "資訊"), window.wgULS("根据参数设置清空讨论页并为日期创建新2级标题", "根據偏好設定清空討論頁並為日期建立新2級標題"));
          text = "".concat(date.monthHeader(), "\n");
        } else {
          text = pageobj.getPageText();
          const dateHeaderRegex = date.monthHeaderRegex();
          let dateHeaderRegexLast;
          let dateHeaderRegexResult;
          while ((dateHeaderRegexLast = dateHeaderRegex.exec(text)) !== null) {
            dateHeaderRegexResult = dateHeaderRegexLast;
          }
          const lastHeaderIndex = text.lastIndexOf("\n==") + 1;
          if (text.length > 0) {
            text += "\n\n";
          }
          if (!dateHeaderRegexResult || dateHeaderRegexResult.index !== lastHeaderIndex) {
            Morebits.status.info(window.wgULS("信息", "資訊"), window.wgULS("未找到当月的二级标题，将创建新的", "未找到當月的二級標題，將建立新的"));
            text += "".concat(date.monthHeader(), "\n");
          }
        }
        params.expiry = params.template_expiry === void 0 ? params.expiry : params.template_expiry;
        text += Twinkle.block.callback.getBlockNoticeWikitext(params);
        let summary = params.usertalk_summary;
        if (messageData.suppressArticleInSummary !== true && params.article) {
          summary += "".concat(window.wgULS("，于", "，於"), "[[:").concat(params.article, "]]");
        }
        pageobj.setPageText(text);
        pageobj.setEditSummary(summary);
        pageobj.setChangeTags(Twinkle.changeTags);
        pageobj.setWatchlist(Twinkle.getPref("watchBlockNotices"));
        pageobj.save();
      };
      Twinkle.addInitCallback(Twinkle.block, "block");
    })();
  }
});
var import_vue19;
var import_codex6;
var import_vue20;
var TwTalkbackDialog_default;
var init_TwTalkbackDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwTalkbackDialog.vue?type=script"() {
    import_vue19 = require("vue");
    import_codex6 = require("@wikimedia/codex");
    import_vue20 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwTalkbackDialog_default = /* @__PURE__ */ (0, import_vue19.defineComponent)({
      __name: "TwTalkbackDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        noticeboards: {
          type: Array,
          required: true
        },
        defaultNoticeboard: {
          type: String,
          required: false
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "preview", "targetChanged", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        var _ref2, _props$defaultNoticeb, _props$noticeboards$;
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue20.ref)(true);
        const target = (0, import_vue20.ref)("mytalk");
        const page = (0, import_vue20.ref)("");
        const section = (0, import_vue20.ref)("");
        const message = (0, import_vue20.ref)("");
        const noticeboard = (0, import_vue20.ref)((_ref2 = (_props$defaultNoticeb = props.defaultNoticeboard) !== null && _props$defaultNoticeb !== void 0 ? _props$defaultNoticeb : (_props$noticeboards$ = props.noticeboards[0]) === null || _props$noticeboards$ === void 0 ? void 0 : _props$noticeboards$.value) !== null && _ref2 !== void 0 ? _ref2 : "");
        const submitting = (0, import_vue20.ref)(false);
        const statusRef = (0, import_vue20.ref)(null);
        const previewBox = (0, import_vue20.ref)(null);
        const targetOptions = [{
          value: "mytalk",
          label: uls("回复：我的讨论页", "回覆：我的討論頁")
        }, {
          value: "usertalk",
          label: uls("回复：其他用户的讨论页", "回覆：其他使用者的討論頁")
        }, {
          value: "other",
          label: uls("回复：其它页面", "回覆：其它頁面")
        }, {
          value: "see",
          label: uls("邀请讨论", "邀請討論")
        }, {
          value: "notice",
          label: "通告板通知"
        }, {
          value: "mail",
          label: uls("“有新邮件”", "「有新郵件」")
        }];
        const noticeboardItems = (0, import_vue20.computed)(() => props.noticeboards.map((item) => ({
          value: item.value,
          label: item.label
        })));
        const showOptout = (0, import_vue20.computed)(() => ["usertalk", "other", "mytalk"].includes(target.value));
        const showNoticeboard = (0, import_vue20.computed)(() => target.value === "notice");
        const showPageInput = (0, import_vue20.computed)(() => ["usertalk", "other", "see"].includes(target.value));
        const showMessage = (0, import_vue20.computed)(() => target.value !== "notice");
        const pageLabel = (0, import_vue20.computed)(() => target.value === "usertalk" ? uls("用户（必填）", "使用者（必填）") : uls("完整页面名", "完整頁面名"));
        const sectionLabel = (0, import_vue20.computed)(() => target.value === "mail" ? uls("电子邮件主题（可选）", "電子郵件主題（可選）") : uls("章节（可选）", "章節（可選）"));
        const buildParams = () => {
          var _mw$config$get;
          return {
            tbtarget: target.value,
            page: target.value === "notice" ? noticeboard.value : showPageInput.value ? page.value : (_mw$config$get = mw.config.get("wgUserName")) !== null && _mw$config$get !== void 0 ? _mw$config$get : "",
            section: section.value,
            message: message.value.trim()
          };
        };
        const primaryAction = (0, import_vue20.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS4, _statusRef$value4;
          if (submitting.value) {
            return;
          }
          if (showPageInput.value && !page.value.trim()) {
            void mw.notify(uls("请填写页面名", "請填寫頁面名"), {
              type: "warn",
              tag: "friendlytalkback"
            });
            return;
          }
          submitting.value = true;
          emit("submit", buildParams(), (_statusRef$value$getS4 = (_statusRef$value4 = statusRef.value) === null || _statusRef$value4 === void 0 ? void 0 : _statusRef$value4.getStatusRoot()) !== null && _statusRef$value$getS4 !== void 0 ? _statusRef$value$getS4 : null);
        };
        const onPreview = () => {
          emit("preview", buildParams(), previewBox.value);
        };
        (0, import_vue20.watch)(target, () => {
          emit("targetChanged", previewBox.value);
        });
        (0, import_vue20.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          target,
          page,
          section,
          message,
          noticeboard,
          submitting,
          statusRef,
          previewBox,
          targetOptions,
          noticeboardItems,
          showOptout,
          showNoticeboard,
          showPageInput,
          showMessage,
          pageLabel,
          sectionLabel,
          buildParams,
          primaryAction,
          submit,
          onPreview,
          get CdxButton() {
            return import_codex6.CdxButton;
          },
          get CdxField() {
            return import_codex6.CdxField;
          },
          get CdxRadio() {
            return import_codex6.CdxRadio;
          },
          get CdxSelect() {
            return import_codex6.CdxSelect;
          },
          get CdxTextArea() {
            return import_codex6.CdxTextArea;
          },
          get CdxTextInput() {
            return import_codex6.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwTalkbackDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwTalkbackDialog.vue?type=style&index=0"() {
  }
});
function render6(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue21.openBlock)(), (0, import_vue21.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[5] || (_cache[5] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue21.withCtx)(() => [(0, import_vue21.createVNode)($setup["CdxField"], {
      "is-fieldset": ""
    }, {
      label: (0, import_vue21.withCtx)(() => [(0, import_vue21.createTextVNode)(
        (0, import_vue21.toDisplayString)($setup.uls("回复类型", "回覆類型")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue21.withCtx)(() => [((0, import_vue21.openBlock)(), (0, import_vue21.createElementBlock)(
        import_vue21.Fragment,
        null,
        (0, import_vue21.renderList)($setup.targetOptions, (option) => {
          return (0, import_vue21.createVNode)($setup["CdxRadio"], {
            key: option.value,
            modelValue: $setup.target,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.target = $event),
            name: "twinkle-talkback-target",
            "input-value": option.value,
            disabled: $setup.submitting
          }, {
            default: (0, import_vue21.withCtx)(() => [(0, import_vue21.createTextVNode)(
              (0, import_vue21.toDisplayString)(option.label),
              1
              /* TEXT */
            )]),
            _: 2
            /* DYNAMIC */
          }, 1032, ["modelValue", "input-value", "disabled"]);
        }),
        64
        /* STABLE_FRAGMENT */
      ))]),
      _: 1
      /* STABLE */
    }), (0, import_vue21.createVNode)($setup["CdxField"], {
      "is-fieldset": ""
    }, {
      label: (0, import_vue21.withCtx)(() => [..._cache[6] || (_cache[6] = [(0, import_vue21.createTextVNode)(
        "工作区",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue21.withCtx)(() => [$setup.showOptout ? ((0, import_vue21.openBlock)(), (0, import_vue21.createElementBlock)("div", _hoisted_16)) : (0, import_vue21.createCommentVNode)("v-if", true), $setup.showNoticeboard ? ((0, import_vue21.openBlock)(), (0, import_vue21.createBlock)($setup["CdxField"], {
        key: 1
      }, {
        label: (0, import_vue21.withCtx)(() => [..._cache[7] || (_cache[7] = [(0, import_vue21.createTextVNode)(
          "通告板：",
          -1
          /* CACHED */
        )])]),
        default: (0, import_vue21.withCtx)(() => [(0, import_vue21.createVNode)($setup["CdxSelect"], {
          selected: $setup.noticeboard,
          "onUpdate:selected": _cache[1] || (_cache[1] = ($event) => $setup.noticeboard = $event),
          "menu-items": $setup.noticeboardItems,
          disabled: $setup.submitting
        }, null, 8, ["selected", "menu-items", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue21.createCommentVNode)("v-if", true), $setup.showPageInput ? ((0, import_vue21.openBlock)(), (0, import_vue21.createBlock)($setup["CdxField"], {
        key: 2
      }, {
        label: (0, import_vue21.withCtx)(() => [(0, import_vue21.createTextVNode)(
          (0, import_vue21.toDisplayString)($setup.pageLabel),
          1
          /* TEXT */
        )]),
        default: (0, import_vue21.withCtx)(() => [(0, import_vue21.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.page,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.page = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue21.createCommentVNode)("v-if", true), (0, import_vue21.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue21.withCtx)(() => [(0, import_vue21.createTextVNode)(
          (0, import_vue21.toDisplayString)($setup.sectionLabel),
          1
          /* TEXT */
        )]),
        default: (0, import_vue21.withCtx)(() => [(0, import_vue21.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.section,
          "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.section = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      }), $setup.showMessage ? ((0, import_vue21.openBlock)(), (0, import_vue21.createBlock)($setup["CdxField"], {
        key: 3
      }, {
        label: (0, import_vue21.withCtx)(() => [(0, import_vue21.createTextVNode)(
          (0, import_vue21.toDisplayString)($setup.uls("附加信息（可选）：", "附加資訊（可選）：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue21.withCtx)(() => [(0, import_vue21.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.message,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.message = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue21.createCommentVNode)("v-if", true)]),
      _: 1
      /* STABLE */
    }), (0, import_vue21.createVNode)($setup["CdxButton"], {
      disabled: $setup.submitting,
      weight: "quiet",
      onClick: $setup.onPreview
    }, {
      default: (0, import_vue21.withCtx)(() => [(0, import_vue21.createTextVNode)(
        (0, import_vue21.toDisplayString)($setup.uls("预览", "預覽")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["disabled"]), (0, import_vue21.createElementVNode)(
      "div",
      _hoisted_26,
      null,
      512
      /* NEED_PATCH */
    ), (0, import_vue21.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue21;
var _hoisted_16;
var _hoisted_26;
var init_TwTalkbackDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwTalkbackDialog.vue?type=template"() {
    import_vue21 = require("vue");
    _hoisted_16 = {
      key: 0,
      id: "twinkle-talkback-optout-message",
      class: "tw-talkback-optout"
    };
    _hoisted_26 = {
      ref: "previewBox",
      hidden: ""
    };
  }
});
//! src/Twinkle/modules/ui/TwTalkbackDialog.vue
var TwTalkbackDialog_default2;
var init_TwTalkbackDialog4 = __esm({
  "src/Twinkle/modules/ui/TwTalkbackDialog.vue"() {
    init_TwTalkbackDialog();
    init_TwTalkbackDialog2();
    init_TwTalkbackDialog3();
    TwTalkbackDialog_default.render = render6;
    TwTalkbackDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwTalkbackDialog.vue";
    TwTalkbackDialog_default.__scopeId = "data-v-cba7caa1";
    TwTalkbackDialog_default2 = TwTalkbackDialog_default;
  }
});
//! src/Twinkle/modules/friendlytalkback.js
var friendlytalkback_exports = {};
var import_vue22;
var init_friendlytalkback = __esm({
  "src/Twinkle/modules/friendlytalkback.js"() {
    "use strict";
    import_vue22 = require("vue");
    init_TwTalkbackDialog4();
    /*! Twinkle.js - friendlytalkback.js */
    (function friendlytalkback() {
      Twinkle.talkback = () => {
        if (!mw.config.get("wgRelevantUserName")) {
          return;
        }
        Twinkle.addPortletLink(Twinkle.talkback.callback, "通告", "friendly-talkback", window.wgULS("回复通告", "回覆通告"));
      };
      Twinkle.talkback.callback = () => {
        var _Object$entries$find;
        if (mw.config.get("wgRelevantUserName") === mw.config.get("wgUserName") && !confirm(window.wgULS("您寂寞到了要自己回复自己的程度么？", "您寂寞到了要自己回覆自己的程度麼？"))) {
          return;
        }
        const root = document.createElement("div");
        document.body.append(root);
        const noticeboards = Object.entries(Twinkle.talkback.noticeboards).map(([value, data]) => {
          return {
            value,
            label: data.label
          };
        });
        const defaultNoticeboard = (_Object$entries$find = Object.entries(Twinkle.talkback.noticeboards).find(([, data]) => {
          return data.defaultSelected;
        })) === null || _Object$entries$find === void 0 ? void 0 : _Object$entries$find[0];
        let previewer = null;
        const app = (0, import_vue22.createApp)({
          render: () => {
            return (0, import_vue22.h)(TwTalkbackDialog_default2, {
              title: window.wgULS("回复通告", "回覆通告"),
              noticeboards,
              defaultNoticeboard,
              footerLinks: [{
                text: window.wgULS("关于{{talkback}}", "關於{{talkback}}"),
                href: mw.util.getUrl("Template:Talkback")
              }, {
                text: window.wgULS("通告设置", "通告設定"),
                href: mw.util.getUrl("H:TW/PREF#talkback")
              }, {
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#talkback")
              }],
              onSubmit: (params, statusContainer) => {
                Twinkle.talkback.evaluate(params, statusContainer);
              },
              onPreview: (params, previewBox) => {
                if (previewer) {
                  previewer.closePreview();
                }
                previewer = new Morebits.wiki.preview(previewBox);
                const [noticetext] = Twinkle.talkback.getNoticeWikitext(params.tbtarget, params.page, params.section, params.message);
                previewer.beginRender(
                  noticetext,
                  "User_talk:".concat(mw.config.get("wgRelevantUserName"))
                  // Force wikitext/correct username
                );
              },
              onTargetChanged: () => {
                if (previewer) {
                  previewer.closePreview();
                }
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
        const query = {
          action: "query",
          prop: "extlinks",
          titles: "User talk:".concat(mw.config.get("wgRelevantUserName")),
          elquery: "userjs.invalid/noTalkback",
          ellimit: "1"
        };
        const ysarchives_api = new Morebits.wiki.api(window.wgULS("抓取退出通告信息", "抓取退出通告資訊"), query, Twinkle.talkback.callback.optoutStatus);
        ysarchives_api.post();
      };
      Twinkle.talkback.optout = "";
      Twinkle.talkback.callback.optoutStatus = (apiobj) => {
        const $el = $(apiobj.getXML()).find("el");
        if ($el.length) {
          Twinkle.talkback.optout = mw.config.get("wgRelevantUserName") + window.wgULS("不希望收到回复通告", "不希望收到回覆通告");
          const url = $el.text();
          const reason = mw.util.getParamValue("reason", url);
          Twinkle.talkback.optout += reason ? "：".concat(Morebits.string.appendPunctuation(reason)) : "。";
        }
        const optoutMessage = document.querySelector("#twinkle-talkback-optout-message");
        if (optoutMessage) {
          optoutMessage.textContent = Twinkle.talkback.optout;
        }
      };
      Twinkle.talkback.noticeboards = {
        affp: {
          label: "LIB:AF/FP（".concat(window.wgULS("过滤器处理/报告", "過濾器處理/報告"), "）"),
          title: window.wgULS("过滤器错误报告有新回应", "過濾器錯誤報告有新回應"),
          content: "".concat(window.wgULS("您的[[LIB_talk:过滤器处理/报告|过滤器错误报告]]已有回应，请前往查看。", "您的[[LIB_talk:过滤器处理/报告|過濾器錯誤報告]]已有回應，請前往查看。"), "--~~").concat("~~"),
          editSummary: window.wgULS("有关[[LIB_talk:过滤器处理/报告|过滤器错误报告]]的通知", "有關[[LIB_talk:过滤器处理/报告|過濾器錯誤報告]]的通知"),
          defaultSelected: true
        },
        sbl: {
          label: "Spam-blacklist",
          title: window.wgULS("垃圾链接黑名单请求有新回应", "垃圾連結黑名單請求有新回應"),
          content: "".concat(window.wgULS("您的[[LIB_talk:管理员告示板|垃圾链接黑名单请求]]已有回应，请前往查看。", "您的[[LIB_talk:管理员告示板|垃圾連結黑名單請求]]已有回應，請前往查看。"), "--~~").concat("~~"),
          editSummary: window.wgULS("有关[[LIB_talk:管理员告示板|垃圾链接黑名单请求]]的通知", "有關[[LIB_talk:管理员告示板|垃圾連結黑名單請求]]的通知")
        },
        shl: {
          label: "Spam-whitelist",
          title: window.wgULS("垃圾链接白名单请求有新回应", "垃圾連結白名單請求有新回應"),
          content: "".concat(window.wgULS("您的[[LIB_talk:管理员告示板|垃圾链接白名单请求]]已有回应，请前往查看。", "您的[[LIB_talk:管理员告示板|垃圾連結白名單請求]]已有回應，請前往查看。"), "--~~").concat("~~"),
          editSummary: window.wgULS("有关[[LIB_talk:管理员告示板|垃圾链接白名单请求]]的通知", "有關[[LIB_talk:管理员告示板|垃圾連結白名單請求]]的通知")
        }
      };
      Twinkle.talkback.evaluate = (params, statusContainer) => {
        const {
          tbtarget
        } = params;
        const {
          page
        } = params;
        const {
          section
        } = params;
        const {
          message
        } = params;
        let editSummary;
        switch (tbtarget) {
          case "notice":
            ({
              editSummary
            } = Twinkle.talkback.noticeboards[page]);
            break;
          case "mail":
            editSummary = window.wgULS("通知：有新邮件", "通知：有新郵件");
            break;
          case "see":
            editSummary = "".concat(window.wgULS("请看看", "請看看"), "[[:").concat(page).concat(section ? "#".concat(section) : "", "]]").concat(window.wgULS("上的讨论", "上的討論"));
            break;
          default:
            editSummary = "".concat(window.wgULS("回复通告", "回覆通告"), "（[[:");
            if (tbtarget !== "other" && !new RegExp("^\\s*".concat(Morebits.namespaceRegex(3), ":"), "i").test(page)) {
              editSummary += "User talk:";
            }
            editSummary += "".concat(page + (section ? "#".concat(section) : ""), "]])");
        }
        Morebits.status.init(statusContainer);
        const fullUserTalkPageName = "".concat(mw.config.get("wgFormattedNamespaces")[mw.config.get("wgNamespaceIds").user_talk], ":").concat(mw.config.get("wgRelevantUserName"));
        Morebits.wiki.actionCompleted.redirect = fullUserTalkPageName;
        Morebits.wiki.actionCompleted.notice = window.wgULS("回复通告完成，将在几秒内刷新页面", "回覆通告完成，將在幾秒內重新整理頁面");
        const text = "\n\n".concat(Twinkle.talkback.getNoticeWikitext(tbtarget, page, section, message)[0]);
        const talkpage = new Morebits.wiki.page(fullUserTalkPageName, window.wgULS("加入回复通告", "加入回覆通告"));
        talkpage.setEditSummary(editSummary);
        talkpage.setChangeTags(Twinkle.changeTags);
        talkpage.setAppendText(text);
        talkpage.setCreateOption("recreate");
        talkpage.setMinorEdit(Twinkle.getPref("markTalkbackAsMinor"));
        talkpage.setFollowRedirect(true);
        talkpage.append();
      };
      Twinkle.talkback.getNoticeWikitext = (tbtarget, page, section, message) => {
        let text;
        let title;
        let content;
        if (tbtarget === "notice") {
          ({
            title
          } = Twinkle.talkback.noticeboards[page]);
          content = Morebits.string.safeReplace(Twinkle.talkback.noticeboards[page].content, "$SECTION", section);
          text = "== ".concat(title, " ==\n").concat(content);
        } else if (tbtarget === "see") {
          title = page + window.wgULS("的相关讨论", "的相關討論");
          content = "{{".concat("subst:", "Please see|location=".concat(page).concat(section ? "#".concat(section) : "", "|more=").concat(message.trim(), "}}"));
          text = "{{".concat("subst:", "Please see|location=".concat(page).concat(section ? "#".concat(section) : "", "|more=").concat(message.trim(), "}}"));
        } else {
          text = "==";
          if (tbtarget === "mail") {
            title = Twinkle.getPref("mailHeading");
            content = "{{You've got mail|subject=".concat(section, "|ts=~~").concat("~", "~~}}");
            text += "".concat(Twinkle.getPref("mailHeading"), "==\n{{You've got mail|subject=").concat(section);
          } else {
            title = Twinkle.getPref("talkbackHeading").replace(/^\s*=+\s*(.*?)\s*=+$\s*/, "$1");
            content = "{{talkback|".concat(page).concat(section ? "|".concat(section) : "");
            text += "".concat(Twinkle.getPref("talkbackHeading").replace(/^\s*=+\s*(.*?)\s*=+$\s*/, "$1"), "==\n{{talkback|").concat(page).concat(section ? "|".concat(section) : "");
          }
          content += "|ts=~~".concat("~", "~~}}");
          text += "|ts=~~".concat("~", "~~}}");
          if (message) {
            content += "\n".concat(message);
            text += "\n".concat(message, "  ~~").concat("~~");
          } else if (Twinkle.getPref("insertTalkbackSignature")) {
            text += "\n~~".concat("~~");
          }
        }
        return [text, title, content];
      };
      Twinkle.addInitCallback(Twinkle.talkback, "talkback");
    })();
  }
});
//! src/Twinkle/modules/ui/twinkleGlobal.ts
var twinkle2;
var init_twinkleGlobal = __esm({
  "src/Twinkle/modules/ui/twinkleGlobal.ts"() {
    "use strict";
    twinkle2 = window.Twinkle;
  }
});
var import_vue23;
var import_codex7;
var import_vue24;
var TwSpeedyDialog_default;
var init_TwSpeedyDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwSpeedyDialog.vue?type=script"() {
    import_vue23 = require("vue");
    import_codex7 = require("@wikimedia/codex");
    import_vue24 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_twinkleGlobal();
    init_useUls();
    TwSpeedyDialog_default = /* @__PURE__ */ (0, import_vue23.defineComponent)({
      __name: "TwSpeedyDialog",
      props: {
        isSysop: {
          type: Boolean,
          required: true
        },
        hasCSD: {
          type: Boolean,
          required: true
        },
        namespace: {
          type: Number,
          required: true
        },
        isRedirect: {
          type: Boolean,
          required: true
        },
        isIPUserTalk: {
          type: Boolean,
          required: true
        },
        pageContentModel: {
          type: String,
          required: true
        },
        radioClick: {
          type: Boolean,
          required: true
        },
        deleteSysopDefaultToDelete: {
          type: Boolean,
          required: true
        },
        deleteTalkPageOnDelete: {
          type: Boolean,
          required: true
        },
        deleteRedirectsOnDelete: {
          type: Boolean,
          required: true
        },
        hasCSDReason: {
          type: String,
          required: true
        },
        enlargeG7: {
          type: Boolean,
          required: true
        },
        priorCountText: {
          type: [String, null],
          required: true
        },
        priorCountColor: {
          type: String,
          required: true
        },
        customList: {
          type: Array,
          required: true
        },
        articleList: {
          type: Array,
          required: true
        },
        userList: {
          type: Array,
          required: true
        },
        usertalkList: {
          type: Array,
          required: true
        },
        fileList: {
          type: Array,
          required: true
        },
        categoryList: {
          type: Array,
          required: true
        },
        draftList: {
          type: Array,
          required: true
        },
        talkList: {
          type: Array,
          required: true
        },
        generalList: {
          type: Array,
          required: true
        },
        redirectList: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue24.ref)(true);
        const submitting = (0, import_vue24.ref)(false);
        const statusRef = (0, import_vue24.ref)(null);
        const tagOnly = (0, import_vue24.ref)(props.isSysop ? !(props.hasCSD || props.deleteSysopDefaultToDelete) : true);
        const talkpage = (0, import_vue24.ref)(props.deleteTalkPageOnDelete);
        const redirects = (0, import_vue24.ref)(props.deleteRedirectsOnDelete);
        const delmultiple = (0, import_vue24.ref)(false);
        const openusertalk = (0, import_vue24.ref)(false);
        const notify = (0, import_vue24.ref)(props.isSysop ? tagOnly.value : true);
        const blank = (0, import_vue24.ref)(false);
        const salting = (0, import_vue24.ref)(false);
        const multiple = (0, import_vue24.ref)(false);
        const selectedCsd = (0, import_vue24.ref)([]);
        const subgroupValues = (0, import_vue24.reactive)({});
        if (props.hasCSDReason) {
          subgroupValues["reason_1"] = props.hasCSDReason;
          selectedCsd.value = ["reason"];
        }
        const sysopMode = (0, import_vue24.computed)(() => props.isSysop && !tagOnly.value);
        const isMultiple = (0, import_vue24.computed)(() => sysopMode.value ? delmultiple.value : multiple.value);
        const submitText = (0, import_vue24.computed)(() => sysopMode.value ? uls("删除页面", "刪除頁面") : uls("标记页面", "標記頁面"));
        const onTagOnlyChange = (value) => {
          tagOnly.value = value === true;
          if (tagOnly.value) {
            talkpage.value = false;
            redirects.value = false;
            delmultiple.value = false;
            openusertalk.value = false;
            notify.value = true;
            multiple.value = false;
            salting.value = false;
          } else {
            talkpage.value = props.deleteTalkPageOnDelete;
            redirects.value = true;
            notify.value = false;
          }
        };
        const toggleSelection = (value, modelValue) => {
          if (isMultiple.value) {
            if (Array.isArray(modelValue)) {
              selectedCsd.value = modelValue.filter((item) => typeof item === "string");
            } else if (modelValue === true) {
              if (!selectedCsd.value.includes(value)) {
                selectedCsd.value.push(value);
              }
            } else if (modelValue === false) {
              selectedCsd.value = selectedCsd.value.filter((item) => item !== value);
            }
          } else {
            selectedCsd.value = value === null ? [] : [value];
          }
        };
        const filterCriteria = (list) => {
          const multipleMode = isMultiple.value;
          const sysop = sysopMode.value;
          const result = [];
          var _iterator17 = _createForOfIteratorHelper(list !== null && list !== void 0 ? list : []), _step17;
          try {
            for (_iterator17.s(); !(_step17 = _iterator17.n()).done; ) {
              const raw = _step17.value;
              const criterion = {
                ...raw
              };
              if (multipleMode) {
                if (criterion.hideWhenMultiple) {
                  continue;
                }
                if (criterion.hideSubgroupWhenMultiple) {
                  criterion.subgroup = null;
                }
              } else {
                if (criterion.hideWhenSingle) {
                  continue;
                }
                if (criterion.hideSubgroupWhenSingle) {
                  criterion.subgroup = null;
                }
              }
              if (sysop) {
                if (criterion.hideWhenSysop) {
                  continue;
                }
                if (criterion.hideSubgroupWhenSysop) {
                  criterion.subgroup = null;
                }
              } else {
                if (criterion.hideWhenUser) {
                  continue;
                }
                if (criterion.hideSubgroupWhenUser) {
                  criterion.subgroup = null;
                }
              }
              if (props.isRedirect && criterion.hideWhenRedirect) {
                continue;
              }
              if (criterion.showInNamespaces && !criterion.showInNamespaces.includes(props.namespace)) {
                continue;
              } else if (criterion.hideInNamespaces && criterion.hideInNamespaces.includes(props.namespace)) {
                continue;
              }
              result.push(criterion);
            }
          } catch (err) {
            _iterator17.e(err);
          } finally {
            _iterator17.f();
          }
          return result;
        };
        const criteriaGroups = (0, import_vue24.computed)(() => {
          const groups = [];
          if (sysopMode.value) {
            groups.push({
              title: uls("自定义理由", "自訂理由"),
              items: filterCriteria(props.customList)
            });
          }
          switch (props.namespace) {
            case 0:
              groups.push({
                title: uls("条目", "條目"),
                items: filterCriteria(props.articleList)
              });
              break;
            case 2:
              groups.push({
                title: uls("用户页", "使用者頁面"),
                items: filterCriteria(props.userList)
              });
              break;
            case 3:
              if (props.isIPUserTalk) {
                groups.push({
                  title: uls("用户讨论页", "使用者討論頁"),
                  items: filterCriteria(props.usertalkList)
                });
              }
              break;
            case 6:
              groups.push({
                title: uls("文件", "檔案"),
                items: filterCriteria(props.fileList)
              });
              break;
            case 14:
              groups.push({
                title: uls("分类", "分類"),
                items: filterCriteria(props.categoryList)
              });
              break;
            case 302:
              groups.push({
                title: "草稿",
                items: filterCriteria(props.draftList)
              });
              break;
            default:
              break;
          }
          if (props.namespace % 2 === 1 && props.namespace !== 3) {
            groups.push({
              title: uls("讨论页", "討論頁"),
              items: filterCriteria(props.talkList)
            });
          }
          let general = props.generalList;
          if (!sysopMode.value) {
            general = [...props.customList, ...general];
          }
          groups.push({
            title: uls("常规", "常規"),
            items: filterCriteria(general)
          });
          if (props.isRedirect || props.isSysop) {
            groups.push({
              title: uls("重定向", "重新導向"),
              items: filterCriteria(props.redirectList)
            });
          }
          return groups.filter((group) => group.items.length > 0);
        });
        const subgroupList = (criterion) => {
          const subgroup = criterion.subgroup;
          if (!subgroup) {
            return [];
          }
          return Array.isArray(subgroup) ? subgroup : [subgroup];
        };
        const hasSubgroup = (criterion) => subgroupList(criterion).length > 0;
        const subgroupVisible = (criterion) => hasSubgroup(criterion) && selectedCsd.value.includes(criterion.value);
        (0, import_vue24.watch)(selectedCsd, () => {
          var _iterator18 = _createForOfIteratorHelper(criteriaGroups.value), _step18;
          try {
            for (_iterator18.s(); !(_step18 = _iterator18.n()).done; ) {
              const group = _step18.value;
              var _iterator19 = _createForOfIteratorHelper(group.items), _step19;
              try {
                for (_iterator19.s(); !(_step19 = _iterator19.n()).done; ) {
                  const criterion = _step19.value;
                  var _iterator20 = _createForOfIteratorHelper(subgroupList(criterion)), _step20;
                  try {
                    for (_iterator20.s(); !(_step20 = _iterator20.n()).done; ) {
                      const subgroup = _step20.value;
                      if (subgroupValues[subgroup.name] === void 0) {
                        subgroupValues[subgroup.name] = "";
                      }
                    }
                  } catch (err) {
                    _iterator20.e(err);
                  } finally {
                    _iterator20.f();
                  }
                }
              } catch (err) {
                _iterator19.e(err);
              } finally {
                _iterator19.f();
              }
            }
          } catch (err) {
            _iterator18.e(err);
          } finally {
            _iterator18.f();
          }
        }, {
          immediate: true
        });
        const getSubgroupValue = (name) => {
          var _subgroupValues$name;
          return (_subgroupValues$name = subgroupValues[name]) !== null && _subgroupValues$name !== void 0 ? _subgroupValues$name : "";
        };
        const setSubgroupValue = (name, value) => {
          subgroupValues[name] = value === null || value === void 0 ? "" : String(value);
        };
        const radioOpen = (criterion) => props.radioClick && !isMultiple.value && hasSubgroup(criterion) && selectedCsd.value.includes(criterion.value);
        const radioDisabled = (criterion) => {
          if (!props.radioClick || isMultiple.value) {
            return false;
          }
          if (hasSubgroup(criterion)) {
            return false;
          }
          return selectedCsd.value.some((value) => {
            return value !== criterion.value && hasSubgroup(findCriterion(value));
          });
        };
        const findCriterion = (value) => {
          var _iterator21 = _createForOfIteratorHelper(criteriaGroups.value), _step21;
          try {
            for (_iterator21.s(); !(_step21 = _iterator21.n()).done; ) {
              const group = _step21.value;
              const found = group.items.find((item) => item.value === value);
              if (found) {
                return found;
              }
            }
          } catch (err) {
            _iterator21.e(err);
          } finally {
            _iterator21.f();
          }
          return {
            label: value,
            value
          };
        };
        const onSelectionChange = (value, modelValue) => {
          if (modelValue === value) {
            selectedCsd.value = [value];
            if (sysopMode.value && !isMultiple.value) {
              var _twinkle2$speedy$norm;
              const normalized = (_twinkle2$speedy$norm = twinkle2.speedy.normalizeHash[value]) !== null && _twinkle2$speedy$norm !== void 0 ? _twinkle2$speedy$norm : value;
              const prefs = twinkle2.getPref("openUserTalkPageOnSpeedyDelete");
              openusertalk.value = Array.isArray(prefs) && prefs.includes(normalized);
            }
            if (props.radioClick && !isMultiple.value && !hasSubgroup(findCriterion(value))) {
              submit();
            }
          }
        };
        const fileHintVisible = (0, import_vue24.computed)(() => props.namespace === 6 && !sysopMode.value);
        const nonWikitextNotice = (0, import_vue24.computed)(() => !sysopMode.value && props.pageContentModel !== "wikitext");
        const primaryAction = (0, import_vue24.computed)(() => ({
          label: submitText.value,
          actionType: "progressive",
          disabled: submitting.value || nonWikitextNotice.value
        }));
        const buildParams = () => ({
          tagOnly: tagOnly.value,
          values: [...selectedCsd.value],
          subgroups: {
            ...subgroupValues
          },
          talkpage: talkpage.value,
          redirects: redirects.value,
          delmultiple: delmultiple.value,
          openusertalk: openusertalk.value,
          notify: notify.value,
          blank: blank.value,
          salting: salting.value,
          multiple: multiple.value
        });
        const submit = () => {
          var _statusRef$value$getS5, _statusRef$value5;
          if (submitting.value || nonWikitextNotice.value) {
            return;
          }
          if (selectedCsd.value.length === 0) {
            void mw.notify(uls("请选择一个理据！", "請選擇一個理據！"), {
              type: "warn",
              tag: "twinklespeedy"
            });
            return;
          }
          submitting.value = true;
          emit("submit", buildParams(), (_statusRef$value$getS5 = (_statusRef$value5 = statusRef.value) === null || _statusRef$value5 === void 0 ? void 0 : _statusRef$value5.getStatusRoot()) !== null && _statusRef$value$getS5 !== void 0 ? _statusRef$value$getS5 : null, () => {
            submitting.value = false;
          });
        };
        const usePrimaryAction = (0, import_vue24.computed)(() => !props.radioClick || isMultiple.value);
        const resolvedPrimaryAction = (0, import_vue24.computed)(() => usePrimaryAction.value ? primaryAction.value : void 0);
        const openUserTalkLinkLabel = uls("开启用户讨论页", "開啟使用者討論頁");
        const footerLinks = (0, import_vue24.computed)(() => [{
          text: uls("快速删除条例", "快速刪除條例"),
          href: mw.util.getUrl("LIB:CSD")
        }, {
          text: uls("速删设置", "速刪設定"),
          href: mw.util.getUrl("H:TW/PREF#speedy")
        }, {
          text: uls("Twinkle帮助", "Twinkle說明"),
          href: mw.util.getUrl("H:TW/DOC#speedy")
        }]);
        const specialSdUrl = (0, import_vue24.computed)(() => mw.util.getUrl("LIB:SPECIALSD"));
        const priorLogUrl = (0, import_vue24.computed)(() => mw.util.getUrl("Special:Log", {
          page: mw.config.get("wgPageName")
        }));
        const saltingTooltip = uls("选取后，快速删除模板后将附带 {{salt}} 标签，以请求执行删除的管理员进行白纸保护，仅在页面创建3次以上才选择此项。", "選取後，快速刪除模板後將附帶 {{salt}} 標籤，以請求執行刪除的管理員進行白紙保護，僅在頁面建立3次以上才選擇此項。");
        const __returned__ = {
          props,
          emit,
          open,
          submitting,
          statusRef,
          tagOnly,
          talkpage,
          redirects,
          delmultiple,
          openusertalk,
          notify,
          blank,
          salting,
          multiple,
          selectedCsd,
          subgroupValues,
          sysopMode,
          isMultiple,
          submitText,
          onTagOnlyChange,
          toggleSelection,
          filterCriteria,
          criteriaGroups,
          subgroupList,
          hasSubgroup,
          subgroupVisible,
          getSubgroupValue,
          setSubgroupValue,
          radioOpen,
          radioDisabled,
          findCriterion,
          onSelectionChange,
          fileHintVisible,
          nonWikitextNotice,
          primaryAction,
          buildParams,
          submit,
          usePrimaryAction,
          resolvedPrimaryAction,
          openUserTalkLinkLabel,
          footerLinks,
          specialSdUrl,
          priorLogUrl,
          saltingTooltip,
          get CdxButton() {
            return import_codex7.CdxButton;
          },
          get CdxCheckbox() {
            return import_codex7.CdxCheckbox;
          },
          get CdxRadio() {
            return import_codex7.CdxRadio;
          },
          get CdxSelect() {
            return import_codex7.CdxSelect;
          },
          get CdxTextInput() {
            return import_codex7.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwSpeedyDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwSpeedyDialog.vue?type=style&index=0"() {
  }
});
function render7(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue25.openBlock)(), (0, import_vue25.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $setup.uls("选择快速删除理由", "選擇快速刪除理由"),
    "script-name": "Twinkle",
    "footer-links": $setup.footerLinks,
    "primary-action": $setup.resolvedPrimaryAction,
    "onUpdate:open": _cache[8] || (_cache[8] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue25.withCtx)(() => [$props.isSysop ? ((0, import_vue25.openBlock)(), (0, import_vue25.createBlock)($setup["CdxCheckbox"], {
      key: 0,
      "model-value": $setup.tagOnly,
      title: $setup.uls("若您只想标记此页面而不是将其删除", "若您只想標記此頁面而不是將其刪除"),
      "onUpdate:modelValue": $setup.onTagOnlyChange
    }, {
      default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
        (0, import_vue25.toDisplayString)($setup.uls("只标记，不删除", "只標記，不刪除")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["model-value", "title"])) : (0, import_vue25.createCommentVNode)("v-if", true), $setup.sysopMode ? ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
      import_vue25.Fragment,
      {
        key: 1
      },
      [(0, import_vue25.createElementVNode)(
        "h4",
        _hoisted_17,
        (0, import_vue25.toDisplayString)($setup.uls("删除相关选项", "刪除相關選項")),
        1
        /* TEXT */
      ), $props.namespace % 2 === 0 && $props.namespace !== 2 ? ((0, import_vue25.openBlock)(), (0, import_vue25.createBlock)($setup["CdxCheckbox"], {
        key: 0,
        modelValue: $setup.talkpage,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.talkpage = $event),
        title: $setup.uls("删除时附带删除此页面的讨论页。", "刪除時附帶刪除此頁面的討論頁。")
      }, {
        default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
          (0, import_vue25.toDisplayString)($setup.uls("删除讨论页", "刪除討論頁")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "title"])) : (0, import_vue25.createCommentVNode)("v-if", true), (0, import_vue25.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.redirects,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.redirects = $event),
        title: $setup.uls("删除到此页的重定向。", "刪除到此頁的重新導向。")
      }, {
        default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
          (0, import_vue25.toDisplayString)($setup.uls("删除重定向", "刪除重新導向")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "title"]), (0, import_vue25.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.delmultiple,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.delmultiple = $event),
        title: $setup.uls("您可选择应用于该页的多个理由。", "您可選擇應用於該頁的多個理由。")
      }, {
        default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
          (0, import_vue25.toDisplayString)($setup.uls("应用多个理由删除", "應用多個理由刪除")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "title"]), (0, import_vue25.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.openusertalk,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.openusertalk = $event),
        title: $setup.openUserTalkLinkLabel
      }, {
        default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
          (0, import_vue25.toDisplayString)($setup.openUserTalkLinkLabel),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "title"])],
      64
      /* STABLE_FRAGMENT */
    )) : ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
      import_vue25.Fragment,
      {
        key: 2
      },
      [(0, import_vue25.createElementVNode)(
        "h4",
        _hoisted_27,
        (0, import_vue25.toDisplayString)($setup.uls("标记相关选项", "標記相關選項")),
        1
        /* TEXT */
      ), (0, import_vue25.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.notify,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.notify = $event),
        title: $setup.uls("一个通知模板将会被加入创建者的讨论页，若您启用了该理据的通知。", "一個通知模板將會被加入建立者的討論頁，若您啟用了該理據的通知。")
      }, {
        default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
          (0, import_vue25.toDisplayString)($setup.uls("如可能，通知创建者", "如可能，通知建立者")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "title"]), (0, import_vue25.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.blank,
        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.blank = $event),
        title: $setup.uls("在标记模板前，先清空页面，适用于严重破坏或负面生者传记等。", "在標記模板前，先清空頁面，適用於嚴重破壞或負面生者傳記等。")
      }, {
        default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
          (0, import_vue25.toDisplayString)($setup.uls("清空页面", "清空頁面")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "title"]), (0, import_vue25.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.salting,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.salting = $event),
        title: $setup.saltingTooltip
      }, {
        default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
          (0, import_vue25.toDisplayString)($setup.uls("同时标记以请求白纸保护", "同時標記以請求白紙保護")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "title"]), (0, import_vue25.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.multiple,
        "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.multiple = $event),
        title: $setup.uls("您可选择应用于该页的多个理由。", "您可選擇應用於該頁的多個理由。")
      }, {
        default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
          (0, import_vue25.toDisplayString)($setup.uls("应用多个理由", "應用多個理由")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "title"])],
      64
      /* STABLE_FRAGMENT */
    )), $props.priorCountText ? ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
      "div",
      {
        key: 3,
        class: "tw-speedy-prior",
        style: (0, import_vue25.normalizeStyle)({
          color: $props.priorCountColor
        })
      },
      [(0, import_vue25.createTextVNode)(
        (0, import_vue25.toDisplayString)($props.priorCountText) + " ",
        1
        /* TEXT */
      ), (0, import_vue25.createElementVNode)("a", {
        href: $setup.priorLogUrl,
        target: "_blank",
        rel: "noopener noreferrer"
      }, (0, import_vue25.toDisplayString)($setup.uls("（日志）", "（日誌）")), 9, _hoisted_35)],
      4
      /* STYLE */
    )) : (0, import_vue25.createCommentVNode)("v-if", true), $props.radioClick && $setup.isMultiple ? ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
      import_vue25.Fragment,
      {
        key: 4
      },
      [(0, import_vue25.createElementVNode)(
        "div",
        null,
        (0, import_vue25.toDisplayString)($setup.uls("当选择完成后，单击：", "當選擇完成後，點擊：")),
        1
        /* TEXT */
      ), (0, import_vue25.createVNode)($setup["CdxButton"], {
        action: "progressive",
        weight: "primary",
        onClick: $setup.submit
      }, {
        default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
          (0, import_vue25.toDisplayString)($setup.submitText),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      })],
      64
      /* STABLE_FRAGMENT */
    )) : (0, import_vue25.createCommentVNode)("v-if", true), ((0, import_vue25.openBlock)(true), (0, import_vue25.createElementBlock)(
      import_vue25.Fragment,
      null,
      (0, import_vue25.renderList)($setup.criteriaGroups, (group) => {
        return (0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
          import_vue25.Fragment,
          {
            key: group.title
          },
          [(0, import_vue25.createElementVNode)(
            "h4",
            _hoisted_44,
            (0, import_vue25.toDisplayString)(group.title),
            1
            /* TEXT */
          ), ((0, import_vue25.openBlock)(true), (0, import_vue25.createElementBlock)(
            import_vue25.Fragment,
            null,
            (0, import_vue25.renderList)(group.items, (criterion) => {
              var _$setup$selectedCsd$;
              return (0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
                import_vue25.Fragment,
                {
                  key: criterion.value
                },
                [!$setup.isMultiple ? ((0, import_vue25.openBlock)(), (0, import_vue25.createBlock)($setup["CdxRadio"], {
                  key: 0,
                  "model-value": (_$setup$selectedCsd$ = $setup.selectedCsd[0]) !== null && _$setup$selectedCsd$ !== void 0 ? _$setup$selectedCsd$ : "",
                  "input-value": criterion.value,
                  name: "tw-speedy-csd",
                  disabled: $setup.radioDisabled(criterion),
                  "onUpdate:modelValue": ($event) => $setup.onSelectionChange(criterion.value, $event)
                }, {
                  default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createElementVNode)(
                    "span",
                    {
                      class: (0, import_vue25.normalizeClass)({
                        "tw-speedy-g7": criterion.value === "g7" && $props.enlargeG7
                      })
                    },
                    (0, import_vue25.toDisplayString)(criterion.label),
                    3
                    /* TEXT, CLASS */
                  )]),
                  _: 2
                  /* DYNAMIC */
                }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"])) : ((0, import_vue25.openBlock)(), (0, import_vue25.createBlock)($setup["CdxCheckbox"], {
                  key: 1,
                  "model-value": $setup.selectedCsd,
                  "input-value": criterion.value,
                  name: "tw-speedy-csd",
                  "onUpdate:modelValue": ($event) => $setup.toggleSelection(criterion.value, $event)
                }, {
                  default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createElementVNode)(
                    "span",
                    {
                      class: (0, import_vue25.normalizeClass)({
                        "tw-speedy-g7": criterion.value === "g7" && $props.enlargeG7
                      })
                    },
                    (0, import_vue25.toDisplayString)(criterion.label),
                    3
                    /* TEXT, CLASS */
                  )]),
                  _: 2
                  /* DYNAMIC */
                }, 1032, ["model-value", "input-value", "onUpdate:modelValue"])), criterion.tooltip ? ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
                  "div",
                  _hoisted_52,
                  (0, import_vue25.toDisplayString)(criterion.tooltip),
                  1
                  /* TEXT */
                )) : (0, import_vue25.createCommentVNode)("v-if", true), $setup.subgroupVisible(criterion) ? ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)("div", _hoisted_62, [((0, import_vue25.openBlock)(true), (0, import_vue25.createElementBlock)(
                  import_vue25.Fragment,
                  null,
                  (0, import_vue25.renderList)($setup.subgroupList(criterion), (subgroup) => {
                    var _subgroup$list;
                    return (0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
                      import_vue25.Fragment,
                      {
                        key: subgroup.name
                      },
                      [subgroup.type === "input" ? ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
                        import_vue25.Fragment,
                        {
                          key: 0
                        },
                        [(0, import_vue25.createElementVNode)("label", {
                          for: "tw-speedy-".concat(subgroup.name)
                        }, (0, import_vue25.toDisplayString)(subgroup.label), 9, _hoisted_7), (0, import_vue25.createVNode)($setup["CdxTextInput"], {
                          id: "tw-speedy-".concat(subgroup.name),
                          "model-value": $setup.getSubgroupValue(subgroup.name),
                          "onUpdate:modelValue": ($event) => $setup.setSubgroupValue(subgroup.name, $event)
                        }, null, 8, ["id", "model-value", "onUpdate:modelValue"])],
                        64
                        /* STABLE_FRAGMENT */
                      )) : ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
                        import_vue25.Fragment,
                        {
                          key: 1
                        },
                        [(0, import_vue25.createElementVNode)("label", {
                          for: "tw-speedy-".concat(subgroup.name)
                        }, (0, import_vue25.toDisplayString)(subgroup.label), 9, _hoisted_8), (0, import_vue25.createVNode)($setup["CdxSelect"], {
                          id: "tw-speedy-".concat(subgroup.name),
                          selected: $setup.getSubgroupValue(subgroup.name),
                          "menu-items": ((_subgroup$list = subgroup.list) !== null && _subgroup$list !== void 0 ? _subgroup$list : []).map((item) => ({
                            value: item.value,
                            label: item.label
                          })),
                          "onUpdate:selected": ($event) => $setup.setSubgroupValue(subgroup.name, $event)
                        }, null, 8, ["id", "selected", "menu-items", "onUpdate:selected"])],
                        64
                        /* STABLE_FRAGMENT */
                      ))],
                      64
                      /* STABLE_FRAGMENT */
                    );
                  }),
                  128
                  /* KEYED_FRAGMENT */
                )), $setup.radioOpen(criterion) ? ((0, import_vue25.openBlock)(), (0, import_vue25.createBlock)($setup["CdxButton"], {
                  key: 0,
                  action: "progressive",
                  weight: "primary",
                  onClick: $setup.submit
                }, {
                  default: (0, import_vue25.withCtx)(() => [(0, import_vue25.createTextVNode)(
                    (0, import_vue25.toDisplayString)($setup.submitText),
                    1
                    /* TEXT */
                  )]),
                  _: 1
                  /* STABLE */
                })) : (0, import_vue25.createCommentVNode)("v-if", true)])) : (0, import_vue25.createCommentVNode)("v-if", true)],
                64
                /* STABLE_FRAGMENT */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))],
          64
          /* STABLE_FRAGMENT */
        );
      }),
      128
      /* KEYED_FRAGMENT */
    )), $setup.fileHintVisible ? ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
      "div",
      _hoisted_9,
      (0, import_vue25.toDisplayString)($setup.uls("标记CSD F1、F3、F5，请使用Twinkle的“图权”功能。", "標記CSD F1、F3、F5，請使用Twinkle的「圖權」功能。")),
      1
      /* TEXT */
    )) : (0, import_vue25.createCommentVNode)("v-if", true), !$setup.sysopMode ? ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)(
      "div",
      _hoisted_10,
      (0, import_vue25.toDisplayString)($setup.uls("提报侵权页面，请使用Twinkle的“侵权”功能。", "提報侵權頁面，請使用Twinkle的「侵權」功能。")),
      1
      /* TEXT */
    )) : (0, import_vue25.createCommentVNode)("v-if", true), $setup.nonWikitextNotice ? ((0, import_vue25.openBlock)(), (0, import_vue25.createElementBlock)("div", _hoisted_11, [(0, import_vue25.createTextVNode)(
      (0, import_vue25.toDisplayString)($setup.uls("Twinkle不支持在页面内容模型为", "Twinkle不支援在頁面內容模型為") + $props.pageContentModel + $setup.uls("的页面上挂上快速删除模板，请参见", "的頁面上掛上快速刪除模板，請參見")) + " ",
      1
      /* TEXT */
    ), (0, import_vue25.createElementVNode)("a", {
      href: $setup.specialSdUrl,
      target: "_blank",
      rel: "noopener noreferrer"
    }, (0, import_vue25.toDisplayString)($setup.uls("手动放置模板时的注意事项", "手動放置模板時的注意事項")), 9, _hoisted_122), _cache[9] || (_cache[9] = (0, import_vue25.createTextVNode)(
      " 。 ",
      -1
      /* CACHED */
    ))])) : (0, import_vue25.createCommentVNode)("v-if", true), (0, import_vue25.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue25;
var _hoisted_17;
var _hoisted_27;
var _hoisted_35;
var _hoisted_44;
var _hoisted_52;
var _hoisted_62;
var _hoisted_7;
var _hoisted_8;
var _hoisted_9;
var _hoisted_10;
var _hoisted_11;
var _hoisted_122;
var init_TwSpeedyDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwSpeedyDialog.vue?type=template"() {
    import_vue25 = require("vue");
    _hoisted_17 = {
      class: "tw-speedy-header"
    };
    _hoisted_27 = {
      class: "tw-speedy-header"
    };
    _hoisted_35 = ["href"];
    _hoisted_44 = {
      class: "tw-speedy-header"
    };
    _hoisted_52 = {
      key: 2,
      class: "tw-speedy-tooltip"
    };
    _hoisted_62 = {
      key: 3,
      class: "tw-speedy-subgroup"
    };
    _hoisted_7 = ["for"];
    _hoisted_8 = ["for"];
    _hoisted_9 = {
      key: 5,
      class: "tw-speedy-hint"
    };
    _hoisted_10 = {
      key: 6,
      class: "tw-speedy-hint"
    };
    _hoisted_11 = {
      key: 7,
      class: "tw-speedy-hint"
    };
    _hoisted_122 = ["href"];
  }
});
//! src/Twinkle/modules/ui/TwSpeedyDialog.vue
var TwSpeedyDialog_default2;
var init_TwSpeedyDialog4 = __esm({
  "src/Twinkle/modules/ui/TwSpeedyDialog.vue"() {
    init_TwSpeedyDialog();
    init_TwSpeedyDialog2();
    init_TwSpeedyDialog3();
    TwSpeedyDialog_default.render = render7;
    TwSpeedyDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwSpeedyDialog.vue";
    TwSpeedyDialog_default.__scopeId = "data-v-ffa653d5";
    TwSpeedyDialog_default2 = TwSpeedyDialog_default;
  }
});
//! src/Twinkle/modules/twinklespeedy.js
var twinklespeedy_exports = {};
var import_vue26;
var init_twinklespeedy = __esm({
  "src/Twinkle/modules/twinklespeedy.js"() {
    "use strict";
    import_vue26 = require("vue");
    init_TwSpeedyDialog4();
    /*! Twinkle.js - twinklespeedy.js */
    (function twinklespeedy() {
      Twinkle.speedy = () => {
        if (mw.config.get("wgNamespaceNumber") < 0 || !mw.config.get("wgArticleId")) {
          return;
        }
        Twinkle.addPortletLink(Twinkle.speedy.callback, window.wgULS("速删", "速刪"), "tw-csd", Morebits.userIsSysop ? window.wgULS("快速删除", "快速刪除") : window.wgULS("请求快速删除", "請求快速刪除"));
      };
      Twinkle.speedy.callback = () => {
        const dialogData = (0, import_vue26.reactive)({
          priorCountText: null,
          priorCountColor: "inherit"
        });
        const root = document.createElement("div");
        document.body.append(root);
        let app = null;
        const closeDialog = () => {
          Twinkle.speedy.closeDialog = () => {
          };
          if (app) {
            app.unmount();
            app = null;
          }
          root.remove();
        };
        Twinkle.speedy.closeDialog = closeDialog;
        app = (0, import_vue26.createApp)({
          render: () => {
            var _document$querySelect, _document$querySelect2;
            return (0, import_vue26.h)(TwSpeedyDialog_default2, {
              isSysop: Morebits.userIsSysop,
              hasCSD: Twinkle.speedy.hasCSD,
              namespace: mw.config.get("wgNamespaceNumber"),
              isRedirect: mw.config.get("wgIsRedirect"),
              isIPUserTalk: mw.util.isIPAddress(mw.config.get("wgRelevantUserName")),
              pageContentModel: mw.config.get("wgPageContentModel"),
              radioClick: Twinkle.getPref("speedySelectionStyle") === "radioClick",
              deleteSysopDefaultToDelete: Twinkle.getPref("deleteSysopDefaultToDelete"),
              deleteTalkPageOnDelete: Twinkle.getPref("deleteTalkPageOnDelete"),
              deleteRedirectsOnDelete: Twinkle.getPref("deleteRedirectsOnDelete"),
              hasCSDReason: Twinkle.speedy.hasCSD ? decodeURIComponent((_document$querySelect = (_document$querySelect2 = document.querySelector("#delete-reason")) === null || _document$querySelect2 === void 0 ? void 0 : _document$querySelect2.textContent) !== null && _document$querySelect !== void 0 ? _document$querySelect : "").replace(/\+/g, " ") : "",
              enlargeG7: Twinkle.getPref("enlargeG7Input"),
              priorCountText: dialogData.priorCountText,
              priorCountColor: dialogData.priorCountColor,
              customList: Twinkle.speedy.customRationale,
              articleList: Twinkle.speedy.articleList,
              userList: Twinkle.speedy.userList,
              usertalkList: Twinkle.speedy.usertalkList,
              fileList: Twinkle.speedy.fileList,
              categoryList: Twinkle.speedy.categoryList,
              draftList: Twinkle.speedy.draftList,
              talkList: Twinkle.speedy.talkList,
              generalList: Twinkle.speedy.generalList,
              redirectList: Twinkle.speedy.redirectList,
              onSubmit: (params, statusContainer, restore) => {
                Twinkle.speedy.callback.evaluate(params, statusContainer, restore);
              },
              onClose: closeDialog
            });
          }
        });
        app.mount(root);
        Twinkle.speedy.callback.priorDeletionCount(dialogData);
      };
      Twinkle.speedy.closeDialog = () => {
      };
      Twinkle.speedy.hasCSD = !!document.querySelector("#delete-reason");
      Twinkle.speedy.callback.priorDeletionCount = (dialogData) => {
        const query = {
          action: "query",
          format: "json",
          list: "logevents",
          letype: "delete",
          leaction: "delete/delete",
          // Just pure page deletion, no redirect overwrites or revdel
          letitle: mw.config.get("wgPageName"),
          leprop: "",
          // We're just counting we don't actually care about the entries
          lelimit: 5
          // A little bit goes a long way
        };
        new Morebits.wiki.api(window.wgULS("检查之前的删除", "檢查之前的刪除"), query, (apiobj) => {
          const response = apiobj.getResponse();
          const delCount = response.query.logevents.length;
          if (delCount) {
            let message = window.wgULS("被删除", "被刪除");
            if (response.continue) {
              message += window.wgULS("超过", "超過");
            }
            message += "".concat(delCount, "次");
            dialogData.priorCountText = message;
            dialogData.priorCountColor = delCount >= 3 ? "#ff0000" : "inherit";
          }
        }).post();
      };
      Twinkle.speedy.customRationale = [{
        label: "自定义理由".concat(Morebits.userIsSysop ? "（自定义删除理由）" : ""),
        value: "reason",
        tooltip: "该页至少应该符合一条快速删除的标准，并且您必须在理由中提到。",
        subgroup: {
          name: "reason_1",
          type: "input",
          label: "理由：",
          size: 60
        }
      }];
      Twinkle.speedy.fileList = [{
        label: "F1：明显不符合本站著作权条例的文件",
        value: "f1",
        tooltip: "包括以下情况：1.上传后3天内仍然来源不明、著作权不明的文件。2.上传者宣称拥有，而在其他来源找到的文件。3.文件宣称由某作者依据某自由著作权协议发布，但找不到该自由协议的声明。4.其他明显侵权的文件，可附加侵权理由。"
      }, {
        label: "F2：重复且不再被使用的文件",
        value: "f2",
        tooltip: "包括以下情况：与现有文件完全相同（或与现有文件内容一致但尺寸较小），且没有客观需要（如某些场合需使用小尺寸图片）的文件。或是被更加清晰的文件、SVG格式文件所取代的文件。请提报者确定文件没有任何页面使用后再提报删除，并附注对应质量更好的文件名。",
        subgroup: {
          name: "f2_filename",
          type: "input",
          label: "新文件名：",
          tooltip: "可不含“File:”前缀。"
        }
      }];
      Twinkle.speedy.articleList = [{
        label: "A1：内容空泛或完全没有内容。",
        value: "a1",
        tooltip: "条目的内容笼统，或甚至根本没有提及条目主体，使条目不能用以区分其他事物；或条目只包括外部链接、参见、参考来源、分类、模板，而没有文字描述。消歧义页、重定向页不适用此条。请注意有些用户可能会多次保存，若此类页面的最后一次编辑时间超过24小时，则可提请快速删除。"
      }, {
        label: "A2：与其他条目或其历史版本重复，且不适合作为其重定向。",
        value: "a2",
        tooltip: "条目创建时的内容，与其他现有条目（或其历史版本）内容完全相同或非常相似，且名称不适合作为后者的重定向。不包括拆分、合并、重组后产生的条目。如有疑虑，可转交删除讨论。若后创建的条目名称可作为重定向，可直接改为重定向；若先创建的条目宜作为后创建条目的重定向，请提请移动请求。",
        subgroup: {
          name: "a2_pagename",
          type: "input",
          label: "现有条目名：",
          tooltip: "不自动加上链接，若需要请自行加上[[]]。",
          size: 60
        }
      }, {
        label: "A3：非现代汉语或翻译拙劣的条目",
        value: "a3",
        tooltip: "条目内容绝大部分非现代汉语，包括未翻译的外语、方言及文言文；或翻译质量低下，以至于难以理解或出现较多错误。"
      }];
      Twinkle.speedy.categoryList = [{
        label: "O2：空分类。",
        value: "o2",
        tooltip: "没有收录任何页面、文件、子分类的分类。Category:请勿删除的分类中的分类不适用。"
      }];
      Twinkle.speedy.draftList = [{
        label: "O3：废弃草稿。",
        value: "o3",
        tooltip: "草稿名字空间内六个月内无编辑的页面。"
      }];
      Twinkle.speedy.usertalkList = [];
      Twinkle.speedy.talkList = [];
      Twinkle.speedy.userList = [{
        label: "O1：用户请求删除自己的用户页。",
        value: "o1",
        tooltip: "管理员需查看编辑历史，确认该页面不是从其他名字空间移动而来。"
      }];
      Twinkle.speedy.generalList = [{
        label: "G1：明显违反法律法规或违背公序良俗的页面",
        value: "g1",
        tooltip: "明显违反服务器所在地的法律法规及有关规定，或突破社会公序良俗底线，按照中华人民共和国互联网管理规定应予删除的页面。"
      }, {
        label: "G2：没有实际内容的页面",
        value: "g2",
        tooltip: "仅包括无意义字符串而没有实际内容的页面。由用户本人创建的用户页、用户讨论页，及专为测试提供的沙盒，不适用此准则。"
      }, {
        label: "G3：纯粹破坏",
        value: "g3",
        tooltip: "包括但不限于明显的恶作剧、错误信息、人身攻击等，以及清理移动破坏时留下的重定向。若收到或发现严重的人身攻击与诋毁，管理员及其他用户应通知监督员进行监督隐藏。"
      }, {
        label: "G4：重新创建已被删除的页面",
        value: "g4",
        tooltip: "若现有页面与曾在删除讨论（含页面存废讨论、文件存废讨论和侵权审核，不含快速删除）中被删除内容相同或非常相似，且现有内容仍然适用删除讨论中的结论，无论标题是否相同，都适用本标准。若现有页面标题与已删版本不一致，则提请速删者应一并注明已删版本的页面名；若该页面之前被快速删除，请以相同理由重新提请速删。若现有内容不适用删除讨论中的结论，应重新提出删除讨论。",
        subgroup: [{
          name: "g4_pagename",
          type: "input",
          label: "已删版此页面名：",
          size: 60
        }],
        hideSubgroupWhenMultiple: true
      }, {
        label: "G5：因技术原因删除页面",
        value: "g5",
        tooltip: "包括以下情形：因移动请求而删除页面；以覆盖删除重定向；删除无用的MediaWiki页面，及其他技术团队或界面管理员认为有必要执行的快速删除情形。"
      }, {
        label: "G6：原作者提请删除或清空页面，且页面原作者仅有一人",
        value: "g6",
        tooltip: "页面原作者持合理理由提出的快速删除；或页面原作者（实际贡献者）清空页面，其他用户提交的快速删除。页面原作者（实际贡献者）仅一人时满足本准则。若页面实际贡献者多于一人，请持合理理由提交删除讨论。后一情形不包括用户页、用户讨论页，且应在页面最后一次编辑6小时后提出。被导入的页面，导入者视为原作者。",
        subgroup: {
          name: "g6_rationale",
          type: "input",
          label: "删除原因：",
          size: 60
        },
        hideSubgroupWhenSysop: true
      }, {
        label: "G7：明显的广告宣传",
        value: "g7",
        tooltip: "应用于明显的广告宣传，或只有相关人物、组织等事物联系方法（包括但不限于电话、地址、电子邮箱、即时通讯软件联系方式（如QQ号、微信号）、社交媒体链接）。若宣传语气不明显，建议转交删除讨论。"
      }, {
        label: "G8：未列明可靠来源且语调负面的生者传记",
        value: "g8",
        tooltip: "本情况下有的页面严重侵犯他人名誉权，有时可能侵犯隐私权，可能需要提请监督。"
      }, {
        label: "G9：孤立页面",
        value: "g9",
        tooltip: "包括以下几种类型：1.没有对应文件的文件页面；2.没有对应母页面的子页面（用户页子页面除外）；3.指向不存在页面的重定向；4.没有对应内容页面的讨论页（讨论页存档、用户讨论页，以及在主页面挂有{{CSD Placeholder}}模板的讨论页除外）；5.不存在注册用户的用户页及用户页子页面（随用户更名产生的用户页重定向除外）。请在删除时注意有无将内容移至他处的必要。"
      }];
      Twinkle.speedy.redirectList = [{
        label: "R1：不能发挥实际作用的重定向。",
        value: "r1",
        tooltip: "包括以下情况：1.指向本身或循环的重定向，如A→B→C→……→A或A→A（繁简重定向不适用此项）；2.格式错误的重定向，包括标题仅为繁体、繁简混用、消歧义使用的括弧或空格错误、间隔号使用错误（因类推简化字未收录至《通用规范汉字表》导致的繁简混杂情形，或系统无法自动进行繁简处理的情形，则不适用）。若重定向页面标题，与合乎命名常规的目标页面标题之间，仅存在繁简字体的区别，而不存在词语用法区别，则不保留该重定向。因系统无法自动繁简转换而必须保留的重定向页面除外。对于其他未列出的情况，若用户认为该重定向无法发挥实际作用，且依据常识没有任何争议，可凭合理理由提请速删，由管理员判断。指向不存在页面的重定向，适用G9准则。",
        subgroup: {
          name: "r1_type",
          type: "select",
          label: "适用类型：",
          list: [{
            label: "请选择",
            value: ""
          }, {
            label: "指向本身或循环的重定向",
            value: "指向本身或循环的重定向。"
          }, {
            label: "标题繁简混用",
            value: "标题繁简混用。"
          }, {
            label: "消歧义使用的括号或空格错误",
            value: "消歧义使用的括号或空格错误。"
          }, {
            label: "间隔号使用错误",
            value: "间隔号使用错误。"
          }, {
            label: "其他理由（请勾选上方“应用多个理由”，并填写自定义理由）",
            value: "other"
          }]
        }
      }, {
        label: "R2：名称与导向目标代表事物不一致或不完全一致的重定向。",
        value: "r2",
        tooltip: "包括但不限于以下情况：1.由任何非条目页面（除用户页）导向条目页的重定向，以及由条目页导向任何非条目页面的重定向。2.明显笔误的重定向，如出现不常见的错别字等。（别称重定向不适用此项。若含错别字或有笔误的重定向使用频率高，此类重定向有助于帮助用户寻找到正确的页面，不适用此标准。有争议的此类重定向宜提交删除讨论。）3.明显与导向目标所涵盖的主题无关，或比导向目标所涵盖的主题更广泛的重定向。（若不明显，可改为提交删除讨论。）",
        subgroup: {
          name: "r2_type",
          type: "select",
          label: "适用类型：",
          list: [{
            label: "请选择",
            value: ""
          }, {
            label: "由非条目页面（除用户页）导向条目页的重定向",
            value: "由非条目页面（除用户页）导向条目页的重定向。"
          }, {
            label: "由条目页导向非条目页面的重定向",
            value: "由条目页导向任何非条目页面的重定向。"
          }, {
            label: "明显笔误的重定向",
            value: "明显笔误的重定向。"
          }, {
            label: "与导向目标无关或比其范围更广泛的重定向",
            value: "与导向目标无关或比其范围更广泛的重定向。"
          }, {
            label: "其他理由（请勾选上方“应用多个理由”，并填写自定义理由）",
            value: "other"
          }]
        }
      }];
      Twinkle.speedy.normalizeHash = {
        reason: "db",
        multiple: "multiple",
        "multiple-finish": "multiple-finish",
        g1: "g1",
        g2: "g2",
        g3: "g3",
        g4: "g4",
        g5: "g5",
        g6: "g6",
        g7: "g7",
        g8: "g8",
        g9: "g9",
        a1: "a1",
        a2: "a2",
        a3: "a3",
        r1: "r1",
        r2: "r2",
        f1: "f1",
        f2: "f2",
        f3: "f3",
        f4: "f4",
        f5: "f5",
        o1: "o1",
        o2: "o2",
        o3: "o3"
      };
      Twinkle.speedy.callbacks = {
        getTemplateCodeAndParams: (params) => {
          let code;
          let parameters;
          let i;
          if (params.normalizeds.length > 1) {
            code = "{{delete";
            params.utparams = {};
            var _iterator22 = _createForOfIteratorHelper(params.normalizeds.entries()), _step22;
            try {
              for (_iterator22.s(); !(_step22 = _iterator22.n()).done; ) {
                const [index, norm] = _step22.value;
                if (norm !== "db") {
                  code += "|".concat(norm.toUpperCase());
                }
                parameters = params.templateParams[index] || [];
                for (const i_ in parameters) {
                  if (typeof parameters[i_] === "string") {
                    code += "|".concat(parameters[i_]);
                  }
                }
                params.utparams = {
                  ...params.utparams,
                  ...Twinkle.speedy.getUserTalkParameters(norm, parameters)
                };
              }
            } catch (err) {
              _iterator22.e(err);
            } finally {
              _iterator22.f();
            }
            code += "}}";
          } else {
            parameters = params.templateParams[0] || [];
            code = "{{delete";
            if (params.values[0] !== "reason") {
              code += "|".concat(params.values[0]);
            }
            for (i in parameters) {
              if (typeof parameters[i] === "string") {
                code += "|".concat(parameters[i]);
              }
            }
            code += "}}";
            params.utparams = Twinkle.speedy.getUserTalkParameters(params.normalizeds[0], parameters);
          }
          return [code, params.utparams];
        },
        parseWikitext: (title, wikitext, callback) => {
          const query = {
            action: "parse",
            prop: "text",
            pst: "true",
            text: wikitext,
            contentmodel: "wikitext",
            title
          };
          const statusIndicator = new Morebits.status(window.wgULS("构造删除理由", "構造刪除理由"));
          const api2 = new Morebits.wiki.api(window.wgULS("解析删除模板", "解析刪除模板"), query, (apiObj) => {
            const reason = decodeURIComponent($(apiObj.getXML().querySelector("text").childNodes[0].nodeValue).find("#delete-reason").text().replace(/\+/g, " "));
            if (reason) {
              statusIndicator.info("完成");
            } else {
              statusIndicator.warn(window.wgULS("未能从删除模板生成删除理由", "未能從刪除模板生成刪除理由"));
            }
            callback(reason);
          }, statusIndicator);
          api2.post();
        },
        sysop: {
          main: (params) => {
            let reason;
            if (!params.normalizeds.length && params.normalizeds[0] === "db") {
              reason = prompt(window.wgULS("输入删除理由：", "輸入刪除理由："), "");
              Twinkle.speedy.callbacks.sysop.deletePage(reason, params);
            } else {
              const [code] = Twinkle.speedy.callbacks.getTemplateCodeAndParams(params);
              Twinkle.speedy.callbacks.parseWikitext(mw.config.get("wgPageName"), code, (deleteReason) => {
                if (params.promptForSummary) {
                  deleteReason = prompt(window.wgULS("输入删除理由，或单击确定以接受自动生成的：", "輸入刪除理由，或點擊確定以接受自動生成的："), deleteReason);
                }
                Twinkle.speedy.callbacks.sysop.deletePage(deleteReason, params);
              });
            }
          },
          deletePage: (reason, params) => {
            const thispage = new Morebits.wiki.page(mw.config.get("wgPageName"), window.wgULS("删除页面", "刪除頁面"));
            if (reason === null) {
              return Morebits.status.error(window.wgULS("询问理由", "詢問理由"), window.wgULS("用户取消操作。", "使用者取消操作。"));
            } else if (!reason || !reason.trim()) {
              return Morebits.status.error(window.wgULS("询问理由", "詢問理由"), window.wgULS("你不给我理由…我就…不管了…", "你不給我理由…我就…不管了…"));
            }
            const deleteMain = () => {
              thispage.setEditSummary(reason);
              thispage.setChangeTags(Twinkle.changeTags);
              thispage.setWatchlist(params.watch);
              thispage.deletePage(() => {
                thispage.getStatusElement().info("完成");
                Twinkle.speedy.callbacks.sysop.deleteTalk(params);
              });
            };
            if (params.openUserTalk) {
              thispage.setCallbackParameters(params);
              thispage.lookupCreation(() => {
                Twinkle.speedy.callbacks.sysop.openUserTalkPage(thispage);
                deleteMain();
              });
            } else {
              deleteMain();
            }
          },
          deleteTalk: (params) => {
            if (params.deleteTalkPage && params.normalized !== "o1" && !document.querySelector("#ca-talk").classList.contains("new")) {
              const talkpage = new Morebits.wiki.page("".concat(mw.config.get("wgFormattedNamespaces")[mw.config.get("wgNamespaceNumber") + 1], ":").concat(mw.config.get("wgTitle")), window.wgULS("删除讨论页", "刪除討論頁"));
              talkpage.setEditSummary("[[LIB:CSD#G9|G9]]: 孤立页面：已删除页面“".concat(Morebits.pageNameNorm, "”的讨论页"));
              talkpage.setChangeTags(Twinkle.changeTags);
              talkpage.deletePage();
              setTimeout(() => {
                Twinkle.speedy.callbacks.sysop.deleteRedirects(params);
              }, 1800);
            } else {
              Twinkle.speedy.callbacks.sysop.deleteRedirects(params);
            }
          },
          deleteRedirects: (params) => {
            if (params.deleteRedirects) {
              const query = {
                action: "query",
                titles: mw.config.get("wgPageName"),
                prop: "redirects",
                rdlimit: 5e3
                // 500 is max for normal users, 5000 for bots and sysops
              };
              const ysarchives_api = new Morebits.wiki.api(window.wgULS("获取重定向列表…", "取得重新導向列表…"), query, Twinkle.speedy.callbacks.sysop.deleteRedirectsMain, new Morebits.status(window.wgULS("删除重定向", "刪除重新導向")));
              ysarchives_api.params = params;
              ysarchives_api.post();
            }
            let $link;
            let $bigtext;
            if (params.normalized === "g7") {
              $link = $("<a>").attr("href", "#").text(window.wgULS("单击这里施行保护", "點擊這裡施行保護")).css({
                "font-size": "125%",
                "font-weight": "bold"
              }).on("click", () => {
                Morebits.wiki.actionCompleted.redirect = null;
                Twinkle.speedy.closeDialog();
                mw.config.set("wgArticleId", 0);
                Twinkle.protect.callback();
              });
              $bigtext = $("<span>").css({
                "font-size": "125%",
                "font-weight": "bold"
              }).text(window.wgULS("白纸保护该页", "白紙保護該頁"));
              Morebits.status.info($bigtext[0], $link[0]);
            }
            if (mw.config.get("wgNamespaceNumber") === 6) {
              $link = $("<a>").attr("href", "#").text(window.wgULS("单击这里前往取消链入工具", "點擊這裡前往取消連入工具")).css({
                "font-weight": "bold"
              }).on("click", () => {
                Morebits.wiki.actionCompleted.redirect = null;
                Twinkle.speedy.closeDialog();
                Twinkle.unlink.callback("".concat(window.wgULS("取消对已删除文件 ", "取消對已刪除檔案 ") + Morebits.pageNameNorm, " 的使用"));
              });
              $bigtext = $("<span>").css({
                "font-weight": "bold"
              }).text(window.wgULS("取消对已删除文件的使用", "取消對已刪除檔案的使用"));
              Morebits.status.info($bigtext[0], $link[0]);
            } else {
              $link = $("<a>").attr("href", "#").text(window.wgULS("单击这里前往取消链入工具", "點擊這裡前往取消連入工具")).css({
                "font-weight": "bold"
              }).on("click", () => {
                Morebits.wiki.actionCompleted.redirect = null;
                Twinkle.speedy.closeDialog();
                Twinkle.unlink.callback(window.wgULS("取消对已删除页面 ", "取消對已刪除頁面 ") + Morebits.pageNameNorm + window.wgULS(" 的链接", " 的連結"));
              });
              $bigtext = $("<span>").text(window.wgULS("取消对已删除页面的链接", "取消對已刪除頁面的連結")).css({
                "font-weight": "bold"
              });
              Morebits.status.info($bigtext[0], $link[0]);
            }
            $link = $("<a>").attr("href", mw.util.getUrl("Special:RandomInCategory/快速删除候选")).text(window.wgULS("单击前往下一个快速删除候选", "點擊前往下一個快速刪除候選"));
            Morebits.status.info("工具", $link[0]);
          },
          openUserTalkPage: (pageobj) => {
            pageobj.getStatusElement().unlink();
            const user = pageobj.getCreator();
            const params = pageobj.getCallbackParameters();
            const query = {
              action: "edit",
              preview: "yes",
              vanarticle: Morebits.pageNameNorm
            };
            const title = "User talk:".concat(user);
            if (params.normalized === "db" || Twinkle.getPref("promptForSpeedyDeletionSummary").includes(params.normalized)) {
              const $link = $("<a>").attr({
                href: mw.util.getUrl(title, query),
                target: "_blank",
                rel: "noopener noreferrer"
              }).css({
                "font-size": "125%",
                "font-weight": "bold"
              }).text(window.wgULS("点此打开User talk:", "點此打開User talk:") + user);
              const $bigtext = $("<span>").css({
                "font-size": "125%",
                "font-weight": "bold"
              }).text(window.wgULS("通知页面创建者", "通知頁面建立者"));
              Morebits.status.info($bigtext[0], $link[0]);
            } else {
              const statusIndicator = new Morebits.status(window.wgULS("打开用户", "打開使用者") + user + window.wgULS("的讨论页编辑窗口", "的討論頁編輯視窗"), window.wgULS("打开中…", "打開中…"));
              switch (Twinkle.getPref("userTalkPageMode")) {
                case "tab":
                  window.open(mw.util.getUrl(title, query), "_blank", "noopener,noreferrer");
                  break;
                case "blank":
                  window.open(mw.util.getUrl(title, query), "_blank", "noopener,noreferrer,location=no,toolbar=no,status=no,directories=no,scrollbars=yes,width=1200,height=800");
                  break;
                /* case 'window': */
                /* falls through */
                default:
                  window.open(mw.util.getUrl(title, query), window.name === "twinklewarnwindow" ? "_blank" : "twinklewarnwindow", window.name === "twinklewarnwindow" ? "noopener,noreferrer," : "location=no,toolbar=no,status=no,directories=no,scrollbars=yes,width=1200,height=800");
                  break;
              }
              statusIndicator.info("完成");
            }
          },
          deleteRedirectsMain: (apiobj) => {
            const xmlDoc = apiobj.getXML();
            const $snapshot = $(xmlDoc).find("redirects rd");
            const total = $snapshot.length;
            const statusIndicator = apiobj.statelem;
            if (!total) {
              statusIndicator.info(window.wgULS("未发现重定向", "未發現重新導向"));
              return;
            }
            statusIndicator.status("0%");
            let current = 0;
            const onsuccess = (apiobjInner) => {
              const now = "".concat(Number.parseInt(100 * ++current / total, 10), "%");
              statusIndicator.update(now);
              apiobjInner.statelem.unlink();
              if (current >= total) {
                statusIndicator.info("".concat(now, "（完成）"));
                Morebits.wiki.removeCheckpoint();
              }
            };
            Morebits.wiki.addCheckpoint();
            $snapshot.each((_key, value) => {
              const title = $(value).attr("title");
              const page = new Morebits.wiki.page(title, "".concat(window.wgULS('删除重定向 "', '刪除重新導向 "') + title, '"'));
              page.setEditSummary("[[LIB:CSD#G9|G9]]: 孤立页面：重定向到已删除页面“".concat(Morebits.pageNameNorm, "”"));
              page.setChangeTags(Twinkle.changeTags);
              page.deletePage(onsuccess);
            });
          }
        },
        user: {
          main: (pageobj) => {
            const statelem = pageobj.getStatusElement();
            if (!pageobj.exists()) {
              statelem.error(window.wgULS("页面不存在，可能已被删除", "頁面不存在，可能已被刪除"));
              return;
            }
            let text = pageobj.getPageText();
            const params = pageobj.getCallbackParameters();
            statelem.status(window.wgULS("检查页面已有标记…", "檢查頁面已有標記…"));
            const textNoSd = text.replace(/\{\{\s*(db(-\w*)?|d|delete|deletebecause|speedy|csd|速刪|速删|快删|快刪)\s*(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}\s*/gi, "");
            if (text !== textNoSd && !confirm(window.wgULS("在页面上找到快速删除模板，要移除并加入新的吗？", "在頁面上找到快速刪除模板，要移除並加入新的嗎？"))) {
              statelem.error(window.wgULS("快速删除模板已被置于页面中。", "快速刪除模板已被置於頁面中。"));
              return;
            }
            text = textNoSd;
            const copyvio = /(?:\{\{\s*(copyvio|侵权|侵權)[^{}]*?\}\})/i.exec(text);
            if (copyvio && !confirm(window.wgULS("著作权验证模板已被置于页面中，您是否仍想加入一个快速删除模板？", "著作權驗證模板已被置於頁面中，您是否仍想加入一個快速刪除模板？"))) {
              statelem.error(window.wgULS("页面中已有著作权验证模板。", "頁面中已有著作權驗證模板。"));
              return;
            }
            const xfd = /(?:\{\{([rsaiftcmv]fd|md1|proposed deletion)[^{}]*?\}\})/i.exec(text);
            if (xfd && !confirm(window.wgULS("删除相关模板{{", "刪除相關模板{{") + xfd[1] + window.wgULS("}}已被置于页面中，您是否仍想加入一个快速删除模板？", "}}已被置於頁面中，您是否仍想加入一個快速刪除模板？"))) {
              statelem.error(window.wgULS("页面已被提交至存废讨论。", "頁面已被提交至存廢討論。"));
              return;
            }
            const buildData = Twinkle.speedy.callbacks.getTemplateCodeAndParams(params);
            let [code] = buildData;
            [, params.utparams] = buildData;
            const thispage = new Morebits.wiki.page(mw.config.get("wgPageName"));
            if (Twinkle.getPref("markSpeedyPagesAsPatrolled")) {
              thispage.patrol();
            }
            if (mw.config.get("wgNamespaceNumber") === 10) {
              code = "<noinclude>".concat(code, "</noinclude>");
            }
            text = text.replace(/\{\{\s*([Nn]ew unreviewed article|[Uu]nreviewed|[Uu]serspace draft)\s*(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}\s*/g, "");
            if (mw.config.get("wgNamespaceNumber") === 6) {
              text = text.replace(/\{\{(mtc|(copy |move )?to ?(share|commons)|move to (ysarchives share|wikimedia commons)|copy to (ysarchives share|ysarchives commons))[^}]*\}\}/gi, "");
            }
            if (params.requestsalt) {
              code = "{{salt}}\n".concat(code);
            }
            let editsummary;
            if (params.normalizeds.length > 1) {
              editsummary = window.wgULS("请求快速删除（", "請求快速刪除（");
              var _iterator23 = _createForOfIteratorHelper(params.normalizeds), _step23;
              try {
                for (_iterator23.s(); !(_step23 = _iterator23.n()).done; ) {
                  const norm = _step23.value;
                  if (norm !== "db") {
                    editsummary += "[[LIB:CSD#".concat(norm.toUpperCase(), "|CSD ").concat(norm.toUpperCase(), "]]、");
                  }
                }
              } catch (err) {
                _iterator23.e(err);
              } finally {
                _iterator23.f();
              }
              editsummary = editsummary.slice(0, Math.max(0, editsummary.length - 1));
              editsummary += "）";
            } else if (params.normalizeds[0] === "db") {
              editsummary = window.wgULS("请求[[LIB:CSD|快速删除]]：", "請求[[LIB:CSD|快速刪除]]：") + params.templateParams[0]["1"];
            } else {
              editsummary = "".concat(window.wgULS("请求快速删除", "請求快速刪除"), "（[[LIB:CSD#").concat(params.normalizeds[0].toUpperCase(), "|CSD ").concat(params.normalizeds[0].toUpperCase(), "]]）");
              if (params.normalizeds[0] === "g6" && params.templateParams[0]["1"]) {
                editsummary += "：".concat(params.templateParams[0]["1"]);
              }
            }
            if (params.blank) {
              text = code;
            } else {
              const ysarchives_page = new Morebits.wikitext.page(text);
              text = ysarchives_page.insertAfterTemplates("".concat(code, "\n"), Twinkle.hatnoteRegex).getText();
            }
            pageobj.setPageText(text);
            pageobj.setEditSummary(editsummary);
            pageobj.setChangeTags(Twinkle.changeTags);
            pageobj.setWatchlist(params.watch);
            pageobj.save(Twinkle.speedy.callbacks.user.tagComplete);
          },
          tagComplete: (pageobj) => {
            const params = pageobj.getCallbackParameters();
            if (params.usertalk) {
              const callback = (pageObj) => {
                let initialContrib = pageObj.getCreator();
                if (initialContrib === mw.config.get("wgUserName")) {
                  Morebits.status.warn("您（".concat(initialContrib).concat(window.wgULS("）创建了该页，跳过通知", "）建立了該頁，跳過通知")));
                  initialContrib = null;
                } else if (initialContrib === mw.config.get("wgTitle") && mw.config.get("wgNamespaceNumber") === 3) {
                  Morebits.status.warn(window.wgULS("通知页面创建者：用户创建了自己的讨论页", "通知頁面建立者：使用者建立了自己的討論頁"));
                  initialContrib = null;
                } else if (initialContrib === "A2093064-bot" && params.normalizeds[0] === "g15") {
                  Morebits.status.warn(window.wgULS("通知页面创建者：由机器人创建，跳过通知", "通知頁面建立者：由機器人建立，跳過通知"));
                  initialContrib = null;
                } else {
                  const talkPageName = "User talk:".concat(initialContrib);
                  const usertalkpage = new Morebits.wiki.page(talkPageName, "".concat(window.wgULS("通知页面创建者（", "通知頁面建立者（") + initialContrib, "）"));
                  let notifytext;
                  notifytext = "\n{{".concat("subst:", "db-notice|target=".concat(Morebits.pageNameNorm));
                  notifytext += "|nowelcome=yes'}}--~~".concat("~~");
                  let editsummary = "通知：";
                  if (params.normalizeds.includes("g3")) {
                    editsummary += "一攻击性页面";
                  } else {
                    editsummary += "页面[[".concat(Morebits.pageNameNorm, "]]");
                  }
                  editsummary += "快速删除提名";
                  usertalkpage.setAppendText(notifytext);
                  usertalkpage.setEditSummary(editsummary);
                  usertalkpage.setChangeTags(Twinkle.changeTags);
                  usertalkpage.setCreateOption("recreate");
                  usertalkpage.setFollowRedirect(true, false);
                  usertalkpage.append();
                }
                if (params.lognomination) {
                  Twinkle.speedy.callbacks.user.addToLog(params, initialContrib);
                }
              };
              const thispage = new Morebits.wiki.page(Morebits.pageNameNorm);
              thispage.lookupCreation(callback);
            } else if (params.lognomination) {
              Twinkle.speedy.callbacks.user.addToLog(params, null);
            }
          },
          // note: this code is also invoked from twinkleimage
          // the params used are:
          //   for CSD: params.values, params.normalizeds  (note: normalizeds is an array)
          //   for DI: params.fromDI = true, params.templatename, params.normalized  (note: normalized is a string)
          addToLog: (params, initialContrib) => {
            const usl = new Morebits.userspaceLogger(Twinkle.getPref("speedyLogPageName"));
            usl.initialText = "这是该用户使用[[H:TW|Twinkle]]的速删模块做出的[[LIB:CSD|快速删除]]提名列表。\n\n若您不再想保留此日志，请在[[".concat(Twinkle.getPref("configPage"), "|参数设置]]中关掉，并使用[[LIB:CSD#O1|CSD O1]]提交快速删除。").concat(Morebits.userIsSysop ? "\n\n此日志并不记录用Twinkle直接执行的删除。" : "");
            let appendText = "# [[:".concat(Morebits.pageNameNorm, "]]：");
            if (params.fromDI) {
              appendText += "图版[[LIB:CSD#".concat(params.normalized.toUpperCase(), "|CSD ").concat(params.normalized.toUpperCase(), "]]（{{tl|").concat(params.templatename, "}}）");
            } else if (params.normalizeds.length > 1) {
              appendText += "多个理由（";
              var _iterator24 = _createForOfIteratorHelper(params.normalizeds), _step24;
              try {
                for (_iterator24.s(); !(_step24 = _iterator24.n()).done; ) {
                  const norm = _step24.value;
                  appendText += "[[LIB:CSD#".concat(norm.toUpperCase(), "|").concat(norm.toUpperCase(), "]]、");
                }
              } catch (err) {
                _iterator24.e(err);
              } finally {
                _iterator24.f();
              }
              appendText = appendText.slice(0, Math.max(0, appendText.length - 1));
              appendText += "）";
            } else if (params.normalizeds[0] === "db") {
              appendText += "自定义理由";
            } else {
              appendText += "[[LIB:CSD#".concat(params.normalizeds[0].toUpperCase(), "|CSD ").concat(params.normalizeds[0].toUpperCase(), "]]");
            }
            if (params.requestsalt) {
              appendText += window.wgULS("；请求白纸保护", "；請求白紙保護");
            }
            if (initialContrib) {
              appendText += "；通知{{user|".concat(initialContrib, "}}");
            }
            appendText += " ~~".concat("~", "~~\n");
            usl.changeTags = Twinkle.changeTags;
            usl.log(appendText, window.wgULS("记录对[[", "記錄對[[") + Morebits.pageNameNorm + window.wgULS("]]的快速删除提名", "]]的快速刪除提名"));
          }
        }
      };
      Twinkle.speedy.getParameters = (subgroups, values) => {
        const parameters = [];
        var _iterator25 = _createForOfIteratorHelper(values), _step25;
        try {
          for (_iterator25.s(); !(_step25 = _iterator25.n()).done; ) {
            const value = _step25.value;
            const currentParams = [];
            let redimage;
            switch (value) {
              case "reason":
                if (subgroups.reason_1 !== void 0) {
                  const dbrationale = subgroups.reason_1;
                  if (!dbrationale || !dbrationale.trim()) {
                    void mw.notify(window.wgULS("自定义理由：请指定理由。", "自訂理由：請指定理由。"), {
                      type: "warn",
                      tag: "twinklespeedy"
                    });
                    return null;
                  }
                  currentParams["1"] = dbrationale;
                }
                break;
              case "a2":
                if (subgroups.a2_pagename !== void 0) {
                  const otherpage = subgroups.a2_pagename;
                  if (!otherpage || !otherpage.trim()) {
                    void mw.notify(window.wgULS("CSD A2：请提供现有条目的名称。", "CSD A2：請提供現有條目的名稱。"), {
                      type: "warn",
                      tag: "twinklespeedy"
                    });
                    return null;
                  }
                  currentParams.pagename = otherpage;
                }
                break;
              case "g4":
                if (subgroups.g4_pagename !== void 0) {
                  const pagename = subgroups.g4_pagename;
                  if (!pagename || !pagename.trim()) {
                    void mw.notify(window.wgULS("CSD G4：请提供页面名称。", "CSD G4：請提供頁面名稱。"), {
                      type: "warn",
                      tag: "twinklespeedy"
                    });
                    return null;
                  }
                  currentParams.pagename = pagename;
                }
                break;
              case "g6":
                if (subgroups.g6_rationale !== void 0) {
                  const g6rationale = subgroups.g6_rationale;
                  if (g6rationale && g6rationale.trim()) {
                    currentParams["1"] = g6rationale;
                  }
                }
                break;
              case "f2":
                if (subgroups.f2_filename !== void 0) {
                  redimage = subgroups.f2_filename;
                  if (!redimage || !redimage.trim()) {
                    void mw.notify(window.wgULS("CSD F2：请提供另一文件的名称。", "CSD F2：請提供另一檔案的名稱。"), {
                      type: "warn",
                      tag: "twinklespeedy"
                    });
                    return null;
                  }
                  currentParams.filename = redimage.replace(new RegExp("^\\s*".concat(Morebits.namespaceRegex(6), ":"), "i"), "");
                }
                break;
              case "r1":
                if (subgroups.r1_type !== void 0) {
                  const redirtype = subgroups.r1_type;
                  if (redirtype && redirtype !== "other") {
                    currentParams["1"] = redirtype;
                  } else if (!(subgroups.reason_1 && String(subgroups.reason_1).trim())) {
                    void mw.notify(window.wgULS("CSD R1：请选择适用类型。", "CSD R1：請選擇適用類別。"), {
                      type: "warn",
                      tag: "twinklespeedy"
                    });
                    return null;
                  }
                }
                break;
              case "r2":
                if (subgroups.r2_type !== void 0) {
                  const redirtype = subgroups.r2_type;
                  if (redirtype && redirtype !== "other") {
                    currentParams["1"] = redirtype;
                  } else if (!(subgroups.reason_1 && String(subgroups.reason_1).trim())) {
                    void mw.notify(window.wgULS("CSD R2：请选择适用类型。", "CSD R2：請選擇適用類別。"), {
                      type: "warn",
                      tag: "twinklespeedy"
                    });
                    return null;
                  }
                }
                break;
              default:
                break;
            }
            parameters[parameters.length] = currentParams;
          }
        } catch (err) {
          _iterator25.e(err);
        } finally {
          _iterator25.f();
        }
        return parameters;
      };
      Twinkle.speedy.getUserTalkParameters = (normalized) => {
        const utparams = [];
        switch (normalized) {
          default:
            break;
        }
        return utparams;
      };
      Twinkle.speedy.callback.evaluate = (params, statusContainer, restore) => {
        const values = params.values;
        const normalizeds = values.map((value) => {
          return Twinkle.speedy.normalizeHash[value];
        });
        let watchPage;
        if (params.tagOnly) {
          watchPage = false;
          var _iterator26 = _createForOfIteratorHelper(normalizeds), _step26;
          try {
            for (_iterator26.s(); !(_step26 = _iterator26.n()).done; ) {
              const norm = _step26.value;
              if (Twinkle.getPref("watchSpeedyPages").includes(norm)) {
                watchPage = Twinkle.getPref("watchSpeedyExpiry");
              }
            }
          } catch (err) {
            _iterator26.e(err);
          } finally {
            _iterator26.f();
          }
          let notifyuser = false;
          if (params.notify) {
            var _iterator27 = _createForOfIteratorHelper(normalizeds), _step27;
            try {
              for (_iterator27.s(); !(_step27 = _iterator27.n()).done; ) {
                const norm = _step27.value;
                if (Twinkle.getPref("notifyUserOnSpeedyDeletionNomination").includes(norm)) {
                  notifyuser = true;
                }
              }
            } catch (err) {
              _iterator27.e(err);
            } finally {
              _iterator27.f();
            }
          }
          let csdlog = false;
          if (Twinkle.getPref("logSpeedyNominations")) {
            var _iterator28 = _createForOfIteratorHelper(normalizeds), _step28;
            try {
              for (_iterator28.s(); !(_step28 = _iterator28.n()).done; ) {
                const norm = _step28.value;
                if (!Twinkle.getPref("noLogOnSpeedyNomination").includes(norm)) {
                  csdlog = true;
                }
              }
            } catch (err) {
              _iterator28.e(err);
            } finally {
              _iterator28.f();
            }
          }
          const userParams = {
            values,
            normalizeds,
            watch: watchPage,
            usertalk: notifyuser,
            lognomination: csdlog,
            blank: params.blank,
            requestsalt: params.salting,
            templateParams: Twinkle.speedy.getParameters(params.subgroups, values)
          };
          if (!userParams.templateParams) {
            if (restore) {
              restore();
            }
            return;
          }
          Morebits.status.init(statusContainer);
          Morebits.wiki.actionCompleted.redirect = mw.config.get("wgPageName");
          Morebits.wiki.actionCompleted.notice = window.wgULS("标记完成", "標記完成");
          const ysarchives_page = new Morebits.wiki.page(mw.config.get("wgPageName"), window.wgULS("标记页面", "標記頁面"));
          ysarchives_page.setCallbackParameters(userParams);
          ysarchives_page.load(Twinkle.speedy.callbacks.user.main);
          return;
        }
        let promptForSummary;
        var _iterator29 = _createForOfIteratorHelper(normalizeds), _step29;
        try {
          for (_iterator29.s(); !(_step29 = _iterator29.n()).done; ) {
            const norm = _step29.value;
            if (Twinkle.getPref("watchSpeedyPages").includes(norm)) {
              watchPage = Twinkle.getPref("watchSpeedyExpiry");
            }
            if (Twinkle.getPref("promptForSpeedyDeletionSummary").includes(norm)) {
              promptForSummary = true;
            }
          }
        } catch (err) {
          _iterator29.e(err);
        } finally {
          _iterator29.f();
        }
        const sysopParams = {
          values,
          normalizeds,
          watch: watchPage,
          deleteTalkPage: params.talkpage,
          deleteRedirects: params.redirects,
          openUserTalk: params.openusertalk,
          promptForSummary,
          templateParams: Twinkle.speedy.getParameters(params.subgroups, values)
        };
        if (!sysopParams.templateParams) {
          if (restore) {
            restore();
          }
          return;
        }
        Morebits.status.init(statusContainer);
        Twinkle.speedy.callbacks.sysop.main(sysopParams);
      };
      Twinkle.addInitCallback(Twinkle.speedy, "speedy");
    })();
  }
});
var import_vue27;
var import_codex8;
var import_vue28;
var TwCopyvioDialog_default;
var init_TwCopyvioDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwCopyvioDialog.vue?type=script"() {
    import_vue27 = require("vue");
    import_codex8 = require("@wikimedia/codex");
    import_vue28 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwCopyvioDialog_default = /* @__PURE__ */ (0, import_vue27.defineComponent)({
      __name: "TwCopyvioDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const emit = __emit;
        const open = (0, import_vue28.ref)(true);
        const source = (0, import_vue28.ref)("");
        const g4 = (0, import_vue28.ref)(false);
        const g4Pagename = (0, import_vue28.ref)("");
        const notify = (0, import_vue28.ref)(true);
        const submitting = (0, import_vue28.ref)(false);
        const statusRef = (0, import_vue28.ref)(null);
        const primaryAction = (0, import_vue28.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS6, _statusRef$value6;
          if (submitting.value) {
            return;
          }
          if (!source.value.trim()) {
            void mw.notify(uls("请指定侵权来源", "請指定侵權來源"), {
              type: "warn",
              tag: "twinklecopyvio"
            });
            return;
          }
          submitting.value = true;
          emit("submit", {
            source: source.value.trim(),
            g4: g4.value,
            g4_pagename: g4Pagename.value.trim(),
            notify: notify.value
          }, (_statusRef$value$getS6 = (_statusRef$value6 = statusRef.value) === null || _statusRef$value6 === void 0 ? void 0 : _statusRef$value6.getStatusRoot()) !== null && _statusRef$value$getS6 !== void 0 ? _statusRef$value$getS6 : null);
        };
        (0, import_vue28.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          emit,
          open,
          source,
          g4,
          g4Pagename,
          notify,
          submitting,
          statusRef,
          primaryAction,
          submit,
          get CdxCheckbox() {
            return import_codex8.CdxCheckbox;
          },
          get CdxField() {
            return import_codex8.CdxField;
          },
          get CdxTextArea() {
            return import_codex8.CdxTextArea;
          },
          get CdxTextInput() {
            return import_codex8.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
function render8(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue29.openBlock)(), (0, import_vue29.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[4] || (_cache[4] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue29.withCtx)(() => [(0, import_vue29.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue29.withCtx)(() => [(0, import_vue29.createTextVNode)(
        (0, import_vue29.toDisplayString)($setup.uls("侵权来源：", "侵權來源：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue29.withCtx)(() => [(0, import_vue29.createVNode)($setup["CdxTextArea"], {
        modelValue: $setup.source,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.source = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue29.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.g4,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.g4 = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue29.withCtx)(() => [(0, import_vue29.createTextVNode)(
        (0, import_vue29.toDisplayString)($setup.uls("CSD G4: 曾经根据侵权审核删除后又重新创建的内容", "CSD G4: 曾經根據侵權審核刪除後又重新建立的內容")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), $setup.g4 ? ((0, import_vue29.openBlock)(), (0, import_vue29.createBlock)($setup["CdxField"], {
      key: 0
    }, {
      label: (0, import_vue29.withCtx)(() => [(0, import_vue29.createTextVNode)(
        (0, import_vue29.toDisplayString)($setup.uls("前次删除的页面名称", "前次刪除的頁面名稱")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue29.withCtx)(() => [(0, import_vue29.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.g4Pagename,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.g4Pagename = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    })) : (0, import_vue29.createCommentVNode)("v-if", true), (0, import_vue29.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.notify,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.notify = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue29.withCtx)(() => [(0, import_vue29.createTextVNode)(
        (0, import_vue29.toDisplayString)($setup.uls("通知页面创建者", "通知頁面建立者")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue29.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue29;
var init_TwCopyvioDialog2 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwCopyvioDialog.vue?type=template"() {
    import_vue29 = require("vue");
  }
});
//! src/Twinkle/modules/ui/TwCopyvioDialog.vue
var TwCopyvioDialog_default2;
var init_TwCopyvioDialog3 = __esm({
  "src/Twinkle/modules/ui/TwCopyvioDialog.vue"() {
    init_TwCopyvioDialog();
    init_TwCopyvioDialog2();
    TwCopyvioDialog_default.render = render8;
    TwCopyvioDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwCopyvioDialog.vue";
    TwCopyvioDialog_default2 = TwCopyvioDialog_default;
  }
});
//! src/Twinkle/modules/twinklecopyvio.js
var twinklecopyvio_exports = {};
var import_vue30;
var init_twinklecopyvio = __esm({
  "src/Twinkle/modules/twinklecopyvio.js"() {
    "use strict";
    import_vue30 = require("vue");
    init_TwCopyvioDialog3();
    /*! Twinkle.js - twinklecopyvio.js */
    (function twinklecopyvio() {
      Twinkle.copyvio = () => {
        if (mw.config.get("wgNamespaceNumber") < 0 || !mw.config.get("wgArticleId") || mw.config.get("wgNamespaceNumber") === 6 && (document.querySelector("#mw-sharedupload") || !document.querySelector("#mw-imagepage-section-filehistory") && !Morebits.isPageRedirect())) {
          return;
        }
        Twinkle.addPortletLink(Twinkle.copyvio.callback, window.wgULS("侵权", "侵權"), "tw-copyvio", window.wgULS("提报侵权页面", "提報侵權頁面"), "");
      };
      Twinkle.copyvio.callback = () => {
        const root = document.createElement("div");
        document.body.append(root);
        const app = (0, import_vue30.createApp)({
          render: () => {
            return (0, import_vue30.h)(TwCopyvioDialog_default2, {
              title: window.wgULS("提报侵权页面", "提報侵權頁面"),
              footerLinks: [{
                text: window.wgULS("侵权设置", "侵權設定"),
                href: mw.util.getUrl("H:TW/PREF#copyvio")
              }, {
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#copyvio")
              }],
              onSubmit: (params, statusContainer) => {
                Twinkle.copyvio.callback.evaluate(params, statusContainer);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
      };
      Twinkle.copyvio.callbacks = {
        tryTagging: (pageobj) => {
          const text = pageobj.getPageText();
          if (text.includes("{{Copyvio|")) {
            Morebits.status.error(window.wgULS("错误", "錯誤"), window.wgULS("页面已经标记侵权，请人工确认是否已经提报。", "頁面已經標記侵權，請人工確認是否已經提報。"));
          } else {
            Twinkle.copyvio.callbacks.taggingArticle(pageobj);
            const ysarchives_page = new Morebits.wiki.page(mw.config.get("wgPageName"));
            ysarchives_page.setCallbackParameters(pageobj.getCallbackParameters());
            ysarchives_page.lookupCreation(Twinkle.copyvio.callbacks.main);
          }
        },
        main: (pageobj) => {
          const params = pageobj.getCallbackParameters();
          const initialContrib = pageobj.getCreator();
          const ysarchives_page = new Morebits.wiki.page(params.logpage, window.wgULS("加入侵权记录项", "加入侵權記錄項"));
          ysarchives_page.setFollowRedirect(true);
          ysarchives_page.setCallbackParameters(params);
          ysarchives_page.load(Twinkle.copyvio.callbacks.copyvioList);
          if (params.notify) {
            const usertalkpage = new Morebits.wiki.page("User talk:".concat(initialContrib), "".concat(window.wgULS("通知页面创建者（", "通知頁面建立者（") + initialContrib, "）"));
            const notifytext = "\n{{".concat("subst:", "CopyvioNotice|".concat(mw.config.get("wgPageName"), "}}"));
            usertalkpage.setAppendText(notifytext);
            usertalkpage.setEditSummary(window.wgULS("通知：页面[[", "通知：頁面[[") + mw.config.get("wgPageName") + window.wgULS("]]疑似侵犯著作权", "]]疑似侵犯版權"));
            usertalkpage.setChangeTags(Twinkle.changeTags);
            usertalkpage.setCreateOption("recreate");
            usertalkpage.setWatchlist(Twinkle.getPref("copyvioWatchUser"));
            usertalkpage.setFollowRedirect(true, false);
            usertalkpage.append();
          }
        },
        taggingArticle: (pageobj) => {
          const params = pageobj.getCallbackParameters();
          const revisionId = mw.config.get("wgRevisionId") || mw.config.get("wgDiffNewId") || mw.config.get("wgCurRevisionId");
          let tag = "{{".concat("subst:", "Copyvio/auto|url=".concat(params.source.replace(/http/g, "&#104;ttp").replace(/\n+/g, "\n").replace(/^\s*([^*])/gm, "* $1").replace(/^\* $/m, ""), "|OldRevision=").concat(revisionId, "}}"));
          const text = pageobj.getPageText();
          const oldcsd = text.match(/\{\{\s*(db(-\w*)?|d|delete)\s*(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}/i);
          if (oldcsd && confirm(window.wgULS("在页面上找到快速删除模板，要保留吗？\n\n当页面同时侵犯著作权又符合快速删除标准时，应该优先走快速删除程序。\n单击“确认”以保留快速删除模板，若您认为快速删除理由不合，单击“取消”以移除快速删除模板。", "在頁面上找到快速刪除模板，要保留嗎？\n\n當頁面同時侵犯版權又符合快速刪除標準時，應該優先走快速刪除程序。\n點擊「確認」以保留快速刪除模板，若您認為快速刪除理由不合，點擊「取消」以移除快速刪除模板。"))) {
            tag = "".concat(oldcsd[0], "\n").concat(tag);
          }
          if (params.g4) {
            let speedyTag = "{{delete";
            speedyTag += "|g4";
            if (params.g4_pagename) {
              speedyTag += "|".concat(params.g4_pagename, "|c1=[[Special:Undelete/").concat(params.g4_pagename, "]]");
            } else {
              speedyTag += "|c1=[[Special:Undelete/".concat(mw.config.get("wgPageName"), "]]");
            }
            speedyTag += "}}";
            tag = "".concat(speedyTag, "\n").concat(tag);
          }
          pageobj.setPageText(tag);
          pageobj.setEditSummary(window.wgULS("此页面疑似侵犯著作权", "此頁面疑似侵犯版權"));
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setWatchlist(Twinkle.getPref("copyvioWatchPage"));
          pageobj.save();
          if (Twinkle.getPref("markCopyvioPagesAsPatrolled")) {
            pageobj.patrol();
          }
        },
        copyvioList: (pageobj) => {
          const text = pageobj.getPageText();
          let output = "";
          const date = /* @__PURE__ */ new Date();
          const dateHeaderRegex = new RegExp("^==+\\s*".concat(date.getUTCMonth() + 1, "月").concat(date.getUTCDate(), "日\\s*==+"), "mg");
          if (!dateHeaderRegex.exec(text)) {
            output = "\n\n==".concat(date.getUTCMonth() + 1, "月").concat(date.getUTCDate(), "日==");
          }
          output += "\n{{".concat("subst:", "CopyvioVFDRecord|".concat(mw.config.get("wgPageName"), "}}"));
          pageobj.setAppendText(output);
          pageobj.setEditSummary("加入[[".concat(mw.config.get("wgPageName"), "]]"));
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setCreateOption("recreate");
          pageobj.append();
        }
      };
      Twinkle.copyvio.callback.evaluate = (params, statusContainer) => {
        if (!params.source.trim()) {
          void mw.notify(window.wgULS("请指定侵权来源", "請指定侵權來源"), {
            type: "warn",
            tag: "twinklecopyvio"
          });
          return;
        }
        Morebits.status.init(statusContainer);
        params.logpage = "LIB_talk:侵权提报";
        Morebits.wiki.addCheckpoint();
        Morebits.wiki.actionCompleted.redirect = mw.config.get("wgPageName");
        Morebits.wiki.actionCompleted.notice = window.wgULS("提报完成，将在几秒内刷新页面", "提報完成，將在幾秒內重新整理頁面");
        const ysarchives_page = new Morebits.wiki.page(mw.config.get("wgPageName"), window.wgULS("加入侵权模板到页面", "加入侵權模板到頁面"));
        ysarchives_page.setCallbackParameters(params);
        ysarchives_page.load(Twinkle.copyvio.callbacks.tryTagging);
        Morebits.wiki.removeCheckpoint();
      };
      Twinkle.addInitCallback(Twinkle.copyvio, "copyvio");
    })();
  }
});
var import_vue31;
var import_codex9;
var import_vue32;
var TwXfdDialog_default;
var init_TwXfdDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwXfdDialog.vue?type=script"() {
    import_vue31 = require("vue");
    import_codex9 = require("@wikimedia/codex");
    import_vue32 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwXfdDialog_default = /* @__PURE__ */ (0, import_vue31.defineComponent)({
      __name: "TwXfdDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        defaultCategory: {
          type: String,
          required: true
        },
        showFwdCsd: {
          type: Boolean,
          required: true
        },
        initialXfdCat: {
          type: String,
          required: true
        },
        rememberCategory: {
          type: Boolean,
          required: true
        },
        fameDefaultReason: {
          type: String,
          required: true
        },
        substubDefaultReason: {
          type: String,
          required: true
        },
        fwdcsdReason: {
          type: String,
          required: true
        },
        showNoinclude: {
          type: Boolean,
          required: true
        },
        noincludeDisabled: {
          type: Boolean,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue32.ref)(true);
        const category = (0, import_vue32.ref)(props.defaultCategory);
        const notify = (0, import_vue32.ref)(true);
        const noinclude = (0, import_vue32.ref)(props.showNoinclude);
        const xfdcat = (0, import_vue32.ref)(props.initialXfdCat);
        const mergeinto = (0, import_vue32.ref)("");
        const fwdcsdreason = (0, import_vue32.ref)("");
        const submitting = (0, import_vue32.ref)(false);
        const statusRef = (0, import_vue32.ref)(null);
        const initialReason = (() => {
          switch (props.initialXfdCat) {
            case "fwdcsd":
              return props.fwdcsdReason;
            case "fame":
              return props.fameDefaultReason;
            case "substub":
              return props.substubDefaultReason;
            default:
              return "";
          }
        })();
        const xfdreason = (0, import_vue32.ref)(initialReason);
        const categoryItems = [{
          value: "afd",
          label: uls("页面存废讨论", "頁面存廢討論")
        }, {
          value: "ffd",
          label: uls("文件存废讨论", "檔案存廢討論")
        }];
        const xfdcatItems = (0, import_vue32.computed)(() => {
          const items = [{
            value: "delete",
            label: uls("删除", "刪除")
          }, {
            value: "merge",
            label: uls("合并", "合併")
          }];
          if (props.showFwdCsd) {
            items.push({
              value: "fwdcsd",
              label: uls("转交自快速删除候选", "轉交自快速刪除候選")
            });
          }
          items.push({
            value: "fame",
            label: uls("批量关注度提删", "批次關注度提刪")
          }, {
            value: "substub",
            label: uls("批量小小作品提删", "批次小小作品提刪")
          }, {
            value: "batch",
            label: uls("批量其他提删", "批次其他提刪")
          });
          return items;
        });
        const showXfdcat = (0, import_vue32.computed)(() => category.value === "afd");
        const showNoincludeField = (0, import_vue32.computed)(() => category.value === "afd");
        const showMergeinto = (0, import_vue32.computed)(() => category.value === "afd" && ["merge", "fwdcsd"].includes(xfdcat.value));
        const showFwdcsdReason = (0, import_vue32.computed)(() => category.value === "afd" && xfdcat.value === "fwdcsd");
        const mergeintoLabel = (0, import_vue32.computed)(() => xfdcat.value === "fwdcsd" ? "提交人：" : uls("合并到：", "合併到："));
        const noincludeLabel = uls("使用<noinclude>包裹模板", "使用<noinclude>包裹模板");
        (0, import_vue32.watch)(xfdcat, () => {
          switch (xfdcat.value) {
            case "fwdcsd":
              xfdreason.value = props.fwdcsdReason;
              break;
            case "fame":
              xfdreason.value = props.fameDefaultReason;
              break;
            case "substub":
              xfdreason.value = props.substubDefaultReason;
              break;
            default:
              break;
          }
          if (props.rememberCategory) {
            localStorage.setItem("Twinkle_afdCategory", xfdcat.value);
          }
        });
        (0, import_vue32.watch)(category, () => {
          notify.value = true;
        });
        const primaryAction = (0, import_vue32.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS7, _statusRef$value7;
          if (submitting.value) {
            return;
          }
          if (category.value === "afd" && xfdcat.value === "merge" && !mergeinto.value.trim()) {
            void mw.notify(uls("请提供合并目标！", "請提供合併目標！"), {
              type: "warn",
              tag: "twinklexfd"
            });
            return;
          }
          submitting.value = true;
          emit("submit", {
            category: category.value,
            notify: notify.value,
            noinclude: noinclude.value,
            xfdcat: xfdcat.value,
            mergeinto: mergeinto.value.trim(),
            xfdreason: xfdreason.value,
            fwdcsdreason: fwdcsdreason.value
          }, (_statusRef$value$getS7 = (_statusRef$value7 = statusRef.value) === null || _statusRef$value7 === void 0 ? void 0 : _statusRef$value7.getStatusRoot()) !== null && _statusRef$value$getS7 !== void 0 ? _statusRef$value$getS7 : null);
        };
        (0, import_vue32.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          category,
          notify,
          noinclude,
          xfdcat,
          mergeinto,
          fwdcsdreason,
          submitting,
          statusRef,
          initialReason,
          xfdreason,
          categoryItems,
          xfdcatItems,
          showXfdcat,
          showNoincludeField,
          showMergeinto,
          showFwdcsdReason,
          mergeintoLabel,
          noincludeLabel,
          primaryAction,
          submit,
          get CdxCheckbox() {
            return import_codex9.CdxCheckbox;
          },
          get CdxField() {
            return import_codex9.CdxField;
          },
          get CdxSelect() {
            return import_codex9.CdxSelect;
          },
          get CdxTextArea() {
            return import_codex9.CdxTextArea;
          },
          get CdxTextInput() {
            return import_codex9.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
function render9(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue33.openBlock)(), (0, import_vue33.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[8] || (_cache[8] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue33.withCtx)(() => [(0, import_vue33.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue33.withCtx)(() => [(0, import_vue33.createTextVNode)(
        (0, import_vue33.toDisplayString)($setup.uls("提交类型：", "提交類別：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue33.withCtx)(() => [(0, import_vue33.createVNode)($setup["CdxSelect"], {
        selected: $setup.category,
        "onUpdate:selected": _cache[0] || (_cache[0] = ($event) => $setup.category = $event),
        "menu-items": $setup.categoryItems,
        disabled: $setup.submitting
      }, null, 8, ["selected", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue33.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.notify,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.notify = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue33.withCtx)(() => [(0, import_vue33.createTextVNode)(
        (0, import_vue33.toDisplayString)($setup.uls("如可能，通知页面创建者", "如可能，通知頁面建立者")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), $setup.showXfdcat ? ((0, import_vue33.openBlock)(), (0, import_vue33.createBlock)($setup["CdxField"], {
      key: 0,
      "is-fieldset": ""
    }, {
      label: (0, import_vue33.withCtx)(() => [(0, import_vue33.createTextVNode)(
        (0, import_vue33.toDisplayString)($setup.uls("页面存废讨论", "頁面存廢討論")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue33.withCtx)(() => [$setup.showNoincludeField ? ((0, import_vue33.openBlock)(), (0, import_vue33.createBlock)($setup["CdxCheckbox"], {
        key: 0,
        modelValue: $setup.noinclude,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.noinclude = $event),
        disabled: $setup.submitting || $props.noincludeDisabled
      }, {
        default: (0, import_vue33.withCtx)(() => [(0, import_vue33.createTextVNode)(
          (0, import_vue33.toDisplayString)($setup.noincludeLabel),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled"])) : (0, import_vue33.createCommentVNode)("v-if", true), (0, import_vue33.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue33.withCtx)(() => [(0, import_vue33.createTextVNode)(
          (0, import_vue33.toDisplayString)($setup.uls("选择提删类型：", "選擇提刪類別：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue33.withCtx)(() => [(0, import_vue33.createVNode)($setup["CdxSelect"], {
          selected: $setup.xfdcat,
          "onUpdate:selected": _cache[3] || (_cache[3] = ($event) => $setup.xfdcat = $event),
          "menu-items": $setup.xfdcatItems,
          disabled: $setup.submitting
        }, null, 8, ["selected", "menu-items", "disabled"])]),
        _: 1
        /* STABLE */
      }), $setup.showMergeinto ? ((0, import_vue33.openBlock)(), (0, import_vue33.createBlock)($setup["CdxField"], {
        key: 1
      }, {
        label: (0, import_vue33.withCtx)(() => [(0, import_vue33.createTextVNode)(
          (0, import_vue33.toDisplayString)($setup.mergeintoLabel),
          1
          /* TEXT */
        )]),
        default: (0, import_vue33.withCtx)(() => [(0, import_vue33.createVNode)($setup["CdxTextInput"], {
          modelValue: $setup.mergeinto,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.mergeinto = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue33.createCommentVNode)("v-if", true), (0, import_vue33.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue33.withCtx)(() => [(0, import_vue33.createTextVNode)(
          (0, import_vue33.toDisplayString)($setup.uls("提删理由：", "提刪理由：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue33.withCtx)(() => [(0, import_vue33.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.xfdreason,
          "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.xfdreason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      }), $setup.showFwdcsdReason ? ((0, import_vue33.openBlock)(), (0, import_vue33.createBlock)($setup["CdxField"], {
        key: 2
      }, {
        label: (0, import_vue33.withCtx)(() => [(0, import_vue33.createTextVNode)(
          (0, import_vue33.toDisplayString)($setup.uls("转交理由：", "轉交理由：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue33.withCtx)(() => [(0, import_vue33.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.fwdcsdreason,
          "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.fwdcsdreason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue33.createCommentVNode)("v-if", true)]),
      _: 1
      /* STABLE */
    })) : ((0, import_vue33.openBlock)(), (0, import_vue33.createBlock)($setup["CdxField"], {
      key: 1,
      "is-fieldset": ""
    }, {
      label: (0, import_vue33.withCtx)(() => [(0, import_vue33.createTextVNode)(
        (0, import_vue33.toDisplayString)($setup.uls("文件存废讨论", "檔案存廢討論")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue33.withCtx)(() => [(0, import_vue33.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue33.withCtx)(() => [(0, import_vue33.createTextVNode)(
          (0, import_vue33.toDisplayString)($setup.uls("提删理由：", "提刪理由：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue33.withCtx)(() => [(0, import_vue33.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.xfdreason,
          "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.xfdreason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })]),
      _: 1
      /* STABLE */
    })), (0, import_vue33.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue33;
var init_TwXfdDialog2 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwXfdDialog.vue?type=template"() {
    import_vue33 = require("vue");
  }
});
//! src/Twinkle/modules/ui/TwXfdDialog.vue
var TwXfdDialog_default2;
var init_TwXfdDialog3 = __esm({
  "src/Twinkle/modules/ui/TwXfdDialog.vue"() {
    init_TwXfdDialog();
    init_TwXfdDialog2();
    TwXfdDialog_default.render = render9;
    TwXfdDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwXfdDialog.vue";
    TwXfdDialog_default2 = TwXfdDialog_default;
  }
});
//! src/Twinkle/modules/twinklexfd.js
var twinklexfd_exports = {};
var import_vue34;
var init_twinklexfd = __esm({
  "src/Twinkle/modules/twinklexfd.js"() {
    "use strict";
    import_vue34 = require("vue");
    init_TwXfdDialog3();
    /*! Twinkle.js - twinklexfd.js */
    (function twinklexfd() {
      Twinkle.xfd = () => {
        if (mw.config.get("wgNamespaceNumber") < 0 || !mw.config.get("wgArticleId") || mw.config.get("wgNamespaceNumber") === 6 && (document.querySelector("#mw-sharedupload") || !document.querySelector("#mw-imagepage-section-filehistory") && !Morebits.isPageRedirect())) {
          return;
        }
        Twinkle.addPortletLink(Twinkle.xfd.callback, window.wgULS("提删", "提刪"), "tw-xfd", window.wgULS("提交删除讨论", "提交刪除討論"));
      };
      Twinkle.xfd.currentRationale = null;
      Twinkle.xfd.printRationale = () => {
        if (Twinkle.xfd.currentRationale) {
          Morebits.status.printUserText(Twinkle.xfd.currentRationale, window.wgULS("您的理由已在下方提供，若您想重新提交，请将其复制到一新窗口中：", "您的理由已在下方提供，若您想重新提交，請將其複製到一新視窗中："));
          Twinkle.xfd.currentRationale = null;
        }
      };
      Twinkle.xfd.callback = () => {
        const root = document.createElement("div");
        document.body.append(root);
        const afdDefaultCategory = Twinkle.getPref("afdDefaultCategory");
        let initialXfdCat = "delete";
        if (afdDefaultCategory === "same") {
          const saved = localStorage.getItem("Twinkle_afdCategory");
          initialXfdCat = saved !== null && saved !== void 0 ? saved : "delete";
          if (saved === null) {
            localStorage.setItem("Twinkle_afdCategory", "delete");
          }
        }
        const deleteReasonElement = document.querySelector("#delete-reason");
        const fwdcsdReason = deleteReasonElement ? decodeURIComponent(deleteReasonElement.textContent).replace(/\+/g, " ") : "";
        const app = (0, import_vue34.createApp)({
          render: () => {
            return (0, import_vue34.h)(TwXfdDialog_default2, {
              title: window.wgULS("提交存废讨论", "提交存廢討論"),
              defaultCategory: mw.config.get("wgNamespaceNumber") === 6 ? "ffd" : "afd",
              showFwdCsd: !!Twinkle.getPref("FwdCsdToXfd"),
              initialXfdCat,
              rememberCategory: afdDefaultCategory === "same",
              fameDefaultReason: Twinkle.getPref("afdFameDefaultReason"),
              substubDefaultReason: Twinkle.getPref("afdSubstubDefaultReason"),
              fwdcsdReason,
              showNoinclude: mw.config.get("wgNamespaceNumber") === 10 && mw.config.get("wgPageContentModel") !== "Scribunto",
              noincludeDisabled: mw.config.get("wgPageContentModel") === "Scribunto",
              footerLinks: [{
                text: window.wgULS("提删设置", "提刪設定"),
                href: mw.util.getUrl("H:TW/PREF#xfd")
              }, {
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#xfd")
              }],
              onSubmit: (params, statusContainer) => {
                Twinkle.xfd.callback.evaluate(params, statusContainer);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
      };
      Twinkle.xfd.callbacks = {
        afd: {
          main: (tagging_page) => {
            const params = tagging_page.getCallbackParameters();
            Twinkle.xfd.callbacks.afd.taggingArticle(tagging_page);
            const discussion_page = new Morebits.wiki.page(params.logpage, window.wgULS("加入讨论到当日列表", "加入討論到當日列表"));
            discussion_page.setFollowRedirect(true);
            discussion_page.setCallbackParameters(params);
            discussion_page.load(Twinkle.xfd.callbacks.afd.todaysList);
            if (params.notify) {
              if (params.creator === mw.config.get("wgUserName")) {
                Morebits.status.warn("".concat(window.wgULS("通知页面创建者（", "通知頁面建立者（") + params.creator, "）"), window.wgULS("您创建了该页，跳过通知", "您建立了該頁，跳過通知"));
                params.creator = null;
              } else {
                const talkPageName = "User talk:".concat(params.creator);
                const usertalkpage = new Morebits.wiki.page(talkPageName, "".concat(window.wgULS("通知页面创建者（", "通知頁面建立者（") + params.creator, "）"));
                const notifytext = "\n{{".concat("subst:").concat("AFDNote|".concat(Morebits.pageNameNorm, "}}--~~"), "~~");
                usertalkpage.setAppendText(notifytext);
                usertalkpage.setEditSummary("通知：页面[[".concat(Morebits.pageNameNorm, "]]存废讨论提名"));
                usertalkpage.setChangeTags(Twinkle.changeTags);
                usertalkpage.setCreateOption("recreate");
                usertalkpage.setWatchlist(Twinkle.getPref("xfdWatchUser"));
                usertalkpage.setFollowRedirect(true, false);
                usertalkpage.append();
              }
              if (params.lognomination) {
                Twinkle.xfd.callbacks.addToLog(params, params.creator);
              }
            } else if (params.lognomination) {
              Twinkle.xfd.callbacks.addToLog(params, null);
            }
          },
          taggingArticle: (pageobj) => {
            let text = pageobj.getPageText();
            const params = pageobj.getCallbackParameters();
            let tag = "{{vfd|".concat(Morebits.string.formatReasonText(params.xfdreason));
            if (Morebits.isPageRedirect()) {
              tag += "|r";
            }
            tag += "|date={{".concat("subst:", "#time:Y/m/d}}}}");
            if (params.noinclude) {
              tag = "<noinclude>".concat(tag, "</noinclude>");
              if (text.indexOf("{|") === 0) {
                tag += "\n";
              }
            } else {
              tag += "\n";
            }
            const textNoSd = text.replace(/\{\{\s*(db(-\w*)?|d|delete|(?:hang|hold)[- ]?on)\s*(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}\s*/gi, "");
            if (text !== textNoSd && confirm(window.wgULS("在页面上找到快速删除模板，要移除吗？", "在頁面上找到快速刪除模板，要移除嗎？"))) {
              text = textNoSd;
            }
            const textNoNotMandarin = text.replace(/\{\{\s*(NotMandarin|Notchinese|非中文|非現代漢語|非现代汉语|非現代標準漢語|非现代标准汉语)\s*(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}\s*/gi, "");
            if (text !== textNoNotMandarin && confirm(window.wgULS("在页面上找到非现代标准汉语模板，要移除吗？", "在頁面上找到非現代標準漢語模板，要移除嗎？"))) {
              text = textNoNotMandarin;
            }
            const textNoAfc = text.replace(/{{\s*AFC submission\s*\|\s*\|[^}]*?}}\s*/gi, "");
            if (text !== textNoAfc && confirm(window.wgULS("在页面上找到AFC提交模板，要移除吗？", "在頁面上找到AFC提交模板，要移除嗎？"))) {
              text = textNoAfc;
            }
            if (Twinkle.getPref("markXfdPagesAsPatrolled")) {
              pageobj.patrol();
            }
            const ysarchives_page = new Morebits.wikitext.page(text);
            text = ysarchives_page.insertAfterTemplates(tag, Twinkle.hatnoteRegex).getText();
            pageobj.setPageText(text);
            pageobj.setEditSummary("".concat(window.wgULS("页面存废讨论：[[", "頁面存廢討論：[[") + params.logpage, "#").concat(Morebits.pageNameNorm, "]]"));
            pageobj.setChangeTags(Twinkle.changeTags);
            pageobj.setWatchlist(Twinkle.getPref("xfdWatchPage"));
            pageobj.save();
          },
          todaysList: (pageobj) => {
            let text = pageobj.getPageText();
            const params = pageobj.getCallbackParameters();
            let type = "";
            let to = "";
            switch (params.xfdcat) {
              case "fwdcsd":
              case "merge":
                to = params.mergeinto;
              /* Fall through */
              default:
                type = params.xfdcat;
                break;
            }
            let append = true;
            switch (type) {
              case "fame":
              case "substub":
              case "batch": {
                const commentText = "<!-- Twinkle: User:".concat(mw.config.get("wgUserName"), " 的 ").concat(type, " 提删插入点，请勿更改或移除此行，除非不再于此页面提删 -->");
                let newText = "===[[:".concat(Morebits.pageNameNorm, "]]===");
                if (type === "fame") {
                  newText += "\n{{Findsources|".concat(Morebits.pageNameNorm, "}}");
                }
                if (text.includes(commentText)) {
                  text = text.replace(commentText, "".concat(newText, "\n\n").concat(commentText));
                  pageobj.setPageText(text);
                  append = false;
                } else {
                  const safesubst = "safesubst";
                  const appendText = "\n{{".concat(safesubst).concat(":SafeAfdHead}}\n".concat({
                    fame: '== 30天后仍挂有{{tl|notability}}模板的条目 ==\n<span style="font-size: smaller;">（已挂[[Template:notability|不符收录标准模板]]30天）</span>',
                    substub: '== 30天后仍挂有{{tl|substub}}模板的条目 ==\n<span style="font-size: smaller;">（已挂[[Template:substub|小小条目模板]]30天）</span>',
                    batch: "== 批量提删 =="
                  }[type], "\n").concat(newText, "\n\n").concat(commentText, "\n----\n:建议：删除前述页面；理由：").concat(Morebits.string.formatReasonText(params.xfdreason), "\n提报以上").concat({
                    fame: "<u>不符合收录标准</u>条目",
                    substub: "<u>长度过短</u>条目",
                    batch: "页面"
                  }[type], '的求闻编者及时间：<br id="no-new-title">~~').concat("~~"));
                  pageobj.setAppendText(appendText);
                }
                break;
              }
              default:
                pageobj.setAppendText("\n{{".concat("subst:", "DRItem|Type=".concat(type, "|DRarticles=").concat(Morebits.pageNameNorm, "|Reason=").concat(Morebits.string.formatReasonText(params.xfdreason)).concat(params.fwdcsdreason.trim() === "" ? "" : "<br>\n转交理由：".concat(params.fwdcsdreason), "|To=").concat(to, "}}~~").concat("~~")));
                break;
            }
            pageobj.setEditSummary("加入[[".concat(Morebits.pageNameNorm, "]]"));
            pageobj.setChangeTags(Twinkle.changeTags);
            pageobj.setWatchlist(Twinkle.getPref("xfdWatchDiscussion"));
            pageobj.setCreateOption("recreate");
            if (append) {
              pageobj.append();
            } else {
              pageobj.save();
            }
            Twinkle.xfd.currentRationale = null;
          },
          lookupCreation: (target_page) => {
            target_page.getStatusElement().info("完成");
            const params = target_page.getCallbackParameters();
            params.creator = target_page.getCreator();
            const tagging_page = new Morebits.wiki.page(mw.config.get("wgPageName"), window.wgULS("加入存废讨论模板到页面", "加入存廢討論模板到頁面"));
            tagging_page.setFollowRedirect(false);
            tagging_page.setCallbackParameters(params);
            tagging_page.load(Twinkle.xfd.callbacks.afd.tryTagging);
          },
          tryTagging: (tagging_page) => {
            const statelem = tagging_page.getStatusElement();
            if (!tagging_page.exists()) {
              statelem.error(window.wgULS("页面不存在，可能已被删除", "頁面不存在，可能已被刪除"));
              return;
            }
            const text = tagging_page.getPageText();
            const xfd = /(?:\{\{([rsaiftcmv]fd|md1|proposed deletion)[^{}]*?\}\})/i.exec(text);
            if (xfd && !confirm(window.wgULS("删除相关模板{{", "刪除相關模板{{") + xfd[1] + window.wgULS("}}已被置于页面中，您是否仍想继续提报？", "}}已被置於頁面中，您是否仍想繼續提報？"))) {
              statelem.error(window.wgULS("页面已被提交至存废讨论。", "頁面已被提交至存廢討論。"));
              return;
            }
            const copyvio = /(?:\{\{\s*(copyvio)[^{}]*?\}\})/i.exec(text);
            if (copyvio) {
              statelem.error(window.wgULS("页面中已有著作权验证模板。", "頁面中已有著作權驗證模板。"));
              return;
            }
            Twinkle.xfd.callbacks.afd.main(tagging_page);
          }
        },
        ffd: {
          main: (tagging_page) => {
            const params = tagging_page.getCallbackParameters();
            Twinkle.xfd.callbacks.ffd.taggingImage(tagging_page);
            const ysarchives_page = new Morebits.wiki.page(params.logpage, window.wgULS("加入讨论到当日列表", "加入討論到當日列表"));
            ysarchives_page.setFollowRedirect(true);
            ysarchives_page.setCallbackParameters(params);
            ysarchives_page.load(Twinkle.xfd.callbacks.ffd.todaysList);
            if (params.notify) {
              if (params.creator === mw.config.get("wgUserName")) {
                Morebits.status.warn("".concat(window.wgULS("通知页面创建者（", "通知頁面建立者（") + params.creator, "）"), window.wgULS("您创建了该页，跳过通知", "您建立了該頁，跳過通知"));
                return;
              }
              const talkPageName = "User talk:".concat(params.creator);
              const usertalkpage = new Morebits.wiki.page(talkPageName, "".concat(window.wgULS("通知页面创建者（", "通知頁面建立者（") + params.creator, "）"));
              const notifytext = "\n{{".concat("subst:", "idw|File:".concat(mw.config.get("wgTitle"), "}}"), "--~~", "~~");
              usertalkpage.setAppendText(notifytext);
              usertalkpage.setEditSummary("通知：文件[[".concat(Morebits.pageNameNorm, "]]存废讨论提名"));
              usertalkpage.setChangeTags(Twinkle.changeTags);
              usertalkpage.setCreateOption("recreate");
              usertalkpage.setWatchlist(Twinkle.getPref("xfdWatchUser"));
              usertalkpage.setFollowRedirect(true, false);
              usertalkpage.append();
              if (params.lognomination) {
                Twinkle.xfd.callbacks.addToLog(params, params.creator);
              }
            } else if (params.lognomination) {
              Twinkle.xfd.callbacks.addToLog(params, null);
            }
          },
          taggingImage: (pageobj) => {
            const text = pageobj.getPageText();
            const params = pageobj.getCallbackParameters();
            pageobj.setPageText("{{ifd|".concat(Morebits.string.formatReasonText(params.xfdreason), "|date={{").concat("subst:", "#time:c}}}}\n".concat(text)));
            pageobj.setEditSummary("".concat(window.wgULS("文件存废讨论：[[", "檔案存廢討論：[[") + params.logpage, "#").concat(Morebits.pageNameNorm, "]]"));
            pageobj.setChangeTags(Twinkle.changeTags);
            pageobj.setWatchlist(Twinkle.getPref("xfdWatchPage"));
            pageobj.setCreateOption("recreate");
            pageobj.save();
          },
          todaysList: (pageobj) => {
            const params = pageobj.getCallbackParameters();
            pageobj.setAppendText("\n{{".concat("subst:", "IfdItem|Filename=".concat(mw.config.get("wgTitle"), "|Uploader=").concat(params.creator, "|Reason=").concat(Morebits.string.formatReasonText(params.xfdreason), "}}--~~").concat("~~")));
            pageobj.setEditSummary("加入[[".concat(Morebits.pageNameNorm, "]]"));
            pageobj.setChangeTags(Twinkle.changeTags);
            pageobj.setWatchlist(Twinkle.getPref("xfdWatchDiscussion"));
            pageobj.setCreateOption("recreate");
            pageobj.append(() => {
              Twinkle.xfd.currentRationale = null;
            });
          },
          lookupCreation: (target_page) => {
            target_page.getStatusElement().info("完成");
            const params = target_page.getCallbackParameters();
            params.creator = target_page.getCreator();
            const tagging_page = new Morebits.wiki.page(mw.config.get("wgPageName"), window.wgULS("加入存废讨论模板到文件描述页", "加入存廢討論模板到檔案描述頁"));
            tagging_page.setFollowRedirect(false);
            tagging_page.setCallbackParameters(params);
            tagging_page.load(Twinkle.xfd.callbacks.ffd.tryTagging);
          },
          tryTagging: (tagging_page) => {
            const statelem = tagging_page.getStatusElement();
            if (!tagging_page.exists()) {
              statelem.error(window.wgULS("页面不存在，可能已被删除", "頁面不存在，可能已被刪除"));
              return;
            }
            const text = tagging_page.getPageText();
            const xfd = /(?:\{\{([rsaiftcmv]fd|md1|proposed deletion)[^{}]*?\}\})/i.exec(text);
            if (xfd && !confirm(window.wgULS("删除相关模板{{", "刪除相關模板{{") + xfd[1] + window.wgULS("}}已被置于页面中，您是否仍想继续提报？", "}}已被置於頁面中，您是否仍想繼續提報？"))) {
              statelem.error(window.wgULS("页面已被提交至存废讨论。", "頁面已被提交至存廢討論。"));
              return;
            }
            Twinkle.xfd.callbacks.ffd.main(tagging_page);
          }
        },
        addToLog: (params, initialContrib) => {
          const editsummary = window.wgULS("记录对[[", "記錄對[[") + Morebits.pageNameNorm + window.wgULS("]]的存废讨论提名", "]]的存廢討論提名");
          const usl = new Morebits.userspaceLogger(Twinkle.getPref("xfdLogPageName"));
          usl.initialText = window.wgULS("这是该用户使用[[H:TW|Twinkle]]的提删模块做出的[[LIB:XFD|存废讨论]]提名列表。\n\n若您不再想保留此日志，请在[[".concat(Twinkle.getPref("configPage"), "|参数设置]]中关掉，并使用[[LIB:CSD#O1|CSD O1]]提交快速删除。"), "這是該使用者使用[[H:TW|Twinkle]]的提刪模塊做出的[[LIB:XFD|存廢討論]]提名列表。\n\n若您不再想保留此日誌，請在[[".concat(Twinkle.getPref("configPage"), "|偏好設定]]中關掉，並使用[[LIB:CSD#O1|CSD O1]]提交快速刪除。"));
          let xfdCatName;
          switch (params.xfdcat) {
            case "delete":
              xfdCatName = window.wgULS("删除", "刪除");
              break;
            case "merge":
              xfdCatName = window.wgULS("合并到", "合併到");
              break;
            case "fwdcsd":
              xfdCatName = window.wgULS("转交自快速删除候选", "轉交自快速刪除候選");
              break;
            case "fame":
              xfdCatName = window.wgULS("批量关注度提删", "批次關注度提刪");
              break;
            case "substub":
              xfdCatName = window.wgULS("批量小小作品提删", "批次小小作品提刪");
              break;
            case "batch":
              xfdCatName = window.wgULS("批量其他提删", "批次其他提刪");
              break;
            default:
              xfdCatName = window.wgULS("文件存废讨论", "檔案存廢討論");
              break;
          }
          let appendText = "# [[:".concat(Morebits.pageNameNorm, "]]");
          if (mw.config.get("wgNamespaceNumber") === 6) {
            appendText += "（[{{fullurl:Special:Log|page=".concat(mw.util.wikiUrlencode(mw.config.get("wgPageName")), "}} ").concat(window.wgULS("日志", "日誌"), "]）");
          }
          appendText += "：".concat(xfdCatName);
          if (params.xfdcat === "merge") {
            appendText += "[[:".concat(params.mergeinto, "]]");
          }
          appendText += "。";
          if (params.xfdreason) {
            appendText += "'''".concat(params.xfdcat === "fwdcsd" ? window.wgULS("原删除理据", "原刪除理據") : window.wgULS("理据", "理據"), "'''：").concat(Morebits.string.formatReasonForLog(params.xfdreason));
            appendText = Morebits.string.appendPunctuation(appendText);
          }
          if (params.fwdcsdreason) {
            appendText += "'''".concat(params.xfdcat === "fwdcsd" ? window.wgULS("转交理据", "轉交理據") : window.wgULS("理据", "理據"), "'''：").concat(Morebits.string.formatReasonForLog(params.fwdcsdreason));
            appendText = Morebits.string.appendPunctuation(appendText);
          }
          if (initialContrib) {
            appendText += "；通知{{user|".concat(initialContrib, "}}");
          }
          appendText += " ~~".concat("~~", "~\n");
          usl.changeTags = Twinkle.changeTags;
          usl.log(appendText, editsummary);
        }
      };
      Twinkle.xfd.callback.evaluate = (params, statusContainer) => {
        if (params.xfdcat === "merge" && params.mergeinto.trim() === "") {
          void mw.notify(window.wgULS("请提供合并目标！", "請提供合併目標！"), {
            type: "warn",
            tag: "twinklexfd"
          });
          return;
        }
        Morebits.status.init(statusContainer);
        Twinkle.xfd.currentRationale = params.xfdreason;
        Morebits.status.onError(Twinkle.xfd.printRationale);
        if (!params.category) {
          Morebits.status.error("错误", "未定义的动作");
          return;
        }
        let target_page;
        const date = new Morebits.date();
        switch (params.category) {
          case "afd":
            params.logpage = "LIB_talk:存废讨论/记录/".concat(date.format("YYYY/MM/DD", "utc"));
            params.lognomination = Twinkle.getPref("logXfdNominations") && !Twinkle.getPref("noLogOnXfdNomination").includes(params.xfdcat);
            Morebits.wiki.addCheckpoint();
            Morebits.wiki.actionCompleted.redirect = params.logpage;
            Morebits.wiki.actionCompleted.notice = window.wgULS("提名完成，重定向到讨论页", "提名完成，重新導向到討論頁");
            target_page = new Morebits.wiki.page(mw.config.get("wgPageName"), window.wgULS("获取页面创建信息", "取得頁面建立資訊"));
            target_page.setCallbackParameters(params);
            if (mw.config.get("wgPageContentModel") === "wikitext") {
              target_page.setLookupNonRedirectCreator(true);
            }
            target_page.lookupCreation(Twinkle.xfd.callbacks.afd.lookupCreation);
            Morebits.wiki.removeCheckpoint();
            break;
          case "ffd": {
            params.logpage = "LIB_talk:存废讨论/记录/".concat(date.format("YYYY/MM/DD", "utc"));
            params.lognomination = Twinkle.getPref("logXfdNominations") && !Twinkle.getPref("noLogOnXfdNomination").includes("ffd");
            Morebits.wiki.addCheckpoint();
            Morebits.wiki.actionCompleted.redirect = params.logpage;
            Morebits.wiki.actionCompleted.notice = window.wgULS("提名完成，重定向到讨论页", "提名完成，重新導向到討論頁");
            const ysarchives_page = new Morebits.wiki.page(mw.config.get("wgPageName"), window.wgULS("获取页面创建信息", "取得頁面建立資訊"));
            ysarchives_page.setCallbackParameters(params);
            ysarchives_page.setLookupNonRedirectCreator(true);
            ysarchives_page.lookupCreation(Twinkle.xfd.callbacks.ffd.lookupCreation);
            Morebits.wiki.removeCheckpoint();
            break;
          }
          default:
            void mw.notify("twinklexfd：未定义的类别", {
              type: "warn",
              tag: "twinklexfd"
            });
            break;
        }
      };
      Twinkle.addInitCallback(Twinkle.xfd, "xfd");
    })();
  }
});
var import_vue35;
var import_codex10;
var import_vue36;
var TwImageDialog_default;
var init_TwImageDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwImageDialog.vue?type=script"() {
    import_vue35 = require("vue");
    import_codex10 = require("@wikimedia/codex");
    import_vue36 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwImageDialog_default = /* @__PURE__ */ (0, import_vue35.defineComponent)({
      __name: "TwImageDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        initialNotify: {
          type: Boolean,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue36.ref)(true);
        const notify = (0, import_vue36.ref)(props.initialNotify);
        const selectedType = (0, import_vue36.ref)("no source");
        const f1Source = (0, import_vue36.ref)("");
        const f4Type = (0, import_vue36.ref)("");
        const submitting = (0, import_vue36.ref)(false);
        const statusRef = (0, import_vue36.ref)(null);
        const typeOptions = [{
          value: "no permission",
          label: uls("明显侵权之文件（CSD F1）", "明顯侵權之檔案（CSD F1）")
        }, {
          value: "no source",
          label: uls("来源不明（CSD F3）", "來源不明（CSD F3）")
        }, {
          value: "no license",
          label: uls("未知著作权信息（CSD F3）", "未知著作權資訊（CSD F3）")
        }, {
          value: "no license",
          label: uls("著作权无法被查证（CSD F3）", "著作權無法被查證（CSD F3）")
        }, {
          value: "replaceable fair use",
          label: uls("可被替代的非自由著作权文件（CSD F4）", "可被替代的非自由著作權檔案（CSD F4）")
        }, {
          value: "orphaned fair use",
          label: uls("没有被条目使用的非自由著作权文件（CSD F5）", "沒有被條目使用的非自由著作權檔案（CSD F5）")
        }, {
          value: "no fair use rationale",
          label: uls("没有填写任何合理使用依据的非自由著作权文件（CSD F5）", "沒有填寫任何合理使用依據的非自由著作權檔案（CSD F5）")
        }];
        const f4TypeOptions = (0, import_vue36.computed)(() => [{
          value: "",
          label: uls("请选择", "請選擇")
        }, {
          value: "1",
          label: uls("有其他自由著作权文件展示相同的事物", "有其他自由著作權檔案展示相同的事物")
        }, {
          value: "2",
          label: uls("文件描述的是在世或假定在世人物、仍然存在的建筑、室外雕塑或仍然在售的商品，且预计自行拍摄的照片不受他人著作权保护", "檔案描述的是在世或假定在世人物、仍然存在的建築、室外雕塑或仍然在售的商品，且預計自行拍攝的相片不受他人著作權保護")
        }, {
          value: "3",
          label: uls("文件为可自行绘制的地图或图表", "檔案為可自行繪製的地圖或圖表")
        }, {
          value: "4",
          label: uls("文件来自商业图片机构（如Getty）", "檔案來自商業圖片機構（如Getty）")
        }]);
        const showF1Source = (0, import_vue36.computed)(() => selectedType.value === "no permission");
        const showF4Type = (0, import_vue36.computed)(() => selectedType.value === "replaceable fair use");
        const primaryAction = (0, import_vue36.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS8, _statusRef$value8;
          if (submitting.value) {
            return;
          }
          if (showF4Type.value && !f4Type.value) {
            void mw.notify(uls("CSD F4：请选择适用类型。", "CSD F4：請選擇適用類別。"), {
              type: "warn",
              tag: "twinkleimage"
            });
            return;
          }
          submitting.value = true;
          emit("submit", {
            type: selectedType.value,
            notify: notify.value,
            f1_source: f1Source.value,
            f4_type: f4Type.value
          }, (_statusRef$value$getS8 = (_statusRef$value8 = statusRef.value) === null || _statusRef$value8 === void 0 ? void 0 : _statusRef$value8.getStatusRoot()) !== null && _statusRef$value$getS8 !== void 0 ? _statusRef$value$getS8 : null);
        };
        (0, import_vue36.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          notify,
          selectedType,
          f1Source,
          f4Type,
          submitting,
          statusRef,
          typeOptions,
          f4TypeOptions,
          showF1Source,
          showF4Type,
          primaryAction,
          submit,
          get CdxCheckbox() {
            return import_codex10.CdxCheckbox;
          },
          get CdxField() {
            return import_codex10.CdxField;
          },
          get CdxRadio() {
            return import_codex10.CdxRadio;
          },
          get CdxSelect() {
            return import_codex10.CdxSelect;
          },
          get CdxTextArea() {
            return import_codex10.CdxTextArea;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
function render10(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue37.openBlock)(), (0, import_vue37.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[4] || (_cache[4] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue37.withCtx)(() => [(0, import_vue37.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.notify,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.notify = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue37.withCtx)(() => [(0, import_vue37.createTextVNode)(
        (0, import_vue37.toDisplayString)($setup.uls("通知上传者", "通知上傳者")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue37.createVNode)($setup["CdxField"], {
      "is-fieldset": ""
    }, {
      label: (0, import_vue37.withCtx)(() => [(0, import_vue37.createTextVNode)(
        (0, import_vue37.toDisplayString)($setup.uls("需要的动作", "需要的動作")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue37.withCtx)(() => [((0, import_vue37.openBlock)(), (0, import_vue37.createElementBlock)(
        import_vue37.Fragment,
        null,
        (0, import_vue37.renderList)($setup.typeOptions, (option) => {
          return (0, import_vue37.createVNode)($setup["CdxRadio"], {
            key: "".concat(option.value, "-").concat(option.label),
            modelValue: $setup.selectedType,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.selectedType = $event),
            name: "twinkle-image-type",
            "input-value": option.value,
            disabled: $setup.submitting
          }, {
            default: (0, import_vue37.withCtx)(() => [(0, import_vue37.createTextVNode)(
              (0, import_vue37.toDisplayString)(option.label),
              1
              /* TEXT */
            )]),
            _: 2
            /* DYNAMIC */
          }, 1032, ["modelValue", "input-value", "disabled"]);
        }),
        64
        /* STABLE_FRAGMENT */
      ))]),
      _: 1
      /* STABLE */
    }), $setup.showF1Source ? ((0, import_vue37.openBlock)(), (0, import_vue37.createBlock)($setup["CdxField"], {
      key: 0
    }, {
      label: (0, import_vue37.withCtx)(() => [(0, import_vue37.createTextVNode)(
        (0, import_vue37.toDisplayString)($setup.uls("侵权来源：", "侵權來源：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue37.withCtx)(() => [(0, import_vue37.createVNode)($setup["CdxTextArea"], {
        modelValue: $setup.f1Source,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.f1Source = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    })) : (0, import_vue37.createCommentVNode)("v-if", true), $setup.showF4Type ? ((0, import_vue37.openBlock)(), (0, import_vue37.createBlock)($setup["CdxField"], {
      key: 1
    }, {
      label: (0, import_vue37.withCtx)(() => [(0, import_vue37.createTextVNode)(
        (0, import_vue37.toDisplayString)($setup.uls("适用类型：", "適用類別：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue37.withCtx)(() => [(0, import_vue37.createVNode)($setup["CdxSelect"], {
        selected: $setup.f4Type,
        "onUpdate:selected": _cache[3] || (_cache[3] = ($event) => $setup.f4Type = $event),
        "menu-items": $setup.f4TypeOptions,
        disabled: $setup.submitting
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    })) : (0, import_vue37.createCommentVNode)("v-if", true), (0, import_vue37.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue37;
var init_TwImageDialog2 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwImageDialog.vue?type=template"() {
    import_vue37 = require("vue");
  }
});
//! src/Twinkle/modules/ui/TwImageDialog.vue
var TwImageDialog_default2;
var init_TwImageDialog3 = __esm({
  "src/Twinkle/modules/ui/TwImageDialog.vue"() {
    init_TwImageDialog();
    init_TwImageDialog2();
    TwImageDialog_default.render = render10;
    TwImageDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwImageDialog.vue";
    TwImageDialog_default2 = TwImageDialog_default;
  }
});
//! src/Twinkle/modules/twinkleimage.js
var twinkleimage_exports = {};
var import_vue38;
var init_twinkleimage = __esm({
  "src/Twinkle/modules/twinkleimage.js"() {
    "use strict";
    import_vue38 = require("vue");
    init_TwImageDialog3();
    /*! Twinkle.js - twinkleimage.js */
    (function twinkleimage() {
      Twinkle.image = () => {
        if (mw.config.get("wgNamespaceNumber") === 6 && !document.querySelector("#mw-sharedupload") && document.querySelector("#mw-imagepage-section-filehistory")) {
          Twinkle.addPortletLink(Twinkle.image.callback, window.wgULS("图权", "圖權"), "tw-di", window.wgULS("提交文件快速删除", "提交檔案快速刪除"));
        }
      };
      Twinkle.image.callback = () => {
        const root = document.createElement("div");
        document.body.append(root);
        const app = (0, import_vue38.createApp)({
          render: () => {
            return (0, import_vue38.h)(TwImageDialog_default2, {
              title: window.wgULS("文件快速删除候选", "檔案快速刪除候選"),
              initialNotify: Twinkle.getPref("notifyUserOnDeli"),
              footerLinks: [{
                text: window.wgULS("快速删除条例", "快速刪除條例"),
                href: mw.util.getUrl("LIB:CSD")
              }, {
                text: window.wgULS("图权设置", "圖權設定"),
                href: mw.util.getUrl("H:TW/PREF#image")
              }, {
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#image")
              }],
              onSubmit: (params, statusContainer) => {
                Twinkle.image.callback.evaluate(params, statusContainer);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
      };
      Twinkle.image.callback.evaluate = (params, statusContainer) => {
        let notify = params.notify;
        const type = params.type;
        let csdcrit;
        switch (type) {
          case "no source":
            csdcrit = "f3";
            break;
          case "no license":
            csdcrit = "f3";
            break;
          case "orphaned fair use":
            csdcrit = "f5";
            notify = false;
            break;
          case "no permission":
            csdcrit = "f1";
            break;
          case "no fair use rationale":
            csdcrit = "f5";
            break;
          case "replaceable fair use":
            csdcrit = "f4";
            break;
          default:
            throw new Error("Twinkle.image.callback.evaluate：未知条款");
        }
        const lognomination = Twinkle.getPref("logSpeedyNominations") && !Twinkle.getPref("noLogOnSpeedyNomination").includes(csdcrit.toLowerCase());
        const templatename = type;
        params.templatename = templatename;
        params.normalized = csdcrit;
        params.lognomination = lognomination;
        if (csdcrit === "f4" && !params.f4_type) {
          void mw.notify(window.wgULS("CSD F4：请选择适用类型。", "CSD F4：請選擇適用類別。"), {
            type: "warn",
            tag: "twinkleimage"
          });
          return false;
        }
        Morebits.status.init(statusContainer);
        Morebits.wiki.actionCompleted.redirect = mw.config.get("wgPageName");
        Morebits.wiki.actionCompleted.notice = window.wgULS("标记完成", "標記完成");
        const ysarchives_page = new Morebits.wiki.page(mw.config.get("wgPageName"), window.wgULS("加入删除标记", "加入刪除標記"));
        ysarchives_page.setCallbackParameters(params);
        ysarchives_page.load(Twinkle.image.callbacks.taggingImage);
        if (notify) {
          ysarchives_page.lookupCreation(Twinkle.image.callbacks.userNotification);
        } else {
          if (lognomination) {
            params.fromDI = true;
            Twinkle.speedy.callbacks.user.addToLog(params, null);
          }
          if (type !== "orphaned fair use") {
            const noteData = document.createElement("pre");
            noteData.appendChild(document.createTextNode("{{".concat("subst:", "Uploadvionotice|".concat(Morebits.pageNameNorm, "}}--~~"), "~~")));
            Morebits.status.info("提示", [window.wgULS("这些内容应贴进上传者对话页：", "這些內容應貼進上傳者討論頁："), noteData]);
          }
        }
      };
      Twinkle.image.callbacks = {
        taggingImage: (pageobj) => {
          let text = pageobj.getPageText();
          const params = pageobj.getCallbackParameters();
          text = text.replace(/\{\{(mtc|(copy |move )?to ?(share|commons)|move to (qiuwen share|wikimedia commons)|copy to (qiuwen share|wikimedia commons))[^}]*\}\}/gi, "");
          if (params.type !== "orphaned fair use") {
            const ysarchives_page = new Morebits.wiki.page("LIB_talk:存废讨论/文件快速删除提报", window.wgULS("加入快速删除记录项", "加入快速刪除記錄項"));
            ysarchives_page.setFollowRedirect(true);
            ysarchives_page.setCallbackParameters(params);
            ysarchives_page.load(Twinkle.image.callbacks.imageList);
          }
          let tag = "";
          switch (params.type) {
            case "orphaned fair use":
              tag = "{{".concat("subst:", "orphaned fair use}}\n");
              break;
            case "no permission":
              tag = "{{".concat("subst:", "".concat(params.templatename, "/auto|1=").concat(params.f1_source.replace(/http/g, "&#104;ttp").replace(/\n+/g, "\n").replace(/^\s*([^*])/gm, "* $1").replace(/^\* $/m, ""), "}}\n"));
              break;
            case "replaceable fair use":
              tag = "{{".concat("subst:", "".concat(params.templatename, "/auto|1=").concat(params.f4_type, "}}\n"));
              break;
            default:
              tag = "{{".concat("subst:", "".concat(params.templatename, "/auto}}\n"));
              break;
          }
          const textNoSd = text.replace(/\{\{\s*(db(-\w*)?|d|delete|(?:hang|hold)[- ]?on)\s*(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}\s*/gi, "");
          if (text !== textNoSd && confirm(window.wgULS("在页面上找到快速删除模板，要移除吗？", "在頁面上找到快速刪除模板，要移除嗎？"))) {
            text = textNoSd;
          }
          pageobj.setPageText(tag + text);
          let editSummary = window.wgULS("请求快速删除（", "請求快速刪除（");
          editSummary += "[[LIB:CSD#".concat(params.normalized.toUpperCase(), "|CSD ").concat(params.normalized.toUpperCase(), "]]");
          editSummary += "）";
          pageobj.setEditSummary(editSummary);
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setWatchlist(Twinkle.getPref("deliWatchPage"));
          pageobj.setCreateOption("nocreate");
          pageobj.save();
        },
        userNotification: (pageobj) => {
          const params = pageobj.getCallbackParameters();
          const initialContrib = pageobj.getCreator();
          if (initialContrib === mw.config.get("wgUserName")) {
            pageobj.getStatusElement().warn("您（".concat(initialContrib, "）").concat(window.wgULS("创建了该页，跳过通知", "建立了該頁，跳過通知")));
          } else {
            const talkPageName = "User talk:".concat(initialContrib);
            const usertalkpage = new Morebits.wiki.page(talkPageName, "".concat(window.wgULS("通知上传者", "通知上傳者"), "（").concat(initialContrib, "）"));
            const notifytext = "\n{{".concat("subst:", "Di-".concat(params.templatename, "-notice|1=").concat(Morebits.pageNameNorm, "}}--~~"), "~~");
            usertalkpage.setAppendText(notifytext);
            usertalkpage.setEditSummary(window.wgULS("通知：文件[[", "通知：檔案[[") + Morebits.pageNameNorm + window.wgULS("]]快速删除提名", "]]快速刪除提名"));
            usertalkpage.setChangeTags(Twinkle.changeTags);
            usertalkpage.setCreateOption("recreate");
            usertalkpage.setWatchlist(Twinkle.getPref("deliWatchUser"));
            usertalkpage.setFollowRedirect(true, false);
            usertalkpage.append();
          }
          if (params.lognomination) {
            params.fromDI = true;
            Twinkle.speedy.callbacks.user.addToLog(params, initialContrib);
          }
        },
        imageList: (pageobj) => {
          const text = pageobj.getPageText();
          pageobj.setPageText("".concat(text, "\n* [[:").concat(Morebits.pageNameNorm, "]]--~~").concat("~~"));
          pageobj.setEditSummary("加入[[".concat(Morebits.pageNameNorm, "]]"));
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setCreateOption("recreate");
          pageobj.save();
        }
      };
      Twinkle.addInitCallback(Twinkle.image, "image");
    })();
  }
});
var import_vue39;
var import_codex11;
var import_vue40;
var TwProtectDialog_default;
var init_TwProtectDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwProtectDialog.vue?type=script"() {
    import_vue39 = require("vue");
    import_codex11 = require("@wikimedia/codex");
    init_utc8();
    import_vue40 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwProtectDialog_default = /* @__PURE__ */ (0, import_vue39.defineComponent)({
      __name: "TwProtectDialog",
      props: {
        isSysop: {
          type: Boolean,
          required: true
        },
        pageExists: {
          type: Boolean,
          required: true
        },
        isScribunto: {
          type: Boolean,
          required: true
        },
        isTemplate: {
          type: Boolean,
          required: true
        },
        title: {
          type: String,
          required: true
        },
        protectionInfo: {
          type: Object,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        },
        protectionLevels: {
          type: Array,
          required: true
        },
        protectionLengths: {
          type: Array,
          required: true
        },
        protectionTypesAdmin: {
          type: Array,
          required: true
        },
        protectionTypesCreateOnly: {
          type: Array,
          required: true
        },
        protectionTypesCreate: {
          type: Array,
          required: true
        },
        protectionTags: {
          type: Array,
          required: true
        },
        protectionPresetsInfo: {
          type: Object,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue40.ref)(true);
        const submitting = (0, import_vue40.ref)(false);
        const actiontype = (0, import_vue40.ref)(props.isSysop ? "protect" : "request");
        const category = (0, import_vue40.ref)("");
        const editmodify = (0, import_vue40.ref)(true);
        const movemodify = (0, import_vue40.ref)(true);
        const editlevel = (0, import_vue40.ref)("sysop");
        const movelevel = (0, import_vue40.ref)("sysop");
        const createlevel = (0, import_vue40.ref)("sysop");
        const editexpiry = (0, import_vue40.ref)("1 week");
        const moveexpiry = (0, import_vue40.ref)("1 week");
        const createexpiry = (0, import_vue40.ref)("1 week");
        const protectReason = (0, import_vue40.ref)("");
        const close = (0, import_vue40.ref)(true);
        const tagtype = (0, import_vue40.ref)("pp-vandalism");
        const small = (0, import_vue40.ref)(false);
        const noinclude = (0, import_vue40.ref)(props.isTemplate);
        const showexpiry = (0, import_vue40.ref)(true);
        const expiry = (0, import_vue40.ref)("");
        const reason = (0, import_vue40.ref)("");
        const statusRef = (0, import_vue40.ref)(null);
        const customEditExpiries = (0, import_vue40.ref)([]);
        const customMoveExpiries = (0, import_vue40.ref)([]);
        const customCreateExpiries = (0, import_vue40.ref)([]);
        const customEditDate = (0, import_vue40.ref)("");
        const customMoveDate = (0, import_vue40.ref)("");
        const customCreateDate = (0, import_vue40.ref)("");
        const tagRadioDisabled = (0, import_vue40.computed)(() => !props.pageExists || props.isScribunto);
        const showPresetField = (0, import_vue40.computed)(() => actiontype.value !== "tag");
        const showTagField = (0, import_vue40.computed)(() => actiontype.value === "tag" || actiontype.value === "protect" && props.pageExists && !props.isScribunto);
        const showProtectField = (0, import_vue40.computed)(() => actiontype.value === "protect");
        const showRequestField = (0, import_vue40.computed)(() => actiontype.value === "request");
        const showShowexpiry = (0, import_vue40.computed)(() => actiontype.value !== "tag");
        const flattenGroups = (groups) => {
          const items = [];
          var _iterator30 = _createForOfIteratorHelper(groups.entries()), _step30;
          try {
            for (_iterator30.s(); !(_step30 = _iterator30.n()).done; ) {
              const [groupIndex, group] = _step30.value;
              if (group.list) {
                items.push({
                  value: "__group_".concat(groupIndex),
                  label: group.label,
                  disabled: true
                });
                var _iterator31 = _createForOfIteratorHelper(group.list), _step31;
                try {
                  for (_iterator31.s(); !(_step31 = _iterator31.n()).done; ) {
                    const item = _step31.value;
                    items.push({
                      value: item.value,
                      label: item.label
                    });
                  }
                } catch (err) {
                  _iterator31.e(err);
                } finally {
                  _iterator31.f();
                }
              } else if (group.value !== void 0) {
                items.push({
                  value: group.value,
                  label: group.label
                });
              }
            }
          } catch (err) {
            _iterator30.e(err);
          } finally {
            _iterator30.f();
          }
          return items;
        };
        const categoryOptions = (0, import_vue40.computed)(() => {
          let list;
          if (actiontype.value === "request") {
            list = props.pageExists ? [...props.protectionTypesAdmin, ...props.protectionTypesCreateOnly] : props.protectionTypesCreate;
          } else {
            list = props.pageExists ? props.protectionTypesAdmin : props.protectionTypesCreate;
          }
          return flattenGroups(list);
        });
        const firstCategoryValue = (0, import_vue40.computed)(() => {
          const list = actiontype.value === "request" ? props.pageExists ? [...props.protectionTypesAdmin, ...props.protectionTypesCreateOnly] : props.protectionTypesCreate : props.pageExists ? props.protectionTypesAdmin : props.protectionTypesCreate;
          var _iterator32 = _createForOfIteratorHelper(list), _step32;
          try {
            for (_iterator32.s(); !(_step32 = _iterator32.n()).done; ) {
              const group = _step32.value;
              if (group.list) {
                const firstItem = group.list[0];
                if (firstItem) {
                  return firstItem.value;
                }
              } else if (group.value !== void 0) {
                return group.value;
              }
            }
          } catch (err) {
            _iterator32.e(err);
          } finally {
            _iterator32.f();
          }
          return "";
        });
        const editlevelItems = (0, import_vue40.computed)(() => props.protectionLevels.filter((level) => props.isTemplate || level.value !== "templateeditor").map((level) => ({
          value: level.value,
          label: level.label
        })));
        const movelevelItems = (0, import_vue40.computed)(() => props.protectionLevels.filter((level) => level.value !== "autoconfirmed" && (props.isTemplate || level.value !== "templateeditor")).map((level) => ({
          value: level.value,
          label: level.label
        })));
        const createlevelItems = (0, import_vue40.computed)(() => props.protectionLevels.filter((level) => level.value !== "templateeditor").map((level) => ({
          value: level.value,
          label: level.label
        })));
        const tagtypeItems = (0, import_vue40.computed)(() => flattenGroups(props.protectionTags));
        const baseExpiryItems = (0, import_vue40.computed)(() => props.protectionLengths.map((item) => ({
          value: item.value,
          label: item.label
        })));
        const customExpiryLabel = (item) => {
          const match = /^(\d{4}-\d{2}-\d{2})T\d{2}:\d{2}:/.exec(item);
          if (!match) {
            return item;
          }
          const beijing = new Date(new Date(item).getTime() + UTC8_OFFSET_MINUTES * 6e4);
          const pad = (num) => String(num).padStart(2, "0");
          return "".concat(match[1], " ").concat(pad(beijing.getUTCHours()), ":").concat(pad(beijing.getUTCMinutes()), " (UTC+8)");
        };
        const editExpiryItems = (0, import_vue40.computed)(() => [...baseExpiryItems.value, ...customEditExpiries.value.map((item) => ({
          value: item,
          label: customExpiryLabel(item)
        }))]);
        const moveExpiryItems = (0, import_vue40.computed)(() => [...baseExpiryItems.value, ...customMoveExpiries.value.map((item) => ({
          value: item,
          label: customExpiryLabel(item)
        }))]);
        const createExpiryItems = (0, import_vue40.computed)(() => [...baseExpiryItems.value, ...customCreateExpiries.value.map((item) => ({
          value: item,
          label: customExpiryLabel(item)
        }))]);
        const editlevelDisabled = (0, import_vue40.computed)(() => !editmodify.value);
        const editexpiryDisabled = (0, import_vue40.computed)(() => !editmodify.value || editlevel.value === "all");
        const movelevelDisabled = (0, import_vue40.computed)(() => !movemodify.value);
        const moveexpiryDisabled = (0, import_vue40.computed)(() => !movemodify.value || movelevel.value === "all");
        const createexpiryDisabled = (0, import_vue40.computed)(() => createlevel.value === "all");
        const tagOptionsDisabled = (0, import_vue40.computed)(() => tagtype.value === "none" || tagtype.value === "noop");
        const requestExpiryDisabled = (0, import_vue40.computed)(() => category.value === "unprotect");
        const firstProtectionLength = (0, import_vue40.computed)(() => {
          var _props$protectionLeng, _props$protectionLeng2;
          return (_props$protectionLeng = (_props$protectionLeng2 = props.protectionLengths[0]) === null || _props$protectionLeng2 === void 0 ? void 0 : _props$protectionLeng2.value) !== null && _props$protectionLeng !== void 0 ? _props$protectionLeng : "1 day";
        });
        const beijingToday = (0, import_vue40.computed)(() => new Date(Date.now() + UTC8_OFFSET_MINUTES * 6e4).toISOString().slice(0, 10));
        const applyCustomDate = (target, value) => {
          const iso = beijingDateToISO(value);
          if (target === "edit") {
            if (iso !== value && !customEditExpiries.value.includes(iso)) {
              customEditExpiries.value.push(iso);
            }
            if (iso === value) {
              editexpiry.value = firstProtectionLength.value;
              small.value = false;
            } else {
              editexpiry.value = iso;
              small.value = true;
            }
          } else if (target === "move") {
            if (iso !== value && !customMoveExpiries.value.includes(iso)) {
              customMoveExpiries.value.push(iso);
            }
            moveexpiry.value = iso === value ? firstProtectionLength.value : iso;
          } else {
            if (iso !== value && !customCreateExpiries.value.includes(iso)) {
              customCreateExpiries.value.push(iso);
            }
            createexpiry.value = iso === value ? firstProtectionLength.value : iso;
          }
        };
        (0, import_vue40.watch)(editexpiry, (value) => {
          if (value === "custom") {
            return;
          }
          customEditDate.value = "";
          const index = props.protectionLengths.findIndex((item) => item.value === value);
          if (index !== -1) {
            small.value = index >= 4;
          }
        });
        (0, import_vue40.watch)(moveexpiry, (value) => {
          if (value !== "custom") {
            customMoveDate.value = "";
          }
        });
        (0, import_vue40.watch)(createexpiry, (value) => {
          if (value !== "custom") {
            customCreateDate.value = "";
          }
        });
        (0, import_vue40.watch)(movemodify, () => {
          if (editmodify.value) {
            movelevel.value = editlevel.value;
            moveexpiry.value = editexpiry.value;
          } else {
            movelevel.value = "sysop";
            moveexpiry.value = "infinity";
          }
        });
        (0, import_vue40.watch)(category, (value) => {
          if (!value) {
            return;
          }
          if (actiontype.value === "protect") {
            var _item$reason;
            const item = props.protectionPresetsInfo[value];
            if (!item) {
              return;
            }
            if (props.pageExists) {
              if (item.edit) {
                editmodify.value = true;
                editlevel.value = item.edit;
              } else {
                editmodify.value = false;
              }
              if (item.move) {
                movemodify.value = true;
                movelevel.value = item.move;
              } else {
                movemodify.value = false;
              }
              editexpiry.value = item.expiry || "1 week";
              moveexpiry.value = item.expiry || "1 week";
            } else {
              if (item.create) {
                createlevel.value = item.create;
              }
              createexpiry.value = item.expiry || "1 week";
            }
            protectReason.value = (_item$reason = item.reason) !== null && _item$reason !== void 0 ? _item$reason : "";
            if (props.pageExists && !props.isScribunto) {
              var _item$template;
              tagtype.value = value === "unprotect" ? "none" : (_item$template = item.template) !== null && _item$template !== void 0 ? _item$template : value;
              if (/template/.test(value)) {
                noinclude.value = true;
              } else if (mw.config.get("wgNamespaceNumber") !== 10) {
                noinclude.value = false;
              }
            }
          } else {
            expiry.value = "";
          }
        });
        (0, import_vue40.watch)(actiontype, () => {
          category.value = firstCategoryValue.value;
        });
        category.value = firstCategoryValue.value;
        const buildParams = () => ({
          actiontype: actiontype.value,
          category: category.value,
          editmodify: editmodify.value,
          movemodify: movemodify.value,
          editlevel: editlevel.value,
          movelevel: movelevel.value,
          createlevel: createlevel.value,
          editexpiry: editexpiry.value,
          moveexpiry: moveexpiry.value,
          createexpiry: createexpiry.value,
          protectReason: protectReason.value,
          close: close.value,
          tagtype: tagtype.value,
          small: small.value,
          noinclude: noinclude.value,
          showexpiry: showexpiry.value,
          expiry: expiry.value,
          reason: reason.value
        });
        const primaryAction = (0, import_vue40.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS9, _statusRef$value9;
          if (submitting.value) {
            return;
          }
          submitting.value = true;
          emit("submit", buildParams(), (_statusRef$value$getS9 = (_statusRef$value9 = statusRef.value) === null || _statusRef$value9 === void 0 ? void 0 : _statusRef$value9.getStatusRoot()) !== null && _statusRef$value$getS9 !== void 0 ? _statusRef$value$getS9 : null, () => {
            submitting.value = false;
          });
        };
        (0, import_vue40.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          submitting,
          actiontype,
          category,
          editmodify,
          movemodify,
          editlevel,
          movelevel,
          createlevel,
          editexpiry,
          moveexpiry,
          createexpiry,
          protectReason,
          close,
          tagtype,
          small,
          noinclude,
          showexpiry,
          expiry,
          reason,
          statusRef,
          customEditExpiries,
          customMoveExpiries,
          customCreateExpiries,
          customEditDate,
          customMoveDate,
          customCreateDate,
          tagRadioDisabled,
          showPresetField,
          showTagField,
          showProtectField,
          showRequestField,
          showShowexpiry,
          flattenGroups,
          categoryOptions,
          firstCategoryValue,
          editlevelItems,
          movelevelItems,
          createlevelItems,
          tagtypeItems,
          baseExpiryItems,
          customExpiryLabel,
          editExpiryItems,
          moveExpiryItems,
          createExpiryItems,
          editlevelDisabled,
          editexpiryDisabled,
          movelevelDisabled,
          moveexpiryDisabled,
          createexpiryDisabled,
          tagOptionsDisabled,
          requestExpiryDisabled,
          firstProtectionLength,
          beijingToday,
          applyCustomDate,
          buildParams,
          primaryAction,
          submit,
          get CdxCheckbox() {
            return import_codex11.CdxCheckbox;
          },
          get CdxField() {
            return import_codex11.CdxField;
          },
          get CdxRadio() {
            return import_codex11.CdxRadio;
          },
          get CdxSelect() {
            return import_codex11.CdxSelect;
          },
          get CdxTextArea() {
            return import_codex11.CdxTextArea;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwProtectDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwProtectDialog.vue?type=style&index=0"() {
  }
});
function render11(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue41.openBlock)(), (0, import_vue41.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[24] || (_cache[24] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxField"], {
      "is-fieldset": ""
    }, {
      label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
        (0, import_vue41.toDisplayString)($setup.uls("操作类型", "操作類別")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue41.withCtx)(() => [$props.isSysop ? ((0, import_vue41.openBlock)(), (0, import_vue41.createBlock)($setup["CdxRadio"], {
        key: 0,
        modelValue: $setup.actiontype,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.actiontype = $event),
        name: "twinkle-protect-actiontype",
        "input-value": "protect",
        disabled: $setup.submitting
      }, {
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
          (0, import_vue41.toDisplayString)($setup.uls("保护页面", "保護頁面")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled"])) : (0, import_vue41.createCommentVNode)("v-if", true), (0, import_vue41.createVNode)($setup["CdxRadio"], {
        modelValue: $setup.actiontype,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.actiontype = $event),
        name: "twinkle-protect-actiontype",
        "input-value": "request",
        disabled: $setup.submitting
      }, {
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
          (0, import_vue41.toDisplayString)($setup.uls("请求保护页面", "請求保護頁面")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled"]), (0, import_vue41.createVNode)($setup["CdxRadio"], {
        modelValue: $setup.actiontype,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.actiontype = $event),
        name: "twinkle-protect-actiontype",
        "input-value": "tag",
        disabled: $setup.submitting || $setup.tagRadioDisabled
      }, {
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
          (0, import_vue41.toDisplayString)($setup.uls("用保护模板标记此页", "用保護模板標記此頁")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), $props.protectionInfo.previousNotice ? ((0, import_vue41.openBlock)(), (0, import_vue41.createElementBlock)("div", _hoisted_18, [(0, import_vue41.createTextVNode)(
      (0, import_vue41.toDisplayString)($props.protectionInfo.previousNotice) + " ",
      1
      /* TEXT */
    ), (0, import_vue41.createElementVNode)("a", {
      href: $props.protectionInfo.logLink,
      target: "_blank",
      rel: "noopener noreferrer"
    }, (0, import_vue41.toDisplayString)($setup.uls("保护日志", "保護日誌")), 9, _hoisted_28)])) : (0, import_vue41.createCommentVNode)("v-if", true), $props.protectionInfo.currentStatus ? ((0, import_vue41.openBlock)(), (0, import_vue41.createElementBlock)(
      "div",
      {
        key: 1,
        class: (0, import_vue41.normalizeClass)(["tw-protect-current", {
          "tw-protect-current-warn": $props.protectionInfo.currentStatus.severe
        }])
      },
      [(0, import_vue41.createElementVNode)(
        "b",
        null,
        (0, import_vue41.toDisplayString)($setup.uls("当前保护等级", "目前保護等級")) + "：",
        1
        /* TEXT */
      ), (0, import_vue41.createTextVNode)(
        " " + (0, import_vue41.toDisplayString)($props.protectionInfo.currentStatus.text),
        1
        /* TEXT */
      )],
      2
      /* CLASS */
    )) : (0, import_vue41.createCommentVNode)("v-if", true), (0, import_vue41.createCommentVNode)(" field_preset "), $setup.showPresetField ? ((0, import_vue41.openBlock)(), (0, import_vue41.createBlock)($setup["CdxField"], {
      key: 2
    }, {
      label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
        (0, import_vue41.toDisplayString)($setup.actiontype === "request" ? $setup.uls("类型和理由：", "類別和理由：") : $setup.uls("选择默认：", "選擇預設：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxSelect"], {
        selected: $setup.category,
        "onUpdate:selected": _cache[3] || (_cache[3] = ($event) => $setup.category = $event),
        "menu-items": $setup.categoryOptions,
        disabled: $setup.submitting
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    })) : (0, import_vue41.createCommentVNode)("v-if", true), (0, import_vue41.createCommentVNode)(" field2: protect options "), $setup.showProtectField ? ((0, import_vue41.openBlock)(), (0, import_vue41.createElementBlock)(
      import_vue41.Fragment,
      {
        key: 3
      },
      [$props.pageExists ? ((0, import_vue41.openBlock)(), (0, import_vue41.createElementBlock)(
        import_vue41.Fragment,
        {
          key: 0
        },
        [(0, import_vue41.createVNode)($setup["CdxCheckbox"], {
          modelValue: $setup.editmodify,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.editmodify = $event),
          disabled: $setup.submitting,
          title: $setup.uls("若此项关闭，编辑权限将不会修改。", "若此項關閉，編輯權限將不會修改。")
        }, {
          default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
            (0, import_vue41.toDisplayString)($setup.uls("修改编辑权限", "修改編輯權限")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled", "title"]), (0, import_vue41.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
            (0, import_vue41.toDisplayString)($setup.uls("编辑权限：", "編輯權限：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxSelect"], {
            selected: $setup.editlevel,
            "onUpdate:selected": _cache[5] || (_cache[5] = ($event) => $setup.editlevel = $event),
            "menu-items": $setup.editlevelItems,
            disabled: $setup.submitting || $setup.editlevelDisabled
          }, null, 8, ["selected", "menu-items", "disabled"])]),
          _: 1
          /* STABLE */
        }), (0, import_vue41.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
            (0, import_vue41.toDisplayString)($setup.uls("终止时间：", "終止時間：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxSelect"], {
            selected: $setup.editexpiry,
            "onUpdate:selected": _cache[6] || (_cache[6] = ($event) => $setup.editexpiry = $event),
            "menu-items": $setup.editExpiryItems,
            disabled: $setup.submitting || $setup.editexpiryDisabled
          }, null, 8, ["selected", "menu-items", "disabled"]), $setup.editexpiry === "custom" ? (0, import_vue41.withDirectives)(((0, import_vue41.openBlock)(), (0, import_vue41.createElementBlock)("input", {
            key: 0,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.customEditDate = $event),
            type: "date",
            class: "tw-protect-custom-date",
            min: $setup.beijingToday,
            disabled: $setup.submitting,
            onChange: _cache[8] || (_cache[8] = ($event) => $setup.applyCustomDate("edit", $setup.customEditDate))
          }, null, 40, _hoisted_36)), [[import_vue41.vModelText, $setup.customEditDate]]) : (0, import_vue41.createCommentVNode)("v-if", true)]),
          _: 1
          /* STABLE */
        }), (0, import_vue41.createVNode)($setup["CdxCheckbox"], {
          modelValue: $setup.movemodify,
          "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.movemodify = $event),
          disabled: $setup.submitting,
          title: $setup.uls("若此项被关闭，移动权限将不被修改。", "若此項被關閉，移動權限將不被修改。")
        }, {
          default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
            (0, import_vue41.toDisplayString)($setup.uls("修改移动权限", "修改移動權限")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["modelValue", "disabled", "title"]), (0, import_vue41.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
            (0, import_vue41.toDisplayString)($setup.uls("移动权限：", "移動權限：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxSelect"], {
            selected: $setup.movelevel,
            "onUpdate:selected": _cache[10] || (_cache[10] = ($event) => $setup.movelevel = $event),
            "menu-items": $setup.movelevelItems,
            disabled: $setup.submitting || $setup.movelevelDisabled
          }, null, 8, ["selected", "menu-items", "disabled"])]),
          _: 1
          /* STABLE */
        }), (0, import_vue41.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
            (0, import_vue41.toDisplayString)($setup.uls("终止时间：", "終止時間：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxSelect"], {
            selected: $setup.moveexpiry,
            "onUpdate:selected": _cache[11] || (_cache[11] = ($event) => $setup.moveexpiry = $event),
            "menu-items": $setup.moveExpiryItems,
            disabled: $setup.submitting || $setup.moveexpiryDisabled
          }, null, 8, ["selected", "menu-items", "disabled"]), $setup.moveexpiry === "custom" ? (0, import_vue41.withDirectives)(((0, import_vue41.openBlock)(), (0, import_vue41.createElementBlock)("input", {
            key: 0,
            "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => $setup.customMoveDate = $event),
            type: "date",
            class: "tw-protect-custom-date",
            min: $setup.beijingToday,
            disabled: $setup.submitting,
            onChange: _cache[13] || (_cache[13] = ($event) => $setup.applyCustomDate("move", $setup.customMoveDate))
          }, null, 40, _hoisted_45)), [[import_vue41.vModelText, $setup.customMoveDate]]) : (0, import_vue41.createCommentVNode)("v-if", true)]),
          _: 1
          /* STABLE */
        })],
        64
        /* STABLE_FRAGMENT */
      )) : ((0, import_vue41.openBlock)(), (0, import_vue41.createElementBlock)(
        import_vue41.Fragment,
        {
          key: 1
        },
        [(0, import_vue41.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
            (0, import_vue41.toDisplayString)($setup.uls("创建权限：", "建立權限：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxSelect"], {
            selected: $setup.createlevel,
            "onUpdate:selected": _cache[14] || (_cache[14] = ($event) => $setup.createlevel = $event),
            "menu-items": $setup.createlevelItems,
            disabled: $setup.submitting
          }, null, 8, ["selected", "menu-items", "disabled"])]),
          _: 1
          /* STABLE */
        }), (0, import_vue41.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
            (0, import_vue41.toDisplayString)($setup.uls("终止时间：", "終止時間：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxSelect"], {
            selected: $setup.createexpiry,
            "onUpdate:selected": _cache[15] || (_cache[15] = ($event) => $setup.createexpiry = $event),
            "menu-items": $setup.createExpiryItems,
            disabled: $setup.submitting || $setup.createexpiryDisabled
          }, null, 8, ["selected", "menu-items", "disabled"])]),
          _: 1
          /* STABLE */
        })],
        64
        /* STABLE_FRAGMENT */
      )), (0, import_vue41.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.close,
        "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => $setup.close = $event),
        disabled: $setup.submitting
      }, {
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
          (0, import_vue41.toDisplayString)($setup.uls("标记请求保护页面中的请求", "標記請求保護頁面中的請求")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled"]), (0, import_vue41.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
          (0, import_vue41.toDisplayString)($setup.uls("理由（保护日志）：", "理由（保護日誌）：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.protectReason,
          "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => $setup.protectReason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })],
      64
      /* STABLE_FRAGMENT */
    )) : (0, import_vue41.createCommentVNode)("v-if", true), (0, import_vue41.createCommentVNode)(" field1: tag options "), $setup.showTagField ? ((0, import_vue41.openBlock)(), (0, import_vue41.createElementBlock)(
      import_vue41.Fragment,
      {
        key: 4
      },
      [(0, import_vue41.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
          (0, import_vue41.toDisplayString)($setup.uls("选择保护模板：", "選擇保護模板：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxSelect"], {
          selected: $setup.tagtype,
          "onUpdate:selected": _cache[18] || (_cache[18] = ($event) => $setup.tagtype = $event),
          "menu-items": $setup.tagtypeItems,
          disabled: $setup.submitting
        }, null, 8, ["selected", "menu-items", "disabled"])]),
        _: 1
        /* STABLE */
      }), (0, import_vue41.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.small,
        "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => $setup.small = $event),
        disabled: $setup.submitting || $setup.tagOptionsDisabled,
        title: $setup.uls("将给模板加上|small=yes参数，显示成右上角的一把挂锁。", "將給模板加上|small=yes參數，顯示成右上角的一把掛鎖。")
      }, {
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
          (0, import_vue41.toDisplayString)($setup.uls("使用图标（small=yes）", "使用圖示（small=yes）")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled", "title"]), (0, import_vue41.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.noinclude,
        "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => $setup.noinclude = $event),
        disabled: $setup.submitting || $setup.tagOptionsDisabled,
        title: $setup.uls("将保护模板包裹在<noinclude>中", "將保護模板包裹在<noinclude>中")
      }, {
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
          (0, import_vue41.toDisplayString)($setup.uls("用<noinclude>包裹保护模板", "用<noinclude>包裹保護模板")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled", "title"]), $setup.showShowexpiry ? ((0, import_vue41.openBlock)(), (0, import_vue41.createBlock)($setup["CdxCheckbox"], {
        key: 0,
        modelValue: $setup.showexpiry,
        "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => $setup.showexpiry = $event),
        disabled: $setup.submitting || $setup.tagOptionsDisabled,
        title: $setup.uls("将给模板加上|expiry参数", "將給模板加上|expiry參數")
      }, {
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
          (0, import_vue41.toDisplayString)($setup.uls("在模板显示到期时间", "在模板顯示到期時間")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled", "title"])) : (0, import_vue41.createCommentVNode)("v-if", true)],
      64
      /* STABLE_FRAGMENT */
    )) : (0, import_vue41.createCommentVNode)("v-if", true), (0, import_vue41.createCommentVNode)(" field1: request options "), $setup.showRequestField ? ((0, import_vue41.openBlock)(), (0, import_vue41.createElementBlock)(
      import_vue41.Fragment,
      {
        key: 5
      },
      [(0, import_vue41.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue41.withCtx)(() => [(0, import_vue41.createTextVNode)(
          (0, import_vue41.toDisplayString)($setup.uls("时长：", "時長：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxSelect"], {
          selected: $setup.expiry,
          "onUpdate:selected": _cache[22] || (_cache[22] = ($event) => $setup.expiry = $event),
          "menu-items": [{
            value: "",
            label: ""
          }, {
            value: "temporary",
            label: $setup.uls("临时", "臨時")
          }, {
            value: "infinity",
            label: "永久"
          }],
          disabled: $setup.submitting || $setup.requestExpiryDisabled
        }, null, 8, ["selected", "menu-items", "disabled"])]),
        _: 1
        /* STABLE */
      }), (0, import_vue41.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue41.withCtx)(() => [..._cache[25] || (_cache[25] = [(0, import_vue41.createTextVNode)(
          "理由：",
          -1
          /* CACHED */
        )])]),
        default: (0, import_vue41.withCtx)(() => [(0, import_vue41.createVNode)($setup["CdxTextArea"], {
          modelValue: $setup.reason,
          "onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => $setup.reason = $event),
          disabled: $setup.submitting
        }, null, 8, ["modelValue", "disabled"])]),
        _: 1
        /* STABLE */
      })],
      64
      /* STABLE_FRAGMENT */
    )) : (0, import_vue41.createCommentVNode)("v-if", true), (0, import_vue41.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue41;
var _hoisted_18;
var _hoisted_28;
var _hoisted_36;
var _hoisted_45;
var init_TwProtectDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwProtectDialog.vue?type=template"() {
    import_vue41 = require("vue");
    _hoisted_18 = {
      key: 0,
      class: "tw-protect-loginfo"
    };
    _hoisted_28 = ["href"];
    _hoisted_36 = ["min", "disabled"];
    _hoisted_45 = ["min", "disabled"];
  }
});
//! src/Twinkle/modules/ui/TwProtectDialog.vue
var TwProtectDialog_default2;
var init_TwProtectDialog4 = __esm({
  "src/Twinkle/modules/ui/TwProtectDialog.vue"() {
    init_TwProtectDialog();
    init_TwProtectDialog2();
    init_TwProtectDialog3();
    TwProtectDialog_default.render = render11;
    TwProtectDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwProtectDialog.vue";
    TwProtectDialog_default.__scopeId = "data-v-acd37781";
    TwProtectDialog_default2 = TwProtectDialog_default;
  }
});
//! src/Twinkle/modules/twinkleprotect.js
var twinkleprotect_exports = {};
var import_vue42;
var init_twinkleprotect = __esm({
  "src/Twinkle/modules/twinkleprotect.js"() {
    "use strict";
    init_utc8();
    import_vue42 = require("vue");
    init_TwProtectDialog4();
    init_api();
    /*! Twinkle.js - twinkleprotect.js */
    (function twinkleprotect() {
      Twinkle.protect = () => {
        if (mw.config.get("wgNamespaceNumber") < 0 || mw.config.get("wgNamespaceNumber") === 8) {
          return;
        }
        Twinkle.addPortletLink(Twinkle.protect.callback, window.wgULS("保护", "保護"), "tw-rpp", Morebits.userIsSysop ? window.wgULS("保护页面", "保護頁面") : window.wgULS("请求保护页面", "請求保護頁面"));
      };
      let protectionInfo = null;
      Twinkle.protect.callback = () => {
        const root = document.createElement("div");
        document.body.append(root);
        protectionInfo = (0, import_vue42.reactive)({
          previousNotice: null,
          logLink: mw.util.getUrl("Special:Log", {
            action: "view",
            page: mw.config.get("wgPageName"),
            type: "protect"
          }),
          currentStatus: null
        });
        const app = (0, import_vue42.createApp)({
          render: () => {
            return (0, import_vue42.h)(TwProtectDialog_default2, {
              isSysop: Morebits.userIsSysop,
              pageExists: mw.config.get("wgArticleId") !== 0,
              isScribunto: mw.config.get("wgPageContentModel") === "Scribunto",
              isTemplate,
              protectionInfo,
              title: Morebits.userIsSysop ? window.wgULS("施行或请求保护页面", "施行或請求保護頁面") : window.wgULS("请求保护页面", "請求保護頁面"),
              footerLinks: [{
                text: window.wgULS("保护条例", "保護條例"),
                href: mw.util.getUrl("LIB:PROT")
              }, {
                text: window.wgULS("保护设置", "保護設定"),
                href: mw.util.getUrl("H:TW/PREF#protect")
              }, {
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#protect")
              }],
              protectionLevels: Twinkle.protect.protectionLevels,
              protectionLengths: Twinkle.protect.protectionLengths,
              protectionTypesAdmin: Twinkle.protect.protectionTypesAdmin,
              protectionTypesCreateOnly: Twinkle.protect.protectionTypesCreateOnly,
              protectionTypesCreate: Twinkle.protect.protectionTypesCreate,
              protectionTags: Twinkle.protect.protectionTags,
              protectionPresetsInfo: Twinkle.protect.protectionPresetsInfo,
              onSubmit: (params, statusContainer, restore) => {
                Twinkle.protect.callback.evaluate(params, statusContainer, restore);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
        Twinkle.protect.fetchProtectionLevel();
      };
      const isTemplate = mw.config.get("wgNamespaceNumber") === 10 || mw.config.get("wgNamespaceNumber") === 828;
      Twinkle.protect.currentProtectionLevels = {};
      Twinkle.protect.previousProtectionLevels = {};
      Twinkle.protect.fetchProtectionLevel = () => {
        const params = {
          format: "json",
          indexpageids: true,
          action: "query",
          list: "logevents",
          letype: "protect",
          letitle: mw.config.get("wgPageName"),
          prop: "info",
          inprop: "protection|watched",
          titles: mw.config.get("wgPageName")
        };
        void api.get(params).then((protectData) => {
          const [pageid] = protectData.query.pageids;
          const page = protectData.query.pages[pageid];
          const current = {};
          const previous = {};
          Twinkle.protect.watched = page.watchlistexpiry || page.watched === "";
          var _iterator33 = _createForOfIteratorHelper(page.protection), _step33;
          try {
            for (_iterator33.s(); !(_step33 = _iterator33.n()).done; ) {
              const protection = _step33.value;
              if (protection.type !== "aft") {
                current[protection.type] = {
                  level: protection.level,
                  expiry: protection.expiry,
                  cascade: protection.cascade === ""
                };
              }
            }
          } catch (err) {
            _iterator33.e(err);
          } finally {
            _iterator33.f();
          }
          if (protectData.query.logevents.length >= 1 && protectData.query.logevents[0].action !== "unprotect") {
            [Twinkle.protect.previousProtectionLog] = protectData.query.logevents;
          } else if (protectData.query.logevents.length >= 2) {
            [, Twinkle.protect.previousProtectionLog] = protectData.query.logevents;
          }
          if (Twinkle.protect.previousProtectionLog) {
            var _iterator34 = _createForOfIteratorHelper(Twinkle.protect.previousProtectionLog.params.details), _step34;
            try {
              for (_iterator34.s(); !(_step34 = _iterator34.n()).done; ) {
                const protection = _step34.value;
                if (protection.type !== "aft") {
                  previous[protection.type] = {
                    level: protection.level,
                    expiry: protection.expiry,
                    cascade: protection.cascade === ""
                  };
                }
              }
            } catch (err) {
              _iterator34.e(err);
            } finally {
              _iterator34.f();
            }
          }
          Twinkle.protect.hasProtectLog = !!protectData.query.logevents.length;
          Twinkle.protect.currentProtectionLevels = current;
          Twinkle.protect.previousProtectionLevels = previous;
          Twinkle.protect.callback.showLogAndCurrentProtectInfo();
        });
      };
      Twinkle.protect.callback.showLogAndCurrentProtectInfo = () => {
        const currentlyProtected = Object.keys(Twinkle.protect.currentProtectionLevels).length !== 0;
        if (Twinkle.protect.hasProtectLog) {
          protectionInfo.previousNotice = currentlyProtected ? window.wgULS("先前保护", "先前保護") : "".concat(window.wgULS("此页面曾在", "此頁面曾在")).concat(new Morebits.date(Twinkle.protect.previousProtectionLog.timestamp).calendar(UTC8_OFFSET_MINUTES), "被").concat(Twinkle.protect.previousProtectionLog.user).concat(window.wgULS("保护", "保護"), "：").concat(Twinkle.protect.formatProtectionDescription(Twinkle.protect.previousProtectionLevels));
        } else {
          protectionInfo.previousNotice = null;
        }
        const description = Twinkle.protect.formatProtectionDescription(Twinkle.protect.currentProtectionLevels);
        protectionInfo.currentStatus = {
          severe: currentlyProtected,
          text: description
        };
      };
      Twinkle.protect.protectionLevels = [{
        label: "全部",
        value: "all"
      }, {
        label: window.wgULS("仅允许自动确认用户", "僅允許自動確認使用者"),
        value: "autoconfirmed"
      }, {
        label: window.wgULS("仅模板编辑员和管理员", "僅模板編輯員和管理員"),
        value: "templateeditor"
      }, {
        label: window.wgULS("仅管理员", "僅管理員"),
        value: "sysop",
        selected: true
      }, {
        label: window.wgULS("仅允许档案理事员", "僅允許檔案理事員"),
        value: "officialprotected"
      }];
      Twinkle.protect.protectionLengths = [{
        label: "1天",
        value: "1 day"
      }, {
        label: "3天",
        value: "3 days"
      }, {
        label: window.wgULS("1周", "1週"),
        value: "1 week"
      }, {
        label: window.wgULS("2周", "2週"),
        value: "2 weeks"
      }, {
        label: window.wgULS("1个月", "1個月"),
        value: "1 month"
      }, {
        label: window.wgULS("3个月", "3個月"),
        value: "3 months"
      }, {
        label: window.wgULS("6个月", "6個月"),
        value: "6 months"
      }, {
        label: "1年",
        value: "1 year"
      }, {
        label: window.wgULS("无限期", "無限期"),
        value: "infinity"
      }, {
        label: window.wgULS("自定义……", "自訂……"),
        value: "custom"
      }];
      Twinkle.protect.protectionTypesAdmin = [{
        label: window.wgULS("解除保护", "解除保護"),
        value: "unprotect"
      }, {
        label: window.wgULS("全保护", "全保護"),
        list: [{
          label: window.wgULS("常规（全）", "常規（全）"),
          value: "pp-protected"
        }, {
          label: window.wgULS("争议、编辑战（全）", "爭議、編輯戰（全）"),
          value: "pp-dispute"
        }]
      }, {
        label: window.wgULS("模板保护", "模板保護"),
        list: [{
          label: window.wgULS("高风险模板（模板）", "高風險模板（模板）"),
          value: "pp-template"
        }]
      }, {
        label: window.wgULS("半保护", "半保護"),
        list: [{
          label: window.wgULS("常规（半）", "常規（半）"),
          value: "pp-semi-protected"
        }, {
          label: window.wgULS("持续破坏（半）", "持續破壞（半）"),
          value: "pp-semi-vandalism"
        }, {
          label: window.wgULS("违反生者传记条例（半）", "違反生者傳記條例（半）"),
          value: "pp-semi-blp"
        }, {
          label: window.wgULS("傀儡破坏（半）", "傀儡破壞（半）"),
          value: "pp-semi-sock"
        }, {
          label: window.wgULS("高风险模板（半）", "高風險模板（半）"),
          value: "pp-semi-template"
        }, {
          label: window.wgULS("被封禁用户滥用讨论页（半）", "被封禁使用者濫用討論頁（半）"),
          value: "pp-semi-usertalk"
        }]
      }, {
        label: window.wgULS("移动保护", "移動保護"),
        list: [{
          label: window.wgULS("常规（移动）", "常規（移動）"),
          value: "pp-move"
        }, {
          label: window.wgULS("争议、移动战（移动）", "爭議、移動戰（移動）"),
          value: "pp-move-dispute"
        }, {
          label: window.wgULS("移动破坏（移动）", "移動破壞（移動）"),
          value: "pp-move-vandalism"
        }, {
          label: window.wgULS("高风险页面（移动）", "高風險頁面（移動）"),
          value: "pp-move-indef"
        }]
      }].filter(({
        label
      }) => {
        return isTemplate || label !== "模板保护" && label !== "模板保護";
      });
      Twinkle.protect.protectionTypesCreateOnly = [{
        label: window.wgULS("白纸保护", "白紙保護"),
        list: [{
          label: window.wgULS("常规（白纸）", "常規（白紙）"),
          value: "pp-create"
        }, {
          label: window.wgULS("多次重复创建（白纸）", "多次重複建立（白紙）"),
          value: "pp-create-repeat"
        }, {
          label: window.wgULS("持续破坏（白纸）", "持續破壞（白紙）"),
          value: "pp-create-vandalism"
        }, {
          label: window.wgULS("已封禁用户的用户页（白纸）", "已封禁使用者的使用者頁（白紙）"),
          value: "pp-create-userpage"
        }]
      }];
      Twinkle.protect.protectionTypes = [...Twinkle.protect.protectionTypesAdmin, ...Twinkle.protect.protectionTypesCreateOnly];
      Twinkle.protect.protectionTypesCreate = [{
        label: "解除保护",
        value: "unprotect"
      }, ...Twinkle.protect.protectionTypesCreateOnly];
      Twinkle.protect.protectionPresetsInfo = {
        "pp-protected": {
          edit: "sysop",
          move: "sysop",
          reason: null
        },
        "pp-dispute": {
          edit: "sysop",
          move: "sysop",
          reason: window.wgULS("编辑战", "編輯戰")
        },
        "pp-template": {
          edit: "templateeditor",
          move: "templateeditor",
          expiry: "infinity",
          reason: window.wgULS("[[LIB:HRT|高风险模板]]", "[[LIB:HRT|高風險模板]]"),
          template: "noop"
        },
        "pp-vandalism": {
          edit: "sysop",
          move: "sysop",
          reason: window.wgULS("被自动确认用户破坏", "被自動確認使用者破壞")
        },
        "pp-sock": {
          edit: "sysop",
          move: "sysop",
          reason: window.wgULS("持续的傀儡破坏", "持續的傀儡破壞")
        },
        "pp-semi-vandalism": {
          edit: "autoconfirmed",
          reason: window.wgULS("被新用户破坏", "被新使用者破壞"),
          template: "pp-vandalism"
        },
        "pp-semi-blp": {
          edit: "autoconfirmed",
          reason: window.wgULS("新用户违反生者传记条例", "新使用者違反生者傳記條例")
        },
        "pp-semi-usertalk": {
          edit: "autoconfirmed",
          reason: window.wgULS("被封禁用户滥用其讨论页", "被封禁使用者濫用其討論頁")
        },
        "pp-semi-template": {
          // removed for now
          edit: "autoconfirmed",
          expiry: "infinity",
          reason: window.wgULS("[[LIB:HRT|高风险模板]]", "[[LIB:HRT|高風險模板]]"),
          template: "noop"
        },
        "pp-semi-sock": {
          edit: "autoconfirmed",
          reason: window.wgULS("持续的傀儡破坏", "持續的傀儡破壞"),
          template: "pp-sock"
        },
        "pp-semi-protected": {
          edit: "autoconfirmed",
          reason: null,
          template: "pp-protected"
        },
        "pp-move": {
          move: "sysop",
          reason: null
        },
        "pp-move-dispute": {
          move: "sysop",
          reason: window.wgULS("页面移动战", "頁面移動戰")
        },
        "pp-move-vandalism": {
          move: "sysop",
          reason: window.wgULS("移动破坏", "移動破壞")
        },
        "pp-move-indef": {
          move: "sysop",
          expiry: "infinity",
          reason: window.wgULS("高风险页面", "高風險頁面")
        },
        unprotect: {
          edit: "all",
          move: "all",
          create: "all",
          reason: null,
          template: "none"
        },
        "pp-create": {
          create: "autoconfirmed",
          reason: null
        },
        "pp-create-repeat": {
          create: "autoconfirmed",
          reason: window.wgULS("多次重复创建", "多次重複建立")
        },
        "pp-create-vandalism": {
          create: "autoconfirmed",
          reason: window.wgULS("被新用户破坏", "被新使用者破壞")
        },
        "pp-create-userpage": {
          create: "sysop",
          expiry: "infinity",
          reason: window.wgULS("被永久封禁的用户页", "被永久封禁的使用者頁面")
        }
      };
      Twinkle.protect.protectionTags = [{
        label: window.wgULS("无（移除现有模板）", "無（移除現有模板）"),
        value: "none"
      }, {
        label: window.wgULS("无（不移除现有模板）", "無（不移除現有模板）"),
        value: "noop"
      }, {
        label: "通用模板",
        list: [{
          label: "{{pp-dispute}}: ".concat(window.wgULS("争议", "爭議")),
          value: "pp-dispute"
        }, {
          label: "{{pp-vandalism}}: ".concat(window.wgULS("破坏", "破壞")),
          value: "pp-vandalism",
          selected: true
        }, {
          label: "{{pp-sock}}: 傀儡",
          value: "pp-sock"
        }, {
          label: "{{pp-template}}: ".concat(window.wgULS("高风险模板", "高風險模板")),
          value: "pp-template"
        }, {
          label: "{{pp-protected}}: ".concat(window.wgULS("常规", "常規")),
          value: "pp-protected"
        }]
      }, {
        label: window.wgULS("半保护模板", "半保護模板"),
        list: [{
          label: "{{pp-semi-usertalk}}: ".concat(window.wgULS("封禁的用户", "封禁的使用者")),
          value: "pp-semi-usertalk"
        }, {
          label: "{{pp-semi-blp}}: ".concat(window.wgULS("生者传记", "生者傳記")),
          value: "pp-semi-blp"
        }, {
          label: "{{pp-semi-indef}}: ".concat(window.wgULS("长期", "長期")),
          value: "pp-semi-indef"
        }]
      }, {
        label: window.wgULS("移动保护模板", "移動保護模板"),
        list: [{
          label: "{{pp-move-dispute}}: ".concat(window.wgULS("争议", "爭議")),
          value: "pp-move-dispute"
        }, {
          label: "{{pp-move-vandalism}}: ".concat(window.wgULS("破坏", "破壞")),
          value: "pp-move-vandalism"
        }, {
          label: "{{pp-move-indef}}: ".concat(window.wgULS("长期", "長期")),
          value: "pp-move-indef"
        }, {
          label: "{{pp-move}}: ".concat(window.wgULS("常规", "常規")),
          value: "pp-move"
        }]
      }];
      Twinkle.protect.callback.evaluate = (params, statusContainer, restore) => {
        var _input$editexpiry, _input$moveexpiry, _input$createexpiry;
        const input = params;
        input.editexpiry = normalizeExpiry((_input$editexpiry = input.editexpiry) !== null && _input$editexpiry !== void 0 ? _input$editexpiry : "");
        input.moveexpiry = normalizeExpiry((_input$moveexpiry = input.moveexpiry) !== null && _input$moveexpiry !== void 0 ? _input$moveexpiry : "");
        input.createexpiry = normalizeExpiry((_input$createexpiry = input.createexpiry) !== null && _input$createexpiry !== void 0 ? _input$createexpiry : "");
        let tagparams;
        if (input.actiontype === "tag" || input.actiontype === "protect" && mw.config.get("wgArticleId") && mw.config.get("wgPageContentModel") !== "Scribunto") {
          tagparams = {
            tag: input.tagtype,
            reason: (input.tagtype === "pp-protected" || input.tagtype === "pp-semi-protected" || input.tagtype === "pp-move") && input.protectReason ? input.protectReason : null,
            showexpiry: input.actiontype === "protect" ? input.showexpiry : null,
            small: input.small,
            noinclude: input.noinclude
          };
          if (input.actiontype === "protect") {
            if (input.editmodify) {
              tagparams.expiry = input.editexpiry;
            } else if (input.movemodify) {
              tagparams.expiry = input.moveexpiry;
            }
          }
        }
        const closeparams = {};
        if (input.close) {
          if (input.category === "unprotect") {
            closeparams.type = "unprotect";
          } else if (mw.config.get("wgArticleId")) {
            if (input.editmodify) {
              switch (input.editlevel) {
                case "officialprotected":
                  closeparams.type = "officialprotected";
                  closeparams.expiry = input.editexpiry;
                  break;
                case "revisionprotected":
                  closeparams.type = "revisionprotected";
                  closeparams.expiry = input.editexpiry;
                  break;
                case "sysop":
                  closeparams.type = "full";
                  closeparams.expiry = input.editexpiry;
                  break;
                case "templateeditor":
                  closeparams.type = "temp";
                  closeparams.expiry = input.editexpiry;
                  break;
                case "autoconfirmed":
                  closeparams.type = "semi";
                  closeparams.expiry = input.editexpiry;
                  break;
              }
            } else if (input.movemodify && ["officialprotected", "revisionprotected", "sysop", "templateeditor"].includes(input.movelevel)) {
              closeparams.type = "move";
              closeparams.expiry = input.moveexpiry;
            }
          } else if (input.createlevel !== "all") {
            closeparams.type = "salt";
            closeparams.expiry = input.createexpiry;
          }
        }
        switch (input.actiontype) {
          case "protect": {
            Morebits.wiki.actionCompleted.redirect = mw.config.get("wgPageName");
            Morebits.wiki.actionCompleted.notice = window.wgULS("保护完成", "保護完成");
            let statusInited = false;
            let thispage;
            const allDone = () => {
              if (thispage) {
                thispage.getStatusElement().info("完成");
              }
              if (tagparams) {
                Twinkle.protect.callbacks.taggingPageInitial(tagparams);
              }
              if (closeparams && closeparams.type) {
                const rppPage = new Morebits.wiki.page("LIB_talk:页面保护请求", window.wgULS("关闭请求", "關閉請求"));
                rppPage.setFollowRedirect(true);
                rppPage.setCallbackParameters(closeparams);
                rppPage.load(Twinkle.protect.callbacks.closeRequest);
              }
            };
            const protectIt = (next) => {
              thispage = new Morebits.wiki.page(mw.config.get("wgPageName"), window.wgULS("保护页面", "保護頁面"));
              if (mw.config.get("wgArticleId")) {
                if (input.editmodify) {
                  thispage.setEditProtection(input.editlevel, input.editexpiry);
                }
                if (input.movemodify) {
                  if (input.movelevel) {
                    thispage.setMoveProtection(input.movelevel, input.moveexpiry);
                  } else {
                    void mw.notify(window.wgULS("您需要选择保护层级！", "您需要選擇保護層級！"), {
                      type: "warn",
                      tag: "twinkleprotect"
                    });
                    if (restore) {
                      restore();
                    }
                    return;
                  }
                }
                thispage.setWatchlist(Twinkle.getPref("watchProtectedPages"));
              } else {
                thispage.setCreateProtection(input.createlevel, input.createexpiry);
                thispage.setWatchlist(false);
              }
              if (input.protectReason) {
                thispage.setEditSummary(input.protectReason);
                thispage.setChangeTags(Twinkle.changeTags);
              } else {
                void mw.notify(window.wgULS("您必须输入保护理由，这将被记录在保护日志中。", "您必須輸入保護理由，這將被記錄在保護日誌中。"), {
                  type: "warn",
                  tag: "twinkleprotect"
                });
                if (restore) {
                  restore();
                }
                return;
              }
              if (!statusInited) {
                Morebits.status.init(statusContainer);
                statusInited = true;
              }
              thispage.setChangeTags(Twinkle.changeTags);
              thispage.protect(next);
            };
            if (input.editmodify || input.movemodify || !mw.config.get("wgArticleId")) {
              protectIt(allDone);
            } else {
              void mw.notify(window.wgULS("请告诉Twinkle要做什么！\n若您只是想标记该页，请选择上面的“用保护模板标记此页”选项。", "請告訴Twinkle要做什麼！\n若您只是想標記該頁，請選擇上面的「用保護模板標記此頁」選項。"), {
                type: "warn",
                tag: "twinkleprotect"
              });
              if (restore) {
                restore();
              }
            }
            break;
          }
          case "tag":
            Morebits.status.init(statusContainer);
            Morebits.wiki.actionCompleted.redirect = mw.config.get("wgPageName");
            Morebits.wiki.actionCompleted.followRedirect = false;
            Morebits.wiki.actionCompleted.notice = window.wgULS("标记完成", "標記完成");
            Twinkle.protect.callbacks.taggingPageInitial(tagparams);
            break;
          case "request": {
            let typename;
            let typereason;
            switch (input.category) {
              case "pp-dispute":
              case "pp-protected":
                typename = window.wgULS("全保护", "全保護");
                break;
              case "pp-template":
                typename = window.wgULS("模板保护", "模板保護");
                break;
              case "pp-vandalism":
              case "pp-semi-disruptive":
              case "pp-semi-unsourced":
              case "pp-semi-vandalism":
              case "pp-semi-usertalk":
              case "pp-semi-template":
              // removed for now
              case "pp-semi-sock":
              case "pp-semi-blp":
              case "pp-semi-protected":
                typename = window.wgULS("半保护", "半保護");
                break;
              case "pp-move":
              case "pp-move-dispute":
              case "pp-move-indef":
              case "pp-move-vandalism":
                typename = window.wgULS("移动保护", "移動保護");
                break;
              case "pp-create":
              case "pp-create-offensive":
              case "pp-create-blp":
              case "pp-create-salt":
              case "pp-create-userpage":
              case "pp-create-repeat":
              case "pp-create-vandalism":
                typename = window.wgULS("白纸保护", "白紙保護");
                break;
              /* case 'unprotect': */
              /* falls through */
              default:
                typename = window.wgULS("解除保护", "解除保護");
                break;
            }
            switch (input.category) {
              case "pp-dispute":
                typereason = window.wgULS("争议、编辑战", "爭議、編輯戰");
                break;
              case "pp-vandalism":
              case "pp-semi-vandalism":
              case "pp-create-vandalism":
                typereason = window.wgULS("持续破坏", "持續破壞");
                break;
              case "pp-template":
              case "pp-semi-template":
                typereason = window.wgULS("高风险模板", "高風險模板");
                break;
              case "pp-create-userpage":
                typereason = window.wgULS("被永久封禁的用户页", "被永久封鎖的使用者頁面");
                break;
              case "pp-semi-usertalk":
                typereason = window.wgULS("已封禁用户的讨论页", "已封鎖使用者的討論頁");
                break;
              case "pp-semi-sock":
                typereason = window.wgULS("傀儡破坏", "傀儡破壞");
                break;
              case "pp-semi-blp":
                typereason = window.wgULS("违反生者传记条例", "違反生者傳記條例");
                break;
              case "pp-move-dispute":
                typereason = window.wgULS("争议、移动战", "爭議、移動戰");
                break;
              case "pp-move-vandalism":
                typereason = window.wgULS("移动破坏", "移動破壞");
                break;
              case "pp-move-indef":
                typereason = window.wgULS("高风险页面", "高風險頁面");
                break;
              case "pp-create-repeat":
                typereason = window.wgULS("多次重复创建", "多次重複建立");
                break;
              default:
                typereason = "";
                break;
            }
            let reason = typereason;
            if (input.reason !== "") {
              if (typereason !== "") {
                reason += "：";
              }
              reason += input.reason;
            }
            if (reason !== "") {
              reason = Morebits.string.appendPunctuation(reason);
            }
            const rppparams = {
              reason,
              typename,
              category: input.category,
              expiry: input.expiry
            };
            Morebits.status.init(statusContainer);
            const rppName = "LIB_talk:页面保护请求";
            Morebits.wiki.actionCompleted.redirect = rppName;
            Morebits.wiki.actionCompleted.notice = window.wgULS("提名完成，重定向到讨论页", "提名完成，重新導向到討論頁");
            const rppPage = new Morebits.wiki.page(rppName, window.wgULS("请求保护页面", "請求保護頁面"));
            rppPage.setFollowRedirect(true);
            rppPage.setCallbackParameters(rppparams);
            rppPage.load(Twinkle.protect.callbacks.fileRequest);
            break;
          }
          default:
            void mw.notify("twinkleprotect: 未知操作类型", {
              type: "warn",
              tag: "twinkleprotect"
            });
            break;
        }
      };
      Twinkle.protect.callbacks = {
        taggingPageInitial: (tagparams) => {
          if (tagparams.tag === "noop") {
            Morebits.status.info(window.wgULS("应用保护模板", "應用保護模板"), window.wgULS("没什么要做的", "沒什麼要做的"));
            return;
          }
          const pageName = mw.config.get("wgPageName");
          const protectedPage = new Morebits.wiki.page(pageName, window.wgULS("标记页面", "標記頁面"));
          protectedPage.setCallbackParameters(tagparams);
          protectedPage.load(Twinkle.protect.callbacks.taggingPage);
        },
        getTaggedPage: (params, text) => {
          let tag;
          let summary;
          const oldtag_re = /(?:<noinclude>)?[ \t]*\{\{\s*(pp-[^{}]*?|protected|(?:t|v|s|p-|usertalk-v|usertalk-s|sb|move)protected(?:2)?|protected template|privacy protection)\s*?\}\}\s*(?:<\/noinclude>)?\s*/gi;
          const re_result = oldtag_re.exec(text);
          if (re_result && (params.tag === "none" || confirm(window.wgULS("在页面上找到{{", "在頁面上找到{{") + re_result[1] + window.wgULS("}}\n单击确定以移除，或单击取消以取消操作。", "}}\n點擊確定以移除，或點擊取消以取消操作。")))) {
            text = text.replace(oldtag_re, "");
          }
          if (params.tag === "none") {
            summary = window.wgULS("移除保护模板", "移除保護模板");
          } else {
            ({
              tag
            } = params);
            if (params.reason) {
              tag += "|reason=".concat(params.reason);
            }
            if (params.showexpiry && params.expiry && !Morebits.string.isInfinity(params.expiry)) {
              tag += "|expiry={{".concat("subst:", "#time:c|".concat(params.expiry, "}}"));
            }
            if (params.small) {
              tag += "|small=yes";
            }
            if (/^\s*#(?:redirect|重定向|重新導向)/i.test(text)) {
              if (text.match(/{{(?:Redirect[ _]category shell|Rcat[ _]shell|This[ _]is a redirect|多种类型重定向|多種類型重定向|多種類型重新導向|多种类型重新导向|R0|其他重定向|RCS|Redirect[ _]shell)/i)) {
                Morebits.status.info("已存在Redirect category shell", window.wgULS("没什么可做的", "沒什麼可做的"));
                return;
              }
              text = text.replace(/#(?:redirect|重定向|重新導向) ?(\[\[.*?\]\])(.*)/i, "#REDIRECT $1$2\n\n{{".concat(tag, "}}"));
            } else {
              if (params.noinclude) {
                tag = "<noinclude>{{".concat(tag, "}}</noinclude>");
                if (text.indexOf("{|") === 0) {
                  tag += "\n";
                }
              } else {
                tag = "{{".concat(tag, "}}\n");
              }
              const ysarchives_page = new Morebits.wikitext.page(text);
              text = ysarchives_page.insertAfterTemplates(tag, Twinkle.hatnoteRegex).getText();
            }
            summary = "加入{{".concat(params.tag, "}}");
          }
          return {
            text,
            summary
          };
        },
        taggingPage: (protectedPage) => {
          const params = protectedPage.getCallbackParameters();
          const text = protectedPage.getPageText();
          const newVersion = Twinkle.protect.callbacks.getTaggedPage(params, text);
          if (newVersion === void 0) {
            protectedPage.getStatusElement().info("完成");
            return;
          }
          protectedPage.setEditSummary(newVersion.summary);
          protectedPage.setChangeTags(Twinkle.changeTags);
          protectedPage.setWatchlist(Twinkle.getPref("watchPPTaggedPages"));
          protectedPage.setPageText(newVersion.text);
          protectedPage.setCreateOption("nocreate");
          protectedPage.suppressProtectWarning();
          protectedPage.save();
        },
        fileRequest: (rppPage) => {
          const params = rppPage.getCallbackParameters();
          let text = rppPage.getPageText();
          const statusElement = rppPage.getStatusElement();
          const rppRe = new RegExp("===\\s*(\\[\\[)?\\s*:?\\s*".concat(Morebits.string.escapeRegExp(Morebits.pageNameNorm), "\\s*(\\]\\])?\\s*==="), "m");
          const tag = rppRe.exec(text);
          const rppLink = document.createElement("a");
          rppLink.setAttribute("href", mw.util.getUrl(rppPage.getPageName()));
          rppLink.appendChild(document.createTextNode(rppPage.getPageName()));
          if (tag) {
            statusElement.error([rppLink, window.wgULS("已有对此页面的保护提名，取消操作。", "已有對此頁面的保護提名，取消操作。")]);
            return;
          }
          let newtag = "=== [[:".concat(Morebits.pageNameNorm, "]] ===\n");
          if (new RegExp("^".concat(mw.util.escapeRegExp(newtag).replace(/\s+/g, String.raw(_templateObject || (_templateObject = _taggedTemplateLiteral(["s*"], ["\\s*"]))))), "m").test(text)) {
            statusElement.error([rppLink, window.wgULS("已有对此页面的保护提名，取消操作。", "已有對此頁面的保護提名，取消操作。")]);
            return;
          }
          let words;
          switch (params.expiry) {
            case "temporary":
              words = window.wgULS("临时", "臨時");
              break;
            case "infinity":
              words = "永久";
              break;
            default:
              words = "";
              break;
          }
          words += params.typename;
          newtag += '* <span style="font-size: 90%">'.concat(window.wgULS("当前保护状态", "目前保護狀態"), "：{{protection status|").concat(/[=]/.test(Morebits.pageNameNorm) ? "1=" : "").concat(Morebits.pageNameNorm, "}}</span>\n");
          newtag += "".concat(window.wgULS("请求", "請求") + Morebits.string.toUpperCaseFirstChar(words) + (params.reason === "" ? "。" : "：".concat(Morebits.string.formatReasonText(params.reason))), "--~~").concat("~~");
          let reg;
          if (params.category === "unprotect") {
            reg = /(==\s*请求解除保护\s*==)/;
          } else {
            reg = /({{\s*\/header\s*}})/;
          }
          const originalTextLength = text.length;
          text = text.replace(reg, "$1\n".concat(newtag, "\n"));
          if (text.length === originalTextLength) {
            const linknode = document.createElement("a");
            linknode.setAttribute("href", mw.util.getUrl("Help:Twinkle/修复RFPP"));
            linknode.appendChild(document.createTextNode(window.wgULS("如何修复RFPP", "如何修復RFPP")));
            statusElement.error([window.wgULS("无法在LIB:RFPP上找到相关定位点标记，要修复此问题，请参见", "無法在LIB:RFPP上找到相關定位點標記，要修復此問題，請參見"), linknode, "。"]);
            return;
          }
          statusElement.status("加入新提名…");
          rppPage.setEditSummary("/* ".concat(Morebits.pageNameNorm, " */ ").concat(window.wgULS("请求对", "請求對"), "[[").concat(Morebits.pageNameNorm, "]]").concat(params.typename));
          rppPage.setChangeTags(Twinkle.changeTags);
          rppPage.setPageText(text);
          rppPage.setCreateOption("recreate");
          rppPage.save(() => {
            const watchPref = Twinkle.getPref("watchRequestedPages");
            const watch19 = watchPref !== "no" && (watchPref !== "default" || !!Number.parseInt(mw.user.options.get("watchdefault"), 10));
            if (watch19) {
              const watch_query = {
                action: "watch",
                titles: mw.config.get("wgPageName"),
                token: mw.user.tokens.get("watchToken")
              };
              if (Twinkle.protect.watched !== true && watchPref !== "default" && watchPref !== "yes") {
                watch_query.expiry = watchPref;
              }
              new Morebits.wiki.api(window.wgULS("将请求保护的页面加入到监视列表", "將請求保護的頁面加入到監視清單"), watch_query).post();
            }
          });
        },
        closeRequest: (rppPage) => {
          const params = rppPage.getCallbackParameters();
          let text = rppPage.getPageText();
          const statusElement = rppPage.getStatusElement();
          const sections = text.split(/(?=\n==\s*请求解除保护\s*==)/);
          if (sections.length !== 2) {
            const linknode2 = document.createElement("a");
            linknode2.setAttribute("href", mw.util.getUrl("Help:Twinkle/修复RFPP"));
            linknode2.appendChild(document.createTextNode("如何修复RFPP"));
            statusElement.error([window.wgULS("无法在LIB:RFPP上找到相关定位点标记，要修复此问题，请参见", "無法在LIB:RFPP上找到相關定位點標記，要修復此問題，請參見"), linknode2, "。"]);
            return;
          }
          let sectionText;
          let expiryText = "";
          if (params.type === "unprotect") {
            [, sectionText] = sections;
          } else {
            [sectionText] = sections;
            expiryText = /^\d{4}-\d{2}-\d{2}T/.test(params.expiry) ? new Morebits.date(params.expiry).format("YYYY-MM-DD HH:mm", UTC8_OFFSET_MINUTES) : Morebits.string.formatTime(params.expiry);
          }
          const requestList = sectionText.split(/(?=\n===.+===\s*\n)/);
          let found = false;
          const rppRe = new RegExp("===\\s*(\\[\\[)?\\s*:?\\s*".concat(Morebits.pageNameRegex(Morebits.pageNameNorm), "\\s*(\\]\\])?\\s*==="), "m");
          var _iterator35 = _createForOfIteratorHelper(requestList), _step35;
          try {
            for (_iterator35.s(); !(_step35 = _iterator35.n()).done; ) {
              let request = _step35.value;
              if (rppRe.exec(request)) {
                request = request.trimEnd();
                if (params.type === "unprotect") {
                  request += "\n: {{RFPP|isun}}。--~~".concat("~~\n");
                } else {
                  request += "\n: {{RFPP|".concat(params.type, "|").concat(Morebits.string.isInfinity(params.expiry) ? "infinity" : expiryText, "}}。--~~").concat("~~\n");
                }
                found = true;
                break;
              }
            }
          } catch (err) {
            _iterator35.e(err);
          } finally {
            _iterator35.f();
          }
          if (!found) {
            statusElement.warn(window.wgULS("没有找到相关的请求", "沒有找到相關的請求"));
            return;
          }
          if (params.type === "unprotect") {
            text = sections[0] + requestList.join("");
          } else {
            text = requestList.join("") + sections[1];
          }
          let summary = "";
          if (params.type === "unprotect") {
            [, sectionText] = sections;
          } else {
            [sectionText] = sections;
          }
          switch (params.type) {
            case "semi":
              summary = window.wgULS("半保护", "半保護");
              break;
            case "temp":
              summary = window.wgULS("模板保护", "模板保護");
              break;
            case "ecp":
              summary = window.wgULS("延伸确认保护", "延伸確認保護");
              break;
            case "full":
              summary = window.wgULS("全保护", "全保護");
              break;
            case "revisionprotected":
              summary = window.wgULS("版本保护", "版本保護");
              break;
            case "officialprotected":
              summary = window.wgULS("裁委会保护", "裁委會保護");
              break;
            case "move":
              summary = window.wgULS("移动保护", "移動保護");
              break;
            case "salt":
              summary = window.wgULS("白纸保护", "白紙保護");
              break;
            case "unprotect":
              summary = window.wgULS("解除保护", "解除保護");
              break;
            default:
              statusElement.warn(window.wgULS("未知保护类型", "未知保護類別"));
              return;
          }
          if (Morebits.string.isInfinity(params.expiry)) {
            summary = expiryText + summary;
          } else {
            summary += expiryText;
          }
          rppPage.setEditSummary("/* ".concat(Morebits.pageNameNorm, " */ ").concat(summary));
          rppPage.setChangeTags(Twinkle.changeTags);
          rppPage.setPageText(text);
          rppPage.save();
        }
      };
      Twinkle.protect.formatProtectionDescription = (protectionLevels) => {
        if (Object.keys(protectionLevels).length === 0) {
          return window.wgULS("无保护", "無保護");
        }
        const descriptions = [];
        for (var _i6 = 0, _Object$entries4 = Object.entries(protectionLevels); _i6 < _Object$entries4.length; _i6++) {
          const [type, settings] = _Object$entries4[_i6];
          let label;
          switch (type) {
            case "edit":
              label = window.wgULS("编辑", "編輯");
              break;
            case "move":
              label = window.wgULS("移动", "移動");
              break;
            case "create":
              label = window.wgULS("创建", "建立");
              break;
            case "upload":
              label = window.wgULS("上传", "上傳");
              break;
            default:
              label = type;
              break;
          }
          let level;
          switch (settings.level) {
            case "officialprotected":
              level = window.wgULS("仅允许档案理事员", "僅允許檔案理事員");
              break;
            case "autoconfirmed":
              level = window.wgULS("仅允许自动确认用户", "僅允許自動確認使用者");
              break;
            case "templateeditor":
              level = window.wgULS("仅模板编辑员和管理员", "僅模板編輯員和管理員");
              break;
            case "sysop":
              level = window.wgULS("仅管理员", "僅管理員");
              break;
            default:
              ({
                level
              } = settings);
              break;
          }
          let description = "".concat(label, "：").concat(level);
          if (Morebits.string.isInfinity(settings.expiry)) {
            description += window.wgULS("（无限期）", "（無限期）");
          } else {
            description += "".concat(window.wgULS("（过期：", "（過期：") + new Morebits.date(settings.expiry).calendar(UTC8_OFFSET_MINUTES), "）");
          }
          if (settings.cascade) {
            description += window.wgULS("（连锁）", "（連鎖）");
          }
          descriptions.push(description);
        }
        return descriptions.join(" ");
      };
      Twinkle.addInitCallback(Twinkle.protect, "protect");
    })();
  }
});
var import_vue43;
var import_codex12;
var import_vue44;
var TwTagDialog_default;
var init_TwTagDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwTagDialog.vue?type=script"() {
    import_vue43 = require("vue");
    import_codex12 = require("@wikimedia/codex");
    import_vue44 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwTagDialog_default = /* @__PURE__ */ (0, import_vue43.defineComponent)({
      __name: "TwTagDialog",
      props: {
        mode: {
          type: String,
          required: true
        },
        title: {
          type: String,
          required: true
        },
        canRemove: {
          type: Boolean,
          required: true
        },
        isMainspace: {
          type: Boolean,
          required: true
        },
        initialSortOrder: {
          type: String,
          required: true
        },
        initialGroup: {
          type: Boolean,
          required: true
        },
        showPatrol: {
          type: Boolean,
          required: true
        },
        initialPatrol: {
          type: Boolean,
          required: true
        },
        articleGroups: {
          type: Array,
          required: true
        },
        alphaTags: {
          type: Array,
          required: true
        },
        alreadyPresentTags: {
          type: Array,
          required: true
        },
        flatDescriptions: {
          type: Object,
          required: true
        },
        fileGroups: {
          type: Array,
          required: true
        },
        redirectGroups: {
          type: Array,
          required: true
        },
        customGroups: {
          type: Array,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue44.ref)(true);
        const submitting = (0, import_vue44.ref)(false);
        const filterText = (0, import_vue44.ref)("");
        const sortorder = (0, import_vue44.ref)(props.initialSortOrder);
        const selectedTags = (0, import_vue44.ref)([]);
        const existingChecked = (0, import_vue44.ref)(props.mode === "article" ? [...props.alreadyPresentTags] : []);
        const groupByDefault = (0, import_vue44.ref)(props.initialGroup);
        const reason = (0, import_vue44.ref)("");
        const patrol = (0, import_vue44.ref)(props.initialPatrol);
        const statusRef = (0, import_vue44.ref)(null);
        const subgroupValues = (0, import_vue44.reactive)({});
        const sortItems = [{
          value: "cat",
          label: uls("按类型", "按類別")
        }, {
          value: "alpha",
          label: "按字母"
        }];
        const filterRegex = (0, import_vue44.computed)(() => {
          const trimmed = filterText.value.trim();
          if (!trimmed) {
            return null;
          }
          try {
            return new RegExp(mw.util.escapeRegExp(trimmed), "i");
          } catch {
            return null;
          }
        });
        const filterMatch = (text) => {
          if (!filterRegex.value) {
            return true;
          }
          return filterRegex.value.test(text);
        };
        const filterGroup = (group) => {
          const items = group.items.filter((item) => !props.alreadyPresentTags.includes(item.tag) && filterMatch(item.label));
          if (items.length === 0) {
            return null;
          }
          return {
            ...group,
            items
          };
        };
        const filteredFileGroups = (0, import_vue44.computed)(() => props.fileGroups.map(filterGroup).filter((g) => g !== null));
        const filteredRedirectGroups = (0, import_vue44.computed)(() => props.redirectGroups.map(filterGroup).filter((g) => g !== null));
        const filteredCustomGroups = (0, import_vue44.computed)(() => props.customGroups.map(filterGroup).filter((g) => g !== null));
        const filteredArticleGroups = (0, import_vue44.computed)(() => {
          if (sortorder.value !== "cat") {
            return props.articleGroups;
          }
          return props.articleGroups.map((group) => {
            const subgroups = group.subgroups.map((subgroup) => ({
              ...subgroup,
              items: subgroup.items.filter((item) => !props.alreadyPresentTags.includes(item.tag) && (!filterRegex.value || filterMatch("{{".concat(item.tag, "}}: ").concat(item.description))))
            })).filter((subgroup) => subgroup.items.length > 0);
            return subgroups.length > 0 ? {
              ...group,
              subgroups
            } : null;
          }).filter((g) => g !== null);
        });
        const filteredAlphaTags = (0, import_vue44.computed)(() => props.alphaTags.filter((item) => !props.alreadyPresentTags.includes(item.tag) && (!filterRegex.value || filterMatch("{{".concat(item.tag, "}}: ").concat(item.description)))));
        const filteredAlreadyPresent = (0, import_vue44.computed)(() => {
          if (!filterRegex.value) {
            return props.alreadyPresentTags;
          }
          return props.alreadyPresentTags.filter((tag) => {
            var _props$flatDescriptio;
            return filterMatch("{{".concat(tag, "}}: ").concat((_props$flatDescriptio = props.flatDescriptions[tag]) !== null && _props$flatDescriptio !== void 0 ? _props$flatDescriptio : ""));
          });
        });
        const templateLink = (tag) => mw.util.getUrl("Template:".concat(tag));
        (0, import_vue44.watch)(() => props.alreadyPresentTags, (tags) => {
          if (props.mode === "article" && props.canRemove) {
            existingChecked.value = [...tags];
          }
        }, {
          deep: true,
          immediate: true
        });
        const setSubgroupValue = (name, value) => {
          if (typeof value === "number") {
            subgroupValues[name] = String(value);
          } else if (value === null) {
            subgroupValues[name] = false;
          } else if (Array.isArray(value)) {
            subgroupValues[name] = value.length > 0;
          } else {
            subgroupValues[name] = value;
          }
        };
        const getSubgroupText = (name, defaultValue = "") => {
          const value = subgroupValues[name];
          return typeof value === "string" ? value : defaultValue;
        };
        const getSubgroupCheck = (name, defaultValue) => {
          const value = subgroupValues[name];
          return typeof value === "boolean" ? value : defaultValue;
        };
        const addTag = (value, modelValue) => {
          if (Array.isArray(modelValue)) {
            var _next$at;
            const next = modelValue.filter((item) => typeof item === "string");
            selectedTags.value = !groupByDefault.value && next.length > 1 ? [(_next$at = next.at(-1)) !== null && _next$at !== void 0 ? _next$at : value] : next;
          } else if (modelValue) {
            if (groupByDefault.value) {
              selectedTags.value = [...selectedTags.value, value];
            } else {
              selectedTags.value = [value];
            }
          } else {
            selectedTags.value = selectedTags.value.filter((item) => item !== value);
          }
        };
        (0, import_vue44.watch)(groupByDefault, (grouped) => {
          if (!grouped && selectedTags.value.length > 1) {
            var _selectedTags$value$a;
            selectedTags.value = [(_selectedTags$value$a = selectedTags.value.at(-1)) !== null && _selectedTags$value$a !== void 0 ? _selectedTags$value$a : ""].filter(Boolean);
          }
        });
        const addExisting = (value, modelValue) => {
          if (Array.isArray(modelValue)) {
            existingChecked.value = modelValue.filter((item) => typeof item === "string");
          } else if (modelValue) {
            existingChecked.value = [...existingChecked.value, value];
          } else {
            existingChecked.value = existingChecked.value.filter((item) => item !== value);
          }
        };
        const buildParams = () => {
          const tagsToRemove = props.alreadyPresentTags.filter((tag) => !existingChecked.value.includes(tag));
          return {
            tags: [...selectedTags.value],
            existingTags: [...existingChecked.value],
            tagsToRemove,
            group: groupByDefault.value,
            reason: reason.value,
            patrol: patrol.value,
            ...subgroupValues
          };
        };
        const existingLabel = (tag) => "{{".concat(tag, "}}");
        const tagLabel = (tag, description) => description ? "{{".concat(tag, "}}: ").concat(description) : "{{".concat(tag, "}}");
        const mergeTagOtherLabel = (0, import_vue44.computed)(() => {
          const other = selectedTags.value.includes("Merge to") ? "Merge from" : selectedTags.value.includes("Merge from") ? "Merge to" : "Merge";
          return "用{{".concat(other).concat(uls("}}标记其他条目", "}}標記其他條目"));
        });
        const mergeReasonLabel = (0, import_vue44.computed)(() => uls("合并理由（会被贴上".concat(selectedTags.value.includes("Merge to") ? "其他" : "这", "条目的讨论页）："), "合併理由（會被貼上".concat(selectedTags.value.includes("Merge to") ? "其他" : "這", "條目的討論頁）：")));
        const groupLabel = uls("如可能，合并入{{multiple issues}}", "如可能，合併入{{multiple issues}}");
        const groupTooltip = uls("若加入{{multiple issues}}支持的三个以上的模板，所有支持的模板都会被合并入{{multiple issues}}模板中。", "若加入{{multiple issues}}支援的三個以上的模板，所有支援的模板都會被合併入{{multiple issues}}模板中。");
        const primaryAction = (0, import_vue44.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS0, _statusRef$value0;
          if (submitting.value) {
            return;
          }
          submitting.value = true;
          emit("submit", buildParams(), (_statusRef$value$getS0 = (_statusRef$value0 = statusRef.value) === null || _statusRef$value0 === void 0 ? void 0 : _statusRef$value0.getStatusRoot()) !== null && _statusRef$value$getS0 !== void 0 ? _statusRef$value$getS0 : null, () => {
            submitting.value = false;
          });
        };
        (0, import_vue44.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const notabilityOptions = [{
          value: "none",
          label: "{{Notability}}：".concat(uls("通用的关注度指引", "通用的關注度指引"))
        }, {
          value: "Astro",
          label: "{{Notability|Astro}}：".concat(uls("天体", "天體"))
        }, {
          value: "Biographies",
          label: "{{Notability|Biographies}}：".concat(uls("人物传记", "人物傳記"))
        }, {
          value: "Book",
          label: "{{Notability|Book}}：".concat(uls("书籍", "書籍"))
        }, {
          value: "Cyclone",
          label: "{{Notability|Cyclone}}：".concat(uls("气旋", "氣旋"))
        }, {
          value: "Fiction",
          label: "{{Notability|Fiction}}：".concat(uls("虚构事物", "虛構事物"))
        }, {
          value: "Geographic",
          label: "{{Notability|Geographic}}：".concat(uls("地理特征", "地理特徵"))
        }, {
          value: "Geometry",
          label: "{{Notability|Geometry}}：".concat(uls("几何图形", "幾何圖形"))
        }, {
          value: "Invention",
          label: "{{Notability|Invention}}：".concat(uls("发明、研究", "發明、研究"))
        }, {
          value: "Music",
          label: "{{Notability|Music}}：".concat(uls("音乐", "音樂"))
        }, {
          value: "Numbers",
          label: "{{Notability|Numbers}}：".concat(uls("数字", "數字"))
        }, {
          value: "Organizations",
          label: "{{Notability|Organizations}}：".concat(uls("组织", "組織"))
        }, {
          value: "Property",
          label: "{{Notability|Property}}：".concat(uls("性质表", "性質表"))
        }, {
          value: "Traffic",
          label: "{{Notability|Traffic}}：交通"
        }, {
          value: "Web",
          label: "{{Notability|Web}}：".concat(uls("网站、网络内容", "網站、網路內容"), "（非正式指引）")
        }];
        const selectItems = (options) => (options !== null && options !== void 0 ? options : []).map((option) => ({
          value: option.value,
          label: option.label
        }));
        const __returned__ = {
          props,
          emit,
          open,
          submitting,
          filterText,
          sortorder,
          selectedTags,
          existingChecked,
          groupByDefault,
          reason,
          patrol,
          statusRef,
          subgroupValues,
          sortItems,
          filterRegex,
          filterMatch,
          filterGroup,
          filteredFileGroups,
          filteredRedirectGroups,
          filteredCustomGroups,
          filteredArticleGroups,
          filteredAlphaTags,
          filteredAlreadyPresent,
          templateLink,
          setSubgroupValue,
          getSubgroupText,
          getSubgroupCheck,
          addTag,
          addExisting,
          buildParams,
          existingLabel,
          tagLabel,
          mergeTagOtherLabel,
          mergeReasonLabel,
          groupLabel,
          groupTooltip,
          primaryAction,
          submit,
          notabilityOptions,
          selectItems,
          get CdxCheckbox() {
            return import_codex12.CdxCheckbox;
          },
          get CdxField() {
            return import_codex12.CdxField;
          },
          get CdxSelect() {
            return import_codex12.CdxSelect;
          },
          get CdxTextArea() {
            return import_codex12.CdxTextArea;
          },
          get CdxTextInput() {
            return import_codex12.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwTagDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwTagDialog.vue?type=style&index=0"() {
  }
});
function render12(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[21] || (_cache[21] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
        (0, import_vue45.toDisplayString)($setup.uls("筛选标记列表：", "篩選標記列表：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.filterText,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.filterText = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), $props.mode === "article" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
      import_vue45.Fragment,
      {
        key: 0
      },
      [(0, import_vue45.createVNode)($setup["CdxField"], null, {
        label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
          (0, import_vue45.toDisplayString)($setup.uls("查看列表：", "檢視列表：")) + " ",
          1
          /* TEXT */
        ), (0, import_vue45.createElementVNode)(
          "span",
          _hoisted_19,
          (0, import_vue45.toDisplayString)($setup.uls("您可以在Twinkle参数设置（H:TW/PREF）中更改此项。", "您可以在Twinkle偏好設定（H:TW/PREF）中更改此項。")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxSelect"], {
          selected: $setup.sortorder,
          "onUpdate:selected": _cache[1] || (_cache[1] = ($event) => $setup.sortorder = $event),
          "menu-items": $setup.sortItems,
          disabled: $setup.submitting
        }, null, 8, ["selected", "disabled"])]),
        _: 1
        /* STABLE */
      }), !$props.canRemove ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
        "div",
        _hoisted_29,
        (0, import_vue45.toDisplayString)($setup.uls("要移除现有维护标记，请从当前条目版本中打开“标记”菜单", "要移除現有維護標記，請從目前條目版本中打開「標記」選單")),
        1
        /* TEXT */
      )) : (0, import_vue45.createCommentVNode)("v-if", true), (0, import_vue45.createElementVNode)("div", _hoisted_37, [$props.canRemove && $setup.filteredAlreadyPresent.length > 0 ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
        import_vue45.Fragment,
        {
          key: 0
        },
        [(0, import_vue45.createElementVNode)(
          "h5",
          null,
          (0, import_vue45.toDisplayString)($setup.uls("已放置的维护标记", "已放置的維護標記")),
          1
          /* TEXT */
        ), ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
          import_vue45.Fragment,
          null,
          (0, import_vue45.renderList)($setup.filteredAlreadyPresent, (tag) => {
            return (0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxCheckbox"], {
              key: "existing-".concat(tag),
              "model-value": $setup.existingChecked,
              "input-value": tag,
              name: "twinkle-tag-existing",
              disabled: $setup.submitting,
              "onUpdate:modelValue": ($event) => $setup.addExisting(tag, $event)
            }, {
              default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                (0, import_vue45.toDisplayString)($setup.existingLabel(tag)) + " ",
                1
                /* TEXT */
              ), $props.flatDescriptions[tag] ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
                "span",
                _hoisted_46,
                "：" + (0, import_vue45.toDisplayString)($props.flatDescriptions[tag]),
                1
                /* TEXT */
              )) : (0, import_vue45.createCommentVNode)("v-if", true), (0, import_vue45.createElementVNode)("a", {
                href: $setup.templateLink(tag),
                target: "_blank",
                rel: "noopener noreferrer",
                class: "tw-tag-template-link",
                onClick: _cache[2] || (_cache[2] = (0, import_vue45.withModifiers)(() => {
                }, ["stop"]))
              }, " > ", 8, _hoisted_53)]),
              _: 2
              /* DYNAMIC */
            }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))],
        64
        /* STABLE_FRAGMENT */
      )) : (0, import_vue45.createCommentVNode)("v-if", true), $setup.sortorder === "cat" ? ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
        import_vue45.Fragment,
        {
          key: 1
        },
        (0, import_vue45.renderList)($setup.filteredArticleGroups, (loopGroup) => {
          return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
            import_vue45.Fragment,
            {
              key: loopGroup.key
            },
            [(0, import_vue45.createElementVNode)(
              "h5",
              null,
              (0, import_vue45.toDisplayString)(loopGroup.key),
              1
              /* TEXT */
            ), ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
              import_vue45.Fragment,
              null,
              (0, import_vue45.renderList)(loopGroup.subgroups, (subgroup) => {
                var _subgroup$key;
                return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)("div", {
                  key: (_subgroup$key = subgroup.key) !== null && _subgroup$key !== void 0 ? _subgroup$key : loopGroup.key,
                  class: "tw-tag-subgroup"
                }, [subgroup.key ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
                  "b",
                  _hoisted_63,
                  (0, import_vue45.toDisplayString)(subgroup.key),
                  1
                  /* TEXT */
                )) : (0, import_vue45.createCommentVNode)("v-if", true), ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
                  import_vue45.Fragment,
                  null,
                  (0, import_vue45.renderList)(subgroup.items, (item) => {
                    return (0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxCheckbox"], {
                      key: item.tag,
                      "model-value": $setup.selectedTags,
                      "input-value": item.tag,
                      name: "twinkle-tag-tags",
                      disabled: $setup.submitting,
                      "onUpdate:modelValue": ($event) => $setup.addTag(item.tag, $event)
                    }, {
                      default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                        (0, import_vue45.toDisplayString)($setup.tagLabel(item.tag, item.description)) + " ",
                        1
                        /* TEXT */
                      ), (0, import_vue45.createElementVNode)("a", {
                        href: $setup.templateLink(item.tag),
                        target: "_blank",
                        rel: "noopener noreferrer",
                        class: "tw-tag-template-link",
                        onClick: _cache[3] || (_cache[3] = (0, import_vue45.withModifiers)(() => {
                        }, ["stop"]))
                      }, " > ", 8, _hoisted_72)]),
                      _: 2
                      /* DYNAMIC */
                    }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))],
            64
            /* STABLE_FRAGMENT */
          );
        }),
        128
        /* KEYED_FRAGMENT */
      )) : ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
        import_vue45.Fragment,
        {
          key: 2
        },
        [$props.canRemove && $setup.filteredAlreadyPresent.length > 0 ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
          "h5",
          _hoisted_82,
          (0, import_vue45.toDisplayString)($setup.uls("可用的维护标记", "可用的維護標記")),
          1
          /* TEXT */
        )) : (0, import_vue45.createCommentVNode)("v-if", true), ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
          import_vue45.Fragment,
          null,
          (0, import_vue45.renderList)($setup.filteredAlphaTags, (item) => {
            return (0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxCheckbox"], {
              key: item.tag,
              "model-value": $setup.selectedTags,
              "input-value": item.tag,
              name: "twinkle-tag-tags",
              disabled: $setup.submitting,
              "onUpdate:modelValue": ($event) => $setup.addTag(item.tag, $event)
            }, {
              default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                (0, import_vue45.toDisplayString)($setup.tagLabel(item.tag, item.description)) + " ",
                1
                /* TEXT */
              ), (0, import_vue45.createElementVNode)("a", {
                href: $setup.templateLink(item.tag),
                target: "_blank",
                rel: "noopener noreferrer",
                class: "tw-tag-template-link",
                onClick: _cache[4] || (_cache[4] = (0, import_vue45.withModifiers)(() => {
                }, ["stop"]))
              }, " > ", 8, _hoisted_92)]),
              _: 2
              /* DYNAMIC */
            }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))],
        64
        /* STABLE_FRAGMENT */
      ))]), (0, import_vue45.createCommentVNode)(" Special subgroups for article tags "), $setup.selectedTags.includes("Expert needed") ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
        import_vue45.Fragment,
        {
          key: 1
        },
        [(0, import_vue45.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
            (0, import_vue45.toDisplayString)($setup.uls("哪个领域的专家（必填）：", "哪個領域的專家（必填）：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
            "model-value": $setup.getSubgroupText("expert"),
            disabled: $setup.submitting,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.setSubgroupValue("expert", $event))
          }, null, 8, ["model-value", "disabled"])]),
          _: 1
          /* STABLE */
        }), (0, import_vue45.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
            (0, import_vue45.toDisplayString)($setup.uls("哪个领域的专家：", "哪個領域的專家：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
            "model-value": $setup.getSubgroupText("expert2"),
            disabled: $setup.submitting,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.setSubgroupValue("expert2", $event))
          }, null, 8, ["model-value", "disabled"])]),
          _: 1
          /* STABLE */
        }), (0, import_vue45.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
            (0, import_vue45.toDisplayString)($setup.uls("哪个领域的专家：", "哪個領域的專家：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
            "model-value": $setup.getSubgroupText("expert3"),
            disabled: $setup.submitting,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.setSubgroupValue("expert3", $event))
          }, null, 8, ["model-value", "disabled"])]),
          _: 1
          /* STABLE */
        })],
        64
        /* STABLE_FRAGMENT */
      )) : (0, import_vue45.createCommentVNode)("v-if", true), $setup.selectedTags.includes("Merge") || $setup.selectedTags.includes("Merge from") || $setup.selectedTags.includes("Merge to") ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
        import_vue45.Fragment,
        {
          key: 2
        },
        [(0, import_vue45.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
            (0, import_vue45.toDisplayString)($setup.uls("其他条目：", "其他條目：")),
            1
            /* TEXT */
          )]),
          description: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
            (0, import_vue45.toDisplayString)($setup.uls("如指定多个条目，请用管道符分隔：条目甲|条目乙", "如指定多個條目，請用管道符分隔：條目甲|條目乙")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
            "model-value": $setup.getSubgroupText("mergeTarget"),
            disabled: $setup.submitting,
            "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.setSubgroupValue("mergeTarget", $event))
          }, null, 8, ["model-value", "disabled"])]),
          _: 1
          /* STABLE */
        }), (0, import_vue45.createVNode)($setup["CdxCheckbox"], {
          "model-value": $setup.getSubgroupCheck("mergeTagOther", true),
          disabled: $setup.submitting,
          title: $setup.uls("仅在只输入了一个条目名时可用", "僅在只輸入了一個條目名時可用"),
          "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => $setup.setSubgroupValue("mergeTagOther", $event))
        }, {
          default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
            (0, import_vue45.toDisplayString)($setup.mergeTagOtherLabel),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["model-value", "disabled", "title"]), $props.isMainspace ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxField"], {
          key: 0
        }, {
          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
            (0, import_vue45.toDisplayString)($setup.mergeReasonLabel),
            1
            /* TEXT */
          )]),
          default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextArea"], {
            "model-value": $setup.getSubgroupText("mergeReason"),
            disabled: $setup.submitting,
            "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.setSubgroupValue("mergeReason", $event))
          }, null, 8, ["model-value", "disabled"])]),
          _: 1
          /* STABLE */
        })) : (0, import_vue45.createCommentVNode)("v-if", true)],
        64
        /* STABLE_FRAGMENT */
      )) : (0, import_vue45.createCommentVNode)("v-if", true), $setup.selectedTags.includes("Missing information") ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxField"], {
        key: 3
      }, {
        label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
          (0, import_vue45.toDisplayString)($setup.uls("缺少的内容（必填）：", "缺少的內容（必填）：")),
          1
          /* TEXT */
        )]),
        description: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
          (0, import_vue45.toDisplayString)($setup.uls("必填，显示为“缺少有关……的信息。”", "必填，顯示為「缺少有關……的資訊。」")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
          "model-value": $setup.getSubgroupText("missingInformation"),
          disabled: $setup.submitting,
          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => $setup.setSubgroupValue("missingInformation", $event))
        }, null, 8, ["model-value", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue45.createCommentVNode)("v-if", true), $setup.selectedTags.includes("Notability") ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxField"], {
        key: 4
      }, {
        label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
          (0, import_vue45.toDisplayString)($setup.uls("关注度类型：", "關注度類型：")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxSelect"], {
          selected: $setup.getSubgroupText("notability", "none"),
          "menu-items": $setup.notabilityOptions,
          disabled: $setup.submitting,
          "onUpdate:selected": _cache[12] || (_cache[12] = ($event) => $setup.setSubgroupValue("notability", $event))
        }, null, 8, ["selected", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue45.createCommentVNode)("v-if", true), $setup.selectedTags.includes("Requested move") ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
        import_vue45.Fragment,
        {
          key: 5
        },
        [(0, import_vue45.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
            (0, import_vue45.toDisplayString)($setup.uls("新名称：", "新名稱：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
            "model-value": $setup.getSubgroupText("moveTarget"),
            disabled: $setup.submitting,
            "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => $setup.setSubgroupValue("moveTarget", $event))
          }, null, 8, ["model-value", "disabled"])]),
          _: 1
          /* STABLE */
        }), (0, import_vue45.createVNode)($setup["CdxField"], null, {
          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
            (0, import_vue45.toDisplayString)($setup.uls("移动理由（会被粘贴该条目的讨论页）：", "移動理由（會被貼上該條目的討論頁）：")),
            1
            /* TEXT */
          )]),
          default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextArea"], {
            "model-value": $setup.getSubgroupText("moveReason"),
            disabled: $setup.submitting,
            "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => $setup.setSubgroupValue("moveReason", $event))
          }, null, 8, ["model-value", "disabled"])]),
          _: 1
          /* STABLE */
        })],
        64
        /* STABLE_FRAGMENT */
      )) : (0, import_vue45.createCommentVNode)("v-if", true), $setup.selectedTags.includes("Split") ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
        import_vue45.Fragment,
        {
          key: 6
        },
        (0, import_vue45.renderList)([1, 2, 3], (index) => {
          return (0, import_vue45.createVNode)(
            $setup["CdxField"],
            {
              key: index
            },
            {
              label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                (0, import_vue45.toDisplayString)($setup.uls("页面名".concat(index, "："), "頁面名".concat(index, "："))),
                1
                /* TEXT */
              )]),
              default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
                "model-value": $setup.getSubgroupText("target".concat(index)),
                disabled: $setup.submitting,
                "onUpdate:modelValue": ($event) => $setup.setSubgroupValue("target".concat(index), $event)
              }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"])]),
              _: 2
              /* DYNAMIC */
            },
            1024
            /* DYNAMIC_SLOTS */
          );
        }),
        64
        /* STABLE_FRAGMENT */
      )) : (0, import_vue45.createCommentVNode)("v-if", true), $setup.selectedTags.includes("Cleanup") ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxField"], {
        key: 7
      }, {
        label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
          (0, import_vue45.toDisplayString)($setup.uls("需要清理的理由", "需要清理的理由")),
          1
          /* TEXT */
        )]),
        default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
          "model-value": $setup.getSubgroupText("cleanupReason"),
          disabled: $setup.submitting,
          "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => $setup.setSubgroupValue("cleanupReason", $event))
        }, null, 8, ["model-value", "disabled"])]),
        _: 1
        /* STABLE */
      })) : (0, import_vue45.createCommentVNode)("v-if", true), (0, import_vue45.createVNode)($setup["CdxCheckbox"], {
        modelValue: $setup.groupByDefault,
        "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => $setup.groupByDefault = $event),
        disabled: $setup.submitting,
        title: $setup.groupTooltip
      }, {
        default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
          (0, import_vue45.toDisplayString)($setup.groupLabel),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["modelValue", "disabled", "title"])],
      64
      /* STABLE_FRAGMENT */
    )) : $props.mode === "file" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)("div", _hoisted_102, [((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
      import_vue45.Fragment,
      null,
      (0, import_vue45.renderList)($setup.filteredFileGroups, (loopGroup) => {
        return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
          import_vue45.Fragment,
          {
            key: loopGroup.key
          },
          [(0, import_vue45.createElementVNode)(
            "h5",
            null,
            (0, import_vue45.toDisplayString)(loopGroup.key),
            1
            /* TEXT */
          ), ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
            import_vue45.Fragment,
            null,
            (0, import_vue45.renderList)(loopGroup.items, (item) => {
              return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
                import_vue45.Fragment,
                {
                  key: item.tag
                },
                [(0, import_vue45.createVNode)($setup["CdxCheckbox"], {
                  "model-value": $setup.selectedTags,
                  "input-value": item.tag,
                  name: "twinkle-tag-tags",
                  disabled: $setup.submitting,
                  "onUpdate:modelValue": ($event) => $setup.addTag(item.tag, $event)
                }, {
                  default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                    (0, import_vue45.toDisplayString)(item.label) + " ",
                    1
                    /* TEXT */
                  ), (0, import_vue45.createElementVNode)("a", {
                    href: $setup.templateLink(item.tag),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    class: "tw-tag-template-link",
                    onClick: _cache[17] || (_cache[17] = (0, import_vue45.withModifiers)(() => {
                    }, ["stop"]))
                  }, " > ", 8, _hoisted_112)]),
                  _: 2
                  /* DYNAMIC */
                }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]), item.buildFilename && $setup.selectedTags.includes(item.tag) ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)(
                  $setup["CdxField"],
                  {
                    key: 0
                  },
                  {
                    label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                      (0, import_vue45.toDisplayString)($setup.uls("替换的文件：", "替換的檔案：")),
                      1
                      /* TEXT */
                    )]),
                    description: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                      (0, import_vue45.toDisplayString)($setup.uls("输入替换此文件的文件名称（必填）", "輸入替換此檔案的檔案名稱（必填）")),
                      1
                      /* TEXT */
                    )]),
                    default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
                      "model-value": $setup.getSubgroupText("".concat(item.tag.replace(/ /g, "_"), "File")),
                      disabled: $setup.submitting,
                      "onUpdate:modelValue": ($event) => $setup.setSubgroupValue("".concat(item.tag.replace(/ /g, "_"), "File"), $event)
                    }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"])]),
                    _: 2
                    /* DYNAMIC */
                  },
                  1024
                  /* DYNAMIC_SLOTS */
                )) : (0, import_vue45.createCommentVNode)("v-if", true), item.subgroup && $setup.selectedTags.includes(item.tag) ? ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
                  import_vue45.Fragment,
                  {
                    key: 1
                  },
                  (0, import_vue45.renderList)(item.subgroup, (subitem) => {
                    var _subitem$name, _subitem$list;
                    return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
                      import_vue45.Fragment,
                      {
                        key: (_subitem$name = subitem.name) !== null && _subitem$name !== void 0 ? _subitem$name : subitem.label
                      },
                      [subitem.type !== "checkbox" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)(
                        $setup["CdxField"],
                        {
                          key: 0
                        },
                        (0, import_vue45.createSlots)({
                          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                            (0, import_vue45.toDisplayString)(subitem.label),
                            1
                            /* TEXT */
                          )]),
                          default: (0, import_vue45.withCtx)(() => {
                            var _subitem$name2, _subitem$name4, _subitem$options$0$va, _subitem$options, _subitem$name6;
                            return [subitem.type === "textarea" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxTextArea"], {
                              key: 0,
                              "model-value": $setup.getSubgroupText((_subitem$name2 = subitem.name) !== null && _subitem$name2 !== void 0 ? _subitem$name2 : ""),
                              disabled: $setup.submitting,
                              "onUpdate:modelValue": ($event) => {
                                var _subitem$name3;
                                return $setup.setSubgroupValue((_subitem$name3 = subitem.name) !== null && _subitem$name3 !== void 0 ? _subitem$name3 : "", $event);
                              }
                            }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"])) : subitem.type === "select" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxSelect"], {
                              key: 1,
                              selected: $setup.getSubgroupText((_subitem$name4 = subitem.name) !== null && _subitem$name4 !== void 0 ? _subitem$name4 : "", (_subitem$options$0$va = (_subitem$options = subitem.options) === null || _subitem$options === void 0 || (_subitem$options = _subitem$options[0]) === null || _subitem$options === void 0 ? void 0 : _subitem$options.value) !== null && _subitem$options$0$va !== void 0 ? _subitem$options$0$va : ""),
                              "menu-items": $setup.selectItems(subitem.options),
                              disabled: $setup.submitting,
                              "onUpdate:selected": ($event) => {
                                var _subitem$name5;
                                return $setup.setSubgroupValue((_subitem$name5 = subitem.name) !== null && _subitem$name5 !== void 0 ? _subitem$name5 : "", $event);
                              }
                            }, null, 8, ["selected", "menu-items", "disabled", "onUpdate:selected"])) : ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxTextInput"], {
                              key: 2,
                              "model-value": $setup.getSubgroupText((_subitem$name6 = subitem.name) !== null && _subitem$name6 !== void 0 ? _subitem$name6 : ""),
                              disabled: $setup.submitting,
                              "onUpdate:modelValue": ($event) => {
                                var _subitem$name7;
                                return $setup.setSubgroupValue((_subitem$name7 = subitem.name) !== null && _subitem$name7 !== void 0 ? _subitem$name7 : "", $event);
                              }
                            }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"]))];
                          }),
                          _: 2
                          /* DYNAMIC */
                        }, [subitem.tooltip ? {
                          name: "description",
                          fn: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                            (0, import_vue45.toDisplayString)(subitem.tooltip),
                            1
                            /* TEXT */
                          )]),
                          key: "0"
                        } : void 0]),
                        1024
                        /* DYNAMIC_SLOTS */
                      )) : ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
                        import_vue45.Fragment,
                        {
                          key: 1
                        },
                        (0, import_vue45.renderList)((_subitem$list = subitem.list) !== null && _subitem$list !== void 0 ? _subitem$list : [], (checkboxItem) => {
                          return (0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxCheckbox"], {
                            key: checkboxItem.name,
                            "model-value": $setup.getSubgroupCheck(checkboxItem.name, !!checkboxItem.checked),
                            disabled: $setup.submitting,
                            title: checkboxItem.tooltip,
                            "onUpdate:modelValue": ($event) => $setup.setSubgroupValue(checkboxItem.name, $event)
                          }, {
                            default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                              (0, import_vue45.toDisplayString)(checkboxItem.label),
                              1
                              /* TEXT */
                            )]),
                            _: 2
                            /* DYNAMIC */
                          }, 1032, ["model-value", "disabled", "title", "onUpdate:modelValue"]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))],
                      64
                      /* STABLE_FRAGMENT */
                    );
                  }),
                  128
                  /* KEYED_FRAGMENT */
                )) : (0, import_vue45.createCommentVNode)("v-if", true)],
                64
                /* STABLE_FRAGMENT */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))],
          64
          /* STABLE_FRAGMENT */
        );
      }),
      128
      /* KEYED_FRAGMENT */
    )), ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
      import_vue45.Fragment,
      null,
      (0, import_vue45.renderList)($setup.filteredCustomGroups, (loopGroup) => {
        return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
          import_vue45.Fragment,
          {
            key: "custom-".concat(loopGroup.key)
          },
          [(0, import_vue45.createElementVNode)(
            "h5",
            null,
            (0, import_vue45.toDisplayString)(loopGroup.key),
            1
            /* TEXT */
          ), ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
            import_vue45.Fragment,
            null,
            (0, import_vue45.renderList)(loopGroup.items, (item) => {
              return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
                import_vue45.Fragment,
                {
                  key: item.tag
                },
                [(0, import_vue45.createVNode)($setup["CdxCheckbox"], {
                  "model-value": $setup.selectedTags,
                  "input-value": item.tag,
                  name: "twinkle-tag-tags",
                  disabled: $setup.submitting,
                  "onUpdate:modelValue": ($event) => $setup.addTag(item.tag, $event)
                }, {
                  default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                    (0, import_vue45.toDisplayString)(item.label),
                    1
                    /* TEXT */
                  )]),
                  _: 2
                  /* DYNAMIC */
                }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]), item.subgroup && $setup.selectedTags.includes(item.tag) ? ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
                  import_vue45.Fragment,
                  {
                    key: 0
                  },
                  (0, import_vue45.renderList)(item.subgroup, (subitem) => {
                    var _subitem$name8, _subitem$list2;
                    return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
                      import_vue45.Fragment,
                      {
                        key: (_subitem$name8 = subitem.name) !== null && _subitem$name8 !== void 0 ? _subitem$name8 : subitem.label
                      },
                      [subitem.type !== "checkbox" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)(
                        $setup["CdxField"],
                        {
                          key: 0
                        },
                        (0, import_vue45.createSlots)({
                          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                            (0, import_vue45.toDisplayString)(subitem.label),
                            1
                            /* TEXT */
                          )]),
                          default: (0, import_vue45.withCtx)(() => {
                            var _subitem$name9, _subitem$name1, _subitem$options$0$va2, _subitem$options2, _subitem$name11;
                            return [subitem.type === "textarea" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxTextArea"], {
                              key: 0,
                              "model-value": $setup.getSubgroupText((_subitem$name9 = subitem.name) !== null && _subitem$name9 !== void 0 ? _subitem$name9 : ""),
                              disabled: $setup.submitting,
                              "onUpdate:modelValue": ($event) => {
                                var _subitem$name0;
                                return $setup.setSubgroupValue((_subitem$name0 = subitem.name) !== null && _subitem$name0 !== void 0 ? _subitem$name0 : "", $event);
                              }
                            }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"])) : subitem.type === "select" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxSelect"], {
                              key: 1,
                              selected: $setup.getSubgroupText((_subitem$name1 = subitem.name) !== null && _subitem$name1 !== void 0 ? _subitem$name1 : "", (_subitem$options$0$va2 = (_subitem$options2 = subitem.options) === null || _subitem$options2 === void 0 || (_subitem$options2 = _subitem$options2[0]) === null || _subitem$options2 === void 0 ? void 0 : _subitem$options2.value) !== null && _subitem$options$0$va2 !== void 0 ? _subitem$options$0$va2 : ""),
                              "menu-items": $setup.selectItems(subitem.options),
                              disabled: $setup.submitting,
                              "onUpdate:selected": ($event) => {
                                var _subitem$name10;
                                return $setup.setSubgroupValue((_subitem$name10 = subitem.name) !== null && _subitem$name10 !== void 0 ? _subitem$name10 : "", $event);
                              }
                            }, null, 8, ["selected", "menu-items", "disabled", "onUpdate:selected"])) : ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxTextInput"], {
                              key: 2,
                              "model-value": $setup.getSubgroupText((_subitem$name11 = subitem.name) !== null && _subitem$name11 !== void 0 ? _subitem$name11 : ""),
                              disabled: $setup.submitting,
                              "onUpdate:modelValue": ($event) => {
                                var _subitem$name12;
                                return $setup.setSubgroupValue((_subitem$name12 = subitem.name) !== null && _subitem$name12 !== void 0 ? _subitem$name12 : "", $event);
                              }
                            }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"]))];
                          }),
                          _: 2
                          /* DYNAMIC */
                        }, [subitem.tooltip ? {
                          name: "description",
                          fn: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                            (0, import_vue45.toDisplayString)(subitem.tooltip),
                            1
                            /* TEXT */
                          )]),
                          key: "0"
                        } : void 0]),
                        1024
                        /* DYNAMIC_SLOTS */
                      )) : ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
                        import_vue45.Fragment,
                        {
                          key: 1
                        },
                        (0, import_vue45.renderList)((_subitem$list2 = subitem.list) !== null && _subitem$list2 !== void 0 ? _subitem$list2 : [], (checkboxItem) => {
                          return (0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxCheckbox"], {
                            key: checkboxItem.name,
                            "model-value": $setup.getSubgroupCheck(checkboxItem.name, !!checkboxItem.checked),
                            disabled: $setup.submitting,
                            title: checkboxItem.tooltip,
                            "onUpdate:modelValue": ($event) => $setup.setSubgroupValue(checkboxItem.name, $event)
                          }, {
                            default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                              (0, import_vue45.toDisplayString)(checkboxItem.label),
                              1
                              /* TEXT */
                            )]),
                            _: 2
                            /* DYNAMIC */
                          }, 1032, ["model-value", "disabled", "title", "onUpdate:modelValue"]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))],
                      64
                      /* STABLE_FRAGMENT */
                    );
                  }),
                  128
                  /* KEYED_FRAGMENT */
                )) : (0, import_vue45.createCommentVNode)("v-if", true)],
                64
                /* STABLE_FRAGMENT */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))],
          64
          /* STABLE_FRAGMENT */
        );
      }),
      128
      /* KEYED_FRAGMENT */
    ))])) : ((0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)("div", _hoisted_123, [((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
      import_vue45.Fragment,
      null,
      (0, import_vue45.renderList)($setup.filteredRedirectGroups, (loopGroup) => {
        return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
          import_vue45.Fragment,
          {
            key: loopGroup.key
          },
          [(0, import_vue45.createElementVNode)(
            "h5",
            null,
            (0, import_vue45.toDisplayString)(loopGroup.key),
            1
            /* TEXT */
          ), ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
            import_vue45.Fragment,
            null,
            (0, import_vue45.renderList)(loopGroup.items, (item) => {
              return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
                import_vue45.Fragment,
                {
                  key: item.tag
                },
                [(0, import_vue45.createVNode)($setup["CdxCheckbox"], {
                  "model-value": $setup.selectedTags,
                  "input-value": item.tag,
                  name: "twinkle-tag-tags",
                  disabled: $setup.submitting,
                  "onUpdate:modelValue": ($event) => $setup.addTag(item.tag, $event)
                }, {
                  default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                    (0, import_vue45.toDisplayString)(item.label) + " ",
                    1
                    /* TEXT */
                  ), (0, import_vue45.createElementVNode)("a", {
                    href: $setup.templateLink(item.tag),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    class: "tw-tag-template-link",
                    onClick: _cache[18] || (_cache[18] = (0, import_vue45.withModifiers)(() => {
                    }, ["stop"]))
                  }, " > ", 8, _hoisted_132)]),
                  _: 2
                  /* DYNAMIC */
                }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]), item.subgroup && $setup.selectedTags.includes(item.tag) ? ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
                  import_vue45.Fragment,
                  {
                    key: 0
                  },
                  (0, import_vue45.renderList)(item.subgroup, (subitem) => {
                    var _subitem$name13, _subitem$list3;
                    return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
                      import_vue45.Fragment,
                      {
                        key: (_subitem$name13 = subitem.name) !== null && _subitem$name13 !== void 0 ? _subitem$name13 : subitem.label
                      },
                      [subitem.type !== "checkbox" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)(
                        $setup["CdxField"],
                        {
                          key: 0
                        },
                        (0, import_vue45.createSlots)({
                          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                            (0, import_vue45.toDisplayString)(subitem.label),
                            1
                            /* TEXT */
                          )]),
                          default: (0, import_vue45.withCtx)(() => {
                            var _subitem$name14, _subitem$name16, _subitem$options$0$va3, _subitem$options3, _subitem$name18;
                            return [subitem.type === "textarea" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxTextArea"], {
                              key: 0,
                              "model-value": $setup.getSubgroupText((_subitem$name14 = subitem.name) !== null && _subitem$name14 !== void 0 ? _subitem$name14 : ""),
                              disabled: $setup.submitting,
                              "onUpdate:modelValue": ($event) => {
                                var _subitem$name15;
                                return $setup.setSubgroupValue((_subitem$name15 = subitem.name) !== null && _subitem$name15 !== void 0 ? _subitem$name15 : "", $event);
                              }
                            }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"])) : subitem.type === "select" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxSelect"], {
                              key: 1,
                              selected: $setup.getSubgroupText((_subitem$name16 = subitem.name) !== null && _subitem$name16 !== void 0 ? _subitem$name16 : "", (_subitem$options$0$va3 = (_subitem$options3 = subitem.options) === null || _subitem$options3 === void 0 || (_subitem$options3 = _subitem$options3[0]) === null || _subitem$options3 === void 0 ? void 0 : _subitem$options3.value) !== null && _subitem$options$0$va3 !== void 0 ? _subitem$options$0$va3 : ""),
                              "menu-items": $setup.selectItems(subitem.options),
                              disabled: $setup.submitting,
                              "onUpdate:selected": ($event) => {
                                var _subitem$name17;
                                return $setup.setSubgroupValue((_subitem$name17 = subitem.name) !== null && _subitem$name17 !== void 0 ? _subitem$name17 : "", $event);
                              }
                            }, null, 8, ["selected", "menu-items", "disabled", "onUpdate:selected"])) : ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxTextInput"], {
                              key: 2,
                              "model-value": $setup.getSubgroupText((_subitem$name18 = subitem.name) !== null && _subitem$name18 !== void 0 ? _subitem$name18 : ""),
                              disabled: $setup.submitting,
                              "onUpdate:modelValue": ($event) => {
                                var _subitem$name19;
                                return $setup.setSubgroupValue((_subitem$name19 = subitem.name) !== null && _subitem$name19 !== void 0 ? _subitem$name19 : "", $event);
                              }
                            }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"]))];
                          }),
                          _: 2
                          /* DYNAMIC */
                        }, [subitem.tooltip ? {
                          name: "description",
                          fn: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                            (0, import_vue45.toDisplayString)(subitem.tooltip),
                            1
                            /* TEXT */
                          )]),
                          key: "0"
                        } : void 0]),
                        1024
                        /* DYNAMIC_SLOTS */
                      )) : ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
                        import_vue45.Fragment,
                        {
                          key: 1
                        },
                        (0, import_vue45.renderList)((_subitem$list3 = subitem.list) !== null && _subitem$list3 !== void 0 ? _subitem$list3 : [], (checkboxItem) => {
                          return (0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxCheckbox"], {
                            key: checkboxItem.name,
                            "model-value": $setup.getSubgroupCheck(checkboxItem.name, !!checkboxItem.checked),
                            disabled: $setup.submitting,
                            title: checkboxItem.tooltip,
                            "onUpdate:modelValue": ($event) => $setup.setSubgroupValue(checkboxItem.name, $event)
                          }, {
                            default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                              (0, import_vue45.toDisplayString)(checkboxItem.label),
                              1
                              /* TEXT */
                            )]),
                            _: 2
                            /* DYNAMIC */
                          }, 1032, ["model-value", "disabled", "title", "onUpdate:modelValue"]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))],
                      64
                      /* STABLE_FRAGMENT */
                    );
                  }),
                  128
                  /* KEYED_FRAGMENT */
                )) : (0, import_vue45.createCommentVNode)("v-if", true)],
                64
                /* STABLE_FRAGMENT */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))],
          64
          /* STABLE_FRAGMENT */
        );
      }),
      128
      /* KEYED_FRAGMENT */
    )), ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
      import_vue45.Fragment,
      null,
      (0, import_vue45.renderList)($setup.filteredCustomGroups, (loopGroup) => {
        return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
          import_vue45.Fragment,
          {
            key: "custom-".concat(loopGroup.key)
          },
          [(0, import_vue45.createElementVNode)(
            "h5",
            null,
            (0, import_vue45.toDisplayString)(loopGroup.key),
            1
            /* TEXT */
          ), ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
            import_vue45.Fragment,
            null,
            (0, import_vue45.renderList)(loopGroup.items, (item) => {
              return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
                import_vue45.Fragment,
                {
                  key: item.tag
                },
                [(0, import_vue45.createVNode)($setup["CdxCheckbox"], {
                  "model-value": $setup.selectedTags,
                  "input-value": item.tag,
                  name: "twinkle-tag-tags",
                  disabled: $setup.submitting,
                  "onUpdate:modelValue": ($event) => $setup.addTag(item.tag, $event)
                }, {
                  default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                    (0, import_vue45.toDisplayString)(item.label),
                    1
                    /* TEXT */
                  )]),
                  _: 2
                  /* DYNAMIC */
                }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]), item.subgroup && $setup.selectedTags.includes(item.tag) ? ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
                  import_vue45.Fragment,
                  {
                    key: 0
                  },
                  (0, import_vue45.renderList)(item.subgroup, (subitem) => {
                    var _subitem$name20, _subitem$list4;
                    return (0, import_vue45.openBlock)(), (0, import_vue45.createElementBlock)(
                      import_vue45.Fragment,
                      {
                        key: (_subitem$name20 = subitem.name) !== null && _subitem$name20 !== void 0 ? _subitem$name20 : subitem.label
                      },
                      [subitem.type !== "checkbox" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)(
                        $setup["CdxField"],
                        {
                          key: 0
                        },
                        (0, import_vue45.createSlots)({
                          label: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                            (0, import_vue45.toDisplayString)(subitem.label),
                            1
                            /* TEXT */
                          )]),
                          default: (0, import_vue45.withCtx)(() => {
                            var _subitem$name21, _subitem$name23, _subitem$options$0$va4, _subitem$options4, _subitem$name25;
                            return [subitem.type === "textarea" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxTextArea"], {
                              key: 0,
                              "model-value": $setup.getSubgroupText((_subitem$name21 = subitem.name) !== null && _subitem$name21 !== void 0 ? _subitem$name21 : ""),
                              disabled: $setup.submitting,
                              "onUpdate:modelValue": ($event) => {
                                var _subitem$name22;
                                return $setup.setSubgroupValue((_subitem$name22 = subitem.name) !== null && _subitem$name22 !== void 0 ? _subitem$name22 : "", $event);
                              }
                            }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"])) : subitem.type === "select" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxSelect"], {
                              key: 1,
                              selected: $setup.getSubgroupText((_subitem$name23 = subitem.name) !== null && _subitem$name23 !== void 0 ? _subitem$name23 : "", (_subitem$options$0$va4 = (_subitem$options4 = subitem.options) === null || _subitem$options4 === void 0 || (_subitem$options4 = _subitem$options4[0]) === null || _subitem$options4 === void 0 ? void 0 : _subitem$options4.value) !== null && _subitem$options$0$va4 !== void 0 ? _subitem$options$0$va4 : ""),
                              "menu-items": $setup.selectItems(subitem.options),
                              disabled: $setup.submitting,
                              "onUpdate:selected": ($event) => {
                                var _subitem$name24;
                                return $setup.setSubgroupValue((_subitem$name24 = subitem.name) !== null && _subitem$name24 !== void 0 ? _subitem$name24 : "", $event);
                              }
                            }, null, 8, ["selected", "menu-items", "disabled", "onUpdate:selected"])) : ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxTextInput"], {
                              key: 2,
                              "model-value": $setup.getSubgroupText((_subitem$name25 = subitem.name) !== null && _subitem$name25 !== void 0 ? _subitem$name25 : ""),
                              disabled: $setup.submitting,
                              "onUpdate:modelValue": ($event) => {
                                var _subitem$name26;
                                return $setup.setSubgroupValue((_subitem$name26 = subitem.name) !== null && _subitem$name26 !== void 0 ? _subitem$name26 : "", $event);
                              }
                            }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"]))];
                          }),
                          _: 2
                          /* DYNAMIC */
                        }, [subitem.tooltip ? {
                          name: "description",
                          fn: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                            (0, import_vue45.toDisplayString)(subitem.tooltip),
                            1
                            /* TEXT */
                          )]),
                          key: "0"
                        } : void 0]),
                        1024
                        /* DYNAMIC_SLOTS */
                      )) : ((0, import_vue45.openBlock)(true), (0, import_vue45.createElementBlock)(
                        import_vue45.Fragment,
                        {
                          key: 1
                        },
                        (0, import_vue45.renderList)((_subitem$list4 = subitem.list) !== null && _subitem$list4 !== void 0 ? _subitem$list4 : [], (checkboxItem) => {
                          return (0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxCheckbox"], {
                            key: checkboxItem.name,
                            "model-value": $setup.getSubgroupCheck(checkboxItem.name, !!checkboxItem.checked),
                            disabled: $setup.submitting,
                            title: checkboxItem.tooltip,
                            "onUpdate:modelValue": ($event) => $setup.setSubgroupValue(checkboxItem.name, $event)
                          }, {
                            default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
                              (0, import_vue45.toDisplayString)(checkboxItem.label),
                              1
                              /* TEXT */
                            )]),
                            _: 2
                            /* DYNAMIC */
                          }, 1032, ["model-value", "disabled", "title", "onUpdate:modelValue"]);
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))],
                      64
                      /* STABLE_FRAGMENT */
                    );
                  }),
                  128
                  /* KEYED_FRAGMENT */
                )) : (0, import_vue45.createCommentVNode)("v-if", true)],
                64
                /* STABLE_FRAGMENT */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))],
          64
          /* STABLE_FRAGMENT */
        );
      }),
      128
      /* KEYED_FRAGMENT */
    ))])), $props.mode === "article" ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxField"], {
      key: 3
    }, {
      label: (0, import_vue45.withCtx)(() => [..._cache[22] || (_cache[22] = [(0, import_vue45.createTextVNode)(
        "理由：",
        -1
        /* CACHED */
      )])]),
      description: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
        (0, import_vue45.toDisplayString)($setup.uls("附加于编辑摘要的可选理由，例如指出条目内容的哪些部分有问题或移除模板的理由，但若理由很长则应该发表在讨论页。", "附加於編輯摘要的可選理由，例如指出條目內容的哪些部分有問題或移除模板的理由，但若理由很長則應該發表在討論頁。")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.reason,
        "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => $setup.reason = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    })) : (0, import_vue45.createCommentVNode)("v-if", true), $props.showPatrol ? ((0, import_vue45.openBlock)(), (0, import_vue45.createBlock)($setup["CdxCheckbox"], {
      key: 4,
      modelValue: $setup.patrol,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => $setup.patrol = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue45.withCtx)(() => [(0, import_vue45.createTextVNode)(
        (0, import_vue45.toDisplayString)($setup.uls("标记页面为已巡查", "標記頁面為已巡查")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"])) : (0, import_vue45.createCommentVNode)("v-if", true), (0, import_vue45.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue45;
var _hoisted_19;
var _hoisted_29;
var _hoisted_37;
var _hoisted_46;
var _hoisted_53;
var _hoisted_63;
var _hoisted_72;
var _hoisted_82;
var _hoisted_92;
var _hoisted_102;
var _hoisted_112;
var _hoisted_123;
var _hoisted_132;
var init_TwTagDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwTagDialog.vue?type=template"() {
    import_vue45 = require("vue");
    _hoisted_19 = {
      class: "tw-tag-sort-tooltip"
    };
    _hoisted_29 = {
      key: 0,
      class: "tw-tag-untagnotice"
    };
    _hoisted_37 = {
      class: "tw-tag-workarea"
    };
    _hoisted_46 = {
      key: 0
    };
    _hoisted_53 = ["href"];
    _hoisted_63 = {
      key: 0
    };
    _hoisted_72 = ["href"];
    _hoisted_82 = {
      key: 0
    };
    _hoisted_92 = ["href"];
    _hoisted_102 = {
      key: 1,
      class: "tw-tag-workarea"
    };
    _hoisted_112 = ["href"];
    _hoisted_123 = {
      key: 2,
      class: "tw-tag-workarea"
    };
    _hoisted_132 = ["href"];
  }
});
//! src/Twinkle/modules/ui/TwTagDialog.vue
var TwTagDialog_default2;
var init_TwTagDialog4 = __esm({
  "src/Twinkle/modules/ui/TwTagDialog.vue"() {
    init_TwTagDialog();
    init_TwTagDialog2();
    init_TwTagDialog3();
    TwTagDialog_default.render = render12;
    TwTagDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwTagDialog.vue";
    TwTagDialog_default.__scopeId = "data-v-e69c50d0";
    TwTagDialog_default2 = TwTagDialog_default;
  }
});
//! src/Twinkle/modules/friendlytag.js
var friendlytag_exports = {};
var import_vue46;
var init_friendlytag = __esm({
  "src/Twinkle/modules/friendlytag.js"() {
    "use strict";
    import_vue46 = require("vue");
    init_TwTagDialog4();
    /*! Twinkle.js - friendlytag.js */
    (function friendlytag() {
      const $body = $("body");
      Twinkle.tag = () => {
        if (Morebits.isPageRedirect()) {
          Twinkle.tag.mode = window.wgULS("重定向", "重新導向");
          Twinkle.tag.modeEn = "redirect";
          Twinkle.addPortletLink(Twinkle.tag.callback, window.wgULS("标记", "標記"), "friendly-tag", window.wgULS("标记重定向", "標記重新導向"));
        } else if (mw.config.get("wgNamespaceNumber") === 6 && !document.querySelector("#mw-sharedupload") && document.querySelector("#mw-imagepage-section-filehistory")) {
          Twinkle.tag.mode = window.wgULS("文件", "檔案");
          Twinkle.tag.modeEn = "file";
          Twinkle.addPortletLink(Twinkle.tag.callback, window.wgULS("标记", "標記"), "friendly-tag", window.wgULS("标记文件", "標記檔案"));
        } else if ([0, 118].includes(mw.config.get("wgNamespaceNumber")) && mw.config.get("wgCurRevisionId") || Morebits.pageNameNorm === Twinkle.getPref("sandboxPage")) {
          Twinkle.tag.mode = window.wgULS("条目", "條目");
          Twinkle.tag.modeEn = "article";
          Twinkle.tag.canRemove = mw.config.get("wgCurRevisionId") === mw.config.get("wgRevisionId") && // Disabled on latest diff because the diff slider could be used to slide
          // away from the latest diff without causing the script to reload
          !mw.config.get("wgDiffNewId");
          Twinkle.addPortletLink(Twinkle.tag.callback, window.wgULS("标记", "標記"), "friendly-tag", window.wgULS("标记条目", "標記條目"));
        }
      };
      Twinkle.tag.checkedTags = [];
      const alreadyPresent = (0, import_vue46.reactive)([]);
      Twinkle.tag.callback = () => {
        var _Twinkle$tag$article;
        const root = document.createElement("div");
        document.body.append(root);
        Twinkle.tag.article.flatObject = {};
        var _iterator36 = _createForOfIteratorHelper(Twinkle.tag.article.tagList), _step36;
        try {
          for (_iterator36.s(); !(_step36 = _iterator36.n()).done; ) {
            const group = _step36.value;
            var _iterator38 = _createForOfIteratorHelper(group.value), _step38;
            try {
              for (_iterator38.s(); !(_step38 = _iterator38.n()).done; ) {
                const subgroup = _step38.value;
                if (subgroup.value) {
                  var _iterator39 = _createForOfIteratorHelper(subgroup.value), _step39;
                  try {
                    for (_iterator39.s(); !(_step39 = _iterator39.n()).done; ) {
                      const item = _step39.value;
                      Twinkle.tag.article.flatObject[item.tag] = {
                        description: item.description,
                        excludeMI: !!item.excludeMI
                      };
                    }
                  } catch (err) {
                    _iterator39.e(err);
                  } finally {
                    _iterator39.f();
                  }
                } else {
                  Twinkle.tag.article.flatObject[subgroup.tag] = {
                    description: subgroup.description,
                    excludeMI: !!subgroup.excludeMI
                  };
                }
              }
            } catch (err) {
              _iterator38.e(err);
            } finally {
              _iterator38.f();
            }
          }
        } catch (err) {
          _iterator36.e(err);
        } finally {
          _iterator36.f();
        }
        (_Twinkle$tag$article = Twinkle.tag.article).alphabeticalList || (_Twinkle$tag$article.alphabeticalList = Object.keys(Twinkle.tag.article.flatObject).sort());
        const articleGroups = Twinkle.tag.article.tagList.map((group) => {
          const subgroups = [];
          if (group.value[0].tag) {
            subgroups.push({
              key: null,
              items: group.value.map((item) => {
                return {
                  tag: item.tag,
                  description: item.description
                };
              })
            });
          } else {
            var _iterator37 = _createForOfIteratorHelper(group.value), _step37;
            try {
              for (_iterator37.s(); !(_step37 = _iterator37.n()).done; ) {
                const subgroup = _step37.value;
                subgroups.push({
                  key: subgroup.key,
                  items: subgroup.value.map((item) => {
                    return {
                      tag: item.tag,
                      description: item.description
                    };
                  })
                });
              }
            } catch (err) {
              _iterator37.e(err);
            } finally {
              _iterator37.f();
            }
          }
          return {
            key: group.key,
            subgroups
          };
        });
        const alphaTags = Twinkle.tag.article.alphabeticalList.map((tag) => {
          return {
            tag,
            description: Twinkle.tag.article.flatObject[tag].description
          };
        });
        const fileGroups = Twinkle.tag.fileList.map((group) => {
          return {
            key: group.key,
            items: group.value.map((item) => {
              return {
                tag: item.value,
                label: item.label,
                subgroup: item.subgroup,
                buildFilename: !!group.buildFilename
              };
            })
          };
        });
        const redirectGroups = Twinkle.tag.redirectList.map((group) => {
          return {
            key: group.key,
            items: group.value.map((item) => {
              return {
                tag: item.tag,
                label: "{{".concat(item.tag, "}}：").concat(item.description),
                subgroup: item.subgroup
              };
            })
          };
        });
        let customGroups;
        switch (Twinkle.tag.modeEn) {
          case "article":
            customGroups = Twinkle.getPref("customTagList").length ? [{
              key: window.wgULS("自定义模板", "自訂模板"),
              items: Twinkle.getPref("customTagList").map((el) => {
                return {
                  tag: el.value,
                  label: el.label,
                  subgroup: el.subgroup
                };
              })
            }] : [];
            break;
          case "file":
            customGroups = Twinkle.getPref("customFileTagList").length ? [{
              key: window.wgULS("自定义模板", "自訂模板"),
              items: Twinkle.getPref("customFileTagList").map((el) => {
                return {
                  tag: el.value,
                  label: el.label,
                  subgroup: el.subgroup
                };
              })
            }] : [];
            break;
          default:
            customGroups = Twinkle.getPref("customRedirectTagList").length ? [{
              key: window.wgULS("自定义模板", "自訂模板"),
              items: Twinkle.getPref("customRedirectTagList").map((el) => {
                return {
                  tag: el.value,
                  label: el.label,
                  subgroup: el.subgroup
                };
              })
            }] : [];
            break;
        }
        let title;
        switch (Twinkle.tag.modeEn) {
          case "article":
            title = window.wgULS("条目维护标记", "條目維護標記");
            break;
          case "file":
            title = window.wgULS("文件维护标记", "檔案維護標記");
            break;
          default:
            title = window.wgULS("重定向标记", "重新導向標記");
            break;
        }
        const app = (0, import_vue46.createApp)({
          render: () => {
            return (0, import_vue46.h)(TwTagDialog_default2, {
              mode: Twinkle.tag.modeEn,
              title,
              canRemove: Twinkle.tag.canRemove,
              isMainspace: mw.config.get("wgNamespaceNumber") === 0,
              initialSortOrder: Twinkle.getPref("tagArticleSortOrder") === "alpha" ? "alpha" : "cat",
              initialGroup: Twinkle.getPref("groupByDefault"),
              showPatrol: !!document.querySelector(".patrollink"),
              initialPatrol: Twinkle.getPref("markTaggedPagesAsPatrolled"),
              articleGroups,
              alphaTags,
              alreadyPresentTags: alreadyPresent,
              flatDescriptions: Object.fromEntries(Object.entries(Twinkle.tag.article.flatObject).map(([tag, info]) => {
                return [tag, info.description];
              })),
              fileGroups,
              redirectGroups,
              customGroups,
              footerLinks: [{
                text: window.wgULS("标记设置", "標記設定"),
                href: mw.util.getUrl("H:TW/PREF#tag")
              }, {
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#tag")
              }],
              onSubmit: (params, statusContainer, restore) => {
                Twinkle.tag.callback.evaluate(params, statusContainer, restore);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
        if (Twinkle.tag.modeEn === "article") {
          Twinkle.tag.alreadyPresentTags = [];
          if (Twinkle.tag.canRemove) {
            $body.find(".mw-parser-output").children().each((_i, e) => {
              if (e.tagName === "H2") {
                return false;
              }
              if (e.className.indexOf("box-") === 0) {
                if (e.classList[0] === "box-问题条目") {
                  $(e).find(".ambox").each((_index, element) => {
                    if (element.classList[0].indexOf("box-") === 0) {
                      const boxTag = element.classList[0].slice("box-".length).replace(/_/g, " ");
                      Twinkle.tag.alreadyPresentTags[Twinkle.tag.alreadyPresentTags.length] = boxTag;
                    }
                  });
                  return true;
                }
                const tag = e.classList[0].slice("box-".length).replace(/_/g, " ");
                Twinkle.tag.alreadyPresentTags[Twinkle.tag.alreadyPresentTags.length] = tag;
              }
            });
            if ($body.find(".box-Uncategorized").length) {
              Twinkle.tag.alreadyPresentTags[Twinkle.tag.alreadyPresentTags.length] = "Uncategorized";
            }
            if ($body.find(".box-Improve_categories").length) {
              Twinkle.tag.alreadyPresentTags[Twinkle.tag.alreadyPresentTags.length] = "Improve categories";
            }
          }
          alreadyPresent.splice(0, alreadyPresent.length, ...Twinkle.tag.alreadyPresentTags);
        }
      };
      Twinkle.tag.article = {};
      Twinkle.tag.article.tagList = [{
        key: window.wgULS("清理和维护模板", "清理和維護模板"),
        value: [{
          key: window.wgULS("常规清理", "常規清理"),
          value: [{
            tag: "Cleanup",
            description: window.wgULS("可能需要进行清理，以符合有兽档案馆的质量标准", "可能需要進行清理，以符合有獸檔案館的質量標準")
          }, {
            tag: "Cleanup rewrite",
            description: window.wgULS("不符合有兽档案馆的质量标准，需要完全重写", "不符合有獸檔案館的質量標準，需要完全重寫")
          }, {
            tag: "Cleanup-jargon",
            description: window.wgULS("包含过多行话或专业术语，可能需要简化或提出进一步解释", "包含過多行話或專業術語，可能需要簡化或提出進一步解釋")
          }, {
            tag: "Copy edit",
            description: window.wgULS("需要编修，以确保文法、用词、语气、格式、标点等使用恰当", "需要編修，以確保文法、用詞、語氣、格式、標點等使用恰當")
          }]
        }, {
          key: window.wgULS("可能多余的内容", "可能多餘的內容"),
          value: [{
            tag: "Copypaste",
            description: window.wgULS("内容可能是从某个来源处拷贝后粘贴", "內容可能是從某個來源處拷貝後貼上")
          }, {
            tag: "External links",
            description: window.wgULS("使用外部链接的方式可能不符合有兽档案馆的条例", "使用外部連結的方式可能不符合有獸檔案館的條例")
          }, {
            tag: "Non-free",
            description: window.wgULS("可能过多或不当地使用了受著作权保护的文字、图像或多媒体文件", "可能過多或不當地使用了受版權保護的文字、圖像或多媒體檔案")
          }]
        }, {
          key: window.wgULS("结构和导言", "結構和導言"),
          value: [{
            tag: "Lead too long",
            description: window.wgULS("导言部分也许过于冗长", "導言部分也許過於冗長")
          }, {
            tag: "Lead too short",
            description: window.wgULS("导言部分也许不足以概括其内容", "導言部分也許不足以概括其內容")
          }, {
            tag: "Very long",
            description: window.wgULS("可能过于冗长", "可能過於冗長")
          }]
        }, {
          key: window.wgULS("虚构作品相关清理", "虛構作品相關清理"),
          value: [{
            tag: "In-universe",
            description: window.wgULS("使用小说故事内的观点描述一个虚构事物", "使用小說故事內的觀點描述一個虛構事物")
          }, {
            tag: "Long plot",
            description: window.wgULS("可能包含过于详细的剧情摘要", "可能包含過於詳細的劇情摘要")
          }]
        }]
      }, {
        key: window.wgULS("常规条目问题", "常規條目問題"),
        value: [{
          key: "重要性和知名度",
          value: [{
            tag: "Notability",
            description: window.wgULS("可能不符合通用关注度指引", "可能不符合通用關注度指引"),
            excludeMI: true
          }, {
            tag: "Notability Unreferenced",
            description: window.wgULS("可能具备关注度，但需要来源加以彰显", "可能具備關注度，但需要來源加以彰顯")
          }]
        }, {
          key: window.wgULS("写作风格", "寫作風格"),
          value: [{
            tag: "Advert",
            description: window.wgULS("类似广告或宣传性内容", "類似廣告或宣傳性內容")
          }, {
            tag: "Fanpov",
            description: window.wgULS("类似爱好者网页", "類似愛好者網頁")
          }, {
            tag: "How-to",
            description: window.wgULS("包含指南或教学内容", "包含指南或教學內容")
          }, {
            tag: "Inappropriate person",
            description: window.wgULS("使用不适当的第一人称和第二人称", "使用不適當的第一人稱和第二人稱")
          }, {
            tag: "Newsrelease",
            description: window.wgULS("阅读起来像是新闻稿及包含过度的宣传性语调", "閱讀起來像是新聞稿及包含過度的宣傳性語調")
          }, {
            tag: "Prose",
            description: window.wgULS("使用了日期或时间列表式记述，需要改写为连贯的叙述性文字", "使用了日期或時間列表式記述，需要改寫為連貫的敘述性文字")
          }, {
            tag: "Review",
            description: window.wgULS("阅读起来类似评论，需要清理", "閱讀起來類似評論，需要清理")
          }, {
            tag: "Tone",
            description: window.wgULS("语调或风格可能不适合百科全书的写作方式", "語調或風格可能不適合百科全書的寫作方式")
          }]
        }, {
          key: window.wgULS("内容", "內容"),
          value: [
            {
              tag: "Missing information",
              description: "缺少必要的信息"
            },
            // these three have a subgroup with several options
            {
              tag: "Substub",
              description: window.wgULS("过于短小", "過於短小"),
              excludeMI: true
            },
            {
              tag: "Unencyclopedic",
              description: window.wgULS("可能不适合写入百科全书", "可能不適合寫入百科全書")
            }
          ]
        }, {
          key: window.wgULS("信息和细节", "資訊和細節"),
          value: [{
            tag: "Expert needed",
            description: window.wgULS("需要精通或熟悉本主题的专业人士（专家）参与及协助编辑", "需要精通或熟悉本主題的專業人士（專家）參與及協助編輯")
          }, {
            tag: "Overly detailed",
            description: window.wgULS("包含太多过度细节内容", "包含太多過度細節內容")
          }, {
            tag: "Trivia",
            description: window.wgULS("应避免有陈列杂项、琐碎资料的部分", "應避免有陳列雜項、瑣碎資料的部分")
          }]
        }, {
          key: window.wgULS("时间性", "時間性"),
          value: [{
            tag: "Current",
            description: window.wgULS("记述新闻动态", "記述新聞動態"),
            excludeMI: true
          }, {
            tag: "Update",
            description: window.wgULS("当前条目或章节需要更新", "當前條目或章節需要更新")
          }]
        }, {
          key: window.wgULS("客观性和事实准确性", "客觀性和事實準確性"),
          value: [{
            tag: "Autobiography",
            description: window.wgULS("类似一篇自传，或内容主要由条目描述的当事人或组织撰写、编辑", "類似一篇自傳，或內容主要由條目描述的當事人或組織撰寫、編輯")
          }, {
            tag: "COI",
            description: window.wgULS("主要贡献者与本条目所宣扬的内容可能存在利益冲突", "主要貢獻者與本條目所宣揚的內容可能存在利益衝突")
          }, {
            tag: "Disputed",
            description: window.wgULS("内容疑欠准确，有待查证", "內容疑欠準確，有待查證")
          }, {
            tag: "Globalize",
            description: window.wgULS("仅具有一部分地区的信息或观点", "僅具有一部分地區的資訊或觀點")
          }, {
            tag: "Hoax",
            description: window.wgULS("真实性被质疑", "真實性被質疑")
          }, {
            tag: "POV",
            description: window.wgULS("客观性有争议。内容、语调可能带有明显的个人观点或地方色彩", "客觀性有爭議。內容、語調可能帶有明顯的個人觀點或地方色彩")
          }, {
            tag: "Self-contradictory",
            description: window.wgULS("内容自相矛盾", "內容自相矛盾")
          }, {
            tag: "Weasel",
            description: window.wgULS("语义模棱两可而损及其客观性或准确性", "語意模棱兩可而損及其客觀性或準確性")
          }]
        }, {
          key: window.wgULS("可供查证和来源", "可供查證和來源"),
          value: [{
            tag: "BLPdispute",
            description: window.wgULS("可能违反了有兽档案馆关于生者传记的条例", "可能違反了有獸檔案館關於生者傳記的條例")
          }, {
            tag: "BLPsources",
            description: window.wgULS("生者传记需要补充更多可供查证的来源", "生者傳記需要補充更多可供查證的來源")
          }, {
            tag: "BLP unsourced",
            description: window.wgULS("生者传记没有列出任何参考或来源", "生者傳記沒有列出任何參考或來源")
          }, {
            tag: "Citecheck",
            description: window.wgULS("可能包含不适用或被曲解的引用资料，部分内容的准确性无法被证实", "可能包含不適用或被曲解的引用資料，部分內容的準確性無法被證實")
          }, {
            tag: "More footnotes needed",
            description: window.wgULS("因为文内引用不足，部分字句的来源仍然不明", "因為文內引用不足，部分字句的來源仍然不明")
          }, {
            tag: "No footnotes",
            description: window.wgULS("因为没有内文引用而来源仍然不明", "因為沒有內文引用而來源仍然不明")
          }, {
            tag: "Onesource",
            description: window.wgULS("极大或完全地依赖于某个单一的来源", "極大或完全地依賴於某個單一的來源")
          }, {
            tag: "Original research",
            description: window.wgULS("可能包含原创研究或未查证内容", "可能包含原創研究或未查證內容")
          }, {
            tag: "Primarysources",
            description: window.wgULS("依赖第一手来源", "依賴第一手來源")
          }, {
            tag: "Refimprove",
            description: window.wgULS("需要补充更多来源", "需要補充更多來源")
          }, {
            tag: "Unreferenced",
            description: window.wgULS("没有列出任何参考或来源", "沒有列出任何參考或來源")
          }]
        }]
      }, {
        key: window.wgULS("具体内容问题", "具體內容問題"),
        value: [{
          key: window.wgULS("语言", "語言"),
          value: [{
            tag: "NotMandarin",
            description: window.wgULS("包含过多不是现代标准汉语的内容", "包含過多不是現代標準漢語的內容"),
            excludeMI: true
          }, {
            tag: "Rough translation",
            description: window.wgULS("翻译品质不佳", "翻譯品質不佳")
          }]
        }, {
          key: window.wgULS("链接", "連結"),
          value: [{
            tag: "Dead end",
            description: window.wgULS("需要加上内部链接以构筑百科全书的链接网络", "需要加上內部連結以構築百科全書的連結網絡")
          }, {
            tag: "Orphan",
            description: window.wgULS("没有或只有很少链入页面", "沒有或只有很少連入頁面")
          }, {
            tag: "Overlinked",
            description: window.wgULS("含有过多、重复、或不必要的内部链接", "含有過多、重複、或不必要的內部連結")
          }, {
            tag: "Underlinked",
            description: window.wgULS("需要更多内部链接以构筑百科全书的链接网络", "需要更多內部連結以構築百科全書的連結網絡")
          }]
        }, {
          key: window.wgULS("参考技术", "參考技術"),
          value: [{
            tag: "Citation style",
            description: window.wgULS("引用需要进行清理", "引用需要進行清理")
          }]
        }, {
          key: window.wgULS("分类", "分類"),
          value: [{
            tag: "Improve categories",
            description: window.wgULS("需要更多页面分类", "需要更多頁面分類"),
            excludeMI: true
          }, {
            tag: "Uncategorized",
            description: window.wgULS("缺少页面分类", "缺少頁面分類"),
            excludeMI: true
          }]
        }]
      }, {
        key: window.wgULS("合并、拆分、移动", "合併、拆分、移動"),
        value: [{
          tag: "Merge from",
          description: window.wgULS("建议将页面并入此页面", "建議將頁面併入此頁面"),
          excludeMI: true
        }, {
          tag: "Merge to",
          description: window.wgULS("建议将此页面并入页面", "建議將此頁面併入頁面"),
          excludeMI: true
        }, {
          tag: "Merge",
          description: window.wgULS("建议此页面与页面合并", "建議此頁面與頁面合併"),
          excludeMI: true
        }, {
          tag: "Requested move",
          description: window.wgULS("建议将此页面移动到新名称", "建議將此頁面移動到新名稱"),
          excludeMI: true
        }, {
          tag: "Split",
          description: window.wgULS("建议将此页面分割为多个页面", "建議將此頁面分割為多個頁面"),
          excludeMI: true
        }]
      }];
      Twinkle.tag.redirectList = [{
        key: "常用模板",
        value: [{
          tag: window.wgULS("合并重定向", "合併重定向"),
          description: window.wgULS("保持页面题名至相应主条目，令页面内容在合并后仍能保存其编辑历史", "保持頁面題名至相應主條目，令頁面內容在合併後仍能儲存其編輯歷史")
        }, {
          tag: window.wgULS("简繁重定向", "簡繁重定向"),
          description: window.wgULS("引导简体至繁体，或繁体至简体", "引導簡體至繁體，或繁體至簡體")
        }, {
          tag: window.wgULS("关注度重定向", "關注度重定向"),
          description: window.wgULS("缺乏关注度的子主题向有关注度的母主题的重定向", "缺乏關注度的子主題向有關注度的母主題的重定向")
        }, {
          tag: "模板重定向",
          description: window.wgULS("指向模板的重定向页面", "指向模板的重定向頁面")
        }, {
          tag: window.wgULS("别名重定向", "別名重定向"),
          description: window.wgULS("标题的其他名称、笔名、绰号、同义字等", "標題的其他名稱、筆名、綽號、同義字等")
        }, {
          tag: window.wgULS("译名重定向", "譯名重定向"),
          description: window.wgULS("人物、作品等各项事物的其他翻译名称", "人物、作品等各項事物的其他翻譯名稱")
        }, {
          tag: window.wgULS("缩写重定向", "縮寫重定向"),
          description: window.wgULS("标题缩写", "標題縮寫")
        }, {
          tag: window.wgULS("拼写重定向", "拼寫重定向"),
          description: window.wgULS("标题的其他不同拼写", "標題的其他不同拼寫")
        }, {
          tag: window.wgULS("错字重定向", "錯字重定向"),
          description: window.wgULS("纠正标题的常见错误拼写或误植", "糾正標題的常見錯誤拼寫或誤植")
        }, {
          tag: window.wgULS("旧名重定向", "舊名重定向"),
          description: window.wgULS("将事物早前的名称引导至更改后的主题", "將事物早前的名稱引導至更改後的主題")
        }, {
          tag: "全名重定向",
          description: window.wgULS("标题的完整或更完整名称", "標題的完整或更完整名稱")
        }, {
          tag: "短名重定向",
          description: window.wgULS("完整标题名称或人物全名的部分、不完整的名称或简称", "完整標題名稱或人物全名的部分、不完整的名稱或簡稱")
        }, {
          tag: "姓氏重定向",
          description: "人物姓氏"
        }, {
          tag: "名字重定向",
          description: "人物人名"
        }, {
          tag: "本名重定向",
          description: "人物本名"
        }, {
          tag: "非中文重定向",
          description: window.wgULS("非中文标题", "非中文標題"),
          subgroup: [{
            name: "altLangFrom",
            type: "input",
            label: "本重新導向的語言（可選）",
            tooltip: "輸入重新導向名稱所使用語言的ISO 639代碼，例如en代表英語，代碼可參見 Template:ISO_639_name"
          }]
        }, {
          tag: "日文重定向",
          description: window.wgULS("日语名称", "日語名稱")
        }]
      }, {
        key: "偶用模板",
        value: [{
          tag: "角色重定向",
          description: window.wgULS("电视剧、电影、书籍等作品的角色", "電視劇、電影、書籍等作品的角色")
        }, {
          tag: window.wgULS("章节重定向", "章節重定向"),
          description: window.wgULS("导向至较高密度组织的页面", "導向至較高密度組織的頁面")
        }, {
          tag: "列表重定向",
          description: window.wgULS("导向至低密度的列表", "導向至低密度的列表")
        }, {
          tag: "可能性重定向",
          description: window.wgULS("导向至当前提供内容更为详尽的目标页面", "導向至當前提供內容更為詳盡的目標頁面")
        }, {
          tag: window.wgULS("关联字重定向", "關聯字重定向"),
          description: window.wgULS("标题名称关联字", "標題名稱關聯字")
        }, {
          tag: window.wgULS("条目请求重定向", "條目請求重定向"),
          description: window.wgULS("需要独立条目的页面", "需要獨立條目的頁面"),
          subgroup: [{
            name: "reqArticleLang",
            type: "input",
            label: "外語語言代碼：",
            tooltip: "使用ISO 639代碼，可參見 Template:ISO_639_name"
          }, {
            name: "reqArticleTitle",
            type: "input",
            label: "外語頁面名稱：",
            size: 60
          }]
        }, {
          tag: window.wgULS("快捷方式重定向", "捷徑重定向"),
          description: window.wgULS("有兽档案馆快捷方式", "有獸檔案館快捷方式")
        }]
      }, {
        key: window.wgULS("鲜用模板", "鮮用模板"),
        value: [{
          tag: window.wgULS("词组重定向", "詞組重定向"),
          description: window.wgULS("将词组/词组/成语指向切题的条目及恰当章节", "將詞組/詞組/成語指向切題的條目及恰當章節")
        }, {
          tag: window.wgULS("消歧义页重定向", "消歧義頁重定向"),
          description: window.wgULS("指向消歧义页", "指向消歧義頁")
        }, {
          tag: "域名重定向",
          description: window.wgULS("域名", "網域名稱")
        }, {
          tag: "年代重定向",
          description: window.wgULS("于年份条目导向至年代条目", "於年份條目導向至年代條目")
        }, {
          tag: window.wgULS("用户框模板重定向", "用戶框模板重定向"),
          description: window.wgULS("用户框模板", "用戶框模板")
        }, {
          tag: "重定向模板用重定向",
          description: window.wgULS("导向至重定向模板", "導向至重定向模板")
        }, {
          tag: "EXIF重定向",
          description: window.wgULS("JPEG图像文件包含EXIF信息", "JPEG圖檔包含EXIF資訊")
        }]
      }];
      Twinkle.tag.fileList = [{
        key: window.wgULS("著作权和来源问题标签", "著作權和來源問題標籤"),
        value: [{
          label: "{{Non-free reduce}}：".concat(window.wgULS("非低分辨率的合理使用图像（或过长的音频剪辑等）", "非低解析度的合理使用圖像（或過長的音頻剪輯等）")),
          value: "Non-free reduce"
        }]
      }, {
        key: window.wgULS("清理标签", "清理標籤"),
        value: [{
          label: "{{Watermark}}：".concat(window.wgULS("图像包含了水印", "圖像包含了浮水印")),
          value: "Watermark"
        }, {
          label: "{{Rename media}}：".concat(window.wgULS("文件应该根据文件名称指引被重命名", "檔案應該根據檔案名稱指引被重新命名")),
          value: "Rename media",
          subgroup: [{
            type: "input",
            name: "renamemediaNewname",
            label: window.wgULS("新名称：", "新名稱："),
            tooltip: window.wgULS("输入图像的新名称（可选）", "輸入圖像的新名稱（可選）")
          }, {
            type: "input",
            name: "renamemediaReason",
            label: "原因：",
            tooltip: window.wgULS("输入重命名的原因（可选）", "輸入重新命名的原因（可選）")
          }]
        }, {
          label: "{{Should be SVG}}：".concat(window.wgULS("PNG、GIF、JPEG文件应该重制成矢量图形", "PNG、GIF、JPEG檔案應該重製成向量圖形")),
          value: "Should be SVG"
        }]
      }, {
        key: window.wgULS("文件取代标签", "檔案取代標籤"),
        value: [{
          label: "{{Obsolete}}：".concat(window.wgULS("有新版本可用的过时文件", "有新版本可用的過時檔案")),
          value: "Obsolete"
        }, {
          label: "{{Vector version available}}：".concat(window.wgULS("有矢量图形可用的非矢量图形文件", "有向量圖形可用的非向量圖形檔案")),
          value: "Vector version available"
        }],
        buildFilename: true
      }];
      Twinkle.tag.callbacks = {
        article: (pageobj) => {
          let pageText = pageobj.getPageText().replace(/\{\{\s*([Nn]ew unreviewed article|[Uu]nreviewed|[Uu]serspace draft)\s*(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}\s*/g, "");
          const params = pageobj.getCallbackParameters();
          const postRemoval = () => {
            if (params.tagsToRemove.length) {
              pageText = pageText.replace(/\{\{(multiple ?issues|article ?issues|mi|ai|issues|多個問題|多个问题|問題條目|问题条目|數個問題|数个问题)\s*\|\s*\}\}\n?/im, "");
              pageText = pageText.replace(/\{\{(?:multiple ?issues|article ?issues|mi|ai|issues|多個問題|多个问题|問題條目|问题条目|數個問題|数个问题)\s*\|\s*(\{\{(?:\{\{[^{}]*\}\}|[^{}])+\}\})\s*\}\}/im, "$1");
            }
            const makeSentence = (array) => {
              if (array.length < 3) {
                return array.join("和");
              }
              const last = array.pop();
              return "".concat(array.join("、"), "和").concat(last);
            };
            const makeTemplateLink = (tag) => {
              let text = "{{[[";
              if (tag.includes("|")) {
                tag = tag.slice(0, tag.indexOf("|"));
              }
              text += tag.includes(":") ? tag : "Template:".concat(tag, "|").concat(tag);
              return "".concat(text, "]]}}");
            };
            let summaryText;
            const addedTags = params.tags.map(makeTemplateLink);
            const removedTags = params.tagsToRemove.map(makeTemplateLink);
            if (addedTags.length) {
              summaryText = "加入".concat(makeSentence(addedTags));
              summaryText += removedTags.length ? "並移除".concat(makeSentence(removedTags)) : "";
            } else {
              summaryText = "移除".concat(makeSentence(removedTags));
            }
            summaryText += window.wgULS("标记", "標記");
            if (params.reason) {
              summaryText += "：".concat(params.reason);
            }
            if (summaryText.length > 499) {
              summaryText = summaryText.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, "$1");
            }
            pageobj.setPageText(pageText);
            pageobj.setEditSummary(summaryText);
            pageobj.setChangeTags(Twinkle.changeTags);
            pageobj.setWatchlist(Twinkle.getPref("watchTaggedPages"));
            pageobj.setMinorEdit(Twinkle.getPref("markTaggedPagesAsMinor"));
            pageobj.setCreateOption("nocreate");
            pageobj.save(() => {
              if (params.mergeReason) {
                const talkpage = new Morebits.wiki.page("Talk:".concat(params.discussArticle), window.wgULS("将理由贴进讨论页", "將理由貼進討論頁"));
                talkpage.setNewSectionText("".concat(params.mergeReason.trim(), " ~~").concat("~~"));
                talkpage.setNewSectionTitle("请求与[[".concat(params.nonDiscussArticle, "]]合并"));
                talkpage.setChangeTags(Twinkle.changeTags);
                talkpage.setWatchlist(Twinkle.getPref("watchMergeDiscussions"));
                talkpage.setCreateOption("recreate");
                talkpage.newSection();
              }
              if (params.mergeTagOther) {
                let otherTagName = "Merge";
                if (params.mergeTag === "Merge from") {
                  otherTagName = "Merge to";
                } else if (params.mergeTag === "Merge to") {
                  otherTagName = "Merge from";
                }
                const newParams = {
                  tags: [otherTagName],
                  tagsToRemove: [],
                  tagsToRemain: [],
                  mergeTarget: Morebits.pageNameNorm,
                  discussArticle: params.discussArticle,
                  talkDiscussionTitle: params.talkDiscussionTitle,
                  talkDiscussionTitleLinked: params.talkDiscussionTitleLinked
                };
                const otherpage = new Morebits.wiki.page(params.mergeTarget, "".concat(window.wgULS("标记其他页面（", "標記其他頁面（") + params.mergeTarget, "）"));
                otherpage.setCallbackParameters(newParams);
                otherpage.load(Twinkle.tag.callbacks.article);
              }
              if (params.moveReason) {
                let moveTalkpageText = "\n\n{{".concat("subst:", "RM|1=".concat(params.moveReason.trim()));
                if (params.moveTarget) {
                  moveTalkpageText += "|2=".concat(params.moveTarget);
                }
                moveTalkpageText += "}}";
                const moveTalkpage = new Morebits.wiki.page("Talk:".concat(params.discussArticle), window.wgULS("将理由贴进讨论页", "將理由貼進討論頁"));
                moveTalkpage.setAppendText(moveTalkpageText);
                moveTalkpage.setEditSummary(window.wgULS("请求移动", "請求移動") + (params.moveTarget ? "至[[".concat(params.moveTarget, "]]") : ""));
                moveTalkpage.setChangeTags(Twinkle.changeTags);
                moveTalkpage.setCreateOption("recreate");
                moveTalkpage.append();
              }
            });
            if (params.patrol) {
              pageobj.patrol();
            }
          };
          const removeTags = () => {
            if (params.tagsToRemove.length === 0) {
              postRemoval();
              return;
            }
            Morebits.status.info(window.wgULS("信息", "資訊"), window.wgULS("移除取消选择的已存在标记", "移除取消選擇的已存在標記"));
            const getRedirectsFor = [];
            var _iterator40 = _createForOfIteratorHelper(params.tagsToRemove), _step40;
            try {
              for (_iterator40.s(); !(_step40 = _iterator40.n()).done; ) {
                const tag = _step40.value;
                const tag_re = new RegExp("\\{\\{".concat(Morebits.pageNameRegex(tag), "\\s*(\\|[^}]+)?\\}\\}\\n?"));
                if (tag_re.test(pageText)) {
                  pageText = pageText.replace(tag_re, "");
                } else {
                  getRedirectsFor[getRedirectsFor.length] = "Template:".concat(tag);
                }
              }
            } catch (err) {
              _iterator40.e(err);
            } finally {
              _iterator40.f();
            }
            if (!getRedirectsFor.length) {
              postRemoval();
              return;
            }
            const api2 = new Morebits.wiki.api(window.wgULS("获取模板重定向", "取得模板重新導向"), {
              action: "query",
              prop: "linkshere",
              titles: getRedirectsFor.join("|"),
              redirects: 1,
              lhnamespace: "10",
              lhshow: "redirect",
              lhlimit: "max"
              // 500 is max for normal users, 5000 for bots and sysops
            }, (apiobj) => {
              $(apiobj.responseXML).find("page").each((_idx, page) => {
                let removed = false;
                $(page).find("lh").each((_index, element) => {
                  const tag = $(element).attr("title").slice(9);
                  const tag_re = new RegExp("\\{\\{".concat(Morebits.pageNameRegex(tag), "\\s*(\\|(?:\\{\\{[^{}]*\\}\\}|[^{}])*)?\\}\\}\\n?"));
                  if (tag_re.test(pageText)) {
                    pageText = pageText.replace(tag_re, "");
                    removed = true;
                    return false;
                  }
                });
                if (!removed) {
                  Morebits.status.warn(window.wgULS("信息", "資訊"), window.wgULS("无法在页面上找到{{", "無法在頁面上找到{{") + $(page).attr("title").slice(9) + window.wgULS("}}……跳过", "}}……跳過"));
                }
              });
              postRemoval();
            });
            api2.post();
          };
          if (!params.tags.length) {
            removeTags();
            return;
          }
          let tagRe;
          let tagText = "";
          let tags = [];
          const groupableTags = [];
          const groupableExistingTags = [];
          const addTag = (tagName) => {
            let currentTag = "";
            if (tagName === "Uncategorized" || tagName === "Improve categories") {
              pageText += "\n\n{{".concat(tagName, "|time={{").concat("subst:", "#time:c}}}}");
            } else {
              currentTag += "{{".concat(tagName);
              switch (tagName) {
                case "Expert needed":
                  currentTag += "|subject=".concat(params.expert);
                  if (params.expert2) {
                    currentTag += "|subject2=".concat(params.expert2);
                  }
                  if (params.expert3) {
                    currentTag += "|subject3=".concat(params.expert3);
                  }
                  break;
                case "Merge":
                case "Merge to":
                case "Merge from":
                  if (params.mergeTarget) {
                    params.mergeTarget = Morebits.string.toUpperCaseFirstChar(params.mergeTarget.replace(/_/g, " "));
                    currentTag += "|".concat(params.mergeTarget);
                    if (mw.config.get("wgNamespaceNumber") === 0 && (params.mergeReason || params.discussArticle)) {
                      if (!params.discussArticle) {
                        params.discussArticle = tagName === "Merge to" ? params.mergeTarget : mw.config.get("wgTitle");
                        params.nonDiscussArticle = tagName === "Merge to" ? mw.config.get("wgTitle") : params.mergeTarget;
                        params.talkDiscussionTitle = window.wgULS("请求与", "請求與") + params.nonDiscussArticle + window.wgULS("合并", "合併");
                      }
                      currentTag += "|discuss=Talk:".concat(params.discussArticle, "#").concat(params.talkDiscussionTitle);
                    }
                  }
                  break;
                case "Missing information":
                  currentTag += "|1=".concat(params.missingInformation);
                  break;
                case "Notability":
                  if (params.notability !== "none") {
                    currentTag += "|3=".concat(params.notability);
                  }
                  break;
                case "Requested move":
                  if (params.moveTarget) {
                    params.moveTarget = Morebits.string.toUpperCaseFirstChar(params.moveTarget.replace(/_/g, " "));
                    params.discussArticle = mw.config.get("wgTitle");
                    currentTag += "|".concat(params.moveTarget);
                  }
                  break;
                case "Split":
                  if (params.target1) {
                    currentTag += "|1=".concat(params.target1);
                  }
                  if (params.target2) {
                    currentTag += "|2=".concat(params.target2);
                  }
                  if (params.target3) {
                    currentTag += "|3=".concat(params.target3);
                  }
                  break;
                case "Cleanup":
                  if (params.cleanupReason) {
                    currentTag += "|reason=".concat(params.cleanupReason);
                  }
                  break;
                default:
                  break;
              }
              currentTag += "|time={{".concat("subst:", "#time:c}}}}\n");
              tagText += currentTag;
            }
          };
          const addUngroupedTags = () => {
            for (var _i7 = 0, _tags = tags; _i7 < _tags.length; _i7++) {
              const tag = _tags[_i7];
              addTag(tag);
            }
            const ysarchives_page = new Morebits.wikitext.page(pageText);
            const templatesAfter = (
              // Protection templates
              // CSD
              // AfD
              "".concat(Twinkle.hatnoteRegex, "pp|pp-.*?|(?:Delete|Db-reason|D|Deletebecause|Db|速删|速刪|Speedy|SD|快删|快刪|CSD)|[rsaiftcmv]fd|vfd-(?:b|q|s|source|v|wikt)|(?:移动到维基|移動到維基)(?:教科书|教科書|语录|語錄|文库|文庫|导游|導遊|词典|詞典)")
            );
            pageText = ysarchives_page.insertAfterTemplates(tagText, templatesAfter).getText();
            removeTags();
          };
          var _iterator41 = _createForOfIteratorHelper(params.tags), _step41;
          try {
            for (_iterator41.s(); !(_step41 = _iterator41.n()).done; ) {
              const tag = _step41.value;
              tagRe = new RegExp("\\{\\{".concat(tag, "(\\||\\}\\})"), "im");
              if (Twinkle.tag.canRemove || !tagRe.exec(pageText)) {
                if (tag === "Notability" && (mw.config.get("wgNamespaceNumber") === 0 || confirm(window.wgULS("该页面不是条目，您仍要提报到关注度提报吗？", "該頁面不是條目，您仍要提報到關注度提報嗎？")))) {
                  const ysarchives_page = new Morebits.wiki.page("LIB_talk:存废讨论/关注度提报", window.wgULS("加入关注度记录项", "加入關注度記錄項"));
                  ysarchives_page.setFollowRedirect(true);
                  ysarchives_page.setCallbackParameters(params);
                  ysarchives_page.load(Twinkle.tag.callbacks.notabilityList);
                }
                if (Twinkle.tag.article.flatObject[tag] && !Twinkle.tag.article.flatObject[tag].excludeMI) {
                  groupableTags[groupableTags.length] = tag;
                } else {
                  tags[tags.length] = tag;
                }
              } else if (tag === "Merge from") {
                tags[tags.length] = tag;
              } else {
                Morebits.status.warn(window.wgULS("信息", "資訊"), window.wgULS("在页面上找到{{", "在頁面上找到{{") + tag + window.wgULS("}}……跳过", "}}……跳過"));
                if (["Merge", "Merge to"].includes(tag)) {
                  params.mergeTarget = null;
                  params.mergeReason = null;
                  params.mergeTagOther = null;
                }
              }
            }
          } catch (err) {
            _iterator41.e(err);
          } finally {
            _iterator41.f();
          }
          var _iterator42 = _createForOfIteratorHelper(params.tagsToRemain), _step42;
          try {
            for (_iterator42.s(); !(_step42 = _iterator42.n()).done; ) {
              const tag = _step42.value;
              if (Twinkle.tag.article.flatObject[tag] && !Twinkle.tag.article.flatObject[tag].excludeMI) {
                groupableExistingTags[groupableExistingTags.length] = tag;
              }
            }
          } catch (err) {
            _iterator42.e(err);
          } finally {
            _iterator42.f();
          }
          const miTest = /\{\{(multiple ?issues|article ?issues|mi|ai|issues|多個問題|多个问题|問題條目|问题条目|數個問題|数个问题)\s*\|[^}]+\{/im.exec(pageText);
          if (miTest && groupableTags.length > 0) {
            Morebits.status.info(window.wgULS("信息", "資訊"), window.wgULS("加入支持的标记入已存在的{{multiple issues}}", "加入支援的標記入已存在的{{multiple issues}}"));
            tagText = "";
            var _iterator43 = _createForOfIteratorHelper(groupableTags), _step43;
            try {
              for (_iterator43.s(); !(_step43 = _iterator43.n()).done; ) {
                const tag = _step43.value;
                addTag(tag);
              }
            } catch (err) {
              _iterator43.e(err);
            } finally {
              _iterator43.f();
            }
            const miRegex = new RegExp("(\\{\\{\\s*".concat(miTest[1], "\\s*(?:\\|(?:\\{\\{[^{}]*\\}\\}|[^{}])*)?)\\}\\}\\s*"), "im");
            pageText = pageText.replace(miRegex, "$1".concat(tagText, "}}\n"));
            tagText = "";
            addUngroupedTags();
          } else if (params.group && !miTest && groupableExistingTags.length + groupableTags.length >= 2) {
            Morebits.status.info(window.wgULS("信息", "資訊"), window.wgULS("加入支持的标记入{{multiple issues}}", "加入支援的標記入{{multiple issues}}"));
            tagText += "{{Multiple issues|\n";
            const addNewTagsToMI = () => {
              var _iterator44 = _createForOfIteratorHelper(groupableTags), _step44;
              try {
                for (_iterator44.s(); !(_step44 = _iterator44.n()).done; ) {
                  const tag = _step44.value;
                  addTag(tag);
                }
              } catch (err) {
                _iterator44.e(err);
              } finally {
                _iterator44.f();
              }
              tagText += "}}\n";
              addUngroupedTags();
            };
            const getRedirectsFor = [];
            var _iterator45 = _createForOfIteratorHelper(groupableExistingTags), _step45;
            try {
              for (_iterator45.s(); !(_step45 = _iterator45.n()).done; ) {
                const tag = _step45.value;
                const tag_re = new RegExp("(\\{\\{".concat(Morebits.pageNameRegex(tag), "\\s*(\\|[^}]+)?\\}\\}\\n?)"));
                if (tag_re.test(pageText)) {
                  tagText += tag_re.exec(pageText)[1];
                  pageText = pageText.replace(tag_re, "");
                } else {
                  getRedirectsFor[getRedirectsFor.length] = "Template:".concat(tag);
                }
              }
            } catch (err) {
              _iterator45.e(err);
            } finally {
              _iterator45.f();
            }
            if (!getRedirectsFor.length) {
              addNewTagsToMI();
              return;
            }
            const api2 = new Morebits.wiki.api(window.wgULS("获取模板重定向", "取得模板重新導向"), {
              action: "query",
              prop: "linkshere",
              titles: getRedirectsFor.join("|"),
              redirects: 1,
              lhnamespace: "10",
              lhshow: "redirect",
              lhlimit: "max"
              // 500 is max for normal users, 5000 for bots and sysops
            }, (apiobj) => {
              $(apiobj.responseXML).find("page").each((_idx, page) => {
                let found = false;
                $(page).find("lh").each((_index, element) => {
                  const tag = $(element).attr("title").slice(9);
                  const tag_re = new RegExp("(\\{\\{".concat(Morebits.pageNameRegex(tag), "\\s*(\\|[^}]*)?\\}\\}\\n?)"));
                  if (tag_re.test(pageText)) {
                    tagText += tag_re.exec(pageText)[1];
                    pageText = pageText.replace(tag_re, "");
                    found = true;
                    return false;
                  }
                });
                if (!found) {
                  Morebits.status.warn(window.wgULS("信息", "資訊"), window.wgULS("无法在页面上找到{{", "無法在頁面上找到{{") + $(page).attr("title").slice(9) + window.wgULS("}}……跳过", "}}……跳過"));
                }
              });
              addNewTagsToMI();
            });
            api2.post();
          } else {
            tags = [...tags, ...groupableTags];
            addUngroupedTags();
          }
        },
        notabilityList: (pageobj) => {
          pageobj.setAppendText("\n{{".concat("subst:", "Fameitem|title=".concat(Morebits.pageNameNorm, "}}")));
          pageobj.setEditSummary("加入[[".concat(Morebits.pageNameNorm, "]]"));
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setCreateOption("recreate");
          pageobj.append();
        },
        redirect: (pageobj) => {
          const params = pageobj.getCallbackParameters();
          let pageText = pageobj.getPageText();
          let tagRe;
          let tagText = "";
          let summaryText = "加入";
          const tags = [];
          let i;
          for (i = 0; i < params.tags.length; i++) {
            tagRe = new RegExp("(\\{\\{".concat(params.tags[i], "(\\||\\}\\}))"), "im");
            if (tagRe.exec(pageText)) {
              Morebits.status.warn(window.wgULS("信息", "資訊"), window.wgULS("在重定向上找到{{", "在重新導向上找到{{") + params.tags[i] + window.wgULS("}}……跳过", "}}……跳過"));
            } else {
              tags[tags.length] = params.tags[i];
            }
          }
          const addTag = (tagName, tagIndex) => {
            tagText += "\n{{".concat(tagName);
            if (tagName === "非中文重定向") {
              if (params.altLangFrom) {
                tagText += "|1=".concat(params.altLangFrom);
              }
            } else if ((tagName === "条目请求重定向" || tagName === "條目請求重定向") && params.reqArticleLang && params.reqArticleTitle) {
              tagText += "|1=".concat(params.reqArticleLang);
              tagText += "|2=".concat(params.reqArticleTitle);
            }
            tagText += "}}";
            if (tagIndex > 0) {
              if (tagIndex === tags.length - 1) {
                summaryText += "和";
              } else if (tagIndex < tags.length - 1) {
                summaryText += "、";
              }
            }
            summaryText += "{{[[:".concat(tagName.includes(":") ? tagName : "Template:".concat(tagName, "|").concat(tagName), "]]}}");
          };
          if (!tags.length) {
            Morebits.status.warn(window.wgULS("信息", "資訊"), window.wgULS("没有标签可供标记", "沒有標籤可供標記"));
          }
          tags.sort();
          for (var _i8 = 0, _tags2 = tags; _i8 < _tags2.length; _i8++) {
            const tag = _tags2[_i8];
            addTag(tag);
          }
          if (pageText.match(/{{(?:redr|this is a redirect|r(?:edirect)?(?:.?cat.*)?[ _]?sh)/i)) {
            const oldTags = pageText.match(/(\s*{{[A-Za-z\s]+\|(?:\s*1=)?)((?:[^|{}]|{{[^}]+}})+)(}})\s*/i);
            pageText = pageText.replace(oldTags[0], oldTags[1] + tagText + oldTags[2] + oldTags[3]);
          } else {
            const pageTags = pageText.match(/\s*{{.+?重定向.*?}}/gim);
            let oldPageTags = "";
            if (pageTags) {
              var _iterator46 = _createForOfIteratorHelper(pageTags), _step46;
              try {
                for (_iterator46.s(); !(_step46 = _iterator46.n()).done; ) {
                  let pageTag = _step46.value;
                  const pageRe = new RegExp(Morebits.string.escapeRegExp(pageTag), "img");
                  pageText = pageText.replace(pageRe, "");
                  pageTag = pageTag.trim();
                  oldPageTags += "\n".concat(pageTag);
                }
              } catch (err) {
                _iterator46.e(err);
              } finally {
                _iterator46.f();
              }
            }
            pageText += "\n{{Redirect category shell|".concat(tagText).concat(oldPageTags, "\n}}");
          }
          summaryText += (tags.length > 0 ? window.wgULS("标记", "標記") : "{{Redirect category shell}}") + window.wgULS("到重定向", "到重新導向");
          if (summaryText.length > 499) {
            summaryText = summaryText.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, "$1");
          }
          pageobj.setPageText(pageText);
          pageobj.setEditSummary(summaryText);
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setWatchlist(Twinkle.getPref("watchTaggedPages"));
          pageobj.setMinorEdit(Twinkle.getPref("markTaggedPagesAsMinor"));
          pageobj.setCreateOption("nocreate");
          pageobj.save();
          if (params.patrol) {
            pageobj.patrol();
          }
        },
        file: (pageobj) => {
          let text = pageobj.getPageText();
          const params = pageobj.getCallbackParameters();
          let summary = "加入";
          if (params.tags.length) {
            let tagtext = "";
            let currentTag;
            var _iterator47 = _createForOfIteratorHelper(params.tags), _step47;
            try {
              for (_iterator47.s(); !(_step47 = _iterator47.n()).done; ) {
                const tag = _step47.value;
                if (["Keep local", "Now YsArchives Share", "Do not move to YsArchives Share"].includes(tag)) {
                  text = text.replace(/{{(mtc|(copy |move )?to ?share|move to ysarchives share|copy to ysarchives share)[^}]*}}/gi, "");
                }
                if (tag === "Vector version available") {
                  text = text.replace(/\{\{((convert to |convertto|should be |shouldbe|to)?svg|badpng|vectorize)[^}]*\}\}/gi, "");
                }
                currentTag = tag;
                switch (tag) {
                  case "Now Commons":
                    currentTag = "subst:".concat(currentTag);
                    if (params.nowcommonsName !== "") {
                      currentTag += "|1=".concat(params.nowcommonsName);
                    }
                    break;
                  case "Keep local":
                    if (params.keeplocalName !== "") {
                      currentTag += "|1=".concat(params.keeplocalName);
                    }
                    if (params.keeplocalReason !== "") {
                      currentTag += "|reason=".concat(params.keeplocalReason);
                    }
                    break;
                  case "Rename media":
                    if (params.renamemediaNewname !== "") {
                      currentTag += "|1=".concat(params.renamemediaNewname);
                    }
                    if (params.renamemediaReason !== "") {
                      currentTag += "|2=".concat(params.renamemediaReason);
                    }
                    break;
                  case "Vector version available":
                  /* falls through */
                  case "Obsolete":
                    currentTag += "|1=".concat(params["".concat(tag.replace(/ /g, "_"), "File")]);
                    break;
                  case "Do not move to Commons":
                    currentTag += "|reason=".concat(params.DoNotMoveToCommons_reason);
                    break;
                  case "Copy to Wikimedia Commons":
                    currentTag += "|human=".concat(mw.config.get("wgUserName"));
                    break;
                  default:
                    break;
                }
                currentTag = "{{".concat(currentTag, "}}\n");
                tagtext += currentTag;
                summary += "{{".concat(tag, "}}、");
              }
            } catch (err) {
              _iterator47.e(err);
            } finally {
              _iterator47.f();
            }
            if (!tagtext) {
              pageobj.getStatusElement().warn(window.wgULS("用户取消操作，没什么要做的", "使用者取消操作，沒什麼要做的"));
              return;
            }
            text = tagtext + text;
          }
          pageobj.setPageText(text);
          pageobj.setEditSummary(summary.slice(0, Math.max(0, summary.length - 1)));
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setWatchlist(Twinkle.getPref("watchTaggedPages"));
          pageobj.setMinorEdit(Twinkle.getPref("markTaggedPagesAsMinor"));
          pageobj.setCreateOption("nocreate");
          pageobj.save();
          if (params.patrol) {
            pageobj.patrol();
          }
        }
      };
      Twinkle.tag.callback.evaluate = (params, statusContainer, restore) => {
        const checkIncompatible = (conflicts, extra) => {
          const count = conflicts.reduce((sum, tag) => {
            return sum += params.tags.includes(tag);
          }, 0);
          if (count > 1) {
            let message = "".concat(window.wgULS("请在以下标签中择一使用", "請在以下標籤中擇一使用"), "：{{").concat(conflicts.join("}}、{{"), "}}。");
            message += extra || "";
            void mw.notify(message, {
              type: "warn",
              tag: "friendlytag"
            });
            return true;
          }
        };
        const checkParameter = (tag, parameter, description = "理由") => {
          var _params$parameter;
          if (params.tags.includes(tag) && ((_params$parameter = params[parameter]) !== null && _params$parameter !== void 0 ? _params$parameter : "").trim() === "") {
            void mw.notify("".concat(window.wgULS("您必须指定", "您必須指定"), "{{").concat(tag, "}}的").concat(description, "。"), {
              type: "warn",
              tag: "friendlytag"
            });
            return true;
          }
        };
        switch (Twinkle.tag.modeEn) {
          case "article":
            params.tagsToRemain = params.existingTags || [];
            if (params.tags.includes("Merge") || params.tags.includes("Merge from") || params.tags.includes("Merge to")) {
              if (checkIncompatible(["Merge", "Merge from", "Merge to"], window.wgULS("若需要多次合并，请使用{{Merge}}并用管道符分隔条目名（但在这种情形中Twinkle不能自动标记其他条目）。", "若需要多次合併，請使用{{Merge}}並用管道符分隔條目名（但在這種情形中Twinkle不能自動標記其他條目）。"))) {
                if (restore) {
                  restore();
                }
                return;
              }
              if (!params.mergeTarget) {
                void mw.notify(window.wgULS("请指定使用于merge模板中的另一个页面标题。", "請指定使用於merge模板中的另一個頁面標題。"), {
                  type: "warn",
                  tag: "friendlytag"
                });
                if (restore) {
                  restore();
                }
                return;
              }
              if ((params.mergeTagOther || params.mergeReason) && params.mergeTarget.includes("|")) {
                void mw.notify(window.wgULS("当前还不支持在一次合并中标记多个条目，与开启关于多个条目的讨论。请不要勾选“标记其他条目”并清空“理由”框后再提交。", "目前還不支援在一次合併中標記多個條目，與開啟關於多個條目的討論。請不要勾選「標記其他條目」並清空「理由」框後再提交。"), {
                  type: "warn",
                  tag: "friendlytag"
                });
                if (restore) {
                  restore();
                }
                return;
              }
            }
            if (checkParameter("Missing information", "missingInformation", window.wgULS("缺少的内容", "缺少的內容"))) {
              if (restore) {
                restore();
              }
              return;
            }
            if (checkParameter("Expert needed", "expert", window.wgULS("专家领域", "專家領域"))) {
              if (restore) {
                restore();
              }
              return;
            }
            break;
          case "file":
            if (checkParameter("Obsolete", "ObsoleteFile", window.wgULS("替换的文件名称", "替換的檔案名稱")) || checkParameter("Vector version available", "Vector_version_availableFile", window.wgULS("替换的文件名称", "替換的檔案名稱"))) {
              if (restore) {
                restore();
              }
              return;
            }
            if (checkParameter("Do not move to Commons", "DoNotMoveToCommons_reason")) {
              if (restore) {
                restore();
              }
              return;
            }
            break;
          case "redirect":
            break;
          default:
            void mw.notify("Twinkle.tag：未知模式 ".concat(Twinkle.tag.mode), {
              type: "warn",
              tag: "friendlytag"
            });
            break;
        }
        if (params.tags.length === 0 && (Twinkle.tag.modeEn !== "article" || params.tagsToRemove.length === 0)) {
          void mw.notify(window.wgULS("必须选择至少一个标记！", "必須選擇至少一個標記！"), {
            type: "warn",
            tag: "friendlytag"
          });
          if (restore) {
            restore();
          }
          return;
        }
        Morebits.status.init(statusContainer);
        Morebits.wiki.actionCompleted.redirect = Morebits.pageNameNorm;
        Morebits.wiki.actionCompleted.notice = window.wgULS("标记完成，将在几秒内刷新页面", "標記完成，將在幾秒內重新整理頁面");
        if (Twinkle.tag.modeEn === "redirect") {
          Morebits.wiki.actionCompleted.followRedirect = false;
        }
        const ysarchives_page = new Morebits.wiki.page(Morebits.pageNameNorm, window.wgULS("正在标记", "正在標記") + Twinkle.tag.mode);
        ysarchives_page.setCallbackParameters(params);
        ysarchives_page.load(Twinkle.tag.callbacks[Twinkle.tag.modeEn]);
      };
      Twinkle.addInitCallback(Twinkle.tag, "tag");
    })();
  }
});
var import_vue47;
var import_codex13;
var import_vue48;
var TwStubDialog_default;
var init_TwStubDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwStubDialog.vue?type=script"() {
    import_vue47 = require("vue");
    import_codex13 = require("@wikimedia/codex");
    import_vue48 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwStubDialog_default = /* @__PURE__ */ (0, import_vue47.defineComponent)({
      __name: "TwStubDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        initialSortOrder: {
          type: String,
          required: true
        },
        showPatrol: {
          type: Boolean,
          required: true
        },
        initialPatrol: {
          type: Boolean,
          required: true
        },
        customTags: {
          type: Array,
          required: true
        },
        catGroups: {
          type: Array,
          required: true
        },
        alphaTags: {
          type: Array,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue48.ref)(true);
        const sortOrder = (0, import_vue48.ref)(props.initialSortOrder);
        const selectedTags = (0, import_vue48.ref)([]);
        const patrol = (0, import_vue48.ref)(props.initialPatrol);
        const submitting = (0, import_vue48.ref)(false);
        const statusRef = (0, import_vue48.ref)(null);
        const sortOrderItems = [{
          value: "cat",
          label: uls("按类型", "按類別")
        }, {
          value: "alpha",
          label: "按字母"
        }];
        const displayGroups = (0, import_vue48.computed)(() => {
          const groups = [];
          if (props.customTags.length > 0) {
            groups.push({
              header: uls("自定义模板", "自訂模板"),
              subgroups: [{
                items: props.customTags
              }]
            });
          }
          if (sortOrder.value === "cat") {
            groups.push(...props.catGroups);
          } else {
            groups.push({
              header: "",
              subgroups: [{
                items: props.alphaTags
              }]
            });
          }
          return groups;
        });
        const onTagToggle = (value, modelValue) => {
          if (Array.isArray(modelValue)) {
            selectedTags.value = modelValue.filter((item) => typeof item === "string");
          } else if (modelValue) {
            selectedTags.value = [...selectedTags.value, value];
          } else {
            selectedTags.value = selectedTags.value.filter((item) => item !== value);
          }
        };
        const primaryAction = (0, import_vue48.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS1, _statusRef$value1;
          if (submitting.value) {
            return;
          }
          if (selectedTags.value.length === 0) {
            void mw.notify("必须选择至少一个标记！", {
              type: "warn",
              tag: "twinklestub"
            });
            return;
          }
          submitting.value = true;
          emit("submit", {
            patrol: patrol.value,
            tags: [...selectedTags.value]
          }, (_statusRef$value$getS1 = (_statusRef$value1 = statusRef.value) === null || _statusRef$value1 === void 0 ? void 0 : _statusRef$value1.getStatusRoot()) !== null && _statusRef$value$getS1 !== void 0 ? _statusRef$value$getS1 : null);
        };
        (0, import_vue48.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          sortOrder,
          selectedTags,
          patrol,
          submitting,
          statusRef,
          sortOrderItems,
          displayGroups,
          onTagToggle,
          primaryAction,
          submit,
          get CdxCheckbox() {
            return import_codex13.CdxCheckbox;
          },
          get CdxField() {
            return import_codex13.CdxField;
          },
          get CdxSelect() {
            return import_codex13.CdxSelect;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwStubDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwStubDialog.vue?type=style&index=0"() {
  }
});
function render13(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue49.openBlock)(), (0, import_vue49.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[2] || (_cache[2] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue49.withCtx)(() => [$props.showPatrol ? ((0, import_vue49.openBlock)(), (0, import_vue49.createBlock)($setup["CdxCheckbox"], {
      key: 0,
      modelValue: $setup.patrol,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.patrol = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue49.withCtx)(() => [(0, import_vue49.createTextVNode)(
        (0, import_vue49.toDisplayString)($setup.uls("标记页面为已巡查", "標記頁面為已巡查")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"])) : (0, import_vue49.createCommentVNode)("v-if", true), (0, import_vue49.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue49.withCtx)(() => [(0, import_vue49.createTextVNode)(
        (0, import_vue49.toDisplayString)($setup.uls("查看列表：", "檢視列表：")),
        1
        /* TEXT */
      )]),
      default: (0, import_vue49.withCtx)(() => [(0, import_vue49.createVNode)($setup["CdxSelect"], {
        selected: $setup.sortOrder,
        "onUpdate:selected": _cache[1] || (_cache[1] = ($event) => $setup.sortOrder = $event),
        "menu-items": $setup.sortOrderItems,
        disabled: $setup.submitting
      }, null, 8, ["selected", "disabled"])]),
      _: 1
      /* STABLE */
    }), ((0, import_vue49.openBlock)(true), (0, import_vue49.createElementBlock)(
      import_vue49.Fragment,
      null,
      (0, import_vue49.renderList)($setup.displayGroups, (group, groupIndex) => {
        return (0, import_vue49.openBlock)(), (0, import_vue49.createElementBlock)("div", {
          key: "".concat(group.header, "-").concat(groupIndex)
        }, [group.header ? ((0, import_vue49.openBlock)(), (0, import_vue49.createElementBlock)(
          "h5",
          _hoisted_110,
          (0, import_vue49.toDisplayString)(group.header),
          1
          /* TEXT */
        )) : (0, import_vue49.createCommentVNode)("v-if", true), ((0, import_vue49.openBlock)(true), (0, import_vue49.createElementBlock)(
          import_vue49.Fragment,
          null,
          (0, import_vue49.renderList)(group.subgroups, (subgroup, subgroupIndex) => {
            var _subgroup$title;
            return (0, import_vue49.openBlock)(), (0, import_vue49.createElementBlock)("div", {
              key: "".concat((_subgroup$title = subgroup.title) !== null && _subgroup$title !== void 0 ? _subgroup$title : "", "-").concat(subgroupIndex)
            }, [subgroup.title ? ((0, import_vue49.openBlock)(), (0, import_vue49.createElementBlock)(
              "b",
              _hoisted_210,
              (0, import_vue49.toDisplayString)(subgroup.title),
              1
              /* TEXT */
            )) : (0, import_vue49.createCommentVNode)("v-if", true), ((0, import_vue49.openBlock)(true), (0, import_vue49.createElementBlock)(
              import_vue49.Fragment,
              null,
              (0, import_vue49.renderList)(subgroup.items, (item) => {
                return (0, import_vue49.openBlock)(), (0, import_vue49.createBlock)($setup["CdxCheckbox"], {
                  key: item.value,
                  "model-value": $setup.selectedTags,
                  "input-value": item.value,
                  name: "twinkle-stub-tags",
                  disabled: $setup.submitting,
                  "onUpdate:modelValue": ($event) => $setup.onTagToggle(item.value, $event)
                }, {
                  default: (0, import_vue49.withCtx)(() => [(0, import_vue49.createTextVNode)(
                    (0, import_vue49.toDisplayString)(item.label) + " ",
                    1
                    /* TEXT */
                  ), (0, import_vue49.createElementVNode)("a", {
                    href: item.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    class: "tw-stub-template-link"
                  }, " › ", 8, _hoisted_38)]),
                  _: 2
                  /* DYNAMIC */
                }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))]);
      }),
      128
      /* KEYED_FRAGMENT */
    )), (0, import_vue49.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue49;
var _hoisted_110;
var _hoisted_210;
var _hoisted_38;
var init_TwStubDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwStubDialog.vue?type=template"() {
    import_vue49 = require("vue");
    _hoisted_110 = {
      key: 0,
      class: "tw-stub-group-header"
    };
    _hoisted_210 = {
      key: 0
    };
    _hoisted_38 = ["href"];
  }
});
//! src/Twinkle/modules/ui/TwStubDialog.vue
var TwStubDialog_default2;
var init_TwStubDialog4 = __esm({
  "src/Twinkle/modules/ui/TwStubDialog.vue"() {
    init_TwStubDialog();
    init_TwStubDialog2();
    init_TwStubDialog3();
    TwStubDialog_default.render = render13;
    TwStubDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwStubDialog.vue";
    TwStubDialog_default.__scopeId = "data-v-ffa9486f";
    TwStubDialog_default2 = TwStubDialog_default;
  }
});
//! src/Twinkle/modules/twinklestub.js
var twinklestub_exports = {};
var import_vue50;
var import_ext_gadget2;
var init_twinklestub = __esm({
  "src/Twinkle/modules/twinklestub.js"() {
    "use strict";
    import_vue50 = require("vue");
    init_TwStubDialog4();
    import_ext_gadget2 = require("ext.gadget.Util");
    /*! Twinkle.js - twinklestub.js */
    (function twinklestub() {
      Twinkle.stub = () => {
        if (Morebits.isPageRedirect()) {
        } else if ([0, 302].includes(mw.config.get("wgNamespaceNumber")) && mw.config.get("wgCurRevisionId") || Morebits.pageNameNorm === Twinkle.getPref("sandboxPage")) {
          Twinkle.stub.mode = "条目";
          Twinkle.addPortletLink(Twinkle.stub.callback, "小作品", "friendly-tag", "标记小作品");
        }
      };
      Twinkle.stub.callback = () => {
        if (Morebits.isPageRedirect()) {
        } else if ((mw.config.get("wgNamespaceNumber") === 0 || mw.config.get("wgNamespaceNumber") === 302) && mw.config.get("wgCurRevisionId") || Morebits.pageNameNorm === Twinkle.getPref("sandboxPage")) {
          Twinkle.stub.mode = window.wgULS("条目", "條目");
          Twinkle.addPortletLink(Twinkle.stub.callback, "小作品", "friendly-tag", window.wgULS("标记小作品", "標記小作品"));
        }
      };
      Twinkle.stub.callback = () => {
        const root = document.createElement("div");
        document.body.append(root);
        const tagUrl = (tag) => {
          return mw.util.getUrl("Template:".concat(Morebits.string.toUpperCaseFirstChar(tag)));
        };
        const makeItems = (tags) => {
          return tags.map((tag) => {
            return {
              value: tag,
              label: "{{".concat(tag, "}}: ").concat(Twinkle.stub.article.tags[tag]),
              url: tagUrl(tag)
            };
          });
        };
        const customTags = Twinkle.getPref("customStubList").map((item) => {
          return {
            value: item.value,
            label: item.label,
            url: tagUrl(item.value)
          };
        });
        const catGroups = Object.entries(Twinkle.stub.article.tagCategories).map(([title, content]) => {
          return {
            header: Twinkle.stub.article.tagCategoriesHeader[title],
            subgroups: Array.isArray(content) ? [{
              items: makeItems(content)
            }] : Object.entries(content).map(([subtitle, subcontent]) => {
              return {
                title: subtitle,
                items: makeItems(subcontent)
              };
            })
          };
        });
        const alphaTags = makeItems(Object.keys(Twinkle.stub.article.tags));
        const app = (0, import_vue50.createApp)({
          render: () => {
            return (0, import_vue50.h)(TwStubDialog_default2, {
              title: window.wgULS("条目小作品标记", "條目小作品標記"),
              initialSortOrder: Twinkle.getPref("stubArticleSortOrder") === "alpha" ? "alpha" : "cat",
              showPatrol: !!document.querySelector(".patrollink"),
              initialPatrol: Twinkle.getPref("markStubbedPagesAsPatrolled"),
              customTags,
              catGroups,
              alphaTags,
              footerLinks: [{
                text: window.wgULS("小作品说明", "小作品說明"),
                href: mw.util.getUrl("LIB:小作品")
              }, {
                text: window.wgULS("小作品设置", "小作品設定"),
                href: mw.util.getUrl("H:TW/PREF#stub")
              }, {
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#stub")
              }],
              onSubmit: (params, statusContainer) => {
                Twinkle.stub.callback.evaluate(params, statusContainer);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
      };
      Twinkle.stub.article = {};
      Twinkle.stub.article.tags = {
        "actor-stub": "演员",
        "asia-stub": "亚洲",
        "bio-stub": "人物",
        "biology-stub": "生物学",
        "chem-stub": "化学",
        "europe-stub": "欧洲",
        "expand list": "未完成列表",
        "food-stub": "食物",
        "france-geo-stub": "法国地理",
        "geo-stub": "地理位置",
        "hist-stub": "历史或历史学",
        "JP-stub": "日本",
        "lit-stub": "文学",
        "math-stub": "数学",
        "med-stub": "医学",
        "mil-stub": "军事",
        "movie-stub": "电影",
        "music-stub": "音乐",
        "physics-stub": "物理学",
        "politic-stub": "政治",
        "religion-stub": "宗教",
        "science-stub": "科学",
        "sport-stub": "体育",
        stub: "通用小作品",
        "switzerland-stub": "瑞士",
        "tech-stub": "科技",
        "transp-stub": "交通",
        "TV-stub": "电视",
        "UK-stub": "英国",
        "US-bio-stub": "美国人物",
        "US-geo-stub": "美国地理",
        "US-stub": "美国",
        "weather-stub": "天气和特别的天气事件"
      };
      Twinkle.stub.article.tagCategoriesHeader = {
        general: "通用模板",
        geo: "国家和地理",
        others: "杂项",
        bio: "人物",
        science: "科学",
        sport: "体育",
        tech: "技术",
        art: "艺术"
      };
      Twinkle.stub.article.tagCategories = {
        general: ["stub", "expand list"],
        geo: ["asia-stub", "europe-stub", "france-geo-stub", "geo-stub", "JP-stub", "switzerland-stub", "UK-stub", "US-bio-stub", "US-geo-stub", "US-stub"],
        others: ["food-stub", "hist-stub", "mil-stub", "politic-stub", "religion-stub", "transp-stub"],
        bio: ["actor-stub", "bio-stub", "US-bio-stub"],
        science: ["biology-stub", "chem-stub", "math-stub", "med-stub", "physics-stub", "science-stub", "weather-stub"],
        sport: ["sport-stub"],
        tech: ["tech-stub"],
        art: ["actor-stub", "lit-stub", "movie-stub", "music-stub", "TV-stub"]
      };
      Twinkle.stub.callbacks = {
        main: (pageobj) => {
          const params = pageobj.getCallbackParameters();
          let tagRe;
          let summaryText = "加入";
          let tags = [];
          const groupableTags = [];
          let i;
          let pageText = pageobj.getPageText();
          for (i = 0; i < params.tags.length; i++) {
            tagRe = new RegExp("(\\{\\{".concat(params.tags[i], "(\\||\\}\\}))"), "im");
            if (tagRe.exec(pageText)) {
              Morebits.status.info(window.wgULS("信息", "資訊"), window.wgULS("在页面上找到{{".concat(params.tags[i], "}}……跳过"), "在頁面上找到{{".concat(params.tags[i], "}}……跳過")));
            } else {
              tags = [...tags, ...(0, import_ext_gadget2.generateArray)(params.tags[i])];
            }
          }
          tags = [...tags, ...groupableTags];
          tags.sort();
          const totalTags = tags.length;
          const addTag = (tagName, tagIndex) => {
            pageText += "\n{{".concat(tagName, "}}");
            if (tagIndex > 0) {
              if (tagIndex === totalTags - 1) {
                summaryText += "和";
              } else if (tagIndex < totalTags - 1) {
                summaryText += "、";
              }
            }
            summaryText += "{{[[";
            summaryText += tagName.includes(":") ? tagName : "Template:".concat(tagName, "|").concat(tagName);
            summaryText += "]]}}";
          };
          for (var _i9 = 0, _tags3 = tags; _i9 < _tags3.length; _i9++) {
            const tag = _tags3[_i9];
            addTag(tag);
          }
          summaryText += window.wgULS("标记到", "標記到") + Twinkle.stub.mode;
          pageobj.setPageText(pageText);
          pageobj.setEditSummary(summaryText);
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setWatchlist(Twinkle.getPref("watchStubbedPages"));
          pageobj.setMinorEdit(Twinkle.getPref("markStubbedPagesAsMinor"));
          pageobj.setCreateOption("nocreate");
          pageobj.save();
          if (params.patrol) {
            pageobj.patrol();
          }
        }
      };
      Twinkle.stub.callback.evaluate = (params, statusContainer) => {
        switch (Twinkle.stub.mode) {
          case "條目":
          case "条目":
            params.group = false;
            break;
          default:
            void mw.notify("Twinkle.stub：未知模式 ".concat(Twinkle.stub.mode), {
              type: "warn",
              tag: "twinklestub"
            });
            break;
        }
        if (!params.tags.length) {
          void mw.notify("必须选择至少一个标记！", {
            type: "warn",
            tag: "twinklestub"
          });
          return;
        }
        Morebits.status.init(statusContainer);
        Morebits.wiki.actionCompleted.redirect = mw.config.get("wgPageName");
        Morebits.wiki.actionCompleted.notice = window.wgULS("标记完成，将在几秒内刷新页面", "標記完成，將在幾秒內重新整理頁面");
        if (Twinkle.stub.mode === "重定向") {
          Morebits.wiki.actionCompleted.followRedirect = false;
        }
        const ysarchives_page = new Morebits.wiki.page(mw.config.get("wgPageName"), window.wgULS("正在标记", "正在標記") + Twinkle.stub.mode);
        ysarchives_page.setCallbackParameters(params);
        switch (Twinkle.stub.mode) {
          case "條目":
          case "条目":
          /* falls through */
          case "重定向":
            ysarchives_page.load(Twinkle.stub.callbacks.main);
            return;
          case "文件":
          case "檔案":
            ysarchives_page.load(Twinkle.stub.callbacks.file);
            break;
          default:
            void mw.notify("Twinkle.stub：未知模式 ".concat(Twinkle.stub.mode), {
              type: "warn",
              tag: "twinklestub"
            });
            break;
        }
      };
      Twinkle.addInitCallback(Twinkle.stub, "stub");
    })();
  }
});
//! src/Twinkle/modules/twinklediff.js
var twinklediff_exports = {};
var init_twinklediff = __esm({
  "src/Twinkle/modules/twinklediff.js"() {
    "use strict";
    /*! Twinkle.js - twinklediff.js */
    (function twinklediff() {
      Twinkle.diff = () => {
        if (mw.config.get("wgNamespaceNumber") < 0 || !mw.config.get("wgArticleId")) {
          return;
        }
        Twinkle.addPortletLink(mw.util.getUrl(mw.config.get("wgPageName"), {
          diff: "cur",
          oldid: "prev"
        }), window.wgULS("最后", "最後"), "tw-lastdiff", window.wgULS("显示最后修改", "顯示最後修改"));
        if (mw.config.get("wgDiffNewId")) {
          Twinkle.addPortletLink(() => {
            Twinkle.diff.evaluate(false);
          }, "自上", "tw-since", window.wgULS("显示与上一修订版本间的差异", "顯示與上一修訂版本間的差異"));
          Twinkle.addPortletLink(() => {
            Twinkle.diff.evaluate(true);
          }, "自我", "tw-sincemine", window.wgULS("显示与我做出的修订版本的差异", "顯示與我做出的修訂版本的差異"));
          Twinkle.addPortletLink(mw.util.getUrl(mw.config.get("wgPageName"), {
            diff: "cur",
            oldid: mw.config.get("wgDiffNewId")
          }), window.wgULS("当前", "目前"), "tw-curdiff", window.wgULS("显示与当前版本间的差异", "顯示與目前版本間的差異"));
        }
      };
      Twinkle.diff.evaluate = (me) => {
        let user;
        if (me) {
          user = mw.config.get("wgUserName");
        } else {
          const node = document.querySelector("#mw-diff-ntitle2");
          if (!node) {
            return;
          }
          user = $(node).find("a").first().text();
        }
        const query = {
          prop: "revisions",
          action: "query",
          titles: mw.config.get("wgPageName"),
          rvlimit: 1,
          rvprop: ["ids", "user"],
          rvstartid: mw.config.get("wgCurRevisionId") - 1,
          rvuser: user
        };
        Morebits.status.init(document.querySelector("#mw-content-text"));
        const ysarchives_api = new Morebits.wiki.api(window.wgULS("抓取最初贡献者信息", "抓取最初貢獻者資訊"), query, Twinkle.diff.callbacks.main);
        ysarchives_api.params = {
          user
        };
        ysarchives_api.post();
      };
      Twinkle.diff.callbacks = {
        main: (self) => {
          const xmlDoc = self.responseXML;
          const revid = $(xmlDoc).find("rev").attr("revid");
          if (!revid) {
            self.statelem.error(window.wgULS("未找到合适的早期版本，或 ", "未找到合適的早期版本，或 ") + self.params.user + window.wgULS(" 是唯一贡献者。取消。", " 是唯一貢獻者。取消。"));
            return;
          }
          location = mw.util.getUrl(mw.config.get("wgPageName"), {
            diff: mw.config.get("wgCurRevisionId"),
            oldid: revid
          });
        }
      };
      Twinkle.addInitCallback(Twinkle.diff, "diff");
    })();
  }
});
//! src/Twinkle/modules/ui/useShiftClick.ts
var useShiftClick;
var init_useShiftClick = __esm({
  "src/Twinkle/modules/ui/useShiftClick.ts"() {
    "use strict";
    useShiftClick = () => {
      let lastCheckbox = null;
      const onShiftClick = (event) => {
        const target = event.target;
        const thisCb = target.closest('input[type="checkbox"]');
        if (!thisCb) {
          return;
        }
        if (event.shiftKey && lastCheckbox !== null) {
          const container = event.currentTarget;
          const cbs = [...container.querySelectorAll('input[type="checkbox"]')];
          const index = cbs.indexOf(thisCb);
          const lastIndex = cbs.indexOf(lastCheckbox);
          if (index !== -1 && lastIndex !== -1) {
            const endState = thisCb.checked;
            let start;
            let finish;
            if (index < lastIndex) {
              start = index + 1;
              finish = lastIndex;
            } else {
              start = lastIndex;
              finish = index - 1;
            }
            for (let i = start; i <= finish; i++) {
              const checkbox = cbs[i];
              if (checkbox && checkbox.checked !== endState) {
                checkbox.click();
              }
            }
          }
        }
        lastCheckbox = thisCb;
      };
      return {
        onShiftClick
      };
    };
  }
});
var import_vue51;
var import_codex14;
var import_vue52;
var TwUnlinkDialog_default;
var init_TwUnlinkDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwUnlinkDialog.vue?type=script"() {
    import_vue51 = require("vue");
    import_codex14 = require("@wikimedia/codex");
    import_vue52 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    init_useShiftClick();
    TwUnlinkDialog_default = /* @__PURE__ */ (0, import_vue51.defineComponent)({
      __name: "TwUnlinkDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        fileSpace: {
          type: Boolean,
          required: true
        },
        presetReason: {
          type: String,
          required: true
        },
        docHtml: {
          type: String,
          required: true
        },
        list: {
          type: Object,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue52.ref)(true);
        const reason = (0, import_vue52.ref)(props.presetReason);
        const selectedBacklinks = (0, import_vue52.ref)([]);
        const selectedImageusage = (0, import_vue52.ref)([]);
        const submitting = (0, import_vue52.ref)(false);
        const statusRef = (0, import_vue52.ref)(null);
        const {
          onShiftClick
        } = useShiftClick();
        (0, import_vue52.watch)(() => props.list.backlinks, (list) => {
          selectedBacklinks.value = [...list];
        });
        (0, import_vue52.watch)(() => props.list.imageusage, (list) => {
          selectedImageusage.value = [...list];
        });
        const pageUrl = (title) => mw.util.getUrl(title);
        const onToggle = (kind, value, modelValue) => {
          const target = kind === "backlinks" ? selectedBacklinks : selectedImageusage;
          if (Array.isArray(modelValue)) {
            target.value = modelValue.filter((item) => typeof item === "string");
          } else if (modelValue) {
            target.value = [...target.value, value];
          } else {
            target.value = target.value.filter((item) => item !== value);
          }
        };
        const selectAll = (kind) => {
          if (kind === "backlinks") {
            selectedBacklinks.value = [...props.list.backlinks];
          } else {
            selectedImageusage.value = [...props.list.imageusage];
          }
        };
        const selectNone = (kind) => {
          if (kind === "backlinks") {
            selectedBacklinks.value = [];
          } else {
            selectedImageusage.value = [];
          }
        };
        const primaryAction = (0, import_vue52.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS10, _statusRef$value10;
          if (submitting.value) {
            return;
          }
          if (!reason.value.trim()) {
            void mw.notify(uls("您必须指定取消链入的理由。", "您必須指定取消連入的理由。"), {
              type: "warn",
              tag: "twinkleunlink"
            });
            return;
          }
          if (selectedBacklinks.value.length === 0 && selectedImageusage.value.length === 0) {
            void mw.notify(uls("您必须至少选择一个要取消链入的页面。", "您必須至少選擇一個要取消連入的頁面。"), {
              type: "warn",
              tag: "twinkleunlink"
            });
            return;
          }
          submitting.value = true;
          emit("submit", {
            reason: reason.value.trim(),
            backlinks: [...selectedBacklinks.value],
            imageusage: [...selectedImageusage.value]
          }, (_statusRef$value$getS10 = (_statusRef$value10 = statusRef.value) === null || _statusRef$value10 === void 0 ? void 0 : _statusRef$value10.getStatusRoot()) !== null && _statusRef$value$getS10 !== void 0 ? _statusRef$value$getS10 : null);
        };
        (0, import_vue52.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          reason,
          selectedBacklinks,
          selectedImageusage,
          submitting,
          statusRef,
          onShiftClick,
          pageUrl,
          onToggle,
          selectAll,
          selectNone,
          primaryAction,
          submit,
          get CdxButton() {
            return import_codex14.CdxButton;
          },
          get CdxCheckbox() {
            return import_codex14.CdxCheckbox;
          },
          get CdxField() {
            return import_codex14.CdxField;
          },
          get CdxTextInput() {
            return import_codex14.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwUnlinkDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwUnlinkDialog.vue?type=style&index=0"() {
  }
});
function render14(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue53.openBlock)(), (0, import_vue53.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[7] || (_cache[7] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue53.withCtx)(() => [(0, import_vue53.createCommentVNode)(" eslint-disable-next-line vue/no-v-html -- docHtml is assembled from localized strings and escaped page names "), (0, import_vue53.createElementVNode)("div", {
      class: "tw-unlink-doc",
      innerHTML: $props.docHtml
    }, null, 8, _hoisted_111), (0, import_vue53.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue53.withCtx)(() => [..._cache[8] || (_cache[8] = [(0, import_vue53.createTextVNode)(
        "理由：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue53.withCtx)(() => [(0, import_vue53.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.reason,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.reason = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), !$props.list.loaded ? ((0, import_vue53.openBlock)(), (0, import_vue53.createElementBlock)(
      "div",
      _hoisted_211,
      (0, import_vue53.toDisplayString)($setup.uls("加载中……", "載入中……")),
      1
      /* TEXT */
    )) : ((0, import_vue53.openBlock)(), (0, import_vue53.createElementBlock)(
      import_vue53.Fragment,
      {
        key: 1
      },
      [$props.fileSpace ? ((0, import_vue53.openBlock)(), (0, import_vue53.createElementBlock)(
        import_vue53.Fragment,
        {
          key: 0
        },
        [(0, import_vue53.createElementVNode)(
          "h5",
          null,
          (0, import_vue53.toDisplayString)($setup.uls("文件使用", "檔案使用")),
          1
          /* TEXT */
        ), $props.list.imageusage.length === 0 ? ((0, import_vue53.openBlock)(), (0, import_vue53.createElementBlock)(
          "div",
          _hoisted_39,
          (0, import_vue53.toDisplayString)($setup.uls("未找到文件使用。", "未找到檔案使用。")),
          1
          /* TEXT */
        )) : ((0, import_vue53.openBlock)(), (0, import_vue53.createElementBlock)(
          import_vue53.Fragment,
          {
            key: 1
          },
          [(0, import_vue53.createElementVNode)(
            "div",
            null,
            (0, import_vue53.toDisplayString)($props.list.namespacesText),
            1
            /* TEXT */
          ), (0, import_vue53.createElementVNode)("div", _hoisted_47, [(0, import_vue53.createVNode)($setup["CdxButton"], {
            disabled: $setup.submitting,
            weight: "quiet",
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.selectAll("imageusage"))
          }, {
            default: (0, import_vue53.withCtx)(() => [(0, import_vue53.createTextVNode)(
              (0, import_vue53.toDisplayString)($setup.uls("全选", "全選")),
              1
              /* TEXT */
            )]),
            _: 1
            /* STABLE */
          }, 8, ["disabled"]), (0, import_vue53.createVNode)($setup["CdxButton"], {
            disabled: $setup.submitting,
            weight: "quiet",
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.selectNone("imageusage"))
          }, {
            default: (0, import_vue53.withCtx)(() => [(0, import_vue53.createTextVNode)(
              (0, import_vue53.toDisplayString)($setup.uls("全不选", "全不選")),
              1
              /* TEXT */
            )]),
            _: 1
            /* STABLE */
          }, 8, ["disabled"])]), (0, import_vue53.createElementVNode)("div", {
            onClick: _cache[3] || (_cache[3] = (...args) => $setup.onShiftClick && $setup.onShiftClick(...args))
          }, [((0, import_vue53.openBlock)(true), (0, import_vue53.createElementBlock)(
            import_vue53.Fragment,
            null,
            (0, import_vue53.renderList)($props.list.imageusage, (title) => {
              return (0, import_vue53.openBlock)(), (0, import_vue53.createBlock)($setup["CdxCheckbox"], {
                key: title,
                "model-value": $setup.selectedImageusage,
                "input-value": title,
                name: "twinkle-unlink-imageusage",
                disabled: $setup.submitting,
                "onUpdate:modelValue": ($event) => $setup.onToggle("imageusage", title, $event)
              }, {
                default: (0, import_vue53.withCtx)(() => [(0, import_vue53.createElementVNode)("a", {
                  href: $setup.pageUrl(title),
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, (0, import_vue53.toDisplayString)(title), 9, _hoisted_54)]),
                _: 2
                /* DYNAMIC */
              }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))])],
          64
          /* STABLE_FRAGMENT */
        ))],
        64
        /* STABLE_FRAGMENT */
      )) : (0, import_vue53.createCommentVNode)("v-if", true), (0, import_vue53.createElementVNode)(
        "h5",
        null,
        (0, import_vue53.toDisplayString)($setup.uls("链入", "連入")),
        1
        /* TEXT */
      ), $props.list.backlinks.length === 0 ? ((0, import_vue53.openBlock)(), (0, import_vue53.createElementBlock)(
        "div",
        _hoisted_64,
        (0, import_vue53.toDisplayString)($setup.uls("未找到链入。", "未找到連入。")),
        1
        /* TEXT */
      )) : ((0, import_vue53.openBlock)(), (0, import_vue53.createElementBlock)(
        import_vue53.Fragment,
        {
          key: 2
        },
        [(0, import_vue53.createElementVNode)(
          "div",
          null,
          (0, import_vue53.toDisplayString)($props.list.namespacesText),
          1
          /* TEXT */
        ), (0, import_vue53.createElementVNode)("div", _hoisted_73, [(0, import_vue53.createVNode)($setup["CdxButton"], {
          disabled: $setup.submitting,
          weight: "quiet",
          onClick: _cache[4] || (_cache[4] = ($event) => $setup.selectAll("backlinks"))
        }, {
          default: (0, import_vue53.withCtx)(() => [(0, import_vue53.createTextVNode)(
            (0, import_vue53.toDisplayString)($setup.uls("全选", "全選")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["disabled"]), (0, import_vue53.createVNode)($setup["CdxButton"], {
          disabled: $setup.submitting,
          weight: "quiet",
          onClick: _cache[5] || (_cache[5] = ($event) => $setup.selectNone("backlinks"))
        }, {
          default: (0, import_vue53.withCtx)(() => [(0, import_vue53.createTextVNode)(
            (0, import_vue53.toDisplayString)($setup.uls("全不选", "全不選")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["disabled"])]), (0, import_vue53.createElementVNode)("div", {
          onClick: _cache[6] || (_cache[6] = (...args) => $setup.onShiftClick && $setup.onShiftClick(...args))
        }, [((0, import_vue53.openBlock)(true), (0, import_vue53.createElementBlock)(
          import_vue53.Fragment,
          null,
          (0, import_vue53.renderList)($props.list.backlinks, (title) => {
            return (0, import_vue53.openBlock)(), (0, import_vue53.createBlock)($setup["CdxCheckbox"], {
              key: title,
              "model-value": $setup.selectedBacklinks,
              "input-value": title,
              name: "twinkle-unlink-backlinks",
              disabled: $setup.submitting,
              "onUpdate:modelValue": ($event) => $setup.onToggle("backlinks", title, $event)
            }, {
              default: (0, import_vue53.withCtx)(() => [(0, import_vue53.createElementVNode)("a", {
                href: $setup.pageUrl(title),
                target: "_blank",
                rel: "noopener noreferrer"
              }, (0, import_vue53.toDisplayString)(title), 9, _hoisted_83)]),
              _: 2
              /* DYNAMIC */
            }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))])],
        64
        /* STABLE_FRAGMENT */
      ))],
      64
      /* STABLE_FRAGMENT */
    )), (0, import_vue53.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue53;
var _hoisted_111;
var _hoisted_211;
var _hoisted_39;
var _hoisted_47;
var _hoisted_54;
var _hoisted_64;
var _hoisted_73;
var _hoisted_83;
var init_TwUnlinkDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwUnlinkDialog.vue?type=template"() {
    import_vue53 = require("vue");
    _hoisted_111 = ["innerHTML"];
    _hoisted_211 = {
      key: 0,
      class: "tw-loading"
    };
    _hoisted_39 = {
      key: 0
    };
    _hoisted_47 = {
      class: "tw-batch-actions"
    };
    _hoisted_54 = ["href"];
    _hoisted_64 = {
      key: 1
    };
    _hoisted_73 = {
      class: "tw-batch-actions"
    };
    _hoisted_83 = ["href"];
  }
});
//! src/Twinkle/modules/ui/TwUnlinkDialog.vue
var TwUnlinkDialog_default2;
var init_TwUnlinkDialog4 = __esm({
  "src/Twinkle/modules/ui/TwUnlinkDialog.vue"() {
    init_TwUnlinkDialog();
    init_TwUnlinkDialog2();
    init_TwUnlinkDialog3();
    TwUnlinkDialog_default.render = render14;
    TwUnlinkDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwUnlinkDialog.vue";
    TwUnlinkDialog_default.__scopeId = "data-v-37ffaf81";
    TwUnlinkDialog_default2 = TwUnlinkDialog_default;
  }
});
//! src/Twinkle/modules/twinkleunlink.js
var twinkleunlink_exports = {};
var import_vue54;
var init_twinkleunlink = __esm({
  "src/Twinkle/modules/twinkleunlink.js"() {
    "use strict";
    import_vue54 = require("vue");
    init_TwUnlinkDialog4();
    /*! Twinkle.js - twinkleunlink.js */
    (function twinkleunlink() {
      Twinkle.unlink = () => {
        if (mw.config.get("wgNamespaceNumber") < 0 || mw.config.get("wgPageName") === Twinkle.getPref("sandboxPage") || !Morebits.userIsSysop) {
          return;
        }
        Twinkle.addPortletLink(Twinkle.unlink.callback, window.wgULS("消链", "消連"), "tw-unlink", window.wgULS("取消到本页的链接", "取消到本頁的連結"));
      };
      Twinkle.unlink.callback = (presetReason) => {
        var _dialogInstance$expos, _dialogInstance$expos2, _dialogInstance$expos3;
        const fileSpace = mw.config.get("wgNamespaceNumber") === 6;
        const root = document.createElement("div");
        document.body.append(root);
        const listData = (0, import_vue54.reactive)({
          backlinks: [],
          imageusage: [],
          namespacesText: "",
          loaded: false
        });
        const escape = mw.html.escape;
        const pageName = Morebits.pageNameNorm;
        const linkPlainAfter = fileSpace ? "<!-- [[".concat(escape(pageName), "]] -->") : escape(pageName);
        const docHtml = "".concat(window.wgULS("这个工具可以取消所有指向该页的链接（“链入”）", "這個工具可以取消所有指向該頁的連結（「連入」）") + (fileSpace ? window.wgULS("，或通过加入<!-- -->注释标记隐藏所有对此文件的使用", "，或透過加入<!-- -->注釋標記隱藏所有對此檔案的使用") : ""), "。例如：<code>[[").concat(fileSpace ? ":" : "").concat(escape(pageName)).concat(escape(window.wgULS("|链接文字]]", "|連結文字]]")), "</code>").concat(window.wgULS("将会变成", "將會變成"), "<code>").concat(window.wgULS("链接文字", "連結文字"), "</code>，<code>[[").concat(escape(pageName), "]]</code>").concat(window.wgULS("将会变成", "將會變成"), "<code>").concat(linkPlainAfter, "</code>，<code>{{").concat(escape(mw.config.get("wgTitle")), "}}</code>").concat(window.wgULS("将会被移除", "將會被移除")).concat(window.wgULS("。请小心使用。", "。請小心使用。"));
        let dialogInstance = null;
        const app = (0, import_vue54.createApp)({
          render: () => {
            return (0, import_vue54.h)(TwUnlinkDialog_default2, {
              ref: (instance) => {
                dialogInstance = instance;
              },
              title: window.wgULS("取消链入", "取消連入") + (fileSpace ? window.wgULS("和模板、文件使用", "和模板、檔案使用") : ""),
              fileSpace,
              presetReason: presetReason || "",
              docHtml,
              list: listData,
              footerLinks: [{
                text: window.wgULS("链入设置", "連入設定"),
                href: mw.util.getUrl("H:TW/PREF#unlink")
              }, {
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#unlink")
              }],
              onSubmit: (params, statusContainer) => {
                Twinkle.unlink.callback.evaluate(params, statusContainer);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
        const statusRoot = (_dialogInstance$expos = dialogInstance === null || dialogInstance === void 0 || (_dialogInstance$expos2 = dialogInstance.exposed) === null || _dialogInstance$expos2 === void 0 || (_dialogInstance$expos3 = _dialogInstance$expos2.getStatusRoot) === null || _dialogInstance$expos3 === void 0 ? void 0 : _dialogInstance$expos3.call(_dialogInstance$expos2)) !== null && _dialogInstance$expos !== void 0 ? _dialogInstance$expos : null;
        if (statusRoot) {
          Morebits.status.init(statusRoot);
        }
        const query = {
          action: "query",
          list: "backlinks",
          bltitle: mw.config.get("wgPageName"),
          bllimit: "max",
          // 500 is max for normal users, 5000 for bots and sysops
          blnamespace: Twinkle.getPref("unlinkNamespaces"),
          rawcontinue: true,
          format: "json"
        };
        if (fileSpace) {
          query.list += "|imageusage";
          query.iutitle = query.bltitle;
          query.iulimit = query.bllimit;
          query.iunamespace = query.blnamespace;
        } else {
          query.blfilterredir = "nonredirects";
        }
        const ysarchives_api = new Morebits.wiki.api(window.wgULS("抓取链入", "抓取連入"), query, Twinkle.unlink.callbacks.display.backlinks);
        ysarchives_api.params = {
          list: listData,
          image: fileSpace
        };
        ysarchives_api.statelem.status(window.wgULS("加载中……", "載入中……"));
        ysarchives_api.post();
      };
      Twinkle.unlink.callback.evaluate = (params, statusContainer) => {
        if (!params.reason) {
          void mw.notify(window.wgULS("您必须指定取消链入的理由。", "您必須指定取消連入的理由。"), {
            type: "warn",
            tag: "twinkleunlink"
          });
          return;
        }
        const pages = Morebits.array.uniq([...params.backlinks, ...params.imageusage]);
        if (!pages.length) {
          void mw.notify(window.wgULS("您必须至少选择一个要取消链入的页面。", "您必須至少選擇一個要取消連入的頁面。"), {
            type: "warn",
            tag: "twinkleunlink"
          });
          return;
        }
        Morebits.status.init(statusContainer);
        const unlinker = new Morebits.batchOperation("取消".concat(params.backlinks.length ? window.wgULS("链入", "連入") + (params.imageusage.length ? window.wgULS("与文件使用", "與檔案使用") : "") : window.wgULS("文件使用", "檔案使用")));
        unlinker.setOption("preserveIndividualStatusLines", true);
        unlinker.setPageList(pages);
        const batchParams = {
          reason: params.reason,
          unlinker
        };
        unlinker.run((pageName) => {
          const ysarchives_page = new Morebits.wiki.page(pageName, window.wgULS("在页面“", "在頁面「") + pageName + window.wgULS("”中取消链入", "」中取消連入"));
          ysarchives_page.setBotEdit(true);
          ysarchives_page.setCallbackParameters({
            doBacklinks: params.backlinks.includes(pageName),
            doImageusage: params.imageusage.includes(pageName),
            ...batchParams
          });
          ysarchives_page.load(Twinkle.unlink.callbacks.unlinkBacklinks);
        });
      };
      Twinkle.unlink.callbacks = {
        display: {
          backlinks: (apiobj) => {
            var _response$query$backl;
            const response = apiobj.getResponse();
            const {
              list
            } = apiobj.params;
            const namespaces = [];
            var _iterator48 = _createForOfIteratorHelper(Twinkle.getPref("unlinkNamespaces")), _step48;
            try {
              for (_iterator48.s(); !(_step48 = _iterator48.n()).done; ) {
                const v = _step48.value;
                namespaces[namespaces.length] = v === "0" ? window.wgULS("（条目）", "（條目）") : mw.config.get("wgFormattedNamespaces")[v];
              }
            } catch (err) {
              _iterator48.e(err);
            } finally {
              _iterator48.f();
            }
            list.namespacesText = window.wgULS("已选择的命名空间：", "已選擇的命名空間：") + namespaces.join("、");
            if (apiobj.params.image) {
              var _response$query$image;
              const imageusage = (_response$query$image = response.query.imageusage) !== null && _response$query$image !== void 0 ? _response$query$image : [];
              list.imageusage.push(...imageusage.sort(Twinkle.sortByNamespace).map((item) => {
                return item.title;
              }));
            }
            const backlinks = (_response$query$backl = response.query.backlinks) !== null && _response$query$backl !== void 0 ? _response$query$backl : [];
            list.backlinks.push(...backlinks.sort(Twinkle.sortByNamespace).map((item) => {
              return item.title;
            }));
            list.loaded = true;
          }
        },
        unlinkBacklinks: (pageobj) => {
          let oldtext = pageobj.getPageText();
          const params = pageobj.getCallbackParameters();
          const ysarchives_page = new Morebits.wikitext.page(oldtext);
          let summaryText = "";
          let warningString = false;
          let text;
          if (params.doImageusage) {
            text = ysarchives_page.commentOutImage(mw.config.get("wgTitle"), window.wgULS("注释", "注釋")).getText();
            if (text === oldtext) {
              warningString = window.wgULS("文件使用", "檔案使用");
            } else {
              summaryText = window.wgULS("注释文件使用", "注釋檔案使用");
              oldtext = text;
            }
          }
          if (params.doBacklinks) {
            text = ysarchives_page.removeLink(Morebits.pageNameNorm).getText();
            text = ysarchives_page.removeTemplate(mw.config.get("wgTitle")).getText();
            if (text === oldtext) {
              warningString = warningString ? window.wgULS("取消链入或文件使用", "取消連入或檔案使用") : window.wgULS("取消链入", "取消連入");
            } else {
              summaryText = (summaryText ? "".concat(summaryText, " / ") : "") + window.wgULS("取消链接到", "取消連結到");
              oldtext = text;
            }
          }
          if (warningString) {
            pageobj.getStatusElement().error("".concat(window.wgULS("未能在页面上找到", "未能在頁面上找到") + warningString, "。"));
            params.unlinker.workerFailure(pageobj);
            return;
          }
          pageobj.setPageText(text);
          pageobj.setEditSummary(summaryText + window.wgULS("“", "「") + Morebits.pageNameNorm + window.wgULS("”：", "」：") + params.reason);
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setCreateOption("nocreate");
          pageobj.save(params.unlinker.workerSuccess, params.unlinker.workerFailure);
        }
      };
      Twinkle.addInitCallback(Twinkle.unlink, "unlink");
    })();
  }
});
//! src/Twinkle/modules/twinklefluff.js
var twinklefluff_exports = {};
var init_twinklefluff = __esm({
  "src/Twinkle/modules/twinklefluff.js"() {
    "use strict";
    /*! Twinkle.js - twinklefluff.js */
    (function twinklefluff() {
      const $body = $("body");
      Twinkle.fluff = () => {
        if (mw.config.get("wgIsProbablyEditable")) {
          if (mw.config.get("wgDiffNewId") || mw.config.get("wgDiffOldId")) {
            mw.hook("wikipage.diff").add(() => {
              Twinkle.fluff.addLinks.diff();
            });
          } else if (mw.config.get("wgAction") === "view" && mw.config.get("wgRevisionId") && mw.config.get("wgCurRevisionId") !== mw.config.get("wgRevisionId")) {
            Twinkle.fluff.addLinks.oldid();
          } else if (mw.config.get("wgAction") === "history") {
            Twinkle.fluff.addLinks.history();
          }
        } else if (mw.config.get("wgNamespaceNumber") === -1) {
          Twinkle.fluff.skipTalk = !Twinkle.getPref("openTalkPageOnAutoRevert");
          Twinkle.fluff.rollbackInPlace = Twinkle.getPref("rollbackInPlace");
          if (mw.config.get("wgCanonicalSpecialPageName") === "Contributions") {
            Twinkle.fluff.addLinks.contributions();
          } else if (mw.config.get("wgCanonicalSpecialPageName") === "Recentchanges" || mw.config.get("wgCanonicalSpecialPageName") === "Recentchangeslinked") {
            mw.hook("wikipage.content").add((item) => {
              if (item.is("div")) {
                Twinkle.fluff.addLinks.recentchanges(item);
              }
            });
          }
        }
      };
      Twinkle.fluff.trustedBots = [];
      Twinkle.fluff.skipTalk = null;
      Twinkle.fluff.rollbackInPlace = null;
      Twinkle.fluff.hiddenName = window.wgULS("已隐藏的用户", "已隱藏的使用者");
      Twinkle.fluff.linkBuilder = {
        spanTag: (color, content) => {
          const span = document.createElement("span");
          span.style.color = color;
          span.appendChild(document.createTextNode(content));
          return span;
        },
        buildLink: (color, text) => {
          const link = document.createElement("a");
          link.appendChild(Twinkle.fluff.linkBuilder.spanTag("Black", "["));
          link.appendChild(Twinkle.fluff.linkBuilder.spanTag(color, text));
          link.appendChild(Twinkle.fluff.linkBuilder.spanTag("Black", "]"));
          link.href = "#";
          return link;
        },
        /**
         * @param {string} [vandal=null] - Username of the editor being reverted
         * Provide a falsey value if the username is hidden, defaults to null
         * @param {boolean} inline - True to create two links in a span, false
         * to create three links in a div (optional)
         * @param {number|string} [rev=wgCurRevisionId] - Revision ID being reverted (optional)
         * @param {string} [page=wgPageName] - Page being reverted (optional)
         * @return {HTMLElement} revNode
         */
        rollbackLinks: (vandal, inline, rev, page) => {
          vandal || (vandal = null);
          const elem = inline ? "span" : "div";
          const revNode = document.createElement(elem);
          rev = Number.parseInt(rev, 10);
          if (rev) {
            revNode.setAttribute("id", "tw-revert".concat(rev));
          } else {
            revNode.setAttribute("id", "tw-revert");
          }
          const normNode = document.createElement("strong");
          const vandNode = document.createElement("strong");
          const normLink = Twinkle.fluff.linkBuilder.buildLink("SteelBlue", "回退");
          const vandLink = Twinkle.fluff.linkBuilder.buildLink("Red", window.wgULS("破坏", "破壞"));
          $(normLink).on("click", (e) => {
            e.preventDefault();
            Twinkle.fluff.revert("norm", vandal, rev, page);
            Twinkle.fluff.disableLinks(revNode);
          });
          $(vandLink).on("click", (e) => {
            e.preventDefault();
            Twinkle.fluff.revert("vand", vandal, rev, page);
            Twinkle.fluff.disableLinks(revNode);
          });
          vandNode.appendChild(vandLink);
          normNode.appendChild(normLink);
          const separator = inline ? " " : " || ";
          revNode.appendChild(normNode);
          revNode.appendChild(document.createTextNode(separator));
          revNode.appendChild(vandNode);
          return revNode;
        },
        // Build [restore this revision] links
        restoreThisRevisionLink: (revisionRef, inline) => {
          revisionRef = typeof revisionRef === "number" ? revisionRef : mw.config.get(revisionRef);
          const elem = inline ? "span" : "div";
          const revertToRevisionNode = document.createElement(elem);
          revertToRevisionNode.setAttribute("id", "tw-revert-to-".concat(revisionRef));
          revertToRevisionNode.style.fontWeight = "bold";
          const revertToRevisionLink = Twinkle.fluff.linkBuilder.buildLink("SaddleBrown", window.wgULS("恢复此版本", "恢復此版本"));
          $(revertToRevisionLink).on("click", (e) => {
            e.preventDefault();
            Twinkle.fluff.revertToRevision(revisionRef);
          });
          if (inline) {
            revertToRevisionNode.appendChild(document.createTextNode(" "));
          }
          revertToRevisionNode.appendChild(revertToRevisionLink);
          return revertToRevisionNode;
        }
      };
      Twinkle.fluff.addLinks = {
        contributions: () => {
          const isRange = !!$body.find("#sp-contributions-footer-anon-range")[0];
          if (mw.config.exists("wgRelevantUserName") || isRange) {
            let username = mw.config.get("wgRelevantUserName");
            if (Twinkle.getPref("showRollbackLinks").includes("contribs") || mw.config.get("wgUserName") !== username && Twinkle.getPref("showRollbackLinks").includes("others") || mw.config.get("wgUserName") === username && Twinkle.getPref("showRollbackLinks").includes("mine")) {
              const $list = $body.find("#mw-content-text").find("ul li:has(span.mw-uctop):has(.mw-changeslist-diff)");
              $list.each((_key, current) => {
                const page = $(current).find(".mw-contributions-title").text();
                if (isRange) {
                  username = $(current).find(".mw-userlink:not(.history-deleted)").text();
                }
                current.appendChild(Twinkle.fluff.linkBuilder.rollbackLinks(username, true, current.dataset.mwRevid, page));
              });
            }
          }
        },
        recentchanges: ($content) => {
          if (mw.config.get("wgCanonicalSpecialPageName") === "Recentchanges" && Twinkle.getPref("showRollbackLinks").includes("recentchanges") || mw.config.get("wgCanonicalSpecialPageName") === "Recentchangeslinked" && Twinkle.getPref("showRollbackLinks").includes("recentchangeslinked")) {
            const $root = $content && $content.length ? $content : $body;
            let $list = $root.find(".mw-changeslist .mw-changeslist-last.mw-changeslist-src-mw-edit");
            $list = $list.not(".mw-rcfilters-ui-highlights-enhanced-toplevel").find(".mw-changeslist-line-inner, td.mw-enhanced-rc-nested");
            $list.each((_key, current) => {
              const href = $(current).find(".mw-changeslist-diff").attr("href");
              const rev = mw.util.getParamValue("diff", href);
              if (rev && current.querySelector("#tw-revert".concat(rev))) {
                return;
              }
              if (!rev && current.querySelector("#tw-revert")) {
                return;
              }
              const vandal = $(current).find(".mw-userlink:not(.history-deleted)").text();
              const page = current.dataset.targetPage;
              current.appendChild(Twinkle.fluff.linkBuilder.rollbackLinks(vandal, true, rev, page));
            });
          }
        },
        history: () => {
          if (Twinkle.getPref("showRollbackLinks").includes("history")) {
            const histList = $body.find("#pagehistory li").toArray();
            if (!$body.find("a.mw-firstlink").length) {
              const first = histList.shift();
              const vandal = $(first).find(".mw-userlink:not(.history-deleted)").text();
              var _iterator49 = _createForOfIteratorHelper(histList), _step49;
              try {
                for (_iterator49.s(); !(_step49 = _iterator49.n()).done; ) {
                  const item = _step49.value;
                  if ($(item).find(".mw-userlink").text() !== vandal) {
                    first.appendChild(Twinkle.fluff.linkBuilder.rollbackLinks(vandal, true));
                    break;
                  }
                }
              } catch (err) {
                _iterator49.e(err);
              } finally {
                _iterator49.f();
              }
            }
            var _iterator50 = _createForOfIteratorHelper(histList), _step50;
            try {
              for (_iterator50.s(); !(_step50 = _iterator50.n()).done; ) {
                const rev = _step50.value;
                const {
                  href
                } = rev.querySelector(".mw-changeslist-date");
                const oldid = Number.parseInt(mw.util.getParamValue("oldid", href), 10);
                if (!Number.isNaN(oldid)) {
                  rev.appendChild(Twinkle.fluff.linkBuilder.restoreThisRevisionLink(oldid, true));
                }
              }
            } catch (err) {
              _iterator50.e(err);
            } finally {
              _iterator50.f();
            }
          }
        },
        diff: () => {
          const warnFromTalk = (xtitle) => {
            const talkLink = $("#mw-diff-".concat(xtitle, "2 .mw-usertoollinks a")).first();
            if (talkLink.length) {
              let extraParams = "vanarticle=".concat(mw.util.rawurlencode(Morebits.pageNameNorm), "&noautowarn=true");
              extraParams += "&vanarticlerevid=";
              extraParams += xtitle === "otitle" ? mw.config.get("wgDiffOldId") : mw.config.get("wgDiffNewId");
              const href = talkLink.attr("href");
              if (href.includes("?")) {
                talkLink.attr("href", "".concat(href, "&").concat(extraParams));
              } else {
                talkLink.attr("href", "".concat(href, "?").concat(extraParams));
              }
            }
          };
          warnFromTalk("otitle");
          if (mw.config.get("wgDiffOldId") && mw.config.get("wgDiffOldId") !== mw.config.get("wgDiffNewId")) {
            const oldTitle = document.querySelector("#mw-diff-otitle1").parentNode;
            const revertToRevision = Twinkle.fluff.linkBuilder.restoreThisRevisionLink("wgDiffOldId");
            oldTitle.insertBefore(revertToRevision, oldTitle.firstChild);
            if (Twinkle.getPref("customRevertSummary").length > 0) {
              revertToRevision.appendChild(document.createTextNode(" || "));
              const revertsummary = document.createElement("select");
              revertsummary.setAttribute("name", "revertsummary");
              const defaultOption = document.createElement("option");
              defaultOption.value = "";
              defaultOption.textContent = window.wgULS("选择回退理由", "選擇回退理由");
              revertsummary.appendChild(defaultOption);
              var _iterator51 = _createForOfIteratorHelper(Twinkle.getPref("customRevertSummary")), _step51;
              try {
                for (_iterator51.s(); !(_step51 = _iterator51.n()).done; ) {
                  const item = _step51.value;
                  const option = document.createElement("option");
                  option.value = item.value;
                  option.textContent = item.label;
                  revertsummary.appendChild(option);
                }
              } catch (err) {
                _iterator51.e(err);
              } finally {
                _iterator51.f();
              }
              revertToRevision.appendChild(revertsummary);
            }
          }
          warnFromTalk("ntitle");
          if (document.querySelector("#differences-nextlink")) {
            const newTitle = document.querySelector("#mw-diff-ntitle1").parentNode;
            newTitle.insertBefore(Twinkle.fluff.linkBuilder.restoreThisRevisionLink("wgDiffNewId"), newTitle.firstChild);
          } else if (Twinkle.getPref("showRollbackLinks").includes("diff") && mw.config.get("wgDiffOldId") && (mw.config.get("wgDiffOldId") !== mw.config.get("wgDiffNewId") || document.querySelector("#differences-prevlink"))) {
            const vandal = $body.find("#mw-diff-ntitle2").find(".mw-userlink")[0].text;
            const ntitle = document.querySelector("#mw-diff-ntitle1").parentNode;
            ntitle.insertBefore(Twinkle.fluff.linkBuilder.rollbackLinks(vandal), ntitle.firstChild);
          }
        },
        oldid: () => {
          const title = document.querySelector("#mw-revision-info").parentNode;
          title.insertBefore(Twinkle.fluff.linkBuilder.restoreThisRevisionLink("wgRevisionId"), title.firstChild);
        }
      };
      Twinkle.fluff.disableLinks = (parentNode) => {
        $(parentNode).children().each((_i, node) => {
          node.innerHTML = node.textContent;
          $(node).css("font-weight", "normal").css("color", "darkgray");
        });
      };
      Twinkle.fluff.revert = (type, vandal, rev, page) => {
        if (mw.util.isIPv6Address(vandal)) {
          vandal = Morebits.ip.sanitizeIPv6(vandal);
        }
        const pagename = page || mw.config.get("wgPageName");
        const revid = rev || mw.config.get("wgCurRevisionId");
        let summary = "";
        if (document.querySelectorAll('[name="revertsummary"]')[0] !== void 0) {
          summary = document.querySelectorAll('[name="revertsummary"]')[0].value;
        }
        if (Twinkle.fluff.rollbackInPlace) {
          const notifyStatus = document.createElement("span");
          void mw.notify(notifyStatus, {
            autoHide: false,
            title: "回退".concat(page),
            tag: "twinklefluff_".concat(rev)
            // Shouldn't be necessary given disableLink
          });
          Morebits.status.init(notifyStatus);
        } else {
          Morebits.status.init(document.querySelector("#mw-content-text"));
          $body.find("#catlinks").remove();
        }
        const params = {
          type,
          user: vandal,
          userHidden: !vandal,
          pagename,
          revid,
          summary
        };
        const query = {
          action: "query",
          prop: ["info", "revisions"],
          titles: pagename,
          intestactions: "edit",
          rvlimit: Twinkle.getPref("revertMaxRevisions"),
          rvprop: ["ids", "timestamp", "user"],
          curtimestamp: "",
          meta: "tokens",
          type: "csrf"
        };
        const ysarchives_api = new Morebits.wiki.api(window.wgULS("抓取较早修订版本信息", "抓取較早修訂版本資訊"), query, Twinkle.fluff.callbacks.main);
        ysarchives_api.params = params;
        ysarchives_api.post();
      };
      Twinkle.fluff.revertToRevision = (oldrev) => {
        let summary = "";
        if (document.querySelectorAll('[name="revertsummary"]')[0] !== void 0) {
          summary = document.querySelectorAll('[name="revertsummary"]')[0].value;
        }
        Morebits.status.init(document.querySelector("#mw-content-text"));
        const query = {
          action: "query",
          prop: ["info", "revisions"],
          titles: mw.config.get("wgPageName"),
          rvlimit: 1,
          rvstartid: oldrev,
          rvprop: ["ids", "user"],
          format: "xml",
          curtimestamp: "",
          meta: "tokens",
          type: "csrf"
        };
        const ysarchives_api = new Morebits.wiki.api(window.wgULS("抓取较早修订版本信息", "抓取較早修訂版本資訊"), query, Twinkle.fluff.callbacks.toRevision);
        ysarchives_api.params = {
          rev: oldrev,
          summary
        };
        ysarchives_api.post();
      };
      Twinkle.fluff.callbacks = {
        toRevision: (apiobj) => {
          const xmlDoc = apiobj.responseXML;
          const lastrevid = Number.parseInt($(xmlDoc).find("page").attr("lastrevid"), 10);
          const touched = $(xmlDoc).find("page").attr("touched");
          const loadtimestamp = $(xmlDoc).find("api").attr("curtimestamp");
          const csrftoken = $(xmlDoc).find("tokens").attr("csrftoken");
          const revertToRevID = Number.parseInt($(xmlDoc).find("rev").attr("revid"), 10);
          const revertToUser = $(xmlDoc).find("rev").attr("user");
          const revertToUserHidden = typeof $(xmlDoc).find("rev").attr("userhidden") === "string";
          if (revertToRevID !== apiobj.params.rev) {
            apiobj.statelem.error(window.wgULS("抓取到的修订版本与请求的修订版本不符，取消。", "抓取到的修訂版本與請求的修訂版本不符，取消。"));
            return;
          }
          const optional_summary = prompt("".concat(window.wgULS("请输入回退理由：", "請輸入回退理由："), "                                "), apiobj.params.summary);
          if (optional_summary === null) {
            apiobj.statelem.error(window.wgULS("由用户取消。", "由使用者取消。"));
            return;
          }
          const summary = Twinkle.fluff.formatSummary(window.wgULS("回退到由$USER做出的修订版本", "回退到由$USER做出的修訂版本") + revertToRevID, revertToUserHidden ? null : revertToUser, optional_summary);
          const query = {
            action: "edit",
            title: mw.config.get("wgPageName"),
            summary,
            tags: Twinkle.changeTags,
            token: csrftoken,
            undo: lastrevid,
            undoafter: revertToRevID,
            basetimestamp: touched,
            starttimestamp: loadtimestamp,
            minor: Twinkle.getPref("markRevertedPagesAsMinor").includes("torev") ? true : void 0,
            bot: true
          };
          if (Twinkle.getPref("watchRevertedPages").includes("torev")) {
            const watchOrExpiry = Twinkle.getPref("watchRevertedExpiry");
            if (!watchOrExpiry || watchOrExpiry === "no") {
              query.watchlist = "nochange";
            } else if (watchOrExpiry === "default" || watchOrExpiry === "preferences") {
              query.watchlist = "preferences";
            } else {
              query.watchlist = "watch";
              if (typeof watchOrExpiry === "string" && watchOrExpiry !== "yes") {
                query.watchlistexpiry = watchOrExpiry;
              }
            }
          }
          Morebits.wiki.actionCompleted.redirect = mw.config.get("wgPageName");
          Morebits.wiki.actionCompleted.notice = "回退完成";
          const ysarchives_api = new Morebits.wiki.api(window.wgULS("保存回退内容", "儲存回退內容"), query, Twinkle.fluff.callbacks.complete, apiobj.statelem);
          ysarchives_api.params = apiobj.params;
          ysarchives_api.post();
        },
        main: (apiobj) => {
          const xmlDoc = apiobj.responseXML;
          if ($(xmlDoc).find("actions").attr("edit") === void 0) {
            apiobj.statelem.error("Unable to edit the page, it's probably protected.");
            return;
          }
          const lastrevid = Number.parseInt($(xmlDoc).find("page").attr("lastrevid"), 10);
          const touched = $(xmlDoc).find("page").attr("touched");
          const loadtimestamp = $(xmlDoc).find("api").attr("curtimestamp");
          const csrftoken = $(xmlDoc).find("tokens").attr("csrftoken");
          const revs = $(xmlDoc).find("rev");
          const {
            statelem
          } = apiobj;
          const {
            params
          } = apiobj;
          if (revs.length < 1) {
            statelem.error(window.wgULS("没有其它修订版本，无法回退", "沒有其它修訂版本，無法回退"));
            return;
          }
          const [top] = revs;
          const lastuser = top.getAttribute("user");
          if (lastrevid < params.revid) {
            Morebits.status.error(window.wgULS("错误", "錯誤"), window.wgULS(["从服务器获取的最新修订版本ID ", Morebits.htmlNode("strong", lastrevid), " 小于目前所显示的修订版本ID。这可能意味着当前修订版本已被删除、服务器延迟、或抓取到了坏掉的信息。取消。"], ["從伺服器取得的最新修訂版本ID ", Morebits.htmlNode("strong", lastrevid), " 小於目前所顯示的修訂版本ID。這可能意味著當前修訂版本已被刪除、伺服器延遲、或擷取到了壞掉的資訊。取消。"]));
            return;
          }
          let userNorm = params.user || Twinkle.fluff.hiddenName;
          let index = 1;
          if (params.revid === lastrevid) {
            params.user = lastuser;
            userNorm = params.user || Twinkle.fluff.hiddenName;
          } else {
            Morebits.status.warn("警告", window.wgULS(["最新修订版本 ", Morebits.htmlNode("strong", lastrevid), " 与我们的修订版本 ", Morebits.htmlNode("strong", params.revid), "不同"], ["最新修訂版本 ", Morebits.htmlNode("strong", lastrevid), " 與我們的修訂版本 ", Morebits.htmlNode("strong", params.revid), " 不同"]));
            if (lastuser === params.user) {
              switch (params.type) {
                case "vand":
                  Morebits.status.info(window.wgULS("信息", "資訊"), [window.wgULS("最新修订版本由 ", "最新修訂版本由 "), Morebits.htmlNode("strong", userNorm), window.wgULS(" 做出，因我们假定破坏，继续回退操作。", " 做出，因我們假定破壞，繼續回退操作。")]);
                  break;
                default:
                  Morebits.status.warn("提示", [window.wgULS("最新修订版本由 ", "最新修訂版本由 "), Morebits.htmlNode("strong", userNorm), window.wgULS(" 做出，但我们还是不回退了。", " 做出，但我們還是不回退了。")]);
                  return;
              }
            } else if (params.type === "vand" && // Okay to test on user since it will either fail or sysop will correctly access it
            // Besides, none of the trusted bots are going to be revdel'd
            Twinkle.fluff.trustedBots.includes(top.getAttribute("user")) && revs.length > 1 && revs[1].getAttribute("revid") === params.revid) {
              Morebits.status.info(window.wgULS("信息", "資訊"), window.wgULS(["最新修订版本由 ", Morebits.htmlNode("strong", lastuser), "，一个可信的机器人做出，但之前的版本被认为是破坏，继续回退操作。"], ["最新修訂版本由 ", Morebits.htmlNode("strong", lastuser), "，一個可信的機器人做出，但之前的版本被認為是破壞，繼續回退操作。"]));
              index = 2;
            } else {
              Morebits.status.error(window.wgULS("错误", "錯誤"), window.wgULS(["最新修订版本由 ", Morebits.htmlNode("strong", lastuser), " 做出，所以这个修订版本可能已经被回退了，取消回退操作。"], ["最新修訂版本由 ", Morebits.htmlNode("strong", lastuser), " 做出，所以這個修訂版本可能已經被回退了，取消回退操作。"]));
              return;
            }
          }
          if (Twinkle.fluff.trustedBots.includes(params.user)) {
            switch (params.type) {
              case "vand":
                Morebits.status.info(window.wgULS("信息", "資訊"), [window.wgULS("将对 ", "將對 "), Morebits.htmlNode("strong", userNorm), window.wgULS(" 执行破坏回退，这是一个可信的机器人，我们假定您要回退前一个修订版本。", " 執行破壞回退，這是一個可信的機器人，我們假定您要回退前一個修訂版本。")]);
                index = 2;
                params.user = revs[1].getAttribute("user");
                params.userHidden = revs[1].getAttribute("userhidden") === "";
                break;
              /* case 'norm': */
              /* falls through */
              default: {
                const cont = confirm(window.wgULS("选择了常规回退，但最新修改是由一个可信的机器人（", "選擇了常規回退，但最新修改是由一個可信的機器人（") + userNorm + window.wgULS("）做出的。确定以回退前一个修订版本，取消以回退机器人的修改", "）做出的。確定以回退前一個修訂版本，取消以回退機器人的修改"));
                if (cont) {
                  Morebits.status.info(window.wgULS("信息", "資訊"), [window.wgULS("将对 ", "將對 "), Morebits.htmlNode("strong", userNorm), window.wgULS(" 执行常规回退，这是一个可信的机器人，基于确认，我们将回退前一个修订版本。", " 執行常規回退，這是一個可信的機器人，基於確認，我們將回退前一個修訂版本。")]);
                  index = 2;
                  params.user = revs[1].getAttribute("user");
                  params.userHidden = revs[1].getAttribute("userhidden") === "";
                  userNorm = params.user || Twinkle.fluff.hiddenName;
                } else {
                  Morebits.status.warn("提示", [window.wgULS("将对 ", "將對 "), Morebits.htmlNode("strong", userNorm), window.wgULS(" 执行常规回退，这是一个可信的机器人，基于确认，我们仍将回退这个修订版本。", " 執行常規回退，這是一個可信的機器人，基於確認，我們仍將回退這個修訂版本。")]);
                }
                break;
              }
            }
          }
          let found = false;
          let count = 0;
          for (let i = index; i < revs.length; ++i) {
            ++count;
            if (revs[i].getAttribute("user") !== params.user) {
              found = i;
              break;
            }
          }
          if (!found) {
            statelem.error([window.wgULS("未找到之前的修订版本，可能 ", "未找到之前的修訂版本，可能 "), Morebits.htmlNode("strong", userNorm), window.wgULS(" 是唯一贡献者，或这个用户连续做出了超过 ", " 是唯一貢獻者，或這個用戶連續做出了超過 ") + mw.language.convertNumber(Twinkle.getPref("revertMaxRevisions")) + window.wgULS(" 次编辑。", " 次編輯。")]);
            return;
          }
          if (!count) {
            Morebits.status.error(window.wgULS("错误", "錯誤"), window.wgULS("我们将要回退0个修订版本，这没有意义，所以取消回退操作。可能是因为这个修订版本已经被回退，但修订版本ID仍是一样的。", "我們將要回退0個修訂版本，這沒有意義，所以取消回退操作。可能是因為這個修訂版本已經被回退，但修訂版本ID仍是一樣的。"));
            return;
          }
          const good_revision = revs[found];
          let userHasAlreadyConfirmedAction = false;
          if (params.type !== "vand" && count > 1) {
            if (!confirm(userNorm + window.wgULS(" 连续做出了 ", " 連續做出了 ") + mw.language.convertNumber(count) + window.wgULS(" 次编辑，是否要全部回退？", " 次編輯，是否要全部回退？"))) {
              Morebits.status.info("提示", window.wgULS("用户取消操作", "使用者取消操作"));
              return;
            }
            userHasAlreadyConfirmedAction = true;
          }
          params.count = count;
          params.goodid = good_revision.getAttribute("revid");
          params.gooduser = good_revision.getAttribute("user");
          params.gooduserHidden = good_revision.getAttribute("userhidden") === "";
          statelem.status([Morebits.htmlNode("strong", mw.language.convertNumber(count)), window.wgULS(" 个修订版本之前由 ", " 個修訂版本之前由 "), Morebits.htmlNode("strong", params.gooduserHidden ? Twinkle.fluff.hiddenName : params.gooduser), window.wgULS(" 做出的修订版本 ", " 做出的修訂版本 "), Morebits.htmlNode("strong", params.goodid)]);
          let summary;
          let extra_summary;
          switch (params.type) {
            case "vand":
              summary = Twinkle.fluff.formatSummary("回退$USER做出的".concat(params.count).concat(window.wgULS("次编辑，到由", "次編輯，到由")).concat(params.gooduserHidden ? Twinkle.fluff.hiddenName : params.gooduser).concat(window.wgULS("做出的最后修订版本 ", "做出的最後修訂版本 ")), params.userHidden ? null : params.user);
              break;
            /* case 'norm': */
            /* falls through */
            default:
              if (Twinkle.getPref("offerReasonOnNormalRevert")) {
                extra_summary = prompt("".concat(window.wgULS("可选的编辑摘要：", "可選的編輯摘要："), "                              "), params.summary);
                if (extra_summary === null) {
                  statelem.error(window.wgULS("用户取消操作。", "使用者取消操作。"));
                  return;
                }
                userHasAlreadyConfirmedAction = true;
              }
              summary = Twinkle.fluff.formatSummary("回退$USER做出的".concat(params.count).concat(window.wgULS("次编辑", "次編輯")), params.userHidden ? null : params.user, extra_summary);
              break;
          }
          if (Twinkle.getPref("confirmOnFluff") && !userHasAlreadyConfirmedAction && !confirm(window.wgULS("回退页面：您确定吗？", "回退頁面：您確定嗎？"))) {
            statelem.error(window.wgULS("用户取消操作。", "使用者取消操作。"));
            return;
          }
          if (!Twinkle.fluff.skipTalk && Twinkle.getPref("openTalkPage").includes(params.type) && !params.userHidden && mw.config.get("wgUserName") !== params.user) {
            params.notifyUser = true;
            params.vantimestamp = top.getAttribute("timestamp");
          }
          const query = {
            action: "edit",
            title: params.pagename,
            summary,
            tags: Twinkle.changeTags,
            token: csrftoken,
            undo: lastrevid,
            undoafter: params.goodid,
            basetimestamp: touched,
            starttimestamp: loadtimestamp,
            minor: Twinkle.getPref("markRevertedPagesAsMinor").includes(params.type) ? true : void 0,
            bot: true
          };
          if (Twinkle.getPref("watchRevertedPages").includes(params.type)) {
            const watchOrExpiry = Twinkle.getPref("watchRevertedExpiry");
            if (!watchOrExpiry || watchOrExpiry === "no") {
              query.watchlist = "nochange";
            } else if (watchOrExpiry === "default" || watchOrExpiry === "preferences") {
              query.watchlist = "preferences";
            } else {
              query.watchlist = "watch";
              if (typeof watchOrExpiry === "string" && watchOrExpiry !== "yes") {
                query.watchlistexpiry = watchOrExpiry;
              }
            }
          }
          if (!Twinkle.fluff.rollbackInPlace) {
            Morebits.wiki.actionCompleted.redirect = params.pagename;
          }
          Morebits.wiki.actionCompleted.notice = "回退完成";
          const ysarchives_api = new Morebits.wiki.api(window.wgULS("保存回退内容", "儲存回退內容"), query, Twinkle.fluff.callbacks.complete, statelem);
          ysarchives_api.params = params;
          ysarchives_api.post();
        },
        complete: (apiobj) => {
          const xml = apiobj.getXML();
          const $edit = $(xml).find("edit");
          if ($(xml).find("captcha").length > 0) {
            apiobj.statelem.error(window.wgULS("不能回退，因服务器要求您输入验证码。", "不能回退，因伺服器要求您輸入驗證碼。"));
          } else if ($edit.attr("nochange") === "") {
            apiobj.statelem.error(window.wgULS("要回退到的版本与当前版本相同，没什么要做的", "要回退到的版本與目前版本相同，沒什麼要做的"));
          } else {
            apiobj.statelem.info("完成");
            const {
              params
            } = apiobj;
            if (params.notifyUser && !params.userHidden) {
              Morebits.status.info(window.wgULS("信息", "資訊"), [window.wgULS("开启用户 ", "開啟使用者 "), Morebits.htmlNode("strong", params.user), window.wgULS(" 的讨论页", " 的討論頁")]);
              const windowQuery = {
                title: "User talk:".concat(params.user),
                action: "edit",
                preview: "yes",
                vanarticle: params.pagename.replace(/_/g, " "),
                vanarticlerevid: params.revid,
                vantimestamp: params.vantimestamp,
                vanarticlegoodrevid: params.goodid,
                type: params.type,
                count: params.count
              };
              switch (Twinkle.getPref("userTalkPageMode")) {
                case "tab":
                  window.open(mw.util.getUrl("", windowQuery), "_blank", "noopener,noreferrer");
                  break;
                case "blank":
                  window.open(mw.util.getUrl("", windowQuery), "_blank", "noopener,noreferrer,location=no,toolbar=no,status=no,directories=no,scrollbars=yes,width=1200,height=800");
                  break;
                /* case 'window': */
                /* falls through */
                default:
                  window.open(mw.util.getUrl("", windowQuery), window.name === "twinklewarnwindow" ? "_blank" : "twinklewarnwindow", window.name === "twinklewarnwindow" ? "noopener,noreferrer," : "location=no,toolbar=no,status=no,directories=no,scrollbars=yes,width=1200,height=800");
                  break;
              }
            }
          }
        }
      };
      Twinkle.fluff.formatSummary = (builtInString, userName, customString) => {
        let result = builtInString;
        if (customString) {
          result += "：".concat(Morebits.string.toUpperCaseFirstChar(customString));
        }
        if (/\$USER/.test(builtInString)) {
          if (userName) {
            const resultLen = unescape(encodeURIComponent(result.replace("$USER", ""))).length;
            const contribsLink = "[[Special:Contributions/".concat(userName, "|").concat(userName, "]]");
            const contribsLen = unescape(encodeURIComponent(contribsLink)).length;
            if (resultLen + contribsLen <= 499) {
              const talkLink = "（[[User talk:".concat(userName).concat(window.wgULS("|讨论]]）", "|討論]]）"));
              if (resultLen + contribsLen + unescape(encodeURIComponent(talkLink)).length <= 499) {
                result = Morebits.string.safeReplace(result, "$USER", contribsLink + talkLink);
              } else {
                result = Morebits.string.safeReplace(result, "$USER", contribsLink);
              }
            } else {
              result = Morebits.string.safeReplace(result, "$USER", userName);
            }
          } else {
            result = Morebits.string.safeReplace(result, "$USER", Twinkle.fluff.hiddenName);
          }
        }
        return result;
      };
      Twinkle.addInitCallback(Twinkle.fluff, "fluff");
    })();
  }
});
var import_vue55;
var import_codex15;
var import_vue56;
var TwBatchDeleteDialog_default;
var init_TwBatchDeleteDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBatchDeleteDialog.vue?type=script"() {
    import_vue55 = require("vue");
    import_codex15 = require("@wikimedia/codex");
    import_vue56 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    init_useShiftClick();
    TwBatchDeleteDialog_default = /* @__PURE__ */ (0, import_vue55.defineComponent)({
      __name: "TwBatchDeleteDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        reasonList: {
          type: Array,
          required: true
        },
        appendPunctuation: {
          type: Function,
          required: true
        },
        list: {
          type: Object,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "loadSubpages", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue56.ref)(true);
        const deletePage = (0, import_vue56.ref)(true);
        const deleteTalk = (0, import_vue56.ref)(true);
        const deleteRedirects = (0, import_vue56.ref)(true);
        const deleteSubpages = (0, import_vue56.ref)(false);
        const deleteSubpageTalks = (0, import_vue56.ref)(false);
        const deleteSubpageRedirects = (0, import_vue56.ref)(false);
        const unlinkSubpages = (0, import_vue56.ref)(false);
        const unlinkPage = (0, import_vue56.ref)(false);
        const unlinkFile = (0, import_vue56.ref)(true);
        const commonReason = (0, import_vue56.ref)("");
        const reason = (0, import_vue56.ref)("");
        const selectedPages = (0, import_vue56.ref)([]);
        const selectedSubpages = (0, import_vue56.ref)([]);
        const submitting = (0, import_vue56.ref)(false);
        const statusRef = (0, import_vue56.ref)(null);
        const {
          onShiftClick: onMainShiftClick
        } = useShiftClick();
        const subpageShiftClickers = /* @__PURE__ */ new Map();
        const getSubpageShiftClick = (pageTitle) => {
          if (!subpageShiftClickers.has(pageTitle)) {
            subpageShiftClickers.set(pageTitle, useShiftClick());
          }
          return subpageShiftClickers.get(pageTitle).onShiftClick;
        };
        const reasonItems = (0, import_vue56.computed)(() => props.reasonList.map((item) => ({
          value: item.value,
          label: item.label
        })));
        (0, import_vue56.watch)(() => props.list.pages, (list) => {
          selectedPages.value = list.map((item) => item.title);
        });
        (0, import_vue56.watch)(() => props.list.pages.map((item) => item.subpages), () => {
          var _iterator52 = _createForOfIteratorHelper(props.list.pages), _step52;
          try {
            for (_iterator52.s(); !(_step52 = _iterator52.n()).done; ) {
              const page = _step52.value;
              if (page.subpages) {
                var _iterator53 = _createForOfIteratorHelper(page.subpages), _step53;
                try {
                  for (_iterator53.s(); !(_step53 = _iterator53.n()).done; ) {
                    const subpage = _step53.value;
                    if (!selectedSubpages.value.includes(subpage.title)) {
                      selectedSubpages.value = [...selectedSubpages.value, subpage.title];
                    }
                  }
                } catch (err) {
                  _iterator53.e(err);
                } finally {
                  _iterator53.f();
                }
              }
            }
          } catch (err) {
            _iterator52.e(err);
          } finally {
            _iterator52.f();
          }
        }, {
          deep: true
        });
        (0, import_vue56.watch)(deleteSubpages, (checked) => {
          if (checked) {
            deleteSubpageRedirects.value = deleteRedirects.value;
            deleteSubpageTalks.value = deleteTalk.value;
            unlinkSubpages.value = unlinkPage.value;
            const titlesToLoad = props.list.pages.filter((item) => selectedPages.value.includes(item.title) && !item.subpages).map((item) => item.title);
            if (titlesToLoad.length > 0) {
              emit("loadSubpages", titlesToLoad);
            }
          }
        });
        (0, import_vue56.watch)(commonReason, (value) => {
          if (!value) {
            return;
          }
          if (reason.value !== "") {
            reason.value = props.appendPunctuation(reason.value);
          }
          reason.value += value;
          commonReason.value = "";
        });
        const protectedCount = (0, import_vue56.computed)(() => props.list.pages.filter((item) => item.isProtected && selectedPages.value.includes(item.title)).length);
        const onToggle = (kind, value, modelValue) => {
          const target = kind === "pages" ? selectedPages : selectedSubpages;
          if (Array.isArray(modelValue)) {
            target.value = modelValue.filter((item) => typeof item === "string");
          } else if (modelValue) {
            target.value = [...target.value, value];
          } else {
            target.value = target.value.filter((item) => item !== value);
          }
        };
        const selectAll = () => {
          selectedPages.value = props.list.pages.map((item) => item.title);
          if (deleteSubpages.value) {
            var _iterator54 = _createForOfIteratorHelper(props.list.pages), _step54;
            try {
              for (_iterator54.s(); !(_step54 = _iterator54.n()).done; ) {
                const page = _step54.value;
                if (page.subpages) {
                  var _iterator55 = _createForOfIteratorHelper(page.subpages), _step55;
                  try {
                    for (_iterator55.s(); !(_step55 = _iterator55.n()).done; ) {
                      const subpage = _step55.value;
                      if (!selectedSubpages.value.includes(subpage.title)) {
                        selectedSubpages.value = [...selectedSubpages.value, subpage.title];
                      }
                    }
                  } catch (err) {
                    _iterator55.e(err);
                  } finally {
                    _iterator55.f();
                  }
                }
              }
            } catch (err) {
              _iterator54.e(err);
            } finally {
              _iterator54.f();
            }
            const titlesToLoad = props.list.pages.filter((item) => !item.subpages).map((item) => item.title);
            if (titlesToLoad.length > 0) {
              emit("loadSubpages", titlesToLoad);
            }
          }
        };
        const selectNone = () => {
          selectedPages.value = [];
          selectedSubpages.value = [];
        };
        const primaryAction = (0, import_vue56.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS11, _statusRef$value11;
          if (submitting.value) {
            return;
          }
          if (!reason.value.trim()) {
            void mw.notify(uls("您需要给出一个理由", "您需要給出一個理由"), {
              type: "warn",
              tag: "twinklebatchdelete"
            });
            return;
          }
          if (selectedPages.value.length === 0) {
            void mw.notify(uls("请至少选择一个页面。", "請至少選擇一個頁面。"), {
              type: "warn",
              tag: "twinklebatchdelete"
            });
            return;
          }
          submitting.value = true;
          emit("submit", {
            reason: reason.value.trim(),
            pages: [...selectedPages.value],
            subpages: [...selectedSubpages.value],
            protectedCount: protectedCount.value,
            delete_page: deletePage.value,
            delete_talk: deleteTalk.value,
            delete_redirects: deleteRedirects.value,
            delete_subpages: deleteSubpages.value,
            delete_subpage_redirects: deleteSubpageRedirects.value,
            delete_subpage_talks: deleteSubpageTalks.value,
            unlink_subpages: unlinkSubpages.value,
            unlink_page: unlinkPage.value,
            unlink_file: unlinkFile.value
          }, (_statusRef$value$getS11 = (_statusRef$value11 = statusRef.value) === null || _statusRef$value11 === void 0 ? void 0 : _statusRef$value11.getStatusRoot()) !== null && _statusRef$value$getS11 !== void 0 ? _statusRef$value$getS11 : null);
        };
        (0, import_vue56.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          deletePage,
          deleteTalk,
          deleteRedirects,
          deleteSubpages,
          deleteSubpageTalks,
          deleteSubpageRedirects,
          unlinkSubpages,
          unlinkPage,
          unlinkFile,
          commonReason,
          reason,
          selectedPages,
          selectedSubpages,
          submitting,
          statusRef,
          onMainShiftClick,
          subpageShiftClickers,
          getSubpageShiftClick,
          reasonItems,
          protectedCount,
          onToggle,
          selectAll,
          selectNone,
          primaryAction,
          submit,
          get CdxButton() {
            return import_codex15.CdxButton;
          },
          get CdxCheckbox() {
            return import_codex15.CdxCheckbox;
          },
          get CdxField() {
            return import_codex15.CdxField;
          },
          get CdxSelect() {
            return import_codex15.CdxSelect;
          },
          get CdxTextInput() {
            return import_codex15.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwBatchDeleteDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBatchDeleteDialog.vue?type=style&index=0"() {
  }
});
function render15(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue57.openBlock)(), (0, import_vue57.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[12] || (_cache[12] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.deletePage,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.deletePage = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
        (0, import_vue57.toDisplayString)($setup.uls("删除页面", "刪除頁面")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), $setup.deletePage ? ((0, import_vue57.openBlock)(), (0, import_vue57.createElementBlock)("div", _hoisted_113, [(0, import_vue57.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.deleteTalk,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.deleteTalk = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
        (0, import_vue57.toDisplayString)($setup.uls("删除关联的讨论页（用户讨论页除外）", "刪除關聯的討論頁（使用者討論頁除外）")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue57.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.deleteRedirects,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.deleteRedirects = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
        (0, import_vue57.toDisplayString)($setup.uls("删除到已删页面的重定向页", "刪除到已刪頁面的重新導向頁面")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue57.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.deleteSubpages,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.deleteSubpages = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
        (0, import_vue57.toDisplayString)($setup.uls("删除已删页面的子页面", "刪除已刪頁面的子頁面")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), $setup.deleteSubpages ? ((0, import_vue57.openBlock)(), (0, import_vue57.createElementBlock)("div", _hoisted_212, [(0, import_vue57.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.deleteSubpageTalks,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.deleteSubpageTalks = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
        (0, import_vue57.toDisplayString)($setup.uls("删除已删子页面的讨论页", "刪除已刪子頁面的討論頁")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue57.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.deleteSubpageRedirects,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.deleteSubpageRedirects = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
        (0, import_vue57.toDisplayString)($setup.uls("删除到已删子页面的重定向页", "刪除到已刪子頁面的重新導向頁面")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue57.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.unlinkSubpages,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.unlinkSubpages = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
        (0, import_vue57.toDisplayString)($setup.uls("取消所有已删页面的链入（仅处理条目命名空间）", "取消所有已刪頁面的連入（僅處理條目命名空間）")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"])])) : (0, import_vue57.createCommentVNode)("v-if", true)])) : (0, import_vue57.createCommentVNode)("v-if", true), (0, import_vue57.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.unlinkPage,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => $setup.unlinkPage = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
        (0, import_vue57.toDisplayString)($setup.uls("取消链入（仅处理条目命名空间）", "取消連入（僅處理條目命名空間）")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue57.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.unlinkFile,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.unlinkFile = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
        (0, import_vue57.toDisplayString)($setup.uls("移除文件使用（所有命名空间）", "移除檔案使用（所有命名空間）")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue57.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue57.withCtx)(() => [..._cache[13] || (_cache[13] = [(0, import_vue57.createTextVNode)(
        "常用理由：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createVNode)($setup["CdxSelect"], {
        selected: $setup.commonReason,
        "onUpdate:selected": _cache[9] || (_cache[9] = ($event) => $setup.commonReason = $event),
        "menu-items": $setup.reasonItems,
        disabled: $setup.submitting
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue57.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue57.withCtx)(() => [..._cache[14] || (_cache[14] = [(0, import_vue57.createTextVNode)(
        "理由：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.reason,
        "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => $setup.reason = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), !$props.list.loaded ? ((0, import_vue57.openBlock)(), (0, import_vue57.createElementBlock)(
      "div",
      _hoisted_310,
      (0, import_vue57.toDisplayString)($setup.uls("加载中……", "載入中……")),
      1
      /* TEXT */
    )) : ((0, import_vue57.openBlock)(), (0, import_vue57.createElementBlock)(
      import_vue57.Fragment,
      {
        key: 2
      },
      [(0, import_vue57.createElementVNode)(
        "h5",
        null,
        (0, import_vue57.toDisplayString)($setup.uls("待删除页面", "待刪除頁面")),
        1
        /* TEXT */
      ), (0, import_vue57.createElementVNode)("div", _hoisted_48, [(0, import_vue57.createVNode)($setup["CdxButton"], {
        disabled: $setup.submitting,
        weight: "quiet",
        onClick: $setup.selectAll
      }, {
        default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
          (0, import_vue57.toDisplayString)($setup.uls("全选", "全選")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["disabled"]), (0, import_vue57.createVNode)($setup["CdxButton"], {
        disabled: $setup.submitting,
        weight: "quiet",
        onClick: $setup.selectNone
      }, {
        default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createTextVNode)(
          (0, import_vue57.toDisplayString)($setup.uls("全不选", "全不選")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["disabled"])]), $props.list.subpagesLoading ? ((0, import_vue57.openBlock)(), (0, import_vue57.createElementBlock)(
        "div",
        _hoisted_55,
        (0, import_vue57.toDisplayString)($setup.uls("加载中...", "載入中...")),
        1
        /* TEXT */
      )) : (0, import_vue57.createCommentVNode)("v-if", true), (0, import_vue57.createElementVNode)("div", {
        onClick: _cache[11] || (_cache[11] = (...args) => $setup.onMainShiftClick && $setup.onMainShiftClick(...args))
      }, [((0, import_vue57.openBlock)(true), (0, import_vue57.createElementBlock)(
        import_vue57.Fragment,
        null,
        (0, import_vue57.renderList)($props.list.pages, (item) => {
          return (0, import_vue57.openBlock)(), (0, import_vue57.createBlock)($setup["CdxCheckbox"], {
            key: item.title,
            "model-value": $setup.selectedPages,
            "input-value": item.title,
            name: "twinkle-batchdelete-pages",
            disabled: $setup.submitting,
            "onUpdate:modelValue": ($event) => $setup.onToggle("pages", item.title, $event)
          }, {
            default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createElementVNode)(
              "span",
              {
                class: (0, import_vue57.normalizeClass)({
                  "tw-batch-protected": item.isProtected
                })
              },
              (0, import_vue57.toDisplayString)(item.label),
              3
              /* TEXT, CLASS */
            )]),
            _: 2
            /* DYNAMIC */
          }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))]), $setup.deleteSubpages ? ((0, import_vue57.openBlock)(true), (0, import_vue57.createElementBlock)(
        import_vue57.Fragment,
        {
          key: 1
        },
        (0, import_vue57.renderList)($props.list.pages, (item) => {
          return (0, import_vue57.openBlock)(), (0, import_vue57.createElementBlock)(
            import_vue57.Fragment,
            {
              key: "".concat(item.title, "-sub")
            },
            [item.subpages && item.subpages.length > 0 ? ((0, import_vue57.openBlock)(), (0, import_vue57.createElementBlock)("div", {
              key: 0,
              class: "tw-dbatch-subgroup",
              onClick: ($event) => $setup.getSubpageShiftClick(item.title)
            }, [((0, import_vue57.openBlock)(true), (0, import_vue57.createElementBlock)(
              import_vue57.Fragment,
              null,
              (0, import_vue57.renderList)(item.subpages, (subpage) => {
                return (0, import_vue57.openBlock)(), (0, import_vue57.createBlock)($setup["CdxCheckbox"], {
                  key: subpage.title,
                  "model-value": $setup.selectedSubpages,
                  "input-value": subpage.title,
                  name: "twinkle-batchdelete-subpages",
                  disabled: $setup.submitting,
                  "onUpdate:modelValue": ($event) => $setup.onToggle("subpages", subpage.title, $event)
                }, {
                  default: (0, import_vue57.withCtx)(() => [(0, import_vue57.createElementVNode)(
                    "span",
                    {
                      class: (0, import_vue57.normalizeClass)({
                        "tw-batch-protected": subpage.isProtected
                      })
                    },
                    (0, import_vue57.toDisplayString)(subpage.label),
                    3
                    /* TEXT, CLASS */
                  )]),
                  _: 2
                  /* DYNAMIC */
                }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))], 8, _hoisted_65)) : (0, import_vue57.createCommentVNode)("v-if", true)],
            64
            /* STABLE_FRAGMENT */
          );
        }),
        128
        /* KEYED_FRAGMENT */
      )) : (0, import_vue57.createCommentVNode)("v-if", true)],
      64
      /* STABLE_FRAGMENT */
    )), (0, import_vue57.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue57;
var _hoisted_113;
var _hoisted_212;
var _hoisted_310;
var _hoisted_48;
var _hoisted_55;
var _hoisted_65;
var init_TwBatchDeleteDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBatchDeleteDialog.vue?type=template"() {
    import_vue57 = require("vue");
    _hoisted_113 = {
      key: 0,
      class: "tw-dbatch-subgroup"
    };
    _hoisted_212 = {
      key: 0,
      class: "tw-dbatch-subgroup"
    };
    _hoisted_310 = {
      key: 1,
      class: "tw-loading"
    };
    _hoisted_48 = {
      class: "tw-batch-actions"
    };
    _hoisted_55 = {
      key: 0
    };
    _hoisted_65 = ["onClick"];
  }
});
//! src/Twinkle/modules/ui/TwBatchDeleteDialog.vue
var TwBatchDeleteDialog_default2;
var init_TwBatchDeleteDialog4 = __esm({
  "src/Twinkle/modules/ui/TwBatchDeleteDialog.vue"() {
    init_TwBatchDeleteDialog();
    init_TwBatchDeleteDialog2();
    init_TwBatchDeleteDialog3();
    TwBatchDeleteDialog_default.render = render15;
    TwBatchDeleteDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwBatchDeleteDialog.vue";
    TwBatchDeleteDialog_default.__scopeId = "data-v-f1b435c4";
    TwBatchDeleteDialog_default2 = TwBatchDeleteDialog_default;
  }
});
//! src/Twinkle/modules/twinklebatchdelete.js
var twinklebatchdelete_exports = {};
var import_vue58;
var init_twinklebatchdelete = __esm({
  "src/Twinkle/modules/twinklebatchdelete.js"() {
    "use strict";
    import_vue58 = require("vue");
    init_TwBatchDeleteDialog4();
    init_utc8();
    /*! Twinkle.js - twinklebatchdelete.js */
    (function twinklebatchdelete() {
      Twinkle.batchdelete = () => {
        if (Morebits.userIsSysop && (mw.config.get("wgCurRevisionId") && mw.config.get("wgNamespaceNumber") > 0 || mw.config.get("wgCanonicalSpecialPageName") === "Prefixindex" || mw.config.get("wgCanonicalSpecialPageName") === "BrokenRedirects")) {
          Twinkle.addPortletLink(Twinkle.batchdelete.callback, window.wgULS("批删", "批刪"), "tw-batch", window.wgULS("删除此分类或页面中的所有链接", "刪除此分類或頁面中的所有連結"));
        }
      };
      Twinkle.batchdelete.unlinkCache = {};
      Twinkle.batchdelete.callback = () => {
        var _dialogInstance$expos4, _dialogInstance$expos5, _dialogInstance$expos6;
        const root = document.createElement("div");
        document.body.append(root);
        const listData = (0, import_vue58.reactive)({
          pages: [],
          loaded: false,
          subpagesLoading: false
        });
        let dialogInstance = null;
        const app = (0, import_vue58.createApp)({
          render: () => {
            return (0, import_vue58.h)(TwBatchDeleteDialog_default2, {
              ref: (instance) => {
                dialogInstance = instance;
              },
              title: window.wgULS("批量删除", "批次刪除"),
              reasonList: Twinkle.batchdelete.deletereasonlist,
              appendPunctuation: Morebits.string.appendPunctuation,
              list: listData,
              footerLinks: [{
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#batchdelete")
              }],
              onSubmit: (params, statusContainer) => {
                Twinkle.batchdelete.callback.evaluate(params, statusContainer);
              },
              onLoadSubpages: (titles) => {
                listData.subpagesLoading = true;
                const subpageLister = new Morebits.batchOperation();
                subpageLister.setOption("chunkSize", Twinkle.getPref("batchChunks"));
                subpageLister.setPageList(titles);
                subpageLister.run((pageName) => {
                  const pageTitle = mw.Title.newFromText(pageName);
                  if ([0, 6, 8].includes(pageTitle.namespace)) {
                    subpageLister.workerSuccess();
                    return;
                  }
                  const subpageApi = new Morebits.wiki.api(window.wgULS("正在获取 ", "正在取得 ") + pageName + window.wgULS(" 的子页面", " 的子頁面"), {
                    action: "query",
                    prop: "revisions|info|imageinfo",
                    generator: "allpages",
                    rvprop: "size",
                    inprop: "protection",
                    gapprefix: "".concat(pageTitle.title, "/"),
                    gapnamespace: pageTitle.namespace,
                    gaplimit: "max",
                    // Not used by API, but added for access in onSuccess()
                    pageNameFull: pageName
                  }, (apiobj) => {
                    const xml = apiobj.responseXML;
                    const $pages = $(xml).find("page");
                    const subpageList = [];
                    $pages.each((_index, page) => {
                      const $page = $(page);
                      const ns = $page.attr("ns");
                      const title = $page.attr("title");
                      const isRedir = $page.attr("redirect") === "";
                      const $editprot = $page.find('pr[type="edit"][level="sysop"]');
                      const isProtected = $editprot.length > 0;
                      const size = $page.find("rev").attr("size");
                      const metadata = [];
                      if (isRedir) {
                        metadata[metadata.length] = "redirect";
                      }
                      if (isProtected) {
                        metadata[metadata.length] = window.wgULS("全保护，", "全保護，") + ($editprot.attr("expiry") === "infinity" ? window.wgULS("无限期", "無限期") : "".concat(new Morebits.date($editprot.attr("expiry")).calendar(UTC8_OFFSET_MINUTES), " (UTC+8)")) + window.wgULS("过期", "過期");
                      }
                      if (ns === "6") {
                        metadata[metadata.length] = "".concat(window.wgULS("上传者：", "上傳者：") + $page.find("ii").attr("user"), "，").concat(window.wgULS("最后编辑：", "最後編輯：")).concat($page.find("rev").attr("user"));
                      } else {
                        metadata[metadata.length] = mw.language.convertNumber(size) + window.wgULS("字节", "位元組");
                      }
                      subpageList[subpageList.length] = {
                        title,
                        label: title + (metadata.length ? " (".concat(metadata.join("; "), ")") : ""),
                        isProtected
                      };
                    });
                    if (subpageList.length) {
                      const item = listData.pages.find((pageItem) => {
                        return pageItem.title === apiobj.query.pageNameFull;
                      });
                      if (item) {
                        item.subpages = subpageList;
                      }
                    }
                    subpageLister.workerSuccess();
                  }, null, () => {
                    subpageLister.workerFailure();
                  });
                  subpageApi.post();
                }, () => {
                  listData.subpagesLoading = false;
                });
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
        const statusRoot = (_dialogInstance$expos4 = dialogInstance === null || dialogInstance === void 0 || (_dialogInstance$expos5 = dialogInstance.exposed) === null || _dialogInstance$expos5 === void 0 || (_dialogInstance$expos6 = _dialogInstance$expos5.getStatusRoot) === null || _dialogInstance$expos6 === void 0 ? void 0 : _dialogInstance$expos6.call(_dialogInstance$expos5)) !== null && _dialogInstance$expos4 !== void 0 ? _dialogInstance$expos4 : null;
        if (statusRoot) {
          Morebits.status.init(statusRoot);
        }
        const query = {
          action: "query",
          prop: "revisions|info|imageinfo",
          inprop: "protection",
          rvprop: "size|user"
        };
        if (mw.config.get("wgNamespaceNumber") === 14) {
          query.generator = "categorymembers";
          query.gcmtitle = mw.config.get("wgPageName");
          query.gcmlimit = Twinkle.getPref("batchMax");
        } else if (mw.config.get("wgCanonicalSpecialPageName") === "Prefixindex") {
          query.generator = "allpages";
          query.gaplimit = Twinkle.getPref("batchMax");
          if (mw.util.getParamValue("prefix")) {
            query.gapnamespace = mw.util.getParamValue("namespace");
            query.gapprefix = mw.util.getParamValue("prefix");
          } else {
            let pathSplit = decodeURIComponent(location.pathname).split("/");
            if (pathSplit.length < 3 || pathSplit[2] !== "Special:前缀索引") {
              return;
            }
            const titleSplit = pathSplit[3].split(":");
            query.gapnamespace = mw.config.get("wgNamespaceIds")[titleSplit[0].toLowerCase()];
            if (titleSplit.length < 2 || query.gapnamespace === void 0) {
              query.gapnamespace = 0;
              query.gapprefix = pathSplit.splice(3).join("/");
            } else {
              pathSplit = pathSplit.splice(4);
              pathSplit.splice(0, 0, titleSplit.splice(1).join(":"));
              query.gapprefix = pathSplit.join("/");
            }
          }
        } else if (mw.config.get("wgCanonicalSpecialPageName") === "BrokenRedirects") {
          query.generator = "querypage";
          query.gqppage = "BrokenRedirects";
          query.gqplimit = Twinkle.getPref("batchMax");
        } else {
          query.generator = "links";
          query.titles = mw.config.get("wgPageName");
          query.gpllimit = Twinkle.getPref("batchMax");
        }
        const statelem = new Morebits.status(window.wgULS("抓取页面列表", "抓取頁面列表"));
        const ysarchives_api = new Morebits.wiki.api(window.wgULS("加载中…", "載入中…"), query, (apiobj) => {
          const xml = apiobj.responseXML;
          const $pages = $(xml).find("page").filter(":not([missing])");
          $pages.each((_index, page) => {
            const $page = $(page);
            const ns = $page.attr("ns");
            const title = $page.attr("title");
            const isRedir = $page.attr("redirect") === "";
            const $editprot = $page.find('pr[type="edit"][level="sysop"]');
            const isProtected = $editprot.length > 0;
            const size = $page.find("rev").attr("size");
            const metadata = [];
            if (isRedir) {
              metadata[metadata.length] = window.wgULS("重定向", "重新導向");
            }
            if (isProtected) {
              metadata[metadata.length] = window.wgULS("全保护，", "全保護，") + ($editprot.attr("expiry") === "infinity" ? window.wgULS("无限期", "無限期") : "".concat(new Morebits.date($editprot.attr("expiry")).calendar(UTC8_OFFSET_MINUTES), " (UTC+8)")) + window.wgULS("过期", "過期");
            }
            if (ns === "6") {
              metadata[metadata.length] = "".concat(window.wgULS("上传者：", "上傳者：") + $page.find("ii").attr("user"), "，").concat(window.wgULS("最后编辑：", "最後編輯：")).concat($page.find("rev").attr("user"));
            } else {
              metadata[metadata.length] = mw.language.convertNumber(size) + window.wgULS("字节", "位元組");
            }
            listData.pages.push({
              title,
              label: title + (metadata.length ? "（".concat(metadata.join("，"), "）") : ""),
              isProtected
            });
          });
          listData.loaded = true;
        }, statelem);
        ysarchives_api.post();
      };
      Twinkle.batchdelete.deletereasonlist = [{
        label: window.wgULS("请选择", "請選擇"),
        value: ""
      }, {
        label: window.wgULS("G6：原作者提请删除或清空页面，且页面原作者仅有一人", "G6：原作者提請刪除或清空頁面，且頁面原作者僅有一人"),
        value: window.wgULS("[[LIB:CSD#G6|G6]]：原作者提请删除或清空页面，且页面原作者仅有一人", "[[LIB:CSD#G6|G6]]：原作者提請刪除或清空頁面，且頁面原作者僅有一人")
      }, {
        label: window.wgULS("G9：孤立页面，比如没有主页面的讨论页、指向空页面的重定向等", "G9：孤立頁面，比如沒有主頁面的討論頁、指向空頁面的重新導向等"),
        value: window.wgULS("[[LIB:CSD#G9|G9]]：孤立页面", "[[LIB:CSD#G9|G9]]：孤立頁面")
      }, {
        label: window.wgULS("R1：不能发挥实际作用的重定向。", "R1：不能發揮實際作用的重定向。"),
        value: window.wgULS("[[LIB:CSD#R1|R1]]：不能发挥实际作用的重定向。", "[[LIB:CSD#R1|R1]]：不能發揮實際作用的重定向。")
      }, {
        label: window.wgULS("R2：名称与导向目标代表事物不一致或不完全一致的重定向。", "R2：名稱與導向目標代表事物不一致或不完全一致的重定向。"),
        value: window.wgULS("[[LIB:CSD#R2|R2]]：名称与导向目标代表事物不一致或不完全一致的重定向。", "[[LIB:CSD#R2|R2]]：名稱與導向目標代表事物不一致或不完全一致的重定向。")
      }, {
        label: window.wgULS("F4：可被替代的合理使用文件", "F4：可被替代的合理使用檔案"),
        value: window.wgULS("[[LIB:CSD#F4|F4]]：可被替代的合理使用文件", "[[LIB:CSD#F4|F4]]：可被替代的合理使用檔案")
      }, {
        label: window.wgULS("F5：没有被条目使用的非自由著作权文件、没有填写任何合理使用依据的非自由著作权文件", "F5：沒有被條目使用的非自由版權檔案、沒有填寫任何合理使用依據的非自由版權檔案"),
        value: window.wgULS("[[LIB:CSD#F5|F5]]：没有被条目使用的非自由著作权文件、没有填写任何合理使用依据的非自由著作权文件", "[[LIB:CSD#F5|F5]]：沒有被條目使用的非自由版權檔案、沒有填寫任何合理使用依據的非自由版權檔案")
      }, {
        label: window.wgULS("O1：用户请求删除自己的用户页或其子页面", "O1：使用者請求刪除自己的使用者頁面或其子頁面"),
        value: window.wgULS("[[LIB:CSD#O1|O1]]：用户请求删除自己的[[Help:用户页|用户页]]或其子页面。", "[[LIB:CSD#O1|O1]]：使用者請求刪除自己的[[Help:用户页|使用者頁面]]或其子頁面。")
      }, {
        label: window.wgULS("O2：空的分类（没有条目也没有子分类）", "O2：空的分類（沒有條目也沒有子分類）"),
        value: window.wgULS("[[LIB:CSD#O2|O2]]：空的分类（没有条目也没有子分类）。", "[[LIB:CSD#O2|O2]]：空的分類（沒有條目也沒有子分類）。")
      }, {
        label: window.wgULS("O3：废弃草稿", "O3：廢棄草稿"),
        value: window.wgULS("[[LIB:CSD#O3|O3]]：废弃草稿。", "[[LIB:CSD#O3|O3]]：廢棄草稿。")
      }];
      Twinkle.batchdelete.callback.evaluate = (params, statusContainer) => {
        Morebits.wiki.actionCompleted.notice = window.wgULS("批量删除已完成", "批次刪除已完成");
        if (params.protectedCount > 0 && !confirm(window.wgULS("您正要删除 ", "您正要刪除 ") + mw.language.convertNumber(params.protectedCount) + window.wgULS(" 个全保护页面，您确定吗？", " 個全保護頁面，您確定嗎？"))) {
          return;
        }
        const {
          pages
        } = params;
        const {
          subpages
        } = params;
        const {
          reason
        } = params;
        const delete_page = params.delete_page;
        let delete_talk;
        let delete_redirects;
        let delete_subpages;
        let delete_subpage_redirects;
        let delete_subpage_talks;
        let unlink_subpages;
        if (delete_page) {
          delete_talk = params.delete_talk;
          delete_redirects = params.delete_redirects;
          delete_subpages = params.delete_subpages;
          if (delete_subpages) {
            delete_subpage_redirects = params.delete_subpage_redirects;
            delete_subpage_talks = params.delete_subpage_talks;
            unlink_subpages = params.unlink_subpages;
          }
        }
        const unlink_page = params.unlink_page;
        const unlink_file = params.unlink_file;
        if (!reason) {
          void mw.notify(window.wgULS("您需要给出一个理由", "您需要給出一個理由"), {
            type: "warn",
            tag: "twinklebatchdelete"
          });
          return;
        }
        Morebits.status.init(statusContainer);
        if (pages.length === 0) {
          Morebits.status.error(window.wgULS("错误", "錯誤"), window.wgULS("没有要删除的内容，中止", "沒有要刪除的內容，中止"));
          return;
        }
        const pageDeleter = new Morebits.batchOperation(delete_page ? window.wgULS("正在删除页面", "正在刪除頁面") : window.wgULS("正在启动要求的任务", "正在啟動要求的任務"));
        pageDeleter.setOption("chunkSize", Twinkle.getPref("batchChunks"));
        pageDeleter.setOption("preserveIndividualStatusLines", delete_page);
        pageDeleter.setPageList(pages);
        pageDeleter.run((pageName) => {
          const workerParams = {
            page: pageName,
            delete_page,
            delete_talk,
            delete_redirects,
            unlink_page,
            unlink_file: unlink_file && new RegExp("^".concat(Morebits.namespaceRegex(6), ":"), "i").test(pageName),
            reason,
            pageDeleter
          };
          const ysarchives_page = new Morebits.wiki.page(pageName, window.wgULS("正在删除页面 ", "正在刪除頁面 ") + pageName);
          ysarchives_page.setCallbackParameters(workerParams);
          if (delete_page) {
            ysarchives_page.setEditSummary("".concat(reason, "（批量）"));
            ysarchives_page.setChangeTags(Twinkle.changeTags);
            ysarchives_page.suppressProtectWarning();
            ysarchives_page.deletePage(Twinkle.batchdelete.callbacks.doExtras, pageDeleter.workerFailure);
          } else {
            Twinkle.batchdelete.callbacks.doExtras(ysarchives_page);
          }
        }, () => {
          if (delete_subpages) {
            const subpageDeleter = new Morebits.batchOperation(window.wgULS("正在删除子页面", "正在刪除子頁面"));
            subpageDeleter.setOption("chunkSize", Twinkle.getPref("batchChunks"));
            subpageDeleter.setOption("preserveIndividualStatusLines", true);
            subpageDeleter.setPageList(subpages);
            subpageDeleter.run((pageName) => {
              const workerParams = {
                page: pageName,
                delete_page: true,
                delete_talk: delete_subpage_talks,
                delete_redirects: delete_subpage_redirects,
                unlink_page: unlink_subpages,
                unlink_file: false,
                reason,
                pageDeleter: subpageDeleter
              };
              const ysarchives_page = new Morebits.wiki.page(pageName, window.wgULS("正在删除子页面 ", "正在刪除子頁面 ") + pageName);
              ysarchives_page.setCallbackParameters(workerParams);
              ysarchives_page.setEditSummary("".concat(reason, "（批量）"));
              ysarchives_page.setChangeTags(Twinkle.changeTags);
              ysarchives_page.suppressProtectWarning();
              ysarchives_page.deletePage(Twinkle.batchdelete.callbacks.doExtras, pageDeleter.workerFailure);
            });
          }
        });
      };
      Twinkle.batchdelete.callbacks = {
        // this stupid parameter name is a temporary thing until I implement an overhaul
        // of Morebits.wiki.* callback parameters
        doExtras: (thingWithParameters) => {
          const params = thingWithParameters.parent ? thingWithParameters.parent.getCallbackParameters() : thingWithParameters.getCallbackParameters();
          params.pageDeleter.workerSuccess(thingWithParameters);
          let query;
          let ysarchives_api;
          if (params.unlink_page) {
            Twinkle.batchdelete.unlinkCache = {};
            query = {
              action: "query",
              list: "backlinks",
              blfilterredir: "nonredirects",
              blnamespace: [0],
              bltitle: params.page,
              bllimit: "max"
              // 500 is max for normal users, 5000 for bots and sysops
            };
            ysarchives_api = new Morebits.wiki.api(window.wgULS("正在获取链入", "正在取得連入"), query, Twinkle.batchdelete.callbacks.unlinkBacklinksMain);
            ysarchives_api.params = params;
            ysarchives_api.post();
          }
          if (params.unlink_file) {
            query = {
              action: "query",
              list: "imageusage",
              iutitle: params.page,
              iulimit: "max"
              // 500 is max for normal users, 5000 for bots and sysops
            };
            ysarchives_api = new Morebits.wiki.api(window.wgULS("正在获取文件链入", "正在取得檔案連入"), query, Twinkle.batchdelete.callbacks.unlinkImageInstancesMain);
            ysarchives_api.params = params;
            ysarchives_api.post();
          }
          if (params.delete_page) {
            if (params.delete_redirects) {
              query = {
                action: "query",
                titles: params.page,
                prop: "redirects",
                rdlimit: "max"
                // 500 is max for normal users, 5000 for bots and sysops
              };
              ysarchives_api = new Morebits.wiki.api(window.wgULS("正在获取重定向", "正在取得重新導向"), query, Twinkle.batchdelete.callbacks.deleteRedirectsMain);
              ysarchives_api.params = params;
              ysarchives_api.post();
            }
            if (params.delete_talk) {
              const pageTitle = mw.Title.newFromText(params.page);
              if (pageTitle && pageTitle.namespace % 2 === 0 && pageTitle.namespace !== 2) {
                pageTitle.namespace++;
                query = {
                  action: "query",
                  titles: pageTitle.toText()
                };
                ysarchives_api = new Morebits.wiki.api(window.wgULS("正在检查讨论页面是否存在", "正在檢查討論頁面是否存在"), query, Twinkle.batchdelete.callbacks.deleteTalk);
                ysarchives_api.params = params;
                ysarchives_api.params.talkPage = pageTitle.toText();
                ysarchives_api.post();
              }
            }
          }
        },
        deleteRedirectsMain: (apiobj) => {
          const xml = apiobj.responseXML;
          const pages = $(xml).find("rd").map((_index, element) => {
            return $(element).attr("title");
          }).get();
          if (!pages.length) {
            return;
          }
          const redirectDeleter = new Morebits.batchOperation(window.wgULS("正在删除到 ", "正在刪除到 ") + apiobj.params.page + window.wgULS(" 的重定向", " 的重新導向"));
          redirectDeleter.setOption("chunkSize", Twinkle.getPref("batchChunks"));
          redirectDeleter.setPageList(pages);
          redirectDeleter.run((pageName) => {
            const ysarchives_page = new Morebits.wiki.page(pageName, window.wgULS("正在删除 ", "正在刪除 ") + pageName);
            ysarchives_page.setEditSummary("[[LIB:CSD#G9|G9]]: ".concat(window.wgULS("指向已删页面“", "指向已刪頁面「")).concat(apiobj.params.page).concat(window.wgULS("”的重定向", "」的重新導向")));
            ysarchives_page.setChangeTags(Twinkle.changeTags);
            ysarchives_page.deletePage(redirectDeleter.workerSuccess, redirectDeleter.workerFailure);
          });
        },
        deleteTalk: (apiobj) => {
          const xml = apiobj.responseXML;
          const exists = $(xml).find("page:not([missing])").length > 0;
          if (!exists) {
            return;
          }
          const page = new Morebits.wiki.page(apiobj.params.talkPage, window.wgULS("正在删除页面 ", "正在刪除頁面 ") + apiobj.params.page + window.wgULS(" 的讨论页", " 的討論頁"));
          page.setEditSummary("[[LIB:CSD#G9|G9]]: ".concat(window.wgULS("已删页面“", "已刪頁面「")).concat(apiobj.params.page).concat(window.wgULS("”的[[Help:讨论页|讨论页]]", "」的[[Help:討論頁|討論頁]]")));
          page.setChangeTags(Twinkle.changeTags);
          page.deletePage();
        },
        unlinkBacklinksMain: (apiobj) => {
          const xml = apiobj.responseXML;
          const pages = $(xml).find("bl").map((_index, element) => {
            return $(element).attr("title");
          }).get();
          if (!pages.length) {
            return;
          }
          const unlinker = new Morebits.batchOperation("正在取消到 ".concat(apiobj.params.page).concat(window.wgULS(" 的链入", " 的連入")));
          unlinker.setOption("chunkSize", Twinkle.getPref("batchChunks"));
          unlinker.setPageList(pages);
          unlinker.run((pageName) => {
            const ysarchives_page = new Morebits.wiki.page(pageName, "正在取消 ".concat(pageName).concat(window.wgULS(" 上的链入", " 上的連入")));
            const params = {
              ...apiobj.params
            };
            params.title = pageName;
            params.unlinker = unlinker;
            ysarchives_page.setCallbackParameters(params);
            ysarchives_page.load(Twinkle.batchdelete.callbacks.unlinkBacklinks);
          });
        },
        unlinkBacklinks: (pageobj) => {
          const params = pageobj.getCallbackParameters();
          if (!pageobj.exists()) {
            params.unlinker.workerSuccess(pageobj);
            return;
          }
          let text;
          if (params.title in Twinkle.batchdelete.unlinkCache) {
            text = Twinkle.batchdelete.unlinkCache[params.title];
          } else {
            text = pageobj.getPageText();
          }
          const old_text = text;
          const ysarchives_page = new Morebits.wikitext.page(text);
          text = ysarchives_page.removeLink(params.page).getText();
          Twinkle.batchdelete.unlinkCache[params.title] = text;
          if (text === old_text) {
            params.unlinker.workerSuccess(pageobj);
            return;
          }
          pageobj.setEditSummary(window.wgULS("取消到已删页面", "取消到已刪頁面") + params.page + window.wgULS("的链入", "的連入"));
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setPageText(text);
          pageobj.setCreateOption("nocreate");
          pageobj.setMaxConflictRetries(10);
          pageobj.save(params.unlinker.workerSuccess, params.unlinker.workerFailure);
        },
        unlinkImageInstancesMain: (apiobj) => {
          const xml = apiobj.responseXML;
          const pages = $(xml).find("iu").map((_index, element) => {
            return $(element).attr("title");
          }).get();
          if (!pages.length) {
            return;
          }
          const unlinker = new Morebits.batchOperation("正在取消到 ".concat(apiobj.params.page).concat(window.wgULS(" 的链入", " 的連入")));
          unlinker.setOption("chunkSize", Twinkle.getPref("batchChunks"));
          unlinker.setPageList(pages);
          unlinker.run((pageName) => {
            const ysarchives_page = new Morebits.wiki.page(pageName, "取消 ".concat(pageName).concat(window.wgULS(" 的文件使用", " 的檔案使用")));
            const params = {
              ...apiobj.params
            };
            params.title = pageName;
            params.unlinker = unlinker;
            ysarchives_page.setCallbackParameters(params);
            ysarchives_page.load(Twinkle.batchdelete.callbacks.unlinkImageInstances);
          });
        },
        unlinkImageInstances: (pageobj) => {
          const params = pageobj.getCallbackParameters();
          if (!pageobj.exists()) {
            params.unlinker.workerSuccess(pageobj);
            return;
          }
          const image = params.page.replace(new RegExp("^".concat(Morebits.namespaceRegex(6), ":")), "");
          let text;
          if (params.title in Twinkle.batchdelete.unlinkCache) {
            text = Twinkle.batchdelete.unlinkCache[params.title];
          } else {
            text = pageobj.getPageText();
          }
          const old_text = text;
          const ysarchives_page = new Morebits.wikitext.page(text);
          text = ysarchives_page.commentOutImage(image, window.wgULS("因文件已删，故注解", "因檔案已刪，故註解")).getText();
          Twinkle.batchdelete.unlinkCache[params.title] = text;
          if (text === old_text) {
            pageobj.getStatusElement().error("在 ".concat(pageobj.getPageName(), " 上取消 ").concat(image).concat(window.wgULS(" 的文件使用失败", " 的檔案使用失敗")));
            params.unlinker.workerFailure(pageobj);
            return;
          }
          pageobj.setEditSummary(window.wgULS("取消使用已被删除文件", "取消使用已被刪除檔案") + image + window.wgULS("，因为：", "，因為：") + params.reason);
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setPageText(text);
          pageobj.setCreateOption("nocreate");
          pageobj.setMaxConflictRetries(10);
          pageobj.save(params.unlinker.workerSuccess, params.unlinker.workerFailure);
        }
      };
      Twinkle.addInitCallback(Twinkle.batchdelete, "batchdelete");
    })();
  }
});
var import_vue59;
var import_codex16;
var import_vue60;
var TwBatchUndeleteDialog_default;
var init_TwBatchUndeleteDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBatchUndeleteDialog.vue?type=script"() {
    import_vue59 = require("vue");
    import_codex16 = require("@wikimedia/codex");
    import_vue60 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    init_useShiftClick();
    TwBatchUndeleteDialog_default = /* @__PURE__ */ (0, import_vue59.defineComponent)({
      __name: "TwBatchUndeleteDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        list: {
          type: Array,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue60.ref)(true);
        const undelTalk = (0, import_vue60.ref)(true);
        const reason = (0, import_vue60.ref)("");
        const selectedPages = (0, import_vue60.ref)([]);
        const submitting = (0, import_vue60.ref)(false);
        const statusRef = (0, import_vue60.ref)(null);
        const {
          onShiftClick
        } = useShiftClick();
        (0, import_vue60.watch)(() => props.list, (list) => {
          selectedPages.value = list.map((item) => item.title);
        });
        const protectedCount = (0, import_vue60.computed)(() => props.list.filter((item) => item.isProtected && selectedPages.value.includes(item.title)).length);
        const selectAll = () => {
          selectedPages.value = props.list.map((item) => item.title);
        };
        const selectNone = () => {
          selectedPages.value = [];
        };
        const onToggle = (value, modelValue) => {
          if (Array.isArray(modelValue)) {
            selectedPages.value = modelValue.filter((item) => typeof item === "string");
          } else if (modelValue) {
            selectedPages.value = [...selectedPages.value, value];
          } else {
            selectedPages.value = selectedPages.value.filter((item) => item !== value);
          }
        };
        const primaryAction = (0, import_vue60.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS12, _statusRef$value12;
          if (submitting.value) {
            return;
          }
          if (!reason.value.trim()) {
            void mw.notify("您需要指定理由。", {
              type: "warn",
              tag: "twinklebatchundelete"
            });
            return;
          }
          if (selectedPages.value.length === 0) {
            void mw.notify(uls("请至少选择一个页面。", "請至少選擇一個頁面。"), {
              type: "warn",
              tag: "twinklebatchundelete"
            });
            return;
          }
          submitting.value = true;
          emit("submit", {
            undel_talk: undelTalk.value,
            reason: reason.value.trim(),
            pages: [...selectedPages.value],
            protectedCount: protectedCount.value
          }, (_statusRef$value$getS12 = (_statusRef$value12 = statusRef.value) === null || _statusRef$value12 === void 0 ? void 0 : _statusRef$value12.getStatusRoot()) !== null && _statusRef$value$getS12 !== void 0 ? _statusRef$value$getS12 : null);
        };
        (0, import_vue60.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          undelTalk,
          reason,
          selectedPages,
          submitting,
          statusRef,
          onShiftClick,
          protectedCount,
          selectAll,
          selectNone,
          onToggle,
          primaryAction,
          submit,
          get CdxButton() {
            return import_codex16.CdxButton;
          },
          get CdxCheckbox() {
            return import_codex16.CdxCheckbox;
          },
          get CdxField() {
            return import_codex16.CdxField;
          },
          get CdxTextInput() {
            return import_codex16.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwBatchUndeleteDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBatchUndeleteDialog.vue?type=style&index=0"() {
  }
});
function render16(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue61.openBlock)(), (0, import_vue61.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[3] || (_cache[3] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue61.withCtx)(() => [(0, import_vue61.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.undelTalk,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.undelTalk = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue61.withCtx)(() => [(0, import_vue61.createTextVNode)(
        (0, import_vue61.toDisplayString)($setup.uls("若存在已删除的讨论页，也恢复", "若存在已刪除的討論頁，也恢復")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue61.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue61.withCtx)(() => [..._cache[4] || (_cache[4] = [(0, import_vue61.createTextVNode)(
        "理由：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue61.withCtx)(() => [(0, import_vue61.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.reason,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.reason = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), $props.list.length === 0 ? ((0, import_vue61.openBlock)(), (0, import_vue61.createElementBlock)(
      "div",
      _hoisted_114,
      (0, import_vue61.toDisplayString)($setup.uls("加载中……", "載入中……")),
      1
      /* TEXT */
    )) : ((0, import_vue61.openBlock)(), (0, import_vue61.createElementBlock)(
      import_vue61.Fragment,
      {
        key: 1
      },
      [(0, import_vue61.createElementVNode)(
        "h5",
        null,
        (0, import_vue61.toDisplayString)($setup.uls("待恢复页面", "待恢復頁面")),
        1
        /* TEXT */
      ), (0, import_vue61.createElementVNode)("div", _hoisted_213, [(0, import_vue61.createVNode)($setup["CdxButton"], {
        disabled: $setup.submitting,
        weight: "quiet",
        onClick: $setup.selectAll
      }, {
        default: (0, import_vue61.withCtx)(() => [(0, import_vue61.createTextVNode)(
          (0, import_vue61.toDisplayString)($setup.uls("全选", "全選")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["disabled"]), (0, import_vue61.createVNode)($setup["CdxButton"], {
        disabled: $setup.submitting,
        weight: "quiet",
        onClick: $setup.selectNone
      }, {
        default: (0, import_vue61.withCtx)(() => [(0, import_vue61.createTextVNode)(
          (0, import_vue61.toDisplayString)($setup.uls("全不选", "全不選")),
          1
          /* TEXT */
        )]),
        _: 1
        /* STABLE */
      }, 8, ["disabled"])]), (0, import_vue61.createElementVNode)("div", {
        onClick: _cache[2] || (_cache[2] = (...args) => $setup.onShiftClick && $setup.onShiftClick(...args))
      }, [((0, import_vue61.openBlock)(true), (0, import_vue61.createElementBlock)(
        import_vue61.Fragment,
        null,
        (0, import_vue61.renderList)($props.list, (item) => {
          return (0, import_vue61.openBlock)(), (0, import_vue61.createBlock)($setup["CdxCheckbox"], {
            key: item.title,
            "model-value": $setup.selectedPages,
            "input-value": item.title,
            name: "twinkle-batchundelete-pages",
            disabled: $setup.submitting,
            "onUpdate:modelValue": ($event) => $setup.onToggle(item.title, $event)
          }, {
            default: (0, import_vue61.withCtx)(() => [(0, import_vue61.createElementVNode)(
              "span",
              {
                class: (0, import_vue61.normalizeClass)({
                  "tw-batch-protected": item.isProtected
                })
              },
              (0, import_vue61.toDisplayString)(item.label),
              3
              /* TEXT, CLASS */
            )]),
            _: 2
            /* DYNAMIC */
          }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))])],
      64
      /* STABLE_FRAGMENT */
    )), (0, import_vue61.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue61;
var _hoisted_114;
var _hoisted_213;
var init_TwBatchUndeleteDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBatchUndeleteDialog.vue?type=template"() {
    import_vue61 = require("vue");
    _hoisted_114 = {
      key: 0,
      class: "tw-loading"
    };
    _hoisted_213 = {
      class: "tw-batch-actions"
    };
  }
});
//! src/Twinkle/modules/ui/TwBatchUndeleteDialog.vue
var TwBatchUndeleteDialog_default2;
var init_TwBatchUndeleteDialog4 = __esm({
  "src/Twinkle/modules/ui/TwBatchUndeleteDialog.vue"() {
    init_TwBatchUndeleteDialog();
    init_TwBatchUndeleteDialog2();
    init_TwBatchUndeleteDialog3();
    TwBatchUndeleteDialog_default.render = render16;
    TwBatchUndeleteDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwBatchUndeleteDialog.vue";
    TwBatchUndeleteDialog_default.__scopeId = "data-v-e53e84a1";
    TwBatchUndeleteDialog_default2 = TwBatchUndeleteDialog_default;
  }
});
//! src/Twinkle/modules/twinklebatchundelete.js
var twinklebatchundelete_exports = {};
var import_vue62;
var init_twinklebatchundelete = __esm({
  "src/Twinkle/modules/twinklebatchundelete.js"() {
    "use strict";
    import_vue62 = require("vue");
    init_TwBatchUndeleteDialog4();
    init_utc8();
    /*! Twinkle.js - twinklebatchundelete.js */
    (function twinklebatchundelete() {
      Twinkle.batchundelete = () => {
        if (!Morebits.userIsSysop || !mw.config.get("wgArticleId") || mw.config.get("wgNamespaceNumber") !== mw.config.get("wgNamespaceIds").user && mw.config.get("wgNamespaceNumber") !== mw.config.get("wgNamespaceIds").project) {
          return;
        }
        Twinkle.addPortletLink(Twinkle.batchundelete.callback, window.wgULS("批复", "批復"), "tw-batch-undel", window.wgULS("反删除页面", "反刪除頁面"));
      };
      Twinkle.batchundelete.callback = () => {
        var _dialogInstance$expos7, _dialogInstance$expos8, _dialogInstance$expos9;
        const root = document.createElement("div");
        document.body.append(root);
        const list = (0, import_vue62.reactive)([]);
        let dialogInstance = null;
        const app = (0, import_vue62.createApp)({
          render: () => {
            return (0, import_vue62.h)(TwBatchUndeleteDialog_default2, {
              ref: (instance) => {
                dialogInstance = instance;
              },
              title: window.wgULS("批量反删除", "批次反刪除"),
              list,
              footerLinks: [{
                text: window.wgULS("Twinkle帮助", "Twinkle說明"),
                href: mw.util.getUrl("H:TW/DOC#batchundelete")
              }],
              onSubmit: (params, statusContainer) => {
                Twinkle.batchundelete.callback.evaluate(params, statusContainer);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
        const statusRoot = (_dialogInstance$expos7 = dialogInstance === null || dialogInstance === void 0 || (_dialogInstance$expos8 = dialogInstance.exposed) === null || _dialogInstance$expos8 === void 0 || (_dialogInstance$expos9 = _dialogInstance$expos8.getStatusRoot) === null || _dialogInstance$expos9 === void 0 ? void 0 : _dialogInstance$expos9.call(_dialogInstance$expos8)) !== null && _dialogInstance$expos7 !== void 0 ? _dialogInstance$expos7 : null;
        if (statusRoot) {
          Morebits.status.init(statusRoot);
        }
        const query = {
          action: "query",
          generator: "links",
          prop: "info",
          inprop: "protection",
          titles: mw.config.get("wgPageName"),
          gpllimit: Twinkle.getPref("batchMax")
        };
        const statelem = new Morebits.status(window.wgULS("抓取页面列表", "抓取頁面列表"));
        const ysarchives_api = new Morebits.wiki.api(window.wgULS("加载中…", "載入中…"), query, (apiobj) => {
          const xml = apiobj.responseXML;
          const $pages = $(xml).find("page[missing]");
          var _iterator56 = _createForOfIteratorHelper($pages.toArray()), _step56;
          try {
            for (_iterator56.s(); !(_step56 = _iterator56.n()).done; ) {
              const page = _step56.value;
              const $page = $(page);
              const title = $page.attr("title");
              const $editprot = $page.find('pr[type="create"][level="sysop"]');
              const isProtected = $editprot.length > 0;
              list.push({
                title,
                label: title + (isProtected ? "（".concat(window.wgULS("全保护，", "全保護，")).concat($editprot.attr("expiry") === "infinity" ? window.wgULS("无限期", "無限期") : "".concat(new Morebits.date($editprot.attr("expiry")).calendar(UTC8_OFFSET_MINUTES), " (UTC+8)").concat(window.wgULS("过期", "過期")), "）") : ""),
                isProtected
              });
            }
          } catch (err) {
            _iterator56.e(err);
          } finally {
            _iterator56.f();
          }
        }, statelem);
        ysarchives_api.post();
      };
      Twinkle.batchundelete.callback.evaluate = (params, statusContainer) => {
        Morebits.wiki.actionCompleted.notice = window.wgULS("反删除已完成", "反刪除已完成");
        if (params.protectedCount > 0 && !confirm(window.wgULS("您正要反删除 ", "您正要反刪除 ") + params.protectedCount + window.wgULS(" 个全保护页面，您确定吗？", " 個全保護頁面，您確定嗎？"))) {
          return;
        }
        const {
          pages
        } = params;
        const {
          reason
        } = params;
        const {
          undel_talk
        } = params;
        if (!reason) {
          void mw.notify("您需要指定理由。", {
            type: "warn",
            tag: "twinklebatchundelete"
          });
          return;
        }
        Morebits.status.init(statusContainer);
        if (pages.length === 0) {
          Morebits.status.error(window.wgULS("错误", "錯誤"), window.wgULS("没什么要反删除的，取消操作", "沒什麼要反刪除的，取消操作"));
          return;
        }
        const pageUndeleter = new Morebits.batchOperation(window.wgULS("反删除页面", "反刪除頁面"));
        pageUndeleter.setOption("chunkSize", Twinkle.getPref("batchChunks"));
        pageUndeleter.setOption("preserveIndividualStatusLines", true);
        pageUndeleter.setPageList(pages);
        pageUndeleter.run((pageName) => {
          const pageParams = {
            page: pageName,
            undel_talk,
            reason,
            pageUndeleter
          };
          const ysarchives_page = new Morebits.wiki.page(pageName, window.wgULS("反删除页面", "反刪除頁面") + pageName);
          ysarchives_page.setCallbackParameters(pageParams);
          ysarchives_page.setEditSummary("".concat(reason, " (批量)"));
          ysarchives_page.setChangeTags(Twinkle.changeTags);
          ysarchives_page.suppressProtectWarning();
          ysarchives_page.setMaxRetries(3);
          ysarchives_page.undeletePage(Twinkle.batchundelete.callbacks.doExtras, pageUndeleter.workerFailure);
        });
      };
      Twinkle.batchundelete.callbacks = {
        // this stupid parameter name is a temporary thing until I implement an overhaul
        // of Morebits.wiki.* callback parameters
        doExtras: (thingWithParameters) => {
          const params = thingWithParameters.parent ? thingWithParameters.parent.getCallbackParameters() : thingWithParameters.getCallbackParameters();
          params.pageUndeleter.workerSuccess(thingWithParameters);
          let query;
          let ysarchives_api;
          if (params.undel_talk) {
            const talkpagename = new mw.Title(params.page).getTalkPage().getPrefixedText();
            if (talkpagename !== params.page) {
              query = {
                action: "query",
                prop: "deletedrevisions",
                drvprop: "ids",
                drvlimit: 1,
                titles: talkpagename
              };
              ysarchives_api = new Morebits.wiki.api(window.wgULS("检查讨论页的已删版本", "檢查討論頁的已刪版本"), query, Twinkle.batchundelete.callbacks.undeleteTalk);
              ysarchives_api.params = params;
              ysarchives_api.params.talkPage = talkpagename;
              ysarchives_api.post();
            }
          }
        },
        undeleteTalk: (apiobj) => {
          const xml = apiobj.responseXML;
          const exists = $(xml).find("page:not([missing])").length > 0;
          const delrevs = $(xml).find("rev").attr("revid");
          if (exists || !delrevs) {
            return;
          }
          const page = new Morebits.wiki.page(apiobj.params.talkPage, window.wgULS("正在反删除", "正在反刪除") + apiobj.params.page + window.wgULS("的讨论页", "的討論頁"));
          page.setEditSummary(window.wgULS("反删除“", "反刪除「") + apiobj.params.page + window.wgULS("”的[[Help:讨论页|讨论页]]", "」的[[Help:討論頁|討論頁]]"));
          page.setChangeTags(Twinkle.changeTags);
          page.undeletePage();
        }
      };
      Twinkle.addInitCallback(Twinkle.batchundelete, "batchundelete");
    })();
  }
});
var import_vue63;
var import_codex17;
var import_vue64;
var TwBatchProtectDialog_default;
var init_TwBatchProtectDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBatchProtectDialog.vue?type=script"() {
    import_vue63 = require("vue");
    import_codex17 = require("@wikimedia/codex");
    import_vue64 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    init_useShiftClick();
    TwBatchProtectDialog_default = /* @__PURE__ */ (0, import_vue63.defineComponent)({
      __name: "TwBatchProtectDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        levels: {
          type: Array,
          required: true
        },
        moveLevels: {
          type: Array,
          required: true
        },
        lengths: {
          type: Array,
          required: true
        },
        list: {
          type: Object,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        var _props$levels$find$va, _props$levels$find;
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue64.ref)(true);
        const editmodify = (0, import_vue64.ref)(true);
        const editlevel = (0, import_vue64.ref)((_props$levels$find$va = (_props$levels$find = props.levels.find((level) => level.value === "sysop")) === null || _props$levels$find === void 0 ? void 0 : _props$levels$find.value) !== null && _props$levels$find$va !== void 0 ? _props$levels$find$va : "sysop");
        const editexpiry = (0, import_vue64.ref)("2 days");
        const movemodify = (0, import_vue64.ref)(true);
        const movelevel = (0, import_vue64.ref)("sysop");
        const moveexpiry = (0, import_vue64.ref)("2 days");
        const createmodify = (0, import_vue64.ref)(true);
        const createlevel = (0, import_vue64.ref)("sysop");
        const createexpiry = (0, import_vue64.ref)("infinity");
        const reason = (0, import_vue64.ref)("");
        const selectedPages = (0, import_vue64.ref)([]);
        const submitting = (0, import_vue64.ref)(false);
        const statusRef = (0, import_vue64.ref)(null);
        const {
          onShiftClick
        } = useShiftClick();
        const customExpiries = (0, import_vue64.reactive)({
          edit: [],
          move: [],
          create: []
        });
        const levelsItems = (0, import_vue64.computed)(() => props.levels.map((level) => ({
          value: level.value,
          label: level.label
        })));
        const moveLevelsItems = (0, import_vue64.computed)(() => props.moveLevels.map((level) => ({
          value: level.value,
          label: level.label
        })));
        const expiryItems = (kind) => [...props.lengths.map((length) => ({
          value: length.value,
          label: length.label
        })), ...customExpiries[kind]];
        const editlevelDisabled = (0, import_vue64.computed)(() => !editmodify.value);
        const editexpiryDisabled = (0, import_vue64.computed)(() => !editmodify.value || editlevel.value === "all");
        const movelevelDisabled = (0, import_vue64.computed)(() => !movemodify.value);
        const moveexpiryDisabled = (0, import_vue64.computed)(() => !movemodify.value || movelevel.value === "all");
        const createlevelDisabled = (0, import_vue64.computed)(() => !createmodify.value);
        const createexpiryDisabled = (0, import_vue64.computed)(() => !createmodify.value || createlevel.value === "all");
        (0, import_vue64.watch)(movemodify, (checked) => {
          if (checked) {
            if (editlevelDisabled.value) {
              movelevel.value = "sysop";
              moveexpiry.value = "infinity";
            } else {
              movelevel.value = editlevel.value;
              moveexpiry.value = editexpiry.value;
            }
          }
        });
        const onExpiryChange = (kind, value) => {
          if (value !== "custom") {
            return;
          }
          const custom = prompt(uls("输入自定义终止时间。\n您可以使用相对时间，如“1 minute”或“19 days”，或绝对时间“yyyymmddhhmm”（如“200602011405”是2006年02月01日14：05（北京时间，UTC+8））", "輸入自訂終止時間。\n您可以使用相對時間，如「1 minute」或「19 days」，或絕對時間「yyyymmddhhmm」（如「200602011405」是2006年02月01日14：05（北京時間，UTC+8））"), "");
          const target = kind === "edit" ? editexpiry : kind === "move" ? moveexpiry : createexpiry;
          if (custom) {
            customExpiries[kind].push({
              value: custom,
              label: custom
            });
            target.value = custom;
          } else {
            target.value = "1 day";
          }
        };
        (0, import_vue64.watch)(() => props.list.pages, (list) => {
          selectedPages.value = list.map((item) => item.title);
        });
        const protectedCount = (0, import_vue64.computed)(() => props.list.pages.filter((item) => item.isProtected && selectedPages.value.includes(item.title)).length);
        const selectAll = () => {
          selectedPages.value = props.list.pages.map((item) => item.title);
        };
        const selectNone = () => {
          selectedPages.value = [];
        };
        const onToggle = (value, modelValue) => {
          if (Array.isArray(modelValue)) {
            selectedPages.value = modelValue.filter((item) => typeof item === "string");
          } else if (modelValue) {
            selectedPages.value = [...selectedPages.value, value];
          } else {
            selectedPages.value = selectedPages.value.filter((item) => item !== value);
          }
        };
        const primaryAction = (0, import_vue64.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value
        }));
        const submit = () => {
          var _statusRef$value$getS13, _statusRef$value13;
          if (submitting.value) {
            return;
          }
          if (!reason.value.trim()) {
            void mw.notify("您必须给出一个理由。", {
              type: "warn",
              tag: "twinklebatchprotect"
            });
            return;
          }
          if (selectedPages.value.length === 0) {
            void mw.notify(uls("请至少选择一个页面。", "請至少選擇一個頁面。"), {
              type: "warn",
              tag: "twinklebatchprotect"
            });
            return;
          }
          submitting.value = true;
          emit("submit", {
            reason: reason.value.trim(),
            pages: [...selectedPages.value],
            protectedCount: protectedCount.value,
            editmodify: editmodify.value,
            editlevel: editlevel.value,
            editexpiry: editexpiry.value,
            movemodify: movemodify.value,
            movelevel: movelevel.value,
            moveexpiry: moveexpiry.value,
            createmodify: createmodify.value,
            createlevel: createlevel.value,
            createexpiry: createexpiry.value
          }, (_statusRef$value$getS13 = (_statusRef$value13 = statusRef.value) === null || _statusRef$value13 === void 0 ? void 0 : _statusRef$value13.getStatusRoot()) !== null && _statusRef$value$getS13 !== void 0 ? _statusRef$value$getS13 : null);
        };
        (0, import_vue64.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          editmodify,
          editlevel,
          editexpiry,
          movemodify,
          movelevel,
          moveexpiry,
          createmodify,
          createlevel,
          createexpiry,
          reason,
          selectedPages,
          submitting,
          statusRef,
          onShiftClick,
          customExpiries,
          levelsItems,
          moveLevelsItems,
          expiryItems,
          editlevelDisabled,
          editexpiryDisabled,
          movelevelDisabled,
          moveexpiryDisabled,
          createlevelDisabled,
          createexpiryDisabled,
          onExpiryChange,
          protectedCount,
          selectAll,
          selectNone,
          onToggle,
          primaryAction,
          submit,
          get CdxButton() {
            return import_codex17.CdxButton;
          },
          get CdxCheckbox() {
            return import_codex17.CdxCheckbox;
          },
          get CdxField() {
            return import_codex17.CdxField;
          },
          get CdxSelect() {
            return import_codex17.CdxSelect;
          },
          get CdxTextInput() {
            return import_codex17.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwBatchProtectDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBatchProtectDialog.vue?type=style&index=0"() {
  }
});
function render17(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue65.openBlock)(), (0, import_vue65.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: $props.title,
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[14] || (_cache[14] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.editmodify,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.editmodify = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createTextVNode)(
        (0, import_vue65.toDisplayString)($setup.uls("修改编辑保护", "修改編輯保護")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue65.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue65.withCtx)(() => [..._cache[15] || (_cache[15] = [(0, import_vue65.createTextVNode)(
        "编辑权限：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createVNode)($setup["CdxSelect"], {
        selected: $setup.editlevel,
        "onUpdate:selected": _cache[1] || (_cache[1] = ($event) => $setup.editlevel = $event),
        "menu-items": $setup.levelsItems,
        disabled: $setup.submitting || $setup.editlevelDisabled
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue65.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue65.withCtx)(() => [..._cache[16] || (_cache[16] = [(0, import_vue65.createTextVNode)(
        "终止时间：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createVNode)($setup["CdxSelect"], {
        selected: $setup.editexpiry,
        "onUpdate:selected": [_cache[2] || (_cache[2] = ($event) => $setup.editexpiry = $event), _cache[3] || (_cache[3] = ($event) => $setup.onExpiryChange("edit", $event))],
        "menu-items": $setup.expiryItems("edit"),
        disabled: $setup.submitting || $setup.editexpiryDisabled
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue65.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.movemodify,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.movemodify = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createTextVNode)(
        (0, import_vue65.toDisplayString)($setup.uls("修改移动保护", "修改移動保護")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue65.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue65.withCtx)(() => [..._cache[17] || (_cache[17] = [(0, import_vue65.createTextVNode)(
        "移动权限：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createVNode)($setup["CdxSelect"], {
        selected: $setup.movelevel,
        "onUpdate:selected": _cache[5] || (_cache[5] = ($event) => $setup.movelevel = $event),
        "menu-items": $setup.moveLevelsItems,
        disabled: $setup.submitting || $setup.movelevelDisabled
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue65.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue65.withCtx)(() => [..._cache[18] || (_cache[18] = [(0, import_vue65.createTextVNode)(
        "终止时间：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createVNode)($setup["CdxSelect"], {
        selected: $setup.moveexpiry,
        "onUpdate:selected": [_cache[6] || (_cache[6] = ($event) => $setup.moveexpiry = $event), _cache[7] || (_cache[7] = ($event) => $setup.onExpiryChange("move", $event))],
        "menu-items": $setup.expiryItems("move"),
        disabled: $setup.submitting || $setup.moveexpiryDisabled
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue65.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.createmodify,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => $setup.createmodify = $event),
      disabled: $setup.submitting
    }, {
      default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createTextVNode)(
        (0, import_vue65.toDisplayString)($setup.uls("修改创建保护", "修改建立保護")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue65.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue65.withCtx)(() => [..._cache[19] || (_cache[19] = [(0, import_vue65.createTextVNode)(
        "创建权限：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createVNode)($setup["CdxSelect"], {
        selected: $setup.createlevel,
        "onUpdate:selected": _cache[9] || (_cache[9] = ($event) => $setup.createlevel = $event),
        "menu-items": $setup.levelsItems,
        disabled: $setup.submitting || $setup.createlevelDisabled
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue65.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue65.withCtx)(() => [..._cache[20] || (_cache[20] = [(0, import_vue65.createTextVNode)(
        "终止时间：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createVNode)($setup["CdxSelect"], {
        selected: $setup.createexpiry,
        "onUpdate:selected": [_cache[10] || (_cache[10] = ($event) => $setup.createexpiry = $event), _cache[11] || (_cache[11] = ($event) => $setup.onExpiryChange("create", $event))],
        "menu-items": $setup.expiryItems("create"),
        disabled: $setup.submitting || $setup.createexpiryDisabled
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue65.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue65.withCtx)(() => [..._cache[21] || (_cache[21] = [(0, import_vue65.createTextVNode)(
        "理由（保护日志）",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.reason,
        "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => $setup.reason = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), !$props.list.loaded ? ((0, import_vue65.openBlock)(), (0, import_vue65.createElementBlock)(
      "div",
      _hoisted_115,
      (0, import_vue65.toDisplayString)($setup.uls("加载中……", "載入中……")),
      1
      /* TEXT */
    )) : ((0, import_vue65.openBlock)(), (0, import_vue65.createElementBlock)(
      import_vue65.Fragment,
      {
        key: 1
      },
      [_cache[24] || (_cache[24] = (0, import_vue65.createElementVNode)(
        "h5",
        null,
        "待保护页面",
        -1
        /* CACHED */
      )), (0, import_vue65.createElementVNode)("div", _hoisted_214, [(0, import_vue65.createVNode)($setup["CdxButton"], {
        disabled: $setup.submitting,
        weight: "quiet",
        onClick: $setup.selectAll
      }, {
        default: (0, import_vue65.withCtx)(() => [..._cache[22] || (_cache[22] = [(0, import_vue65.createTextVNode)(
          "全选",
          -1
          /* CACHED */
        )])]),
        _: 1
        /* STABLE */
      }, 8, ["disabled"]), (0, import_vue65.createVNode)($setup["CdxButton"], {
        disabled: $setup.submitting,
        weight: "quiet",
        onClick: $setup.selectNone
      }, {
        default: (0, import_vue65.withCtx)(() => [..._cache[23] || (_cache[23] = [(0, import_vue65.createTextVNode)(
          "全不选",
          -1
          /* CACHED */
        )])]),
        _: 1
        /* STABLE */
      }, 8, ["disabled"])]), (0, import_vue65.createElementVNode)("div", {
        onClick: _cache[13] || (_cache[13] = (...args) => $setup.onShiftClick && $setup.onShiftClick(...args))
      }, [((0, import_vue65.openBlock)(true), (0, import_vue65.createElementBlock)(
        import_vue65.Fragment,
        null,
        (0, import_vue65.renderList)($props.list.pages, (item) => {
          return (0, import_vue65.openBlock)(), (0, import_vue65.createBlock)($setup["CdxCheckbox"], {
            key: item.title,
            "model-value": $setup.selectedPages,
            "input-value": item.title,
            name: "twinkle-batchprotect-pages",
            disabled: $setup.submitting,
            "onUpdate:modelValue": ($event) => $setup.onToggle(item.title, $event)
          }, {
            default: (0, import_vue65.withCtx)(() => [(0, import_vue65.createElementVNode)(
              "span",
              {
                class: (0, import_vue65.normalizeClass)({
                  "tw-batch-protected": item.isProtected
                })
              },
              (0, import_vue65.toDisplayString)(item.label),
              3
              /* TEXT, CLASS */
            )]),
            _: 2
            /* DYNAMIC */
          }, 1032, ["model-value", "input-value", "disabled", "onUpdate:modelValue"]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))])],
      64
      /* STABLE_FRAGMENT */
    )), (0, import_vue65.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue65;
var _hoisted_115;
var _hoisted_214;
var init_TwBatchProtectDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwBatchProtectDialog.vue?type=template"() {
    import_vue65 = require("vue");
    _hoisted_115 = {
      key: 0,
      class: "tw-loading"
    };
    _hoisted_214 = {
      class: "tw-batch-actions"
    };
  }
});
//! src/Twinkle/modules/ui/TwBatchProtectDialog.vue
var TwBatchProtectDialog_default2;
var init_TwBatchProtectDialog4 = __esm({
  "src/Twinkle/modules/ui/TwBatchProtectDialog.vue"() {
    init_TwBatchProtectDialog();
    init_TwBatchProtectDialog2();
    init_TwBatchProtectDialog3();
    TwBatchProtectDialog_default.render = render17;
    TwBatchProtectDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwBatchProtectDialog.vue";
    TwBatchProtectDialog_default.__scopeId = "data-v-2046f0ba";
    TwBatchProtectDialog_default2 = TwBatchProtectDialog_default;
  }
});
//! src/Twinkle/modules/twinklebatchprotect.js
var twinklebatchprotect_exports = {};
var import_vue66;
var init_twinklebatchprotect = __esm({
  "src/Twinkle/modules/twinklebatchprotect.js"() {
    "use strict";
    init_utc8();
    import_vue66 = require("vue");
    init_TwBatchProtectDialog4();
    /*! Twinkle.js - twinklebatchprotect.js */
    (function twinklebatchprotect() {
      Twinkle.batchprotect = () => {
        if (Morebits.userIsSysop && (mw.config.get("wgArticleId") > 0 && [2, 4].includes(mw.config.get("wgNamespaceNumber")) || mw.config.get("wgNamespaceNumber") === 14 || mw.config.get("wgCanonicalSpecialPageName") === "Prefixindex")) {
          Twinkle.addPortletLink(Twinkle.batchprotect.callback, "批保", "tw-pbatch", "批量保护链出页面");
        }
      };
      Twinkle.batchprotect.unlinkCache = {};
      Twinkle.batchprotect.callback = () => {
        var _dialogInstance$expos0, _dialogInstance$expos1, _dialogInstance$expos10;
        const root = document.createElement("div");
        document.body.append(root);
        const listData = (0, import_vue66.reactive)({
          pages: [],
          loaded: false
        });
        let dialogInstance = null;
        const app = (0, import_vue66.createApp)({
          render: () => {
            return (0, import_vue66.h)(TwBatchProtectDialog_default2, {
              ref: (instance) => {
                dialogInstance = instance;
              },
              title: "批保",
              levels: Twinkle.protect.protectionLevels,
              moveLevels: Twinkle.protect.protectionLevels.filter((level) => {
                return level.value !== "autoconfirmed";
              }),
              lengths: Twinkle.protect.protectionLengths,
              list: listData,
              footerLinks: [{
                text: "保护条例",
                href: mw.util.getUrl("LIB:PROT")
              }, {
                text: window.wgULS("帮助文档", "幫助文檔"),
                href: mw.util.getUrl("H:TW/DOC#保护")
              }, {
                text: window.wgULS("问题反馈", "問題反饋"),
                href: mw.util.getUrl("HT:TW")
              }],
              onSubmit: (params, statusContainer) => {
                Twinkle.batchprotect.callback.evaluate(params, statusContainer);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
        const statusRoot = (_dialogInstance$expos0 = dialogInstance === null || dialogInstance === void 0 || (_dialogInstance$expos1 = dialogInstance.exposed) === null || _dialogInstance$expos1 === void 0 || (_dialogInstance$expos10 = _dialogInstance$expos1.getStatusRoot) === null || _dialogInstance$expos10 === void 0 ? void 0 : _dialogInstance$expos10.call(_dialogInstance$expos1)) !== null && _dialogInstance$expos0 !== void 0 ? _dialogInstance$expos0 : null;
        if (statusRoot) {
          Morebits.status.init(statusRoot);
        }
        const query = {
          action: "query",
          prop: "revisions|info|imageinfo",
          rvprop: "size|user",
          inprop: "protection",
          format: "json"
        };
        if (mw.config.get("wgNamespaceNumber") === 14) {
          query.generator = "categorymembers";
          query.gcmtitle = mw.config.get("wgPageName");
          query.gcmlimit = Twinkle.getPref("batchMax");
        } else if (mw.config.get("wgCanonicalSpecialPageName") === "Prefixindex") {
          query.generator = "allpages";
          query.gapnamespace = mw.util.getParamValue("namespace") || document.querySelectorAll("select[name=namespace]")[0].value;
          query.gapprefix = mw.util.getParamValue("prefix") || document.querySelectorAll("input[name=prefix]")[0].value;
          query.gaplimit = Twinkle.getPref("batchMax");
        } else {
          query.generator = "links";
          query.titles = mw.config.get("wgPageName");
          query.gpllimit = Twinkle.getPref("batchMax");
        }
        const statelem = new Morebits.status("抓取页面列表");
        const ysarchives_api = new Morebits.wiki.api("加载中……", query, (apiobj) => {
          const response = apiobj.getResponse();
          const pages = response.query && response.query.pages || [];
          pages.sort(Twinkle.sortByNamespace);
          var _iterator57 = _createForOfIteratorHelper(pages), _step57;
          try {
            for (_iterator57.s(); !(_step57 = _iterator57.n()).done; ) {
              const page = _step57.value;
              const metadata = [];
              const missing = !!page.missing;
              let editProt;
              if (missing) {
                metadata[metadata.length] = "页面不存在";
                editProt = page.protection.findLast((protection) => {
                  return protection.type === "create" && protection.level === "sysop";
                });
              } else {
                if (page.redirect) {
                  metadata[metadata.length] = "重定向";
                }
                if (page.ns === 6) {
                  metadata[metadata.length] = "上传者：".concat(page.imageinfo[0].user, "，最后编辑者：").concat(page.revisions[0].user);
                } else {
                  metadata[metadata.length] = "".concat(mw.language.convertNumber(page.revisions[0].size), "字节");
                }
                editProt = page.protection.findLast((protection) => {
                  return protection.type === "edit" && protection.level === "sysop";
                });
              }
              if (editProt) {
                metadata[metadata.length] = "".concat(missing ? "白纸" : "", "全保护").concat(editProt.expiry === "infinity" ? "（永久）" : "（".concat(new Morebits.date(editProt.expiry).calendar(UTC8_OFFSET_MINUTES), " (UTC+8)过期）"));
              }
              const {
                title
              } = page;
              listData.pages.push({
                title,
                label: title + (metadata.length > 0 ? " (".concat(metadata.join("; "), ")") : ""),
                isProtected: !!editProt
              });
            }
          } catch (err) {
            _iterator57.e(err);
          } finally {
            _iterator57.f();
          }
          listData.loaded = true;
        }, statelem);
        ysarchives_api.post();
      };
      Twinkle.batchprotect.currentProtectCounter = 0;
      Twinkle.batchprotect.currentprotector = 0;
      Twinkle.batchprotect.callback.evaluate = (params, statusContainer) => {
        var _params$editexpiry, _params$moveexpiry, _params$createexpiry;
        Morebits.wiki.actionCompleted.notice = "批量保护完成";
        params.editexpiry = normalizeExpiry((_params$editexpiry = params.editexpiry) !== null && _params$editexpiry !== void 0 ? _params$editexpiry : "");
        params.moveexpiry = normalizeExpiry((_params$moveexpiry = params.moveexpiry) !== null && _params$moveexpiry !== void 0 ? _params$moveexpiry : "");
        params.createexpiry = normalizeExpiry((_params$createexpiry = params.createexpiry) !== null && _params$createexpiry !== void 0 ? _params$createexpiry : "");
        if (params.protectedCount > 0 && !confirm("您即将对".concat(mw.language.convertNumber(params.protectedCount), "个全保护页面进行操作。您确定吗？"))) {
          return;
        }
        if (!params.reason) {
          void mw.notify("您必须给出一个理由。", {
            type: "warn",
            tag: "twinklebatchprotect"
          });
          return;
        }
        Morebits.status.init(statusContainer);
        if (params.pages.length === 0) {
          Morebits.status.error("Error", "待保护页面不存在，程序终止");
          return;
        }
        const batchOperation = new Morebits.batchOperation("应用保护设置");
        batchOperation.setOption("chunkSize", Twinkle.getPref("batchChunks"));
        batchOperation.setOption("preserveIndividualStatusLines", true);
        batchOperation.setPageList(params.pages);
        batchOperation.run((pageName) => {
          const query = {
            action: "query",
            titles: pageName,
            format: "json"
          };
          const ysarchives_api = new Morebits.wiki.api("正在检查页面“".concat(pageName, "”是否存在"), query, Twinkle.batchprotect.callbacks.main, null, batchOperation.workerFailure);
          ysarchives_api.params = {
            page: pageName,
            batchOperation,
            ...params
          };
          ysarchives_api.post();
        });
      };
      Twinkle.batchprotect.callbacks = {
        main: (apiobj) => {
          const response = apiobj.getResponse();
          if (response.query.normalized) {
            apiobj.params.page = response.query.normalized[0].to;
          }
          const exists = !response.query.pages[0].missing;
          const page = new Morebits.wiki.page(apiobj.params.page, "正在保护".concat(apiobj.params.page));
          let takenAction = false;
          if (exists && apiobj.params.editmodify) {
            page.setEditProtection(apiobj.params.editlevel, apiobj.params.editexpiry);
            takenAction = true;
          }
          if (exists && apiobj.params.movemodify) {
            page.setMoveProtection(apiobj.params.movelevel, apiobj.params.moveexpiry);
            takenAction = true;
          }
          if (!exists && apiobj.params.createmodify) {
            page.setCreateProtection(apiobj.params.createlevel, apiobj.params.createexpiry);
            takenAction = true;
          }
          if (!takenAction) {
            Morebits.status.warn("正在保护“".concat(apiobj.params.page), "”页面".concat(exists ? "存在" : "不存在", "；无事可做，跳过"));
            apiobj.params.batchOperation.workerFailure(apiobj);
            return;
          }
          page.setEditSummary(apiobj.params.reason);
          page.setChangeTags(Twinkle.changeTags);
          page.protect(apiobj.params.batchOperation.workerSuccess, apiobj.params.batchOperation.workerFailure);
        }
      };
      Twinkle.addInitCallback(Twinkle.batchprotect, "batchprotect");
    })();
  }
});
var import_vue67;
var import_codex18;
var import_vue68;
var TwCloseDialog_default;
var init_TwCloseDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwCloseDialog.vue?type=script"() {
    import_vue67 = require("vue");
    import_codex18 = require("@wikimedia/codex");
    import_vue68 = require("vue");
    init_TwDialog4();
    init_TwStatus4();
    init_useUls();
    TwCloseDialog_default = /* @__PURE__ */ (0, import_vue67.defineComponent)({
      __name: "TwCloseDialog",
      props: {
        title: {
          type: String,
          required: true
        },
        section: {
          type: String,
          required: true
        },
        groups: {
          type: Array,
          required: true
        },
        defaultCode: {
          type: String,
          required: false
        },
        initialNoop: {
          type: Boolean,
          required: true
        },
        showTalkpage: {
          type: Boolean,
          required: true
        },
        footerLinks: {
          type: Array,
          required: true
        }
      },
      emits: ["submit", "close"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        var _props$defaultCode;
        __expose();
        const props = __props;
        const emit = __emit;
        const open = (0, import_vue68.ref)(true);
        const selectedCode = (0, import_vue68.ref)((_props$defaultCode = props.defaultCode) !== null && _props$defaultCode !== void 0 ? _props$defaultCode : null);
        const sdreason = (0, import_vue68.ref)("");
        const remark = (0, import_vue68.ref)("");
        const noop = (0, import_vue68.ref)(props.initialNoop);
        const talkpage = (0, import_vue68.ref)(true);
        const redirects = (0, import_vue68.ref)(true);
        const submitting = (0, import_vue68.ref)(false);
        const statusRef = (0, import_vue68.ref)(null);
        const options = (0, import_vue68.computed)(() => props.groups.flatMap((group) => group.items));
        const currentOption = (0, import_vue68.computed)(() => {
          var _options$value$find;
          return (_options$value$find = options.value.find((item) => item.value === selectedCode.value)) !== null && _options$value$find !== void 0 ? _options$value$find : null;
        });
        const currentAction = (0, import_vue68.computed)(() => {
          var _currentOption$value;
          return (_currentOption$value = currentOption.value) === null || _currentOption$value === void 0 ? void 0 : _currentOption$value.action;
        });
        const noopDisabled = (0, import_vue68.computed)(() => props.initialNoop || currentAction.value === "noop");
        const talkpageDisabled = (0, import_vue68.computed)(() => noop.value || props.initialNoop || currentAction.value === "noop" || currentAction.value === "keep");
        const redirectsDisabled = (0, import_vue68.computed)(() => noop.value || props.initialNoop || currentAction.value === "noop" || currentAction.value === "keep");
        const showSdreason = (0, import_vue68.computed)(() => selectedCode.value === "sd" && currentAction.value !== "noop" && !noop.value);
        const menuItems = (0, import_vue68.computed)(() => {
          const items = [];
          var _iterator58 = _createForOfIteratorHelper(props.groups.entries()), _step58;
          try {
            for (_iterator58.s(); !(_step58 = _iterator58.n()).done; ) {
              const [groupIndex, group] = _step58.value;
              items.push({
                value: "__group_".concat(groupIndex),
                label: group.label,
                disabled: true
              });
              var _iterator59 = _createForOfIteratorHelper(group.items), _step59;
              try {
                for (_iterator59.s(); !(_step59 = _iterator59.n()).done; ) {
                  const item = _step59.value;
                  const menuItem = {
                    value: item.value,
                    label: item.label
                  };
                  if (item.disabled) {
                    menuItem.disabled = item.disabled;
                  }
                  items.push(menuItem);
                }
              } catch (err) {
                _iterator59.e(err);
              } finally {
                _iterator59.f();
              }
            }
          } catch (err) {
            _iterator58.e(err);
          } finally {
            _iterator58.f();
          }
          return items;
        });
        const applyOperationState = () => {
          if (noop.value || currentAction.value === "keep") {
            talkpage.value = false;
            redirects.value = false;
          } else {
            talkpage.value = true;
            redirects.value = true;
          }
        };
        (0, import_vue68.watch)(selectedCode, () => {
          if (props.initialNoop || currentAction.value === "noop") {
            noop.value = true;
          } else {
            noop.value = false;
          }
          applyOperationState();
        }, {
          immediate: true
        });
        (0, import_vue68.watch)(noop, applyOperationState);
        const primaryAction = (0, import_vue68.computed)(() => ({
          label: uls("提交", "提交"),
          actionType: "progressive",
          disabled: submitting.value || currentOption.value === null
        }));
        const submit = () => {
          var _statusRef$value$getS14, _statusRef$value14;
          if (submitting.value || currentOption.value === null) {
            return;
          }
          submitting.value = true;
          emit("submit", {
            title: props.title,
            code: typeof selectedCode.value === "string" ? selectedCode.value : null,
            remark: remark.value,
            sdreason: sdreason.value,
            section: Number.parseInt(props.section, 10),
            parentSection: void 0,
            messageData: currentOption.value,
            talkpage: props.showTalkpage && talkpage.value,
            redirects: redirects.value,
            noop: noop.value
          }, (_statusRef$value$getS14 = (_statusRef$value14 = statusRef.value) === null || _statusRef$value14 === void 0 ? void 0 : _statusRef$value14.getStatusRoot()) !== null && _statusRef$value$getS14 !== void 0 ? _statusRef$value$getS14 : null);
        };
        (0, import_vue68.watch)(open, (value) => {
          if (!value) {
            emit("close");
          }
        });
        const __returned__ = {
          props,
          emit,
          open,
          selectedCode,
          sdreason,
          remark,
          noop,
          talkpage,
          redirects,
          submitting,
          statusRef,
          options,
          currentOption,
          currentAction,
          noopDisabled,
          talkpageDisabled,
          redirectsDisabled,
          showSdreason,
          menuItems,
          applyOperationState,
          primaryAction,
          submit,
          get CdxCheckbox() {
            return import_codex18.CdxCheckbox;
          },
          get CdxField() {
            return import_codex18.CdxField;
          },
          get CdxSelect() {
            return import_codex18.CdxSelect;
          },
          get CdxTextInput() {
            return import_codex18.CdxTextInput;
          },
          TwDialog: TwDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
function render18(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue69.openBlock)(), (0, import_vue69.createBlock)($setup["TwDialog"], {
    open: $setup.open,
    title: "关闭存废讨论 · ".concat($props.title),
    "script-name": "Twinkle",
    "footer-links": $props.footerLinks,
    "primary-action": $setup.primaryAction,
    "onUpdate:open": _cache[6] || (_cache[6] = ($event) => $setup.open = $event),
    onPrimary: $setup.submit
  }, {
    default: (0, import_vue69.withCtx)(() => [(0, import_vue69.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue69.withCtx)(() => [..._cache[7] || (_cache[7] = [(0, import_vue69.createTextVNode)(
        "处理结果：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue69.withCtx)(() => [(0, import_vue69.createVNode)($setup["CdxSelect"], {
        selected: $setup.selectedCode,
        "onUpdate:selected": _cache[0] || (_cache[0] = ($event) => $setup.selectedCode = $event),
        "menu-items": $setup.menuItems,
        disabled: $setup.submitting
      }, null, 8, ["selected", "menu-items", "disabled"])]),
      _: 1
      /* STABLE */
    }), $setup.showSdreason ? ((0, import_vue69.openBlock)(), (0, import_vue69.createBlock)($setup["CdxField"], {
      key: 0
    }, {
      label: (0, import_vue69.withCtx)(() => [..._cache[8] || (_cache[8] = [(0, import_vue69.createTextVNode)(
        "速删理由：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue69.withCtx)(() => [(0, import_vue69.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.sdreason,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.sdreason = $event),
        disabled: $setup.submitting,
        placeholder: "用于删除日志，使用{{delete}}的参数格式，例如 A1 或 A1|G1"
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    })) : (0, import_vue69.createCommentVNode)("v-if", true), (0, import_vue69.createVNode)($setup["CdxField"], null, {
      label: (0, import_vue69.withCtx)(() => [..._cache[9] || (_cache[9] = [(0, import_vue69.createTextVNode)(
        "补充说明：",
        -1
        /* CACHED */
      )])]),
      default: (0, import_vue69.withCtx)(() => [(0, import_vue69.createVNode)($setup["CdxTextInput"], {
        modelValue: $setup.remark,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.remark = $event),
        disabled: $setup.submitting
      }, null, 8, ["modelValue", "disabled"])]),
      _: 1
      /* STABLE */
    }), (0, import_vue69.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.noop,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.noop = $event),
      disabled: $setup.noopDisabled || $setup.submitting
    }, {
      default: (0, import_vue69.withCtx)(() => [(0, import_vue69.createTextVNode)(
        (0, import_vue69.toDisplayString)($setup.uls("只关闭讨论，不进行其他操作", "只關閉討論，不進行其他操作")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), $props.showTalkpage ? ((0, import_vue69.openBlock)(), (0, import_vue69.createBlock)($setup["CdxCheckbox"], {
      key: 1,
      modelValue: $setup.talkpage,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.talkpage = $event),
      disabled: $setup.talkpageDisabled || $setup.submitting
    }, {
      default: (0, import_vue69.withCtx)(() => [(0, import_vue69.createTextVNode)(
        (0, import_vue69.toDisplayString)($setup.uls("删除关联的讨论页", "刪除關聯的討論頁")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"])) : (0, import_vue69.createCommentVNode)("v-if", true), (0, import_vue69.createVNode)($setup["CdxCheckbox"], {
      modelValue: $setup.redirects,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.redirects = $event),
      disabled: $setup.redirectsDisabled || $setup.submitting
    }, {
      default: (0, import_vue69.withCtx)(() => [(0, import_vue69.createTextVNode)(
        (0, import_vue69.toDisplayString)($setup.uls("删除重定向页", "刪除重定向頁")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["modelValue", "disabled"]), (0, import_vue69.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    )]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "footer-links", "primary-action"]);
}
var import_vue69;
var init_TwCloseDialog2 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwCloseDialog.vue?type=template"() {
    import_vue69 = require("vue");
  }
});
//! src/Twinkle/modules/ui/TwCloseDialog.vue
var TwCloseDialog_default2;
var init_TwCloseDialog3 = __esm({
  "src/Twinkle/modules/ui/TwCloseDialog.vue"() {
    init_TwCloseDialog();
    init_TwCloseDialog2();
    TwCloseDialog_default.render = render18;
    TwCloseDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwCloseDialog.vue";
    TwCloseDialog_default2 = TwCloseDialog_default;
  }
});
//! src/Twinkle/modules/twinkleclose.js
var twinkleclose_exports = {};
var import_vue70;
var init_twinkleclose = __esm({
  "src/Twinkle/modules/twinkleclose.js"() {
    "use strict";
    import_vue70 = require("vue");
    init_TwCloseDialog3();
    /*! Twinkle.js - twinkleclose.js */
    (function twinkleclose() {
      const $body = $("body");
      Twinkle.close = () => {
        if (Twinkle.getPref("XfdClose") === "hide" || !/^有兽档案馆([_ ]talk)?:存废讨论\/记录(?:\/\d+){3}$/.test(mw.config.get("wgPageName"))) {
          return;
        }
        mw.hook("wikipage.content").add((item) => {
          if (item.attr("id") === "mw-content-text") {
            Twinkle.close.addLinks();
          }
        });
      };
      Twinkle.close.addLinks = () => {
        const spanTag = (color, content) => {
          const span = document.createElement("span");
          span.style.color = color;
          span.appendChild(document.createTextNode(content));
          return span;
        };
        $body.find("h1:has(.mw-headline),h2:has(.mw-headline),h3:has(.mw-headline),h4:has(.mw-headline),h5:has(.mw-headline),h6:has(.mw-headline)", "#bodyContent").each((index, element) => {
          element.dataset.section = index + 1;
        });
        const selector = ":has(.mw-headline a:only-of-type):not(:has(+ div.NavFrame))";
        const titles = $body.find("#bodyContent").find("h2".concat(selector, ":not(:has(+ p + h3)), h3").concat(selector));
        const delNode = document.createElement("strong");
        const delLink = document.createElement("a");
        delLink.appendChild(spanTag("Black", "["));
        delLink.appendChild(spanTag("Red", window.wgULS("关闭讨论", "關閉討論")));
        delLink.appendChild(spanTag("Black", "]"));
        delNode.appendChild(delLink);
        var _iterator60 = _createForOfIteratorHelper(titles), _step60;
        try {
          for (_iterator60.s(); !(_step60 = _iterator60.n()).done; ) {
            const current = _step60.value;
            const headlinehref = $(current).find(".mw-headline a:not(.ext-discussiontools-init-section-subscribe-link)").attr("href");
            if (headlinehref !== void 0) {
              let title = null;
              if (headlinehref.includes("redlink=1")) {
                title = headlinehref.slice(19, -22);
              } else {
                const m = headlinehref.match(/\/wiki\/([^?]+)/, "$1");
                if (m !== null) {
                  [, title] = m;
                }
              }
              if (title !== null) {
                title = decodeURIComponent(title);
                title = title.replace(/_/g, " ");
                const pagenotexist = $(current).find(".mw-headline a").hasClass("new");
                const {
                  section
                } = current.dataset;
                const [node] = current.querySelectorAll(".mw-headline");
                node.appendChild(document.createTextNode(" "));
                const tmpNode = delNode.cloneNode(true);
                tmpNode.firstChild.href = "#".concat(section);
                $(tmpNode.firstChild).on("click", () => {
                  Twinkle.close.callback(title, section, pagenotexist);
                  return false;
                });
                node.appendChild(tmpNode);
              }
            }
          }
        } catch (err) {
          _iterator60.e(err);
        } finally {
          _iterator60.f();
        }
      };
      Twinkle.close.codes = [{
        key: window.wgULS("请求无效", "請求無效"),
        value: {
          ir: {
            label: window.wgULS("请求无效", "請求無效"),
            action: "keep"
          },
          rep: {
            label: window.wgULS("重复提出，无效", "重複提出，無效"),
            action: "keep"
          },
          ne: {
            label: window.wgULS("目标页面或文件不存在，无效", "目標頁面或檔案不存在，無效"),
            action: "keep"
          },
          nq: {
            label: window.wgULS("提删者未获取提删资格，无效", "提刪者未取得提刪資格，無效"),
            action: "keep"
          }
        }
      }, {
        key: "保留",
        value: {
          k: {
            label: "保留",
            action: "keep",
            adminonly: true
          },
          sk: {
            label: "快速保留",
            action: "keep"
          },
          tk: {
            label: window.wgULS("暂时保留，改挂维护模板（关注度等）", "暫時保留，改掛維護模板（關注度等）"),
            value: window.wgULS("暂时保留", "暫時保留"),
            action: "keep"
          },
          rr: {
            label: window.wgULS("请求理由消失", "請求理由消失"),
            action: "keep",
            selected: Twinkle.getPref("XfdClose") === "nonadminonly"
          },
          dan: {
            label: window.wgULS("删后重建", "刪後重建"),
            action: "keep",
            adminonly: true
          }
        }
      }, {
        key: window.wgULS("删除", "刪除"),
        value: {
          d: {
            label: window.wgULS("删除", "刪除"),
            action: "del",
            adminonly: true,
            selected: Twinkle.getPref("XfdClose") === "all"
          },
          ic: {
            label: window.wgULS("图像因侵权被删", "圖像因侵權被刪"),
            action: "del",
            adminonly: true
          }
        }
      }, {
        key: window.wgULS("快速删除", "快速刪除"),
        value: {
          sd: {
            label: window.wgULS("快速删除", "快速刪除"),
            action: "del"
          },
          lssd: {
            label: window.wgULS("无来源或著作权信息，快速删除", "無來源或版權資訊，快速刪除"),
            action: "del"
          },
          svg: {
            label: window.wgULS("已改用SVG图形，快速删除", "已改用SVG圖形，快速刪除"),
            action: "del"
          },
          drep: {
            label: window.wgULS("多次被删除，条目锁定", "多次被刪除，條目鎖定"),
            action: "del",
            adminonly: true
          }
        }
      }, {
        key: window.wgULS("其他处理方法", "其他處理方法"),
        value: {
          c: {
            label: window.wgULS("转交侵权", "轉交侵權"),
            action: "noop"
          },
          r: {
            label: "重定向",
            action: "keep",
            adminonly: true
          },
          cr: {
            label: window.wgULS("分类重定向", "分類重定向"),
            action: "keep",
            adminonly: true
          },
          m: {
            label: window.wgULS("移动", "移動"),
            action: "keep",
            adminonly: true
          },
          merge: {
            label: window.wgULS("并入", "併入"),
            action: "keep",
            adminonly: true
          },
          mergeapproved: {
            label: window.wgULS("允许并入", "允許併入"),
            action: "keep",
            adminonly: true
          },
          nc: {
            label: window.wgULS("无共识暂时保留", "無共識暫時保留"),
            value: window.wgULS("无共识", "無共識"),
            action: "keep"
          }
        }
      }];
      Twinkle.close.callback = (title, section, noop) => {
        var _options$find$value, _options$find, _options$find2;
        const root = document.createElement("div");
        document.body.append(root);
        const groups = Twinkle.close.codes.map((group) => {
          return {
            label: group.key,
            items: Object.entries(group.value).map(([key, itemProperties]) => {
              return {
                value: key,
                label: "".concat(key, "：").concat(itemProperties.label),
                action: itemProperties.action,
                disabled: Twinkle.getPref("XfdClose") !== "all" && itemProperties.adminonly || itemProperties.disabled,
                selected: itemProperties.selected
              };
            })
          };
        });
        const options = groups.flatMap((group) => {
          return group.items;
        });
        const defaultCode = (_options$find$value = (_options$find = options.find((item) => {
          return item.selected && !item.disabled;
        })) === null || _options$find === void 0 ? void 0 : _options$find.value) !== null && _options$find$value !== void 0 ? _options$find$value : (_options$find2 = options.find((item) => {
          return !item.disabled;
        })) === null || _options$find2 === void 0 ? void 0 : _options$find2.value;
        const showTalkpage = new mw.Title(title).namespace % 2 === 0 && new mw.Title(title).namespace !== 2;
        const app = (0, import_vue70.createApp)({
          render: () => {
            return (0, import_vue70.h)(TwCloseDialog_default2, {
              title,
              section,
              groups,
              defaultCode,
              initialNoop: noop,
              showTalkpage,
              footerLinks: [{
                text: "存废讨论设置",
                href: mw.util.getUrl("H:TW/PREF#关闭存废讨论")
              }, {
                text: "Twinkle帮助",
                href: mw.util.getUrl("H:TW/DOC#关闭存废讨论")
              }],
              onSubmit: (params, statusContainer) => {
                Twinkle.close.callback.evaluate(params, statusContainer);
              },
              onClose: () => {
                app.unmount();
                root.remove();
              }
            });
          }
        });
        app.mount(root);
      };
      Twinkle.close.callback.evaluate = (params, statusContainer) => {
        const {
          noop,
          messageData,
          code
        } = params;
        Morebits.status.init(statusContainer);
        Morebits.wiki.actionCompleted.notice = "操作完成";
        if (noop || messageData.action === "noop") {
          Twinkle.close.callbacks.talkend(params);
        } else {
          switch (messageData.action) {
            case "del":
              Twinkle.close.callbacks.del(params);
              break;
            case "keep": {
              const ysarchives_page = new Morebits.wiki.page(params.title, "移除存废讨论模板");
              ysarchives_page.setCallbackParameters(params);
              ysarchives_page.load(Twinkle.close.callbacks.keep);
              break;
            }
            default:
              void mw.notify("关闭存废讨论：未定义 ".concat(code), {
                type: "warn",
                tag: "twinkleclose"
              });
          }
        }
      };
      Twinkle.close.callbacks = {
        del: (params) => {
          let query;
          let ysarchives_api;
          Morebits.wiki.addCheckpoint();
          const page = new Morebits.wiki.page(params.title, "删除页面");
          if (params.code === "sd") {
            Twinkle.speedy.callbacks.parseWikitext(params.title, "{{delete|".concat(params.sdreason, "}}"), (reason) => {
              reason = prompt("输入删除理由，或点击确定以接受自动生成的：", reason);
              if (reason === null) {
                page.getStatusElement().warn("没有执行删除");
                Twinkle.close.callbacks.talkend(params);
              } else {
                page.setEditSummary(reason);
                page.setChangeTags(Twinkle.changeTags);
                page.deletePage(() => {
                  page.getStatusElement().info("完成");
                  Twinkle.close.callbacks.talkend(params);
                });
              }
            });
          } else {
            page.setEditSummary("存废讨论通过：[[".concat(mw.config.get("wgPageName"), "#").concat(params.title, "]]"));
            page.setChangeTags(Twinkle.changeTags);
            page.deletePage(() => {
              page.getStatusElement().info("完成");
              Twinkle.close.callbacks.talkend(params);
            });
          }
          if (params.redirects) {
            query = {
              action: "query",
              titles: params.title,
              prop: "redirects",
              rdlimit: "max"
              // 500 is max for normal users, 5000 for bots and sysops
            };
            ysarchives_api = new Morebits.wiki.api("正在获取重定向", query, Twinkle.close.callbacks.deleteRedirectsMain);
            ysarchives_api.params = params;
            ysarchives_api.post();
          }
          if (params.talkPage) {
            const pageTitle = mw.Title.newFromText(params.title);
            if (pageTitle && pageTitle.namespace % 2 === 0 && pageTitle.namespace !== 2) {
              pageTitle.namespace++;
              query = {
                action: "query",
                titles: pageTitle.toText()
              };
              ysarchives_api = new Morebits.wiki.api("正在检查讨论页面是否存在", query, Twinkle.close.callbacks.deleteTalk);
              ysarchives_api.params = params;
              ysarchives_api.apiobj.params.talkPage = pageTitle.toText();
              ysarchives_api.post();
            }
          }
          Morebits.wiki.removeCheckpoint();
        },
        deleteRedirectsMain: (apiobj) => {
          const xml = apiobj.responseXML;
          const pages = $(xml).find("rd").map((_index, element) => {
            return $(element).attr("title");
          }).get();
          if (pages.length === 0) {
            return;
          }
          const redirectDeleter = new Morebits.batchOperation(window.wgULS("正在删除到 ", "正在刪除到 ") + apiobj.params.title + window.wgULS(" 的重定向", " 的重新導向"));
          redirectDeleter.setOption("chunkSize", Twinkle.getPref("batchdeleteChunks"));
          redirectDeleter.setPageList(pages);
          redirectDeleter.run((pageName) => {
            const ysarchives_page = new Morebits.wiki.page(pageName, window.wgULS("正在删除 ", "正在刪除 ") + pageName);
            ysarchives_page.setEditSummary("[[LIB:CSD#G5|G5]]：".concat(window.wgULS("指向已删页面“", "指向已刪頁面「")).concat(apiobj.params.title).concat(window.wgULS("”的重定向", "」的重新導向")));
            ysarchives_page.setChangeTags(Twinkle.changeTags);
            ysarchives_page.deletePage(redirectDeleter.workerSuccess, redirectDeleter.workerFailure);
          });
        },
        deleteTalk: (apiobj) => {
          const xml = apiobj.responseXML;
          const exists = $(xml).find("page:not([missing])").length > 0;
          if (!exists) {
            return;
          }
          const page = new Morebits.wiki.page(apiobj.params.talkPage, window.wgULS("正在删除页面 ", "正在刪除頁面 ") + apiobj.params.title + window.wgULS(" 的讨论页", " 的討論頁"));
          page.setEditSummary("[[LIB:CSD#G5|G5]]：".concat(window.wgULS("已删页面“", "已刪頁面「")).concat(apiobj.params.title).concat(window.wgULS("”的[[Help:讨论页|讨论页]]", "」的[[Help:討論頁|討論頁]]")));
          page.setChangeTags(Twinkle.changeTags);
          page.deletePage();
        },
        keep: (pageobj) => {
          const statelem = pageobj.getStatusElement();
          if (!pageobj.exists()) {
            statelem.error("页面不存在，可能已被删除");
            return;
          }
          const text = pageobj.getPageText();
          const params = pageobj.getCallbackParameters();
          const pagetitle = mw.Title.newFromText(params.title);
          if (pagetitle.getNamespaceId() % 2 === 0) {
            const talkpagetitle = new mw.Title(pagetitle.getMainText(), pagetitle.getNamespaceId() + 1);
            const talkpage = new Morebits.wiki.page(talkpagetitle.toString(), window.wgULS("标记讨论页", "標記討論頁"));
            const reason = params.messageData.value || params.messageData.label;
            const vfdkept = "{{Old vfd multi|".concat(mw.config.get("wgPageName").split("/").slice(2).join("/"), "|").concat(reason, "}}\n");
            talkpage.setPrependText(vfdkept);
            talkpage.setEditSummary("[[".concat(mw.config.get("wgPageName"), "#").concat(params.title, "]]：").concat(reason));
            talkpage.setChangeTags(Twinkle.changeTags);
            talkpage.setCreateOption("recreate");
            talkpage.prepend();
          }
          let newtext = text.replace(/<noinclude>\s*\{\{([rsaiftcmv]fd)(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}\s*<\/noinclude>\s*/gi, "");
          newtext = newtext.replace(/\{\{([rsaiftcmv]fd)(\|(?:\{\{[^{}]*\}\}|[^{}])*)?\}\}\s*/gi, "");
          if (params.code !== "tk") {
            newtext = newtext.replace(/{{(notability|fame|mair|知名度|重要性|显著性|顯著性|知名度不足|人物重要性|重要性不足|notable|关注度|关注度不足|關注度|關注度不足|重要|重要度)(\|(?:{{[^{}]*}}|[^{}])*)?}}\n*/gi, "");
            newtext = newtext.replace(/{{(substub|小小作品|cod|小小條目|小小条目)(\|(?:{{[^{}]*}}|[^{}])*)?}}\n*/gi, "");
          }
          if (params.code === "mergeapproved") {
            const tag = "{{".concat("subst:").concat("Merge approved/auto|discuss=".concat(mw.config.get("wgPageName"), "#").concat(params.title, "}}\n"));
            const ysarchives_page = new Morebits.wikitext.page(newtext);
            newtext = ysarchives_page.insertAfterTemplates(tag, Twinkle.hatnoteRegex).getText();
          }
          if (newtext === text) {
            statelem.warn("未找到存废讨论模板，可能已被移除");
            Twinkle.close.callbacks.talkend(params);
            return;
          }
          const editsummary = "存废讨论关闭：[[".concat(mw.config.get("wgPageName"), "#").concat(params.title, "]]");
          pageobj.setPageText(newtext);
          pageobj.setEditSummary(editsummary);
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setCreateOption("nocreate");
          pageobj.save(Twinkle.close.callbacks.keepComplete);
        },
        keepComplete: (pageobj) => {
          const params = pageobj.getCallbackParameters();
          Twinkle.close.callbacks.talkend(params);
        },
        talkend: (params) => {
          const ysarchives_page = new Morebits.wiki.page(mw.config.get("wgPageName"), "关闭讨论");
          ysarchives_page.setCallbackParameters(params);
          ysarchives_page.setPageSection(params.section);
          ysarchives_page.load(Twinkle.close.callbacks.saveTalk);
        },
        saveTalk: (pageobj) => {
          const statelem = pageobj.getStatusElement();
          let text = pageobj.getPageText();
          const params = pageobj.getCallbackParameters();
          if (text.includes("{{delh")) {
            statelem.error("讨论已被关闭");
            return;
          }
          const sbegin = text.includes("<section begin=backlog />");
          const send = text.includes("<section end=backlog />");
          text = text.replace("\n<section begin=backlog />", "");
          text = text.replace("\n<section end=backlog />", "");
          const bar = text.split("\n----\n");
          const split = bar[0].split("\n");
          text = "".concat(split[0], "\n{{delh|").concat(params.code, "}}\n");
          text += split.slice(1).join("\n");
          const reason = params.messageData.value || params.messageData.label;
          text += "\n<hr>\n: ".concat(reason);
          if (params.remark) {
            text += "：".concat(Morebits.string.appendPunctuation(params.remark));
          } else {
            text += "。";
          }
          if (!Morebits.userIsSysop) {
            text += "{{".concat("subst:").concat("NAC}}");
          }
          text += "--~~".concat("~~", "\n{{delf}}");
          if (bar[1]) {
            text += "\n----\n".concat(bar.slice(1).join("\n----\n"));
          }
          if (send) {
            text += "\n<section end=backlog />";
          }
          if (sbegin) {
            text += "\n<section begin=backlog />";
          }
          pageobj.setPageText(text);
          pageobj.setEditSummary("/* ".concat(params.title, " */ ").concat(reason));
          pageobj.setChangeTags(Twinkle.changeTags);
          pageobj.setCreateOption("nocreate");
          pageobj.save(Twinkle.close.callbacks.disableLink);
        },
        disableLink: (pageobj) => {
          const params = pageobj.getCallbackParameters();
          $("strong a[href=#".concat(params.section, "] span")).css("color", "#808080");
        }
      };
      Twinkle.addInitCallback(Twinkle.close, "close");
    })();
  }
});
var import_vue71;
var import_codex19;
var import_vue72;
var TwConfigListDialog_default;
var init_TwConfigListDialog = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwConfigListDialog.vue?type=script"() {
    import_vue71 = require("vue");
    import_codex19 = require("@wikimedia/codex");
    import_vue72 = require("vue");
    init_useUls();
    TwConfigListDialog_default = /* @__PURE__ */ (0, import_vue71.defineComponent)({
      __name: "TwConfigListDialog",
      props: {
        open: {
          type: Boolean,
          required: true
        },
        title: {
          type: String,
          required: true
        },
        valueTitle: {
          type: String,
          required: true
        },
        labelTitle: {
          type: String,
          required: true
        },
        initialRows: {
          type: Array,
          required: true
        },
        defaultRows: {
          type: Array,
          required: true
        }
      },
      emits: ["update:open", "save"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const panelOpen = (0, import_vue72.ref)(props.open);
        const rows = (0, import_vue72.ref)([]);
        (0, import_vue72.watch)(() => props.open, (value) => {
          panelOpen.value = value;
          if (value) {
            rows.value = props.initialRows.map((row) => ({
              ...row
            }));
          }
        });
        (0, import_vue72.watch)(panelOpen, (value) => {
          emit("update:open", value);
        });
        const addRow = () => {
          rows.value.push({
            value: "",
            label: ""
          });
        };
        const removeRow = (index) => {
          rows.value.splice(index, 1);
        };
        const reset = () => {
          rows.value = props.defaultRows.map((row) => ({
            ...row
          }));
        };
        const save = () => {
          const result = rows.value.filter((row) => row.value.trim() !== "" || row.label.trim() !== "").map((row) => ({
            value: row.value,
            label: row.label
          }));
          emit("save", result);
          panelOpen.value = false;
        };
        const primaryAction = (0, import_vue72.computed)(() => ({
          label: uls("保存修改", "儲存修改"),
          actionType: "progressive"
        }));
        const defaultAction = (0, import_vue72.computed)(() => ({
          label: uls("复位", "復位")
        }));
        const __returned__ = {
          props,
          emit,
          panelOpen,
          rows,
          addRow,
          removeRow,
          reset,
          save,
          primaryAction,
          defaultAction,
          get CdxButton() {
            return import_codex19.CdxButton;
          },
          get CdxDialog() {
            return import_codex19.CdxDialog;
          },
          get CdxTextInput() {
            return import_codex19.CdxTextInput;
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
  }
});
var init_TwConfigListDialog2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwConfigListDialog.vue?type=style&index=0"() {
  }
});
function render19(_ctx, _cache, $props, $setup, $data, $options) {
  return (0, import_vue73.openBlock)(), (0, import_vue73.createBlock)($setup["CdxDialog"], {
    open: $setup.panelOpen,
    "onUpdate:open": _cache[0] || (_cache[0] = ($event) => $setup.panelOpen = $event),
    title: $props.title,
    "use-close-button": true,
    "primary-action": $setup.primaryAction,
    "default-action": $setup.defaultAction,
    onPrimary: $setup.save,
    onDefault: $setup.reset
  }, {
    default: (0, import_vue73.withCtx)(() => [(0, import_vue73.createElementVNode)("table", _hoisted_116, [(0, import_vue73.createElementVNode)("thead", null, [(0, import_vue73.createElementVNode)("tr", null, [_cache[1] || (_cache[1] = (0, import_vue73.createElementVNode)(
      "th",
      {
        class: "tw-config-list-remove-col"
      },
      null,
      -1
      /* CACHED */
    )), (0, import_vue73.createElementVNode)(
      "th",
      null,
      (0, import_vue73.toDisplayString)($props.valueTitle),
      1
      /* TEXT */
    ), (0, import_vue73.createElementVNode)(
      "th",
      null,
      (0, import_vue73.toDisplayString)($props.labelTitle),
      1
      /* TEXT */
    )])]), (0, import_vue73.createElementVNode)("tbody", null, [((0, import_vue73.openBlock)(true), (0, import_vue73.createElementBlock)(
      import_vue73.Fragment,
      null,
      (0, import_vue73.renderList)($setup.rows, (row, index) => {
        return (0, import_vue73.openBlock)(), (0, import_vue73.createElementBlock)("tr", {
          key: index
        }, [(0, import_vue73.createElementVNode)("td", null, [(0, import_vue73.createVNode)($setup["CdxButton"], {
          weight: "quiet",
          disabled: false,
          onClick: ($event) => $setup.removeRow(index)
        }, {
          default: (0, import_vue73.withCtx)(() => [(0, import_vue73.createTextVNode)(
            (0, import_vue73.toDisplayString)($setup.uls("移除", "移除")),
            1
            /* TEXT */
          )]),
          _: 1
          /* STABLE */
        }, 8, ["onClick"])]), (0, import_vue73.createElementVNode)("td", null, [(0, import_vue73.createVNode)($setup["CdxTextInput"], {
          modelValue: row.value,
          "onUpdate:modelValue": ($event) => row.value = $event
        }, null, 8, ["modelValue", "onUpdate:modelValue"])]), (0, import_vue73.createElementVNode)("td", null, [(0, import_vue73.createVNode)($setup["CdxTextInput"], {
          modelValue: row.label,
          "onUpdate:modelValue": ($event) => row.label = $event
        }, null, 8, ["modelValue", "onUpdate:modelValue"])])]);
      }),
      128
      /* KEYED_FRAGMENT */
    ))])]), (0, import_vue73.createVNode)($setup["CdxButton"], {
      class: "tw-config-list-add",
      onClick: $setup.addRow
    }, {
      default: (0, import_vue73.withCtx)(() => [(0, import_vue73.createTextVNode)(
        (0, import_vue73.toDisplayString)($setup.uls("添加", "添加")),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    })]),
    _: 1
    /* STABLE */
  }, 8, ["open", "title", "primary-action", "default-action"]);
}
var import_vue73;
var _hoisted_116;
var init_TwConfigListDialog3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwConfigListDialog.vue?type=template"() {
    import_vue73 = require("vue");
    _hoisted_116 = {
      class: "wikitable tw-config-list-table"
    };
  }
});
//! src/Twinkle/modules/ui/TwConfigListDialog.vue
var TwConfigListDialog_default2;
var init_TwConfigListDialog4 = __esm({
  "src/Twinkle/modules/ui/TwConfigListDialog.vue"() {
    init_TwConfigListDialog();
    init_TwConfigListDialog2();
    init_TwConfigListDialog3();
    TwConfigListDialog_default.render = render19;
    TwConfigListDialog_default.__file = "src\\Twinkle\\modules\\ui\\TwConfigListDialog.vue";
    TwConfigListDialog_default.__scopeId = "data-v-0d7248c9";
    TwConfigListDialog_default2 = TwConfigListDialog_default;
  }
});
var import_vue74;
var import_codex20;
var import_vue75;
var TwConfigPanel_default;
var init_TwConfigPanel = __esm({
  "sfc-script:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwConfigPanel.vue?type=script"() {
    import_vue74 = require("vue");
    import_codex20 = require("@wikimedia/codex");
    import_vue75 = require("vue");
    init_TwConfigListDialog4();
    init_TwStatus4();
    init_useUls();
    TwConfigPanel_default = /* @__PURE__ */ (0, import_vue74.defineComponent)({
      __name: "TwConfigPanel",
      props: {
        sections: {
          type: Array,
          required: true
        },
        defaults: {
          type: Object,
          required: true
        },
        initialValues: {
          type: Object,
          required: true
        }
      },
      emits: ["submit"],
      setup(__props, {
        expose: __expose,
        emit: __emit
      }) {
        __expose();
        const props = __props;
        const emit = __emit;
        const values = (0, import_vue75.reactive)({});
        for (var _i0 = 0, _Object$entries5 = Object.entries(props.initialValues); _i0 < _Object$entries5.length; _i0++) {
          const [key, value] = _Object$entries5[_i0];
          values[key] = value;
        }
        const submitting = (0, import_vue75.ref)(false);
        const statusRef = (0, import_vue75.ref)(null);
        const tocVisible = (0, import_vue75.ref)(true);
        const listDialogOpen = (0, import_vue75.ref)(false);
        const listPref = (0, import_vue75.ref)(null);
        const getString = (name) => {
          const value = values[name];
          return typeof value === "string" || typeof value === "number" ? String(value) : "";
        };
        const getBoolean = (name) => values[name] === true;
        const getSet = (name) => {
          const value = values[name];
          return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
        };
        const getCustom = (name) => {
          const value = values[name];
          if (!Array.isArray(value)) {
            return [];
          }
          return value.filter((row) => typeof row === "object" && row !== null && typeof row.value === "string" && typeof row.label === "string");
        };
        const setString = (name, value) => {
          values[name] = value === null || value === void 0 ? "" : String(value);
        };
        const setBoolean = (name, value) => {
          values[name] = value === true;
        };
        const setOrder = (pref) => {
          var _pref$setValues;
          if (pref.setDisplayOrder) {
            return [...pref.setDisplayOrder];
          }
          return Object.keys((_pref$setValues = pref.setValues) !== null && _pref$setValues !== void 0 ? _pref$setValues : {});
        };
        const updateSet = (name, value, modelValue) => {
          if (Array.isArray(modelValue)) {
            values[name] = modelValue.filter((item) => typeof item === "string");
          } else if (modelValue) {
            values[name] = [...getSet(name), value];
          } else {
            values[name] = getSet(name).filter((item) => item !== value);
          }
        };
        const enumItems = (pref) => {
          var _pref$enumValues;
          const items = Object.entries((_pref$enumValues = pref.enumValues) !== null && _pref$enumValues !== void 0 ? _pref$enumValues : {}).map(([value, label]) => ({
            value,
            label
          }));
          const current = getString(pref.name);
          if (current && !items.some((item) => item.value === current)) {
            items.push({
              value: current,
              label: current
            });
          }
          return items;
        };
        const helptipHtml = (tip) => tip.replace(/{{(.+?)}}/g, '<a href="'.concat(mw.util.getUrl("Template:"), '$1" rel="noopener" target="_blank">$1</a>')).replace(/\[\[(.+?)]]/g, '<a href="'.concat(mw.util.getUrl(""), '$1" rel="noopener" target="_blank">$1</a>'));
        const resetPref = (pref) => {
          const defaultValue = props.defaults[pref.name];
          switch (pref.type) {
            case "boolean":
              values[pref.name] = defaultValue === true;
              break;
            case "string":
            case "integer":
            case "enum":
              values[pref.name] = defaultValue === void 0 || defaultValue === null ? "" : String(defaultValue);
              break;
            case "set":
              values[pref.name] = Array.isArray(defaultValue) ? defaultValue.filter((item) => typeof item === "string") : [];
              break;
            case "customList":
              values[pref.name] = Array.isArray(defaultValue) ? defaultValue.map((row) => ({
                ...row
              })) : [];
              break;
            default:
              break;
          }
        };
        const resetAll = () => {
          var _iterator61 = _createForOfIteratorHelper(props.sections), _step61;
          try {
            for (_iterator61.s(); !(_step61 = _iterator61.n()).done; ) {
              const section = _step61.value;
              var _iterator62 = _createForOfIteratorHelper(section.preferences), _step62;
              try {
                for (_iterator62.s(); !(_step62 = _iterator62.n()).done; ) {
                  const pref = _step62.value;
                  resetPref(pref);
                }
              } catch (err) {
                _iterator62.e(err);
              } finally {
                _iterator62.f();
              }
            }
          } catch (err) {
            _iterator61.e(err);
          } finally {
            _iterator61.f();
          }
        };
        const openListDialog = (pref) => {
          listPref.value = pref;
          listDialogOpen.value = true;
        };
        const onListSave = (rows) => {
          if (listPref.value) {
            values[listPref.value.name] = rows;
          }
        };
        const submit = () => {
          var _statusRef$value$getS15, _statusRef$value15;
          if (submitting.value) {
            return;
          }
          submitting.value = true;
          emit("submit", values, (_statusRef$value$getS15 = (_statusRef$value15 = statusRef.value) === null || _statusRef$value15 === void 0 ? void 0 : _statusRef$value15.getStatusRoot()) !== null && _statusRef$value$getS15 !== void 0 ? _statusRef$value$getS15 : null, () => {
            submitting.value = false;
          });
        };
        const resetLabel = uls("复位", "復位");
        const restoreDefaultsLabel = uls("恢复默认", "恢復預設");
        const saveLabel = uls("保存修改", "儲存修改");
        const editItemsLabel = uls("编辑项目", "編輯項目");
        const __returned__ = {
          props,
          emit,
          values,
          submitting,
          statusRef,
          tocVisible,
          listDialogOpen,
          listPref,
          getString,
          getBoolean,
          getSet,
          getCustom,
          setString,
          setBoolean,
          setOrder,
          updateSet,
          enumItems,
          helptipHtml,
          resetPref,
          resetAll,
          openListDialog,
          onListSave,
          submit,
          resetLabel,
          restoreDefaultsLabel,
          saveLabel,
          editItemsLabel,
          get CdxButton() {
            return import_codex20.CdxButton;
          },
          get CdxCheckbox() {
            return import_codex20.CdxCheckbox;
          },
          get CdxSelect() {
            return import_codex20.CdxSelect;
          },
          get CdxTextInput() {
            return import_codex20.CdxTextInput;
          },
          TwConfigListDialog: TwConfigListDialog_default2,
          TwStatus: TwStatus_default2,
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
  }
});
var init_TwConfigPanel2 = __esm({
  "sfc-style:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwConfigPanel.vue?type=style&index=0"() {
  }
});
function render20(_ctx, _cache, $props, $setup, $data, $options) {
  var _$setup$listPref$cust, _$setup$listPref$cust2;
  return (0, import_vue76.openBlock)(), (0, import_vue76.createElementBlock)(
    import_vue76.Fragment,
    null,
    [(0, import_vue76.createElementVNode)("div", _hoisted_117, [(0, import_vue76.createElementVNode)("div", _hoisted_215, [(0, import_vue76.createElementVNode)(
      "h2",
      null,
      (0, import_vue76.toDisplayString)($setup.uls("目录 ", "目錄 ")),
      1
      /* TEXT */
    ), (0, import_vue76.createElementVNode)("span", _hoisted_311, [_cache[2] || (_cache[2] = (0, import_vue76.createTextVNode)(
      " [",
      -1
      /* CACHED */
    )), (0, import_vue76.createElementVNode)(
      "a",
      {
        class: "internal",
        href: "#tw-tocshowhide",
        onClick: _cache[0] || (_cache[0] = (0, import_vue76.withModifiers)(($event) => $setup.tocVisible = !$setup.tocVisible, ["prevent"]))
      },
      (0, import_vue76.toDisplayString)($setup.tocVisible ? $setup.uls("隐藏", "隱藏") : $setup.uls("显示", "顯示")),
      1
      /* TEXT */
    ), _cache[3] || (_cache[3] = (0, import_vue76.createTextVNode)(
      "] ",
      -1
      /* CACHED */
    ))])]), $setup.tocVisible ? ((0, import_vue76.openBlock)(), (0, import_vue76.createElementBlock)("ul", _hoisted_49, [((0, import_vue76.openBlock)(true), (0, import_vue76.createElementBlock)(
      import_vue76.Fragment,
      null,
      (0, import_vue76.renderList)($props.sections, (section) => {
        return (0, import_vue76.openBlock)(), (0, import_vue76.createElementBlock)("li", {
          key: section.module,
          class: "toclevel-1"
        }, [(0, import_vue76.createElementVNode)("a", {
          href: "#".concat(section.module)
        }, (0, import_vue76.toDisplayString)(section.title), 9, _hoisted_56)]);
      }),
      128
      /* KEYED_FRAGMENT */
    ))])) : (0, import_vue76.createCommentVNode)("v-if", true)]), (0, import_vue76.createElementVNode)("div", _hoisted_66, [((0, import_vue76.openBlock)(true), (0, import_vue76.createElementBlock)(
      import_vue76.Fragment,
      null,
      (0, import_vue76.renderList)($props.sections, (section) => {
        return (0, import_vue76.openBlock)(), (0, import_vue76.createElementBlock)("div", {
          key: section.module,
          class: "tw-config-section"
        }, [(0, import_vue76.createElementVNode)("h4", {
          id: section.module
        }, (0, import_vue76.toDisplayString)(section.title), 9, _hoisted_74), ((0, import_vue76.openBlock)(true), (0, import_vue76.createElementBlock)(
          import_vue76.Fragment,
          null,
          (0, import_vue76.renderList)(section.preferences, (pref) => {
            return (0, import_vue76.openBlock)(), (0, import_vue76.createElementBlock)("div", {
              key: pref.name,
              class: "tw-config-pref"
            }, [pref.type === "boolean" ? ((0, import_vue76.openBlock)(), (0, import_vue76.createBlock)($setup["CdxCheckbox"], {
              key: 0,
              class: "tw-config-control tw-config-boolean",
              "model-value": $setup.getBoolean(pref.name),
              "onUpdate:modelValue": ($event) => $setup.setBoolean(pref.name, $event)
            }, {
              default: (0, import_vue76.withCtx)(() => [(0, import_vue76.createTextVNode)(
                (0, import_vue76.toDisplayString)(pref.label),
                1
                /* TEXT */
              )]),
              _: 2
              /* DYNAMIC */
            }, 1032, ["model-value", "onUpdate:modelValue"])) : pref.type === "string" || pref.type === "integer" ? ((0, import_vue76.openBlock)(), (0, import_vue76.createElementBlock)(
              import_vue76.Fragment,
              {
                key: 1
              },
              [(0, import_vue76.createElementVNode)("label", {
                class: "tw-config-label",
                for: "tw-config-".concat(pref.name)
              }, (0, import_vue76.toDisplayString)(pref.label) + "：", 9, _hoisted_84), (0, import_vue76.createVNode)($setup["CdxTextInput"], {
                id: "tw-config-".concat(pref.name),
                class: "tw-config-control",
                "model-value": $setup.getString(pref.name),
                "input-type": pref.type === "integer" ? "number" : "text",
                "onUpdate:modelValue": ($event) => $setup.setString(pref.name, $event)
              }, null, 8, ["id", "model-value", "input-type", "onUpdate:modelValue"])],
              64
              /* STABLE_FRAGMENT */
            )) : pref.type === "enum" ? ((0, import_vue76.openBlock)(), (0, import_vue76.createElementBlock)(
              import_vue76.Fragment,
              {
                key: 2
              },
              [(0, import_vue76.createElementVNode)("label", {
                class: "tw-config-label",
                for: "tw-config-".concat(pref.name)
              }, (0, import_vue76.toDisplayString)(pref.label) + "：", 9, _hoisted_93), (0, import_vue76.createVNode)($setup["CdxSelect"], {
                id: "tw-config-".concat(pref.name),
                class: "tw-config-control",
                selected: $setup.getString(pref.name),
                "menu-items": $setup.enumItems(pref),
                "onUpdate:selected": ($event) => $setup.setString(pref.name, $event)
              }, null, 8, ["id", "selected", "menu-items", "onUpdate:selected"])],
              64
              /* STABLE_FRAGMENT */
            )) : pref.type === "set" ? ((0, import_vue76.openBlock)(), (0, import_vue76.createElementBlock)(
              import_vue76.Fragment,
              {
                key: 3
              },
              [(0, import_vue76.createElementVNode)(
                "span",
                _hoisted_103,
                (0, import_vue76.toDisplayString)(pref.label) + "：",
                1
                /* TEXT */
              ), (0, import_vue76.createElementVNode)("span", _hoisted_118, [((0, import_vue76.openBlock)(true), (0, import_vue76.createElementBlock)(
                import_vue76.Fragment,
                null,
                (0, import_vue76.renderList)($setup.setOrder(pref), (item) => {
                  return (0, import_vue76.openBlock)(), (0, import_vue76.createBlock)($setup["CdxCheckbox"], {
                    key: item,
                    "model-value": $setup.getSet(pref.name),
                    "input-value": item,
                    name: "twinkle-config-".concat(pref.name),
                    "onUpdate:modelValue": ($event) => $setup.updateSet(pref.name, item, $event)
                  }, {
                    default: (0, import_vue76.withCtx)(() => {
                      var _pref$setValues$item, _pref$setValues2;
                      return [(0, import_vue76.createTextVNode)(
                        (0, import_vue76.toDisplayString)((_pref$setValues$item = (_pref$setValues2 = pref.setValues) === null || _pref$setValues2 === void 0 ? void 0 : _pref$setValues2[item]) !== null && _pref$setValues$item !== void 0 ? _pref$setValues$item : item),
                        1
                        /* TEXT */
                      )];
                    }),
                    _: 2
                    /* DYNAMIC */
                  }, 1032, ["model-value", "input-value", "name", "onUpdate:modelValue"]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))])],
              64
              /* STABLE_FRAGMENT */
            )) : pref.type === "customList" ? ((0, import_vue76.openBlock)(), (0, import_vue76.createElementBlock)(
              import_vue76.Fragment,
              {
                key: 4
              },
              [(0, import_vue76.createElementVNode)("label", {
                class: "tw-config-label",
                for: "tw-config-".concat(pref.name)
              }, (0, import_vue76.toDisplayString)(pref.label) + "：", 9, _hoisted_124), (0, import_vue76.createVNode)($setup["CdxButton"], {
                id: "tw-config-".concat(pref.name),
                class: "tw-config-control",
                onClick: ($event) => $setup.openListDialog(pref)
              }, {
                default: (0, import_vue76.withCtx)(() => [(0, import_vue76.createTextVNode)(
                  (0, import_vue76.toDisplayString)($setup.editItemsLabel),
                  1
                  /* TEXT */
                )]),
                _: 1
                /* STABLE */
              }, 8, ["id", "onClick"])],
              64
              /* STABLE_FRAGMENT */
            )) : (0, import_vue76.createCommentVNode)("v-if", true), (0, import_vue76.createElementVNode)("div", _hoisted_133, [pref.helptip ? ((0, import_vue76.openBlock)(), (0, import_vue76.createElementBlock)("div", {
              key: 0,
              class: "tw-config-helptip",
              innerHTML: $setup.helptipHtml(pref.helptip)
            }, null, 8, _hoisted_142)) : (0, import_vue76.createCommentVNode)("v-if", true), (0, import_vue76.createElementVNode)("span", _hoisted_152, [(0, import_vue76.createElementVNode)("a", {
              href: "#tw-reset",
              onClick: (0, import_vue76.withModifiers)(($event) => $setup.resetPref(pref), ["prevent"])
            }, (0, import_vue76.toDisplayString)($setup.resetLabel), 9, _hoisted_162)])])]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))]);
      }),
      128
      /* KEYED_FRAGMENT */
    ))]), (0, import_vue76.createElementVNode)("div", _hoisted_172, [(0, import_vue76.createVNode)($setup["CdxButton"], {
      action: "progressive",
      weight: "primary",
      disabled: $setup.submitting,
      onClick: $setup.submit
    }, {
      default: (0, import_vue76.withCtx)(() => [(0, import_vue76.createTextVNode)(
        (0, import_vue76.toDisplayString)($setup.saveLabel),
        1
        /* TEXT */
      )]),
      _: 1
      /* STABLE */
    }, 8, ["disabled"]), (0, import_vue76.createElementVNode)("span", _hoisted_182, [(0, import_vue76.createElementVNode)(
      "a",
      {
        href: "#tw-reset-all",
        onClick: (0, import_vue76.withModifiers)($setup.resetAll, ["prevent"])
      },
      (0, import_vue76.toDisplayString)($setup.restoreDefaultsLabel),
      1
      /* TEXT */
    )])]), (0, import_vue76.createVNode)(
      $setup["TwStatus"],
      {
        ref: "statusRef"
      },
      null,
      512
      /* NEED_PATCH */
    ), $setup.listPref ? ((0, import_vue76.openBlock)(), (0, import_vue76.createBlock)($setup["TwConfigListDialog"], {
      key: 0,
      open: $setup.listDialogOpen,
      "onUpdate:open": _cache[1] || (_cache[1] = ($event) => $setup.listDialogOpen = $event),
      title: $setup.listPref.label,
      "value-title": (_$setup$listPref$cust = $setup.listPref.customListValueTitle) !== null && _$setup$listPref$cust !== void 0 ? _$setup$listPref$cust : $setup.uls("数值", "數值"),
      "label-title": (_$setup$listPref$cust2 = $setup.listPref.customListLabelTitle) !== null && _$setup$listPref$cust2 !== void 0 ? _$setup$listPref$cust2 : $setup.uls("标签", "標籤"),
      "initial-rows": $setup.getCustom($setup.listPref.name),
      "default-rows": Array.isArray($props.defaults[$setup.listPref.name]) ? $props.defaults[$setup.listPref.name] : [],
      onSave: $setup.onListSave
    }, null, 8, ["open", "title", "value-title", "label-title", "initial-rows", "default-rows"])) : (0, import_vue76.createCommentVNode)("v-if", true)],
    64
    /* STABLE_FRAGMENT */
  );
}
var import_vue76;
var _hoisted_117;
var _hoisted_215;
var _hoisted_311;
var _hoisted_49;
var _hoisted_56;
var _hoisted_66;
var _hoisted_74;
var _hoisted_84;
var _hoisted_93;
var _hoisted_103;
var _hoisted_118;
var _hoisted_124;
var _hoisted_133;
var _hoisted_142;
var _hoisted_152;
var _hoisted_162;
var _hoisted_172;
var _hoisted_182;
var init_TwConfigPanel3 = __esm({
  "sfc-template:E:\\ghRepo\\YsArchives-Gadgets\\src\\Twinkle\\modules\\ui\\TwConfigPanel.vue?type=template"() {
    import_vue76 = require("vue");
    _hoisted_117 = {
      class: "tw-config-toc toc"
    };
    _hoisted_215 = {
      class: "toctitle"
    };
    _hoisted_311 = {
      class: "toctoggle"
    };
    _hoisted_49 = {
      key: 0
    };
    _hoisted_56 = ["href"];
    _hoisted_66 = {
      class: "tw-config-panel"
    };
    _hoisted_74 = ["id"];
    _hoisted_84 = ["for"];
    _hoisted_93 = ["for"];
    _hoisted_103 = {
      class: "tw-config-label"
    };
    _hoisted_118 = {
      class: "tw-config-control tw-config-set"
    };
    _hoisted_124 = ["for"];
    _hoisted_133 = {
      class: "tw-config-side"
    };
    _hoisted_142 = ["innerHTML"];
    _hoisted_152 = {
      class: "tw-config-reset"
    };
    _hoisted_162 = ["onClick"];
    _hoisted_172 = {
      class: "tw-config-buttonpane"
    };
    _hoisted_182 = {
      class: "plainlinks"
    };
  }
});
//! src/Twinkle/modules/ui/TwConfigPanel.vue
var TwConfigPanel_default2;
var init_TwConfigPanel4 = __esm({
  "src/Twinkle/modules/ui/TwConfigPanel.vue"() {
    init_TwConfigPanel();
    init_TwConfigPanel2();
    init_TwConfigPanel3();
    TwConfigPanel_default.render = render20;
    TwConfigPanel_default.__file = "src\\Twinkle\\modules\\ui\\TwConfigPanel.vue";
    TwConfigPanel_default.__scopeId = "data-v-b5e8a01f";
    TwConfigPanel_default2 = TwConfigPanel_default;
  }
});
//! src/Twinkle/modules/twinkleconfig.js
var twinkleconfig_exports = {};
var import_vue77;
var init_twinkleconfig = __esm({
  "src/Twinkle/modules/twinkleconfig.js"() {
    "use strict";
    import_vue77 = require("vue");
    init_TwConfigPanel4();
    /*! Twinkle.js - twinkleconfig.js */
    (function twinkleconfig() {
      const $body = $("body");
      Twinkle.config = {};
      Twinkle.config.watchlistEnums = {
        yes: window.wgULS("永久加入到监视列表", "永久加入到監視清單"),
        no: window.wgULS("不加入到监视列表", "不加入到監視清單"),
        default: window.wgULS("遵守站点设置", "遵守站點設定"),
        "1 week": window.wgULS("加入到监视列表1周", "加入到監視清單1週"),
        "1 month": window.wgULS("加入到监视列表1个月", "加入到監視清單1個月"),
        "3 months": window.wgULS("加入到监视列表3个月", "加入到監視清單3個月"),
        "6 months": window.wgULS("加入到监视列表6个月", "加入到監視清單6個月")
      };
      Twinkle.config.commonSets = {
        csdCriteria: {
          db: window.wgULS("自定义理由", "自訂理由"),
          g1: "G1",
          g2: "G2",
          g3: "G3",
          g4: "G4",
          g5: "G5",
          g6: "G6",
          g7: "G7",
          g8: "G8",
          g9: "G9",
          a1: "A1",
          a2: "A2",
          a3: "A3",
          o1: "O1",
          o2: "O2",
          o3: "O3",
          f1: "F1",
          f2: "F2",
          f3: "F3",
          f4: "F4",
          f5: "F5",
          r1: "R1",
          r2: "R2"
        },
        csdCriteriaDisplayOrder: ["db", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9", "a1", "a2", "a3", "o1", "o2", "o3", "f1", "f2", "f3", "f4", "f5", "r1", "r2"],
        csdCriteriaNotification: {
          db: window.wgULS("自定义理由", "自訂理由"),
          g1: "G1",
          g2: "G2",
          g3: "G3",
          g4: "G4",
          g5: "G5",
          g6: "G6",
          g7: "G7",
          g8: "G8",
          g9: "G9",
          a1: "A1",
          a2: "A2",
          a3: "A3",
          o1: "O1",
          o2: "O2",
          o3: "O3",
          f1: "F1",
          f2: "F2",
          f3: "F3",
          f4: "F4",
          f5: "F5",
          r1: "R1",
          r2: "R2"
        },
        csdCriteriaNotificationDisplayOrder: ["db", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9", "a1", "a2", "a3", "o1", "o2", "o3", "f1", "f2", "f3", "f4", "f5", "r1", "r2"],
        csdAndDICriteria: {
          db: window.wgULS("自定义理由", "自訂理由"),
          g1: "G1",
          g2: "G2",
          g3: "G3",
          g4: "G4",
          g5: "G5",
          g6: "G6",
          g7: "G7",
          g8: "G8",
          g9: "G9",
          a1: "A1",
          a2: "A2",
          a3: "A3",
          o1: "O1",
          o2: "O2",
          o3: "O3",
          f1: "F1",
          f2: "F2",
          f3: "F3",
          f4: "F4",
          f5: "F5",
          r1: "R1",
          r2: "R2"
        },
        csdAndDICriteriaDisplayOrder: ["db", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "g9", "a1", "a2", "a3", "o1", "o2", "o3", "f1", "f2", "f3", "f4", "f5", "r1", "r2"],
        xfdCriteria: {
          delete: window.wgULS("删除", "刪除"),
          merge: window.wgULS("合并", "合併"),
          fwdcsd: window.wgULS("转交自快速删除候选", "轉交自快速刪除候選"),
          fame: window.wgULS("批量关注度提删", "批次關注度提刪"),
          substub: window.wgULS("批量小小作品提删", "批次小小作品提刪"),
          batch: window.wgULS("批量其他提删", "批次其他提刪")
        },
        xfdCriteriaDisplayOrder: ["delete", "merge", "fwdcsd", "fame", "substub", "batch"],
        namespacesNoSpecial: {
          0: window.wgULS("（条目）", "（條目）"),
          1: "Talk",
          2: "User",
          3: "User talk",
          4: "LIB",
          5: "LIB talk",
          6: "File",
          7: "File talk",
          8: "MediaWiki",
          9: "MediaWiki talk",
          10: "Template",
          11: "Template talk",
          12: "Help",
          13: "Help talk",
          14: "Category",
          15: "Category talk",
          274: "Widget",
          275: "Widget talk",
          300: "Fanmade",
          301: "Fanmade talk",
          302: "Draft",
          303: "Draft talk",
          304: "SMWData",
          305: "SMWData talk",
          828: "Module",
          829: "Module talk"
        }
      };
      Twinkle.config.sections = [{
        title: window.wgULS("常规", "常規"),
        module: "general",
        preferences: [
          // TwinkleConfig.userTalkPageMode may take arguments:
          // 'window': open a new window, remember the opened window
          // 'tab': opens in a new tab, if possible.
          // 'blank': force open in a new window, even if such a window exists
          {
            name: "userTalkPageMode",
            label: window.wgULS("当要打开用户讨论页时", "當要打開使用者討論頁時"),
            type: "enum",
            enumValues: {
              window: window.wgULS("在窗口中，替换成其它用户对话页", "在當前分頁，替換成其它用戶討論頁"),
              tab: window.wgULS("在新标签页中", "在新分頁中"),
              blank: window.wgULS("在全新的窗口中", "在新視窗中")
            }
          },
          // TwinkleConfig.dialogLargeFont (boolean)
          {
            name: "dialogLargeFont",
            label: window.wgULS("在Twinkle对话框中使用大号字体", "在Twinkle對話方塊中使用大號字型"),
            type: "boolean"
          },
          // Twinkle.config.disabledModules (array)
          {
            name: "disabledModules",
            label: window.wgULS("关闭指定的Twinkle模块", "關閉指定的Twinkle模組"),
            helptip: window.wgULS("您在此选择的功能将无法使用，取消选择以重新启用功能。", "您在此選擇的功能將無法使用，取消選擇以重新啟用功能。"),
            type: "set",
            setValues: {
              arv: window.wgULS("告状", "告狀"),
              warn: "警告",
              block: window.wgULS("封禁", "封鎖"),
              talkback: "通告",
              speedy: window.wgULS("速删", "速刪"),
              copyvio: window.wgULS("侵权", "侵權"),
              xfd: window.wgULS("提删", "提刪"),
              image: window.wgULS("图权", "圖權"),
              protect: window.wgULS("保护", "保護"),
              tag: window.wgULS("标记", "標記"),
              stub: "小作品",
              diff: window.wgULS("差异", "差異"),
              unlink: window.wgULS("链入", "連入"),
              fluff: "回退"
            }
          },
          // Twinkle.config.disabledSysopModules (array)
          {
            name: "disabledSysopModules",
            label: window.wgULS("关闭指定的Twinkle管理员模块", "關閉指定的Twinkle管理員模組"),
            helptip: window.wgULS("您在此选择的功能将无法使用，取消选择以重新启用功能。", "您在此選擇的功能將無法使用，取消選擇以重新啟用功能。"),
            adminOnly: true,
            type: "set",
            setValues: {
              batchdelete: window.wgULS("批删", "批刪"),
              batchundelete: window.wgULS("批复", "批復")
            }
          }
        ]
      }, {
        title: window.wgULS("告状", "告狀"),
        module: "arv",
        preferences: [{
          name: "spiWatchReport",
          label: window.wgULS("发起傀儡调查时加入到监视列表", "發起傀儡調查時加入到監視清單"),
          type: "enum",
          enumValues: Twinkle.config.watchlistEnums
        }]
      }, {
        title: window.wgULS("封禁用户", "封鎖使用者"),
        module: "block",
        adminOnly: true,
        preferences: [
          // TwinkleConfig.defaultToBlock64 (boolean)
          // Whether to default to just blocking the /64 on or off
          {
            name: "defaultToBlock64",
            label: window.wgULS("对于IPv6地址，默认选择封禁/64段", "對於IPv6地址，預設選擇封鎖/64段"),
            type: "boolean"
          },
          // TwinkleConfig.defaultToPartialBlocks (boolean)
          // Whether to default partial blocks on or off
          {
            name: "defaultToPartialBlocks",
            label: window.wgULS("打开封禁菜单时默认选择部分封禁", "打開封鎖選單時預設選擇部分封鎖"),
            type: "boolean"
          },
          // TwinkleConfig.watchBlockNotices (string)
          // Watchlist setting for the page which has been dispatched an warning or notice
          {
            name: "watchBlockNotices",
            label: window.wgULS("发送封禁模板时加入用户讨论页到监视列表", "發送封鎖模板時加入使用者討論頁到監視清單"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          },
          {
            name: "customBlockReasonList",
            label: window.wgULS("自定义封禁理由", "自訂封鎖理由"),
            helptip: window.wgULS("您可以加入常用的封禁理由。自定义的封禁理由会出现在一般的封禁理由下方。", "您可以加入常用的封鎖理由。自訂的封鎖理由會出現在一般的封鎖理由下方。"),
            type: "customList",
            customListValueTitle: window.wgULS("使用封禁模板（默认为 uw-block1）", "使用封鎖模板（預設為 uw-block1）"),
            customListLabelTitle: window.wgULS("“由于…您已被封禁”及封禁日志理由", "「由於…您已被封鎖」及封鎖日誌理由")
          }
        ]
      }, {
        title: window.wgULS("图片删除", "圖片刪除"),
        module: "image",
        preferences: [
          // TwinkleConfig.notifyUserOnDeli (boolean)
          // If the user should be notified after placing a file deletion tag
          {
            name: "notifyUserOnDeli",
            label: window.wgULS("默认勾选“通知创建者”", "預設勾選「通知建立者」"),
            type: "boolean"
          },
          // TwinkleConfig.deliWatchPage (string)
          // The watchlist setting of the page tagged for deletion.
          {
            name: "deliWatchPage",
            label: window.wgULS("标记图片时加入到监视列表", "標記圖片時加入到監視清單"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          },
          // TwinkleConfig.deliWatchUser (string)
          // The watchlist setting of the user talk page if a notification is placed.
          {
            name: "deliWatchUser",
            label: window.wgULS("标记图片时加入创建者讨论页到监视列表", "標記圖片時加入建立者討論頁到監視清單"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          }
        ]
      }, {
        title: window.wgULS("保护", "保護"),
        module: "protect",
        preferences: [{
          name: "watchRequestedPages",
          label: window.wgULS("请求保护页面时加入到监视列表", "請求保護頁面時加入到監視清單"),
          type: "enum",
          enumValues: Twinkle.config.watchlistEnums
        }, {
          name: "watchPPTaggedPages",
          label: window.wgULS("标记保护模板时加入到监视列表", "標記保護模板時加入到監視清單"),
          type: "enum",
          enumValues: Twinkle.config.watchlistEnums
        }, {
          name: "watchProtectedPages",
          label: window.wgULS("保护时加入到监视列表", "保護時加入到監視清單"),
          helptip: window.wgULS("若在保护后也标记页面，则使用标记页面的参数设置。", "若在保護後也標記頁面，則使用標記頁面的偏好設定。"),
          adminOnly: true,
          type: "enum",
          enumValues: Twinkle.config.watchlistEnums
        }]
      }, {
        title: "回退",
        // twinklefluff module
        module: "fluff",
        preferences: [
          // TwinkleConfig.autoMenuAfterRollback (bool)
          // Option to automatically open the warning menu if the user talk page is opened post-reversion
          {
            name: "autoMenuAfterRollback",
            label: window.wgULS("在Twinkle回退后自动打开用户讨论页上的Twinkle警告菜单", "在Twinkle回退後自動打開使用者討論頁上的Twinkle警告選單"),
            helptip: window.wgULS("仅在选取下方对应框时才执行", "僅在選取下方對應框時才執行"),
            type: "boolean"
          },
          // TwinkleConfig.openTalkPage (array)
          // What types of actions that should result in opening of talk page
          {
            name: "openTalkPage",
            label: window.wgULS("在这些类型的回退后打开用户讨论页", "在這些類別的回退後打開使用者討論頁"),
            type: "set",
            setValues: {
              norm: window.wgULS("常规回退", "常規回退"),
              vand: window.wgULS("破坏回退", "破壞回退")
            }
          },
          // TwinkleConfig.openTalkPageOnAutoRevert (bool)
          // Defines if talk page should be opened when calling revert from contribs or recent changes pages. If set to true, openTalkPage defines then if talk page will be opened.
          {
            name: "openTalkPageOnAutoRevert",
            label: window.wgULS("在从用户贡献及最近更改中发起回退时打开用户讨论页", "在從使用者貢獻及近期變更中發起回退時打開使用者討論頁"),
            helptip: window.wgULS("当它打开时，依赖上一个设置。", "當它打開時，依賴上一個設定。"),
            type: "boolean"
          },
          // TwinkleConfig.rollbackInPlace (bool)
          //
          {
            name: "rollbackInPlace",
            label: window.wgULS("在从用户贡献及最近更改中发起回退时不刷新页面", "在從使用者貢獻及近期變更中發起回退時不重新整理頁面"),
            helptip: window.wgULS("当它打开时，Twinkle将不会在从用户贡献及最近更改中发起回退时刷新页面，允许您一次性回退多个编辑。", "當它打開時，Twinkle將不會在從使用者貢獻及近期變更中發起回退時重新整理頁面，允許您一次性回退多個編輯。"),
            type: "boolean"
          },
          // TwinkleConfig.markRevertedPagesAsMinor (array)
          // What types of actions that should result in marking edit as minor
          {
            name: "markRevertedPagesAsMinor",
            label: window.wgULS("将这些类型的回退标记为小修改", "將這些類別的回退標記為小修改"),
            type: "set",
            setValues: {
              norm: window.wgULS("常规回退", "常規回退"),
              vand: window.wgULS("破坏回退", "破壞回退"),
              torev: window.wgULS("“恢复此版本”", "「恢復此版本」")
            }
          },
          // TwinkleConfig.watchRevertedPages (array)
          // What types of actions that should result in forced addition to watchlist
          {
            name: "watchRevertedPages",
            label: window.wgULS("把这些类型的回退加入到监视列表", "把這些類別的回退加入到監視清單"),
            type: "set",
            setValues: {
              norm: window.wgULS("常规回退", "常規回退"),
              vand: window.wgULS("破坏回退", "破壞回退"),
              torev: window.wgULS("“恢复此版本”", "「恢復此版本」")
            }
          },
          // TwinkleConfig.watchRevertedExpiry
          // If any of the above items are selected, whether to expire the watch
          {
            name: "watchRevertedExpiry",
            label: window.wgULS("当回退页面时，加入到监视列表的期限", "當回退頁面時，加入到監視清單的期限"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          },
          // TwinkleConfig.offerReasonOnNormalRevert (boolean)
          // If to offer a prompt for extra summary reason for normal reverts, default to true
          {
            name: "offerReasonOnNormalRevert",
            label: window.wgULS("常规回退时询问理由", "常規回退時詢問理由"),
            helptip: window.wgULS("“常规”回退是中间的那个[回退]链接。", "「常規」回退是中間的那個[回退]連結。"),
            type: "boolean"
          },
          {
            name: "confirmOnFluff",
            label: window.wgULS("回退前要求确认（所有设备）", "回退前要求確認（所有裝置）"),
            helptip: window.wgULS("对于使用移动设备的用户，或者意志不坚定的。", "對於使用行動裝置的使用者，或者意志不堅定的。"),
            type: "boolean"
          },
          // TwinkleConfig.showRollbackLinks (array)
          // Where Twinkle should show rollback links:
          // diff, others, mine, contribs, history, recent
          // Note from TTO: |contribs| seems to be equal to |others| + |mine|, i.e. redundant, so I left it out heres
          {
            name: "showRollbackLinks",
            label: window.wgULS("在这些页面上显示回退链接", "在這些頁面上顯示回退連結"),
            type: "set",
            setValues: {
              diff: window.wgULS("差异", "差異"),
              history: window.wgULS("历史记录", "歷史記錄"),
              others: window.wgULS("其它用户的贡献", "其它使用者的貢獻"),
              mine: window.wgULS("我的贡献", "我的貢獻"),
              recentchanges: window.wgULS("最近更改", "近期變更"),
              recentchangeslinked: window.wgULS("相关更改", "相關變更")
            }
          },
          {
            name: "customRevertSummary",
            label: "回退理由",
            helptip: window.wgULS("在查看差异时可选，仅善意回退、常规回退、恢复此版本", "在檢視差異時可選，僅善意回退、常規回退、恢復此版本"),
            type: "customList",
            customListValueTitle: "理由",
            customListLabelTitle: window.wgULS("显示的文字", "顯示的文字")
          }
        ]
      }, {
        title: window.wgULS("快速删除", "快速刪除"),
        module: "speedy",
        preferences: [
          {
            name: "speedySelectionStyle",
            label: window.wgULS("什么时候执行标记或删除", "什麼時候執行標記或刪除"),
            type: "enum",
            enumValues: {
              buttonClick: window.wgULS("当我点“提交”时", "當我點「提交」時"),
              radioClick: window.wgULS("当我点一个选项时", "當我點一個選項時")
            }
          },
          // TwinkleConfig.watchSpeedyPages (array)
          // Whether to add speedy tagged pages to watchlist
          {
            name: "watchSpeedyPages",
            label: window.wgULS("将以下理由加入到监视列表", "將以下理由加入到監視清單"),
            type: "set",
            setValues: Twinkle.config.commonSets.csdCriteria,
            setDisplayOrder: Twinkle.config.commonSets.csdCriteriaDisplayOrder
          },
          // TwinkleConfig.watchSpeedyExpiry
          // If any of the above items are selected, whether to expire the watch
          {
            name: "watchSpeedyExpiry",
            label: window.wgULS("当标记页面时，加入到监视列表的期限", "當標記頁面時，加入到監視清單的期限"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          },
          // TwinkleConfig.markSpeedyPagesAsPatrolled (boolean)
          // If, when applying speedy template to page, to mark the page as patrolled (if the page was reached from NewPages)
          {
            name: "markSpeedyPagesAsPatrolled",
            label: window.wgULS("标记时标记页面为已巡查（如可能）", "標記時標記頁面為已巡查（如可能）"),
            type: "boolean"
          },
          // TwinkleConfig.notifyUserOnSpeedyDeletionNomination (array)
          // What types of actions should result that the author of the page being notified of nomination
          {
            name: "notifyUserOnSpeedyDeletionNomination",
            label: window.wgULS("仅在使用以下理由时通知页面创建者", "僅在使用以下理由時通知頁面建立者"),
            helptip: window.wgULS("尽管您在对话框中选择通知，通知仍只会在使用这些理由时发出。", "儘管您在對話方塊中選擇通知，通知仍只會在使用這些理由時發出。"),
            type: "set",
            setValues: Twinkle.config.commonSets.csdCriteriaNotification,
            setDisplayOrder: Twinkle.config.commonSets.csdCriteriaNotificationDisplayOrder
          },
          // TwinkleConfig.promptForSpeedyDeletionSummary (array of strings)
          {
            name: "promptForSpeedyDeletionSummary",
            label: window.wgULS("使用以下理由删除时允许编辑删除理由", "使用以下理由刪除時允許編輯刪除理由"),
            adminOnly: true,
            type: "set",
            setValues: Twinkle.config.commonSets.csdAndDICriteria,
            setDisplayOrder: Twinkle.config.commonSets.csdAndDICriteriaDisplayOrder
          },
          // TwinkleConfig.openUserTalkPageOnSpeedyDelete (array of strings)
          // What types of actions that should result user talk page to be opened when speedily deleting (admin only)
          {
            name: "openUserTalkPageOnSpeedyDelete",
            label: window.wgULS("使用以下理由时打开用户讨论页", "使用以下理由時打開使用者討論頁"),
            adminOnly: true,
            type: "set",
            setValues: Twinkle.config.commonSets.csdAndDICriteria,
            setDisplayOrder: Twinkle.config.commonSets.csdAndDICriteriaDisplayOrder
          },
          // TwinkleConfig.deleteTalkPageOnDelete (boolean)
          // If talk page if exists should also be deleted (CSD G8) when spedying a page (admin only)
          {
            name: "deleteTalkPageOnDelete",
            label: window.wgULS("默认勾选“删除讨论页”", "預設勾選「刪除討論頁」"),
            adminOnly: true,
            type: "boolean"
          },
          {
            name: "deleteRedirectsOnDelete",
            label: window.wgULS("默认勾选“删除重定向”", "預設勾選「刪除重新導向」"),
            adminOnly: true,
            type: "boolean"
          },
          // TwinkleConfig.deleteSysopDefaultToDelete (boolean)
          // Make the CSD screen default to "delete" instead of "tag" (admin only)
          {
            name: "deleteSysopDefaultToDelete",
            label: window.wgULS("默认为直接删除而不是标记", "預設為直接刪除而不是標記"),
            helptip: window.wgULS("若已放置快速删除标记，则永远默认为删除模式。", "若已放置快速刪除標記，則永遠預設為刪除模式。"),
            adminOnly: true,
            type: "boolean"
          },
          // TwinkleConfig.speedyWindowWidth (integer)
          // Defines the width of the Twinkle SD window in pixels
          {
            name: "speedyWindowWidth",
            label: window.wgULS("快速删除对话框宽度（像素）", "快速刪除對話方塊寬度（像素）"),
            type: "integer"
          },
          // TwinkleConfig.speedyWindowWidth (integer)
          // Defines the width of the Twinkle SD window in pixels
          {
            name: "speedyWindowHeight",
            label: window.wgULS("快速删除对话框高度（像素）", "快速刪除對話方塊高度（像素）"),
            helptip: window.wgULS("若您有一台很大的显示器，您可以将此调高。", "若您有一台很大的顯示器，您可以將此調高。"),
            type: "integer"
          },
          {
            name: "logSpeedyNominations",
            label: window.wgULS("在用户空间中记录所有快速删除提名", "在使用者空間中記錄所有快速刪除提名"),
            helptip: window.wgULS("非管理员无法访问到已删除的贡献，用户空间日志提供了一个很好的方法来记录这些历史。", "非管理員無法存取到已刪除的貢獻，使用者空間日誌提供了一個很好的方法來記錄這些歷史。"),
            type: "boolean"
          },
          {
            name: "speedyLogPageName",
            label: window.wgULS("在此页保留日志", "在此頁保留日誌"),
            helptip: window.wgULS("在此框中输入子页面名称，您将在User:<i>用户名</i>/<i>子页面</i>找到CSD日志。仅在启用日志时工作。", "在此框中輸入子頁面名稱，您將在User:<i>使用者名稱</i>/<i>子頁面</i>找到CSD日誌。僅在啟用日誌時工作。"),
            type: "string"
          },
          {
            name: "noLogOnSpeedyNomination",
            label: window.wgULS("在使用以下理由时不做记录", "在使用以下理由時不做記錄"),
            type: "set",
            setValues: Twinkle.config.commonSets.csdAndDICriteria,
            setDisplayOrder: Twinkle.config.commonSets.csdAndDICriteriaDisplayOrder
          },
          {
            name: "enlargeG7Input",
            label: window.wgULS("扩大CSD G7的按钮", "擴大CSD G7的按鈕"),
            helptip: window.wgULS("扩为默认的两倍大。", "擴為預設的兩倍大。"),
            type: "boolean"
          }
        ]
      }, {
        title: window.wgULS("标记", "標記"),
        module: "tag",
        preferences: [{
          name: "watchTaggedPages",
          label: window.wgULS("标记时加入到监视列表", "標記時加入到監視清單"),
          type: "enum",
          enumValues: Twinkle.config.watchlistEnums
        }, {
          name: "watchMergeDiscussions",
          label: window.wgULS("加入合并讨论时监视讨论页", "加入合併討論時監視討論頁"),
          type: "enum",
          enumValues: Twinkle.config.watchlistEnums
        }, {
          name: "markTaggedPagesAsMinor",
          label: window.wgULS("将标记标记为小修改", "將標記標記為小修改"),
          type: "boolean"
        }, {
          name: "markTaggedPagesAsPatrolled",
          label: window.wgULS("默认勾选“标记页面为已巡查”框", "預設勾選「標記頁面為已巡查」框"),
          type: "boolean"
        }, {
          name: "groupByDefault",
          label: window.wgULS("默认勾选“合并到{{multiple issues}}”复选框", "預設勾選「合併到{{multiple issues}}」核取方塊"),
          type: "boolean"
        }, {
          name: "tagArticleSortOrder",
          label: window.wgULS("条目标记的默认查看方式", "條目標記的預設檢視方式"),
          type: "enum",
          enumValues: {
            cat: window.wgULS("按类型", "按類別"),
            alpha: "按字母"
          }
        }, {
          name: "customTagList",
          label: window.wgULS("自定义条目维护标记", "自訂條目維護標記"),
          helptip: window.wgULS("这些会出现在列表的末尾。", "這些會出現在列表的末尾。"),
          type: "customList",
          customListValueTitle: window.wgULS("模板名（不含大括号）", "模板名（不含大括號）"),
          customListLabelTitle: window.wgULS("显示的文字", "顯示的文字")
        }, {
          name: "customFileTagList",
          label: window.wgULS("自定义文件维护标记", "自訂檔案維護標記"),
          helptip: window.wgULS("这些会出现在列表的末尾。", "這些會出現在列表的末尾。"),
          type: "customList",
          customListValueTitle: window.wgULS("模板名（不含大括号）", "模板名（不含大括號）"),
          customListLabelTitle: window.wgULS("显示的文字", "顯示的文字")
        }, {
          name: "customRedirectTagList",
          label: window.wgULS("自定义重定向维护标记", "自訂重新導向維護標記"),
          helptip: window.wgULS("这些会出现在列表的末尾。", "這些會出現在列表的末尾。"),
          type: "customList",
          customListValueTitle: window.wgULS("模板名（不含大括号）", "模板名（不含大括號）"),
          customListLabelTitle: window.wgULS("显示的文字", "顯示的文字")
        }]
      }, {
        title: "小作品",
        module: "stub",
        preferences: [{
          name: "watchStubbedPages",
          label: window.wgULS("标记时加入到监视列表", "標記時加入到監視清單"),
          type: "boolean"
        }, {
          name: "markStubbedPagesAsMinor",
          label: window.wgULS("将小作品标记为小修改", "將小作品標記為小修改"),
          type: "boolean"
        }, {
          name: "markStubbedPagesAsPatrolled",
          label: window.wgULS("默认勾选“标记页面为已巡查”框", "預設勾選「標記頁面為已巡查」框"),
          type: "boolean"
        }, {
          name: "stubArticleSortOrder",
          label: window.wgULS("条目小作品的默认查看方式", "條目小作品的預設檢視方式"),
          type: "enum",
          enumValues: {
            cat: window.wgULS("按类型", "按類別"),
            alpha: "按字母"
          }
        }, {
          name: "customStubList",
          label: window.wgULS("自定义条目小作品标记", "自訂條目小作品標記"),
          helptip: window.wgULS("这些会出现在列表的末尾。", "這些會出現在列表的末尾。"),
          type: "customList",
          customListValueTitle: window.wgULS("模板名（不含大括号）", "模板名（不含大括號）"),
          customListLabelTitle: window.wgULS("显示的文字", "顯示的文字")
        }]
      }, {
        title: "通告",
        module: "talkback",
        preferences: [{
          name: "markTalkbackAsMinor",
          label: window.wgULS("将通告标记为小修改", "將通告標記為小修改"),
          type: "boolean"
        }, {
          name: "insertTalkbackSignature",
          label: window.wgULS("通告时加入签名", "通告時加入簽名"),
          type: "boolean"
        }, {
          name: "talkbackHeading",
          label: window.wgULS("通告所用的小节标题", "通告所用的小節標題"),
          type: "string"
        }, {
          name: "mailHeading",
          label: window.wgULS("“有新邮件”所用的小节标题", "「有新郵件」所用的小節標題"),
          type: "string"
        }]
      }, {
        title: window.wgULS("取消链入", "取消連入"),
        module: "unlink",
        preferences: [
          // TwinkleConfig.unlinkNamespaces (array)
          // In what namespaces unlink should happen, default in 0 (article) and 100 (portal)
          {
            name: "unlinkNamespaces",
            label: window.wgULS("取消以下命名空间中的反向链接", "取消以下命名空間中的反向連結"),
            helptip: window.wgULS("请避免选择讨论页，因这样会导致Twinkle试图修改讨论存档。", "請避免選擇討論頁，因這樣會導致Twinkle試圖修改討論存檔。"),
            type: "set",
            setValues: Twinkle.config.commonSets.namespacesNoSpecial
          }
        ]
      }, {
        title: window.wgULS("警告用户", "警告使用者"),
        module: "warn",
        preferences: [
          // TwinkleConfig.defaultWarningGroup (int)
          // if true, watch the page which has been dispatched an warning or notice, if false, default applies
          {
            name: "defaultWarningGroup",
            label: window.wgULS("默认警告级别", "預設警告級別"),
            type: "enum",
            enumValues: {
              1: "1：注意",
              2: "2：警告",
              3: window.wgULS("单层级提醒", "單層級提醒"),
              4: window.wgULS("单层级警告", "單層級警告"),
              5: window.wgULS("自定义提醒或警告", "自訂提醒或警告"),
              6: "所有警告模板",
              7: window.wgULS("自动选择层级", "自動選擇層級")
              // 8 was used for block templates before #260
              // 9 was deprecated
              // 10 was deprecated
              // 11 was deprecated
            }
          },
          // TwinkleConfig.combinedSingletMenus (boolean)
          // if true, show one menu with both single-issue notices and warnings instead of two separately
          {
            name: "combinedSingletMenus",
            label: window.wgULS("将两个单层级菜单合并成一个", "將兩個單層級選單合併成一個"),
            helptip: window.wgULS("当启用此选项时，无论默认警告级别选择单层级通知或单层级警告皆属于此项。", "當啟用此選項時，無論預設警告級別選擇單層級通知或單層級警告皆屬於此項。"),
            type: "boolean"
          },
          // TwinkleConfig.watchWarnings (string)
          // Watchlist setting for the page which has been dispatched an warning or notice
          {
            name: "watchWarnings",
            label: window.wgULS("警告时加入用户讨论页到监视列表", "警告時加入使用者討論頁到監視清單"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          },
          // TwinkleConfig.oldSelect (boolean)
          // if true, use the native select menu rather the jquery chosen-based one
          {
            name: "oldSelect",
            label: window.wgULS("使用不可搜索的经典菜单", "使用不可搜尋的經典選單"),
            type: "boolean"
          },
          {
            name: "customWarningList",
            label: window.wgULS("自定义警告模板", "自訂警告模板"),
            helptip: window.wgULS("您可以加入模板或用户子页面。自定义警告会出现在警告对话框中“自定义警告”一节。", "您可以加入模板或使用者子頁面。自訂警告會出現在警告對話方塊中「自訂警告」一節。"),
            type: "customList",
            customListValueTitle: window.wgULS("模板名（不含大括号）", "模板名（不含大括號）"),
            customListLabelTitle: window.wgULS("显示的文字（和编辑摘要）", "顯示的文字（和編輯摘要）")
          }
        ]
      }, {
        title: window.wgULS("存废讨论", "存廢討論"),
        module: "xfd",
        preferences: [
          {
            name: "logXfdNominations",
            label: window.wgULS("在用户空间中记录所有存废讨论提名", "在使用者空間中記錄所有存廢討論提名"),
            helptip: window.wgULS("该日志供您追踪所有通过Twinkle提交的存废讨论", "該日誌供您追蹤所有透過Twinkle提交的存廢討論"),
            type: "boolean"
          },
          {
            name: "xfdLogPageName",
            label: window.wgULS("在此页保留日志", "在此頁保留日誌"),
            helptip: window.wgULS("在此框中输入子页面名称，您将在User:<i>用户名</i>/<i>子页面</i>找到XFD日志。仅在启用日志时工作。", "在此框中輸入子頁面名稱，您將在User:<i>使用者名稱</i>/<i>子頁面</i>找到XFD日誌。僅在啟用日誌時工作。"),
            type: "string"
          },
          {
            name: "noLogOnXfdNomination",
            label: window.wgULS("在使用以下理由时不做记录", "在使用以下理由時不做記錄"),
            type: "set",
            setValues: Twinkle.config.commonSets.xfdCriteria,
            setDisplayOrder: Twinkle.config.commonSets.xfdCriteriaDisplayOrder
          },
          // TwinkleConfig.xfdWatchPage (string)
          // The watchlist setting of the page being nominated for XfD.
          {
            name: "xfdWatchPage",
            label: window.wgULS("加入提名的页面到监视列表", "加入提名的頁面到監視清單"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          },
          // TwinkleConfig.xfdWatchDiscussion (string)
          // The watchlist setting of the newly created XfD page (for those processes that create discussion pages for each nomination),
          // or the list page for the other processes.
          {
            name: "xfdWatchDiscussion",
            label: window.wgULS("加入存废讨论页到监视列表", "加入存廢討論頁到監視清單"),
            helptip: window.wgULS("当日的页面。", "當日的頁面。"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          },
          // TwinkleConfig.xfdWatchUser (string)
          // The watchlist setting of the user talk page if they receive a notification.
          {
            name: "xfdWatchUser",
            label: window.wgULS("加入创建者讨论页到监视列表（在通知时）", "加入建立者討論頁到監視清單（在通知時）"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          },
          {
            name: "markXfdPagesAsPatrolled",
            label: window.wgULS("标记时标记页面为已巡查（如可能）", "標記時標記頁面為已巡查（如可能）"),
            helptip: window.wgULS("基于技术原因，页面仅会在由Special:NewPages到达时被标记为已巡查。", "基於技術原因，頁面僅會在由Special:NewPages到達時被標記為已巡查。"),
            type: "boolean"
          },
          {
            name: "FwdCsdToXfd",
            label: window.wgULS("提删类型增加转交自快速删除候选", "提刪類別增加轉交自快速刪除候選"),
            helptip: window.wgULS("请确保您充分了解[[LIB:快速删除条例]]才开启此功能。", "請確保您充分了解[[LIB:快速刪除條例]]才開啟此功能。"),
            type: "boolean"
          },
          {
            name: "afdDefaultCategory",
            label: window.wgULS("默认提删类型", "預設提刪類別"),
            helptip: window.wgULS("若选择“相同于上次选择”将使用localStorage来记忆。", "若選擇「相同於上次選擇」將使用localStorage來記憶。"),
            type: "enum",
            enumValues: {
              delete: window.wgULS("删除", "刪除"),
              same: window.wgULS("相同于上次选择", "相同於上次選擇")
            }
          },
          {
            name: "afdFameDefaultReason",
            label: window.wgULS("默认关注度提删理由", "預設關注度提刪理由"),
            helptip: window.wgULS("用于批量提删。", "用於批次提刪。"),
            type: "string"
          },
          {
            name: "afdSubstubDefaultReason",
            label: window.wgULS("默认小小作品提删理由", "預設小小作品提刪理由"),
            helptip: window.wgULS("用于批量提删。", "用於批次提刪。"),
            type: "string"
          }
        ]
      }, {
        title: window.wgULS("关闭存废讨论", "關閉存廢討論"),
        module: "close",
        preferences: [{
          name: "XfdClose",
          label: window.wgULS("在存废讨论显示关闭讨论按钮", "在存廢討論顯示關閉討論按鈕"),
          helptip: window.wgULS("请确保您充分了解[[LIB:删除条例]]才开启此功能。", "請確保您充分了解[[LIB:刪除條例]]才開啟此功能。"),
          type: "enum",
          enumValues: {
            hide: window.wgULS("不显示", "不顯示"),
            nonadminonly: window.wgULS("只包含非管理员可使用选项", "只包含非管理員可使用選項"),
            all: window.wgULS("显示所有选项", "顯示所有選項")
          }
        }]
      }, {
        title: window.wgULS("侵犯著作权", "侵犯著作權"),
        module: "copyvio",
        preferences: [
          // TwinkleConfig.copyvioWatchPage (string)
          // The watchlist setting of the page being nominated for XfD.
          {
            name: "copyvioWatchPage",
            label: window.wgULS("加入提报的页面到监视列表", "加入提報的頁面到監視清單"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          },
          // TwinkleConfig.copyvioWatchUser (string)
          // The watchlist setting of the user if he receives a notification.
          {
            name: "copyvioWatchUser",
            label: window.wgULS("加入创建者讨论页到监视列表（在通知时）", "加入建立者討論頁到監視清單（在通知時）"),
            type: "enum",
            enumValues: Twinkle.config.watchlistEnums
          },
          // TwinkleConfig.markCopyvioPagesAsPatrolled (boolean)
          // If, when applying copyvio template to page, to mark the page as patrolled (if the page was reached from NewPages)
          {
            name: "markCopyvioPagesAsPatrolled",
            label: window.wgULS("标记时标记页面为已巡查（如可能）", "標記時標記頁面為已巡查（如可能）"),
            helptip: window.wgULS("基于技术原因，页面仅会在由Special:NewPages到达时被标记为已巡查。", "基於技術原因，頁面僅會在由Special:NewPages到達時被標記為已巡查。"),
            type: "boolean"
          }
        ]
      }, {
        title: window.wgULS("隐藏", "隱藏"),
        hidden: true,
        preferences: [
          // twinkle.js: portlet setup
          {
            name: "portletArea",
            type: "string"
          },
          {
            name: "portletId",
            type: "string"
          },
          {
            name: "portletName",
            type: "string"
          },
          {
            name: "portletType",
            type: "string"
          },
          {
            name: "portletNext",
            type: "string"
          },
          // twinklefluff.js: defines how many revision to query maximum, maximum possible is 50, default is 50
          {
            name: "revertMaxRevisions",
            type: "integer"
          },
          // twinklebatchdelete.js: How many pages should be processed maximum
          {
            name: "batchMax",
            type: "integer",
            adminOnly: true
          },
          // How many pages should be processed at a time by deprod and batchdelete/protect/undelete
          {
            name: "batchChunks",
            type: "integer",
            adminOnly: true
          }
        ]
      }];
      Twinkle.config.init = () => {
        if (mw.config.get("wgPageName") === Twinkle.getPref("configPage") && mw.config.get("wgAction") === "view") {
          if (!document.querySelector("#twinkle-config")) {
            return;
          }
          const contentdiv = document.querySelector("#twinkle-config-content");
          contentdiv.textContent = "";
          const visibleSections = [];
          var _iterator63 = _createForOfIteratorHelper(Twinkle.config.sections), _step63;
          try {
            for (_iterator63.s(); !(_step63 = _iterator63.n()).done; ) {
              const section = _step63.value;
              if (section.hidden || section.adminOnly && !Morebits.userIsSysop) {
                continue;
              }
              visibleSections.push({
                title: section.title,
                module: section.module,
                preferences: section.preferences.filter((pref) => {
                  return !pref.adminOnly || Morebits.userIsSysop;
                })
              });
            }
          } catch (err) {
            _iterator63.e(err);
          } finally {
            _iterator63.f();
          }
          const initialValues = {};
          for (var _i1 = 0, _visibleSections = visibleSections; _i1 < _visibleSections.length; _i1++) {
            const section = _visibleSections[_i1];
            var _iterator64 = _createForOfIteratorHelper(section.preferences), _step64;
            try {
              for (_iterator64.s(); !(_step64 = _iterator64.n()).done; ) {
                const pref = _step64.value;
                const gotPref = Twinkle.getPref(pref.name);
                if (pref.type === "enum" && typeof gotPref === "boolean") {
                  initialValues[pref.name] = gotPref ? "yes" : "no";
                } else {
                  initialValues[pref.name] = gotPref;
                }
              }
            } catch (err) {
              _iterator64.e(err);
            } finally {
              _iterator64.f();
            }
          }
          const root = document.createElement("div");
          contentdiv.appendChild(root);
          const app = (0, import_vue77.createApp)({
            render: () => {
              return (0, import_vue77.h)(TwConfigPanel_default2, {
                sections: visibleSections,
                defaults: Twinkle.defaultConfig,
                initialValues,
                onSubmit: (values, statusContainer, restore) => {
                  Twinkle.config.save(values, statusContainer, restore);
                }
              });
            }
          });
          app.mount(root);
          if (window.location.hash) {
            const loc = window.location.hash;
            window.location.hash = "";
            window.location.hash = loc;
          }
        } else if (mw.config.get("wgNamespaceNumber") === mw.config.get("wgNamespaceIds").user && mw.config.get("wgTitle").indexOf(mw.config.get("wgUserName")) === 0 && mw.config.get("wgPageName").slice(-3) === ".js") {
          const box = document.createElement("div");
          box.setAttribute("id", "twinkle-config-headerbox");
          let link;
          const scriptPageName = mw.config.get("wgPageName").slice(mw.config.get("wgPageName").lastIndexOf("/") + 1, mw.config.get("wgPageName").lastIndexOf(".js"));
          if (scriptPageName === "twinkleoptions") {
            box.setAttribute("class", "config-twopt-box");
            if (mw.config.get("wgArticleId") > 0) {
              box.appendChild(document.createTextNode(window.wgULS("这页包含您的Twinkle参数设置，您可使用", "這頁包含您的Twinkle偏好設定，您可使用")));
            } else {
              box.appendChild(document.createTextNode(window.wgULS("您可配置您的Twinkle，通过使用", "您可配置您的Twinkle，通過使用")));
            }
            link = document.createElement("a");
            link.setAttribute("href", mw.util.getUrl(Twinkle.getPref("configPage")));
            link.appendChild(document.createTextNode(window.wgULS("Twinkle参数设置面板", "Twinkle偏好設定面板")));
            box.appendChild(link);
            box.appendChild(document.createTextNode(window.wgULS("，或直接编辑本页。", "，或直接編輯本頁。")));
            $(box).insertAfter($body.find("#contentSub"));
          } else if (["vector", "vector-2022", "gongbi", "citizen", "common"].includes(scriptPageName)) {
            box.setAttribute("class", "config-userskin-box");
            box.appendChild(document.createTextNode(window.wgULS("若您想配置您的Twinkle，请使用", "若您想配置您的Twinkle，請使用")));
            link = document.createElement("a");
            link.setAttribute("href", mw.util.getUrl(Twinkle.getPref("configPage")));
            link.appendChild(document.createTextNode(window.wgULS("Twinkle参数设置面板", "Twinkle偏好設定面板")));
            box.appendChild(link);
            box.appendChild(document.createTextNode("。"));
            $(box).insertAfter($body.find("#contentSub"));
          }
        }
      };
      Twinkle.config.save = (values, statusContainer, restore) => {
        Morebits.status.init(statusContainer);
        const userjs = "".concat(mw.config.get("wgFormattedNamespaces")[mw.config.get("wgNamespaceIds").user], ":").concat(mw.config.get("wgUserName"), "/twinkleoptions.js");
        const ysarchives_page = new Morebits.wiki.page(userjs, window.wgULS("保存参数设置到 ", "儲存偏好設定到 ") + userjs);
        ysarchives_page.setCallbackParameters({
          values,
          restore
        });
        ysarchives_page.load(Twinkle.config.writePrefs);
      };
      Twinkle.config.writePrefs = (pageobj) => {
        const {
          values,
          restore
        } = pageobj.getCallbackParameters();
        const newConfig = {
          optionsVersion: 2.1
        };
        const compare = (a, b) => {
          if (Array.isArray(a)) {
            if (a.length !== b.length) {
              return false;
            }
            a.sort();
            b.sort();
            var _iterator65 = _createForOfIteratorHelper(a.entries()), _step65;
            try {
              for (_iterator65.s(); !(_step65 = _iterator65.n()).done; ) {
                const [i, element] = _step65.value;
                if (typeof element === "object" && (element.label !== b[i].label || element.value !== b[i].value)) {
                  return false;
                } else if (element.toString() !== b[i].toString()) {
                  return false;
                }
              }
            } catch (err) {
              _iterator65.e(err);
            } finally {
              _iterator65.f();
            }
            return true;
          }
          return a === b;
        };
        $(Twinkle.config.sections).each((sectionkey, section) => {
          if (section.adminOnly && !Morebits.userIsSysop) {
            return;
          }
          $(section.preferences).each((prefkey, pref) => {
            var _values$pref$name;
            let userValue;
            if (!pref.adminOnly || Morebits.userIsSysop) {
              if (!section.hidden) {
                switch (pref.type) {
                  case "boolean":
                    userValue = values[pref.name] === true;
                    break;
                  case "string":
                  // read from the input box or combo box
                  case "enum":
                    userValue = String((_values$pref$name = values[pref.name]) !== null && _values$pref$name !== void 0 ? _values$pref$name : "");
                    break;
                  case "integer":
                    userValue = Number.parseInt(values[pref.name], 10);
                    if (Number.isNaN(userValue)) {
                      var _values$pref$name2;
                      Morebits.status.warn(window.wgULS("保存", "儲存"), "".concat(window.wgULS("您为 ", "您為 ") + pref.name, " 指定的值（").concat(String((_values$pref$name2 = values[pref.name]) !== null && _values$pref$name2 !== void 0 ? _values$pref$name2 : "")).concat(window.wgULS("）不合法，会继续保存操作，但此值将会跳过。", "）不合法，會繼續儲存操作，但此值將會跳過。")));
                      userValue = null;
                    }
                    break;
                  case "set":
                    userValue = Array.isArray(values[pref.name]) ? [...values[pref.name]] : [];
                    break;
                  case "customList":
                    userValue = values[pref.name];
                    break;
                  default:
                    void mw.notify("twinkleconfig: 未知数据类型，属性 ".concat(pref.name), {
                      type: "warn",
                      tag: "twinkleconfig"
                    });
                    break;
                }
              } else if (Twinkle.prefs) {
                userValue = Twinkle.prefs[pref.name];
              }
            }
            if (userValue !== void 0 && !compare(userValue, Twinkle.defaultConfig[pref.name])) {
              newConfig[pref.name] = userValue;
            }
          });
        });
        const nowiki = "nowiki";
        let text = "// <".concat(nowiki, ">\n").concat(window.wgULS("// twinkleoptions.js：用户Twinkle参数设置文件\n//\n// 注：修改您的参数设置最简单的办法是使用\n// Twinkle参数设置面板，在[[".concat(Morebits.pageNameNorm, "]]。\n//\n// 这个文件是自动生成的，您所做的任何修改（除了\n// 以一种合法的JavaScript的方式来修改这些属性值）会\n// 在下一次您点击“保存”时被覆盖。\n// 修改此文件时，请记得使用合法的JavaScript。\n"), "// twinkleoptions.js：使用者Twinkle參數設定檔案\n//\n// 註：修改您的參數設定最簡單的辦法是使用\n// Twinkle參數設定面板，在[[".concat(Morebits.pageNameNorm, "]]。\n//\n// 這個檔案是自動產生的，您所做的任何修改（除了\n// 以一種合法的JavaScript的方式來修改這些屬性值）會\n// 在下一次您點擊「儲存」時被覆蓋。\n// 修改此檔案時，請記得使用合法的JavaScript。\n")));
        text += "\nwindow.Twinkle = window.Twinkle || {};\nwindow.Twinkle.prefs = window.Twinkle.prefs || {};\nwindow.Twinkle.prefs = ";
        text += JSON.stringify(newConfig, null, 2);
        text += ";\n\n".concat(window.wgULS("// twinkleoptions.js到此为止\n", "// twinkleoptions.js到此為止\n"), "// </").concat(nowiki, ">");
        pageobj.setPageText(text);
        pageobj.setEditSummary(window.wgULS("保存Twinkle参数设置：来自[[", "儲存Twinkle偏好設定：來自[[") + Morebits.pageNameNorm + window.wgULS("]]的自动编辑", "]]的自動編輯"));
        pageobj.setChangeTags(Twinkle.changeTags);
        pageobj.setCreateOption("recreate");
        pageobj.save(() => {
          Twinkle.config.saveSuccess(pageobj);
          if (restore) {
            restore();
          }
        }, () => {
          if (restore) {
            restore();
          }
        });
      };
      Twinkle.config.saveSuccess = (pageobj) => {
        pageobj.getStatusElement().info("成功");
        const noticebox = document.createElement("div");
        noticebox.className = "mw-message-box mw-message-box-success";
        noticebox.style.fontSize = "100%";
        noticebox.style.marginTop = "2em";
        noticebox.innerHTML = "<p><b>".concat(window.wgULS("您的Twinkle参数设置已被保存。", "您的Twinkle偏好設定已被儲存。"), "</b></p><p>").concat(window.wgULS("要看到这些更改，您可能需要", "要看到這些更改，您可能需要"), '<a href="').concat(mw.util.getUrl("LIB:BYPASS"), '" title="LIB:BYPASS"><b>').concat(window.wgULS("绕过浏览器缓存", "繞過瀏覽器快取"), "</b></a>。</p>");
        Morebits.status.root.appendChild(noticebox);
        const noticeclear = document.createElement("br");
        noticeclear.style.clear = "both";
        Morebits.status.root.appendChild(noticeclear);
      };
      Twinkle.addInitCallback(Twinkle.config.init);
    })();
  }
});
//! src/Twinkle/Twinkle.js
(function() {
  var _twinkleLoad = _asyncToGenerator(function* () {
    yield Promise.resolve().then(() => (init_twinkle(), twinkle_exports));
    yield Promise.resolve().then(() => (init_twinklearv(), twinklearv_exports));
    yield Promise.resolve().then(() => (init_twinklewarn(), twinklewarn_exports));
    yield Promise.resolve().then(() => (init_twinkleblock(), twinkleblock_exports));
    yield Promise.resolve().then(() => (init_friendlytalkback(), friendlytalkback_exports));
    yield Promise.resolve().then(() => (init_twinklespeedy(), twinklespeedy_exports));
    yield Promise.resolve().then(() => (init_twinklecopyvio(), twinklecopyvio_exports));
    yield Promise.resolve().then(() => (init_twinklexfd(), twinklexfd_exports));
    yield Promise.resolve().then(() => (init_twinkleimage(), twinkleimage_exports));
    yield Promise.resolve().then(() => (init_twinkleprotect(), twinkleprotect_exports));
    yield Promise.resolve().then(() => (init_friendlytag(), friendlytag_exports));
    yield Promise.resolve().then(() => (init_twinklestub(), twinklestub_exports));
    yield Promise.resolve().then(() => (init_twinklediff(), twinklediff_exports));
    yield Promise.resolve().then(() => (init_twinkleunlink(), twinkleunlink_exports));
    yield Promise.resolve().then(() => (init_twinklefluff(), twinklefluff_exports));
    yield Promise.resolve().then(() => (init_twinklebatchdelete(), twinklebatchdelete_exports));
    yield Promise.resolve().then(() => (init_twinklebatchundelete(), twinklebatchundelete_exports));
    yield Promise.resolve().then(() => (init_twinklebatchprotect(), twinklebatchprotect_exports));
    yield Promise.resolve().then(() => (init_twinkleclose(), twinkleclose_exports));
    yield Promise.resolve().then(() => (init_twinkleconfig(), twinkleconfig_exports));
  });
  function twinkleLoad() {
    return _twinkleLoad.apply(this, arguments);
  }
  return twinkleLoad;
})()();

})();

/* </nowiki> */

