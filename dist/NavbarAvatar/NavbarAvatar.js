/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0|import=no}}'
 * @author 顶呱呱的阿杰 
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

// dist/NavbarAvatar/NavbarAvatar.js
//! src/ShowAvatar/modules/getAvatarUrl.ts
var avatarEndpoint = `${mw.config.get("wgScriptPath")}/extensions/MW-Avatar-Next/avatar.php`;
var getAvatarUrl = (userName) => {
  return `${avatarEndpoint}?user=${encodeURIComponent(userName)}&res=64`;
};
//! src/NavbarAvatar/NavbarAvatar.ts
var username = mw.user.getName();
var imgsrc = username ? getAvatarUrl(username) : "https://image.youshou.wiki/avatars/default/default.gif";
var $body = $("body");
$body.find(".citizen-ui-icon.mw-ui-icon-userAvatar.mw-ui-icon-wikimedia-userAvatar").css({
  background: `url("${imgsrc}") center / 100% no-repeat`
});

})();

/* </nowiki> */

