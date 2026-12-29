// 导航链接解析（原 navlinks.js）：把导航链接模板解析为 NavNode 树，由 Vue 组件渲染。
import type {NavMenuItem, NavNode, PopupLinkModel} from './popupState';
import {
	type NavlinkPrintArgs,
	applyPopupShortcut,
	arinLink,
	editCounterLink,
	editorListLink,
	magicHistoryLink,
	magicWatchLink,
	popupMenuLink,
	specialLink,
	titledDiffLink,
	titledWikiLink,
	wikiLink,
} from './links';
import {Title, isInStrippableNamespace, safeDecodeURI} from './titles';
import {autoClickToken, decodeEntities, entify} from './tools';
import {popupString, tprintf} from './strings';
import type {WikiParams} from './types';
import {getValueOf} from './options';
import {pg} from './pg';

type NavlinkPrintFn = (tag: NavlinkPrintArgs) => PopupLinkModel | string | null;

const defaultNavlinkSpec = () => {
	let str = '';
	str += '<b><<mainlink|shortcut= >></b>';
	if (getValueOf('popupLastEditLink')) {
		str += '*<<lastEdit|shortcut=/>>|<<lastContrib>>|<<sinceMe>>if(oldid){|<<oldEdit>>|<<diffCur>>}';
	}
	// user links
	// contribs - log - count - email - block
	// count only if applicable; block only if popupAdminLinks
	str += 'if(user){<br><<contribs|shortcut=c>>*<<userlog|shortcut=L|log>>';
	str += 'if(ipuser){*<<arin>>}if(wikimedia){*<<count|shortcut=#>>}';
	str += 'if(ipuser){}else{*<<email|shortcut=E>>}if(admin){*<<block|shortcut=b>>|<<blocklog|log>>}}';
	// editing links
	// talkpage   -> edit|new - history - un|watch - article|edit
	// other page -> edit - history - un|watch - talk|edit|new
	const editstr = '<<edit|shortcut=e>>';
	const editOldidStr = `if(oldid){<<editOld|shortcut=e>>|<<revert|shortcut=v|rv>>|<<edit|cur>>}else{${editstr}}`;
	const historystr = '<<history|shortcut=h>>|<<editors|shortcut=E|>>';
	const watchstr = '<<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>>';
	str +=
		`<br>if(talk){${editOldidStr}|<<new|shortcut=+>>` +
		`*${historystr}*${watchstr}*` +
		'<b><<article|shortcut=a>></b>|<<editArticle|edit>>' +
		`}else{${
			// not a talk page
			editOldidStr
		}*${historystr}*${watchstr}*` +
		'<b><<talk|shortcut=t>></b>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>}';
	// misc links
	str += '<br><<whatLinksHere|shortcut=l>>*<<relatedChanges|shortcut=r>>*<<move|shortcut=m>>';
	// admin links
	str +=
		'if(admin){<br><<unprotect|unprotectShort>>|<<protect|shortcut=p>>|<<protectlog|log>>*' +
		'<<undelete|undeleteShort>>|<<delete|shortcut=d>>|<<deletelog|log>>}';
	return str;
};
const navLinksModel = (article: Title, _hint?: string, params: WikiParams = {}): NavNode[] => {
	return navlinkStringToModel(defaultNavlinkSpec(), article, params);
};
const expandConditionalNavlinkString = function expandConditionalNavlinkString(
	s: string,
	article: Title,
	z: WikiParams,
	recursionCount?: number
) {
	const {oldid} = z;
	const {rcid} = z;
	const {diff} = z;
	// nested conditionals (up to 10 deep) are ok, hopefully! (work from the inside out)
	recursionCount ||= 0;
	// (1	 if	\\(	(2	2)	\\)	  {(3	3)}  (4   else	  {(5	 5)}  4)1)
	const conditionalSplitRegex = /(;?\s*if\s*\(\s*(\w*)\s*\)\s*{([^{}]*)}(\s*else\s*{([^{}]*?)}|))/i;
	const splitted = s.split(conditionalSplitRegex);
	// $1: whole conditional
	// $2: test condition
	// $3: true expansion
	// $4: else clause (possibly empty)
	// $5: false expansion (possibly null)
	const numParens = 5;
	let ret: string = splitted[0]!;
	for (let i = 1; i < splitted.length; i = i + numParens + 1) {
		// 正则的组 2（test）与组 3（true 分支）恒匹配，组 4/5 可空
		const testString = splitted[i + 1]!;
		const trueString = splitted[i + 2]!;
		let falseString = splitted[i + 4];
		if (falseString === undefined || !falseString) {
			falseString = '';
		}
		let testResult;
		switch (testString) {
			case 'user':
				testResult = !!article.userName();
				break;
			case 'talk':
				testResult = !article.talkPage(); // talkPage converts _articles_ to talkPages
				break;
			case 'admin':
				testResult = !!getValueOf('popupAdminLinks');
				break;
			case 'oldid':
				testResult = !!(oldid !== undefined && oldid);
				break;
			case 'rcid':
				testResult = !!(rcid !== undefined && rcid);
				break;
			case 'ipuser':
				testResult = !!article.isIpUser();
				break;
			case 'wikimedia':
				testResult = pg.wiki.wikimedia;
				break;
			case 'diff':
				testResult = !!(diff !== undefined && diff);
				break;
		}
		switch (testResult) {
			case null:
				ret += splitted[i]!;
				break;
			case true:
				ret += trueString;
				break;
			case false:
				ret += falseString;
				break;
		}
		// append non-conditional string（每个匹配消耗 6 个槽位，尾串恒存在）
		ret += splitted[i + numParens]!;
	}
	if (conditionalSplitRegex.test(ret) && recursionCount < 10) {
		return expandConditionalNavlinkString(ret, article, z, recursionCount + 1);
	}
	return ret;
};
const buildNavlinkTag = (element: string, article: Title, params: WikiParams): navlinkTag => {
	const t = new navlinkTag();
	const ss = element.split('|');
	[t.id] = ss;
	for (let j = 1; j < ss.length; ++j) {
		const sss = ss[j]!.split('=');
		if (sss.length > 1) {
			[, t[sss[0] as string]] = sss;
		} else {
			// no assignment (no "="), so treat this as a title (overwriting the last one)
			t.text = popupString(sss[0] as string);
		}
	}
	t.article = article;
	const {oldid} = params;
	const {rcid} = params;
	const {diff} = params;
	if (oldid !== undefined && oldid !== null) {
		t.oldid = oldid;
	}
	if (rcid !== undefined && rcid !== null) {
		t.rcid = rcid;
	}
	if (diff !== undefined && diff !== null) {
		t.diff = diff;
	}
	if (!t.text && t.id !== 'mainlink') {
		t.text = popupString(t.id!);
	}
	return t;
};

