// 按需加载小工具（ext.gadget.Navigation_popupsLazy）使用的运行时 API。
import {
	anyChild,
	autoClickToken,
	entify,
	getJsObj,
	isRegExp,
	isString,
	joinPath,
	literalizeRegex,
	simplePrintf,
} from './tools';
import {
	completedNavpopTask,
	insertPreview,
	mouseOverWikiLink2,
	newNavpopup,
	pendingNavpopTask,
	setupTooltips,
} from './actions';
import {getRevisionContent, getRevisionContentModel} from './revisionContent';
import {popupString, tprintf} from './strings';
import PopupPreview from './components/PopupPreview.vue';
import {Title} from './titles';
import {generalLink} from './links';
import {getMwApi} from './init';
import {getPageInfo} from './pageinfo';
import {getPageWithCaching} from './getpage';
import {getPopupStateById} from './popupState';
import {getValueOf} from './options';
import {pg} from './pg';
import {runStopPopupTimer} from './mouseout';
import {startDownload} from './downloader';

const runtime = {
	pg,
	Title,
	anyChild,
	autoClickToken,
	entify,
	getJsObj,
	isRegExp,
	isString,
	joinPath,
	literalizeRegex,
	simplePrintf,
	getValueOf,
	popupString,
	tprintf,
	completedNavpopTask,
	insertPreview,
	mouseOverWikiLink2,
	newNavpopup,
	pendingNavpopTask,
	setupTooltips,
	generalLink,
	getMwApi,
	getPageWithCaching,
	getPageInfo,
	getPopupStateById,
	getRevisionContent,
	getRevisionContentModel,
	startDownload,
	runStopPopupTimer,
	PopupPreview,
};

export {runtime};
