/**
 * SPDX-License-Identifier: CC-BY-SA-4.0
 * _addText: '{{Gadget Header|license=CC-BY-SA-4.0}}'
 *
 * @source {@link https://github.com/TopRealm/YsArchives-Gadgets/tree/master/src/Group-transwiki_JS}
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

// dist/Group-importer_JS/Group-importer_JS.js
function _createForOfIteratorHelper(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
      t && (r = t);
      var n = 0, F = function() {
      };
      return { s: F, n: function() {
        return n >= r.length ? { done: true } : { done: false, value: r[n++] };
      }, e: function(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, u = false;
  return { s: function() {
    t = t.call(r);
  }, n: function() {
    var r2 = t.next();
    return a = r2.done, r2;
  }, e: function(r2) {
    u = true, o = r2;
  }, f: function() {
    try {
      a || null == t.return || t.return();
    } finally {
      if (u) throw o;
    }
  } };
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c), u = i.value;
  } catch (n2) {
    return void e(n2);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function() {
    var t = this, e = arguments;
    return new Promise(function(r, o) {
      var a = n.apply(t, e);
      function _next(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n2);
      }
      function _throw(n2) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n2);
      }
      _next(void 0);
    });
  };
}
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all) __defProp(target, name, {
    get: all[name],
    enumerable: true
  });
};
//! src/Group-importer_JS/options.json
var options_exports = {};
__export(options_exports, {
  configKey: () => configKey,
  default: () => options_default
});
var configKey = "gadget-Group-importer_JS__Initialized";
var options_default = {
  configKey
};
//! src/Group-importer_JS/modules/util/dialog.ts
var oouiConfirmWithStyle = /* @__PURE__ */ (function() {
  var _ref = _asyncToGenerator(function* (message) {
    try {
      const moduleName = "ext.gadget.UtilDialog";
      const require2 = yield mw.loader.using(moduleName);
      const {
        oouiConfirmWithStyle: confirm
      } = require2(moduleName);
      return confirm(message);
    } catch (error) {
      mw.log.warn("[Gadget] ext.gadget.UtilDialog is unavailable; falling back to window.confirm.", error);
      return window.confirm(message);
    }
  });
  return function oouiConfirmWithStyle2(_x) {
    return _ref.apply(this, arguments);
  };
})();
//! src/Group-importer_JS/modules/fixCheckbox.ts
var fixCheckbox = () => {
  const {
    wgCanonicalSpecialPageName,
    wgWikiID
  } = mw.config.get();
  if (wgCanonicalSpecialPageName !== "Import") {
    return;
  }
  const interwikiHistory = document.querySelector("input[name=interwikiHistory]");
  const interwikiTemplates = document.querySelector("input[name=interwikiTemplates]");
  if (interwikiHistory) {
    interwikiHistory.checked = false;
  }
  if (interwikiTemplates) {
    interwikiTemplates.checked = false;
  }
  if (wgWikiID === "zhysy") {
    if (interwikiHistory) {
      interwikiHistory.disabled = true;
    }
    if (interwikiTemplates) {
      interwikiTemplates.disabled = true;
    }
  }
  const form = document.querySelector("#mw-import-interwiki-form");
  if (form) {
    form.addEventListener("submit", /* @__PURE__ */ (function() {
      var _ref2 = _asyncToGenerator(function* (event) {
        event.preventDefault();
        if (interwikiHistory !== null && interwikiHistory !== void 0 && interwikiHistory.checked) {
          const confirmed = yield oouiConfirmWithStyle("您是否要导入此页面的所有版本？");
          if (!confirmed) {
            interwikiHistory.checked = false;
          }
        }
        if (interwikiTemplates !== null && interwikiTemplates !== void 0 && interwikiTemplates.checked) {
          const confirmed = yield oouiConfirmWithStyle("您是否要导入此页面所包含的所有模板和其他页面？");
          if (!confirmed) {
            interwikiTemplates.checked = false;
          }
        }
        form.submit();
      });
      return function(_x2) {
        return _ref2.apply(this, arguments);
      };
    })());
  }
};
//! src/Group-importer_JS/modules/fixSummary.ts
var fixSummary = () => {
  const {
    wgCanonicalSpecialPageName
  } = mw.config.get();
  if (wgCanonicalSpecialPageName === "Import") {
    const defaultSummary = "页面文字原许可：[[cc-by-sa:4.0|CC BY-SA 4.0]]；作者请参见来源页面历史";
    const defaultFileImportSummary = "".concat(defaultSummary, "；文件作者请参见此页面及来源页面记载");
    const userNamePrefixInput = document.querySelector("#mw-import-upload-form input[name=usernamePrefix]");
    if (userNamePrefixInput) {
      userNamePrefixInput.addEventListener("input", () => {
        const uploadLogCommentInput = document.querySelector("#mw-import-upload-form input[name=log-comment]");
        if (!uploadLogCommentInput) {
          return;
        }
        const importUploadPrefix = userNamePrefixInput === null || userNamePrefixInput === void 0 ? void 0 : userNamePrefixInput.value;
        uploadLogCommentInput.value = "导入自[[".concat(importUploadPrefix, ":|此网站]]的同名页面［").concat(importUploadPrefix === "commons" ? defaultFileImportSummary : defaultSummary, "］");
      });
    }
    const interwikiLogCommentInput = document.querySelector("#mw-import-interwiki-form input[name=log-comment]");
    const interwikiPrefixSelect = document.querySelector("#mw-import-interwiki-form select[name=interwiki]");
    if (interwikiLogCommentInput) {
      interwikiLogCommentInput.value = defaultSummary;
      if (interwikiPrefixSelect) {
        interwikiPrefixSelect.addEventListener("change", () => {
          switch (interwikiPrefixSelect.value) {
            case "commons":
              interwikiLogCommentInput.value = "［".concat(defaultFileImportSummary, "］");
              break;
            default:
              interwikiLogCommentInput.value = "［".concat(defaultSummary, "］");
              break;
          }
        });
      }
    }
    const assignKnownUsers = document.querySelectorAll("input[name=assignKnownUsers]");
    if (assignKnownUsers.length) {
      var _iterator = _createForOfIteratorHelper(assignKnownUsers), _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done; ) {
          const checkBox = _step.value;
          checkBox.checked = true;
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
  }
};
//! src/Group-importer_JS/Group-importer_JS.ts
(function userJS() {
  const {
    configKey: configKey2
  } = options_exports;
  if (mw.config.get(configKey2)) {
    return;
  }
  mw.config.set(configKey2, true);
  fixCheckbox();
  fixSummary();
})();

})();

