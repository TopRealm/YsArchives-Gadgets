// 弹窗内容填充（原 htmloutput.js）：把结构生成结果写入响应式 PopupUIState，由 Vue 渲染。
import type {LayoutItem, PgStructure, PgStructureArgs, WikiParams} from './types';
import type {LayoutNode, NavNode, PopupUIState} from './popupState';
import {Title, parseParams} from './titles';
import type {Navpopup} from './navpopup';
import {getPgStructures} from './structures';
import {getValueOf} from './options';
import {pg} from './pg';

pg.structures = getPgStructures();

const buildLayoutTree = (list: LayoutItem[], prefix = ''): LayoutNode[] => {
	const nodes: LayoutNode[] = [];
	for (const [index, element] of list.entries()) {
		const key = `${prefix}${index}`;
		if (typeof element === 'string') {
			nodes.push({key, name: element});
			continue;
		}
		const children = buildLayoutTree(element, `${key}-`);
		const last = nodes.at(-1);
		if (last) {
			last.children = [...(last.children ?? []), ...children];
		} else {
			nodes.push({key: `${key}-group`, name: 'popupGroup', children});
		}
	}
	return nodes;
};

const flattenLayout = (list: LayoutItem[], result: string[] = []): string[] => {
	for (const element of list) {
		if (typeof element === 'string') {
			result.push(element);
		} else {
			flattenLayout(element, result);
		}
	}
	return result;
};

const resolveStructure = (): {name: string; structure: PgStructure} | null => {
	let structureName = getValueOf('popupStructure');
	let structure = pg.structures[structureName];
	if (!structure || typeof structure !== 'object') {
		structureName = pg.optionDefault.popupStructure;
		structure = pg.structures[structureName];
		if (!structure || typeof structure !== 'object') {
			structureName = 'original';
			structure = pg.structures[structureName];
		}
		pg.option.popupStructure = structureName;
	}
	if (!structure || typeof structure !== 'object') {
		return null;
	}
	return {name: structureName, structure};
};

const assignSection = (ui: PopupUIState, span: string, nodes: NavNode[] | null, redir: boolean): void => {
	if (!nodes || nodes.length === 0) {
		return;
	}
	if (redir) {
		switch (span) {
			case 'popupRedirTitle':
				ui.redir.title = nodes;
				break;
			case 'popupRedirTopLinks':
				ui.redir.topLinks = nodes;
				break;
			case 'popupRedirOtherLinks':
				ui.redir.otherLinks = nodes;
				break;
			default:
				break;
		}
		return;
	}
	switch (span) {
		case 'popupTitle':
			ui.title = nodes;
			break;
		case 'popupTopLinks':
			ui.topLinks = nodes;
			break;
		case 'popupOtherLinks':
			ui.otherLinks = nodes;
			break;
		default:
			break;
	}
};

const fillPopupSections = (args: {redir?: boolean; redirTarget?: Title; navpopup: Navpopup}): void => {
	// if redir is present and true then redirTarget is mandatory
	const redir = Boolean(args.redir && typeof args.redirTarget === 'object');
	const {navpopup} = args;
	const ui = navpopup.ui;
	const a = navpopup.parentAnchor!;
	let article: Title;
	let hint: string | undefined;
	let oldid: string | null | undefined;
	let params: WikiParams = {};
	if (redir && args.redirTarget) {
		article = args.redirTarget;
		// hint=article.hintValue();
	} else {
		article = new Title().fromAnchor(a);
		hint = a.originalTitle || article.hintValue();
		params = parseParams(a.href);
		oldid = getValueOf('popupHistoricalLinks') ? params.oldid : null;
	}
	const rcid = params.rcid;
	const resolved = resolveStructure();
	if (!resolved) {
		ui.error = `Unknown structure (this should never happen): ${String(pg.option.popupStructure)}`;
		return;
	}
	const {structure, name} = resolved;
	ui.modern = name === 'shortmenus' || name === 'menus';
	if (typeof structure.popupLayout !== 'function') {
		ui.error = 'Bad layout';
		return;
	}
	const layout = structure.popupLayout();
	pg.misc.layout = layout;
	pg.misc.redirSpans = typeof structure.popupRedirSpans === 'function' ? structure.popupRedirSpans() : [];
	ui.layout = buildLayoutTree(layout);
	const redirSpans = pg.misc.redirSpans;
	if (redir) {
		ui.redirActive = true;
	}
	const x: PgStructureArgs = {
		article,
		hint,
		oldid,
		rcid,
		navpop: navpopup,
		params,
	};
	for (const span of flattenLayout(layout)) {
		const found = Boolean(redirSpans && redirSpans.includes(span));
		if ((found && !redir) || (!found && redir)) {
			continue;
		}
		const generator = structure[span];
		if (generator === undefined) {
			// nothing to do for this structure part
			continue;
		}
		if (typeof generator !== 'function') {
			errlog(`unknown thing with label ${span}`);
			continue;
		}
		if (span === 'popupLayout' || span === 'popupRedirSpans') {
			continue;
		}
		log(`running ${span}({
				article:${x.article}, hint:${x.hint}, oldid: ${x.oldid}})`);
		const nodes = (generator as (args: PgStructureArgs, shorter?: boolean) => NavNode[] | null)(x);
		assignSection(ui, span, nodes, redir);
	}
};

export {buildLayoutTree, fillPopupSections};
