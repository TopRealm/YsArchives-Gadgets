// API 预览（原 querypreview.js）：生成结构化 PreviewBlock 供 Vue 渲染页历史、贡献、用户信息等。
import type {HistoryRow, PopupLinkModel, PreviewBlock, UserInfoEntry} from '../../Navigation_popups/modules/popupState';
import {Previewmaker, prepPreviewmaker} from './previewmaker';
import type {Dow} from '../../Navigation_popups/modules/types';
import type {Navpopup} from '../../Navigation_popups/modules/navpopup';
import type {Title} from '../../Navigation_popups/modules/titles';
import {runtime} from 'ext.gadget.Navigation_popups';

const {
	anyChild,
	completedNavpopTask,
	getJsObj,
	getMwApi,
	getPageInfo,
	getPageWithCaching,
	getPopupStateById,
	getRevisionContent,
	getRevisionContentModel,
	getValueOf,
	insertPreview,
	pendingNavpopTask,
	pg,
	popupString,
} = runtime;

// loadAPIPreview / showAPIPreview 支持的查询类型
type QueryPreviewType =
	'backlinks' | 'category' | 'contribs' | 'history' | 'imagepagepreview' | 'imagelinks' | 'revision' | 'userinfo';
// MediaWiki API 返回的 revision 对象（formatversion=2，本模块消费的最小字段集）
interface ApiRevision {
	comment?: string;
	commenthidden?: boolean;
	// 未指定 rvslots 时的旧格式（见 revisionContent.ts）
	content?: string;
	contentmodel?: string;
	minor?: boolean;
	// rvslots=main 时正文位于 slots.main（见 revisionContent.ts）
	slots?: Record<string, {content?: string; contentmodel?: string} | undefined>;
	revid: number;
	timestamp: string;
	title: string;
	user?: string;
	userhidden?: boolean;
}
interface ApiPage {
	imagerepository?: string;
	missing?: boolean;
	revisions?: ApiRevision[];
}
// action=query&list=users|usercontribs|blocks 响应（userinfo 预览）的最小结构
interface ApiUserInfo {
	blockedby?: string;
	blockpartial?: boolean;
	editcount?: number;
	gender?: string;
	groups?: string[];
	invalid?: boolean | '';
	missing?: boolean | '';
	registration?: string;
}
interface ApiGlobalUserInfo {
	groups?: string[];
	hidden?: unknown;
	locked?: unknown;
	unattached?: {wiki: string}[];
}
interface ApiBlock {
	rangeend: string;
	rangestart: string;
	restrictions?: string | string[];
}
interface ApiPreviewQuery {
	backlinks?: {title: string}[];
	blocks?: ApiBlock[];
	categorymembers?: {title: string}[];
	globaluserinfo?: ApiGlobalUserInfo;
	imageusage?: {title: string}[];
	pages?: ApiPage[] | Record<string, ApiPage>;
	users?: ApiUserInfo[];
	usercontribs?: ApiRevision[];
}
interface ApiPreviewResponse {
	query?: ApiPreviewQuery;
	error?: unknown;
	continue?: {blcontinue?: string; cmcontinue?: string; iucontinue?: string};
}