/* </nowiki> */

//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL0dyb3VwLWltcG9ydGVyX0pTL29wdGlvbnMuanNvbiIsICJzcmMvR3JvdXAtaW1wb3J0ZXJfSlMvbW9kdWxlcy91dGlsL2RpYWxvZy50cyIsICJzcmMvR3JvdXAtaW1wb3J0ZXJfSlMvbW9kdWxlcy9maXhDaGVja2JveC50cyIsICJzcmMvR3JvdXAtaW1wb3J0ZXJfSlMvbW9kdWxlcy9maXhTdW1tYXJ5LnRzIiwgInNyYy9Hcm91cC1pbXBvcnRlcl9KUy9Hcm91cC1pbXBvcnRlcl9KUy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsie1xuXHRcImNvbmZpZ0tleVwiOiBcImdhZGdldC1Hcm91cC1pbXBvcnRlcl9KU19fSW5pdGlhbGl6ZWRcIlxufVxuIiwgIi8qKlxuICogYGV4dC5nYWRnZXQuVXRpbERpYWxvZ2AgaXMgbG9hZGVkIG9uIGRlbWFuZCwgc28gdGhhdCBDb2RleCBhbmQgVnVlIGFyZSBub3QgZmV0Y2hlZCB1bnRpbCBhIGRpYWxvZyBpcyBvcGVuZWQuXG4gKlxuICogRmFsbHMgYmFjayB0byBgd2luZG93LmNvbmZpcm0oKWAgd2hlbiB0aGUgZ2FkZ2V0IGlzIHVua25vd24gKGUuZy4gbm90IGRlcGxveWVkIG9uIHRoaXMgd2lraSB5ZXQpLCBzbyBjYWxsZXJzXG4gKiBuZXZlciBzZWUgYW4gdW5oYW5kbGVkIFwiVW5rbm93biBtb2R1bGVcIiByZWplY3Rpb24uXG4gKi9cbmNvbnN0IG9vdWlDb25maXJtV2l0aFN0eWxlID0gYXN5bmMgKG1lc3NhZ2U6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbj4gPT4ge1xuXHR0cnkge1xuXHRcdGNvbnN0IG1vZHVsZU5hbWUgPSAnZXh0LmdhZGdldC5VdGlsRGlhbG9nJztcblx0XHRjb25zdCByZXF1aXJlID0gYXdhaXQgbXcubG9hZGVyLnVzaW5nKG1vZHVsZU5hbWUpO1xuXHRcdGNvbnN0IHtvb3VpQ29uZmlybVdpdGhTdHlsZTogY29uZmlybX0gPSByZXF1aXJlKG1vZHVsZU5hbWUpIGFzIHR5cGVvZiBpbXBvcnQoJ2V4dC5nYWRnZXQuVXRpbERpYWxvZycpO1xuXG5cdFx0cmV0dXJuIGNvbmZpcm0obWVzc2FnZSk7XG5cdH0gY2F0Y2ggKGVycm9yKSB7XG5cdFx0bXcubG9nLndhcm4oJ1tHYWRnZXRdIGV4dC5nYWRnZXQuVXRpbERpYWxvZyBpcyB1bmF2YWlsYWJsZTsgZmFsbGluZyBiYWNrIHRvIHdpbmRvdy5jb25maXJtLicsIGVycm9yKTtcblx0XHRyZXR1cm4gd2luZG93LmNvbmZpcm0obWVzc2FnZSk7XG5cdH1cbn07XG5cbmV4cG9ydCB7b291aUNvbmZpcm1XaXRoU3R5bGV9O1xuIiwgImltcG9ydCB7b291aUNvbmZpcm1XaXRoU3R5bGV9IGZyb20gJy4vdXRpbC9kaWFsb2cnO1xuXG5jb25zdCBmaXhDaGVja2JveCA9ICgpID0+IHtcblx0Y29uc3Qge3dnQ2Fub25pY2FsU3BlY2lhbFBhZ2VOYW1lLCB3Z1dpa2lJRH0gPSBtdy5jb25maWcuZ2V0KCk7XG5cblx0aWYgKHdnQ2Fub25pY2FsU3BlY2lhbFBhZ2VOYW1lICE9PSAnSW1wb3J0Jykge1xuXHRcdHJldHVybjtcblx0fVxuXG5cdGNvbnN0IGludGVyd2lraUhpc3RvcnkgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxJbnB1dEVsZW1lbnQ+KCdpbnB1dFtuYW1lPWludGVyd2lraUhpc3RvcnldJyk7XG5cdGNvbnN0IGludGVyd2lraVRlbXBsYXRlcyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3I8SFRNTElucHV0RWxlbWVudD4oJ2lucHV0W25hbWU9aW50ZXJ3aWtpVGVtcGxhdGVzXScpO1xuXG5cdGlmIChpbnRlcndpa2lIaXN0b3J5KSB7XG5cdFx0aW50ZXJ3aWtpSGlzdG9yeS5jaGVja2VkID0gZmFsc2U7XG5cdH1cblxuXHRpZiAoaW50ZXJ3aWtpVGVtcGxhdGVzKSB7XG5cdFx0aW50ZXJ3aWtpVGVtcGxhdGVzLmNoZWNrZWQgPSBmYWxzZTtcblx0fVxuXG5cdGlmICh3Z1dpa2lJRCA9PT0gJ3poeXN5Jykge1xuXHRcdGlmIChpbnRlcndpa2lIaXN0b3J5KSB7XG5cdFx0XHRpbnRlcndpa2lIaXN0b3J5LmRpc2FibGVkID0gdHJ1ZTtcblx0XHR9XG5cblx0XHRpZiAoaW50ZXJ3aWtpVGVtcGxhdGVzKSB7XG5cdFx0XHRpbnRlcndpa2lUZW1wbGF0ZXMuZGlzYWJsZWQgPSB0cnVlO1xuXHRcdH1cblx0fVxuXG5cdGNvbnN0IGZvcm0gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxGb3JtRWxlbWVudD4oJyNtdy1pbXBvcnQtaW50ZXJ3aWtpLWZvcm0nKTtcblxuXHRpZiAoZm9ybSkge1xuXHRcdGZvcm0uYWRkRXZlbnRMaXN0ZW5lcignc3VibWl0JywgYXN5bmMgKGV2ZW50OiBTdWJtaXRFdmVudCk6IFByb21pc2U8dm9pZD4gPT4ge1xuXHRcdFx0ZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuXHRcdFx0aWYgKGludGVyd2lraUhpc3Rvcnk/LmNoZWNrZWQpIHtcblx0XHRcdFx0Y29uc3QgY29uZmlybWVkID0gYXdhaXQgb291aUNvbmZpcm1XaXRoU3R5bGUoJ+aCqOaYr+WQpuimgeWvvOWFpeatpOmhtemdoueahOaJgOacieeJiOacrO+8nycpO1xuXHRcdFx0XHRpZiAoIWNvbmZpcm1lZCkge1xuXHRcdFx0XHRcdGludGVyd2lraUhpc3RvcnkuY2hlY2tlZCA9IGZhbHNlO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cblx0XHRcdGlmIChpbnRlcndpa2lUZW1wbGF0ZXM/LmNoZWNrZWQpIHtcblx0XHRcdFx0Y29uc3QgY29uZmlybWVkID0gYXdhaXQgb291aUNvbmZpcm1XaXRoU3R5bGUoJ+aCqOaYr+WQpuimgeWvvOWFpeatpOmhtemdouaJgOWMheWQq+eahOaJgOacieaooeadv+WSjOWFtuS7lumhtemdou+8nycpO1xuXHRcdFx0XHRpZiAoIWNvbmZpcm1lZCkge1xuXHRcdFx0XHRcdGludGVyd2lraVRlbXBsYXRlcy5jaGVja2VkID0gZmFsc2U7XG5cdFx0XHRcdH1cblx0XHRcdH1cblxuXHRcdFx0Zm9ybS5zdWJtaXQoKTtcblx0XHR9KTtcblx0fVxufTtcblxuZXhwb3J0IHtmaXhDaGVja2JveH07XG4iLCAiY29uc3QgZml4U3VtbWFyeSA9ICgpOiB2b2lkID0+IHtcblx0Y29uc3Qge3dnQ2Fub25pY2FsU3BlY2lhbFBhZ2VOYW1lfSA9IG13LmNvbmZpZy5nZXQoKTtcblx0aWYgKHdnQ2Fub25pY2FsU3BlY2lhbFBhZ2VOYW1lID09PSAnSW1wb3J0Jykge1xuXHRcdGNvbnN0IGRlZmF1bHRTdW1tYXJ5ID0gJ+mhtemdouaWh+Wtl+WOn+iuuOWPr++8mltbY2MtYnktc2E6NC4wfENDIEJZLVNBIDQuMF1d77yb5L2c6ICF6K+35Y+C6KeB5p2l5rqQ6aG16Z2i5Y6G5Y+yJztcblx0XHRjb25zdCBkZWZhdWx0RmlsZUltcG9ydFN1bW1hcnkgPSBgJHtkZWZhdWx0U3VtbWFyeX3vvJvmlofku7bkvZzogIXor7flj4Lop4HmraTpobXpnaLlj4rmnaXmupDpobXpnaLorrDovb1gO1xuXG5cdFx0Ly8gI213LWltcG9ydC11cGxvYWQtZm9ybVxuXHRcdGNvbnN0IHVzZXJOYW1lUHJlZml4SW5wdXQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPEhUTUxJbnB1dEVsZW1lbnQ+KFxuXHRcdFx0JyNtdy1pbXBvcnQtdXBsb2FkLWZvcm0gaW5wdXRbbmFtZT11c2VybmFtZVByZWZpeF0nXG5cdFx0KTtcblx0XHRpZiAodXNlck5hbWVQcmVmaXhJbnB1dCkge1xuXHRcdFx0dXNlck5hbWVQcmVmaXhJbnB1dC5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsICgpID0+IHtcblx0XHRcdFx0Y29uc3QgdXBsb2FkTG9nQ29tbWVudElucHV0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcjxIVE1MSW5wdXRFbGVtZW50Pihcblx0XHRcdFx0XHQnI213LWltcG9ydC11cGxvYWQtZm9ybSBpbnB1dFtuYW1lPWxvZy1jb21tZW50XSdcblx0XHRcdFx0KTtcblx0XHRcdFx0aWYgKCF1cGxvYWRMb2dDb21tZW50SW5wdXQpIHtcblx0XHRcdFx0XHRyZXR1cm47XG5cdFx0XHRcdH1cblxuXHRcdFx0XHRjb25zdCBpbXBvcnRVcGxvYWRQcmVmaXggPSB1c2VyTmFtZVByZWZpeElucHV0Py52YWx1ZTtcblx0XHRcdFx0dXBsb2FkTG9nQ29tbWVudElucHV0LnZhbHVlID0gYOWvvOWFpeiHqltbJHtpbXBvcnRVcGxvYWRQcmVmaXh9OnzmraTnvZHnq5ldXeeahOWQjOWQjemhtemdou+8uyR7aW1wb3J0VXBsb2FkUHJlZml4ID09PSAnY29tbW9ucycgPyBkZWZhdWx0RmlsZUltcG9ydFN1bW1hcnkgOiBkZWZhdWx0U3VtbWFyeX3vvL1gO1xuXHRcdFx0fSk7XG5cdFx0fVxuXG5cdFx0Ly8gI213LWltcG9ydC1pbnRlcndpa2ktZm9ybVxuXHRcdGNvbnN0IGludGVyd2lraUxvZ0NvbW1lbnRJbnB1dCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3I8SFRNTElucHV0RWxlbWVudD4oXG5cdFx0XHQnI213LWltcG9ydC1pbnRlcndpa2ktZm9ybSBpbnB1dFtuYW1lPWxvZy1jb21tZW50XSdcblx0XHQpO1xuXHRcdGNvbnN0IGludGVyd2lraVByZWZpeFNlbGVjdCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3I8SFRNTFNlbGVjdEVsZW1lbnQ+KFxuXHRcdFx0JyNtdy1pbXBvcnQtaW50ZXJ3aWtpLWZvcm0gc2VsZWN0W25hbWU9aW50ZXJ3aWtpXSdcblx0XHQpO1xuXG5cdFx0aWYgKGludGVyd2lraUxvZ0NvbW1lbnRJbnB1dCkge1xuXHRcdFx0aW50ZXJ3aWtpTG9nQ29tbWVudElucHV0LnZhbHVlID0gZGVmYXVsdFN1bW1hcnk7XG5cblx0XHRcdGlmIChpbnRlcndpa2lQcmVmaXhTZWxlY3QpIHtcblx0XHRcdFx0aW50ZXJ3aWtpUHJlZml4U2VsZWN0LmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsICgpID0+IHtcblx0XHRcdFx0XHRzd2l0Y2ggKGludGVyd2lraVByZWZpeFNlbGVjdC52YWx1ZSkge1xuXHRcdFx0XHRcdFx0Y2FzZSAnY29tbW9ucyc6XG5cdFx0XHRcdFx0XHRcdGludGVyd2lraUxvZ0NvbW1lbnRJbnB1dC52YWx1ZSA9IGDvvLske2RlZmF1bHRGaWxlSW1wb3J0U3VtbWFyeX3vvL1gO1xuXHRcdFx0XHRcdFx0XHRicmVhaztcblx0XHRcdFx0XHRcdGRlZmF1bHQ6XG5cdFx0XHRcdFx0XHRcdGludGVyd2lraUxvZ0NvbW1lbnRJbnB1dC52YWx1ZSA9IGDvvLske2RlZmF1bHRTdW1tYXJ5fe+8vWA7XG5cdFx0XHRcdFx0XHRcdGJyZWFrO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fSk7XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gI2Fzc2lnbktub3duVXNlcnNcblx0XHRjb25zdCBhc3NpZ25Lbm93blVzZXJzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MSW5wdXRFbGVtZW50PignaW5wdXRbbmFtZT1hc3NpZ25Lbm93blVzZXJzXScpO1xuXHRcdGlmIChhc3NpZ25Lbm93blVzZXJzLmxlbmd0aCkge1xuXHRcdFx0Zm9yIChjb25zdCBjaGVja0JveCBvZiBhc3NpZ25Lbm93blVzZXJzKSB7XG5cdFx0XHRcdGNoZWNrQm94LmNoZWNrZWQgPSB0cnVlO1xuXHRcdFx0fVxuXHRcdH1cblx0fVxufTtcblxuZXhwb3J0IHtmaXhTdW1tYXJ5fTtcbiIsICJpbXBvcnQgKiBhcyBPUFRJT05TIGZyb20gJy4vb3B0aW9ucy5qc29uJztcbmltcG9ydCB7Zml4Q2hlY2tib3h9IGZyb20gJy4vbW9kdWxlcy9maXhDaGVja2JveCc7XG5pbXBvcnQge2ZpeFN1bW1hcnl9IGZyb20gJy4vbW9kdWxlcy9maXhTdW1tYXJ5JztcblxuKGZ1bmN0aW9uIHVzZXJKUygpOiB2b2lkIHtcblx0Y29uc3Qge2NvbmZpZ0tleX0gPSBPUFRJT05TO1xuXG5cdC8vIEd1YXJkIGFnYWluc3QgZG91YmxlIGluY2x1c2lvbnNcblx0aWYgKG13LmNvbmZpZy5nZXQoY29uZmlnS2V5KSkge1xuXHRcdHJldHVybjtcblx0fVxuXHQvLyBTZXQgZ3VhcmRcblx0bXcuY29uZmlnLnNldChjb25maWdLZXksIHRydWUpO1xuXG5cdC8qIOWPlua2iOWkjemAieahhiAqL1xuXHRmaXhDaGVja2JveCgpO1xuXHQvKiDkv67mlLnnvJbovpHmkZjopoEgKi9cblx0Zml4U3VtbWFyeSgpO1xufSkoKTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQUFBLGtCQUFBLENBQUE7QUFBQUMsU0FBQUQsaUJBQUE7RUFBQUUsV0FBQUEsTUFBQUE7RUFBQUMsU0FBQUEsTUFBQUM7QUFBQSxDQUFBO0FBQ0MsSUFBQUYsWUFBYTtBQURkLElBQUFFLGtCQUFBO0VBQ0NGO0FBQ0Q7O0FDSUEsSUFBTUcsdUJBQUEsNEJBQUE7QUFBQSxNQUFBQyxPQUFBQyxrQkFBdUIsV0FBT0MsU0FBc0M7QUFDekUsUUFBSTtBQUNILFlBQU1DLGFBQWE7QUFDbkIsWUFBTUMsV0FBQSxNQUFnQkMsR0FBR0MsT0FBT0MsTUFBTUosVUFBVTtBQUNoRCxZQUFNO1FBQUNKLHNCQUFzQlM7TUFBTyxJQUFJSixTQUFRRCxVQUFVO0FBRTFELGFBQU9LLFFBQVFOLE9BQU87SUFDdkIsU0FBU08sT0FBTztBQUNmSixTQUFHSyxJQUFJQyxLQUFLLGtGQUFrRkYsS0FBSztBQUNuRyxhQUFPRyxPQUFPSixRQUFRTixPQUFPO0lBQzlCO0VBQ0QsQ0FBQTtBQUFBLFNBQUEsU0FYTUgsc0JBQUFjLElBQUE7QUFBQSxXQUFBYixLQUFBYyxNQUFBLE1BQUFDLFNBQUE7RUFBQTtBQUFBLEdBQUE7O0FDSk4sSUFBTUMsY0FBY0EsTUFBTTtBQUN6QixRQUFNO0lBQUNDO0lBQTRCQztFQUFRLElBQUliLEdBQUdjLE9BQU9DLElBQUk7QUFFN0QsTUFBSUgsK0JBQStCLFVBQVU7QUFDNUM7RUFDRDtBQUVBLFFBQU1JLG1CQUFtQkMsU0FBU0MsY0FBZ0MsOEJBQThCO0FBQ2hHLFFBQU1DLHFCQUFxQkYsU0FBU0MsY0FBZ0MsZ0NBQWdDO0FBRXBHLE1BQUlGLGtCQUFrQjtBQUNyQkEscUJBQWlCSSxVQUFVO0VBQzVCO0FBRUEsTUFBSUQsb0JBQW9CO0FBQ3ZCQSx1QkFBbUJDLFVBQVU7RUFDOUI7QUFFQSxNQUFJUCxhQUFhLFNBQVM7QUFDekIsUUFBSUcsa0JBQWtCO0FBQ3JCQSx1QkFBaUJLLFdBQVc7SUFDN0I7QUFFQSxRQUFJRixvQkFBb0I7QUFDdkJBLHlCQUFtQkUsV0FBVztJQUMvQjtFQUNEO0FBRUEsUUFBTUMsT0FBT0wsU0FBU0MsY0FBK0IsMkJBQTJCO0FBRWhGLE1BQUlJLE1BQU07QUFDVEEsU0FBS0MsaUJBQWlCLFVBQUEsNEJBQUE7QUFBQSxVQUFBQyxRQUFBNUIsa0JBQVUsV0FBTzZCLE9BQXNDO0FBQzVFQSxjQUFNQyxlQUFlO0FBRXJCLFlBQUlWLHFCQUFBLFFBQUFBLHFCQUFBLFVBQUFBLGlCQUFrQkksU0FBUztBQUM5QixnQkFBTU8sWUFBQSxNQUFrQmpDLHFCQUFxQixpQkFBaUI7QUFDOUQsY0FBSSxDQUFDaUMsV0FBVztBQUNmWCw2QkFBaUJJLFVBQVU7VUFDNUI7UUFDRDtBQUVBLFlBQUlELHVCQUFBLFFBQUFBLHVCQUFBLFVBQUFBLG1CQUFvQkMsU0FBUztBQUNoQyxnQkFBTU8sWUFBQSxNQUFrQmpDLHFCQUFxQix5QkFBeUI7QUFDdEUsY0FBSSxDQUFDaUMsV0FBVztBQUNmUiwrQkFBbUJDLFVBQVU7VUFDOUI7UUFDRDtBQUVBRSxhQUFLTSxPQUFPO01BQ2IsQ0FBQztBQUFBLGFBQUEsU0FBQUMsS0FBQTtBQUFBLGVBQUFMLE1BQUFmLE1BQUEsTUFBQUMsU0FBQTtNQUFBO0lBQUEsR0FBQSxDQUFBO0VBQ0Y7QUFDRDs7QUNyREEsSUFBTW9CLGFBQWFBLE1BQVk7QUFDOUIsUUFBTTtJQUFDbEI7RUFBMEIsSUFBSVosR0FBR2MsT0FBT0MsSUFBSTtBQUNuRCxNQUFJSCwrQkFBK0IsVUFBVTtBQUM1QyxVQUFNbUIsaUJBQWlCO0FBQ3ZCLFVBQU1DLDJCQUFBLEdBQUFDLE9BQThCRixnQkFBYyxvQkFBQTtBQUdsRCxVQUFNRyxzQkFBc0JqQixTQUFTQyxjQUNwQyxtREFDRDtBQUNBLFFBQUlnQixxQkFBcUI7QUFDeEJBLDBCQUFvQlgsaUJBQWlCLFNBQVMsTUFBTTtBQUNuRCxjQUFNWSx3QkFBd0JsQixTQUFTQyxjQUN0QyxnREFDRDtBQUNBLFlBQUksQ0FBQ2lCLHVCQUF1QjtBQUMzQjtRQUNEO0FBRUEsY0FBTUMscUJBQXFCRix3QkFBQSxRQUFBQSx3QkFBQSxTQUFBLFNBQUFBLG9CQUFxQkc7QUFDaERGLDhCQUFzQkUsUUFBQSxRQUFBSixPQUFnQkcsb0JBQWtCLGVBQUEsRUFBQUgsT0FBZ0JHLHVCQUF1QixZQUFZSiwyQkFBMkJELGdCQUFjLEdBQUE7TUFDckosQ0FBQztJQUNGO0FBR0EsVUFBTU8sMkJBQTJCckIsU0FBU0MsY0FDekMsbURBQ0Q7QUFDQSxVQUFNcUIsd0JBQXdCdEIsU0FBU0MsY0FDdEMsa0RBQ0Q7QUFFQSxRQUFJb0IsMEJBQTBCO0FBQzdCQSwrQkFBeUJELFFBQVFOO0FBRWpDLFVBQUlRLHVCQUF1QjtBQUMxQkEsOEJBQXNCaEIsaUJBQWlCLFVBQVUsTUFBTTtBQUN0RCxrQkFBUWdCLHNCQUFzQkYsT0FBQTtZQUM3QixLQUFLO0FBQ0pDLHVDQUF5QkQsUUFBQSxJQUFBSixPQUFZRCwwQkFBd0IsR0FBQTtBQUM3RDtZQUNEO0FBQ0NNLHVDQUF5QkQsUUFBQSxJQUFBSixPQUFZRixnQkFBYyxHQUFBO0FBQ25EO1VBQ0Y7UUFDRCxDQUFDO01BQ0Y7SUFDRDtBQUdBLFVBQU1TLG1CQUFtQnZCLFNBQVN3QixpQkFBbUMsOEJBQThCO0FBQ25HLFFBQUlELGlCQUFpQkUsUUFBUTtBQUFBLFVBQUFDLFlBQUFDLDJCQUNMSixnQkFBQSxHQUFBSztBQUFBLFVBQUE7QUFBdkIsYUFBQUYsVUFBQUcsRUFBQSxHQUFBLEVBQUFELFFBQUFGLFVBQUFJLEVBQUEsR0FBQUMsUUFBeUM7QUFBQSxnQkFBOUJDLFdBQUFKLE1BQUFSO0FBQ1ZZLG1CQUFTN0IsVUFBVTtRQUNwQjtNQUFBLFNBQUE4QixLQUFBO0FBQUFQLGtCQUFBUSxFQUFBRCxHQUFBO01BQUEsVUFBQTtBQUFBUCxrQkFBQVMsRUFBQTtNQUFBO0lBQ0Q7RUFDRDtBQUNEOztDQ3JEQyxTQUFTQyxTQUFlO0FBQ3hCLFFBQU07SUFBQzlELFdBQUErRDtFQUFTLElBQUlqRTtBQUdwQixNQUFJVyxHQUFHYyxPQUFPQyxJQUFJdUMsVUFBUyxHQUFHO0FBQzdCO0VBQ0Q7QUFFQXRELEtBQUdjLE9BQU95QyxJQUFJRCxZQUFXLElBQUk7QUFHN0IzQyxjQUFZO0FBRVptQixhQUFXO0FBQ1osR0FBRzsiLAogICJuYW1lcyI6IFsib3B0aW9uc19leHBvcnRzIiwgIl9fZXhwb3J0IiwgImNvbmZpZ0tleSIsICJkZWZhdWx0IiwgIm9wdGlvbnNfZGVmYXVsdCIsICJvb3VpQ29uZmlybVdpdGhTdHlsZSIsICJfcmVmIiwgIl9hc3luY1RvR2VuZXJhdG9yIiwgIm1lc3NhZ2UiLCAibW9kdWxlTmFtZSIsICJyZXF1aXJlMiIsICJtdyIsICJsb2FkZXIiLCAidXNpbmciLCAiY29uZmlybSIsICJlcnJvciIsICJsb2ciLCAid2FybiIsICJ3aW5kb3ciLCAiX3giLCAiYXBwbHkiLCAiYXJndW1lbnRzIiwgImZpeENoZWNrYm94IiwgIndnQ2Fub25pY2FsU3BlY2lhbFBhZ2VOYW1lIiwgIndnV2lraUlEIiwgImNvbmZpZyIsICJnZXQiLCAiaW50ZXJ3aWtpSGlzdG9yeSIsICJkb2N1bWVudCIsICJxdWVyeVNlbGVjdG9yIiwgImludGVyd2lraVRlbXBsYXRlcyIsICJjaGVja2VkIiwgImRpc2FibGVkIiwgImZvcm0iLCAiYWRkRXZlbnRMaXN0ZW5lciIsICJfcmVmMiIsICJldmVudCIsICJwcmV2ZW50RGVmYXVsdCIsICJjb25maXJtZWQiLCAic3VibWl0IiwgIl94MiIsICJmaXhTdW1tYXJ5IiwgImRlZmF1bHRTdW1tYXJ5IiwgImRlZmF1bHRGaWxlSW1wb3J0U3VtbWFyeSIsICJjb25jYXQiLCAidXNlck5hbWVQcmVmaXhJbnB1dCIsICJ1cGxvYWRMb2dDb21tZW50SW5wdXQiLCAiaW1wb3J0VXBsb2FkUHJlZml4IiwgInZhbHVlIiwgImludGVyd2lraUxvZ0NvbW1lbnRJbnB1dCIsICJpbnRlcndpa2lQcmVmaXhTZWxlY3QiLCAiYXNzaWduS25vd25Vc2VycyIsICJxdWVyeVNlbGVjdG9yQWxsIiwgImxlbmd0aCIsICJfaXRlcmF0b3IiLCAiX2NyZWF0ZUZvck9mSXRlcmF0b3JIZWxwZXIiLCAiX3N0ZXAiLCAicyIsICJuIiwgImRvbmUiLCAiY2hlY2tCb3giLCAiZXJyIiwgImUiLCAiZiIsICJ1c2VySlMiLCAiY29uZmlnS2V5MiIsICJzZXQiXQp9Cg==
