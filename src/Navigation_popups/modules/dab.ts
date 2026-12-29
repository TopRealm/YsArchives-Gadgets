// 消歧义与红链处理（原 dab.js）：输出链接模型而非 HTML 字符串。
import type {FixDabModel, PopupLinkModel} from './popupState';
import {Title, isDisambig} from './titles';
import {popupString, tprintf} from './strings';
import type {Navpopup} from './navpopup';
import {changeLinkTargetLink} from './links';
import {getValueOf} from './options';
import {pg} from './pg';
import {simplePrintf} from './tools';

const retargetDab = (
	newTarget: string,
	oldTarget: Title,
	friendlyCurrentArticleName: string,
	titleToEdit?: string
): PopupLinkModel | null => {
	log(`retargetDab: newTarget=${newTarget} oldTarget=${oldTarget}`);
	return changeLinkTargetLink({
		newTarget,
		text: newTarget.split(' ').join('&nbsp;'),
		hint: tprintf('disambigHint', [newTarget]),
		summary: simplePrintf(getValueOf('popupFixDabsSummary'), [friendlyCurrentArticleName, newTarget]),
		clickButton: getValueOf('popupDabsAutoClick'),
		minor: true,
		// 原版传 Title 经 escapeRegExp/decodeURIComponent 隐式字符串化，等价于 toString()
		oldTarget: oldTarget.toString(),
		watch: getValueOf('popupWatchDisambiggedPages'),
		title: titleToEdit,
	});
};
const linkKey = (link: PopupLinkModel): string => {
	return `${link.label}\u0000${link.href ?? ''}`;
};
const rmDupesFromSortedList = (list: PopupLinkModel[]): PopupLinkModel[] => {
	const ret: PopupLinkModel[] = [];
	let lastKey: string | null = null;
	for (const element of list) {
		const key = linkKey(element);
		if (key !== lastKey) {
			ret.push(element);
			lastKey = key;
		}
	}
	return ret;
};
const listLinks = (wikitext: string, oldTarget: Title, titleToEdit?: string): PopupLinkModel[] => {
	// mediawiki strips trailing spaces, so we do the same
	// testcase: {@link https://en.wikipedia.org/w/index.php?title=Radial&oldid=97365633}
	const reg = /\[\[([^|]*?) *(\||]])/gi;
	let ret: PopupLinkModel[] = [];
	const splitted = wikitext.split(reg);
	// ^[a-z]+ should match interwiki links, hopefully (case-insensitive)
	// and ^[a-z]* should match those and [[:Category...]] style links too
	const omitRegex = /^[a-z]*:|^[Ss]pecial:|^[Ii]mage|^[Cc]ategory/;
	const friendlyCurrentArticleName = oldTarget.toString();
	const wikPos = getValueOf('popupDabWiktionary');
	for (let i = 1; i < splitted.length; i += 3) {
		const s = splitted[i];
		if (typeof s === 'string' && s.length > 0 && !omitRegex.test(s)) {
			const link = retargetDab(s, oldTarget, friendlyCurrentArticleName, titleToEdit);
			if (link) {
				ret.push(link);
			}
		} /* if */
	} /* for loop */
	ret.sort((x, y) => {
		const xKey = linkKey(x);
		const yKey = linkKey(y);
		return xKey === yKey ? 0 : xKey < yKey ? -1 : 1;
	});
	ret = rmDupesFromSortedList(ret);
	if (wikPos) {
		const wikTarget = `wiktionary:${friendlyCurrentArticleName.replace(/^(.+)\s+\([^)]+\)\s*$/, '$1')}`;
		const wikLink = retargetDab(wikTarget, oldTarget, friendlyCurrentArticleName, titleToEdit);
		if (wikLink) {
			if (wikPos.toLowerCase() === 'first') {
				ret.unshift(wikLink);
			} else {
				ret.push(wikLink);
			}
		}
	}
	const removeLink = changeLinkTargetLink({
		newTarget: null,
		text: popupString('remove this link').split(' ').join('&nbsp;'),
		hint: popupString('remove all links to this disambig page from this article'),
		clickButton: getValueOf('popupDabsAutoClick'),
		oldTarget: oldTarget.toString(),
		summary: simplePrintf(getValueOf('popupRmDabLinkSummary'), [friendlyCurrentArticleName]),
		watch: getValueOf('popupWatchDisambiggedPages'),
		title: titleToEdit,
	});
	if (removeLink) {
		ret.push(removeLink);
	}
	return ret;
};
const makeFixDab = (data: string, navpop: Navpopup): FixDabModel | null => {
	// grab title from parent popup if there is one; default exists in changeLinkTargetLink
	const titleToEdit = navpop.parentPopup && navpop.parentPopup.article.toString();
	const list = listLinks(data, navpop.originalArticle, titleToEdit);
	if (list.length === 0) {
		log('listLinks returned empty list');
		return null;
	}
	return {
		label: popupString('Click to disambiguate this link to:'),
		links: list,
	};
};
const makeFixDabs = (wikiText: string, navpop: Navpopup) => {
	if (
		getValueOf('popupFixDabs') &&
		isDisambig(wikiText, navpop.article) &&
		Title.fromURL(location.href).namespaceId() !== pg.nsSpecialId &&
		navpop.article.talkPage()
	) {
		// makeFixDab 返回 null 表示无消歧义链接；静默跳过
		navpop.ui.fixDab = makeFixDab(wikiText, navpop);
	}
};
const popupRedlinkModel = (article: Title): PopupLinkModel | null => {
	return changeLinkTargetLink({
		newTarget: null,
		text: popupString('remove this link').split(' ').join('&nbsp;'),
		hint: popupString('remove all links to this page from this article'),
		clickButton: getValueOf('popupRedlinkAutoClick'),
		oldTarget: article.toString(),
		summary: simplePrintf(getValueOf('popupRedlinkSummary'), [article.toString()]),
	});
};

export {listLinks, makeFixDab, makeFixDabs, popupRedlinkModel, retargetDab, rmDupesFromSortedList};