type MenuParseState = {
	title?: string | undefined;
	items: NavMenuItem[];
	currentRow: NavNode[] | null;
};

const navlinkStringToModel = (s: string, article: Title, params: WikiParams): NavNode[] => {
	const expanded = expandConditionalNavlinkString(s, article, params);
	const nodes: NavNode[] = [];
	let menu: MenuParseState | null = null;
	let pendingTitle: string | undefined;
	let boldDepth = 0;

	const pushMenuNode = (node: NavNode): void => {
		if (!menu) {
			nodes.push(node);
			return;
		}
		if (menu.currentRow) {
			menu.currentRow.push(node);
			return;
		}
		menu.items.push({type: 'row', inline: false, nodes: [node]});
	};

	const pushNode = (node: NavNode): void => {
		if (node.type === 'link' && boldDepth > 0) {
			node.bold = true;
		}
		if (menu) {
			pushMenuNode(node);
			return;
		}
		nodes.push(node);
	};

	const pushText = (raw: string): void => {
		if (!raw) {
			return;
		}
		const text = decodeEntities(raw);
		const bold = boldDepth > 0;
		if (menu) {
			if (menu.currentRow) {
				menu.currentRow.push(bold ? {type: 'text', text, bold: true} : {type: 'text', text});
			} else if (text.trim()) {
				menu.items.push({
					type: 'row',
					inline: false,
					nodes: [bold ? {type: 'text', text, bold: true} : {type: 'text', text}],
				});
			}
			return;
		}
		const previous = nodes.at(-1);
		if (previous?.type === 'text' && Boolean(previous.bold) === bold) {
			previous.text += text;
			return;
		}
		nodes.push(bold ? {type: 'text', text, bold: true} : {type: 'text', text});
	};

	const tokenRe = /<<(.*?)>>|<menutitle>(.*?)<\/menutitle>|<(\/?menurow|\/?menu|hr|br|\/?b)>|\*/g;
	let lastIndex = 0;
	for (const match of expanded.matchAll(tokenRe)) {
		const matchIndex = match.index ?? 0;
		if (matchIndex > lastIndex) {
			pushText(expanded.slice(lastIndex, matchIndex));
		}
		lastIndex = matchIndex + match[0].length;
		if (match[0].startsWith('<<')) {
			const tag = buildNavlinkTag(match[1] ?? '', article, params);
			const node = tag.getNode();
			if (node) {
				pushNode(node);
			}
			continue;
		}
		if (match[0].startsWith('<menutitle>')) {
			pendingTitle = decodeEntities(match[2] ?? '');
			continue;
		}
		const tagName = match[3] ?? '';
		switch (tagName) {
			case 'menu':
				menu = {title: pendingTitle, items: [], currentRow: null};
				pendingTitle = undefined;
				break;
			case '/menu':
				if (menu) {
					const menuNode: NavNode = {type: 'menu', title: menu.title, items: menu.items};
					menu = null;
					pushNode(menuNode);
				}
				break;
			case 'menurow':
				if (menu && !menu.currentRow) {
					menu.currentRow = [];
				}
				break;
			case '/menurow':
				if (menu && menu.currentRow) {
					menu.items.push({type: 'row', inline: true, nodes: menu.currentRow});
					menu.currentRow = null;
				}
				break;
			case 'hr':
				if (menu) {
					menu.items.push({type: 'hr'});
				} else {
					nodes.push({type: 'hr'});
				}
				break;
			case 'br':
				if (menu) {
					pushMenuNode({type: 'break'});
				} else {
					nodes.push({type: 'break'});
				}
				break;
			case 'b':
				++boldDepth;
				break;
			case '/b':
				boldDepth = Math.max(0, boldDepth - 1);
				break;
			case '':
				// `*` separator
				pushText(decodeEntities(getValueOf('popupNavLinkSeparator')));
				break;
		}
	}
	if (lastIndex < expanded.length) {
		pushText(expanded.slice(lastIndex));
	}
	return nodes;
};

