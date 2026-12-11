/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * _addText: '{{Gadget Header|license=GPL-3.0-or-later}}'
 *
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/i18n}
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

// dist/i18n/i18n.js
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
//! src/i18n/i18n.ts
var i18n_exports = {};
__export(i18n_exports, {
  content: () => content,
  localize: () => localize,
  vary: () => vary,
  wgUCS: () => wgUCS,
  wgULS: () => wgULS,
  wgUVS: () => wgUVS
});
module.exports = __toCommonJS(i18n_exports);
//! src/i18n/modules/util/isValidKey.ts
var isValidKey = (object, key) => {
  return Object.hasOwn(object, key);
};
//! src/i18n/options.json
var defaultLanguageCode = "en";
var fallbackGroups = {
  hans: ["zh-hans", "zh-cn", "zh-sg", "zh-my"],
  hant: ["zh-hant", "zh-tw", "zh-hk", "zh-mo"]
};
//! src/i18n/modules/util/generateFallbackTable.ts
var HANT_REGION_PEER = {
  "zh-hk": "zh-mo",
  "zh-mo": "zh-hk"
};
var ZH_ORDER = ["zh-hans", "zh-hant", "zh-cn", "zh-tw", "zh-hk", "zh-sg", "zh-mo", "zh-my"];
var generateFallbackTable = () => {
  const {
    hans,
    hant
  } = fallbackGroups;
  const table = {
    zh: ["zh", ...ZH_ORDER]
  };
  for (const [group, otherGroup] of [[hans, hant], [hant, hans]]) {
    const primary = group[0];
    for (const locale of group) {
      const peer = HANT_REGION_PEER[locale];
      const sameScript = peer && group.includes(peer) ? [locale, primary, peer, ...group.filter((name) => name !== locale && name !== peer && name !== primary)] : [locale, ...group.filter((name) => name !== locale)];
      table[locale] = [...sameScript, "zh", ...otherGroup];
    }
  }
  return table;
};
var fallbackTable = generateFallbackTable();
//! src/i18n/modules/util/resolveLocaleChain.ts
var splitLanguageCode = (languageCode) => {
  return languageCode.split("-").map((value) => value.toLowerCase());
};
var generateBrowserFallback = ({
  documentLanguage = document.documentElement.lang,
  navigatorLanguage = navigator.language
} = {}) => {
  const documentLanguageSplitArray = splitLanguageCode(documentLanguage);
  const navigatorLanguageSplitArray = splitLanguageCode(navigatorLanguage);
  let languageCode = defaultLanguageCode;
  for (const languageCodeSplitArray of [documentLanguageSplitArray, navigatorLanguageSplitArray]) {
    switch (languageCodeSplitArray.length) {
      case 2:
        languageCode = `${languageCodeSplitArray[0]}-${languageCodeSplitArray[1]}`;
        break;
      case 3:
        languageCode = `${languageCodeSplitArray[0]}-${languageCodeSplitArray[2]}`;
        break;
      default:
        languageCode = languageCodeSplitArray[0];
        break;
    }
    if (isValidKey(fallbackTable, languageCode)) {
      break;
    }
  }
  return [.../* @__PURE__ */ new Set([languageCode, defaultLanguageCode])];
};
var resolveLocaleChain = (locale, environment = {}) => {
  const browserFallback = generateBrowserFallback(environment);
  let tableFallback = browserFallback;
  for (const key of [locale, ...browserFallback]) {
    if (isValidKey(fallbackTable, key)) {
      tableFallback = fallbackTable[key];
      break;
    }
  }
  return [.../* @__PURE__ */ new Set([locale, ...tableFallback, ...browserFallback])];
};
//! src/i18n/modules/initI18nMethods.ts
var initI18nMethods = () => {
  const fallbackLists = /* @__PURE__ */ new Map();
  const getFallbackList = (locale) => {
    const cachedFallbackList = fallbackLists.get(locale);
    if (cachedFallbackList) {
      return cachedFallbackList;
    }
    const resolvedFallbackList = resolveLocaleChain(locale);
    fallbackLists.set(locale, resolvedFallbackList);
    return resolvedFallbackList;
  };
  const elect = (candidates, locale) => {
    for (const key of getFallbackList(locale)) {
      if (isValidKey(candidates, key)) {
        return candidates[key];
      }
    }
    return "";
  };
  const {
    wgContentLanguage,
    wgUserLanguage,
    wgUserVariant
  } = mw.config.get();
  const i18nMethods2 = {
    content: (candidates) => {
      return elect(candidates, wgContentLanguage);
    },
    localize: (candidates) => {
      return elect(candidates, wgUserLanguage);
    },
    vary: (candidates) => {
      return elect(candidates, wgUserVariant !== null && wgUserVariant !== void 0 ? wgUserVariant : wgContentLanguage);
    }
  };
  return i18nMethods2;
};
//! src/i18n/modules/initShims.ts
var toCandidates = (candidates) => {
  var _ref, _ref2, _ref3, _ref4, _ref5, _ref6, _ref7, _ref8, _ref9, _ref0, _ref1, _ref10, _ref11, _ref12;
  const [rawHans, rawHant, rawCn, rawTw, rawHk, rawSg, rawZh, rawMo, rawMy, rawEn] = candidates;
  const zh = String((_ref = (_ref2 = (_ref3 = (_ref4 = (_ref5 = (_ref6 = (_ref7 = (_ref8 = rawZh !== null && rawZh !== void 0 ? rawZh : rawHans) !== null && _ref8 !== void 0 ? _ref8 : rawHant) !== null && _ref7 !== void 0 ? _ref7 : rawCn) !== null && _ref6 !== void 0 ? _ref6 : rawTw) !== null && _ref5 !== void 0 ? _ref5 : rawHk) !== null && _ref4 !== void 0 ? _ref4 : rawSg) !== null && _ref3 !== void 0 ? _ref3 : rawMo) !== null && _ref2 !== void 0 ? _ref2 : rawMy) !== null && _ref !== void 0 ? _ref : rawEn);
  const hans = String((_ref9 = (_ref0 = (_ref1 = rawHans !== null && rawHans !== void 0 ? rawHans : rawCn) !== null && _ref1 !== void 0 ? _ref1 : rawSg) !== null && _ref0 !== void 0 ? _ref0 : rawMy) !== null && _ref9 !== void 0 ? _ref9 : zh);
  const hant = String((_ref10 = (_ref11 = (_ref12 = rawHant !== null && rawHant !== void 0 ? rawHant : rawTw) !== null && _ref12 !== void 0 ? _ref12 : rawHk) !== null && _ref11 !== void 0 ? _ref11 : rawMo) !== null && _ref10 !== void 0 ? _ref10 : zh);
  const cn = String(rawCn !== null && rawCn !== void 0 ? rawCn : hans);
  const sg = String(rawSg !== null && rawSg !== void 0 ? rawSg : hans);
  const tw = String(rawTw !== null && rawTw !== void 0 ? rawTw : hant);
  const hk = String(rawHk !== null && rawHk !== void 0 ? rawHk : hant);
  const mo = String(rawMo !== null && rawMo !== void 0 ? rawMo : hant);
  const my = String(rawMy !== null && rawMy !== void 0 ? rawMy : hant);
  const en = String(rawEn !== null && rawEn !== void 0 ? rawEn : zh);
  return {
    en,
    zh,
    "zh-hans": hans,
    "zh-hant": hant,
    "zh-cn": cn,
    "zh-tw": tw,
    "zh-hk": hk,
    "zh-sg": sg,
    "zh-mo": mo,
    "zh-my": my
  };
};
var initShims = (i18nMethods2) => {
  const createShim = (method) => (...candidates) => {
    return i18nMethods2[method](toCandidates(candidates));
  };
  const wgUCS2 = createShim("content");
  const wgULS2 = createShim("localize");
  const wgUVS2 = createShim("vary");
  mw.log.deprecate(window, "wgUCS", wgUCS2, "Please use content() instead.", "window.wgUCS");
  mw.log.deprecate(window, "wgULS", wgULS2, "Please use localize() instead.", "window.wgULS");
  mw.log.deprecate(window, "wgUVS", wgUVS2, "Please use vary() instead.", "window.wgUVS");
  return {
    wgUCS: wgUCS2,
    wgULS: wgULS2,
    wgUVS: wgUVS2
  };
};
//! src/i18n/i18n.ts
var i18nMethods = initI18nMethods();
var i18nShimMethods = initShims(i18nMethods);
var {
  content,
  localize,
  vary,
  wgUCS,
  wgULS,
  wgUVS
} = {
  ...i18nMethods,
  ...i18nShimMethods
};

})();

/* </nowiki> */

