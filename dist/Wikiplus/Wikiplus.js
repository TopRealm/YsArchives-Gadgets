/**
 * SPDX-License-Identifier: CC-BY-SA-4.0 OR Apache-2.0
 * _addText: '{{Gadget Header|title=Wikiplus|license=CC-BY-SA-4.0|license2=Apache-2.0}}'
 *
 * Wikiplus
 *
 * @base {@link https://github.com/Wikiplus/Wikiplus}
 * @source {@link https://git.qiuwen.net.cn/InterfaceAdmin/Wikiplus}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/Wikiplus/}
 * @author Eridanus Sora (妹空酱)
 * @license CC-BY-SA-4.0 {@link https://youshou.wiki/wiki/H:CC-BY-SA-4.0} OR Apache-2.0 {@link http://www.apache.org/licenses/LICENSE-2.0}
 */

/**
 * Copyright 2014-2024 Eridanus Sora (妹空酱)
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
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

// dist/Wikiplus/Wikiplus.js
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, e) {
  if ("object" != typeof t || !t) return t;
  var r;
  if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
    var i = r.call(t, e || "default");
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === e ? String : Number)(t);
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
//! src/Wikiplus/src/wikiplus.css
var init_wikiplus = __esm({
  "src/Wikiplus/src/wikiplus.css"() {
  }
});
//! src/Wikiplus/src/utils/constants.ts
var Constants;
var constants_default;
var init_constants = __esm({
  "src/Wikiplus/src/utils/constants.ts"() {
    "use strict";
    Constants = class Constants {
      constructor() {
        _defineProperty(this, "version", "4.1.0");
        _defineProperty(this, "userAgent", `YsArchives/1.1 Wikiplus/${this.version} (${this.wikiId})`);
      }
      get isArticle() {
        return window.mw.config.get("wgIsArticle");
      }
      get currentPageName() {
        return window.mw.config.get("wgPageName").replace(/ /g, "_");
      }
      get articleId() {
        return window.mw.config.get("wgArticleId");
      }
      get revisionId() {
        return window.mw.config.get("wgRevisionId");
      }
      get latestRevisionId() {
        return window.mw.config.get("wgCurRevisionId");
      }
      get articlePath() {
        return window.mw.config.get("wgArticlePath");
      }
      get scriptPath() {
        return window.mw.config.get("wgScriptPath");
      }
      get action() {
        return window.mw.config.get("wgAction");
      }
      get skin() {
        return window.mw.config.get("skin");
      }
      get userGroups() {
        return window.mw.config.get("wgUserGroups");
      }
      get wikiId() {
        return window.mw.config.get("wgWikiID");
      }
    };
    constants_default = new Constants();
  }
});
//! src/Wikiplus/languages/en.json
var en_default;
var init_en = __esm({
  "src/Wikiplus/languages/en.json"() {
    en_default = {
      __language: "en",
      __author: ["Eridanus Sora", "AnnAngela", "YinYan", "Hoshimi"],
      __version: "212",
      unknown_error_name: "Unknown error",
      api_unaccessiable: "API of this wiki is not available",
      api_unwriteable: "Write API of this wiki is not available",
      fail_to_get_timestamp: "Failed to get the timestamp of this page.",
      fail_to_get_edittoken: "Failed to get the EditToken of this page.",
      fail_to_get_pageinfo: "Failed to load information about this page",
      not_autoconfirmed_user: "You are not an autoconfirmed user",
      hit_abusefilter: "Your edit hit the abusefilter(s)",
      unknown_edit_error: "Unknown edit error",
      unknown_edit_error_message: "Unknown edit error($1)",
      notitle: "The title parameter must be set",
      notext: "The text parameter must be set",
      notoken: "The token parameter must be set",
      invalidsection: "The section parameter must be set to an integer or 'new'",
      protectedtitle: "This title has been protected from creation",
      cantcreate: "You don't have permission to create new pages",
      cantcreate_anon: "Anonymous users can't create new pages",
      articleexists: "The page you tried to create already exists",
      noimageredirect_anon: "Anonymous users can't create image redirects",
      noimageredirect: "You don't have the permission to create image redirects",
      spamdetected: "Your edit was rejected because it contained a spam fragment",
      filtered: "The filter callback function rejected your edit",
      contenttoobig: "The content you submitted exceeds the article size limit",
      noedit_anon: "Anonymous users can't edit pages",
      noedit: "You don't have the permission to edit pages",
      pagedeleted: "The page was deleted during your edit",
      emptypage: "Creating new, empty pages is not allowed",
      emptynewsection: "Creating empty new sections is not possible.",
      editconflict: "Edit Conflict! Don't panic. Please check the difference between your content below and the existing revision, then refresh the page to make another submit",
      revwrongpage: "The revision you are editing does not belong to this page",
      undofailure: "Undo failed due to conflicts.",
      missingtitle: "Missing title in your edit/creation",
      mustbeposted: "The edit must be submitted by POST method",
      readapidenied: "Read API Denied",
      writeapidenied: "Write API Denied",
      noapiwrite: "No available write API in this wiki",
      badtoken: "Invalid EditToken",
      missingparam: "One of the parameters title, pageid is required",
      invalidparammix: "The parameters title, pageid can not be used together",
      invalidtitle: "Invalid page title",
      nosuchpageid: "Inexistent page ID",
      pagecannotexist: "No access to create a new page in this namespace",
      nosuchrevid: "Revision ID does not exist",
      badmd5: "Invalid MD5",
      hookaborted: "Your edit was rejected by the hook(s)",
      parseerror: "Failed to parse the wikitext of this page",
      summaryrequired: "No summary in your edit",
      blocked: "You have been already BLOCKED",
      ratelimited: "You've exceeded your rate limit. Please have a tea and try again later",
      unknownerror: "Unknown error",
      nosuchsection: "There is no such section",
      sectionsnotsupported: "Can't edit in this section",
      editnotsupported: "Can't edit in this section by writing section",
      appendnotsupported: "Can't append/prepend wikitext to this page",
      redirect_appendonly: "Only append/prepend can be made to this page because of the rules of the redirect page",
      badformat: "This page's content model does not support the requested serialization format",
      customcssprotected: "You're not allowed to edit custom CSS pages",
      customjsprotected: "You're not allowed to edit custom JavaScript pages",
      cascadeprotected: "This page is under a cascading protection",
      network_edit_error: "Failed to edit this page because of network errors",
      redirect_to_summary: "Redirect to [[$1]] // Wikiplus",
      redirect_from_summary: "Redirect [[$1]] to [[$2]] // Wikiplus",
      need_init: "Wikiplus has not finished loading. Refresh the page and try again.",
      fail_to_get_wikitext: "Failed to load the wikitext of this page",
      quickedit_topbtn: "QuickEdit",
      quickedit_sectionbtn: "QuickEdit",
      fail_to_init_quickedit: "Failed to initialize Wikiplus",
      back: "Back",
      goto_editbox: "Jump to editbox",
      summary_placehold: "Edit summary",
      submit: "Submit",
      publish_page: "Publish Page",
      publish_change: "Publish Changes",
      preview: "Preview",
      cancel: "Cancel",
      mark_minoredit: "Mark this edit as a minor edit",
      onclose_confirm: "[Wikiplus] Do you really want to close this page when you are still editing it, as you will lose all your unsaved work?",
      quickedit_discard_changes: "Discard your unsaved changes?",
      quickedit_wait_for_save: "Please wait for your edit to finish saving.",
      quickedit_wait_for_reload: "Your edit was saved. Please wait for the page to reload.",
      fail_to_get_wikitext_when_edit: "Failed to load wikitext for your edit",
      cant_parse_wikitext: "Failed to parse the wikitext",
      loading_preview: "Loading the preview",
      submitting_edit: "Submitting your edit",
      edit_success: "Your edit is submitted within $1ms",
      empty_page_confirm: 'The wikitext in your edit is empty, which will empty this page.\r\nPlease set the value of key "empty" true to allow this kind of edits. (This is a tip for developers)',
      cross_page_edit: "The content you are editing belongs to another page, please wait...",
      cross_page_edit_submit: "Submitting your edit...",
      cross_page_edit_error: "Failed to load page information",
      install_tip: "Do you allow Wikiplus to collect non-sensitive data to help us develop Wikiplus and provide feedback to this site ($1)?",
      accept: "Yes",
      decline: "No",
      install_finish: "Wikiplus is installed, enjoy it",
      loading: "Loading",
      cant_add_funcbtn: "Failed to add buttons for Wikiplus",
      wikiplus_settings: "Wikiplus Setting",
      wikiplus_settings_desc: "Please modify your setting according to the standards below",
      wikiplus_settings_placeholder: "Your setting is empty, please modify your setting according to the documentation.",
      wikiplus_settings_grammar_error: "Syntax error in your setting",
      wikiplus_settings_saved: "Your settings have been saved",
      redirect_from: "Redirect from",
      redirect_desc: "Which page do you want to redirect here?",
      redirect_summary_desc: "Type your edit summary below (optional)",
      empty_input: "Empty input",
      redirect_saved: "Redirection is finished",
      uninited: "Wikiplus has not been fully initialized. Please refresh this page.",
      cant_parse_i18ncache: "Failed to parse the cache of i18n file",
      cant_load_language: "Failed to load i18n file",
      history_edit_warning: " // You are trying to edit a history revision of this page. This will apply to the latest revision. Please be careful.",
      create_page_tip: "<!-- You are now creating a new page. Please delete this line and be careful. -->",
      continue: "Continue anyway",
      default_summary_suffix: "// Edit via Wikiplus",
      cross_page_history_revision_edit_warning: "Editing another page while viewing an old revision is currently unsupported."
    };
  }
});
//! src/Wikiplus/languages/en-gb.json
var en_gb_default;
var init_en_gb = __esm({
  "src/Wikiplus/languages/en-gb.json"() {
    en_gb_default = {
      __language: "en-gb",
      __author: ["Hoshimi"],
      __version: "212",
      badformat: "This page's content model does not support the requested serialisation format",
      fail_to_init_quickedit: "Failed to initialise Wikiplus",
      uninited: "Wikiplus has not been fully initialised. Please refresh this page."
    };
  }
});
//! src/Wikiplus/languages/zh-hans.json
var zh_hans_default;
var init_zh_hans = __esm({
  "src/Wikiplus/languages/zh-hans.json"() {
    zh_hans_default = {
      __language: "zh-hans",
      __author: ["Eridanus Sora", "Hoshimi"],
      __version: "212",
      unknown_error_name: "未知的错误名",
      api_unaccessiable: "无可用的API",
      api_unwriteable: "无可用的写入API",
      fail_to_get_timestamp: "无法获得页面编辑起始时间戳",
      fail_to_get_edittoken: "无法获得页面编辑权标",
      fail_to_get_pageinfo: "无法获得页面信息",
      not_autoconfirmed_user: "非自动确认用户",
      hit_abusefilter: "被防滥用过滤器拦截",
      unknown_edit_error: "未知编辑错误",
      unknown_edit_error_message: "未知编辑错误($1)",
      notitle: "无法编辑空标题页面",
      notext: "缺少页面内容",
      notoken: "空编辑权标",
      invalidsection: "段落编号非法",
      protectedtitle: "该标题被保护，无法创建",
      cantcreate: "无新建页面权限",
      cantcreate_anon: "匿名用户无新建页面权限",
      articleexists: "无法创建已经存在的页面",
      noimageredirect_anon: "匿名用户无新建文件重定向权限",
      noimageredirect: "无新建文件重定向权限",
      spamdetected: "文本含有敏感内容，被SPAM过滤器拦截",
      filtered: "编辑被过滤器拦截",
      contenttoobig: "文本超过最大长度限制",
      noedit_anon: "匿名用户无编辑页面权限",
      noedit: "无编辑页面权限",
      pagedeleted: "编辑时，此页面被删除",
      emptypage: "无法新建空内容页面",
      emptynewsection: "无法新建空内容段落",
      editconflict: "编辑冲突，请手工检查页面当前内容与提交内容差异并修正后，刷新页面提交",
      revwrongpage: "编辑的修订版本与编辑的页面不匹配",
      undofailure: "由于存在冲突的中间版本，无法撤销编辑",
      missingtitle: "无法创建或编辑空标题页面",
      mustbeposted: "必须使用POST方式提交编辑",
      readapidenied: "无读取API使用权限",
      writeapidenied: "无通过API编辑页面权限",
      noapiwrite: "本Wiki未开启可用的写入API",
      badtoken: "非法的编辑权标",
      missingparam: "缺少必要参数，页面名和页面ID不能均为空",
      invalidparammix: "参数重复，页面名和页面ID不能同时给定",
      invalidtitle: "非法的标题",
      nosuchpageid: "不存在的页面ID",
      pagecannotexist: "该名称空间不允许新建一般页面",
      nosuchrevid: "不存在的修订版本",
      badmd5: "非法的MD5值",
      hookaborted: "编辑被扩展Hook拦截",
      parseerror: "无法解析页面文本",
      summaryrequired: "编辑摘要不能为空",
      blocked: "已被封禁",
      ratelimited: "达到操作速率上限，请稍后重试",
      unknownerror: "未知错误",
      nosuchsection: "无法编辑不存在的段落",
      sectionsnotsupported: "该页面不支持段落编辑",
      editnotsupported: "该页面不支持通过API编辑",
      appendnotsupported: "该页面无法在前后插入文本",
      redirect_appendonly: "在遵循重定向的情况下，只能进行前后插入或创建新段落",
      badformat: "文本格式错误",
      customcssprotected: "无法编辑用户CSS页",
      customjsprotected: "无法编辑用户JS页",
      cascadeprotected: "该页面被级联保护",
      network_edit_error: "由于网络原因编辑失败",
      redirect_to_summary: "重定向页面至[[$1]] // Wikiplus",
      redirect_from_summary: "将[[$1]]重定向至[[$2]] // Wikiplus",
      need_init: "页面类未加载完成",
      fail_to_get_wikitext: "无法获得页面文本",
      quickedit_topbtn: "快速编辑",
      quickedit_sectionbtn: "快速编辑",
      fail_to_init_quickedit: "无法加载快速编辑",
      back: "返回",
      goto_editbox: "到编辑框",
      summary_placehold: "请输入编辑摘要",
      submit: "提交",
      publish_page: "发布页面",
      publish_change: "发布更改",
      preview: "预览",
      cancel: "取消",
      mark_minoredit: "标记为小编辑",
      onclose_confirm: "[Wikiplus] 您确认要关闭/刷新页面吗？这会导致您的编辑数据丢失",
      quickedit_discard_changes: "要放弃未保存的更改吗？",
      quickedit_wait_for_save: "正在保存编辑，请稍候。",
      quickedit_wait_for_reload: "编辑已保存，请等待页面刷新。",
      fail_to_get_wikitext_when_edit: "无法获得页面文本以编辑",
      cant_parse_wikitext: "无法解析维基文本",
      loading_preview: "正在读取预览",
      submitting_edit: "正在提交编辑",
      edit_success: "编辑成功 用时$1ms",
      empty_page_confirm: "您向编辑函数传入了空内容参数 这将清空页面\r\n由于该行为危险 请将config参数的empty键值设定为true来确认",
      cross_page_edit: "编辑目标位于其他页面 正在获取基础信息",
      cross_page_edit_submit: "基础信息获取成功 正在提交编辑",
      cross_page_edit_error: "无法获得基础信息>.<",
      install_tip: "您是否允许Wikiplus采集非敏感数据用于改进Wikiplus及为当前Wiki：$1提供改进建议？",
      accept: "接受",
      decline: "拒绝",
      install_finish: "Wikiplus安装完毕",
      loading: "正在载入",
      cant_add_funcbtn: "无法增加功能按钮",
      wikiplus_settings: "Wikiplus设置",
      wikiplus_settings_desc: "请在下方按规范修改Wikiplus设置",
      wikiplus_settings_placeholder: "当前设置为空 请在此处按规范修改Wikiplus设置",
      wikiplus_settings_grammar_error: "设置存在语法错误 请检查后重试",
      wikiplus_settings_saved: "设置已保存",
      redirect_from: "将页面重定向至此",
      redirect_desc: "请输入要重定向至此的页面名",
      redirect_summary_desc: "在下方输入编辑摘要（可选）",
      empty_input: "输入不能为空",
      redirect_saved: "重定向完成",
      uninited: "Wikiplus未加载完毕 请刷新重试",
      cant_parse_i18ncache: "无法解析多语言定义文件缓存",
      cant_load_language: "无法获取多语言定义文件",
      history_edit_warning: " // 正试图编辑历史版本 这将会应用到本页面的最新版本 请慎重提交",
      create_page_tip: "<!-- 正在创建新页面 请删去此行注释后继续 -->",
      continue: "仍然继续",
      default_summary_suffix: "// Edit via Wikiplus",
      cross_page_history_revision_edit_warning: "查看历史版本时，暂不支持编辑其他页面。"
    };
  }
});
//! src/Wikiplus/languages/zh-hant.json
var zh_hant_default;
var init_zh_hant = __esm({
  "src/Wikiplus/languages/zh-hant.json"() {
    zh_hant_default = {
      __language: "zh-hant",
      __author: ["Eridanus Sora", "AnnAngela", "Hoshimi"],
      __translator: ["LNDDYL", "SzMithrandir"],
      __version: "209",
      unknown_error_name: "未知錯誤名稱",
      api_unaccessiable: "API 不可用",
      api_unwriteable: "API 不可被寫入",
      fail_to_get_timestamp: "取得此編輯開始時間失敗",
      fail_to_get_edittoken: "取得此編輯權杖失敗",
      fail_to_get_pageinfo: "載入此頁面資訊失敗",
      not_autoconfirmed_user: "您不是自動確認使用者",
      hit_abusefilter: "被濫用篩選器阻攔",
      unknown_edit_error: "未知編輯錯誤",
      unknown_edit_error_message: "未知編輯錯誤 ($1)",
      notitle: "必須設定標題參數",
      notext: "必須設定文字參數",
      notoken: "必須設定權杖參數",
      invalidsection: "章節參數必須為整數或'new'（新章節）",
      protectedtitle: "此標題已被保護，禁止建立",
      cantcreate: "您沒有建立新頁面的權限",
      cantcreate_anon: "匿名使用者無法建立新頁面",
      articleexists: "您嘗試建立的條目已經存在",
      noimageredirect_anon: "匿名使用者無法建立圖片重新導向",
      noimageredirect: "無建立圖片重新導向的權限",
      spamdetected: "因包含垃圾片段已拒絕您的編輯",
      filtered: "篩選器回呼函式已拒絕您的編輯",
      contenttoobig: "內容超過條目長度限制",
      noedit_anon: "匿名使用者無法編輯頁面",
      noedit: "您沒有編輯頁面的權限",
      pagedeleted: "在您編輯之時，頁面已被刪除。",
      emptypage: "禁止建立新的空白頁面",
      emptynewsection: "無法建立新的空白章節",
      editconflict: "編輯衝突！請檢查您的修訂與現有修訂間的差異，並重新整理頁面再進行一次送出",
      revwrongpage: "正在編輯的修訂不是此頁面的其中一個修訂",
      undofailure: "由於中間的編輯衝突，復原失敗",
      missingtitle: "您的編輯或建立缺少標題",
      mustbeposted: "必須透過 POST 方法送出此編輯",
      readapidenied: "拒絕讀取 API",
      writeapidenied: "拒絕寫入 API",
      noapiwrite: "此網站無可用的寫入 API",
      badtoken: "編輯權杖無效",
      missingparam: "參數標題或頁面 ID 之中的一個為必要項目",
      invalidparammix: "參數標題與頁面 ID 無法同時使用",
      invalidtitle: "頁面標題無效",
      nosuchpageid: "不存在的頁面 ID",
      pagecannotexist: "在此命名空間無存取建立一個新頁面",
      nosuchrevid: "不存在的修訂 ID",
      badmd5: "無效 MD5",
      hookaborted: "您的編輯被勾點封鎖",
      parseerror: "剖析此頁面維基文字失敗",
      summaryrequired: "無編輯摘要",
      blocked: "您已被封鎖",
      ratelimited: "已超過速率限制。請稍等片刻並再試一次",
      unknownerror: "未知錯誤",
      nosuchsection: "無此章節",
      sectionsnotsupported: "不支援編輯此章節",
      editnotsupported: "不支援透過寫入章節編輯此章節",
      appendnotsupported: "不支援對此頁面附加或在前面加上維基文字",
      redirect_appendonly: "僅支援在遵循重新導向頁面規則時附加或在前面加上維基文字",
      badformat: "要求的序列化格式無法被套用至頁面的內容模式",
      customcssprotected: "您被禁止編輯自訂 CSS 頁面",
      customjsprotected: "您被禁止編輯自訂 JavaScript 頁面",
      cascadeprotected: "此頁面被串聯保護",
      network_edit_error: "因網路錯誤，此頁面編輯失敗",
      redirect_to_summary: "重新導向至 [[$1]] // Wikiplus",
      redirect_from_summary: "[[$1]] 重新導向至 [[$2]] // Wikiplus",
      need_init: "Wikiplus 尚未載入完成，請重新整理頁面後再試一次",
      fail_to_get_wikitext: "此頁面的維基文字載入失敗",
      quickedit_topbtn: "快速編輯",
      quickedit_sectionbtn: "快速編輯",
      fail_to_init_quickedit: "WikiPlus 初始化失敗",
      back: "回到上一步",
      goto_editbox: "捲動至編輯方塊",
      summary_placehold: "請輸入摘要",
      submit: "送出",
      publish_change: "發佈變更",
      publish_page: "發佈頁面",
      preview: "預覽",
      cancel: "取消",
      mark_minoredit: "將此編輯標記為小編輯",
      onclose_confirm: "[Wikiplus] 您仍在編輯，確實想關閉此頁面嗎？您將遺失所有的未儲存的工作。",
      quickedit_discard_changes: "要捨棄未儲存的變更嗎？",
      quickedit_wait_for_save: "正在儲存編輯，請稍候。",
      quickedit_wait_for_reload: "編輯已儲存，請等待頁面重新載入。",
      fail_to_get_wikitext_when_edit: "編輯的維基文字載入失敗",
      cant_parse_wikitext: "剖析維基文字失敗",
      loading_preview: "正在載入預覽",
      submitting_edit: "正在送出編輯",
      edit_success: "編輯已成功，用時 $1 毫秒",
      empty_page_confirm: '您編輯的維基文字是空白的，這會使此頁面清空。\r\n 請設定 "empty" 的值為 true 以允許這樣的編輯',
      cross_page_edit: "您正在編輯其他頁面的內容，Wikiplus 正在載入…",
      cross_page_edit_submit: "正在送出編輯…",
      cross_page_edit_error: "載入資訊失敗",
      install_tip: "您是否允許 Wikiplus 收集非敏感資料以便於協助我們開發 Wikiplus 並改善這個 $1 網站的建議？",
      accept: "允許",
      decline: "拒絕",
      install_finish: "Wikiplus 已安裝，盡情享受吧！",
      loading: "載入",
      cant_add_funcbtn: "新增按鈕失敗",
      wikiplus_settings: "Wikiplus 設定",
      wikiplus_settings_desc: "請按照下列標準修改設定",
      wikiplus_settings_placeholder: "設定空白，請按照標準修改設定",
      wikiplus_settings_grammar_error: "設定存在語法錯誤，請檢查並再試一次",
      wikiplus_settings_saved: "設定已儲存",
      redirect_from: "重新導向自",
      redirect_desc: "請輸入將重新導向至此的頁面標題",
      redirect_summary_desc: "在下方輸入編輯摘要（選填）",
      empty_input: "空白輸入",
      redirect_saved: "重新導向已完成",
      uninited: "Wikiplus 並未完全初始化，請重新整理此頁面",
      cant_parse_i18ncache: "剖析多語系檔的快取失敗",
      cant_load_language: "載入多語系檔失敗",
      history_edit_warning: " // 您正在嘗試編輯此頁面的歷史修訂，這將套用至最新修訂，請小心操作",
      create_page_tip: "<!-- 正在建立新頁面 請移除此句附註後繼續 -->",
      continue: "仍然繼續",
      default_summary_suffix: "// Edit via Wikiplus",
      cross_page_history_revision_edit_warning: "檢視歷史修訂時，暫不支援編輯其他頁面。"
    };
  }
});
//! src/Wikiplus/languages/zh-hk.json
var zh_hk_default;
var init_zh_hk = __esm({
  "src/Wikiplus/languages/zh-hk.json"() {
    zh_hk_default = {
      __language: "zh-hk",
      __author: ["Hoshimi"],
      __version: "212",
      fail_to_get_edittoken: "未能取得編輯權杖",
      not_autoconfirmed_user: "您並非自動確認用戶",
      hit_abusefilter: "您的編輯觸發了防濫用過濾器",
      editconflict: "編輯衝突！請比較您的編輯與現有版本的差異，再重新載入頁面並提交",
      mustbeposted: "編輯必須透過 POST 方法提交",
      cascadeprotected: "此頁面受到連鎖保護",
      network_edit_error: "因網絡錯誤而未能編輯此頁面",
      fail_to_get_wikitext: "未能載入此頁面的維基文字",
      goto_editbox: "前往編輯框",
      submit: "提交",
      publish_page: "發佈頁面",
      preview: "預覽",
      mark_minoredit: "將此編輯標記為小修改",
      onclose_confirm: "[Wikiplus] 您仍在編輯此頁面。關閉頁面會遺失未儲存的變更。確定要關閉嗎？",
      quickedit_discard_changes: "要捨棄未儲存的更改嗎？",
      quickedit_wait_for_save: "正在儲存編輯，請稍候。",
      quickedit_wait_for_reload: "編輯已儲存，請等待頁面重新載入。",
      submitting_edit: "正在提交編輯",
      cross_page_edit_submit: "正在提交編輯…",
      redirect_summary_desc: "請在下方輸入編輯摘要（可選）",
      uninited: "Wikiplus 尚未完成初始化，請重新載入頁面",
      cross_page_history_revision_edit_warning: "瀏覽頁面的舊版本時，暫時無法編輯其他頁面。"
    };
  }
});
//! src/Wikiplus/src/utils/i18n.ts
function normalizeLanguage(language) {
  const requested = String(language).trim().toLowerCase().replaceAll("_", "-");
  const [base, variant, region] = requested.split("-");
  if (base === "en") {
    const englishRegion = variant === "latn" ? region : variant;
    if (englishRegion === "gb" || englishRegion === "uk") {
      return "en-gb";
    }
    return "en";
  }
  if (base === "zh") {
    if (/^zh-(?:hant-)?(?:hk|mo)(?:-|$)/.test(requested)) {
      return "zh-hk";
    }
    return variant === "hant" || variant === "tw" ? "zh-hant" : "zh-hans";
  }
  return base && baseLanguages.has(base) ? base : requested || "en";
}
var bundledLanguages;
var enMessages;
var languageFallbacks;
var baseLanguages;
var I18n;
var i18n_default;
var init_i18n = __esm({
  "src/Wikiplus/src/utils/i18n.ts"() {
    "use strict";
    init_constants();
    init_en();
    init_en_gb();
    init_zh_hans();
    init_zh_hant();
    init_zh_hk();
    bundledLanguages = {
      en: en_default,
      "en-gb": en_gb_default,
      "zh-hans": zh_hans_default,
      "zh-hant": zh_hant_default,
      "zh-hk": zh_hk_default
    };
    enMessages = en_default;
    languageFallbacks = /* @__PURE__ */ new Map([["zh-hk", ["zh-hant", "zh-hans"]], ["zh-hant", ["zh-hans"]]]);
    baseLanguages = /* @__PURE__ */ new Set(["id", "ja", "ka", "ur", "vi"]);
    I18n = class I18n {
      constructor() {
        _defineProperty(this, "language", void 0);
        _defineProperty(this, "i18nData", Object.assign(/* @__PURE__ */ Object.create(null), bundledLanguages));
        let language;
        try {
          var _JSON$parse, _window;
          language = ((_JSON$parse = JSON.parse(localStorage["Wikiplus_Settings"])) === null || _JSON$parse === void 0 ? void 0 : _JSON$parse.language) || ((_window = window) === null || _window === void 0 || (_window = _window.navigator) === null || _window === void 0 ? void 0 : _window.language) || "en";
        } catch {
          var _window2;
          language = ((_window2 = window) === null || _window2 === void 0 || (_window2 = _window2.navigator) === null || _window2 === void 0 ? void 0 : _window2.language) || "en";
        }
        this.language = normalizeLanguage(language);
      }
      async loadLanguage() {
        if (!baseLanguages.has(this.language)) {
          return;
        }
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 2e3);
        try {
          const version = encodeURIComponent(constants_default.version);
          const response = await fetch(`https://cdn.jsdelivr.net/npm/wikiplus-core@${version}/languages/${this.language}.json`, {
            signal: controller.signal
          });
          if (!response.ok) {
            return;
          }
          const entries = await response.json();
          if ((entries === null || entries === void 0 ? void 0 : entries["__language"]) === this.language) {
            this.i18nData[this.language] = entries;
          }
        } catch {
        } finally {
          clearTimeout(timeout);
        }
      }
      translate(key, placeholders = []) {
        var _this$i18nData$this$l, _languageFallbacks$ge, _this$language$split$, _find;
        const translation = (_this$i18nData$this$l = this.i18nData[this.language]) === null || _this$i18nData$this$l === void 0 ? void 0 : _this$i18nData$this$l[key];
        const fallbacks = (_languageFallbacks$ge = languageFallbacks.get(this.language)) !== null && _languageFallbacks$ge !== void 0 ? _languageFallbacks$ge : [(_this$language$split$ = this.language.split("-")[0]) !== null && _this$language$split$ !== void 0 ? _this$language$split$ : this.language];
        let result = (_find = [translation, ...fallbacks.map((code) => {
          var _this$i18nData$code;
          return (_this$i18nData$code = this.i18nData[code]) === null || _this$i18nData$code === void 0 ? void 0 : _this$i18nData$code[key];
        }), enMessages[key]].find((message) => typeof message === "string")) !== null && _find !== void 0 ? _find : key;
        if (placeholders.length > 0) {
          for (const [index, placeholder] of placeholders.entries()) {
            result = result.replace(`$${index + 1}`, () => placeholder);
          }
        }
        return result;
      }
    };
    i18n_default = new I18n();
  }
});
//! src/Wikiplus/src/utils/log.ts
var WikiplusError;
var Log;
var log_default;
var init_log = __esm({
  "src/Wikiplus/src/utils/log.ts"() {
    "use strict";
    init_i18n();
    WikiplusError = class WikiplusError extends Error {
      constructor(message, code) {
        super(message);
        _defineProperty(this, "code", void 0);
        this.code = code;
      }
    };
    Log = {
      debug(message = "") {
        console.debug(`[Wikiplus-DEBUG] ${message}`);
      },
      info(message = "") {
        console.info(`[Wikiplus-INFO] ${message}`);
      },
      error(errorCode, payloads = []) {
        let template = i18n_default.translate(errorCode);
        if (payloads.length > 0) {
          for (const [i, v] of payloads.entries()) {
            template = template.replace(new RegExp(`\\${i + 1}`, "ig"), v);
          }
        }
        console.error(`[Wikiplus-ERROR] ${template}`);
        throw new WikiplusError(`${template}`, errorCode);
      }
    };
    log_default = Log;
  }
});
//! src/Wikiplus/src/core/notification.ts
var Notification;
var notification_default;
var init_notification = __esm({
  "src/Wikiplus/src/core/notification.ts"() {
    "use strict";
    Notification = class {
      constructor() {
        this.init();
      }
      init() {
        $("body").append('<div id="MoeNotification"></div>');
      }
      display(text = "喵~", type = "success", callback = () => {
      }) {
        $("#MoeNotification").append($("<div>").addClass("MoeNotification-notice").addClass(`MoeNotification-notice-${type}`).append(`<span>${text}</span>`));
        $("#MoeNotification").find(".MoeNotification-notice").last().fadeIn(300);
        this.bind();
        this.clear();
        if (callback && typeof callback === "function") {
          callback($("#MoeNotification").find(".MoeNotification-notice").last());
        }
      }
      bind() {
        const self = this;
        $(".MoeNotification-notice").on("mouseover", function() {
          self.slideLeft($(this));
        });
      }
      success(text, callback) {
        this.display(text, "success", callback);
      }
      warning(text, callback) {
        this.display(text, "warning", callback);
      }
      error(text, callback) {
        this.display(text, "error", callback);
      }
      clear() {
        if ($(".MoeNotification-notice").length >= 10) {
          $("#MoeNotification").children().first().fadeOut(150, function() {
            $(this).remove();
          });
          setTimeout(this.clear, 300);
        }
      }
      empty(f) {
        $(".MoeNotification-notice").each(function(i) {
          if (f && typeof f === "function") {
            const ele = $(this);
            setTimeout(function() {
              f(ele);
            }, 200 * i);
          } else {
            $(this).delay(i * 200).fadeOut("fast", function() {
              $(this).remove();
            });
          }
        });
      }
      slideLeft(ele, speed = 150) {
        ele.css("position", "relative");
        ele.animate({
          left: "-200%"
        }, speed, function() {
          $(this).fadeOut("fast", function() {
            $(this).remove();
          });
        });
      }
    };
    notification_default = new Notification();
  }
});
//! src/Wikiplus/src/utils/helpers.ts
function parseEditUrl(url, articlePath) {
  var _parsed$searchParams$, _section$replace;
  let parsed;
  try {
    parsed = new URL(url, location.href);
  } catch {
    return null;
  }
  const action = parsed.searchParams.get("action");
  const section = (_parsed$searchParams$ = parsed.searchParams.get("section")) !== null && _parsed$searchParams$ !== void 0 ? _parsed$searchParams$ : parsed.searchParams.get("vesection");
  let title = parsed.searchParams.get("title");
  if (!title && articlePath) {
    try {
      const template = new URL(articlePath, location.href);
      if (template.origin === parsed.origin && template.pathname.includes("$1")) {
        const escapedPath = template.pathname.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const pattern = escapedPath.replace("\\$1", "(.+)");
        const match = new RegExp(`^${pattern}$`).exec(parsed.pathname);
        if (match) {
          const matchedTitle = match[1];
          if (matchedTitle !== void 0) {
            title = matchedTitle;
            title = decodeURIComponent(title);
          }
        }
      }
    } catch {
    }
  }
  return {
    action,
    title,
    section: (_section$replace = section === null || section === void 0 ? void 0 : section.replace(/^T-/i, "")) !== null && _section$replace !== void 0 ? _section$replace : null,
    transcluded: /^T-/i.test(section !== null && section !== void 0 ? section : ""),
    origin: parsed.origin
  };
}
function canQuickEditLink(parsed, renderedTitle) {
  if (!(parsed !== null && parsed !== void 0 && parsed.title) || parsed.action !== "edit" || parsed.origin !== location.origin || parsed.transcluded) {
    return false;
  }
  if (!parsed.section) {
    return true;
  }
  return /^(?:0|[1-9][0-9]*)$/.test(parsed.section) && parsed.title.replace(/[ _]+/g, "_") === renderedTitle.replace(/[ _]+/g, "_");
}
function normalizeSection(section) {
  if (section === null || section === void 0 || section === "" || section === -1) {
    return -1;
  }
  return String(section);
}
function getEditConflictParams({
  baseRevisionId,
  timestamp
}) {
  if (baseRevisionId) {
    return {
      baserevid: baseRevisionId
    };
  }
  return timestamp ? {
    basetimestamp: timestamp
  } : {};
}
var init_helpers = __esm({
  "src/Wikiplus/src/utils/helpers.ts"() {
    "use strict";
  }
});
//! src/Wikiplus/src/utils/requests.ts
var Requests;
var requests_default;
var init_requests = __esm({
  "src/Wikiplus/src/utils/requests.ts"() {
    "use strict";
    init_constants();
    Requests = {
      base: `${location.protocol}//${location.host}${constants_default.scriptPath}/api.php`,
      async get(query) {
        const url = new URL(Requests.base);
        for (const key of Object.keys(query)) {
          const value = query[key];
          if (Array.isArray(value)) {
            url.searchParams.append(key, value.join("|"));
          } else {
            url.searchParams.append(key, String(value));
          }
        }
        const response = await fetch(url, {
          credentials: "same-origin",
          headers: {
            "Api-User-Agent": constants_default.userAgent
          }
        });
        const data = await response.json();
        return data;
      },
      async post(payload) {
        const url = new URL(Requests.base);
        const form = new FormData();
        for (const [key, value] of Object.entries(payload)) {
          if (Array.isArray(value)) {
            form.append(key, value.join("|"));
          } else {
            form.append(key, String(value));
          }
        }
        const response = await fetch(url, {
          method: "POST",
          body: form,
          credentials: "same-origin",
          headers: {
            "Api-User-Agent": constants_default.userAgent
          }
        });
        const data = await response.json();
        return data;
      }
    };
    requests_default = Requests;
  }
});
//! src/Wikiplus/src/utils/unwrap.ts
function unwrapSections(root) {
  for (const section of root.querySelectorAll("section")) {
    section.replaceWith(...section.childNodes);
  }
}
var init_unwrap = __esm({
  "src/Wikiplus/src/utils/unwrap.ts"() {
    "use strict";
  }
});
//! src/Wikiplus/src/services/wiki.ts
var Wiki;
var wiki_default;
var init_wiki = __esm({
  "src/Wikiplus/src/services/wiki.ts"() {
    "use strict";
    init_helpers();
    init_requests();
    init_log();
    init_i18n();
    init_unwrap();
    Wiki = class Wiki {
      constructor() {
        _defineProperty(this, "pageInfoCache", {});
      }
      /**
       * 获得 Edit Token
       * Get Edit Token
       */
      async getEditToken() {
        var _response$query;
        const response = await requests_default.get({
          action: "query",
          meta: "tokens",
          format: "json"
        });
        const csrfToken = (_response$query = response.query) === null || _response$query === void 0 || (_response$query = _response$query.tokens) === null || _response$query === void 0 ? void 0 : _response$query.csrftoken;
        if (csrfToken && csrfToken !== "+\\") {
          return csrfToken;
        }
        return log_default.error("fail_to_get_edittoken");
      }
      /**
       * 获得页面上一版本时间戳
       * Get the timestamp of the last revision of page specified.
       *
       * @param param
       * @param param.title 页面名 / Pagename
       * @param param.revisionId 修订版本号 / Revision ID
       */
      async getPageInfo({
        title,
        revisionId
      }) {
        try {
          var _response$query2;
          const params = {
            action: "query",
            prop: "revisions|info",
            rvprop: "timestamp|ids",
            format: "json",
            formatversion: "2"
          };
          if (revisionId) {
            params.revids = revisionId;
          } else if (title) {
            const cachedPageInfo = this.pageInfoCache[title];
            if (cachedPageInfo) {
              return {
                timestamp: cachedPageInfo.timestamp,
                revisionId: cachedPageInfo.revid,
                contentmodel: cachedPageInfo.contentmodel
              };
            }
            params.titles = title;
          }
          const response = await requests_default.get(params);
          if ((_response$query2 = response.query) !== null && _response$query2 !== void 0 && _response$query2.pages) {
            var _page$revisions;
            const [page] = response.query.pages;
            if (!page) {
              return log_default.error("fail_to_get_pageinfo");
            }
            const {
              contentmodel
            } = page;
            if (page.missing) {
              this.pageInfoCache[title] = {
                contentmodel
              };
              return {
                contentmodel
              };
            }
            const [pageInfo] = (_page$revisions = page.revisions) !== null && _page$revisions !== void 0 ? _page$revisions : [];
            if (!pageInfo) {
              return log_default.error("fail_to_get_pageinfo");
            }
            if (title) {
              this.pageInfoCache[title] = {
                ...pageInfo,
                contentmodel
              };
            }
            return {
              timestamp: pageInfo.timestamp,
              revisionId: pageInfo.revid,
              contentmodel
            };
          }
        } catch {
          return log_default.error("fail_to_get_edittoken");
        }
        return log_default.error("fail_to_get_pageinfo");
      }
      /**
       * 获得页面的 Wikitext
       * Get wikitext of the page.
       *
       * @param config
       * @param config.revisionId 版本号
       * @param config.section 段落号
       * @return wikitext内容
       */
      async getWikiText({
        section,
        revisionId
      }) {
        var _response$query3;
        if (!revisionId) {
          return "";
        }
        const params = {
          action: "query",
          prop: "revisions",
          rvprop: "content",
          // `formatversion=2` nests the revision content under `slots.main`
          rvslots: "main",
          format: "json",
          formatversion: "2"
        };
        if (revisionId) {
          params.revids = revisionId;
        }
        const normalizedSection = normalizeSection(section);
        if (normalizedSection !== -1) {
          params.rvsection = normalizedSection;
        }
        let response;
        try {
          response = await requests_default.get(params);
        } catch {
          return log_default.error("fail_to_get_wikitext");
        }
        if ((_response$query3 = response.query) !== null && _response$query3 !== void 0 && _response$query3.pages) {
          var _page$revisions2, _revision$slots;
          const [page] = response.query.pages;
          if (!page) {
            return log_default.error("fail_to_get_wikitext");
          }
          if (page.missing) {
            return "";
          }
          const [revision] = (_page$revisions2 = page.revisions) !== null && _page$revisions2 !== void 0 ? _page$revisions2 : [];
          if (!revision) {
            return log_default.error("fail_to_get_wikitext");
          }
          const content = (_revision$slots = revision.slots) === null || _revision$slots === void 0 || (_revision$slots = _revision$slots.main) === null || _revision$slots === void 0 ? void 0 : _revision$slots.content;
          if (typeof content === "string") {
            return content;
          }
          return log_default.error("fail_to_get_wikitext");
        }
        return log_default.error("fail_to_get_wikitext");
      }
      /**
       * 解析 Wikitext
       *
       * @param wikitext wikitext
       * @param title 页面标题
       * @param config 设置
       * @return 解析结果 HTML
       */
      async parseWikiText(wikitext, title = "", config = {}) {
        try {
          var _response$parse;
          const response = await requests_default.post({
            format: "json",
            formatversion: "2",
            action: "parse",
            text: wikitext,
            title,
            pst: "true",
            ...config
          });
          if ((_response$parse = response.parse) !== null && _response$parse !== void 0 && _response$parse.text) {
            const $container = $("<div>").html(response.parse.text);
            const container = $container[0];
            if (!container) {
              return;
            }
            unwrapSections(container);
            return $container.html();
          }
        } catch {
          return log_default.error("cant_parse_wikitext");
        }
        return void 0;
      }
      /**
       * 编辑页面
       *
       * @param param
       */
      async edit({
        title,
        content,
        editToken,
        timestamp,
        baseRevisionId,
        config = {},
        additionalConfig = {}
      } = {}) {
        var _response$error;
        let response;
        try {
          response = await requests_default.post({
            action: "edit",
            format: "json",
            text: content,
            title,
            token: editToken,
            ...config,
            ...additionalConfig,
            ...getEditConflictParams({
              baseRevisionId,
              timestamp
            })
          });
        } catch {
          return log_default.error("network_edit_error");
        }
        if (response.edit) {
          if (response.edit.result === "Success") {
            return true;
          }
          if (response.edit.code) {
            const {
              info = "",
              warning = ""
            } = response.edit;
            throw new Error(`
                        ${i18n_default.translate("hit_abusefilter")}:${info.replace("/Hit AbuseFilter: /ig", "")}
                        <br>
                        <div style="font-size: smaller;">${warning}</div>
                    `);
          } else {
            return log_default.error("unknown_edit_error");
          }
        } else if ((_response$error = response.error) !== null && _response$error !== void 0 && _response$error.code) {
          return log_default.error(response.error.code);
        } else if (response.code) {
          return log_default.error(response.code);
        } else {
          return log_default.error("unknown_edit_error");
        }
      }
      /**
       * 获得指定页面最新修订编号
       * Get latest revisionId of a page.
       */
      async getLatestRevisionIdForPage(title) {
        const {
          revisionId
        } = await this.getPageInfo({
          title
        });
        return revisionId;
      }
    };
    wiki_default = new Wiki();
  }
});
//! src/Wikiplus/src/core/page.ts
var Page;
var page_default;
var init_page = __esm({
  "src/Wikiplus/src/core/page.ts"() {
    "use strict";
    init_log();
    init_wiki();
    init_helpers();
    Page = class Page {
      /**
       * @param {Object} params
       * @param {string} params.title 页面标题 Page Name (optional)
       * @param {number} params.revisionId 页面修订编号 Revision Id
       */
      constructor({
        title,
        revisionId = 0
      }) {
        _defineProperty(this, "timestamp", "");
        _defineProperty(this, "editToken", "");
        _defineProperty(this, "title", void 0);
        _defineProperty(this, "revisionId", void 0);
        _defineProperty(this, "inited", false);
        _defineProperty(this, "isNewPage", false);
        _defineProperty(this, "contentmodel", "wikitext");
        _defineProperty(this, "sectionCache", {});
        this.title = title;
        this.revisionId = revisionId;
        this.isNewPage = !revisionId;
      }
      /**
       * 初始化 获得页面EditToken和初始TimeStamp
       * Initialization.
       *
       * @param {Object} params
       * @param {string} params.editToken (optional) 如果提供了editToken，将不会再获取
       */
      async init({
        editToken = ""
      } = {}) {
        const promiseArr = [this.getTimestamp(), this.getContentModel()];
        if (!editToken) {
          promiseArr.push(this.getEditToken());
        }
        await Promise.all(promiseArr);
        this.inited = true;
        log_default.info(`Page initialization for ${this.title}#${this.revisionId} finished.`);
      }
      /**
       * 获得 EditToken
       * Get EditToken
       */
      async getEditToken() {
        await mw.loader.using("mediawiki.user");
        const csrfToken = mw.user.tokens.get("csrfToken");
        if (csrfToken && csrfToken !== "+\\") {
          this.editToken = csrfToken;
          return;
        }
        this.editToken = await wiki_default.getEditToken();
      }
      /**
       * 获得编辑基准时间戳
       * Get Base Timestamp
       */
      async getTimestamp() {
        const {
          timestamp,
          revisionId
        } = await wiki_default.getPageInfo({
          revisionId: this.revisionId,
          title: this.title
        });
        this.timestamp = timestamp !== null && timestamp !== void 0 ? timestamp : "";
        if (revisionId) {
          this.revisionId = revisionId;
          this.isNewPage = false;
        }
      }
      /**
       * 获得页面内容模型
       *
       * @param {Object} config
       * @param {string} config.revisionId
       */
      async getContentModel() {
        const {
          contentmodel
        } = await wiki_default.getPageInfo({
          revisionId: this.revisionId,
          title: this.title
        });
        this.contentmodel = contentmodel || "wikitext";
      }
      /**
       * 获得 WikiText
       *
       * @param {Object} config
       * @param {string|number} config.section
       * @param {string} config.revisionId
       */
      async getWikiText({
        section = ""
      } = {}) {
        if (!this.revisionId) {
          return "";
        }
        const normalizedSection = normalizeSection(section);
        const sec = normalizedSection === -1 ? "" : normalizedSection;
        if (Object.hasOwn(this.sectionCache, sec)) {
          return this.sectionCache[sec];
        }
        const wikiText = await wiki_default.getWikiText({
          section: sec,
          revisionId: this.revisionId
        });
        log_default.info(`Wikitext of ${this.title}#${section} fetched.`);
        this.sectionCache[sec] = wikiText;
        return wikiText;
      }
      /**
       * 解析 WikiText
       *
       * @param {string} wikitext
       */
      async parseWikiText(wikitext) {
        return await wiki_default.parseWikiText(wikitext, this.title);
      }
      /**
       * 编辑页面
       *
       * @param {EditPayload} payload
       */
      async edit(payload, {
        useRevisionBase = false
      } = {}) {
        if (!this.editToken) {
          log_default.error("fail_to_get_edittoken");
          return;
        }
        if (!this.isNewPage && (useRevisionBase ? !this.revisionId : !this.timestamp)) {
          log_default.error("fail_to_get_timestamp");
          return;
        }
        return await wiki_default.edit({
          title: this.title,
          editToken: this.editToken,
          ...useRevisionBase ? {
            baseRevisionId: this.revisionId
          } : {
            timestamp: this.timestamp
          },
          ...payload,
          additionalConfig: {
            ...this.isNewPage ? {
              createonly: this.isNewPage
            } : {}
          }
        });
      }
    };
    page_default = Page;
  }
});
//! src/Wikiplus/src/utils/settings.ts
var Settings;
var settings_default;
var init_settings = __esm({
  "src/Wikiplus/src/utils/settings.ts"() {
    "use strict";
    Settings = class {
      getSetting(key, object = {}) {
        const w = object;
        let settings;
        try {
          settings = JSON.parse(localStorage["Wikiplus_Settings"]);
        } catch {
          return;
        }
        try {
          const customSettingFunction = new Function(`return ${String(settings[key])}`);
          if (typeof customSettingFunction === "function") {
            try {
              if (customSettingFunction()(w) === true) {
              } else {
                var _customSettingFunctio;
                return (_customSettingFunctio = customSettingFunction()(w)) !== null && _customSettingFunctio !== void 0 ? _customSettingFunctio : settings[key];
              }
            } catch {
              return settings[key];
            }
          } else {
            return settings[key];
          }
        } catch {
          try {
            let result = settings[key];
            for (const property of Object.keys(object)) {
              if (typeof result !== "string") {
                return;
              }
              result = result.replace(`\${${property}}`, String(object[property]));
            }
            return result;
          } catch {
          }
        }
        return void 0;
      }
    };
    settings_default = new Settings();
  }
});
//! src/Wikiplus/src/utils/sleep.ts
var sleep;
var sleep_default;
var init_sleep = __esm({
  "src/Wikiplus/src/utils/sleep.ts"() {
    "use strict";
    sleep = (time) => {
      return new Promise((resolve) => {
        setTimeout(resolve, time);
      });
    };
    sleep_default = sleep;
  }
});
//! src/Wikiplus/src/core/ui.ts
var getErrorMessage;
var getErrorCode;
var fireQuickEditHook;
var UI;
var ui_default;
var init_ui = __esm({
  "src/Wikiplus/src/core/ui.ts"() {
    "use strict";
    init_helpers();
    init_constants();
    init_log();
    init_notification();
    init_i18n();
    init_sleep();
    getErrorMessage = (error) => {
      if (error !== null && typeof error === "object" && "message" in error) {
        return String(error.message);
      }
      return String(error);
    };
    getErrorCode = (error) => {
      if (error !== null && typeof error === "object" && "code" in error) {
        const {
          code
        } = error;
        return typeof code === "string" ? code : void 0;
      }
      return void 0;
    };
    fireQuickEditHook = (phase, $dialog, pageInfo) => {
      const name = `wikiplus.quickEdit.${phase}`;
      try {
        mw.hook(name).fire($dialog, pageInfo);
      } catch (error) {
        console.error(`[Wikiplus] Error in ${name}`, error);
      }
    };
    UI = class UI {
      constructor() {
        _defineProperty(this, "closeQuickEditPanel", null);
        _defineProperty(this, "scrollTop", 0);
      }
      /**
       * 创建居中对话框
       *
       * @param title 窗口标题
       * @param content 内容
       * @param width 宽度
       * @param callback 回调函数
       * @param onClose 关闭处理函数
       */
      createDialogBox(title = "Wikiplus", content = "", width = 600, callback = () => {
      }, onClose) {
        var _this$closeQuickEditP;
        if (((_this$closeQuickEditP = this.closeQuickEditPanel) === null || _this$closeQuickEditP === void 0 ? void 0 : _this$closeQuickEditP.call(this, true)) === false) {
          return null;
        }
        $(".Wikiplus-InterBox").stop(true).remove();
        const clientWidth = window.innerWidth;
        const clientHeight = window.innerHeight;
        const dialogWidth = Math.min(clientWidth, width);
        const dialogBox = $("<div>").addClass("Wikiplus-InterBox").css({
          "margin-left": clientWidth / 2 - dialogWidth / 2,
          top: $(document).scrollTop() || 0 + clientHeight * 0.2,
          display: "none"
        }).append($("<div>").addClass("Wikiplus-InterBox-Header").html(title)).append($("<div>").addClass("Wikiplus-InterBox-Content").append(content)).append($("<span>").text("×").addClass("Wikiplus-InterBox-Close"));
        $("body").append(dialogBox);
        $(".Wikiplus-InterBox").width(dialogWidth);
        dialogBox.find(".Wikiplus-InterBox-Close").on("click", onClose !== null && onClose !== void 0 ? onClose : function() {
          $(this).parent().fadeOut("fast", function() {
            $(this).remove();
          });
        });
        const bindDragging = (element) => {
          element.mousedown(function(e) {
            var _element$parent$offse, _element$parent$offse2, _element$parent$offse3, _element$parent$offse4;
            const baseX = e.clientX;
            const baseY = e.clientY;
            const baseOffsetX = (_element$parent$offse = (_element$parent$offse2 = element.parent().offset()) === null || _element$parent$offse2 === void 0 ? void 0 : _element$parent$offse2.left) !== null && _element$parent$offse !== void 0 ? _element$parent$offse : 0;
            const baseOffsetY = (_element$parent$offse3 = (_element$parent$offse4 = element.parent().offset()) === null || _element$parent$offse4 === void 0 ? void 0 : _element$parent$offse4.top) !== null && _element$parent$offse3 !== void 0 ? _element$parent$offse3 : 0;
            $(document).on("mousemove", function(e2) {
              element.parent().css({
                "margin-left": baseOffsetX + e2.clientX - baseX,
                top: baseOffsetY + e2.clientY - baseY
              });
            });
            $(document).on("mouseup", () => {
              element.off("mousedown");
              $(document).off("mousemove");
              $(document).off("mouseup");
              bindDragging(element);
            });
          });
        };
        bindDragging($(".Wikiplus-InterBox-Header"));
        $(".Wikiplus-InterBox").fadeIn(500);
        callback();
        return dialogBox;
      }
      /**
       * 在搜索框左侧「更多」菜单内添加按钮
       * Add a button in "More" menu (left of the search bar)
       *
       * @param text 按钮名 Button text
       * @param id 按钮id Button id
       * @return button
       */
      addFunctionButton(text, id) {
        try {
          const button = $("<li>").addClass("mw-list-item").addClass("vector-tab-noicon").attr("id", id).append($("<a>").attr("href", "javascript:void(0);").text(text));
          $("#p-cactions ul").append(button);
          return $(`#${id}`);
        } catch {
          log_default.info(i18n_default.translate("cant_add_funcbtn"));
        }
      }
      /**
       * 插入快速重定向按钮
       */
      insertSimpleRedirectButton(onClick = () => {
      }) {
        const button = this.addFunctionButton(i18n_default.translate("redirect_from"), "Wikiplus-SR-Intro");
        if (button) {
          button.on("click", onClick);
        }
      }
      /**
       * 插入设置面板按钮
       */
      insertSettingsPanelButton(onClick = () => {
      }) {
        const button = this.addFunctionButton(i18n_default.translate("wikiplus_settings"), "Wikiplus-Settings-Intro");
        if (button) {
          button.on("click", (e) => {
            e.preventDefault();
            onClick();
          });
        }
      }
      /**
       * 插入顶部快速编辑按钮
       * Insert QuickEdit button besides page edit button.
       */
      insertTopQuickEditEntry(onClick) {
        const topBtn = $("<li>").attr("id", "Wikiplus-Edit-TopBtn").attr("class", "mw-list-item");
        const topBtnLink = $("<a>").attr("href", "javascript:void(0)").text(`${i18n_default.translate("quickedit_topbtn")}`);
        topBtn.append(topBtnLink);
        switch (constants_default.skin) {
          case "vector-2022":
            topBtn.addClass("vector-tab-noicon");
            break;
          case "vector":
            topBtn.addClass("collapsible");
            topBtn.append($("<span>").append(topBtnLink));
            break;
          default:
        }
        $(topBtn).on("click", () => {
          void onClick({
            sectionNumber: -1,
            targetPageName: constants_default.currentPageName
          });
        });
        if ($("#ca-edit").length > 0 && $("#Wikiplus-Edit-TopBtn").length === 0) {
          $("#ca-edit").after(topBtn);
        }
      }
      /**
       * 插入段落快速编辑按钮
       * Insert QuickEdit buttons for each section.
       */
      insertSectionQuickEditEntries(onClick) {
        onClick || (onClick = () => {
        });
        const sectionBtn = $("<span>").append($("<span>").addClass("mw-editsection-divider").text(" | ")).append($("<a>").addClass("Wikiplus-Edit-SectionBtn").attr("href", "javascript:void(0)").text(i18n_default.translate("quickedit_sectionbtn")));
        $(".mw-editsection").each(function() {
          try {
            const editURL = $(this).find("a[href*='action=edit']").first().attr("href") || "";
            const parsed = parseEditUrl(editURL, constants_default.articlePath);
            if (!(parsed !== null && parsed !== void 0 && parsed.section) || !parsed.title || !canQuickEditLink(parsed, constants_default.currentPageName)) {
              return;
            }
            const sectionNameElement = $(this).prev().clone();
            sectionNameElement.find(".mw-headline-number").remove();
            const _sectionBtn = sectionBtn.clone();
            const {
              section,
              title
            } = parsed;
            _sectionBtn.find(".Wikiplus-Edit-SectionBtn").on("click", () => {
              void onClick({
                sectionNumber: normalizeSection(section),
                sectionName: sectionNameElement.text().trim(),
                targetPageName: title
              });
            });
            $(this).find(".mw-editsection-bracket").last().before(_sectionBtn);
          } catch {
            log_default.error("fail_to_init_quickedit");
          }
        });
      }
      /**
       * 插入任意链接编辑入口
       */
      insertLinkEditEntries(onClick) {
        onClick || (onClick = () => {
        });
        $("#mw-content-text a.external").each(function() {
          const url = $(this).attr("href") || "";
          const parsed = parseEditUrl(url, constants_default.articlePath);
          if (!(parsed !== null && parsed !== void 0 && parsed.title) || !canQuickEditLink(parsed, constants_default.currentPageName)) {
            return;
          }
          const {
            section,
            title
          } = parsed;
          $(this).after($("<a>").attr({
            href: "javascript:void(0)",
            class: "Wikiplus-Edit-EveryWhereBtn"
          }).text(`(${i18n_default.translate("quickedit_sectionbtn")})`).on("click", () => {
            void onClick({
              targetPageName: title,
              sectionNumber: normalizeSection(section)
            });
          }));
        });
      }
      showQuickEditPanel({
        title = "",
        content = "",
        summary = "",
        pageInfo,
        onParse = () => {
        },
        onEdit = () => {
        },
        escExit = false
      }) {
        var _$$scrollTop;
        const self = this;
        const isNewPage = $(".noarticletext").length > 0;
        const backBtn = $("<span>").attr("id", "Wikiplus-Quickedit-Back").addClass("Wikiplus-Btn").text(`${i18n_default.translate("back")}`);
        const jumpBtn = $("<span>").attr("id", "Wikiplus-Quickedit-Jump").addClass("Wikiplus-Btn").append($("<a>").attr("href", "#Wikiplus-Quickedit").text(`${i18n_default.translate("goto_editbox")}`));
        const inputBox = $("<textarea>").attr("id", "Wikiplus-Quickedit");
        const previewBox = $("<div>").attr("id", "Wikiplus-Quickedit-Preview-Output");
        const summaryBox = $("<input>").attr("id", "Wikiplus-Quickedit-Summary-Input").attr("placeholder", `${i18n_default.translate("summary_placehold")}`);
        const editSubmitBtn = $("<button>").attr("id", "Wikiplus-Quickedit-Submit").text(`${i18n_default.translate(isNewPage ? "publish_page" : "publish_change")}(Ctrl+S)`);
        const previewSubmitBtn = $("<button>").attr("id", "Wikiplus-Quickedit-Preview-Submit").text(`${i18n_default.translate("preview")}`);
        const minorInput = $("<input>").attr({
          type: "checkbox",
          id: "Wikiplus-Quickedit-MinorEdit"
        });
        const isMinorEdit = $("<div>").append(minorInput).append($("<label>").attr("for", "Wikiplus-Quickedit-MinorEdit").text(`${i18n_default.translate("mark_minoredit")}(Ctrl+Shift+S)`)).css({
          margin: "5px 5px 5px -3px",
          display: "inline"
        });
        const editBody = $("<div>").append(backBtn, jumpBtn, previewBox, inputBox, summaryBox, $("<br>"), isMinorEdit, editSubmitBtn, previewSubmitBtn);
        const dialog = this.createDialogBox(title, editBody, 1e3, () => {
          inputBox.val(content);
          summaryBox.val(summary);
        }, () => close());
        if (!dialog) {
          return;
        }
        this.scrollTop = (_$$scrollTop = $(document).scrollTop()) !== null && _$$scrollTop !== void 0 ? _$$scrollTop : 0;
        Object.freeze(pageInfo);
        let closing = false;
        let saving = false;
        let saved = false;
        const getEditValues = () => ({
          summary: summaryBox.val(),
          content: inputBox.val(),
          isMinorEdit: minorInput.is(":checked")
        });
        const initialValues = getEditValues();
        const isDirty = () => {
          const {
            summary: summary2,
            content: content2,
            isMinorEdit: isMinorEdit2
          } = getEditValues();
          return !saved && (summary2 !== initialValues.summary || content2 !== initialValues.content || isMinorEdit2 !== initialValues.isMinorEdit);
        };
        const beforeUnload = (event) => {
          if (saving || isDirty()) {
            event.preventDefault();
            event.returnValue = i18n_default.translate("onclose_confirm");
          }
        };
        window.addEventListener("beforeunload", beforeUnload);
        const finishClosing = () => {
          if (this.closeQuickEditPanel !== close) {
            return;
          }
          dialog.remove();
          $(document).off("keydown.wikiplusQuickEdit");
          window.removeEventListener("beforeunload", beforeUnload);
          this.closeQuickEditPanel = null;
          fireQuickEditHook("close", dialog, pageInfo);
        };
        const close = (immediate = false) => {
          if (saving || saved) {
            notification_default.warning(i18n_default.translate(saved ? "quickedit_wait_for_reload" : "quickedit_wait_for_save"));
            return false;
          }
          if (!closing && isDirty() && !window.confirm(i18n_default.translate("quickedit_discard_changes"))) {
            return false;
          }
          if (immediate) {
            dialog.stop(true);
            finishClosing();
          } else if (!closing) {
            closing = true;
            dialog.stop(true).fadeOut("fast", finishClosing);
          }
        };
        this.closeQuickEditPanel = close;
        backBtn.on("click", () => close());
        let previewGeneration = 0;
        previewSubmitBtn.on("click", async () => {
          if (previewSubmitBtn.prop("disabled")) {
            return;
          }
          const generation = ++previewGeneration;
          const isCurrentPreview = () => {
            return generation === previewGeneration && !closing && this.closeQuickEditPanel === close;
          };
          previewSubmitBtn.prop("disabled", true);
          previewBox.stop(true, true).empty().append($("<div>").addClass("Wikiplus-Banner").text(i18n_default.translate("loading_preview"))).show();
          $("html, body").animate({
            scrollTop: self.scrollTop
          }, 200);
          try {
            const result = await onParse(inputBox.val());
            if (typeof result !== "string") {
              throw new Error("Missing preview HTML");
            }
            if (isCurrentPreview()) {
              previewBox.html(`<hr><div class="mw-body-content">${result}</div><hr>`);
            }
          } catch {
            if (isCurrentPreview()) {
              previewBox.empty().append($("<div>").addClass("Wikiplus-Banner Wikiplus-Banner-error").attr("role", "alert").text(i18n_default.translate("cant_parse_wikitext")));
            }
          } finally {
            if (isCurrentPreview()) {
              previewSubmitBtn.prop("disabled", false);
            }
          }
        });
        editSubmitBtn.on("click", async () => {
          if (closing || saving || saved) {
            return;
          }
          ++previewGeneration;
          saving = true;
          const timer = (/* @__PURE__ */ new Date()).valueOf();
          const editBanner = $("<div>").addClass("Wikiplus-Banner").text(`${i18n_default.translate("submitting_edit")}`);
          const payload = getEditValues();
          const editControls = inputBox.add(summaryBox).add(minorInput).add(editSubmitBtn).add(previewSubmitBtn);
          editControls.prop("disabled", true);
          $("html, body").animate({
            scrollTop: self.scrollTop
          }, 200);
          $("#Wikiplus-Quickedit-Preview-Output").fadeOut(100, () => {
            $("#Wikiplus-Quickedit-Preview-Output").html("").append(editBanner);
            $("#Wikiplus-Quickedit-Preview-Output").fadeIn(100);
          });
          try {
            await onEdit(payload);
            const useTime = Date.now() - timer;
            $("#Wikiplus-Quickedit-Preview-Output").find(".Wikiplus-Banner").addClass("Wikiplus-Banner-success");
            $("#Wikiplus-Quickedit-Preview-Output").find(".Wikiplus-Banner").text(`${i18n_default.translate("edit_success", [useTime.toString()])}`);
            saved = true;
            window.removeEventListener("beforeunload", beforeUnload);
            setTimeout(() => {
              location.reload();
            }, 500);
          } catch (error) {
            console.log(error);
            $(".Wikiplus-Banner").addClass("Wikiplus-Banner-error");
            $(".Wikiplus-Banner").html(getErrorMessage(error));
          } finally {
            saving = false;
            if (!saved) {
              editControls.prop("disabled", false);
            }
          }
        });
        $("#Wikiplus-Quickedit,#Wikiplus-Quickedit-Summary-Input,#Wikiplus-Quickedit-MinorEdit").on("keydown", (e) => {
          if (e.ctrlKey && e.which === 83) {
            if (e.shiftKey) {
              $("#Wikiplus-Quickedit-MinorEdit").trigger("click");
            }
            $("#Wikiplus-Quickedit-Submit").trigger("click");
            e.preventDefault();
            e.stopPropagation();
          }
        });
        if (escExit) {
          $(document).on("keydown.wikiplusQuickEdit", (e) => {
            if (e.which === 27) {
              backBtn.trigger("click");
            }
          });
        }
        fireQuickEditHook("open", dialog, pageInfo);
      }
      /**
       * 显示快速重定向弹窗
       */
      showSimpleRedirectPanel({
        onEdit = async () => {
        },
        onSuccess = () => {
        }
      }) {
        const input = $("<input>").addClass("Wikiplus-InterBox-Input").attr("id", "Wikiplus-SR-Title");
        const summaryInputTitle = $("<p>").text(i18n_default.translate("redirect_summary_desc"));
        const summaryInput = $("<input>").addClass("Wikiplus-InterBox-Input").attr("id", "Wikiplus-SR-Summary");
        const applyBtn = $("<div>").addClass("Wikiplus-InterBox-Btn").attr("id", "Wikiplus-SR-Apply").text(i18n_default.translate("submit"));
        const cancelBtn = $("<div>").addClass("Wikiplus-InterBox-Btn").attr("id", "Wikiplus-SR-Cancel").text(i18n_default.translate("cancel"));
        const continueBtn = $("<div>").addClass("Wikiplus-InterBox-Btn").attr("id", "Wikiplus-SR-Continue").text(i18n_default.translate("continue"));
        const content = $("<div>").append(input).append(summaryInputTitle).append(summaryInput).append($("<hr>")).append(applyBtn).append(cancelBtn);
        const dialog = this.createDialogBox(i18n_default.translate("redirect_desc"), content, 600);
        if (!dialog) {
          return;
        }
        applyBtn.on("click", async () => {
          const title = $("#Wikiplus-SR-Title").val();
          const summary = $("#Wikiplus-SR-Summary").val();
          $(".Wikiplus-InterBox-Content").html(`<div class="Wikiplus-Banner">${i18n_default.translate("submitting_edit")}</div>`);
          try {
            await onEdit({
              title,
              summary,
              forceOverwrite: false
            });
            $(".Wikiplus-Banner").text(i18n_default.translate("redirect_saved"));
            this.hideSimpleRedirectPanel(dialog);
            onSuccess({
              title
            });
          } catch (error) {
            $(".Wikiplus-Banner").addClass("Wikiplus-Banner-error");
            $(".Wikiplus-Banner").text(getErrorMessage(error));
            if (getErrorCode(error) === "articleexists") {
              $(".Wikiplus-InterBox-Content").append($("<hr>")).append(continueBtn).append(cancelBtn);
              cancelBtn.on("click", () => {
                this.hideSimpleRedirectPanel(dialog);
              });
              continueBtn.on("click", async () => {
                $(".Wikiplus-InterBox-Content").html(`<div class="Wikiplus-Banner">${i18n_default.translate("submitting_edit")}</div>`);
                try {
                  await onEdit({
                    title,
                    summary,
                    forceOverwrite: true
                  });
                  $(".Wikiplus-Banner").text(i18n_default.translate("redirect_saved"));
                  this.hideSimpleRedirectPanel(dialog);
                  onSuccess({
                    title
                  });
                } catch (error2) {
                  $(".Wikiplus-Banner").addClass("Wikiplus-Banner-error");
                  $(".Wikiplus-Banner").text(getErrorMessage(error2));
                }
              });
            }
          }
        });
        cancelBtn.on("click", () => {
          this.hideSimpleRedirectPanel(dialog);
        });
      }
      /**
       * 隐藏快速重定向弹窗
       */
      hideSimpleRedirectPanel(dialog = $("body")) {
        dialog.find(".Wikiplus-InterBox-Close").trigger("click");
      }
      showSettingsPanel({
        onSubmit = () => {
        }
      } = {}) {
        const input = $("<textarea>").attr("id", "Wikiplus-Setting-Input").attr("rows", "10");
        const applyBtn = $("<div>").addClass("Wikiplus-InterBox-Btn").attr("id", "Wikiplus-Setting-Apply").text(i18n_default.translate("submit"));
        const cancelBtn = $("<div>").addClass("Wikiplus-InterBox-Btn").attr("id", "Wikiplus-Setting-Cancel").text(i18n_default.translate("cancel"));
        const content = $("<div>").append(input).append($("<hr>")).append(applyBtn).append(cancelBtn);
        const dialog = this.createDialogBox(i18n_default.translate("wikiplus_settings_desc"), content, 600, () => {
          if (localStorage["Wikiplus_Settings"]) {
            $("#Wikiplus-Setting-Input").val(localStorage["Wikiplus_Settings"]);
            try {
              const settings = JSON.parse(localStorage["Wikiplus_Settings"]);
              $("#Wikiplus-Setting-Input").val(JSON.stringify(settings, null, 2));
            } catch {
            }
          } else {
            $("#Wikiplus-Setting-Input").attr("placeholder", i18n_default.translate("wikiplus_settings_placeholder"));
          }
        });
        if (!dialog) {
          return;
        }
        applyBtn.on("click", async () => {
          const savedBanner = $("<div>").addClass("Wikiplus-Banner").text(i18n_default.translate("wikiplus_settings_saved"));
          const settings = $("#Wikiplus-Setting-Input").val();
          try {
            onSubmit({
              settings
            });
            $(".Wikiplus-InterBox-Content").html("").append(savedBanner);
            await sleep_default(1500);
            this.hideSettingsPanel(dialog);
          } catch {
            notification_default.error(i18n_default.translate("wikiplus_settings_grammar_error"));
          }
        });
        cancelBtn.on("click", () => {
          this.hideSettingsPanel(dialog);
        });
      }
      hideSettingsPanel(dialog = $("body")) {
        dialog.find(".Wikiplus-InterBox-Close").trigger("click");
      }
      bindPreloadEvents(onPreload) {
        $("#toc").find("a").each((i, element) => {
          const $link = $(element);
          $link.on("mouseover", () => {
            $link.off("mouseover");
            void onPreload({
              sectionNumber: i + 1
            });
          });
        });
      }
    };
    ui_default = new UI();
  }
});
//! src/Wikiplus/src/index.ts
var src_exports = {};
var init_src = __esm({
  "src/Wikiplus/src/index.ts"() {
    "use strict";
    init_wikiplus();
    init_constants();
    init_log();
    init_notification();
    init_page();
    init_settings();
    init_ui();
    init_wiki();
    init_i18n();
    $(async () => {
      var _constants_default$us, _constants_default$us2;
      const Pages = {};
      const isCurrentPageEmpty = $(".noarticletext").length > 0 && constants_default.articleId === 0;
      const getPage = async ({
        revisionId: revisionId2,
        title
      }) => {
        const cacheKey = revisionId2 ? `${revisionId2}@${title}` : null;
        if (cacheKey !== null) {
          const cachedPage = Pages[cacheKey];
          if (cachedPage) {
            return cachedPage;
          }
        }
        const newPage = new page_default({
          revisionId: revisionId2,
          title
        });
        await newPage.init();
        if (cacheKey !== null) {
          Pages[cacheKey] = newPage;
        }
        return newPage;
      };
      log_default.info(`Wikiplus now loading. Version: ${constants_default.version}`);
      if (!window.mw) {
        console.log("Mediawiki JavaScript not loaded or not a Mediawiki website.");
        return;
      }
      await i18n_default.loadLanguage();
      if (!((_constants_default$us = constants_default.userGroups) !== null && _constants_default$us !== void 0 && _constants_default$us.includes("autoconfirmed")) && !((_constants_default$us2 = constants_default.userGroups) !== null && _constants_default$us2 !== void 0 && _constants_default$us2.includes("confirmed"))) {
        notification_default.error(i18n_default.translate("not_autoconfirmed_user"));
        log_default.info(i18n_default.translate("not_autoconfirmed_user"));
        return;
      }
      if (!constants_default.isArticle || constants_default.action !== "view") {
        log_default.info("Not an editable page. Stop initialization.");
        return;
      }
      window._WikiplusPages = Pages;
      const currentPageName = constants_default.currentPageName;
      const revisionId = constants_default.revisionId;
      const currentPage = await getPage({
        revisionId,
        title: currentPageName
      });
      const handleQuickEditButtonClicked = async ({
        sectionNumber,
        sectionName,
        targetPageName
      }) => {
        const isOtherPage = targetPageName !== currentPageName;
        if (isOtherPage && constants_default.latestRevisionId !== constants_default.revisionId) {
          log_default.error("cross_page_history_revision_edit_warning");
          return;
        }
        const revisionId2 = isOtherPage ? await wiki_default.getLatestRevisionIdForPage(targetPageName) : constants_default.revisionId;
        const page = await getPage({
          revisionId: revisionId2,
          title: targetPageName
        });
        const customSummary = settings_default.getSetting("defaultSummary", {
          sectionName,
          sectionNumber,
          sectionTargetName: targetPageName
        });
        const summary = customSummary !== null && customSummary !== void 0 ? customSummary : sectionName ? `/* ${sectionName} */ ${i18n_default.translate("default_summary_suffix")}` : i18n_default.translate("default_summary_suffix");
        const timer = setTimeout(() => {
          notification_default.success(i18n_default.translate("loading"));
        }, 200);
        const sectionContent = await page.getWikiText({
          section: sectionNumber
        });
        const isEditHistoryRevision = !isOtherPage && constants_default.latestRevisionId !== constants_default.revisionId;
        const escToExit = settings_default.getSetting("esc_to_exit_quickedit") === true || // 兼容老设置key
        settings_default.getSetting("esc_to_exit_quickedit") === "true" || settings_default.getSetting("escToExitQuickEdit") === true || settings_default.getSetting("escToExitQuickEdit") === "true";
        const customEditTags = settings_default.getSetting("custom_edit_tags");
        const defaultEditTags = [];
        const editTags = customEditTags !== null && customEditTags !== void 0 && customEditTags.length ? customEditTags : defaultEditTags;
        clearTimeout(timer);
        notification_default.empty();
        if (isEditHistoryRevision) {
          notification_default.warning(i18n_default.translate("history_edit_warning"));
        }
        const shouldShowCreatePageTip = isOtherPage ? !revisionId2 : isCurrentPageEmpty;
        ui_default.showQuickEditPanel({
          title: `${i18n_default.translate("quickedit_topbtn")}${isEditHistoryRevision ? i18n_default.translate("history_edit_warning") : ""}`,
          content: shouldShowCreatePageTip ? i18n_default.translate("create_page_tip") : sectionContent,
          summary,
          pageInfo: {
            pageName: targetPageName,
            contentModel: page.contentmodel,
            section: sectionNumber === -1 || sectionNumber === "" ? null : sectionNumber
          },
          onParse: (wikiText) => {
            return page.parseWikiText(wikiText);
          },
          onEdit: async ({
            content,
            summary: summary2,
            isMinorEdit
          }) => {
            const editPayload = {
              content,
              config: {
                summary: summary2,
                ...sectionNumber === -1 ? {} : {
                  section: sectionNumber
                },
                ...editTags.length ? {
                  tags: editTags.join("|")
                } : {}
              }
            };
            if (isMinorEdit) {
              editPayload.config.minor = "true";
            } else {
              editPayload.config.notminor = "true";
            }
            await page.edit(editPayload, {
              useRevisionBase: !isEditHistoryRevision
            });
          },
          escExit: escToExit
        });
      };
      const handleSimpleRedirectButtonClicked = () => {
        ui_default.showSimpleRedirectPanel({
          onEdit: async ({
            title,
            summary,
            forceOverwrite = false
          }) => {
            const page = await getPage({
              title
            });
            const currentPageName2 = constants_default.currentPageName;
            const contentmodel = page.contentmodel;
            if (summary === "") {
              summary = i18n_default.translate("redirect_from_summary", [title, currentPageName2]);
            }
            const content = (() => {
              let content2;
              switch (contentmodel) {
                case "javascript":
                  content2 = `/* #REDIRECT */mw.loader.load("${location.protocol}//${location.host}${constants_default.scriptPath}/index.php?title=${mw.util.wikiUrlencode(currentPageName2)}&action=raw&ctype=text/javascript");`;
                  break;
                case "css":
                  content2 = `/* #REDIRECT */@import url(${location.protocol}//${location.host}${constants_default.scriptPath}/index.php?title=${mw.util.wikiUrlencode(currentPageName2)}&action=raw&ctype=text/css);`;
                  break;
                case "Scribunto":
                  content2 = `return require [[${currentPageName2}]]`;
                  break;
                case "wikitext":
                default:
                  content2 = `#REDIRECT [[${currentPageName2}]]`;
                  break;
              }
              return content2;
            })();
            const payload = {
              content,
              config: {
                summary
              }
            };
            if (!forceOverwrite) {
              payload.config.createonly = "true";
            }
            await page.edit(payload);
          },
          onSuccess: ({
            title
          }) => {
            location.href = constants_default.articlePath.replace(/\$1/gi, title);
          }
        });
      };
      const handleSettingsButtonClicked = () => {
        ui_default.showSettingsPanel({
          onSubmit: ({
            settings
          }) => {
            JSON.parse(settings);
            localStorage.setItem("Wikiplus_Settings", settings);
          }
        });
      };
      const handlePreload = async ({
        sectionNumber
      }) => {
        await currentPage.getWikiText({
          section: sectionNumber
        });
      };
      ui_default.insertTopQuickEditEntry(handleQuickEditButtonClicked);
      ui_default.insertSectionQuickEditEntries(handleQuickEditButtonClicked);
      ui_default.insertLinkEditEntries(handleQuickEditButtonClicked);
      ui_default.bindPreloadEvents(handlePreload);
      ui_default.insertSimpleRedirectButton(handleSimpleRedirectButtonClicked);
      ui_default.insertSettingsPanelButton(handleSettingsButtonClicked);
    });
  }
});
//! src/Wikiplus/Wikiplus.ts
var import_ext_gadget = require("ext.gadget.Util");
//! src/Wikiplus/resize.ts
var resizeWikiplus = ($body) => {
  $(window).on("resize", () => {
    const windowWidth = $(window).width();
    const $wikiplusInterbox = $body.find(".Wikiplus-InterBox");
    if ($wikiplusInterbox) {
      const clientWidth = window.innerWidth;
      const clientHeight = window.innerHeight;
      const dialogWidth = Math.min(clientWidth, 600);
      const scrollTop = $(document).scrollTop() || 0;
      $wikiplusInterbox.css("margin-left", clientWidth / 2 - dialogWidth / 2);
      $wikiplusInterbox.css("top", scrollTop + clientHeight * 0.2);
      $wikiplusInterbox.css("max-width", `calc(${windowWidth}px - 2em)`);
    }
  });
};
//! src/Wikiplus/Wikiplus.ts
void (0, import_ext_gadget.getBody)().then(async function Wikiplus($body) {
  const {
    wgAction,
    wgIsArticle
  } = mw.config.get();
  if (wgAction !== "view" || !wgIsArticle) {
    return;
  }
  const {
    "visualeditor-enable": isVeEnable
  } = mw.user.options.get();
  if (isVeEnable) {
    await mw.loader.using("ext.visualEditor.core");
  }
  await Promise.resolve().then(() => (init_src(), src_exports));
  resizeWikiplus($body);
});

})();

/* </nowiki> */