const loadAPIPreview = (queryType: QueryPreviewType, article: Title, navpop: Navpopup) => {
	const art = new runtime.Title(article).urlString();
	let url = `${pg.wiki.apiwikibase}?format=json&formatversion=2&action=query&`;
	let usernameart = '';
	switch (queryType) {
		case 'history':
			url += `titles=${art}&prop=revisions&rvlimit=${getValueOf('popupHistoryPreviewLimit')}`;
			break;
		case 'category':
			url += `list=categorymembers&cmtitle=${art}`;
			break;
		case 'userinfo': {
			const username = new runtime.Title(article).userName();
			// userName() 为 null 时与原版隐式转 "null" 一样不构成有效用户链接，回退空串
			usernameart = encodeURIComponent(username?.toString() ?? '');
			url += pg.re.ipUser.test(username?.toString() ?? '')
				? `list=blocks&bkprop=range|restrictions&bkip=${usernameart}`
				: `list=users|usercontribs&usprop=blockinfo|groups|editcount|registration|gender&ususers=${usernameart}&meta=globaluserinfo&guiprop=groups|unattached&guiuser=${usernameart}&uclimit=1&ucprop=timestamp&ucuser=${usernameart}`;
			break;
		}
		case 'contribs':
			usernameart = encodeURIComponent(new runtime.Title(article).userName()?.toString() ?? '');
			url += `list=usercontribs&ucuser=${usernameart}&uclimit=${getValueOf('popupContribsPreviewLimit')}`;
			break;
		case 'imagepagepreview': {
			let trail = '';
			if (getValueOf('popupImageLinks')) {
				trail = `&list=imageusage&iutitle=${art}`;
			}
			url += `titles=${art}&prop=revisions|imageinfo&rvprop=content&rvslots=main${trail}`;
			break;
		}
		case 'imagelinks':
			url += `list=imageusage&iutitle=${art}`;
			break;
		case 'backlinks':
			url += `list=backlinks&bltitle=${art}`;
			break;
		case 'revision':
			url += article.oldid ? `revids=${article.oldid}` : `titles=${article.removeAnchor().urlString()}`;
			url +=
				'&prop=revisions|pageprops|info|images|categories&rvprop=ids|timestamp|flags|comment|user|content&rvslots=main&cllimit=max&imlimit=max';
			break;
	}
	pendingNavpopTask(navpop);
	const callback = (download: Dow) => {
		try {
			const {query, error, continue: more}: ApiPreviewResponse = getJsObj(download.data ?? '');
			if (error || !query) {
				navpop.previewFailed();
				return;
			}
			const show = () => {
				showAPIPreview(queryType, article, download, navpop, query, more);
				if (!navpop.ui.failed) {
					completedNavpopTask(navpop);
				}
			};
			if (queryType === 'userinfo') {
				const messages = userGroupMessages(query);
				if (messages.length) {
					getMwApi()
						.loadMessagesIfMissing(messages)
						.then(show)
						.fail(() => navpop.previewFailed());
					return;
				}
			}
			show();
		} catch {
			navpop.previewFailed();
		}
	};
	const go = () => {
		try {
			getPageWithCaching(url, callback, navpop);
		} catch {
			navpop.previewFailed();
		}
		return true;
	};
	if (navpop.visible || !getValueOf('popupLazyDownloads')) {
		go();
	} else {
		navpop.addHook(go, 'unhide', 'before', `DOWNLOAD_${queryType}_QUERY_DATA`);
	}
};
const linkList = (
	list: {title: string}[] | undefined,
	heading: string,
	empty: string,
	more?: string,
	backlinks = false
): PreviewBlock[] => {
	if (!Array.isArray(list)) {
		throw new TypeError('Missing link list');
	}
	if (!list.length) {
		return [{kind: 'text', text: popupString(empty)}];
	}
	const titles = list.map(({title}) => {
		if (!title || typeof title !== 'string') {
			throw new TypeError('Missing link title');
		}
		return title;
	});
	if (!backlinks) {
		titles.sort();
	}
	const links = titles.map((title) => {
		const article = new runtime.Title(title);
		return {label: backlinks ? article.toString() : title, href: pg.wiki.titlebase + article.urlString()};
	});
	return [{kind: 'links', heading: popupString(heading), links, suffix: more ? popupString(' and more') : undefined}];
};
const getTimeOffset = () => {
	const tz = mw.user.options.get('timecorrection');
	if (tz && tz.includes('|')) {
		// New format
		return Number.parseInt(tz.split('|')[1], 10);
	}
	return 0;
};
const getTimeZone = () => {
	if (!pg.user.timeZone) {
		const tz = mw.user.options.get('timecorrection');
		pg.user.timeZone = 'UTC';
		if (tz) {
			const tzComponents = tz.split('|');
			if (tzComponents.length === 3 && tzComponents[0] === 'ZoneInfo') {
				[, , pg.user.timeZone] = tzComponents;
			} else {
				errlog(`Unexpected timezone information: ${tz}`);
			}
		}
	}
	return pg.user.timeZone;
};
const useTimeOffset = () => {
	const tz = mw.user.options.get('timecorrection');
	if (tz && !tz.includes('ZoneInfo|')) {
		// System| Default system time, default for users who didn't configure timezone
		// Offset| Manual defined offset by user
		return true;
	}
	return false;
};
const getLocales = () => {
	if (!pg.user.locales) {
		let userLanguage: string = document.querySelector('html')!.getAttribute('lang') ?? ''; // make sure we have HTML locale
		if (getValueOf('popupLocale')) {
			userLanguage = getValueOf('popupLocale');
		} else if (userLanguage === 'en') {
			// en.wp tends to treat this as international english / unspecified
			// but we have more specific settings in user options
			userLanguage = getMWDateFormat() === 'mdy' ? 'en-US' : 'en-GB';
		}
		pg.user.locales = Intl.DateTimeFormat.supportedLocalesOf([userLanguage, navigator.language]);
	}
	return pg.user.locales;
};
const getMWDateFormat = () => {
	return mw.user.options.get('date');
};
const makeLink = (label: string, href: string): PopupLinkModel => {
	return {label, href};
};
const editPreviewTable = (article: Title, h: ApiRevision[], reallyContribs?: boolean): HistoryRow[] => {
	const rows: HistoryRow[] = [];
	let day: string | undefined;
	let curart = article;
	let page: string | undefined;
	const firstRevid = h[0]?.revid;
	for (const [i, element] of h.entries()) {
		if (reallyContribs) {
			page = element.title;
			curart = new runtime.Title(page);
		}
		const minor = Boolean(element.minor);
		const editDate = new Date(element.timestamp);
		const thisDay = formatDateTime(editDate, 'date');
		const thisTime = formatDateTime(editDate, 'time');
		if (thisDay !== day) {
			day = thisDay;
			rows.push({type: 'day', label: thisDay});
		}
		let col1: PopupLinkModel[];
		if (reallyContribs) {
			const revTitle = new runtime.Title(element.title);
			col1 = [
				makeLink(
					popupString('diff'),
					`${pg.wiki.titlebase}${revTitle.urlString()}&diff=prev&oldid=${element.revid}`
				),
				makeLink(popupString('hist'), `${pg.wiki.titlebase}${revTitle.urlString()}&action=history`),
			];
		} else {
			col1 = [
				makeLink(
					popupString('cur'),
					`${pg.wiki.titlebase}${new runtime.Title(curart).urlString()}&diff=${String(firstRevid)}&oldid=${element.revid}`
				),
				makeLink(
					popupString('last'),
					`${pg.wiki.titlebase}${new runtime.Title(curart).urlString()}&diff=prev&oldid=${element.revid}`
				),
			];
		}
		const timeLink = makeLink(
			thisTime,
			`${pg.wiki.titlebase}${new runtime.Title(curart).urlString()}&oldid=${element.revid}`
		);
		let editorLink: PopupLinkModel;
		if (reallyContribs) {
			editorLink = makeLink(page ?? '', pg.wiki.titlebase + curart.urlString());
		} else {
			const {user} = element;
			if (element.userhidden) {
				editorLink = makeLink(popupString('revdel'), String(getValueOf('popupRevDelUrl')));
			} else if (pg.re.ipUser.test(user ?? '')) {
				editorLink = makeLink(
					user ?? '',
					`${pg.wiki.titlebase + mw.config.get('wgFormattedNamespaces')[pg.nsSpecialId!]}:Contributions&target=${new runtime.Title(
						user
					).urlString()}`
				);
			} else {
				editorLink = makeLink(
					user ?? '',
					`${pg.wiki.titlebase + mw.config.get('wgFormattedNamespaces')[pg.nsUserId!]}:${new runtime.Title(user).urlString()}`
				);
			}
		}
		let htmlComment = '';
		const c = element.comment || element.content;
		if (c) {
			htmlComment = new Previewmaker(c, new runtime.Title(curart).toUrl()).editSummaryPreview();
		} else if (element.commenthidden) {
			htmlComment = pg.escapeQuotesHTML(popupString('revdel'));
		}
		rows.push({
			type: 'edit',
			index: i,
			col1,
			time: timeLink,
			editor: editorLink,
			minorCol3: Boolean(reallyContribs && minor),
			minorCol4: Boolean(!reallyContribs && minor),
			htmlComment,
		});
	}
	return rows;
};
const adjustDate = (date: Date, offset: number): Date => new Date(+date + offset * 60 * 1000);
const convertTimeZone = (date: Date, timeZone: string): Date => new Date(date.toLocaleString('en-US', {timeZone}));
const pad2 = (value: number): string => String(value).padStart(2, '0');
const formatIso = (date: Date, utc: boolean): [string, string] => {
	const year = utc ? date.getUTCFullYear() : date.getFullYear();
	const month = (utc ? date.getUTCMonth() : date.getMonth()) + 1;
	const day = utc ? date.getUTCDate() : date.getDate();
	const hours = utc ? date.getUTCHours() : date.getHours();
	const minutes = utc ? date.getUTCMinutes() : date.getMinutes();
	const seconds = utc ? date.getUTCSeconds() : date.getSeconds();
	return [`${year}-${pad2(month)}-${pad2(day)}`, `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`];
};
const formatDateTime = (date: Date, part: 'date' | 'time' | 'datetime'): string => {
	if (Number.isNaN(date.getTime())) {
		throw new RangeError('Invalid preview timestamp');
	}
	const offsetMode = useTimeOffset();
	let iso: [string, string] | undefined;
	if (offsetMode) {
		iso = formatIso(adjustDate(date, getTimeOffset()), true);
	} else if (getMWDateFormat() === 'ISO 8601') {
		iso = formatIso(convertTimeZone(date, getTimeZone()), false);
	}
	if (iso) {
		if (part === 'date') {
			return iso[0];
		}
		if (part === 'time') {
			return iso[1];
		}
		return `${iso[0]}${offsetMode ? ' ' : 'T'}${iso[1]}`;
	}
	const optionKey = {
		date: 'popupDateFormatterOptions',
		time: 'popupTimeFormatterOptions',
		datetime: 'popupDateTimeFormatterOptions',
	}[part];
	const options = getValueOf(optionKey);
	options.timeZone = getTimeZone();
	const locales = getLocales();
	if (part === 'date') {
		return date.toLocaleDateString(locales, options);
	}
	if (part === 'time') {
		return date.toLocaleTimeString(locales, options);
	}
	return date.toLocaleString(locales, options);
};
const localGroups = (user?: ApiUserInfo) =>
	user?.groups?.filter((group) => !['*', 'user', 'autoconfirmed'].includes(group)) ?? [];
