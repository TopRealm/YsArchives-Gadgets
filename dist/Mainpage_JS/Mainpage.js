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

// dist/Mainpage_JS/Mainpage.js
//! src/Mainpage_JS/modules/util/animateNumber.ts
var animateNumber = function(start, end, duration, element) {
  let startTime = null;
  let firstFrameRendered = false;
  if (!element.dataset["animating"]) {
    element.dataset["animating"] = "true";
    injectHidingStyleOnce();
  }
  const update = (currentTime) => {
    startTime || (startTime = currentTime);
    const timeElapsed = currentTime - startTime;
    const linearProgress = Math.min(timeElapsed / duration, 1);
    const easedProgress = 1 - (1 - linearProgress) ** 5;
    const currentNumber = Math.floor(easedProgress * (end - start) + start);
    element.textContent = currentNumber.toLocaleString();
    if (!firstFrameRendered) {
      firstFrameRendered = true;
      delete element.dataset["animating"];
    }
    if (linearProgress < 1) {
      requestAnimationFrame(update);
    }
  };
  requestAnimationFrame(update);
};
var animateNumberStyleInjected = false;
var injectHidingStyleOnce = () => {
  if (animateNumberStyleInjected) return;
  const style = document.createElement("style");
  style.dataset["animateNumberStyle"] = "true";
  style.textContent = "[data-animating]{visibility:hidden;}";
  document.head.append(style);
  animateNumberStyleInjected = true;
};
var animateNumber_default = animateNumber;
//! src/Mainpage_JS/modules/index-header.ts
var libHeader = () => {
  const elements = document.querySelectorAll(".value");
  for (const element of elements) {
    const start = 0;
    const end = Number.parseInt((element.textContent || "0").replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "") || "0", 10);
    const duration = 1500;
    animateNumber_default(start, end, duration, element);
  }
};
var searchInjection = () => {
  const SearchFormHTML = `<form name="bodySearch0.048433246538" id="bodySearch0.048433246538" class="search-input bodySearch mw-inputbox-inline" action="/wiki/Special:%E6%90%9C%E7%B4%A2">
	<input name="search" class="mw-searchInput mw-ui-input mw-ui-input-inline" size="50" id="bodySearchInput0.048433246538" dir="ltr" placeholder="搜索有兽档案馆" aria-label="搜索有兽档案馆" autocomplete="off">
	<button type="submit" name="go" class="search-input-icon index-Inverted-color-filter"><i></i></button>
	<i class="search-input-border"></i>
	</form>`;
  const Search = document.querySelector("#Search");
  if (Search) Search.innerHTML = SearchFormHTML;
};
//! src/Mainpage_JS/modules/util/dateLookup.ts
var getPreviousOddWeek = () => {
  const now = /* @__PURE__ */ new Date();
  const todayUTC = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const thursdayUTC = new Date(todayUTC);
  thursdayUTC.setUTCDate(todayUTC.getUTCDate() + 4 - (todayUTC.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(thursdayUTC.getUTCFullYear(), 0, 1));
  const timeDiff = thursdayUTC.getTime() - yearStart.getTime();
  const daysDiff = Math.floor(timeDiff / 864e5) + 1;
  const currentWeek = Math.ceil(daysDiff / 7);
  let previousOddWeek = currentWeek % 2 === 1 ? currentWeek - 2 : currentWeek - 3;
  if (previousOddWeek <= 0) {
    const lastYearEnd = new Date(Date.UTC(thursdayUTC.getUTCFullYear() - 1, 11, 31));
    lastYearEnd.setUTCDate(lastYearEnd.getUTCDate() + 4 - (lastYearEnd.getUTCDay() || 7));
    const lastYearStart = new Date(Date.UTC(lastYearEnd.getUTCFullYear(), 0, 1));
    const lastYearWeeks = Math.ceil((lastYearEnd.getTime() - lastYearStart.getTime()) / 6048e5);
    previousOddWeek = lastYearWeeks % 2 === 1 ? lastYearWeeks : lastYearWeeks - 1;
  }
  return previousOddWeek;
};
var getMonthFromWeek = (year, week) => {
  const firstDayOfYear = new Date(year, 0, 1);
  const firstThursday = new Date(firstDayOfYear);
  firstThursday.setDate(firstDayOfYear.getDate() + (4 - firstDayOfYear.getDay() + 7) % 7);
  const weekStart = new Date(firstThursday);
  weekStart.setDate(firstThursday.getDate() + (week - 1) * 7 - 3);
  const middleOfWeek = new Date(weekStart);
  middleOfWeek.setDate(weekStart.getDate() + 3);
  return middleOfWeek.getMonth() + 1;
};
//! src/Mainpage_JS/modules/summary.ts
var libSummary = async () => {
  const summary = document.querySelectorAll(".summary");
  if (!summary.length) return;
  const k = getPreviousOddWeek();
  const d = (/* @__PURE__ */ new Date()).getFullYear();
  const titleStr = `有兽档案馆:档案馆双周报/${d}年${getMonthFromWeek(d, k + 1)}月/第${k}-${k + 1}周`;
  const url = `/api.php?action=query&prop=extracts&exsectionformat=plain&exchars=1200&format=json&titles=${titleStr}/summary`;
  try {
    const a = await fetch(url);
    const res = await a.json();
    const pageKeys = Object.keys(res.query.pages);
    const summaryUrlHtml = `<p>更多消息，<a href="https://youshou.wiki/wiki/${titleStr}">请查阅本期双周报详细信息</a></p>`;
    const {
      pages
    } = res.query;
    const [pageKey] = pageKeys;
    const page = pageKey ? pages[pageKey] : void 0;
    let extract;
    if (page) {
      const vNode = document.createElement("div");
      vNode.innerHTML = page.extract || "";
      const section = vNode.querySelector("section");
      let dataDom = vNode;
      if (section) {
        dataDom = section;
      }
      const pList = dataDom.querySelectorAll("p");
      const lastP = pList[pList.length - 1];
      if (lastP) {
        lastP.remove();
      }
      extract = dataDom.innerHTML + summaryUrlHtml;
    } else {
      extract = "加载失败QWQ，刷新试试吧";
    }
    for (const el of summary) {
      el.innerHTML = extract;
    }
  } catch (error) {
    console.error("获取摘要时出错:", error);
    for (const el of summary) {
      el.innerHTML = "加载失败QWQ，刷新试试吧";
    }
  }
};
var summary_default = libSummary;
//! src/Mainpage_JS/Mainpage.ts
(async () => {
  libHeader();
  searchInjection();
  await summary_default();
})();

})();

/* </nowiki> */

