// 弹窗结构定义（原 structures.js）：生成 NavNode 视图模型，由 Vue 组件渲染。
import type {LayoutItem, PgStructureArgs, PgStructures} from './types';
import {navLinksModel, navlinkStringToModel} from './navlinks';
import type {NavNode} from './popupState';
import {getValueOf} from './options';
import {pg} from './pg';
import {popupString} from './strings';

const MAINLINK_TITLE = '<b><<mainlink>></b>';
const EDIT_LINK = '<<edit|shortcut=e>>';
const EDIT_OLDID_LINKS = `if(oldid){<<editOld|shortcut=e>>|<<revert|shortcut=v|rv>>|<<edit|cur>>}else{${EDIT_LINK}}`;
const WATCH_LINKS = '<<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>>';
const REDIR_LAYOUT: LayoutItem[] = [
	'popupRedir',
	['popupWarnRedir', 'popupRedirTopLinks', 'popupRedirTitle', 'popupRedirData', 'popupRedirOtherLinks'],
];
const PREVIEW_LAYOUT: LayoutItem[] = [
	'popupMiscTools',
	['popupRedlink'],
	'popupPrePreviewSep',
	'popupPreview',
	'popupSecondPreview',
	'popupPreviewMore',
	'popupPostPreview',
	'popupFixDab',
];
const REDIR_SPANS = [
	'popupRedir',
	'popupWarnRedir',
	'popupRedirTopLinks',
	'popupRedirTitle',
	'popupRedirData',
	'popupRedirOtherLinks',
];

pg.structures.original = {};
pg.structures.original.popupLayout = () => {
	return [
		'popupError',
		'popupImage',
		'popupTopLinks',
		'popupTitle',
		'popupUserData',
		'popupData',
		'popupOtherLinks',
		...REDIR_LAYOUT,
		...PREVIEW_LAYOUT,
	];
};
pg.structures.original.popupRedirSpans = () => {
	return REDIR_SPANS;
};
pg.structures.original.popupTitle = (x: PgStructureArgs): NavNode[] | null => {
	log('defaultstructure.popupTitle');
	if (!getValueOf('popupNavLinks')) {
		return navlinkStringToModel(MAINLINK_TITLE, x.article, x.params);
	}
	return null;
};
pg.structures.original.popupTopLinks = (x: PgStructureArgs): NavNode[] | null => {
	log('defaultstructure.popupTopLinks');
	if (getValueOf('popupNavLinks')) {
		return navLinksModel(x.article, x.hint, x.params);
	}
	return null;
};
pg.structures.original.popupRedirTitle = pg.structures.original.popupTitle;
pg.structures.original.popupRedirTopLinks = pg.structures.original.popupTopLinks;
const copyStructure = (oldStructure: keyof PgStructures, newStructure: keyof PgStructures) => {
	pg.structures[newStructure] = {};
	for (const prop in pg.structures[oldStructure]) {
		if (!Object.hasOwn(pg.structures[oldStructure], prop)) {
			continue;
		}
		pg.structures[newStructure][prop] = pg.structures[oldStructure][prop];
	}
};
copyStructure('original', 'nostalgia');
pg.structures.nostalgia.popupTopLinks = (x: PgStructureArgs): NavNode[] | null => {
	let str = '';
	str += '<b><<mainlink|shortcut= >></b>';
	// user links
	// contribs - log - count - email - block
	// count only if applicable; block only if popupAdminLinks
	str += 'if(user){<br><<contribs|shortcut=c>>';
	str += 'if(wikimedia){*<<count|shortcut=#>>}';
	str += 'if(ipuser){}else{*<<email|shortcut=E>>}if(admin){*<<block|shortcut=b>>}}';
	// editing links
	// talkpage   -> edit|new - history - un|watch - article|edit
	// other page -> edit - history - un|watch - talk|edit|new
	const historystr = '<<history|shortcut=h>>';
	str +=
		`<br>if(talk){${EDIT_OLDID_LINKS}|<<new|shortcut=+>>` +
		`*${historystr}*${WATCH_LINKS}*` +
		'<b><<article|shortcut=a>></b>|<<editArticle|edit>>' +
		`}else{${
			// not a talk page
			EDIT_OLDID_LINKS
		}*${historystr}*${WATCH_LINKS}*` +
		'<b><<talk|shortcut=t>></b>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>}';
	// misc links
	str += '<br><<whatLinksHere|shortcut=l>>*<<relatedChanges|shortcut=r>>';
	str += 'if(admin){<br>}else{*}<<move|shortcut=m>>';
	// admin links
	str +=
		'if(admin){*<<unprotect|unprotectShort>>|<<protect|shortcut=p>>*' +
		'<<undelete|undeleteShort>>|<<delete|shortcut=d>>}';
	return navlinkStringToModel(str, x.article, x.params);
};
pg.structures.nostalgia.popupRedirTopLinks = pg.structures.nostalgia.popupTopLinks;
copyStructure('original', 'fancy');
pg.structures.fancy.popupTitle = (x: PgStructureArgs): NavNode[] | null => {
	return navlinkStringToModel(MAINLINK_TITLE, x.article, x.params);
};
pg.structures.fancy.popupTopLinks = (x: PgStructureArgs): NavNode[] | null => {
	const hist = '<<history|shortcut=h|hist>>|<<lastEdit|shortcut=/|last>>|<<editors|shortcut=E|eds>>';
	const move = '<<move|shortcut=m|move>>';
	return navlinkStringToModel(
		'if(talk){' +
			`<<edit|shortcut=e>>|<<new|shortcut=+|+>>*${hist}*` +
			'<<article|shortcut=a>>|<<editArticle|edit>>' +
			`*${WATCH_LINKS}*${move}}else{<<edit|shortcut=e>>*${hist}*<<talk|shortcut=t|>>|<<editTalk|edit>>|<<newTalk|shortcut=+|new>>` +
			`*${WATCH_LINKS}*${move}}<br>`,
		x.article,
		x.params
	);
};
pg.structures.fancy.popupOtherLinks = (x: PgStructureArgs): NavNode[] | null => {
	const admin =
		'<<unprotect|unprotectShort>>|<<protect|shortcut=p>>*<<undelete|undeleteShort>>|<<delete|shortcut=d|del>>';
	let user = '<<contribs|shortcut=c>>if(wikimedia){|<<count|shortcut=#|#>>}';
	user += `if(ipuser){|<<arin>>}else{*<<email|shortcut=E|${popupString('email')}>>}if(admin){*<<block|shortcut=b>>}`;
	const normal = '<<whatLinksHere|shortcut=l|links here>>*<<relatedChanges|shortcut=r|related>>';
	return navlinkStringToModel(
		`<br>if(user){${user}*}if(admin){${admin}if(user){<br>}else{*}}${normal}`,
		x.article,
		x.params
	);
};
pg.structures.fancy.popupRedirTitle = pg.structures.fancy.popupTitle;
pg.structures.fancy.popupRedirTopLinks = pg.structures.fancy.popupTopLinks;
pg.structures.fancy.popupRedirOtherLinks = pg.structures.fancy.popupOtherLinks;
copyStructure('fancy', 'fancy2');
pg.structures.fancy2.popupTopLinks = // hack out the <br> at the end and put one at the beginning
	(x: PgStructureArgs): NavNode[] | null => {
		const fancyTopLinks = pg.structures.fancy.popupTopLinks as (x: PgStructureArgs) => NavNode[] | null;
		const nodes = fancyTopLinks(x);
		if (!nodes) {
			return null;
		}
		const result = [...nodes];
		if (result.at(-1)?.type === 'break') {
			result.pop();
		}
		return [{type: 'break'}, ...result];
	};