const userGroupMessages = (query: ApiPreviewQuery) => {
	const groups = [...localGroups(query.users?.[0]), ...(query.globaluserinfo?.groups ?? [])];
	return groups.map((group) => `group-${group}-member`);
};
const showAPIPreview = (
	queryType: QueryPreviewType,
	article: Title,
	download: Dow,
	navpop: Navpopup,
	query: ApiPreviewQuery,
	more: ApiPreviewResponse['continue']
) => {
	const {ui} = navpop;
	const page = Array.isArray(query.pages) ? query.pages[0] : query.pages && anyChild(query.pages);
	if (page?.missing && page.imagerepository !== 'shared') {
		ui.missing = true;
		if (queryType !== 'imagepagepreview') {
			return;
		}
	}
	switch (queryType) {
		case 'backlinks':
			ui.preview = linkList(query.backlinks, 'whatLinksHere', 'No backlinks found', more?.blcontinue, true);
			break;
		case 'category':
			ui.postPreview = linkList(query.categorymembers, 'Category members', 'Empty category', more?.cmcontinue);
			break;
		case 'imagepagepreview':
			if (!page) {
				throw new TypeError('Missing image page');
			}
			ui.preview = APIimagepagePreviewHTML(article, download, navpop, page);
			ui.postPreview =
				getValueOf('popupImageLinks') && (!page.missing || query.imageusage)
					? linkList(query.imageusage, 'File links', 'No image links found', more?.iucontinue)
					: null;
			break;
		case 'imagelinks':
			ui.postPreview = linkList(query.imageusage, 'File links', 'No image links found', more?.iucontinue);
			break;
		case 'userinfo':
			ui.userData = APIuserInfoPreviewHTML(query);
			break;
		case 'history':
		case 'contribs': {
			const contribs = queryType === 'contribs';
			const edits = contribs ? query.usercontribs : page?.revisions;
			if (!Array.isArray(edits)) {
				throw new TypeError('Missing revisions');
			}
			ui.preview = edits.length
				? [{kind: 'history', rows: editPreviewTable(article, edits, contribs)}]
				: [{kind: 'text', text: popupString(contribs ? 'No contributions' : 'No revisions')}];
			break;
		}
		case 'revision': {
			const revision = page?.revisions?.[0];
			const content = getRevisionContent(revision);
			if (!revision || content === null) {
				throw new TypeError('Missing revision content');
			}
			if (!content.trim()) {
				ui.preview = [{kind: 'text', text: popupString('Empty page')}];
				return;
			}
			download.data = content;
			download.lastModified = new Date(revision.timestamp);
			insertPreview(download);
			break;
		}
	}
};
pg.fn.APIsharedImagePagePreviewHTML = (obj: {query?: {pages?: Record<string, ApiPage>}; requestid: number}) => {
	log('APIsharedImagePagePreviewHTML');
	const popupid = obj.requestid;
	if (obj.query && obj.query.pages) {
		const page = anyChild(obj.query.pages);
		const first = page?.revisions?.[0];
		const content = getRevisionContentModel(first) === 'wikitext' ? getRevisionContent(first) : null;
		if (typeof content === 'string' && pg && pg.current && pg.current.link && pg.current.link.navpopup) {
			/* Not entirely safe, but the best we can do */
			const currentPopup = pg.current.link.navpopup;
			const p = new Previewmaker(content, currentPopup.article.toString(), currentPopup);
			p.makePreview();
			const state = getPopupStateById(popupid);
			if (state) {
				state.secondPreview = [{kind: 'html', htmlContent: p.html}];
			}
		}
	}
};
const APIimagepagePreviewHTML = (article: Title, download: Dow, navpop: Navpopup, page: ApiPage): PreviewBlock[] => {
	const revision = page.revisions?.[0];
	const content = getRevisionContentModel(revision) === 'wikitext' ? getRevisionContent(revision) : null;
	const blocks: PreviewBlock[] = [];
	let alt: string | undefined = '';
	try {
		alt = (navpop.parentAnchor!.childNodes[0] as HTMLImageElement | undefined)?.alt;
	} catch {
		/* empty */
	}
	if (alt) {
		blocks.push({kind: 'alt', label: popupString('Alt text:'), text: alt, hrBefore: true});
	}
	if (typeof content === 'string') {
		const p = prepPreviewmaker(content, article, navpop);
		p.makePreview();
		if (p.html) {
			blocks.push({kind: 'html', htmlContent: p.html, hrBefore: true});
		}
		if (getValueOf('popupSummaryData')) {
			const info = getPageInfo(content, download);
			log(info);
			navpop.ui.htmlData = info;
		}
	}
	if (page.imagerepository === 'shared') {
		const art = new runtime.Title(article);
		const encart = encodeURIComponent(`File:${art.stripNamespace()}`);
		const shared_url =
			`${pg.wiki.apicommonsbase}?format=json&formatversion=2` +
			'&callback=pg.fn.APIsharedImagePagePreviewHTML' +
			`&requestid=${navpop.idNumber!}&action=query&prop=revisions&rvprop=content&rvslots=main&titles=${encart}`;
		const descriptionLink: PopupLinkModel = {
			label: popupString('Description page'),
			href: `${pg.wiki.commonsbase}?title=${encart}`,
		};
		blocks.push({
			kind: 'shared',
			label: popupString('Shared image'),
			link: descriptionLink,
			hrBefore: true,
		});
		mw.loader.load(shared_url);
	}
	return blocks;
};
const APIuserInfoPreviewHTML = (queryobj: ApiPreviewQuery): PreviewBlock[] => {
	const entries: UserInfoEntry[] = [];
	const pushEntry = (text: string, bold = false, italic = false): void => {
		const entry: UserInfoEntry = {text};
		if (bold) {
			entry.bold = true;
		}
		if (italic) {
			entry.italic = true;
		}
		entries.push(entry);
	};
	const user = queryobj.users?.[0];
	if (user) {
		const {globaluserinfo} = queryobj;
		if (user.invalid || user.invalid === '') {
			pushEntry(popupString('Invalid user'));
		} else if (user.missing || user.missing === '') {
			pushEntry(popupString('Not a registered username'));
		}
		if (user.blockedby) {
			if (user.blockpartial) {
				pushEntry(popupString('Has blocks'), true);
			} else {
				pushEntry(popupString('BLOCKED'), true);
			}
		}
		if (globaluserinfo && ('locked' in globaluserinfo || 'hidden' in globaluserinfo)) {
			let lockedSulAccountIsAttachedToThis = true;
			for (let i = 0; globaluserinfo.unattached && i < globaluserinfo.unattached.length; i++) {
				if (globaluserinfo.unattached[i]!.wiki === mw.config.get('wgDBname')) {
					lockedSulAccountIsAttachedToThis = false;
					break;
				}
			}
			if (lockedSulAccountIsAttachedToThis) {
				if ('locked' in globaluserinfo) {
					pushEntry(popupString('LOCKED'), true, true);
				}
				if ('hidden' in globaluserinfo) {
					pushEntry(popupString('HIDDEN'), true, true);
				}
			}
		}
		if (getValueOf('popupShowGender') && user.gender) {
			switch (user.gender) {
				case 'male':
					pushEntry(popupString('he/him'));
					break;
				case 'female':
					pushEntry(popupString('she/her'));
					break;
			}
		}
		for (const groupName of localGroups(user)) {
			pushEntry(mw.message(`group-${groupName}-member`, user.gender).text());
		}
		for (const groupName of globaluserinfo?.groups ?? []) {
			pushEntry(mw.message(`group-${groupName}-member`, user.gender).text(), false, true);
		}
		if (typeof user.editcount === 'number') {
			entries.push({label: popupString('Edit count'), text: user.editcount.toLocaleString(getLocales())});
		}
		if (user.registration) {
			entries.push({
				label: popupString('Registration date'),
				text: formatDateTime(new Date(user.registration), 'date'),
			});
		}
	}
	const lastEdit = queryobj.usercontribs?.[0];
	if (lastEdit) {
		entries.push({label: popupString('lastContrib'), text: formatDateTime(new Date(lastEdit.timestamp), 'date')});
	}
	if (queryobj.blocks) {
		pushEntry(popupString('IP user')); // we only request list=blocks for IPs
		for (const block of queryobj.blocks) {
			let rbstr = block.rangestart === block.rangeend ? 'BLOCK' : 'RANGEBLOCK';
			rbstr = Array.isArray(block.restrictions) ? `${rbstr}ED` : `Has ${rbstr.toLowerCase()}s`;
			pushEntry(popupString(rbstr), true);
		}
	}
	if (!entries.length) {
		return [{kind: 'text', text: popupString('No user information'), hrBefore: true}];
	}
	return [{kind: 'userinfo', entries, hrBefore: true}];
};

export {formatDateTime, loadAPIPreview};
