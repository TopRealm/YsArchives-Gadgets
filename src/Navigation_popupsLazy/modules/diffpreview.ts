// 本文件由 Navigation_popups 原版 core.js 的 diffpreview.js 段落拆分而来，保留原有实现。
import {type DiffRow, countCrossings, diff, diffString, isPairedRow, shortenDiffString} from './diff';
import type {Dow, Revision, WikiParams} from '../../Navigation_popups/modules/types';
import type {ApiResponse} from 'types-mediawiki/mw/Api';
import type {DiffDateRow} from '../../Navigation_popups/modules/popupState';
import type {Navpopup} from '../../Navigation_popups/modules/navpopup';
import type {Title} from '../../Navigation_popups/modules/titles';
import {formatDateTime} from './querypreview';
import {runtime} from 'ext.gadget.Navigation_popups';

const {
	completedNavpopTask,
	generalLink,
	getJsObj,
	getMwApi,
	getPageWithCaching,
	getRevisionContent,
	getValueOf,
	pendingNavpopTask,
	pg,
	popupString,
	tprintf,
} = runtime;

// action=compare 响应（本模块消费的最小结构）
interface CompareResponse {
	compare: {fromrevid: number; torevid: number};
}
// prop=info&flagged 响应（本模块消费的最小结构）
interface FlaggedResponse {
	query: {pages: {flagged?: {stable_revid: number}}[]};
}
// revids 查询响应中单个页面
interface DiffApiPage {
	revisions?: Revision[];
}

