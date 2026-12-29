/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://git.qiuwen.net.cn/InterfaceAdmin/QiuwenGadgets/src/branch/master/src/Navigation_popups}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/Navigation_popupsLazy}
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

// dist/Navigation_popupsLazy/Navigation_popupsLazy.js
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
//! src/Navigation_popupsLazy/Navigation_popupsLazy.ts
var Navigation_popupsLazy_exports = {};
__export(Navigation_popupsLazy_exports, {
  autoEdit: () => autoEdit,
  doSelectionPopup: () => doSelectionPopup,
  loadAPIPreview: () => loadAPIPreview,
  loadDiff: () => loadDiff,
  prepPreviewmaker: () => prepPreviewmaker
});
module.exports = __toCommonJS(Navigation_popupsLazy_exports);
//! src/Navigation_popupsLazy/modules/autoedit.ts
var import_ext_gadget = require("ext.gadget.Navigation_popups");
var {
  anyChild,
  autoClickToken,
  getJsObj,
  pg,
  popupString,
  simplePrintf,
  startDownload,
  tprintf
} = import_ext_gadget.runtime;
var substitute = (data, cmdBody) => {
  var _cmdBody$from, _cmdBody$to;
  const fromRe = new RegExp((_cmdBody$from = cmdBody.from) !== null && _cmdBody$from !== void 0 ? _cmdBody$from : "", cmdBody.flags);
  return data.replace(fromRe, (_cmdBody$to = cmdBody.to) !== null && _cmdBody$to !== void 0 ? _cmdBody$to : "");
};
var execCmds = (data, cmdList) => {
  for (const element of cmdList) {
    data = element.action(data, element);
  }
  return data;
};
var parseCmd = function parseCmd2(str) {
  if (str.length === 0) {
    return [];
  }
  let p = false;
  switch (str.charAt(0)) {
    case "s":
      p = parseSubstitute(str);
      break;
    default:
      return false;
  }
  if (p) {
    return [p, parseCmd2(p.remainder)];
  }
  return false;
};
var unEscape = (str, sep) => {
  return str.split("\\\\").join("\\").split(`\\${sep}`).join(sep).split(String.raw`\n`).join("\n");
};
var parseSubstitute = (str) => {
  let from;
  let to;
  let flags;
  let tmp;
  if (str.length < 4) {
    return false;
  }
  const sep = str.charAt(1);
  str = str.slice(2);
  tmp = skipOver(str, sep);
  if (tmp) {
    from = tmp.segment;
    str = tmp.remainder;
  } else {
    return false;
  }
  tmp = skipOver(str, sep);
  if (tmp) {
    to = tmp.segment;
    str = tmp.remainder;
  } else {
    return false;
  }
  flags = "";
  if (str.length > 0) {
    tmp = skipOver(str, ";") || skipToEnd(str);
    if (tmp) {
      flags = tmp.segment;
      str = tmp.remainder;
    }
  }
  return {
    action: substitute,
    from,
    to,
    flags,
    remainder: str
  };
};
var skipOver = (str, sep) => {
  const endSegment = findNext(str, sep);
  if (endSegment < 0) {
    return false;
  }
  const segment = unEscape(str.slice(0, Math.max(0, endSegment)), sep);
  return {
    segment,
    remainder: str.slice(Math.max(0, endSegment + 1))
  };
};
var skipToEnd = (str) => {
  return {
    segment: str,
    remainder: ""
  };
};
var findNext = (str, ch) => {
  for (let i = 0; i < str.length; ++i) {
    if (str.charAt(i) === "\\") {
      i += 2;
    }
    if (str.charAt(i) === ch) {
      return i;
    }
  }
  return -1;
};
var setCheckbox = (param, box) => {
  const val = mw.util.getParamValue(param);
  if (val) {
    switch (val) {
      case "1":
      case "yes":
      case "true":
        box.checked = true;
        break;
      case "0":
      case "no":
      case "false":
        box.checked = false;
    }
  }
};
var autoEditAlreadyRan = false;
var autoEdit = function autoEdit2() {
  if (mw.util.getParamValue("autoimpl") !== popupString("autoedit_version")) {
    return;
  }
  if (mw.util.getParamValue("autowatchlist") && mw.util.getParamValue("actoken") === autoClickToken()) {
    var _mw$util$getParamValu, _mw$util$getParamValu2;
    pg.fn.modifyWatchlist((_mw$util$getParamValu = mw.util.getParamValue("title")) !== null && _mw$util$getParamValu !== void 0 ? _mw$util$getParamValu : "", (_mw$util$getParamValu2 = mw.util.getParamValue("action")) !== null && _mw$util$getParamValu2 !== void 0 ? _mw$util$getParamValu2 : "");
  }
  if (!document.editform || autoEditAlreadyRan) {
    return;
  }
  autoEditAlreadyRan = true;
  const cmdString = mw.util.getParamValue("autoedit");
  if (cmdString) {
    try {
      const editbox = document.editform.wpTextbox1;
      const cmdList = parseCmd(cmdString);
      const input = editbox.value;
      const output = execCmds(input, cmdList);
      editbox.value = output;
    } catch {
      return;
    }
  }
  setCheckbox("autominor", document.editform.wpMinoredit);
  setCheckbox("autowatch", document.editform.wpWatchthis);
  const rvid = mw.util.getParamValue("autorv");
  if (rvid) {
    const url = `${pg.wiki.apiwikibase}?action=query&format=json&formatversion=2&prop=revisions&revids=${rvid}`;
    startDownload(url, null, autoEdit22);
  } else {
    autoEdit22();
  }
};
var autoEdit22 = (d) => {
  var _mw$util$getParamValu3;
  let summary = (_mw$util$getParamValu3 = mw.util.getParamValue("autosummary")) !== null && _mw$util$getParamValu3 !== void 0 ? _mw$util$getParamValu3 : "";
  let summaryprompt = Boolean(mw.util.getParamValue("autosummaryprompt"));
  let summarynotice = "";
  if (d !== null && d !== void 0 && d.data && mw.util.getParamValue("autorv")) {
    const s = getRvSummary(summary, d.data);
    if (s === false) {
      summaryprompt = true;
      summarynotice = popupString("Failed to get revision information, please edit manually.\n\n");
      summary = simplePrintf(summary, [mw.util.getParamValue("autorv"), "(unknown)", "(unknown)"]);
    } else {
      summary = s;
    }
  }
  if (summaryprompt) {
    const txt = summarynotice + popupString("Enter a non-empty edit summary or press cancel to abort");
    const response = prompt(txt, summary);
    if (response) {
      summary = response;
    } else {
      return;
    }
  }
  if (summary) {
    document.editform.wpSummary.value = summary;
  }
  setTimeout(autoEdit3, 100);
};
var autoEdit3 = () => {
  if (mw.util.getParamValue("actoken") !== autoClickToken()) {
    return;
  }
  const btn = mw.util.getParamValue("autoclick");
  if (btn) {
    if (document.editform && document.editform[btn]) {
      const button = document.editform[btn];
      const msg = tprintf("The %s button has been automatically clicked. Please wait for the next page to load.", [button.value]);
      bannerMessage(msg);
      document.title = `(${document.title})`;
      button.click();
    } else {
      void mw.notify(tprintf("Could not find button %s. Please check the settings in your javascript file.", [btn]), {
        tag: "popups",
        type: "error"
      });
    }
  }
};
var bannerMessage = (s) => {
  const headings = document.querySelectorAll("h1");
  if (headings) {
    const div = document.createElement("div");
    div.innerHTML = `<font size=+1><b>${pg.escapeQuotesHTML(s)}</b></font>`;
    headings[0].parentNode.insertBefore(div, headings[0]);
  }
};
var getRvSummary = (template, json) => {
  try {
    const o = getJsObj(json);
    const [edit] = anyChild(o.query.pages).revisions;
    const timestamp = edit.timestamp.split(/[A-Z]/g).join(" ").replace(/^ *| *$/g, "");
    return simplePrintf(template, [edit.revid, timestamp, edit.userhidden ? "(hidden)" : edit.user]);
  } catch {
    return false;
  }
};
//! src/Navigation_popupsLazy/modules/selpop.ts
var import_vue = require("vue");
//! src/Navigation_popupsLazy/modules/livepreview.ts
var import_ext_gadget2 = require("ext.gadget.Navigation_popups");
var {
  pg: pg2
} = import_ext_gadget2.runtime;
var Insta = {};
var setupLivePreview = () => {
  var _Insta$conf$user;
  Insta.conf = {
    baseUrl: "",
    user: {
      name: "",
      signature: ""
    },
    wiki: {
      lang: pg2.wiki.lang,
      interwiki: pg2.wiki.interwiki,
      default_thumb_width: 180
    },
    paths: {
      articles: `${pg2.wiki.articlePath}/`,
      // Only used for Insta previews with images. (not in popups)
      math: "/math/",
      images: "https://image.youshou.wiki/"
    },
    locale: {
      user: mw.config.get("wgFormattedNamespaces")[pg2.nsUserId],
      image: mw.config.get("wgFormattedNamespaces")[pg2.nsImageId],
      category: mw.config.get("wgFormattedNamespaces")[pg2.nsCategoryId],
      // shouldn't be used in popup previews, i think
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    }
  };
  (_Insta$conf$user = Insta.conf.user).name || (_Insta$conf$user.name = "YsArchives contributors");
  Insta.conf.user.signature = `[[${Insta.conf.locale.user}:${Insta.conf.user.name}|${Insta.conf.user.name}]]`;
  Insta.BLOCK_IMAGE = new RegExp(`^\\[\\[(?:File|Image|${Insta.conf.locale.image}):.*?\\|.*?(?:frame|thumbnail|thumb|none|right|left|center)`, "i");
};
Insta.dump = function(from, to) {
  if (typeof from === "string") {
    from = document.getElementById(`${from}`);
  }
  if (typeof to === "string") {
    to = document.getElementById(`${to}`);
  }
  to.innerHTML = this.convert(from.value);
};
Insta.convert = (wiki) => {
  const ll = typeof wiki === "string" ? wiki.replace(/\r/g, "").split(/\n/) : wiki;
  let o = "";
  let p = 0;
  let r;
  const remain = () => {
    return ll.length;
  };
  const sh = () => {
    return ll.shift();
  };
  const ps = (s) => {
    o += s;
  };
  const f = function f2(...args) {
    let i = 1;
    const a = args;
    let fmt = a[0];
    let o2 = "";
    let c;
    let p2;
    for (; i < a.length; i++) {
      if ((p2 = fmt.indexOf("?")) + 1) {
        c = fmt.charAt(p2 + 1) === "?" ? 1 : 0;
        i -= c;
        o2 += fmt.slice(0, Math.max(0, p2)) + (c ? "?" : String(a[i]));
        fmt = fmt.slice(p2 + 1 + c);
      } else {
        break;
      }
    }
    return o2 + fmt;
  };
  const html_entities = (s) => {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  };
  const htmlescape_text = (s) => {
    return s.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/:/g, "&#58;").replace(/\[/g, "&#91;").replace(/]/g, "&#93;");
  };
  const htmlescape_attr = (s) => {
    return htmlescape_text(s).replace(/'/g, "&#39;").replace(/"/g, "&quot;");
  };
  const str_imatch = (a, b) => {
    let i;
    let l;
    for (i = 0, l = Math.min(a.length, b.length); i < l; i++) {
      if (a.charAt(i) !== b.charAt(i)) {
        break;
      }
    }
    return i;
  };
  const compareLineStringOrReg = (c) => {
    return typeof c === "string" ? ll[0] && ll[0].slice(0, c.length) === c : r = ll[0] && ll[0].match(c);
  };
  const compareLineString = (c) => {
    return ll[0] === c;
  };
  const charAtPoint = (p2) => {
    return ll[0].charAt(p2);
  };
  const endl = (s) => {
    ps(s);
    sh();
  };
  const parse_list = () => {
    let prev = "";
    while (remain() && compareLineStringOrReg(/^([#*:;]+)(.*)$/)) {
      const l_match = r;
      sh();
      const ipos = str_imatch(prev, l_match[1]);
      for (let prevPos = prev.length - 1; prevPos >= ipos; prevPos--) {
        const pi = prev.charAt(prevPos);
        if (pi === "*") {
          ps("</ul>");
        } else if (pi === "#") {
          ps("</ol>");
        } else if (["", "*", "#"].indexOf(l_match[1].charAt(prevPos))) {
          ps("</dl>");
        }
      }
      for (let matchPos = ipos; matchPos < l_match[1].length; matchPos++) {
        const li = l_match[1].charAt(matchPos);
        if (li === "*") {
          ps("<ul>");
        } else if (li === "#") {
          ps("<ol>");
        } else if (["", "*", "#"].indexOf(prev.charAt(matchPos))) {
          ps("<dl>");
        }
      }
      switch (l_match[1].at(-1)) {
        case "*":
        case "#":
          ps(`<li>${parse_inline_nowiki(l_match[2])}`);
          break;
        case ";": {
          ps("<dt>");
          const dt_match = l_match[2].match(/(.*?)(:.*?)$/);
          if (dt_match) {
            ps(parse_inline_nowiki(dt_match[1]));
            ll.unshift(dt_match[2]);
          } else {
            ps(parse_inline_nowiki(l_match[2]));
          }
          break;
        }
        case ":":
          ps(`<dd>${parse_inline_nowiki(l_match[2])}`);
      }
      prev = l_match[2];
    }
    for (let i = prev.length - 1; i >= 0; i--) {
      ps(f("</?>", prev.charAt(i) === "*" ? "ul" : prev.charAt(i) === "#" ? "ol" : "dl"));
    }
  };
  const parse_table = () => {
    endl(f("<table>", compareLineStringOrReg(/^{\|( .*)$/) ? r[1] : ""));
    for (; remain(); ) {
      if (compareLineStringOrReg("|")) {
        switch (charAtPoint(1)) {
          case "}":
            endl("</table>");
            return;
          case "-":
            endl(f("<tr>", compareLineStringOrReg(/\|-*(.*)/)[1]));
            break;
          default:
            parse_table_data();
        }
      } else if (compareLineStringOrReg("!")) {
        parse_table_data();
      } else {
        sh();
      }
    }
  };
  const parse_table_data = () => {
    let td_line;
    let match_i;
    const td_match = sh().match(/^(\|\+|\||!)((?:([^[|]*?)\|(?!\|))?(.*))$/);
    if (td_match[1] === "|+") {
      ps("<caption");
    } else {
      ps(`<t${td_match[1] === "|" ? "d" : "h"}`);
    }
    if (td_match[3]) {
      match_i = 4;
    } else {
      match_i = 2;
    }
    ps(">");
    if (td_match[1] === "|+") {
      ps(parse_inline_nowiki(td_match[match_i]));
    } else {
      td_line = td_match[match_i].split(td_match[1] === "|" ? "||" : /\|\||!!/);
      ps(parse_inline_nowiki(td_line.shift()));
      while (td_line.length > 0) {
        ll.unshift(td_match[1] + td_line.pop());
      }
    }
    let tc = 0;
    const td = [];
    while (remain()) {
      td.push(sh());
      if (compareLineStringOrReg("|")) {
        if (!tc) {
          break;
        } else if (charAtPoint(1) === "}") {
          tc--;
        }
      } else if (!tc && compareLineStringOrReg("!")) {
        break;
      } else if (compareLineStringOrReg("{|")) {
        tc++;
      }
    }
    if (td.length > 0) {
      ps(Insta.convert(td));
    }
  };
  const parse_pre = () => {
    ps("<pre>");
    do {
      endl(`${parse_inline_nowiki(ll[0].slice(1))}
`);
    } while (remain() && compareLineStringOrReg(" "));
    ps("</pre>");
  };
  const parse_block_image = () => {
    ps(parse_image(sh()));
  };
  const parse_image = (str) => {
    let tag = str.substring(str.indexOf(":") + 1, str.length - 2);
    let _width;
    let attr = [];
    let _filename;
    let _caption;
    let _thumb = 0;
    let _frame = 0;
    let _center = 0;
    let _align;
    if (/\|/.test(tag)) {
      let nesting = 0;
      let last_attr;
      for (let i = tag.length - 1; i > 0; i--) {
        if (tag.charAt(i) === "|" && !nesting) {
          last_attr = tag.slice(i + 1);
          tag = tag.slice(0, Math.max(0, i));
          break;
        } else {
          switch (tag.slice(i - 1, i - 1 + 2)) {
            case "]]":
              nesting++;
              i--;
              break;
            case "[[":
              nesting--;
              i--;
          }
        }
      }
      attr = tag.split(/\s*\|\s*/);
      attr.push(last_attr);
      _filename = attr.shift();
      let w_match;
      for (; attr.length > 0; attr.shift()) {
        w_match = attr[0].match(/^(\d*)(?:[px]*\d*)?px$/);
        if (w_match) {
          [, _width] = w_match;
        } else {
          switch (attr[0]) {
            case "thumb":
            case "thumbnail":
              _thumb = true;
              _frame = true;
              break;
            case "frame":
              _frame = true;
              break;
            case "none":
            case "right":
            case "left":
              _center = false;
              [_align] = attr;
              break;
            case "center":
              _center = true;
              _align = "none";
              break;
            default:
              if (attr.length === 1) {
                [_caption] = attr;
              }
          }
        }
      }
    } else {
      _filename = tag;
    }
    void [_width, _filename, _caption, _thumb, _frame, _center, _align];
    return "";
  };
  const parse_inline_nowiki = (str) => {
    let start;
    let lastend = 0;
    let substart = 0;
    let nestlev = 0;
    let open;
    let close;
    let subloop;
    let html = "";
    while ((start = str.indexOf("<no".concat("wiki", ">"), substart)) !== -1) {
      html += parse_inline_wiki(str.substring(lastend, start));
      start += 8;
      substart = start;
      subloop = true;
      do {
        open = str.indexOf("<no".concat("wiki", ">"), substart);
        close = str.indexOf("</no".concat("wiki", ">"), substart);
        if (close <= open || open === -1) {
          if (close === -1) {
            return html + html_entities(str.slice(start));
          }
          substart = close + 9;
          if (nestlev) {
            nestlev--;
          } else {
            lastend = substart;
            html += html_entities(str.substring(start, lastend - 9));
            subloop = false;
          }
        } else {
          substart = open + 8;
          nestlev++;
        }
      } while (subloop);
    }
    return html + parse_inline_wiki(str.slice(lastend));
  };
  const parse_inline_images = (str) => {
    let start;
    let substart = 0;
    let nestlev = 0;
    let loop;
    let close;
    let open;
    let wiki2;
    let html;
    while ((start = str.indexOf("[[", substart)) !== -1) {
      if (new RegExp(`^(Image|File|${Insta.conf.locale.image}):`, "i").test(str.slice(start + 2))) {
        loop = true;
        substart = start;
        do {
          substart += 2;
          close = str.indexOf("]]", substart);
          open = str.indexOf("[[", substart);
          if (close <= open || open === -1) {
            if (close === -1) {
              return str;
            }
            substart = close;
            if (nestlev) {
              nestlev--;
            } else {
              wiki2 = str.substring(start, close + 2);
              html = parse_image(wiki2);
              str = str.replace(wiki2, html);
              substart = start + html.length;
              loop = false;
            }
          } else {
            substart = open;
            nestlev++;
          }
        } while (loop);
      } else {
        break;
      }
    }
    return str;
  };
  const parse_inline_formatting = (str) => {
    let em;
    let st;
    let i;
    let li = 0;
    let o2 = "";
    while ((i = str.indexOf("''", li)) + 1) {
      o2 += str.substring(li, i);
      li = i + 2;
      if (str.charAt(i + 2) === "'") {
        li++;
        st = !st;
        o2 += st ? "<strong>" : "</strong>";
      } else {
        em = !em;
        o2 += em ? "<em>" : "</em>";
      }
    }
    return o2 + str.slice(li);
  };
  const parse_inline_wiki = (str) => {
    str = parse_inline_images(str);
    str = parse_inline_formatting(str);
    str = str.replace(/<math>(.*?)<\/math>/gi, "");
    const now = /* @__PURE__ */ new Date();
    let minutes = now.getUTCMinutes();
    if (minutes < 10) {
      minutes = `0${minutes}`;
    }
    const date = f("?:?, ? ? ? (UTC)", now.getUTCHours(), minutes, now.getUTCDate(), Insta.conf.locale.months[now.getUTCMonth()], now.getUTCFullYear());
    return str.replace(/~{5}(?!~)/g, date).replace(/~{4}(?!~)/g, `${Insta.conf.user.name} ${date}`).replace(/~{3}(?!~)/g, Insta.conf.user.name).replace(new RegExp(`\\[\\[:((?:${Insta.conf.locale.category}|Image|File|${Insta.conf.locale.image}|${Insta.conf.wiki.interwiki}):[^|]*?)\\]\\](\\w*)`, "gi"), (_$0, $1, $2) => {
      return f("<a href='?'>?</a>", Insta.conf.paths.articles + htmlescape_attr($1), htmlescape_text($1) + htmlescape_text($2));
    }).replace(new RegExp(`\\[\\[(?:${Insta.conf.locale.category}|${Insta.conf.wiki.interwiki}):.*?\\]\\]`, "gi"), "").replace(new RegExp(`\\[\\[:((?:${Insta.conf.locale.category}|Image|File|${Insta.conf.locale.image}|${Insta.conf.wiki.interwiki}):.*?)\\|([^\\]]+?)\\]\\](\\w*)`, "gi"), (_$0, $1, $2, $3) => {
      return f("<a href='?'>?</a>", Insta.conf.paths.articles + htmlescape_attr($1), htmlescape_text($2) + htmlescape_text($3));
    }).replace(/\[\[(\/[^|]*?)]]/g, (_$0, $1) => {
      return f("<a href='?'>?</a>", Insta.conf.baseUrl + htmlescape_attr($1), htmlescape_text($1));
    }).replace(/\[\[(\/.*?)\|(.+?)]]/g, (_$0, $1, $2) => {
      return f("<a href='?'>?</a>", Insta.conf.baseUrl + htmlescape_attr($1), htmlescape_text($2));
    }).replace(/\[\[([^[|]*?)]](\w*)/g, (_$0, $1, $2) => {
      return f("<a href='?'>?</a>", Insta.conf.paths.articles + htmlescape_attr($1), htmlescape_text($1) + htmlescape_text($2));
    }).replace(/\[\[([^[]*?)\|([^\]]+?)]](\w*)/g, (_$0, $1, $2, $3) => {
      return f("<a href='?'>?</a>", Insta.conf.paths.articles + htmlescape_attr($1), htmlescape_text($2) + htmlescape_text($3));
    }).replace(/\[\[([^\]]*?:)?(.*?)( *\(.*?\))?\|]]/g, (_$0, $1, $2, $3) => {
      return f("<a href='?'>?</a>", Insta.conf.paths.articles + htmlescape_attr($1) + htmlescape_attr($2) + htmlescape_attr($3), htmlescape_text($2));
    }).replace(/\[(https?|news|ftp|mailto|gopher|irc):(\/*)([^\]]*?) (.*?)]/g, (_$0, $1, $2, $3, $4) => {
      return f("<a class='external' href='?:?'>?</a>", htmlescape_attr($1), htmlescape_attr($2) + htmlescape_attr($3), htmlescape_text($4));
    }).replace(/\[http:\/\/(.*?)]/g, (_$0, $1) => {
      return f("<a class='external' href='http://?'>[#]</a>", htmlescape_attr($1));
    }).replace(/\[(news|ftp|mailto|gopher|irc):(\/*)(.*?)]/g, (_$0, $1, $2, $3) => {
      return f("<a class='external' href='?:?'>?:?</a>", htmlescape_attr($1), htmlescape_attr($2) + htmlescape_attr($3), htmlescape_text($1), htmlescape_text($2) + htmlescape_text($3));
    }).replace(/(^| )(https?|news|ftp|mailto|gopher|irc):(\/*)([^ $]*[^ !$,.:;?])/g, (_$0, $1, $2, $3, $4) => {
      return f("?<a class='external' href='?:?'>?:?</a>", htmlescape_text($1), htmlescape_attr($2), htmlescape_attr($3) + htmlescape_attr($4), htmlescape_text($2), htmlescape_text($3) + htmlescape_text($4));
    }).replace("__NOTOC__", "").replace("__NOINDEX__", "").replace("__INDEX__", "").replace("__NOEDITSECTION__", "");
  };
  for (; remain(); ) {
    if (compareLineStringOrReg(/^(={1,6})(.*)\1(.*)$/)) {
      p = 0;
      const heading = r;
      endl(f("<h?>?</h?>?", heading[1].length, parse_inline_nowiki(heading[2]), heading[1].length, heading[3]));
    } else if (compareLineStringOrReg(/^[#*:;]/)) {
      p = 0;
      parse_list();
    } else if (compareLineStringOrReg(" ")) {
      p = 0;
      parse_pre();
    } else if (compareLineStringOrReg("{|")) {
      p = 0;
      parse_table();
    } else if (compareLineStringOrReg(/^----+$/)) {
      p = 0;
      endl("<hr>");
    } else if (compareLineStringOrReg(Insta.BLOCK_IMAGE)) {
      p = 0;
      parse_block_image();
    } else {
      if (compareLineString("")) {
        p = remain() > 1 && ll[1] === "";
        if (p) {
          endl("<p><br>");
        }
      } else {
        if (!p) {
          ps("<p>");
          p = 1;
        }
        ps(`${parse_inline_nowiki(ll[0])} `);
      }
      sh();
    }
  }
  return o;
};
var wiki2html = (txt, baseurl) => {
  Insta.conf.baseUrl = baseurl;
  return Insta.convert(txt);
};
//! src/Navigation_popupsLazy/modules/previewmaker.ts
var import_ext_gadget3 = require("ext.gadget.Navigation_popups");
var {
  getValueOf,
  isRegExp,
  isString,
  joinPath,
  literalizeRegex,
  pg: pg3,
  popupString: popupString2
} = import_ext_gadget3.runtime;
var Previewmaker = class _Previewmaker {
  constructor(wikiText, baseUrl, owner) {
    _defineProperty(this, "originalData", void 0);
    _defineProperty(this, "baseUrl", void 0);
    _defineProperty(this, "owner", void 0);
    _defineProperty(this, "maxCharacters", void 0);
    _defineProperty(this, "maxSentences", void 0);
    _defineProperty(this, "fullLength", void 0);
    _defineProperty(this, "data", void 0);
    _defineProperty(this, "html", void 0);
    this.originalData = wikiText;
    this.baseUrl = baseUrl;
    this.owner = owner;
    this.maxCharacters = getValueOf("popupMaxPreviewCharacters");
    this.maxSentences = getValueOf("popupMaxPreviewSentences");
    this.setData();
  }
  setData() {
    const maxSize = Math.max(1e4, 2 * this.maxCharacters);
    this.data = this.originalData.slice(0, Math.max(0, maxSize));
  }
  /**
   * Remove HTML comments
   *
   * @private
   */
  killComments() {
    this.data = this.data.replace(/^<!--[^$]*?-->\n|\n<!--[^$]*?-->(?=\n)|<!--[^$]*?-->/g, "");
  }
  /**
   * @private
   */
  killDivs() {
    this.data = this.data.replace(/< *div[^>]* *>[\S\s]*?< *\/ *div *>/gi, "");
  }
  /**
   * @private
   */
  killGalleries() {
    this.data = this.data.replace(/< *gallery[^>]* *>[\S\s]*?< *\/ *gallery *>/gi, "");
  }
  /**
   * @param {Object} opening
   * @param {Object} closing
   * @param {Object} subopening
   * @param {Object} subclosing
   * @param {Object} repl
   * @private
   */
  kill(opening, closing, subopening, subclosing, repl) {
    let oldk = this.data;
    let k = _Previewmaker.killStuff(this.data, opening, closing, subopening, subclosing, repl);
    while (k.length < oldk.length) {
      oldk = k;
      k = _Previewmaker.killStuff(k, opening, closing, subopening, subclosing, repl);
    }
    this.data = k;
  }
  /**
   * @param {Object} txt
   * @param {Object} opening
   * @param {Object} closing
   * @param {Object} subopening
   * @param {Object} subclosing
   * @param {Object} repl
   * @private
   */
  static killStuff(txt, opening, closing, subopening, subclosing, repl) {
    const op = _Previewmaker.makeRegexp(opening);
    const cl = _Previewmaker.makeRegexp(closing, "^");
    const sb = subopening ? _Previewmaker.makeRegexp(subopening, "^") : null;
    const sc = subclosing ? _Previewmaker.makeRegexp(subclosing, "^") : cl;
    if (!op || !cl) {
      void mw.notify("Navigation Popups error: op or cl is null! something is wrong.", {
        tag: "popups",
        type: "error"
      });
      return;
    }
    if (!op.test(txt)) {
      return txt;
    }
    let ret = "";
    const opResult = op.exec(txt);
    ret = txt.slice(0, Math.max(0, opResult.index));
    txt = txt.slice(Math.max(0, opResult.index + opResult[0].length));
    let depth = 1;
    while (txt.length > 0) {
      let removal = 0;
      if (depth === 1 && cl.test(txt)) {
        depth--;
        removal = cl.exec(txt)[0].length;
      } else if (depth > 1 && sc.test(txt)) {
        depth--;
        removal = sc.exec(txt)[0].length;
      } else if (sb && sb.test(txt)) {
        depth++;
        removal = sb.exec(txt)[0].length;
      }
      removal || (removal = 1);
      txt = txt.slice(Math.max(0, removal));
      if (depth === 0) {
        break;
      }
    }
    return ret + (repl || "") + txt;
  }
  /**
   * @param {string|RegExp} x
   * @param {string|RegExp} prefix
   * @param {string|RegExp} suffix
   * @private
   */
  static makeRegexp(x, prefix, suffix) {
    prefix || (prefix = "");
    suffix || (suffix = "");
    let reStr = "";
    let flags = "";
    if (isString(x)) {
      reStr = prefix + literalizeRegex(x) + suffix;
    } else if (isRegExp(x)) {
      var _sp$at;
      let s = x.toString().slice(1);
      const sp = s.split("/");
      flags = (_sp$at = sp.at(-1)) !== null && _sp$at !== void 0 ? _sp$at : "";
      sp[sp.length - 1] = "";
      s = sp.join("/");
      s = s.slice(0, Math.max(0, s.length - 1));
      reStr = prefix + s + suffix;
    } else {
      log("makeRegexp failed");
    }
    log(`makeRegexp: got reStr=${reStr}, flags=${flags}`);
    return new RegExp(reStr, flags);
  }
  /**
   * @private
   */
  killBoxTemplates() {
    this.kill(/{{[^\s{|}]*?(float|box)[ _](begin|start)/i, /}}\s*/, "{{");
    this.kill(/{{[^\s{|}]*?(infobox|elementbox|frame)[ _]/i, /}}\s*/, "{{");
  }
  /**
   * @private
   */
  killTemplates() {
    this.kill("{{", "}}", "{", "}", " ");
  }
  /**
   * @private
   */
  killTables() {
    this.kill("{|", /\|}\s*/, "{|");
    this.kill(/<table.*?>/i, /<\/table.*?>/i, /<table.*?>/i);
    this.data = this.data.replace(/^\|.*$/gm, "");
  }
  /**
   * @private
   */
  killImages() {
    const forbiddenNamespaceAliases = [];
    for (const [localizedNamespaceLc, namespaceId] of Object.entries(mw.config.get("wgNamespaceIds"))) {
      if (namespaceId !== pg3.nsImageId && namespaceId !== pg3.nsCategoryId) {
        return;
      }
      forbiddenNamespaceAliases.push(localizedNamespaceLc.split(" ").join("[ _]"));
    }
    this.kill(new RegExp(`[[][[]\\s*(${forbiddenNamespaceAliases.join("|")})\\s*:`, "i"), /]]\s*/, "[", "]");
  }
  /**
   * @private
   */
  killHTML() {
    this.kill(/<ref\b[^/>]*?>/i, /<\/ref>/i);
    this.data = this.data.replace(/(^|\n) *<.*/g, "\n");
    const splitted = this.data.split(/(<[\W\w]*?(?:>|$|(?=<)))/);
    const len = splitted.length;
    for (let i = 1; i < len; i += 2) {
      switch (splitted[i]) {
        case "<no".concat("wiki", ">"):
        case "</no".concat("wiki", ">"):
        case "<block".concat("quote", ">"):
        case "</block".concat("quote", ">"):
          break;
        default:
          splitted[i] = "";
      }
    }
    this.data = splitted.join("");
  }
  /**
   * @private
   */
  killChunks() {
    const italicChunkRegex = /((^|\n)\s*:*\s*''[^']([^']|'''|'[^']){20}(.|\n[^\n])*''[\s!.?]*\n)+/g;
    this.data = this.data.replace(italicChunkRegex, "\n");
  }
  /**
   * @private
   */
  mopup() {
    this.data = this.data.replace(/^-{4,}/gm, "");
    this.data = this.data.replace(/(^|\n) *:[^\n]*/g, "");
    this.data = this.data.replace(/^__[_a-z]*__ *$/gim, "");
  }
  /**
   * @private
   */
  firstBit() {
    let d = this.data;
    if (getValueOf("popupPreviewCutHeadings")) {
      this.data = this.data.replace(/\s*(==+[^=]*==+)\s*/g, "\n\n$1 ");
      this.data = this.data.replace(/([:;]) *\n{2,}/g, "$1\n");
      this.data = this.data.replace(/^\s*/, "");
      const stuff = /^([^\n]|\n\S)*/.exec(this.data);
      if (stuff) {
        [d] = stuff;
      }
      if (!getValueOf("popupPreviewFirstParOnly")) {
        d = this.data;
      }
      d = d.replace(/(==+[^=]*==+)\s*/g, "$1\n\n");
    }
    let sentences = d.split(/([!.?]+["']*\s)/g);
    sentences[0] = sentences[0].replace(/^\s*/, "");
    const notSentenceEnds = /([^.][a-z]\. *[a-z]|etc|sic|dr|mr|mrs|ms|st|no|op|cit|\[[^\]]*|\s[a-z])$/i;
    sentences = this.fixSentenceEnds(sentences, notSentenceEnds);
    this.fullLength = sentences.join("").length;
    let n = this.maxSentences;
    let dd = _Previewmaker.firstSentences(sentences, n);
    do {
      dd = _Previewmaker.firstSentences(sentences, n);
      --n;
    } while (dd.length > this.maxCharacters && n !== 0);
    this.data = dd;
  }
  /**
   * @param {string} strs
   * @param {RegExp} reg
   * @private
   */
  fixSentenceEnds(strs, reg) {
    for (let i = 0; i < strs.length - 2; ++i) {
      if (reg.test(strs[i])) {
        const a = [];
        for (let j = 0; j < strs.length; ++j) {
          if (j < i) {
            a[j] = strs[j];
          }
          if (j === i) {
            a[i] = strs[i] + strs[i + 1] + strs[i + 2];
          }
          if (j > i + 2) {
            a[j - 2] = strs[j];
          }
        }
        return this.fixSentenceEnds(a, reg);
      }
    }
    return strs;
  }
  /**
   * @param {string[]} strs
   * @param {number} howmany
   * @private
   */
  static firstSentences(strs, howmany) {
    const t = strs.slice(0, 2 * howmany);
    return t.join("");
  }
  /**
   * @private
   */
  killBadWhitespace() {
    this.data = this.data.replace(/^ *'+ *$/gm, "");
  }
  /**
   * Runs the various methods to generate the preview.
   * The preview is stored in the <code>html</html> field.
   *
   * @private
   */
  makePreview() {
    if (this.owner.article.namespaceId() !== pg3.nsTemplateId && this.owner.article.namespaceId() !== pg3.nsImageId) {
      this.killComments();
      this.killDivs();
      this.killGalleries();
      this.killBoxTemplates();
      if (getValueOf("popupPreviewKillTemplates")) {
        this.killTemplates();
      } else {
        this.killMultilineTemplates();
      }
      this.killTables();
      this.killImages();
      this.killHTML();
      this.killChunks();
      this.mopup();
      this.firstBit();
      this.killBadWhitespace();
    } else {
      this.killHTML();
    }
    this.html = wiki2html(this.data, this.baseUrl);
    this.fixHTML();
    this.stripLongTemplates();
  }
  /**
   * @param {string} data
   * @private
   */
  static esWiki2HtmlPart(data) {
    const reLinks = /(?:\[\[([^\]|]*)(?:\|([^\]|]*))*]]([a-z]*))/gi;
    reLinks.lastIndex = 0;
    let match;
    let result = "";
    let postfixIndex = 0;
    while ((match = reLinks.exec(data)) !== null) {
      var _match$;
      result += `${pg3.escapeQuotesHTML(data.substring(postfixIndex, match.index))}<a href="${Insta.conf.paths.articles}${pg3.escapeQuotesHTML(match[1])}">${pg3.escapeQuotesHTML(((_match$ = match[2]) !== null && _match$ !== void 0 ? _match$ : match[1]) + match[3])}</a>`;
      postfixIndex = reLinks.lastIndex;
    }
    result += pg3.escapeQuotesHTML(data.slice(Math.max(0, postfixIndex)));
    return result;
  }
  editSummaryPreview() {
    const reAes = /\/\* *(.*?) *\*\//g;
    reAes.lastIndex = 0;
    const match = reAes.exec(this.data);
    if (match) {
      const prefix = this.data.slice(0, Math.max(0, match.index - 1));
      const [, section] = match;
      const postfix = this.data.slice(Math.max(0, reAes.lastIndex));
      let start = "<span class='autocomment'>";
      let end = "</span>";
      if (prefix.length > 0) {
        start = `${_Previewmaker.esWiki2HtmlPart(prefix)} ${start}- `;
      }
      if (postfix.length > 0) {
        end = `: ${end}${_Previewmaker.esWiki2HtmlPart(postfix)}`;
      }
      const t = new import_ext_gadget3.runtime.Title().fromURL(this.baseUrl);
      t.anchorFromUtf(section);
      const sectionLink = `${Insta.conf.paths.articles + pg3.escapeQuotesHTML(t.toString(true))}#${pg3.escapeQuotesHTML(t.anchor)}`;
      return `${start}<a href="${sectionLink}">&rarr;</a> ${pg3.escapeQuotesHTML(section)}${end}`;
    }
    return _Previewmaker.esWiki2HtmlPart(this.data);
  }
  /**
   * Works around livepreview bugs.
   *
   * @private
   */
  fixHTML() {
    if (!this.html) {
      return;
    }
    let ret = this.html;
    ret = ret.replace(new RegExp(`(<a href="${pg3.wiki.articlePath}/[^"]*)[?](.*?")`, "g"), "$1%3F$2");
    ret = ret.replace(new RegExp(`(<a href='${pg3.wiki.articlePath}/[^']*)[?](.*?')`, "g"), "$1%3F$2");
    this.html = ret;
  }
  /**
   * Generates the preview and displays it in the current popup.
   * Does nothing if the generated preview is invalid or consists of whitespace only.
   * Also activates wikilinks in the preview for subpopups if the popupSubpopups option is true.
   */
  showPreview() {
    this.makePreview();
    if (typeof this.html !== "string") {
      return;
    }
    if (/^\s*$/.test(this.html)) {
      return;
    }
    const owner = this.owner;
    if (!owner) {
      return;
    }
    owner.ui.prePreviewSep = true;
    owner.ui.preview = [{
      kind: "html",
      htmlContent: this.html
    }];
    owner.ui.previewMore = this.fullLength > this.data.length ? this.moreLink() : null;
  }
  /**
   * @private
   */
  moreLink() {
    return {
      label: popupString2("more..."),
      action: () => {
        this.maxCharacters += 2e3;
        this.maxSentences += 20;
        this.setData();
        this.showPreview();
      }
    };
  }
  /**
   * @private
   */
  stripLongTemplates() {
    this.html = this.html.replace(/^.{0,1000}{{[^}]*?(<(p|br)( \/)?>\s*){2,}([^{}]*?}})?/gi, "");
    this.html = this.html.split("\n").join(" ");
    this.html = this.html.replace(/{{[^}]*<pre>[^}]*}}/gi, "");
  }
  /**
   * @private
   */
  killMultilineTemplates() {
    this.kill("{{{", "}}}");
    this.kill(/\s*{{[^{}]*\n/, "}}", "{{");
  }
};
var anchorize = (d, anch) => {
  if (!anch) {
    return d;
  }
  const anchRe = new RegExp(`(?:=+\\s*${literalizeRegex(anch).replace(/[ _]/g, "[_ ]")}\\s*=+|\\{\\{\\s*${getValueOf("popupAnchorRegexp")}\\s*(?:\\|[^|}]*)*?\\s*${literalizeRegex(anch)}\\s*(?:\\|[^}]*)?}})`);
  const match = d.match(anchRe);
  if (match && match.length > 0 && match[0]) {
    return d.slice(Math.max(0, d.indexOf(match[0])));
  }
  const lines = d.split("\n");
  for (let i = 0; i < lines.length; ++i) {
    const line = lines[i];
    const cleaned = line.replace(/\[{2}([^\]|]*?\|)?(.*?)]{2}/g, "$2").replace(/'''([^'])/g, "$1").replace(/''([^'])/g, "$1");
    lines[i] = cleaned;
    if (anchRe.test(cleaned)) {
      return d.split("\n").slice(i).join("\n").replace(/^[^=]*/, "");
    }
  }
  return d;
};
var prepPreviewmaker = (data, article, navpop) => {
  const d = anchorize(data, article.anchorString());
  const urlBase = joinPath([pg3.wiki.articlebase, article.urlString()]);
  const p = new Previewmaker(d, urlBase, navpop);
  return p;
};
//! src/Navigation_popupsLazy/modules/selpop.ts
var import_ext_gadget4 = require("ext.gadget.Navigation_popups");
var {
  getValueOf: getValueOf2,
  mouseOverWikiLink2,
  newNavpopup,
  pg: pg4,
  PopupPreview,
  runStopPopupTimer,
  setupTooltips,
  Title: TitleClass
} = import_ext_gadget4.runtime;
var selectionApp = null;
var selectionState = null;
var selectionRoot = null;
var getEditboxSelection = () => {
  let editbox;
  try {
    var _document$editform;
    editbox = (_document$editform = document.editform) === null || _document$editform === void 0 ? void 0 : _document$editform.wpTextbox1;
  } catch {
    return;
  }
  const selStart = editbox.selectionStart;
  const selEnd = editbox.selectionEnd;
  return editbox.value.substring(selStart, selEnd);
};
var doSelectionPopup = () => {
  const sel = getEditboxSelection();
  const open = sel.indexOf("[[");
  const pipe = sel.indexOf("|");
  const close = sel.indexOf("]]");
  if (open === -1 || pipe === -1 && close === -1) {
    return;
  }
  if (pipe !== -1 && open > pipe || close !== -1 && open > close) {
    return;
  }
  const article = new TitleClass(sel.substring(open + 2, pipe < 0 ? close : pipe));
  if (getValueOf2("popupOnEditSelection") === "boxpreview") {
    return doSeparateSelectionPopup(sel, article);
  }
  if (close > 0 && sel.slice(Math.max(0, close + 2)).includes("[[")) {
    return;
  }
  const a = document.createElement("a");
  a.href = pg4.wiki.titlebase + article.urlString();
  mouseOverWikiLink2(a);
  if (a.navpopup) {
    a.navpopup.addHook(() => {
      runStopPopupTimer(a.navpopup);
    }, "unhide", "after");
  }
};
var doSeparateSelectionPopup = (str, article) => {
  let div = document.querySelector("#selectionPreview");
  if (!div) {
    div = document.createElement("div");
    div.id = "selectionPreview";
    try {
      const box = document.editform.wpTextbox1;
      box.parentNode.insertBefore(div, box);
    } catch {
      return;
    }
  }
  const p = prepPreviewmaker(str, article, newNavpopup(document.createElement("a"), article));
  p.makePreview();
  if (!selectionApp || !selectionState || selectionRoot !== div || !div.isConnected) {
    selectionState = (0, import_vue.reactive)({
      blocks: null
    });
    selectionApp = (0, import_vue.createApp)({
      setup: () => {
        return () => {
          var _selectionState$block;
          return (0, import_vue.h)(PopupPreview, {
            blocks: (_selectionState$block = selectionState === null || selectionState === void 0 ? void 0 : selectionState.blocks) !== null && _selectionState$block !== void 0 ? _selectionState$block : null
          });
        };
      }
    });
    selectionApp.mount(div);
    selectionRoot = div;
    setupTooltips(div);
  }
  selectionState.blocks = p.html ? [{
    kind: "html",
    htmlContent: p.html
  }] : null;
};
//! src/Navigation_popupsLazy/modules/querypreview.ts
var import_ext_gadget5 = require("ext.gadget.Navigation_popups");
var {
  anyChild: anyChild2,
  completedNavpopTask,
  getJsObj: getJsObj2,
  getMwApi,
  getPageInfo,
  getPageWithCaching,
  getPopupStateById,
  getRevisionContent,
  getRevisionContentModel,
  getValueOf: getValueOf3,
  insertPreview,
  pendingNavpopTask,
  pg: pg5,
  popupString: popupString3
} = import_ext_gadget5.runtime;
var loadAPIPreview = (queryType, article, navpop) => {
  var _import_ext_gadget5$r, _import_ext_gadget5$r2;
  const art = new import_ext_gadget5.runtime.Title(article).urlString();
  let url = `${pg5.wiki.apiwikibase}?format=json&formatversion=2&action=query&`;
  let usernameart = "";
  switch (queryType) {
    case "history":
      url += `titles=${art}&prop=revisions&rvlimit=${getValueOf3("popupHistoryPreviewLimit")}`;
      break;
    case "category":
      url += `list=categorymembers&cmtitle=${art}`;
      break;
    case "userinfo": {
      var _username$toString, _username$toString2;
      const username = new import_ext_gadget5.runtime.Title(article).userName();
      usernameart = encodeURIComponent((_username$toString = username === null || username === void 0 ? void 0 : username.toString()) !== null && _username$toString !== void 0 ? _username$toString : "");
      url += pg5.re.ipUser.test((_username$toString2 = username === null || username === void 0 ? void 0 : username.toString()) !== null && _username$toString2 !== void 0 ? _username$toString2 : "") ? `list=blocks&bkprop=range|restrictions&bkip=${usernameart}` : `list=users|usercontribs&usprop=blockinfo|groups|editcount|registration|gender&ususers=${usernameart}&meta=globaluserinfo&guiprop=groups|unattached&guiuser=${usernameart}&uclimit=1&ucprop=timestamp&ucuser=${usernameart}`;
      break;
    }
    case "contribs":
      usernameart = encodeURIComponent((_import_ext_gadget5$r = (_import_ext_gadget5$r2 = new import_ext_gadget5.runtime.Title(article).userName()) === null || _import_ext_gadget5$r2 === void 0 ? void 0 : _import_ext_gadget5$r2.toString()) !== null && _import_ext_gadget5$r !== void 0 ? _import_ext_gadget5$r : "");
      url += `list=usercontribs&ucuser=${usernameart}&uclimit=${getValueOf3("popupContribsPreviewLimit")}`;
      break;
    case "imagepagepreview": {
      let trail = "";
      if (getValueOf3("popupImageLinks")) {
        trail = `&list=imageusage&iutitle=${art}`;
      }
      url += `titles=${art}&prop=revisions|imageinfo&rvprop=content&rvslots=main${trail}`;
      break;
    }
    case "imagelinks":
      url += `list=imageusage&iutitle=${art}`;
      break;
    case "backlinks":
      url += `list=backlinks&bltitle=${art}`;
      break;
    case "revision":
      url += article.oldid ? `revids=${article.oldid}` : `titles=${article.removeAnchor().urlString()}`;
      url += "&prop=revisions|pageprops|info|images|categories&rvprop=ids|timestamp|flags|comment|user|content&rvslots=main&cllimit=max&imlimit=max";
      break;
  }
  pendingNavpopTask(navpop);
  const callback = (download) => {
    try {
      var _download$data;
      const {
        query,
        error,
        continue: more
      } = getJsObj2((_download$data = download.data) !== null && _download$data !== void 0 ? _download$data : "");
      if (error || !query) {
        navpop.previewFailed();
        return;
      }
      const show = () => {
        showAPIPreview(queryType, article, download, navpop, query, more);
        if (!navpop.ui.failed) {
          completedNavpopTask(navpop);
        }
      };
      if (queryType === "userinfo") {
        const messages = userGroupMessages(query);
        if (messages.length) {
          getMwApi().loadMessagesIfMissing(messages).then(show).fail(() => navpop.previewFailed());
          return;
        }
      }
      show();
    } catch {
      navpop.previewFailed();
    }
  };
  const go = () => {
    try {
      getPageWithCaching(url, callback, navpop);
    } catch {
      navpop.previewFailed();
    }
    return true;
  };
  if (navpop.visible || !getValueOf3("popupLazyDownloads")) {
    go();
  } else {
    navpop.addHook(go, "unhide", "before", `DOWNLOAD_${queryType}_QUERY_DATA`);
  }
};
var linkList = (list, heading, empty, more, backlinks = false) => {
  if (!Array.isArray(list)) {
    throw new TypeError("Missing link list");
  }
  if (!list.length) {
    return [{
      kind: "text",
      text: popupString3(empty)
    }];
  }
  const titles = list.map(({
    title
  }) => {
    if (!title || typeof title !== "string") {
      throw new TypeError("Missing link title");
    }
    return title;
  });
  if (!backlinks) {
    titles.sort();
  }
  const links = titles.map((title) => {
    const article = new import_ext_gadget5.runtime.Title(title);
    return {
      label: backlinks ? article.toString() : title,
      href: pg5.wiki.titlebase + article.urlString()
    };
  });
  return [{
    kind: "links",
    heading: popupString3(heading),
    links,
    suffix: more ? popupString3(" and more") : void 0
  }];
};
var getTimeOffset = () => {
  const tz = mw.user.options.get("timecorrection");
  if (tz && tz.includes("|")) {
    return Number.parseInt(tz.split("|")[1], 10);
  }
  return 0;
};
var getTimeZone = () => {
  if (!pg5.user.timeZone) {
    const tz = mw.user.options.get("timecorrection");
    pg5.user.timeZone = "UTC";
    if (tz) {
      const tzComponents = tz.split("|");
      if (tzComponents.length === 3 && tzComponents[0] === "ZoneInfo") {
        [, , pg5.user.timeZone] = tzComponents;
      } else {
        errlog(`Unexpected timezone information: ${tz}`);
      }
    }
  }
  return pg5.user.timeZone;
};
var useTimeOffset = () => {
  const tz = mw.user.options.get("timecorrection");
  if (tz && !tz.includes("ZoneInfo|")) {
    return true;
  }
  return false;
};
var getLocales = () => {
  if (!pg5.user.locales) {
    var _document$querySelect;
    let userLanguage = (_document$querySelect = document.querySelector("html").getAttribute("lang")) !== null && _document$querySelect !== void 0 ? _document$querySelect : "";
    if (getValueOf3("popupLocale")) {
      userLanguage = getValueOf3("popupLocale");
    } else if (userLanguage === "en") {
      userLanguage = getMWDateFormat() === "mdy" ? "en-US" : "en-GB";
    }
    pg5.user.locales = Intl.DateTimeFormat.supportedLocalesOf([userLanguage, navigator.language]);
  }
  return pg5.user.locales;
};
var getMWDateFormat = () => {
  return mw.user.options.get("date");
};
var makeLink = (label, href) => {
  return {
    label,
    href
  };
};
var editPreviewTable = (article, h2, reallyContribs) => {
  var _h2$;
  const rows = [];
  let day;
  let curart = article;
  let page;
  const firstRevid = (_h2$ = h2[0]) === null || _h2$ === void 0 ? void 0 : _h2$.revid;
  for (const [i, element] of h2.entries()) {
    if (reallyContribs) {
      page = element.title;
      curart = new import_ext_gadget5.runtime.Title(page);
    }
    const minor = Boolean(element.minor);
    const editDate = new Date(element.timestamp);
    const thisDay = formatDateTime(editDate, "date");
    const thisTime = formatDateTime(editDate, "time");
    if (thisDay !== day) {
      day = thisDay;
      rows.push({
        type: "day",
        label: thisDay
      });
    }
    let col1;
    if (reallyContribs) {
      const revTitle = new import_ext_gadget5.runtime.Title(element.title);
      col1 = [makeLink(popupString3("diff"), `${pg5.wiki.titlebase}${revTitle.urlString()}&diff=prev&oldid=${element.revid}`), makeLink(popupString3("hist"), `${pg5.wiki.titlebase}${revTitle.urlString()}&action=history`)];
    } else {
      col1 = [makeLink(popupString3("cur"), `${pg5.wiki.titlebase}${new import_ext_gadget5.runtime.Title(curart).urlString()}&diff=${String(firstRevid)}&oldid=${element.revid}`), makeLink(popupString3("last"), `${pg5.wiki.titlebase}${new import_ext_gadget5.runtime.Title(curart).urlString()}&diff=prev&oldid=${element.revid}`)];
    }
    const timeLink = makeLink(thisTime, `${pg5.wiki.titlebase}${new import_ext_gadget5.runtime.Title(curart).urlString()}&oldid=${element.revid}`);
    let editorLink;
    if (reallyContribs) {
      editorLink = makeLink(page !== null && page !== void 0 ? page : "", pg5.wiki.titlebase + curart.urlString());
    } else {
      const {
        user
      } = element;
      if (element.userhidden) {
        editorLink = makeLink(popupString3("revdel"), String(getValueOf3("popupRevDelUrl")));
      } else if (pg5.re.ipUser.test(user !== null && user !== void 0 ? user : "")) {
        editorLink = makeLink(user !== null && user !== void 0 ? user : "", `${pg5.wiki.titlebase + mw.config.get("wgFormattedNamespaces")[pg5.nsSpecialId]}:Contributions&target=${new import_ext_gadget5.runtime.Title(user).urlString()}`);
      } else {
        editorLink = makeLink(user !== null && user !== void 0 ? user : "", `${pg5.wiki.titlebase + mw.config.get("wgFormattedNamespaces")[pg5.nsUserId]}:${new import_ext_gadget5.runtime.Title(user).urlString()}`);
      }
    }
    let htmlComment = "";
    const c = element.comment || element.content;
    if (c) {
      htmlComment = new Previewmaker(c, new import_ext_gadget5.runtime.Title(curart).toUrl()).editSummaryPreview();
    } else if (element.commenthidden) {
      htmlComment = pg5.escapeQuotesHTML(popupString3("revdel"));
    }
    rows.push({
      type: "edit",
      index: i,
      col1,
      time: timeLink,
      editor: editorLink,
      minorCol3: Boolean(reallyContribs && minor),
      minorCol4: Boolean(!reallyContribs && minor),
      htmlComment
    });
  }
  return rows;
};
var adjustDate = (date, offset) => new Date(+date + offset * 60 * 1e3);
var convertTimeZone = (date, timeZone) => new Date(date.toLocaleString("en-US", {
  timeZone
}));
var pad2 = (value) => String(value).padStart(2, "0");
var formatIso = (date, utc) => {
  const year = utc ? date.getUTCFullYear() : date.getFullYear();
  const month = (utc ? date.getUTCMonth() : date.getMonth()) + 1;
  const day = utc ? date.getUTCDate() : date.getDate();
  const hours = utc ? date.getUTCHours() : date.getHours();
  const minutes = utc ? date.getUTCMinutes() : date.getMinutes();
  const seconds = utc ? date.getUTCSeconds() : date.getSeconds();
  return [`${year}-${pad2(month)}-${pad2(day)}`, `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`];
};
var formatDateTime = (date, part) => {
  if (Number.isNaN(date.getTime())) {
    throw new RangeError("Invalid preview timestamp");
  }
  const offsetMode = useTimeOffset();
  let iso;
  if (offsetMode) {
    iso = formatIso(adjustDate(date, getTimeOffset()), true);
  } else if (getMWDateFormat() === "ISO 8601") {
    iso = formatIso(convertTimeZone(date, getTimeZone()), false);
  }
  if (iso) {
    if (part === "date") {
      return iso[0];
    }
    if (part === "time") {
      return iso[1];
    }
    return `${iso[0]}${offsetMode ? " " : "T"}${iso[1]}`;
  }
  const optionKey = {
    date: "popupDateFormatterOptions",
    time: "popupTimeFormatterOptions",
    datetime: "popupDateTimeFormatterOptions"
  }[part];
  const options = getValueOf3(optionKey);
  options.timeZone = getTimeZone();
  const locales = getLocales();
  if (part === "date") {
    return date.toLocaleDateString(locales, options);
  }
  if (part === "time") {
    return date.toLocaleTimeString(locales, options);
  }
  return date.toLocaleString(locales, options);
};
var localGroups = (user) => {
  var _user$groups$filter, _user$groups;
  return (_user$groups$filter = user === null || user === void 0 || (_user$groups = user.groups) === null || _user$groups === void 0 ? void 0 : _user$groups.filter((group) => !["*", "user", "autoconfirmed"].includes(group))) !== null && _user$groups$filter !== void 0 ? _user$groups$filter : [];
};
var userGroupMessages = (query) => {
  var _query$users, _query$globaluserinfo, _query$globaluserinfo2;
  const groups = [...localGroups((_query$users = query.users) === null || _query$users === void 0 ? void 0 : _query$users[0]), ...(_query$globaluserinfo = (_query$globaluserinfo2 = query.globaluserinfo) === null || _query$globaluserinfo2 === void 0 ? void 0 : _query$globaluserinfo2.groups) !== null && _query$globaluserinfo !== void 0 ? _query$globaluserinfo : []];
  return groups.map((group) => `group-${group}-member`);
};
var showAPIPreview = (queryType, article, download, navpop, query, more) => {
  const {
    ui
  } = navpop;
  const page = Array.isArray(query.pages) ? query.pages[0] : query.pages && anyChild2(query.pages);
  if (page !== null && page !== void 0 && page.missing && page.imagerepository !== "shared") {
    ui.missing = true;
    if (queryType !== "imagepagepreview") {
      return;
    }
  }
  switch (queryType) {
    case "backlinks":
      ui.preview = linkList(query.backlinks, "whatLinksHere", "No backlinks found", more === null || more === void 0 ? void 0 : more.blcontinue, true);
      break;
    case "category":
      ui.postPreview = linkList(query.categorymembers, "Category members", "Empty category", more === null || more === void 0 ? void 0 : more.cmcontinue);
      break;
    case "imagepagepreview":
      if (!page) {
        throw new TypeError("Missing image page");
      }
      ui.preview = APIimagepagePreviewHTML(article, download, navpop, page);
      ui.postPreview = getValueOf3("popupImageLinks") && (!page.missing || query.imageusage) ? linkList(query.imageusage, "File links", "No image links found", more === null || more === void 0 ? void 0 : more.iucontinue) : null;
      break;
    case "imagelinks":
      ui.postPreview = linkList(query.imageusage, "File links", "No image links found", more === null || more === void 0 ? void 0 : more.iucontinue);
      break;
    case "userinfo":
      ui.userData = APIuserInfoPreviewHTML(query);
      break;
    case "history":
    case "contribs": {
      const contribs = queryType === "contribs";
      const edits = contribs ? query.usercontribs : page === null || page === void 0 ? void 0 : page.revisions;
      if (!Array.isArray(edits)) {
        throw new TypeError("Missing revisions");
      }
      ui.preview = edits.length ? [{
        kind: "history",
        rows: editPreviewTable(article, edits, contribs)
      }] : [{
        kind: "text",
        text: popupString3(contribs ? "No contributions" : "No revisions")
      }];
      break;
    }
    case "revision": {
      var _page$revisions;
      const revision = page === null || page === void 0 || (_page$revisions = page.revisions) === null || _page$revisions === void 0 ? void 0 : _page$revisions[0];
      const content = getRevisionContent(revision);
      if (!revision || content === null) {
        throw new TypeError("Missing revision content");
      }
      if (!content.trim()) {
        ui.preview = [{
          kind: "text",
          text: popupString3("Empty page")
        }];
        return;
      }
      download.data = content;
      download.lastModified = new Date(revision.timestamp);
      insertPreview(download);
      break;
    }
  }
};
pg5.fn.APIsharedImagePagePreviewHTML = (obj) => {
  log("APIsharedImagePagePreviewHTML");
  const popupid = obj.requestid;
  if (obj.query && obj.query.pages) {
    var _page$revisions2;
    const page = anyChild2(obj.query.pages);
    const first = page === null || page === void 0 || (_page$revisions2 = page.revisions) === null || _page$revisions2 === void 0 ? void 0 : _page$revisions2[0];
    const content = getRevisionContentModel(first) === "wikitext" ? getRevisionContent(first) : null;
    if (typeof content === "string" && pg5 && pg5.current && pg5.current.link && pg5.current.link.navpopup) {
      const currentPopup = pg5.current.link.navpopup;
      const p = new Previewmaker(content, currentPopup.article.toString(), currentPopup);
      p.makePreview();
      const state = getPopupStateById(popupid);
      if (state) {
        state.secondPreview = [{
          kind: "html",
          htmlContent: p.html
        }];
      }
    }
  }
};
var APIimagepagePreviewHTML = (article, download, navpop, page) => {
  var _page$revisions3;
  const revision = (_page$revisions3 = page.revisions) === null || _page$revisions3 === void 0 ? void 0 : _page$revisions3[0];
  const content = getRevisionContentModel(revision) === "wikitext" ? getRevisionContent(revision) : null;
  const blocks = [];
  let alt = "";
  try {
    var _navpop$parentAnchor$;
    alt = (_navpop$parentAnchor$ = navpop.parentAnchor.childNodes[0]) === null || _navpop$parentAnchor$ === void 0 ? void 0 : _navpop$parentAnchor$.alt;
  } catch {
  }
  if (alt) {
    blocks.push({
      kind: "alt",
      label: popupString3("Alt text:"),
      text: alt,
      hrBefore: true
    });
  }
  if (typeof content === "string") {
    const p = prepPreviewmaker(content, article, navpop);
    p.makePreview();
    if (p.html) {
      blocks.push({
        kind: "html",
        htmlContent: p.html,
        hrBefore: true
      });
    }
    if (getValueOf3("popupSummaryData")) {
      const info = getPageInfo(content, download);
      log(info);
      navpop.ui.htmlData = info;
    }
  }
  if (page.imagerepository === "shared") {
    const art = new import_ext_gadget5.runtime.Title(article);
    const encart = encodeURIComponent(`File:${art.stripNamespace()}`);
    const shared_url = `${pg5.wiki.apicommonsbase}?format=json&formatversion=2&callback=pg.fn.APIsharedImagePagePreviewHTML&requestid=${navpop.idNumber}&action=query&prop=revisions&rvprop=content&rvslots=main&titles=${encart}`;
    const descriptionLink = {
      label: popupString3("Description page"),
      href: `${pg5.wiki.commonsbase}?title=${encart}`
    };
    blocks.push({
      kind: "shared",
      label: popupString3("Shared image"),
      link: descriptionLink,
      hrBefore: true
    });
    mw.loader.load(shared_url);
  }
  return blocks;
};
var APIuserInfoPreviewHTML = (queryobj) => {
  var _queryobj$users, _queryobj$usercontrib;
  const entries = [];
  const pushEntry = (text, bold = false, italic = false) => {
    const entry = {
      text
    };
    if (bold) {
      entry.bold = true;
    }
    if (italic) {
      entry.italic = true;
    }
    entries.push(entry);
  };
  const user = (_queryobj$users = queryobj.users) === null || _queryobj$users === void 0 ? void 0 : _queryobj$users[0];
  if (user) {
    const {
      globaluserinfo
    } = queryobj;
    if (user.invalid || user.invalid === "") {
      pushEntry(popupString3("Invalid user"));
    } else if (user.missing || user.missing === "") {
      pushEntry(popupString3("Not a registered username"));
    }
    if (user.blockedby) {
      if (user.blockpartial) {
        pushEntry(popupString3("Has blocks"), true);
      } else {
        pushEntry(popupString3("BLOCKED"), true);
      }
    }
    if (globaluserinfo && ("locked" in globaluserinfo || "hidden" in globaluserinfo)) {
      let lockedSulAccountIsAttachedToThis = true;
      for (let i = 0; globaluserinfo.unattached && i < globaluserinfo.unattached.length; i++) {
        if (globaluserinfo.unattached[i].wiki === mw.config.get("wgDBname")) {
          lockedSulAccountIsAttachedToThis = false;
          break;
        }
      }
      if (lockedSulAccountIsAttachedToThis) {
        if ("locked" in globaluserinfo) {
          pushEntry(popupString3("LOCKED"), true, true);
        }
        if ("hidden" in globaluserinfo) {
          pushEntry(popupString3("HIDDEN"), true, true);
        }
      }
    }
    if (getValueOf3("popupShowGender") && user.gender) {
      switch (user.gender) {
        case "male":
          pushEntry(popupString3("he/him"));
          break;
        case "female":
          pushEntry(popupString3("she/her"));
          break;
      }
    }
    for (const groupName of localGroups(user)) {
      pushEntry(mw.message(`group-${groupName}-member`, user.gender).text());
    }
    for (const groupName of (_globaluserinfo$group = globaluserinfo === null || globaluserinfo === void 0 ? void 0 : globaluserinfo.groups) !== null && _globaluserinfo$group !== void 0 ? _globaluserinfo$group : []) {
      var _globaluserinfo$group;
      pushEntry(mw.message(`group-${groupName}-member`, user.gender).text(), false, true);
    }
    if (typeof user.editcount === "number") {
      entries.push({
        label: popupString3("Edit count"),
        text: user.editcount.toLocaleString(getLocales())
      });
    }
    if (user.registration) {
      entries.push({
        label: popupString3("Registration date"),
        text: formatDateTime(new Date(user.registration), "date")
      });
    }
  }
  const lastEdit = (_queryobj$usercontrib = queryobj.usercontribs) === null || _queryobj$usercontrib === void 0 ? void 0 : _queryobj$usercontrib[0];
  if (lastEdit) {
    entries.push({
      label: popupString3("lastContrib"),
      text: formatDateTime(new Date(lastEdit.timestamp), "date")
    });
  }
  if (queryobj.blocks) {
    pushEntry(popupString3("IP user"));
    for (const block of queryobj.blocks) {
      let rbstr = block.rangestart === block.rangeend ? "BLOCK" : "RANGEBLOCK";
      rbstr = Array.isArray(block.restrictions) ? `${rbstr}ED` : `Has ${rbstr.toLowerCase()}s`;
      pushEntry(popupString3(rbstr), true);
    }
  }
  if (!entries.length) {
    return [{
      kind: "text",
      text: popupString3("No user information"),
      hrBefore: true
    }];
  }
  return [{
    kind: "userinfo",
    entries,
    hrBefore: true
  }];
};
//! src/Navigation_popupsLazy/modules/diff.ts
var import_ext_gadget6 = require("ext.gadget.Navigation_popups");
var {
  entify
} = import_ext_gadget6.runtime;
var isPairedRow = (row) => typeof row === "object";
var delFmt = (x) => {
  if (x.length === 0) {
    return "";
  }
  return `<del class='popupDiff'>${x.join("")}</del>`;
};
var insFmt = (x) => {
  if (x.length === 0) {
    return "";
  }
  return `<ins class='popupDiff'>${x.join("")}</ins>`;
};
var countCrossings = (a, b, i, eject) => {
  const start = b[i];
  if (!isPairedRow(start)) {
    return -1;
  }
  let count = 0;
  for (const [j, element] of a.entries()) {
    if (!isPairedRow(element)) {
      continue;
    }
    if ((j - start.row) * (i - element.row) > 0) {
      if (eject) {
        return true;
      }
      count++;
    }
  }
  return count;
};
var shortenDiffString = function shortenDiffString2(str, context) {
  const re = /(<del[\S\s]*?<\/del>|<ins[\S\s]*?<\/ins>)/;
  const splitted = str.split(re);
  let ret = [""];
  for (let i = 0; i < splitted.length; i += 2) {
    if (splitted[i].length < 2 * context) {
      ret[ret.length - 1] += splitted[i];
      if (i + 1 < splitted.length) {
        ret[ret.length - 1] += splitted[i + 1];
      }
      continue;
    } else {
      if (i > 0) {
        ret[ret.length - 1] += splitted[i].slice(0, Math.max(0, context));
      }
      if (i + 1 < splitted.length) {
        ret.push(splitted[i].slice(Math.max(0, splitted[i].length - context)) + splitted[i + 1]);
      }
    }
  }
  while (ret.length > 0 && !ret[0]) {
    ret = ret.slice(1);
  }
  return ret;
};
var diffString = (o, n) => {
  let i;
  const oSplitted = o.split(/\b/);
  const nSplitted = n.split(/\b/);
  for (i = 0; i < oSplitted.length; ++i) {
    oSplitted[i] = entify(oSplitted[i]);
  }
  for (i = 0; i < nSplitted.length; ++i) {
    nSplitted[i] = entify(nSplitted[i]);
  }
  const out = diff(oSplitted, nSplitted);
  let str = "";
  let acc = [];
  let maxOutputPair = 0;
  for (i = 0; i < out.n.length; ++i) {
    const nrow = out.n[i];
    if (isPairedRow(nrow)) {
      if (maxOutputPair > nrow.row) {
        out.o[nrow.row] = out.o[nrow.row].text;
        out.n[i] = nrow.text;
      }
      if (maxOutputPair < nrow.row) {
        maxOutputPair = nrow.row;
      }
    }
  }
  for (i = 0; i < out.o.length && !isPairedRow(out.o[i]); ++i) {
    acc.push(out.o[i]);
  }
  str += delFmt(acc);
  acc = [];
  for (i = 0; i < out.n.length; ++i) {
    while (i < out.n.length && !isPairedRow(out.n[i])) {
      acc.push(out.n[i++]);
    }
    str += insFmt(acc);
    acc = [];
    if (i < out.n.length) {
      const nrow = out.n[i];
      str += nrow.text;
      let m = nrow.row + 1;
      while (m < out.o.length && !isPairedRow(out.o[m])) {
        acc.push(out.o[m++]);
      }
      str += delFmt(acc);
      acc = [];
    }
  }
  return str;
};
var jsReservedProperties = new RegExp("^(constructor|prototype|__((define|lookup)[GS]etter)__|eval|hasOwnProperty|propertyIsEnumerable|to(Source|String|LocaleString)|(un)?watch|valueOf)$");
var diffBugAlert = function diffBugAlert2(word) {
  if (!diffBugAlert2.list[word]) {
    diffBugAlert2.list[word] = 1;
    void mw.notify(`Bad word: ${word}

Please report this bug.`, {
      tag: "popups",
      type: "error"
    });
  }
};
diffBugAlert.list = {};
var makeDiffHashtable = (src) => {
  const ret = {};
  for (let i = 0; i < src.length; i++) {
    var _src$i, _ret$_src$i;
    const key = src[i];
    if (jsReservedProperties.test(key)) {
      src[i] = `${key}<!-- -->`;
    }
    (_ret$_src$i = ret[_src$i = src[i]]) !== null && _ret$_src$i !== void 0 ? _ret$_src$i : ret[_src$i] = [];
    try {
      ret[src[i]].push(i);
    } catch {
      diffBugAlert(src[i]);
    }
  }
  return ret;
};
var diff = (o, n) => {
  const ns = makeDiffHashtable(n);
  const os = makeDiffHashtable(o);
  let i;
  for (const [i2, nsi] of Object.entries(ns)) {
    const osi = os[i2];
    if (nsi.length === 1 && osi && osi.length === 1) {
      n[nsi[0]] = {
        text: n[nsi[0]],
        row: osi[0],
        paired: true
      };
      o[osi[0]] = {
        text: o[osi[0]],
        row: nsi[0],
        paired: true
      };
    }
  }
  for (i = 0; i < n.length - 1; i++) {
    const current = n[i];
    if (!isPairedRow(current)) {
      continue;
    }
    const next = n[i + 1];
    const partner = o[current.row + 1];
    if (!isPairedRow(next) && current.row + 1 < o.length && !isPairedRow(partner) && next !== void 0 && next === partner) {
      n[i + 1] = {
        text: next,
        row: current.row + 1,
        paired: true
      };
      o[current.row + 1] = {
        text: partner,
        row: i + 1,
        paired: true
      };
    }
  }
  for (i = n.length - 1; i > 0; i--) {
    const current = n[i];
    if (!isPairedRow(current)) {
      continue;
    }
    const prev = n[i - 1];
    const partner = o[current.row - 1];
    if (!isPairedRow(prev) && current.row > 0 && !isPairedRow(partner) && prev !== void 0 && prev === partner) {
      n[i - 1] = {
        text: prev,
        row: current.row - 1,
        paired: true
      };
      o[current.row - 1] = {
        text: partner,
        row: i - 1,
        paired: true
      };
    }
  }
  return {
    o,
    n
  };
};
//! src/Navigation_popupsLazy/modules/diffpreview.ts
var import_ext_gadget7 = require("ext.gadget.Navigation_popups");
var {
  completedNavpopTask: completedNavpopTask2,
  generalLink,
  getJsObj: getJsObj3,
  getMwApi: getMwApi2,
  getPageWithCaching: getPageWithCaching2,
  getRevisionContent: getRevisionContent2,
  getValueOf: getValueOf4,
  pendingNavpopTask: pendingNavpopTask2,
  pg: pg6,
  popupString: popupString4,
  tprintf: tprintf2
} = import_ext_gadget7.runtime;
var loadDiff = (article, oldid, diff2, navpop) => {
  navpop.diffData = {
    oldRev: {},
    newRev: {}
  };
  const api = getMwApi2();
  const params = {
    action: "compare",
    prop: ["ids", "title"],
    smaxage: 600,
    maxage: 600
  };
  if (article.title) {
    params.fromtitle = article.title;
  }
  switch (diff2) {
    case "cur":
      switch (oldid) {
        case null:
        case "":
        case "prev":
          params.torelative = "prev";
          break;
        default:
          params.fromrev = oldid;
          params.torelative = "cur";
          break;
      }
      break;
    case "prev":
      if (oldid) {
        params.fromrev = oldid;
      }
      params.torelative = "prev";
      break;
    case "next":
      params.fromrev = oldid || 0;
      params.torelative = "next";
      break;
    default:
      params.fromrev = oldid || 0;
      params.torev = diff2 || 0;
      break;
  }
  pendingNavpopTask2(navpop);
  api.get(params).then((data) => {
    const {
      compare
    } = data;
    if (!(compare !== null && compare !== void 0 && compare.fromrevid) || !compare.torevid) {
      navpop.previewFailed();
      return;
    }
    navpop.diffData.oldRev.revid = compare.fromrevid;
    navpop.diffData.newRev.revid = compare.torevid;
    addReviewLink(navpop);
    const go = () => {
      let url = `${pg6.wiki.apiwikibase}?format=json&formatversion=2&action=query&`;
      url += `revids=${compare.fromrevid}|${compare.torevid}`;
      url += "&prop=revisions&rvprop=ids|timestamp|content&rvslots=main";
      try {
        getPageWithCaching2(url, doneDiff, navpop);
      } catch {
        navpop.previewFailed();
      }
      return true;
    };
    if (navpop.visible || !getValueOf4("popupLazyDownloads")) {
      go();
    } else {
      navpop.addHook(go, "unhide", "before", "DOWNLOAD_DIFFS");
    }
  }).fail(() => navpop.previewFailed());
};
var addReviewLink = (navpop) => {
  if (!pg6.user.canReview) {
    return;
  }
  if (navpop.diffData.newRev.revid <= navpop.diffData.oldRev.revid) {
    return;
  }
  const params = {
    action: "query",
    format: "json",
    formatversion: "2",
    prop: ["info", "flagged"],
    revids: navpop.diffData.oldRev.revid
  };
  getMwApi2().get(params).then((data) => {
    const {
      pages
    } = data.query;
    const stable_revid = pages[0].flagged && pages[0].flagged.stable_revid || 0;
    if (stable_revid === navpop.diffData.oldRev.revid) {
      const action = () => {
        const params2 = {
          action: "review",
          comment: tprintf2("defaultpopupReviewedSummary", [navpop.diffData.oldRev.revid, navpop.diffData.newRev.revid]),
          revid: navpop.diffData.newRev.revid
        };
        getMwApi2().postWithToken("csrf", params2).done(() => {
          navpop.ui.miscTools = navpop.ui.miscTools.filter((tool) => {
            return tool.action !== action;
          });
        }).fail(() => {
          void mw.notify(popupString4("Could not marked this edit as patrolled"), {
            tag: "popups",
            type: "error"
          });
        });
      };
      navpop.ui.miscTools = [...navpop.ui.miscTools, {
        label: popupString4("mark patrolled"),
        title: popupString4("markpatrolledHint"),
        action
      }];
    }
  });
};
var doneDiff = (download) => {
  if (!download.owner || !download.owner.diffData) {
    return;
  }
  const navpop = download.owner;
  try {
    var _download$data2;
    const {
      query,
      error
    } = getJsObj3((_download$data2 = download.data) !== null && _download$data2 !== void 0 ? _download$data2 : "");
    if (error || !Array.isArray(query === null || query === void 0 ? void 0 : query.pages)) {
      navpop.previewFailed();
      return;
    }
    const {
      oldRev,
      newRev
    } = navpop.diffData;
    for (const page of query.pages) {
      for (const revision of (_page$revisions4 = page.revisions) !== null && _page$revisions4 !== void 0 ? _page$revisions4 : []) {
        var _page$revisions4;
        if (revision.revid === oldRev.revid) {
          oldRev.revision = revision;
        }
        if (revision.revid === newRev.revid) {
          newRev.revision = revision;
        }
      }
    }
    if (insertDiff(navpop) && !navpop.ui.failed) {
      completedNavpopTask2(navpop);
    }
  } catch {
    navpop.previewFailed();
  }
};
var rmBoringLines = (a, b, context) => {
  if (context === void 0) {
    context = 2;
  }
  const aa = [];
  const aaa = [];
  const bb = [];
  const bbb = [];
  let i;
  let j;
  for (i = 0; i < a.length; ++i) {
    const row = a[i];
    if (!isPairedRow(row) || !row.paired) {
      aa[i] = 1;
    } else if (countCrossings(b, a, i, true)) {
      aa[i] = 1;
      bb[row.row] = 1;
    }
  }
  for (i = 0; i < b.length; ++i) {
    if (bb[i] === 1) {
      continue;
    }
    const brow = b[i];
    if (!isPairedRow(brow) || !brow.paired) {
      bb[i] = 1;
    }
  }
  for (i = 0; i < b.length; ++i) {
    if (bb[i] === 1) {
      for (j = Math.max(0, i - context); j < Math.min(b.length, i + context); ++j) {
        if (!bb[j]) {
          bb[j] = 1;
          const bRow = b[j];
          if (isPairedRow(bRow)) {
            aa[bRow.row] = 0.5;
          }
        }
      }
    }
  }
  for (i = 0; i < a.length; ++i) {
    if (aa[i] === 1) {
      for (j = Math.max(0, i - context); j < Math.min(a.length, i + context); ++j) {
        if (!aa[j]) {
          aa[j] = 1;
          const aRow = a[j];
          if (isPairedRow(aRow)) {
            bb[aRow.row] = 0.5;
          }
        }
      }
    }
  }
  for (i = 0; i < bb.length; ++i) {
    if (bb[i] > 0) {
      const bRow = b[i];
      if (isPairedRow(bRow)) {
        bbb.push(bRow.text);
      } else {
        bbb.push(bRow);
      }
    }
  }
  for (i = 0; i < aa.length; ++i) {
    if (aa[i] > 0) {
      const aRow = a[i];
      if (isPairedRow(aRow)) {
        aaa.push(aRow.text);
      } else {
        aaa.push(aRow);
      }
    }
  }
  return {
    a: aaa,
    b: bbb
  };
};
var stripOuterCommonLines = (a, b, context) => {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) {
    ++i;
  }
  let j = a.length - 1;
  let k = b.length - 1;
  while (j >= 0 && k >= 0 && a[j] === b[k]) {
    --j;
    --k;
  }
  return {
    a: a.slice(Math.max(0, i - 1 - context), Math.min(a.length + 1, j + context + 1)),
    b: b.slice(Math.max(0, i - 1 - context), Math.min(b.length + 1, k + context + 1))
  };
};
var insertDiff = (navpop) => {
  const oldContent = getRevisionContent2(navpop.diffData.oldRev.revision);
  const newContent = getRevisionContent2(navpop.diffData.newRev.revision);
  if (oldContent === null || newContent === null) {
    navpop.previewFailed();
    return false;
  }
  let oldlines = oldContent.split("\n");
  let newlines = newContent.split("\n");
  let inner = stripOuterCommonLines(oldlines, newlines, getValueOf4("popupDiffContextLines"));
  oldlines = inner.a;
  newlines = inner.b;
  let truncated = false;
  getValueOf4("popupDiffMaxLines");
  if (oldlines.length > pg6.option.popupDiffMaxLines || newlines.length > pg6.option.popupDiffMaxLines) {
    truncated = true;
    inner = stripOuterCommonLines(oldlines.slice(0, pg6.option.popupDiffMaxLines), newlines.slice(0, pg6.option.popupDiffMaxLines), pg6.option.popupDiffContextLines);
    oldlines = inner.a;
    newlines = inner.b;
  }
  const lineDiff = diff(oldlines, newlines);
  const lines2 = rmBoringLines(lineDiff.o, lineDiff.n);
  const oldlines2 = lines2.a;
  const newlines2 = lines2.b;
  const dates = getValueOf4("popupDiffDates") ? diffDatesTable(navpop) : [];
  const htmlChunks = shortenDiffString(diffString(oldlines2.join("\n"), newlines2.join("\n")), getValueOf4("popupDiffContextCharacters")).map((chunk) => {
    return chunk.split("\n").join("<br>");
  });
  navpop.ui.preview = [{
    kind: "diff",
    dates,
    htmlChunks,
    truncated,
    truncatedText: popupString4("Diff truncated for performance reasons")
  }];
  return true;
};
var diffDatesTable = (navpop) => {
  return [diffDatesTableRow(navpop.diffData.newRev.revision, tprintf2("New revision")), diffDatesTableRow(navpop.diffData.oldRev.revision, tprintf2("Old revision"))];
};
var diffDatesTableRow = (revision, label) => {
  return {
    label: generalLink({
      url: `${mw.config.get("wgScript")}?oldid=${revision.revid}`,
      text: `${label} #${revision.revid}`,
      title: label
    }),
    date: formatDateTime(new Date(revision.timestamp), "datetime")
  };
};
//! src/Navigation_popupsLazy/Navigation_popupsLazy.ts
setupLivePreview();

})();

/* </nowiki> */

