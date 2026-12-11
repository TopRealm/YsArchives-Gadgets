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

// dist/ButtonFlair/ButtonFlair.js
//! src/ButtonFlair/ButtonFlair.ts
(() => {
  const navigationItems = document.querySelectorAll(".button-flair");
  const navigationItemsbg = document.querySelectorAll(".button-flair-bg");
  if (!navigationItems.length || !navigationItemsbg.length) return;
  for (const [index, item] of navigationItems.entries()) {
    item.addEventListener("mousemove", (event) => {
      const {
        clientX,
        clientY
      } = event;
      const rect = item.getBoundingClientRect();
      const iwidth = item.clientWidth;
      const offset = iwidth * 1.5 / 2;
      const bgElement = navigationItemsbg[index];
      bgElement.style.width = `${iwidth * 1.5}px`;
      bgElement.style.height = `${iwidth * 1.5}px`;
      bgElement.style.transform = `translate(
				${clientX - rect.left - offset}px,
				${clientY - rect.top - offset}px
			)`;
      bgElement.classList.add("scale1");
    });
  }
  for (const [index, item] of navigationItems.entries()) {
    item.addEventListener("mouseleave", () => {
      navigationItemsbg[index].classList.remove("scale1");
    });
  }
})();

})();

/* </nowiki> */

