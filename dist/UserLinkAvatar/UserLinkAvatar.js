/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://github.com/MoegirlPediaInterfaceAdmins/MoegirlPediaInterfaceCodes/blob/master/src/gadgets/ShowAvatar/MediaWiki%3AGadget-ShowAvatar.css}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/UserLinkAvatar}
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

// dist/UserLinkAvatar/UserLinkAvatar.js
//! src/ShowAvatar/modules/getAvatarUrl.ts
var avatarEndpoint = `${mw.config.get("wgScriptPath")}/extensions/MW-Avatar-Next/avatar.php`;
var getAvatarUrl = (userName) => {
  return `${avatarEndpoint}?user=${encodeURIComponent(userName)}&res=64`;
};
//! src/UserLinkAvatar/UserLinkAvatar.ts
var processed = /* @__PURE__ */ new WeakSet();
var avatarUrls = /* @__PURE__ */ new Map();
var insertAvatar = (link) => {
  var _link$textContent;
  const userName = (_link$textContent = link.textContent) === null || _link$textContent === void 0 ? void 0 : _link$textContent.trim();
  if (!userName || link.querySelector("img.userlink-avatar")) {
    return;
  }
  let url = avatarUrls.get(userName);
  if (!url) {
    url = getAvatarUrl(userName);
    if (avatarUrls.size >= 500) {
      avatarUrls.clear();
    }
    avatarUrls.set(userName, url);
  }
  const img = document.createElement("img");
  img.className = "userlink-avatar";
  img.loading = "lazy";
  img.src = url;
  img.alt = `用户${userName}的头像`;
  link.prepend(img);
};
var onIntersection = (entries, observer2) => {
  for (const {
    target,
    isIntersecting
  } of entries) {
    if (!target.isConnected) {
      observer2.unobserve(target);
      processed.delete(target);
    } else if (isIntersecting) {
      observer2.unobserve(target);
      insertAvatar(target);
    }
  }
};
var observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(onIntersection, {
  rootMargin: "200px 0px"
});
var queueAvatar = (link) => {
  if (processed.has(link)) {
    return;
  }
  processed.add(link);
  if (observer) {
    observer.observe(link);
  } else {
    insertAvatar(link);
  }
};
var initialized = false;
mw.hook("wikipage.content").add(($content) => {
  const roots = initialized ? $content : [document.body];
  initialized = true;
  for (const root of roots) {
    if (root.matches(".mw-userlink")) {
      queueAvatar(root);
    }
    root.querySelectorAll(".mw-userlink").forEach(queueAvatar);
  }
});

})();

/* </nowiki> */

