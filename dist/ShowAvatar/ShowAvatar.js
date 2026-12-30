/**
 * SPDX-License-Identifier: GPL-3.0
 * _addText: '{{Gadget Header|license=GPL-3.0}}'
 *
 * @base <https://github.com/MoegirlPediaInterfaceAdmins/MoegirlPediaInterfaceCodes/blob/f1341d831b3aab2501f7744581149ec201707bdb/src/gadgets/ShowAvatar/MediaWiki%3AGadget-ShowAvatar.css>
 * @source <https://github.com/TopRealm/InterfaceCodes/tree/master/src/Gadgets/Appearance/ShowAvatar.css>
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

// dist/ShowAvatar/ShowAvatar.js
//! src/ShowAvatar/modules/getAvatarUrl.ts
var avatarEndpoint = `${mw.config.get("wgScriptPath")}/extensions/MW-Avatar-Next/avatar.php`;
var getAvatarUrl = (userName) => {
  return `${avatarEndpoint}?user=${encodeURIComponent(userName)}&res=64`;
};
//! src/ShowAvatar/ShowAvatar.ts
var {
  wgNamespaceNumber,
  wgTitle
} = mw.config.get();
if (wgNamespaceNumber === 2 && !wgTitle.includes("/")) {
  const $body = $("body");
  const header = $body.find("#citizen-page-header .citizen-page-header-inner .citizen-page-heading .firstHeading-container");
  header.prepend($("<a/>").attr({
    href: mw.util.getUrl("Special:ViewAvatar", {
      user: wgTitle
    }),
    title: "查看头像"
  }).prepend($("<img/>").attr({
    src: getAvatarUrl(wgTitle),
    id: "user-rootpage-avatar"
  }).css({
    width: "2.2em",
    height: "2.2em"
  })));
}

})();

/* </nowiki> */

