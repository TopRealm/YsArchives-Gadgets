/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/InPageEdit-v2}
 * @license CC-BY-SA-4.0 {@link https://youshou.wiki/wiki/H:CC-BY-SA-4.0}
 */

/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * InPageEdit v2
 *
 * @base {@link https://git.qiuwen.net.cn/InterfaceAdmin/inpageedit-v2/src/branch/master}
 * @author 机智的小鱼君 Dragon-Fish <dragon-fish@qq.com>
 * @license GPL-3.0-or-later {@link https://git.qiuwen.net.cn/InterfaceAdmin/inpageedit-v2/src/branch/master/LICENSE}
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

// dist/InPageEdit-v2/InPageEdit-v2.js
//! src/InPageEdit-v2/InPageEdit-v2.ts
var import_ext_gadget = require("ext.gadget.Util");
void (0, import_ext_gadget.getBody)().then(function inPageEditLoader() {
  const {
    wgNamespaceNumber
  } = mw.config.get();
  if (wgNamespaceNumber < 0) {
    return;
  }
  mw.loader.load("https://gitcdn.qiuwen.net.cn/InterfaceAdmin/inpageedit-v2/raw/commit/0a86a79d/dist/InPageEdit.min.js");
});

})();

/* </nowiki> */

