/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * _addText: '{{Gadget Header|license=GPL-3.0-or-later}}'
 *
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/Util}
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

// dist/Util/Util.js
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
//! src/Util/Util.ts
var Util_exports = {};
__export(Util_exports, {
  MwUri: () => MwUri,
  addEventListenerWithRemover: () => addEventListenerWithRemover,
  changeOpacityWhenMouseEnterOrLeave: () => changeOpacityWhenMouseEnterOrLeave,
  checkA11yConfirmKey: () => checkA11yConfirmKey,
  checkDependencies: () => checkDependencies,
  delay: () => delay,
  findVariants: () => findVariants,
  generateArray: () => generateArray,
  generateSvgDataUrl: () => generateSvgDataUrl,
  getBody: () => getBody,
  getHeadingEditSection: () => getHeadingEditSection,
  getHeadingId: () => getHeadingId,
  getLegacyParserParams: () => getLegacyParserParams,
  getNearestPrecedingHeading: () => getNearestPrecedingHeading,
  getWpSummaryContent: () => getWpSummaryContent,
  getWpTextbox1Content: () => getWpTextbox1Content,
  initMwApi: () => initMwApi,
  isValidKey: () => isValidKey,
  queryGlobalUserGroups: () => queryGlobalUserGroups,
  queryUserGroups: () => queryUserGroups,
  scrollTop: () => scrollTop,
  setWpSummaryContent: () => setWpSummaryContent,
  setWpTextbox1Content: () => setWpTextbox1Content,
  uniqueArray: () => uniqueArray,
  unwrapSections: () => unwrapSections,
  userIsInGroup: () => userIsInGroup
});
module.exports = __toCommonJS(Util_exports);
//! src/Util/modules/addEventListenerWithRemover.ts
var addEventListenerWithRemover = ({
  target,
  type,
  listener,
  options = {}
}) => {
  target.addEventListener(type, listener, options);
  return {
    remove: () => {
      target.removeEventListener(type, listener, options);
    }
  };
};
//! src/Util/modules/changeOpacityWhenMouseEnterOrLeave.ts
var changeOpacityWhenMouseEnterOrLeave = (event, opacity = 0.7) => {
  event.currentTarget.style.opacity = event.type === "mouseenter" ? "1" : opacity.toString();
};
//! src/Util/modules/checkA11yConfirmKey.ts
var checkA11yConfirmKey = (event) => {
  if (["click", "keydown"].includes(event.type)) {
    if (event.type === "keydown") {
      return ["Enter", " "].includes(event.key);
    }
    return true;
  }
  return false;
};
//! src/Util/modules/generateArray.ts
function generateArray(...args) {
  return args.flatMap((arg) => {
    if (Array.isArray(arg)) {
      return arg;
    }
    if (arg instanceof NodeList) {
      return [...arg];
    }
    return [arg];
  });
}
//! src/Util/modules/initMwApi.ts
function initMwApi(userAgent, apiUri) {
  void mw.loader.using("mediawiki.api");
  const apiOptions = {
    ajax: {
      headers: {
        "Api-User-Agent": userAgent ? `YsArchives/1.1 (${userAgent})` : "YsArchives/1.1"
      }
    }
  };
  if (apiUri) {
    return new mw.ForeignApi(apiUri, apiOptions);
  }
  return new mw.Api(apiOptions);
}
//! src/Util/modules/uniqueArray.ts
var uniqueArray = function uniqueArray2(args) {
  /**!
   * SPDX-License-Identifier: CC-BY-SA-4.0
   *
   * @source {@link https://stackoverflow.com/questions/9229645/remove-duplicate-values-from-js-array/922982}
   * @license CC-BY-SA-4.0
   */
  const result = [];
  for (const item of args) {
    if (!result.includes(item)) {
      result[result.length] = item;
    }
  }
  return result;
};
//! src/Util/modules/checkDependencies.ts
async function checkDependencies(gadgetNames, option) {
  const api = initMwApi("Util-CheckDependencies");
  const gadgets = uniqueArray(generateArray(gadgetNames));
  option || (option = 1);
  for (const gadget of gadgets) {
    if (option === "0" && mw.user.options.get(`gadget-${gadget}`) === "1" || option === "1" && mw.user.options.get(`gadget-${gadget}`) === "0") {
      await api.postWithEditToken({
        action: "options",
        change: `gadget-${gadget}=${option}`
      });
      await mw.loader.using(`ext.gadget.${gadget}`);
    }
  }
}
//! src/Util/modules/delay.ts
var delay = (ms) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};
//! src/Util/modules/findVariants.ts
async function findVariants(text) {
  const api = initMwApi("Util-FindVariants");
  const VARIANTS = ["zh-hans", "zh-hant", "zh-cn", "zh-hk", "zh-mo", "zh-sg", "zh-my", "zh-tw"];
  const allVariants = [];
  const params = {
    action: "parse",
    contentmodel: "wikitext",
    format: "json",
    formatversion: "2",
    prop: ["displaytitle"],
    title: "temp",
    text
  };
  for (const variant of VARIANTS) {
    var _response$query;
    params.uselang = variant;
    params["variant"] = variant;
    const response = await api.post(params);
    const displaytitle = response === null || response === void 0 || (_response$query = response["query"]) === null || _response$query === void 0 ? void 0 : _response$query.displaytitle;
    const variantElement = document.createElement("variant");
    variantElement.innerHTML = displaytitle;
    if (variantElement.textContent) {
      allVariants[allVariants.length] = variantElement.textContent;
    }
  }
  return uniqueArray(allVariants);
}
//! src/Util/modules/generateSvgDataUrl.ts
var generateSvgDataUrl = (svg) => {
  /**!
   * SPDX-License-Identifier: MIT
   *
   * @source svg-to-data-uri.js {@link https://github.com/heyallan/svg-to-data-uri/}
   * @author Allan Moreno
   * @license MIT {@link https://github.com/heyallan/svg-to-data-uri/blob/master/LICENSE}
   *
   * Permission is hereby granted, free of charge, to any person obtaining a copy
   * of this software and associated documentation files (the "Software"), to deal
   * in the Software without restriction, including without limitation the rights
   * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
   * copies of the Software, and to permit persons to whom the Software is
   * furnished to do so, subject to the following conditions:
   *
   * The above copyright notice and this permission notice shall be included in all
   * copies or substantial portions of the Software.
   *
   * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
   * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
   * SOFTWARE.
   */
  svg = svg.trim();
  svg = svg.slice(svg.indexOf("<svg"));
  if (!svg.startsWith("<svg") || !svg.endsWith("svg>")) {
    return "";
  }
  if (!svg.includes("http://www.w3.org/2000/svg")) {
    svg = svg.replace(/<svg/g, "<svg xmlns='http://www.w3.org/2000/svg'");
  }
  svg = svg.replace(/<!--.{1,}-->/g, "");
  svg = svg.replace(/version=["'](.{0,}?)["'](?=[\s>])/g, "");
  svg = svg.replace(/"'(.{1,})'"/g, "'$1'");
  svg = svg.replace(/"/g, "'");
  svg = svg.replace(/>\s{1,}</g, "><");
  svg = svg.replace(/\s{2,}/g, " ");
  svg = svg.trim();
  if (!svg.startsWith("<svg") || !svg.endsWith("svg>")) {
    return "";
  }
  svg = svg.replace(/&/g, "&amp;");
  svg = svg.replace(/[%#<>?[\\\]^`{|}]/g, encodeURIComponent);
  svg = `data:image/svg+xml,${svg}`;
  return svg;
};
//! src/Util/modules/getBody.ts
var getBody = () => {
  return $.ready.then(() => {
    const $body = $("body");
    return $body;
  });
};
//! src/Util/modules/sectionHeading.ts
var HEADINGS = "h1, h2, h3, h4, h5, h6";
var getHeadingId = (heading) => {
  var _heading$querySelecto;
  return heading.id || ((_heading$querySelecto = heading.querySelector(".mw-headline")) === null || _heading$querySelecto === void 0 ? void 0 : _heading$querySelecto.id) || "";
};
var getHeadingEditSection = (heading) => {
  var _heading$closest, _wrapper$querySelecto;
  const own = heading.querySelector(".mw-editsection");
  if (own) {
    return own;
  }
  const wrapper = (_heading$closest = heading.closest(".mw-heading")) !== null && _heading$closest !== void 0 ? _heading$closest : heading.parentElement;
  return (_wrapper$querySelecto = wrapper === null || wrapper === void 0 ? void 0 : wrapper.querySelector(":scope > .mw-editsection")) !== null && _wrapper$querySelecto !== void 0 ? _wrapper$querySelecto : null;
};
var getNearestPrecedingHeading = (element) => {
  for (let current = element; current && current !== document.body; current = current.parentElement) {
    let sibling = current.previousElementSibling;
    while (sibling) {
      var _at;
      if (sibling.matches(HEADINGS)) {
        return sibling;
      }
      const nested = (_at = [...sibling.querySelectorAll(HEADINGS)].at(-1)) !== null && _at !== void 0 ? _at : null;
      if (nested) {
        return nested;
      }
      sibling = sibling.previousElementSibling;
    }
  }
  return null;
};
//! src/Util/modules/actionParse.ts
var getLegacyParserParams = () => {
  var _match$, _match$2;
  const version = mw.config.get("wgVersion");
  const match = /^(\d+)\.(\d+)/.exec(version);
  if (!match) {
    return {};
  }
  const major = Number((_match$ = match[1]) !== null && _match$ !== void 0 ? _match$ : 0);
  const minor = Number((_match$2 = match[2]) !== null && _match$2 !== void 0 ? _match$2 : 0);
  return major > 1 || major === 1 && minor >= 45 ? {
    parser: "legacy"
  } : {};
};
//! src/Util/modules/isValidKey.ts
var isValidKey = (object, key) => {
  return key in object;
};
//! src/Util/modules/mwUri.ts
var MwUri = class extends URL {
  constructor(url, base = location.origin) {
    super(url, base);
  }
  extend(object) {
    for (const [key, value] of Object.entries(object)) {
      this.searchParams.set(key, value);
    }
    return this;
  }
  getRelativePath() {
    return this.pathname + this.search + this.hash;
  }
};
//! src/Util/modules/queryGlobalUserGroups.ts
async function queryGlobalUserGroups(guiuser) {
  const api = initMwApi("Util-QueryGlobalUserGroups");
  const CACHE_KEY_PREFIX = "ext.gadget.Util_queryGlobalUserGroups-";
  let groups = [];
  if (mw.storage.getObject(CACHE_KEY_PREFIX + guiuser)) {
    groups = mw.storage.getObject(CACHE_KEY_PREFIX + guiuser);
    groups = groups.filter((element) => {
      return element !== "*";
    });
  } else {
    const params = {
      action: "query",
      format: "json",
      formatversion: "2",
      meta: "globaluserinfo",
      guiuser,
      guiprop: "groups",
      smaxage: 600,
      maxage: 600
    };
    const response = await api.get(params);
    const query = response["query"];
    if (query !== null && query !== void 0 && query.globaluserinfo) {
      var _query$globaluserinfo, _query$globaluserinfo2;
      groups = (_query$globaluserinfo = (_query$globaluserinfo2 = query.globaluserinfo) === null || _query$globaluserinfo2 === void 0 ? void 0 : _query$globaluserinfo2.groups) !== null && _query$globaluserinfo !== void 0 ? _query$globaluserinfo : [];
      groups = groups.filter((element) => {
        return element !== "*";
      });
      mw.storage.setObject(CACHE_KEY_PREFIX + guiuser, groups, 60 * 60);
    }
  }
  return {
    query: {
      globaluserinfo: {
        name: guiuser,
        groups
      }
    }
  };
}
//! src/Util/modules/queryUserGroups.ts
async function queryUserGroups(users) {
  var _query$users;
  const api = initMwApi("Util-QueryUserGroups");
  const CACHE_KEY_PREFIX = "ext.gadget.Util_queryUserGroups-";
  const cachedQueryUsers = [];
  for (const user of users) {
    if (mw.storage.getObject(CACHE_KEY_PREFIX + user)) {
      let groups = mw.storage.getObject(CACHE_KEY_PREFIX + user);
      groups = groups.filter((element) => {
        return element !== "*";
      });
      cachedQueryUsers[cachedQueryUsers.length] = {
        name: user,
        groups
      };
    }
  }
  const ususers = users.filter((v) => {
    return !mw.storage.getObject(CACHE_KEY_PREFIX + v);
  });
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
  const query = response["query"];
  const queryUsers = [...(_query$users = query === null || query === void 0 ? void 0 : query.users) !== null && _query$users !== void 0 ? _query$users : [], ...cachedQueryUsers];
  for (const user of queryUsers) {
    if (user !== null && user !== void 0 && user.groups && user !== null && user !== void 0 && user.name) {
      let {
        groups
      } = user;
      groups = groups.filter((element) => {
        return element !== "*";
      });
      mw.storage.setObject(CACHE_KEY_PREFIX + user.name, groups, 60 * 60);
    }
  }
  return {
    query: {
      users: queryUsers
    }
  };
}
//! src/Util/modules/scrollTop.ts
var scrollTop = (targetHeight, effectsOptionsOrDuration = {}) => {
  const options = typeof effectsOptionsOrDuration === "number" || typeof effectsOptionsOrDuration === "string" ? {
    duration: effectsOptionsOrDuration,
    easing: "linear"
  } : {
    duration: "slow",
    easing: "linear",
    ...effectsOptionsOrDuration
  };
  $(document).find("html, body").animate({
    scrollTop: targetHeight
  }, options);
};
//! src/Util/modules/userIsInGroup.ts
var userIsInGroup = (groups) => {
  const {
    wgUserGroups,
    wgGlobalGroups
  } = mw.config.get();
  return [...wgUserGroups || [], ...wgGlobalGroups || []].some((element) => {
    return generateArray(groups).includes(element);
  });
};
//! src/Util/modules/unwrapSections.ts
var unwrapSections = (root) => {
  for (const section of root.querySelectorAll("section")) {
    section.replaceWith(...section.childNodes);
  }
};
//! src/Util/modules/wpSummaryContent.ts
var getWpSummaryContent = ({
  $editForm
}) => {
  var _$editForm$find$val, _$editForm$find;
  return (_$editForm$find$val = (_$editForm$find = $editForm.find("#wpSummary")) === null || _$editForm$find === void 0 ? void 0 : _$editForm$find.val()) !== null && _$editForm$find$val !== void 0 ? _$editForm$find$val : "";
};
var setWpSummaryContent = ({
  $editForm,
  content
}) => {
  $editForm.find("#wpSummary").val(content);
};
//! src/Util/modules/wpTextbox1Content.ts
var getWpTextbox1Content = ({
  $editForm
}) => {
  var _$editForm$find$textS;
  return (_$editForm$find$textS = $editForm.find("#wpTextbox1").textSelection("getContents")) !== null && _$editForm$find$textS !== void 0 ? _$editForm$find$textS : "";
};
var setWpTextbox1Content = ({
  $editForm,
  content
}) => {
  $editForm.find("#wpTextbox1").textSelection("setContents", content);
};

})();

/* </nowiki> */

