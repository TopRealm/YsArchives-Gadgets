// 链接模型生成（原 links.js）：输出 Vue 可直接渲染的 PopupLinkModel，而非 HTML 字符串。
import type {Dow, WikiParams} from './types';
import type {NavNode, PopupLinkModel} from './popupState';
import {Title, parseParams, safeDecodeURI} from './titles';
import {abortAllDownloads, startDownload} from './downloader';
import {anyChild, autoClickToken, decodeEntities, getJsObj, simplePrintf} from './tools';
import {getMwApi, setupCache} from './init';
import {popupString, tprintf} from './strings';
import type {Navpopup} from './navpopup';
import {getValueOf} from './options';
import type {navlinkTag} from './navlinks';
import {pg} from './pg';
import {setupTooltips} from './actions';

// 链接描述对象（原版为松散对象桶；print 回调传入的 navlinkTag 与各接口字段同构）
interface WikiLinkArgs {
	article: Title;
	action: string;
	text: string;
	oldid?: string | null | undefined;
	diff?: string | null | undefined;
	rcid?: string | null | undefined;
	newWin?: boolean | null | undefined;
	noPopup?: number | null | undefined;
}
interface TitledWikiLinkArgs {
	article: Title;
	action: string;
	text?: string | undefined;
	title?: string | undefined;
	oldid?: string | null | undefined;
	actionName?: string | undefined;
	className?: string | null | undefined;
	newWin?: boolean | null | undefined;
	noPopup?: number | null | undefined;
}
interface TitledDiffLinkArgs {
	article: Title;
	from?: string | null | undefined;
	to?: string | null | undefined;
	text?: string | undefined;
	title?: string | undefined;
	newWin?: boolean | null | undefined;
	noPopup?: number | null | undefined;
}
interface GeneralLinkArgs {
	url?: string | undefined;
	text?: string | null | undefined;
	title?: string | null | undefined;
	className?: string | null | undefined;
	newWin?: boolean | null | undefined;
	noPopup?: number | null | undefined;
	action?: (() => void | Promise<void>) | undefined;
}
interface SpecialLinkArgs {
	article: Title;
	specialpage: string;
	text: string;
	sep?: string | undefined;
	newWin?: boolean | null | undefined;
	noPopup?: number | null | undefined;
}
interface MenuLinkArgs {
	id: string;
	text: string;
	noPopup?: number | null | undefined;
}
interface HistoryLinkArgs extends MenuLinkArgs {
	article: Title;
	newWin?: boolean | null | undefined;
}
interface ArticleLinkArgs {
	article: Title;
	text: string;
	newWin?: boolean | null | undefined;
	noPopup?: number | null | undefined;
}
interface ChangeLinkTargetArgs {
	newTarget?: string | null | undefined;
	oldTarget: string;
	text: string;
	hint?: string | undefined;
	summary: string;
	clickButton: string;
	minor?: boolean | null | undefined;
	watch?: string | boolean | null | undefined;
	title?: string | undefined;
	newWin?: boolean | null | undefined;
	alsoChangeLabel?: boolean | undefined;
}
// navlinkTag 以 print 回调进入 links 模块时的字段视图：
// id/article/action/text 由 navlinks 的 linkTypes 分支在调用前保证齐备
export interface NavlinkPrintArgs {
	id: string;
	article: Title;
	action: string;
	text: string;
	oldid?: string | null | undefined;
	diff?: string | null | undefined;
	rcid?: string | null | undefined;
	newWin?: boolean | null | undefined;
	noPopup?: number | null | undefined;
	title?: string | undefined;
	actionName?: string | undefined;
	className?: string | null | undefined;
	sep?: string | undefined;
	specialpage: string;
	from?: string | null | undefined;
	to?: string | null | undefined;
}
interface HistoryEdit {
	oldid: number | string;
	editor: string | undefined;
}
interface HistoryInfo {
	edits?: HistoryEdit[];
	userName?: string | null | undefined;
	myLastEdit?: {index: number; oldid: number | string; previd: number | string | null};
	firstNewEditor?: {index: number; oldid: number | string; previd: number | string | null};
}
interface HistoryStuff {
	page: string;
	newWin: Window | null;
}