class navlinkTag {
	// 动态属性桶：navlink 字符串按 '|' 分隔解析时写入任意键（如 shortcut/text/title）
	[key: string]: string | number | boolean | null | undefined | Title | NavlinkPrintFn | (() => void);
	type?: string;
	id?: string | undefined;
	text?: string | undefined;
	title?: string | undefined;
	shortcut?: string;
	article?: Title | null | undefined;
	print?: NavlinkPrintFn;
	specialpage?: string;
	sep?: string;
	action?: string;
	oldid?: string | null | undefined;
	rcid?: string | null | undefined;
	diff?: string | null | undefined;
	newWin?: boolean | null | undefined;
	noPopup?: number | null | undefined;
	from?: string | null | undefined;
	to?: string | null | undefined;
	actionName?: string;
	className?: string | null;
	constructor() {
		this.type = 'navlinkTag';
	}
	getNode(): NavNode | null {
		this.getNewWin();
		this.getPrintFunction();
		if (typeof this.print !== 'function') {
			errlog(`Oh dear - invalid print function for a navlinkTag, id=${this.id}`);
			return null;
		}
		const printed = this.print(this as NavlinkPrintArgs);
		if (typeof printed === 'string') {
			return {type: 'text', text: decodeEntities(printed)};
		}
		if (!printed) {
			return null;
		}
		let link: PopupLinkModel = {...printed};
		if (this.id) {
			link.wrapperClass = `popup_${this.id}`;
		}
		if (this.shortcut !== undefined) {
			link = applyPopupShortcut(link, this.shortcut);
		}
		return {type: 'link', link};
	}
	getNewWin() {
		getValueOf('popupLinksNewWindow');
		if (pg.option.popupLinksNewWindow[this.id!] === undefined) {
			this.newWin = null;
		}
		this.newWin = pg.option.popupLinksNewWindow[this.id!];
	}
	getPrintFunction() {
		// think about this some more
		// this.id and this.article should already be defined
		if (typeof this.id !== typeof '' || typeof this.article !== typeof {}) {
			return;
		}
		this.noPopup = 1;
		switch (this.id) {
			case 'contribs':
			case 'history':
			case 'whatLinksHere':
			case 'userPage':
			case 'userTalk':
			case 'talk':
			case 'article':
			case 'lastEdit':
				this.noPopup = null;
		}
		switch (this.id) {
			case 'email':
			case 'contribs':
			case 'block':
			case 'unblock':
			case 'userlog':
			case 'userSpace':
			case 'deletedContribs':
				this.article = this.article!.userName();
		}
		switch (this.id) {
			case 'userTalk':
			case 'newUserTalk':
			case 'editUserTalk':
			case 'userPage':
			case 'blocklog':
				this.article = this.article!.userName(true);
				delete this.oldid;
				break;
			case 'pagelog':
			case 'deletelog':
			case 'protectlog':
				delete this.oldid;
		}
		if (this.id !== 'mainlink') {
			// FIXME anchor handling should be done differently with Title object
			this.article = this.article!.removeAnchor();
			// if (typeof this.text=='undefined') { this.text=popupString(this.id); }
		}
		switch (this.id) {
			case 'undelete':
				this.print = specialLink;
				this.specialpage = 'Undelete';
				this.sep = '/';
				break;
			case 'whatLinksHere':
				this.print = specialLink;
				this.specialpage = 'Whatlinkshere';
				break;
			case 'relatedChanges':
				this.print = specialLink;
				this.specialpage = 'Recentchangeslinked';
				break;
			case 'move':
				this.print = specialLink;
				this.specialpage = 'Movepage';
				break;
			case 'contribs':
				this.print = specialLink;
				this.specialpage = 'Contributions';
				break;
			case 'deletedContribs':
				this.print = specialLink;
				this.specialpage = 'Deletedcontributions';
				break;
			case 'email':
				this.print = specialLink;
				this.specialpage = 'EmailUser';
				this.sep = '/';
				break;
			case 'block':
				this.print = specialLink;
				this.specialpage = 'Blockip';
				this.sep = '&ip=';
				break;
			case 'unblock':
				this.print = specialLink;
				this.specialpage = 'Ipblocklist';
				this.sep = '&action=unblock&ip=';
				break;
			case 'userlog':
				this.print = specialLink;
				this.specialpage = 'Log';
				this.sep = '&user=';
				break;
			case 'blocklog':
				this.print = specialLink;
				this.specialpage = 'Log';
				this.sep = '&type=block&page=';
				break;
			case 'pagelog':
				this.print = specialLink;
				this.specialpage = 'Log';
				this.sep = '&page=';
				break;
			case 'protectlog':
				this.print = specialLink;
				this.specialpage = 'Log';
				this.sep = '&type=protect&page=';
				break;
			case 'deletelog':
				this.print = specialLink;
				this.specialpage = 'Log';
				this.sep = '&type=delete&page=';
				break;
			case 'userSpace':
				this.print = specialLink;
				this.specialpage = 'PrefixIndex';
				this.sep = '&namespace=2&prefix=';
				break;
			case 'search':
				this.print = specialLink;
				this.specialpage = 'Search';
				this.sep = '&fulltext=Search&search=';
				break;
			case 'thank':
				this.print = specialLink;
				this.specialpage = 'Thanks';
				this.sep = '/';
				// 原版直接赋值（undefined 字符串化后同形），此处以 String 归一
				this.article!.value = this.diff === 'prev' ? String(this.oldid) : String(this.diff);
				break;
			case 'unwatch':
			case 'watch':
				this.print = magicWatchLink;
				this.action = `${this.id}&autowatchlist=1&autoimpl=${popupString(
					'autoedit_version'
				)}&actoken=${autoClickToken()}`;
				break;
			case 'history':
			case 'unprotect':
			case 'protect':
				this.print = wikiLink;
				this.action = this.id;
				break;
			case 'delete':
				this.print = wikiLink;
				this.action = 'delete';
				if (this.article!.namespaceId() === pg.nsImageId) {
					const img = this.article!.stripNamespace();
					this.action += `&image=${img}`;
				}
				break;
			case 'markpatrolled':
			case 'edit':
				// editOld should keep the oldid, but edit should not.
				delete this.oldid;
				this.print = wikiLink;
				this.action = this.id;
				break;
			case 'view':
			case 'purge':
				this.print = wikiLink;
				this.action = this.id;
				break;
			case 'new':
				this.print = wikiLink;
				this.action = 'edit&section=new';
				break;
			case 'mainlink':
				if (this.text === undefined) {
					this.text = entify(this.article!.toString());
				}
				if (getValueOf('popupSimplifyMainLink') && isInStrippableNamespace(this.article!)) {
					// only show the /subpage part of the title text
					const s = this.text.split('/');
					this.text = s.at(-1);
					if (this.text === '' && s.length > 1) {
						this.text = s.at(-2);
					}
				}
				this.print = titledWikiLink;
				if (this.title === undefined && pg.current.link && pg.current.link.href !== undefined) {
					// 原版可将 Title 对象传入 safeDecodeURI（decodeURIComponent 隐式字符串化），此处显式 toString 等价
					this.title = safeDecodeURI(pg.current.link.originalTitle ?? this.article!.toString());
					if (this.oldid !== undefined && this.oldid) {
						this.title = tprintf('Revision %s of %s', [this.oldid, this.title]);
					}
				}
				this.action = 'view';
				break;
			case 'userPage':
			case 'article':
			case 'editArticle':
				delete this.oldid;
				this.article = this.article!.articleFromTalkOrArticle();
				this.print = wikiLink;
				this.action = this.id.indexOf('edit') === 0 ? 'edit' : 'view';
				break;
			case 'userTalk':
			case 'talk':
				this.article = this.article!.talkPage();
				delete this.oldid;
				this.print = wikiLink;
				this.action = 'view';
				break;
			case 'arin':
				this.print = arinLink;
				break;
			case 'count':
				this.print = editCounterLink;
				break;
			case 'editors':
				this.print = editorListLink;
				break;
			case 'lastEdit':
				this.print = titledDiffLink;
				this.title = popupString('Show the last edit');
				this.from = 'prev';
				this.to = 'cur';
				break;
			case 'oldEdit':
				this.print = titledDiffLink;
				this.title = `${popupString('Show the edit made to get revision')} ${this.oldid}`;
				this.from = 'prev';
				this.to = this.oldid;
				break;
			case 'editOld':
				this.print = wikiLink;
				this.action = 'edit';
				break;
			case 'undo':
				this.print = wikiLink;
				this.action = 'edit&undo=';
				break;
			case 'revert':
				this.print = wikiLink;
				this.action = 'revert';
				break;
			case 'diffCur':
				this.print = titledDiffLink;
				this.title = tprintf('Show changes since revision %s', [this.oldid]);
				this.from = this.oldid;
				this.to = 'cur';
				break;
			case 'editUserTalk':
			case 'editTalk':
				delete this.oldid;
				this.article = this.article!.talkPage();
				this.action = 'edit';
				this.print = wikiLink;
				break;
			case 'newUserTalk':
			case 'newTalk':
				this.article = this.article!.talkPage();
				this.action = 'edit&section=new';
				this.print = wikiLink;
				break;
			case 'lastContrib':
			case 'sinceMe':
				this.print = magicHistoryLink;
				break;
			case 'togglePreviews':
			case 'disablePopups':
			case 'purgePopups':
				if (this.id === 'togglePreviews') {
					this.text = popupString(pg.option.simplePopups ? 'enable previews' : 'disable previews');
				}
				this.print = popupMenuLink;
				break;
			default:
				this.print = () => `Unknown navlink type: ${this.id}`;
		}
	}
}

export {defaultNavlinkSpec, expandConditionalNavlinkString, navLinksModel, navlinkStringToModel, navlinkTag};