pg.structures.fancy2.popupLayout = () => {
	return [
		'popupError',
		'popupImage',
		'popupTitle',
		'popupUserData',
		'popupData',
		'popupTopLinks',
		'popupOtherLinks',
		...REDIR_LAYOUT,
		...PREVIEW_LAYOUT,
	];
};
copyStructure('original', 'menus');
pg.structures.menus.popupLayout = () => {
	return [
		'popupError',
		'popupImage',
		'popupTopLinks',
		'popupTitle',
		'popupOtherLinks',
		...REDIR_LAYOUT,
		'popupUserData',
		'popupData',
		...PREVIEW_LAYOUT,
	];
};
pg.structures.menus.popupTopLinks = (x: PgStructureArgs, shorter?: boolean): NavNode[] | null => {
	if (x.navpop.redir && (!getValueOf('popupAppendRedirNavLinks') || !getValueOf('popupNavLinks'))) {
		return null;
	}
	const s: string[] = [];
	let hist = '<<history|shortcut=h>>';
	if (!shorter) {
		hist = `<menurow>${hist}|<<editors|shortcut=E>></menurow>`;
	}
	const lastedit = '<<lastEdit|shortcut=/|show last edit>>';
	const thank = 'if(diff){<<thank|send thanks>>}';
	const jsHistory = '<<lastContrib|last set of edits>><<sinceMe|changes since mine>>';
	const linkshere = '<<whatLinksHere|shortcut=l|what links here>>';
	const related = '<<relatedChanges|shortcut=r|related changes>>';
	const search = '<menurow><<search|shortcut=s>></menurow>';
	const watch = '<menurow><<unwatch|unwatchShort>>|<<watch|shortcut=w|watchThingy>></menurow>';
	const protect = '<menurow><<unprotect|unprotectShort>>|<<protect|shortcut=p>>|<<protectlog|log>></menurow>';
	const del = '<menurow><<undelete|undeleteShort>>|<<delete|shortcut=d>>|<<deletelog|log>></menurow>';
	const move = '<<move|shortcut=m|move page>>';
	const editRow =
		'if(oldid){' +
		'<menurow><<edit|shortcut=e>>|<<editOld|shortcut=e|this&nbsp;revision>></menurow>' +
		'<menurow><<revert|shortcut=v>>|<<undo>></menurow>' +
		'}else{<<edit|shortcut=e>>}';
	const markPatrolled = 'if(rcid){<<markpatrolled|mark patrolled>>}';
	const newTopic = 'if(talk){<<new|shortcut=+|new topic>>}';
	const protectDelete = `if(admin){${protect}${del}}`;
	s.push(`<<mainlink>>${menuTitle(x.navpop.redir ? 'targetActions' : 'actions')}`);
	s.push('<menu>', editRow + markPatrolled + newTopic + hist + lastedit + thank);
	if (!shorter) {
		s.push(jsHistory);
	}
	s.push('<hr>', move + linkshere + related);
	if (!shorter) {
		s.push('<<purge|shortcut=P>>', search);
	}
	if (!shorter) {
		s.push('<<view|shortcut=v>>');
	}
	s.push(
		`<hr>${watch}${protectDelete}`,
		'<hr>' +
			'if(talk){<<article|shortcut=a|view article>><<editArticle|edit article>>}' +
			'else{<<talk|shortcut=t|talk page>><<editTalk|edit talk>>' +
			`<<newTalk|shortcut=+|new topic>>}</menu>`
	);
	// user menu starts here
	const email = '<<email|shortcut=E|email user>>';
	const contribs =
		'if(wikimedia){<menurow>}<<contribs|shortcut=c|contributions>>if(wikimedia){</menurow>}' +
		'if(admin){<menurow><<deletedContribs>></menurow>}';
	s.push(
		`if(user){${menuTitle('user')}`,
		'<menu>',
		'<menurow><<userPage|shortcut=u|user&nbsp;page>>|<<userSpace|space>></menurow>',
		'<<userTalk|shortcut=t|user talk>><<editUserTalk|edit user talk>>' + '<<newUserTalk|shortcut=+|leave comment>>'
	);
	if (shorter) {
		s.push(`if(ipuser){}else{${email}}`);
	} else {
		s.push(`if(ipuser){<<arin>>}else{${email}}`);
	}
	s.push(
		`<hr>${contribs}<<userlog|shortcut=L|user log>>`,
		'if(wikimedia){<<count|shortcut=#|edit counter>>}',
		'if(admin){<menurow><<unblock|unblockShort>>|<<block|shortcut=b|block user>></menurow>}',
		'<<blocklog|shortcut=B|block log>>',
		'</menu>}'
	);
	// popups menu starts here
	if (getValueOf('popupSetupMenu') && !x.navpop.hasPopupMenu /* FIXME: hack */) {
		x.navpop.hasPopupMenu = true;
		s.push(
			`${menuTitle('popupsMenu')}<menu>`,
			'<<togglePreviews|toggle previews>>',
			'<<purgePopups|reset>>',
			'<<disablePopups|disable>>',
			'</menu>'
		);
	}
	return navlinkStringToModel(s.join(''), x.article, x.params);
};
const menuTitle = (s: string) => {
	return `<menutitle>${popupString(s)}</menutitle>`;
};
if (pg.structures.menus.popupTitle) {
	pg.structures.menus.popupRedirTitle = pg.structures.menus.popupTitle;
}
if (pg.structures.menus.popupTopLinks) {
	pg.structures.menus.popupRedirTopLinks = pg.structures.menus.popupTopLinks;
}
copyStructure('menus', 'shortmenus');
const shortmenusTopLinks = (x: PgStructureArgs): NavNode[] | null => {
	const menusTopLinks = pg.structures.menus.popupTopLinks as (
		x: PgStructureArgs,
		shorter?: boolean
	) => NavNode[] | null;
	return menusTopLinks(x, true);
};
pg.structures.shortmenus.popupTopLinks = shortmenusTopLinks;
pg.structures.shortmenus.popupRedirTopLinks = shortmenusTopLinks;
pg.structures.lite = {};
pg.structures.lite.popupLayout = () => {
	return ['popupTitle', 'popupPreview'];
};
pg.structures.lite.popupTitle = (x: PgStructureArgs): NavNode[] | null => {
	log(`${x.article}: structures.lite.popupTitle`);
	return [{type: 'text', text: x.article.toString(), bold: true}];
};
const getPgStructures = () => {
	return pg.structures;
};

export {getPgStructures};