const applyPopupShortcut = (link: PopupLinkModel, key: string): PopupLinkModel => {
	if (!getValueOf('popupShortcutKeys')) {
		return link;
	}
	const keyLabel = key === ' ' ? popupString('spacebar') : key;
	return {
		...link,
		shortcut: key,
		title: link.title ? `${link.title} [${keyLabel}]` : link.title,
	};
};

const titledDiffLink = (l: TitledDiffLinkArgs): PopupLinkModel | null => {
	return titledWikiLink({
		article: l.article,
		action: `${l.to}&oldid=${l.from}`,
		newWin: l.newWin,
		noPopup: l.noPopup,
		text: l.text,
		title: l.title,
		/* hack: no oldid here */
		actionName: 'diff',
	});
};
const wikiLink = (l: WikiLinkArgs): PopupLinkModel | null => {
	// {article:article, action:action, text:text, oldid, newid}) {
	if (!(typeof l.article === 'object' && typeof l.action === 'string' && typeof l.text === 'string')) {
		return null;
	}
	if (l.oldid === undefined) {
		l.oldid = null;
	}
	const savedOldid = l.oldid;
	if (!/^(edit|view|revert)$/.test(l.action)) {
		l.oldid = null;
	}
	let hint = popupString(`${l.action}Hint`); // revertHint etc etc etc
	// 原版传 Title 经 decodeURI 隐式字符串化，等价于 String()
	const oldidData = [l.oldid, safeDecodeURI(String(l.article))];
	let revisionString = tprintf('revision %s of %s', oldidData);
	log(`revisionString=${revisionString}`);
	switch (l.action) {
		case 'edit&section=new':
			hint = popupString('newSectionHint');
			break;
		case 'edit&undo=':
			if (l.diff && l.diff !== 'prev' && savedOldid) {
				l.action += `${l.diff}&undoafter=${savedOldid}`;
			} else if (savedOldid) {
				l.action += savedOldid;
			}
			hint = popupString('undoHint');
			break;
		case 'revert': {
			const p = parseParams(pg.current.link!.href);
			l.action = `edit&autoclick=wpSave&actoken=${autoClickToken()}&autoimpl=${popupString(
				'autoedit_version'
			)}&autosummary=${revertSummary(l.oldid, p.diff)}`;
			if (p.diff === 'prev') {
				l.action += '&direction=prev';
				revisionString = tprintf('the revision prior to revision %s of %s', oldidData);
			}
			if (getValueOf('popupRevertSummaryPrompt')) {
				l.action += '&autosummaryprompt=true';
			}
			if (getValueOf('popupMinorReverts')) {
				l.action += '&autominor=true';
			}
			log(`revisionString is now ${revisionString}`);
			break;
		}
		case 'markpatrolled':
			l.action = `markpatrolled&rcid=${l.rcid}`;
	}
	if (hint) {
		hint = l.oldid ? simplePrintf(hint, [revisionString]) : simplePrintf(hint, [safeDecodeURI(String(l.article))]);
	} else {
		hint = safeDecodeURI(`${l.article}&action=${l.action}`) + l.oldid ? `&oldid=${l.oldid}` : '';
	}
	return titledWikiLink({
		article: l.article,
		action: l.action,
		text: l.text,
		newWin: l.newWin,
		title: hint,
		oldid: l.oldid,
		noPopup: l.noPopup,
	});
};
const revertSummary = (oldid: string | null, diff?: string | null) => {
	let ret = '';
	ret = diff === 'prev' ? getValueOf('popupQueriedRevertToPreviousSummary') : getValueOf('popupQueriedRevertSummary');
	return `${ret}&autorv=${oldid}`;
};
const titledWikiLink = (l: TitledWikiLinkArgs): PopupLinkModel | null => {
	// possible properties of argument:
	// article, action, text, title, oldid, actionName, className, noPopup
	// oldid = null is fine here
	// article and action are mandatory args
	if (l.article === undefined || l.action === undefined) {
		errlog('got undefined article or action in titledWikiLink');
		return null;
	}
	const base = pg.wiki.titlebase + l.article.urlString();
	let url = base;
	if (l.actionName === undefined || !l.actionName) {
		l.actionName = 'action';
	}
	// no need to add &action=view, and this confuses anchors
	if (l.action !== 'view') {
		url = `${base}&${l.actionName}=${l.action}`;
	}
	if (l.oldid !== undefined && l.oldid) {
		url += `&oldid=${l.oldid}`;
	}
	let cssClass = pg.misc.defaultNavlinkClassname;
	if (l.className !== undefined && l.className) {
		cssClass = l.className;
	}
	return generalNavLink({
		url,
		newWin: l.newWin,
		title: l.title === undefined ? null : l.title,
		text: l.text === undefined ? null : l.text,
		className: cssClass,
		noPopup: l.noPopup,
	});
};
pg.fn.getLastContrib = (wikipage: string, newWin: Window | null) => {
	getHistoryInfo(wikipage, (x: HistoryInfo) => {
		processLastContribInfo(x, {page: wikipage, newWin});
	});
};
const processLastContribInfo = (info: HistoryInfo, stuff: HistoryStuff) => {
	if (!info.edits || info.edits.length === 0) {
		void mw.notify('Popups: an odd thing happened. Please retry.', {tag: 'popups', type: 'error'});
		return;
	}
	if (!info.firstNewEditor) {
		void mw.notify(tprintf('Only found one editor: %s made %s edits', [info.edits[0]!.editor, info.edits.length]), {
			tag: 'popups',
			type: 'error',
		});
		return;
	}
	const newUrl = `${pg.wiki.titlebase + new Title(stuff.page).urlString()}&diff=cur&oldid=${
		info.firstNewEditor.oldid
	}`;
	displayUrl(newUrl, stuff.newWin);
};
pg.fn.getDiffSinceMyEdit = (wikipage: string, newWin: Window | null) => {
	getHistoryInfo(wikipage, (x: HistoryInfo) => {
		processDiffSinceMyEdit(x, {page: wikipage, newWin});
	});
};
const processDiffSinceMyEdit = (info: HistoryInfo, stuff: HistoryStuff) => {
	if (!info.edits || info.edits.length === 0) {
		void mw.notify('Popups: something fishy happened. Please try again.', {tag: 'popups', type: 'error'});
		return;
	}
	const friendlyName = stuff.page.split('_').join(' ');
	if (!info.myLastEdit) {
		void mw.notify(
			tprintf("Couldn't find an edit by %s\nin the last %s edits to\n%s", [
				info.userName,
				getValueOf('popupHistoryLimit'),
				friendlyName,
			]),
			{tag: 'popups', type: 'error'}
		);
		return;
	}
	if (info.myLastEdit.index === 0) {
		void mw.notify(tprintf('%s seems to be the last editor to the page %s', [info.userName, friendlyName]), {
			type: 'error',
		});
		return;
	}
	const newUrl = `${pg.wiki.titlebase + new Title(stuff.page).urlString()}&diff=cur&oldid=${info.myLastEdit.oldid}`;
	displayUrl(newUrl, stuff.newWin);
};
const displayUrl = (url: string, newWin: Window | null) => {
	if (newWin) {
		window.open(url);
	} else {
		document.location = url;
	}
};
pg.fn.purgePopups = () => {
	processAllPopups(true);
	setupCache(); // deletes all cached items (not browser cached, though...)
	pg.option = {} as import('./types').PgOption;
	abortAllDownloads();
};
const processAllPopups = (nullify: boolean, banish?: boolean) => {
	for (let i = 0; pg.current.links && i < pg.current.links.length; ++i) {
		const link = pg.current.links[i]!;
		if (!link.navpopup) {
			continue;
		}
		const navpop = link.navpopup;
		if (nullify) {
			navpop.destroy();
			link.navpopup = null as unknown as Navpopup;
		} else if (banish) {
			navpop.banish();
		}
		link.simpleNoMore = false;
	}
};
pg.fn.disablePopups = () => {
	processAllPopups(false, true);
	setupTooltips(null, true);
};
pg.fn.togglePreviews = () => {
	processAllPopups(true, true);
	pg.option.simplePopups = !pg.option.simplePopups;
	abortAllDownloads();
};
const magicWatchLink = function magicWatchLink(this: navlinkTag, l: WikiLinkArgs): PopupLinkModel | null {
	const link = wikiLink(l);
	if (!link) {
		return null;
	}
	const title = l.article.toString(true);
	const action = this.id;
	return {
		...link,
		action: (): void => {
			void pg.fn.modifyWatchlist(title, action ?? '');
		},
	};
};
pg.fn.modifyWatchlist = async (title: string, action: string) => {
	const reqData: WikiParams = {
		action: 'watch',
		formatversion: '2',
		titles: title,
		uselang: mw.config.get('wgUserLanguage'),
	};
	if (action === 'unwatch') {
		reqData.unwatch = true;
	}
	// Load the Addedwatchtext or Removedwatchtext message and show it
	const mwTitle = mw.Title.newFromText(title);
	let messageName;
	if (mwTitle && mwTitle.getNamespaceId() > 0 && mwTitle.getNamespaceId() % 2 === 1) {
		messageName = action === 'watch' ? 'addedwatchtext-talk' : 'removedwatchtext-talk';
	} else {
		messageName = action === 'watch' ? 'addedwatchtext' : 'removedwatchtext';
	}
	await getMwApi().postWithToken('watch', reqData);
	await getMwApi().loadMessagesIfMissing([messageName]);
	// Messages that can be used here:
	// * see string.js
	// * for more information
	// 原版先 parseDom 再交给 notify 渲染，直接传 Message 由 notify 渲染，效果一致
	void mw.notify(mw.message(messageName, title), {tag: 'popups'});
};
const magicHistoryLink = (l: HistoryLinkArgs): PopupLinkModel | null => {
	let title = '';
	let action: (() => void) | undefined;
	const wikipage = l.article.toString(true);
	switch (l.id) {
		case 'lastContrib':
			action = () => {
				pg.fn.getLastContrib(wikipage, l.newWin ? window : null);
			};
			title = popupString('lastContribHint');
			break;
		case 'sinceMe':
			action = () => {
				pg.fn.getDiffSinceMyEdit(wikipage, l.newWin ? window : null);
			};
			title = popupString('sinceMeHint');
			break;
	}
	return generalNavLink({
		newWin: false,
		title,
		text: l.text,
		noPopup: l.noPopup,
		action,
	});
};
const popupMenuLink = (l: MenuLinkArgs): PopupLinkModel | null => {
	const title = popupString(simplePrintf('%sHint', [l.id]));
	const actions: Record<string, () => void> = {
		togglePreviews: () => {
			pg.fn.togglePreviews();
		},
		disablePopups: () => {
			pg.fn.disablePopups();
		},
		purgePopups: () => {
			pg.fn.purgePopups();
		},
	};
	return generalNavLink({
		newWin: false,
		title,
		text: l.text,
		noPopup: l.noPopup,
		action: actions[l.id],
	});
};
const specialLink = (l: SpecialLinkArgs): PopupLinkModel | null => {
	// properties: article, specialpage, text, sep
	if (l.specialpage === undefined || !l.specialpage) {
		return null;
	}
	const base = `${pg.wiki.titlebase + mw.config.get('wgFormattedNamespaces')[pg.nsSpecialId!]}:${l.specialpage}`;
	const sep = l.sep ?? '&target=';
	let article = l.article.urlString({
		keepSpaces: l.specialpage === 'Search',
	});
	let hint = popupString(`${l.specialpage}Hint`);
	switch (l.specialpage) {
		case 'Log':
			switch (sep) {
				case '&user=':
					hint = popupString('userLogHint');
					break;
				case '&type=block&page=':
					hint = popupString('blockLogHint');
					break;
				case '&page=':
					hint = popupString('pageLogHint');
					break;
				case '&type=protect&page=':
					hint = popupString('protectLogHint');
					break;
				case '&type=delete&page=':
					hint = popupString('deleteLogHint');
					break;
				default:
					log(`Unknown log type, sep=${sep}`);
					hint = 'Missing hint (FIXME)';
			}
			break;
		case 'PrefixIndex':
			article += '/';
			break;
	}
	hint = hint
		? simplePrintf(hint, [safeDecodeURI(l.article.toString())])
		: safeDecodeURI(`${l.specialpage}:${l.article}`);
	const url = base + sep + article;
	return generalNavLink({
		url,
		title: hint,
		text: l.text,
		newWin: l.newWin,
		noPopup: l.noPopup,
	});
};
const generalLink = (l: GeneralLinkArgs): PopupLinkModel => {
	// l.url, l.text, l.title, l.newWin, l.className, l.noPopup, l.action
	let newWin: boolean | null | undefined = l.newWin;
	newWin ??= getValueOf('popupNewWindows');
	const model: PopupLinkModel = {
		label: decodeEntities(l.text ?? ''),
		newWindow: Boolean(newWin),
		noPopup: Boolean(l.noPopup),
	};
	if (l.url) {
		model.href = l.url;
	}
	if (l.title) {
		model.title = l.title;
	}
	if (l.className) {
		model.className = l.className;
	}
	if (l.action) {
		model.action = l.action;
	}
	return model;
};
const changeLinkTargetLink = (x: ChangeLinkTargetArgs): PopupLinkModel | null => {
	// newTarget, text, hint, summary, clickButton, minor, title (optional), alsoChangeLabel {
	if (x.newTarget) {
		log(`changeLinkTargetLink: newTarget=${x.newTarget}`);
	}
	if (x.oldTarget !== decodeURIComponent(x.oldTarget)) {
		log(`This might be an input problem: ${x.oldTarget}`);
	}
	// FIXME: first character of page title as well as namespace should be case insensitive
	// eg [[:category:X1]] and [[:Category:X1]] are equivalent
	// this'll break if charAt(0) is nasty
	const cA = mw.util.escapeRegExp(x.oldTarget);
	let chs = cA.charAt(0).toUpperCase();
	chs = `[${chs}${chs.toLowerCase()}]`;
	let currentArticleRegexBit = chs + cA.slice(1);
	currentArticleRegexBit = currentArticleRegexBit
		.split(/[ _]+|%20/g)
		.join('(?:[_ ]+|%20)')
		.split(String.raw`\(`)
		.join(String.raw`(?:%28|\()`)
		.split(String.raw`\)`)
		.join(String.raw`(?:%29|\))`); // why does this need to match encoded strings ? links in the document ?

	// leading and trailing space should be ignored, and anchor bits optional:
	currentArticleRegexBit = `\\s*(${currentArticleRegexBit}(?:#[^\\[\\|]*)?)\\s*`;
	// e.g. Computer (archaic) -> \s*([Cc]omputer[_ ](?:%2528|\()archaic(?:%2528|\)))\s*
	// autoedit=s~\[\[([Cc]ad)\]\]~[[Computer-aided%20design|$1]]~g;s~\[\[([Cc]AD)[|]~[[Computer-aided%20design|~g
	const title = x.title || mw.config.get('wgPageName').split('_').join(' ');
	const lk = titledWikiLink({
		article: new Title(title),
		newWin: x.newWin,
		action: 'edit',
		text: x.text,
		title: x.hint,
		className: 'popup_change_title_link',
	});
	if (!lk?.href) {
		return null;
	}
	let cmd = '';
	if (x.newTarget) {
		// escape '&' and other nasties
		const t = x.newTarget;
		const s = mw.util.escapeRegExp(x.newTarget);
		if (x.alsoChangeLabel) {
			cmd += `s~\\[\\[${currentArticleRegexBit}\\]\\]~[[${t}]]~g;`;
			cmd += `s~\\[\\[${currentArticleRegexBit}[|]~[[${t}|~g;`;
			cmd += `s~\\[\\[${s}\\|${s}\\]\\]~[[${t}]]~g`;
		} else {
			cmd += `s~\\[\\[${currentArticleRegexBit}\\]\\]~[[${t}|$1]]~g;`;
			cmd += `s~\\[\\[${currentArticleRegexBit}[|]~[[${t}|~g;`;
			cmd += `s~\\[\\[${s}\\|${s}\\]\\]~[[${t}]]~g`;
		}
	} else {
		cmd += `s~\\[\\[${currentArticleRegexBit}\\]\\]~$1~g;`;
		cmd += `s~\\[\\[${currentArticleRegexBit}[|](.*?)\\]\\]~$2~g`;
	}
	// Build query
	cmd = `autoedit=${encodeURIComponent(cmd)}`;
	cmd += `&autoclick=${encodeURIComponent(x.clickButton)}&actoken=${encodeURIComponent(autoClickToken())}`;
	// 原版 null 走空串分支，其余值（含 undefined）经字符串化等价
	cmd += x.minor === null ? '' : `&autominor=${encodeURIComponent(String(x.minor))}`;
	cmd += x.watch === null ? '' : `&autowatch=${encodeURIComponent(String(x.watch))}`;
	cmd += `&autosummary=${encodeURIComponent(x.summary)}`;
	cmd += `&autoimpl=${encodeURIComponent(popupString('autoedit_version'))}`;
	return {
		...lk,
		href: `${lk.href}&${cmd}`,
	};
};
const redirLink = (redirMatch: string, article: Title): NavNode[] => {
	// NB redirMatch is in wikiText
	const nodes: NavNode[] = [];
	if (getValueOf('popupAppendRedirNavLinks') && getValueOf('popupNavLinks')) {
		nodes.push({type: 'hr'});
		if (getValueOf('popupFixRedirs')) {
			nodes.push({type: 'text', text: popupString('Redirects to: (Fix ')});
			log(`redirLink: newTarget=${redirMatch}`);
			const targetLink = changeLinkTargetLink({
				newTarget: redirMatch,
				text: popupString('target'),
				hint: popupString('Fix this redirect, changing just the link target'),
				summary: simplePrintf(getValueOf('popupFixRedirsSummary'), [article.toString(), redirMatch]),
				oldTarget: article.toString(),
				clickButton: getValueOf('popupRedirAutoClick'),
				minor: true,
				watch: getValueOf('popupWatchRedirredPages'),
			});
			if (targetLink) {
				nodes.push({type: 'link', link: applyPopupShortcut(targetLink, 'R')});
			}
			nodes.push({type: 'text', text: popupString(' or ')});
			const targetLabelLink = changeLinkTargetLink({
				newTarget: redirMatch,
				text: popupString('target & label'),
				hint: popupString('Fix this redirect, changing the link target and label'),
				summary: simplePrintf(getValueOf('popupFixRedirsSummary'), [article.toString(), redirMatch]),
				oldTarget: article.toString(),
				clickButton: getValueOf('popupRedirAutoClick'),
				minor: true,
				watch: getValueOf('popupWatchRedirredPages'),
				alsoChangeLabel: true,
			});
			if (targetLabelLink) {
				nodes.push({type: 'link', link: applyPopupShortcut(targetLabelLink, 'R')});
			}
			nodes.push({type: 'text', text: popupString(')')});
		} else {
			nodes.push({type: 'text', text: popupString('Redirects') + popupString(' to ')});
		}
		return nodes;
	}
	nodes.push({type: 'break'});
	nodes.push({type: 'text', text: ` ${popupString('Redirects')}${popupString(' to ')}`});
	const link = titledWikiLink({
		article: new Title().fromWikiText(redirMatch),
		action: 'view' /* FIXME: newWin */,
		text: safeDecodeURI(redirMatch),
		title: popupString('Bypass redirect'),
	});
	if (link) {
		nodes.push({type: 'link', link});
	}
	return nodes;
};
const arinLink = (l: ArticleLinkArgs): PopupLinkModel | null => {
	if (!saneLinkCheck(l)) {
		return null;
	}
	if (!l.article.isIpUser() || !pg.wiki.wikimedia) {
		return null;
	}
	const uN = l.article.userName();
	return generalNavLink({
		url: `http://ws.arin.net/cgi-bin/whois.pl?queryinput=${encodeURIComponent(String(uN))}`,
		newWin: l.newWin,
		title: tprintf('Look up %s in ARIN whois database', [uN]),
		text: l.text,
		noPopup: 1,
	});
};
const toolDbName = (cookieStyle?: boolean) => {
	let ret = mw.config.get('wgDBname');
	if (!cookieStyle) {
		ret += '_p';
	}
	return ret;
};
// 类型谓词仅为消费端收窄，运行时与原版布尔检查一致
const saneLinkCheck = (l: ArticleLinkArgs): l is ArticleLinkArgs => {
	if (typeof l.article !== 'object' || typeof l.text !== 'string') {
		return false;
	}
	return true;
};
const editCounterLink = (l: ArticleLinkArgs): PopupLinkModel | null => {
	if (!saneLinkCheck(l)) {
		return null;
	}
	if (!pg.wiki.wikimedia) {
		return null;
	}
	const uN = l.article.userName();
	const tool = getValueOf('popupEditCounterTool');
	let url;
	const defaultToolUrl = '//tools.wmflabs.org/supercount/index.php?user=$1&project=$2.$3';
	switch (tool) {
		case 'custom':
			url = simplePrintf(getValueOf('popupEditCounterUrl'), [encodeURIComponent(String(uN)), toolDbName()]);
			break;
		default: {
			const theWiki = pg.wiki.hostname.split('.');
			url = simplePrintf(defaultToolUrl, [encodeURIComponent(String(uN)), theWiki[0], theWiki[1]]);
		}
	}
	return generalNavLink({
		url,
		title: tprintf('editCounterLinkHint', [uN]),
		newWin: l.newWin,
		text: l.text,
		noPopup: 1,
	});
};
const editorListLink = (l: ArticleLinkArgs): PopupLinkModel | null => {
	if (!saneLinkCheck(l)) {
		return null;
	}
	const article = l.article.articleFromTalkPage() || l.article;
	const url = `https://xtools.wmflabs.org/articleinfo/${encodeURI(
		pg.wiki.hostname
	)}/${article.urlString()}?uselang=${mw.config.get('wgUserLanguage')}`;
	return generalNavLink({
		url,
		title: tprintf('editorListHint', [article]),
		newWin: l.newWin,
		text: l.text,
		noPopup: 1,
	});
};
const generalNavLink = (l: GeneralLinkArgs): PopupLinkModel => {
	l.className ??= 'popupNavLink';
	return generalLink(l);
};
const getHistoryInfo = (wikipage: string, whatNext?: (info: HistoryInfo) => void) => {
	log('getHistoryInfo');
	getHistory(
		wikipage,
		whatNext
			? (d: Dow) => {
					whatNext(processHistory(d));
				}
			: processHistory
	);
};
const getHistory = (wikipage: string, onComplete: (d: Dow) => void) => {
	log('getHistory');
	const url = `${pg.wiki.apiwikibase}?format=json&formatversion=2&action=query&prop=revisions&titles=${new Title(
		wikipage
	).urlString()}&rvlimit=${getValueOf('popupHistoryLimit')}`;
	log(`getHistory: url=${url}`);
	return startDownload(url, `${pg.idNumber}history`, onComplete);
};
const processHistory = (download: Dow) => {
	const jsobj = getJsObj(download.data!);
	try {
		const {revisions} = anyChild(jsobj.query.pages);
		const edits: HistoryEdit[] = [];
		for (const revision of revisions) {
			edits.push({
				oldid: revision.revid,
				editor: revision.user,
			});
		}
		log(`processed ${edits.length} edits`);
		return finishProcessHistory(edits, mw.config.get('wgUserName'));
	} catch {
		log('Something went wrong with JSON business');
		return finishProcessHistory([]);
	}
};
const finishProcessHistory = (edits: HistoryEdit[], userName?: string | null) => {
	const histInfo: HistoryInfo = {};
	histInfo.edits = edits;
	histInfo.userName = userName;
	for (let i = 0; i < edits.length; ++i) {
		if (histInfo.myLastEdit === undefined && userName && edits[i]!.editor === userName) {
			histInfo.myLastEdit = {
				index: i,
				oldid: edits[i]!.oldid,
				previd: i === 0 ? null : edits[i - 1]!.oldid,
			};
		}
		if (histInfo.firstNewEditor === undefined && edits[i]!.editor !== edits[0]!.editor) {
			histInfo.firstNewEditor = {
				index: i,
				oldid: edits[i]!.oldid,
				previd: i === 0 ? null : edits[i - 1]!.oldid,
			};
		}
	}
	// pg.misc.historyInfo=histInfo;
	return histInfo;
};

export {
	applyPopupShortcut,
	arinLink,
	changeLinkTargetLink,
	displayUrl,
	editCounterLink,
	editorListLink,
	finishProcessHistory,
	generalLink,
	generalNavLink,
	getHistory,
	getHistoryInfo,
	magicHistoryLink,
	magicWatchLink,
	popupMenuLink,
	processAllPopups,
	processDiffSinceMyEdit,
	processHistory,
	processLastContribInfo,
	redirLink,
	revertSummary,
	saneLinkCheck,
	specialLink,
	titledDiffLink,
	titledWikiLink,
	toolDbName,
	wikiLink,
};
