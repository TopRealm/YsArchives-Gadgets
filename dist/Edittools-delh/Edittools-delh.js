/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @base {@link https://zh.wikipedia.org/wiki/MediaWiki:Gadget-Edittools-delh.js}
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/Edittools-delh}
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

// dist/Edittools-delh/Edittools-delh.js
//! src/Edittools-delh/modules/core.ts
var import_ext_gadget2 = require("ext.gadget.Edittools-customizeToolbar");
//! src/Edittools-delh/modules/getList.ts
var getVfdText = (code, comment) => {
  return {
    label: comment,
    action: {
      type: "encapsulate",
      options: {
        pre: `{{delh|${code}}}
`,
        post: `
----
: ${comment}。——~~`.concat("~~\n{", "{delf}}")
      }
    }
  };
};
var getList = (list) => {
  const object = {};
  for (const [code, comment] of Object.entries(list)) {
    object[code] = getVfdText(code, comment);
  }
  return object;
};
//! src/Edittools-delh/modules/useUls.ts
var import_ext_gadget = require("ext.gadget.i18n");
var uls = (hans, hant = hans) => (0, import_ext_gadget.localize)({
  "zh-hans": hans,
  "zh-hant": hant,
  en: hans
});
//! src/Edittools-delh/modules/core.ts
var edittoolsDelh = () => {
  (0, import_ext_gadget2.customizeToolbar)(function() {
    const self = this;
    self.wikiEditor("addToToolbar", {
      sections: {
        delh: {
          type: "toolbar",
          label: uls("结束讨论", "結束討論")
        }
      }
    });
    self.wikiEditor("addToToolbar", {
      section: "delh",
      groups: {
        vfd: {}
      }
    });
    self.wikiEditor("addToToolbar", {
      section: "delh",
      group: "vfd",
      tools: {
        invalid: {
          label: uls("请求无效", "請求無效"),
          type: "select",
          list: getList({
            ir: uls("请求无效", "請求無效"),
            rep: uls("重复提出，无效", "重複提出，無效"),
            ne: uls("目标页面或文件不存在，无效", "目標頁面或檔案不存在，無效"),
            nq: uls("提删者未取得提删资格，无效", "提刪者未取得提刪資格，無效")
          })
        },
        keep: {
          label: "保留",
          type: "select",
          list: getList({
            k: "保留",
            sk: "快速保留",
            tk: uls("暂时保留", "暫時保留"),
            rr: uls("请求理由消失", "請求理由消失"),
            dan: uls("删后重建", "刪後重建")
          })
        },
        del: {
          label: uls("删除", "刪除"),
          type: "select",
          list: getList({
            d: uls("删除", "刪除"),
            ifd: uls("图像因侵权被删", "圖像因侵權被刪")
          })
        },
        speedyDel: {
          label: uls("快速删除", "快速刪除"),
          type: "select",
          list: getList({
            sd: uls("快速删除", "快速刪除"),
            lssd: uls("无来源或版权资讯，快速删除", "無來源或版權資訊，快速刪除"),
            svg: uls("已改用SVG图形，删除", "已改用SVG圖形，刪除"),
            drep: uls("多次被删除，条目锁定", "多次被刪除，條目鎖定")
          })
        },
        others: {
          label: uls("其他处理方法", "其他處理方法"),
          type: "select",
          list: getList({
            c: uls("转交侵权", "轉交侵權"),
            r: uls("重定向", "重定向"),
            cr: uls("分类重定向", "分類重定向"),
            m: uls("移动", "移動"),
            merge: uls("并入", "併入"),
            nc: uls("无共识", "無共識")
          })
        }
      }
    });
  });
};
//! src/Edittools-delh/Edittools-delh.ts
var {
  wgPageName
} = mw.config.get();
if (/^有兽档案馆(?:[_ ]talk)?:存废讨论\//i.test(wgPageName)) {
  edittoolsDelh();
}

})();

/* </nowiki> */

