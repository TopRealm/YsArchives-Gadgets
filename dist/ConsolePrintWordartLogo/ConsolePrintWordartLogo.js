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

// dist/ConsolePrintWordartLogo/ConsolePrintWordartLogo.js
//! src/ConsolePrintWordartLogo/ConsolePrintWordartLogo.ts
(async function() {
  const consoleTUrl = `${mw.config.get("wgServer")}/api.php?action=query&meta=siteinfo&formatversion=2&format=json`;
  const generatordata = await fetch(consoleTUrl);
  const generatordataJson = await generatordata.json();
  const mediawikiVersions = generatordataJson.query.general.generator;
  const ascii = `
██╗     ██╗                 ██████╗ ██╗                                        ██╗██╗      ██╗
╚██╗   ██╔╝                ██╔═══██╗██║                                        ╚═╝██║      ╚═╝
 ╚██╗ ██╔╝██████╗ ██╗   ██╗██║   ╚═╝███████╗  ██████╗ ██╗   ██╗   ██╗  ██╗  ██╗██╗██║   ██╗██╗
  ╚████╔╝██╔═══██╗██║   ██║╚██████╗ ██╔═══██╗██╔═══██╗██║   ██║   ██║  ██║  ██║██║██║  ██╔╝██║
   ╚██╔╝ ██║   ██║██║   ██║ ╚════██║██║   ██║██║   ██║██║   ██║   ██║  ██║  ██║██║██████╔╝ ██║
    ██║  ██║   ██║██║   ██║██    ██║██║   ██║██║   ██║██║   ██║   ██║  ██║  ██║██║██╔══██╗ ██║
    ██║  ╚██████╔╝╚██████╔╝╚██████╔╝██║   ██║╚██████╔╝╚██████╔╝██╗╚█████ ████╔╝██║██║  ╚██╗██║
    ╚═╝   ╚═════╝  ╚═════╝  ╚═════╝ ╚═╝   ╚═╝ ╚═════╝  ╚═════╝ ╚═╝ ╚═════╚═══╝ ╚═╝╚═╝   ╚═╝╚═╝
    ©2023-${(/* @__PURE__ */ new Date()).getFullYear()} 有兽档案馆                                                ${mediawikiVersions}
    `;
  console.log(`%c${ascii}`, "color:#159c5a");
})();

})();

/* </nowiki> */