const loadDiff = (article: Title, oldid: string | null, diff: string, navpop: Navpopup) => {
	navpop.diffData = {
		oldRev: {},
		newRev: {},
	};
	const api = getMwApi();
	const params: WikiParams = {
		action: 'compare',
		prop: ['ids', 'title'],
		smaxage: 600,
		maxage: 600,
	};
	if (article.title) {
		params.fromtitle = article.title;
	}
	switch (diff) {
		case 'cur':
			switch (oldid) {
				case null:
				case '':
				case 'prev':
					// this can only work if we have the title
					// cur -> prev
					params.torelative = 'prev';
					break;
				default:
					params.fromrev = oldid;
					params.torelative = 'cur';
					break;
			}
			break;
		case 'prev':
			if (oldid) {
				params.fromrev = oldid;
			}
			params.torelative = 'prev';
			break;
		case 'next':
			params.fromrev = oldid || 0;
			params.torelative = 'next';
			break;
		default:
			params.fromrev = oldid || 0;
			params.torev = diff || 0;
			break;
	}
	pendingNavpopTask(navpop);
	api.get(params)
		.then((data: ApiResponse) => {
			const {compare} = data as CompareResponse;
			if (!compare?.fromrevid || !compare.torevid) {
				navpop.previewFailed();
				return;
			}
			navpop.diffData.oldRev.revid = compare.fromrevid;
			navpop.diffData.newRev.revid = compare.torevid;
			addReviewLink(navpop);
			const go = () => {
				let url = `${pg.wiki.apiwikibase}?format=json&formatversion=2&action=query&`;
				url += `revids=${compare.fromrevid}|${compare.torevid}`;
				url += '&prop=revisions&rvprop=ids|timestamp|content&rvslots=main';
				try {
					getPageWithCaching(url, doneDiff, navpop);
				} catch {
					navpop.previewFailed();
				}
				return true;
			};
			if (navpop.visible || !getValueOf('popupLazyDownloads')) {
				go();
			} else {
				navpop.addHook(go, 'unhide', 'before', 'DOWNLOAD_DIFFS');
			}
		})
		.fail(() => navpop.previewFailed());
};
const addReviewLink = (navpop: Navpopup) => {
	if (!pg.user.canReview) {
		return;
	}
	// If 'newRev' is older than 'oldRev' than it could be confusing, so we do not show the review link.
	if (navpop.diffData.newRev.revid! <= navpop.diffData.oldRev.revid!) {
		return;
	}
	const params: WikiParams = {
		action: 'query',
		format: 'json',
		formatversion: '2',
		prop: ['info', 'flagged'],
		revids: navpop.diffData.oldRev.revid!,
	};
	getMwApi()
		.get(params)
		.then((data: ApiResponse) => {
			const {pages} = (data as FlaggedResponse).query;
			const stable_revid = (pages[0]!.flagged && pages[0]!.flagged.stable_revid) || 0;
			// The diff can be reviewed if the old version is the last reviewed version
			// TODO: Other possible conditions that we may want to implement instead of this one:
			// - old version is patrolled and the new version is not patrolled
			// - old version is patrolled and the new version is more recent than the last reviewed version
			if (stable_revid === navpop.diffData.oldRev.revid) {
				const action = (): void => {
					const params: WikiParams = {
						action: 'review',
						comment: tprintf('defaultpopupReviewedSummary', [
							navpop.diffData.oldRev.revid,
							navpop.diffData.newRev.revid,
						]),
						revid: navpop.diffData.newRev.revid,
					};
					getMwApi()
						.postWithToken('csrf', params)
						.done(() => {
							navpop.ui.miscTools = navpop.ui.miscTools.filter((tool) => {
								return tool.action !== action;
							});
							// TODO: Update current page and other already constructed popups
						})
						.fail(() => {
							void mw.notify(popupString('Could not marked this edit as patrolled'), {
								tag: 'popups',
								type: 'error',
							});
						});
				};
				navpop.ui.miscTools = [
					...navpop.ui.miscTools,
					{
						label: popupString('mark patrolled'),
						title: popupString('markpatrolledHint'),
						action,
					},
				];
			}
		});
};
const doneDiff = (download: Dow) => {
	if (!download.owner || !download.owner.diffData) {
		return;
	}
	const navpop = download.owner;
	try {
		const {query, error} = getJsObj(download.data ?? '');
		if (error || !Array.isArray(query?.pages)) {
			navpop.previewFailed();
			return;
		}
		const {oldRev, newRev} = navpop.diffData;
		for (const page of query.pages as DiffApiPage[]) {
			for (const revision of page.revisions ?? []) {
				if (revision.revid === oldRev.revid) {
					oldRev.revision = revision;
				}
				if (revision.revid === newRev.revid) {
					newRev.revision = revision;
				}
			}
		}
		if (insertDiff(navpop) && !navpop.ui.failed) {
			completedNavpopTask(navpop);
		}
	} catch {
		navpop.previewFailed();
	}
};
const rmBoringLines = (a: DiffRow[], b: DiffRow[], context?: number): {a: DiffRow[]; b: DiffRow[]} => {
	if (context === undefined) {
		context = 2;
	}
	// this is fairly slow... i think it's quicker than doing a word-based diff from the off, though
	// 稀疏数组：已包含的行标记 1，弱包含（上下文）标记 0.5
	const aa: number[] = [];
	const aaa: DiffRow[] = [];
	const bb: number[] = [];
	const bbb: DiffRow[] = [];
	let i;
	let j;
	// first, gather all disconnected nodes in a and all crossing nodes in a and b
	for (i = 0; i < a.length; ++i) {
		const row = a[i]!;
		// 未配对行（字符串或 paired=false）与原版 !row.paired 语义一致
		if (!isPairedRow(row) || !row.paired) {
			aa[i] = 1;
		} else if (countCrossings(b, a, i, true)) {
			aa[i] = 1;
			bb[row.row] = 1;
		}
	}
	// pick up remaining disconnected nodes in b
	for (i = 0; i < b.length; ++i) {
		if (bb[i] === 1) {
			continue;
		}
		const brow = b[i]!;
		if (!isPairedRow(brow) || !brow.paired) {
			bb[i] = 1;
		}
	}
	// another pass to gather context: we want the neighbours of included nodes which are not
	// yet included we have to add in partners of these nodes, but we don't want to add context
	// for *those* nodes in the next pass
	for (i = 0; i < b.length; ++i) {
		if (bb[i] === 1) {
			for (j = Math.max(0, i - context); j < Math.min(b.length, i + context); ++j) {
				if (!bb[j]) {
					bb[j] = 1;
					const bRow = b[j]!;
					// 原版对字符串行取 row 为 undefined 写入垃圾键，无消费点，守卫后行为等价
					if (isPairedRow(bRow)) {
						aa[bRow.row] = 0.5;
					}
				}
			}
		}
	}
	for (i = 0; i < a.length; ++i) {
		if (aa[i] === 1) {
			for (j = Math.max(0, i - context); j < Math.min(a.length, i + context); ++j) {
				if (!aa[j]) {
					aa[j] = 1;
					const aRow = a[j]!;
					if (isPairedRow(aRow)) {
						bb[aRow.row] = 0.5;
					}
				}
			}
		}
	}
	for (i = 0; i < bb.length; ++i) {
		if (bb[i]! > 0) {
			// it's a row we need
			const bRow = b[i]!;
			if (isPairedRow(bRow)) {
				bbb.push(bRow.text); // joined; partner should be in aa
			} else {
				bbb.push(bRow);
			}
		}
	}
	for (i = 0; i < aa.length; ++i) {
		if (aa[i]! > 0) {
			// it's a row we need
			const aRow = a[i]!;
			if (isPairedRow(aRow)) {
				aaa.push(aRow.text);
			} else {
				// joined; partner should be in aa
				aaa.push(aRow);
			}
		}
	}
	return {
		a: aaa,
		b: bbb,
	};
};
const stripOuterCommonLines = (a: string[], b: string[], context: number) => {
	let i = 0;
	while (i < a.length && i < b.length && a[i] === b[i]) {
		++i;
	}
	let j = a.length - 1;
	let k = b.length - 1;
	while (j >= 0 && k >= 0 && a[j] === b[k]) {
		--j;
		--k;
	}
	return {
		a: a.slice(Math.max(0, i - 1 - context), Math.min(a.length + 1, j + context + 1)),
		b: b.slice(Math.max(0, i - 1 - context), Math.min(b.length + 1, k + context + 1)),
	};
};
const insertDiff = (navpop: Navpopup) => {
	// for speed reasons, we first do a line-based diff, discard stuff that seems boring, then
	// do a word-based diff
	// FIXME: sometimes this gives misleading diffs as distant chunks are squashed together
	const oldContent = getRevisionContent(navpop.diffData.oldRev.revision);
	const newContent = getRevisionContent(navpop.diffData.newRev.revision);
	if (oldContent === null || newContent === null) {
		navpop.previewFailed();
		return false;
	}
	let oldlines = oldContent.split('\n');
	let newlines = newContent.split('\n');
	let inner = stripOuterCommonLines(oldlines, newlines, getValueOf('popupDiffContextLines'));
	oldlines = inner.a;
	newlines = inner.b;
	let truncated = false;
	getValueOf('popupDiffMaxLines');
	if (oldlines.length > pg.option.popupDiffMaxLines || newlines.length > pg.option.popupDiffMaxLines) {
		// truncate
		truncated = true;
		inner = stripOuterCommonLines(
			oldlines.slice(0, pg.option.popupDiffMaxLines),
			newlines.slice(0, pg.option.popupDiffMaxLines),
			pg.option.popupDiffContextLines
		);
		oldlines = inner.a;
		newlines = inner.b;
	}
	const lineDiff = diff(oldlines, newlines);
	const lines2 = rmBoringLines(lineDiff.o, lineDiff.n);
	const oldlines2 = lines2.a;
	const newlines2 = lines2.b;
	const dates: DiffDateRow[] = getValueOf('popupDiffDates') ? diffDatesTable(navpop) : [];
	const htmlChunks = shortenDiffString(
		diffString(oldlines2.join('\n'), newlines2.join('\n')),
		getValueOf('popupDiffContextCharacters')
	).map((chunk) => {
		return chunk.split('\n').join('<br>');
	});
	navpop.ui.preview = [
		{
			kind: 'diff',
			dates,
			htmlChunks,
			truncated,
			truncatedText: popupString('Diff truncated for performance reasons'),
		},
	];
	return true;
};
const diffDatesTable = (navpop: Navpopup): DiffDateRow[] => {
	return [
		diffDatesTableRow(navpop.diffData.newRev.revision!, tprintf('New revision')),
		diffDatesTableRow(navpop.diffData.oldRev.revision!, tprintf('Old revision')),
	];
};
const diffDatesTableRow = (revision: Revision, label: string): DiffDateRow => {
	return {
		label: generalLink({
			url: `${mw.config.get('wgScript')}?oldid=${revision.revid}`,
			text: `${label} #${revision.revid}`,
			title: label,
		}),
		date: formatDateTime(new Date(revision.timestamp), 'datetime'),
	};
};

export {
	addReviewLink,
	diffDatesTable,
	diffDatesTableRow,
	doneDiff,
	insertDiff,
	loadDiff,
	rmBoringLines,
	stripOuterCommonLines,
};
