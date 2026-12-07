/*! Twinkle.js - twinklebatchprotect.ts */
import {Morebits, type MorebitsWikiApi} from './morebits';
import type {PageItem, TwStatusExposed} from './types';
import {UTC8_OFFSET_MINUTES} from './utils/utc8';
import {mountLazyDialog} from './utils/lazyDialogs';
import {reactive} from 'vue';
import {uls} from './utils/useUls';

/**
 * twinklebatchprotect.ts: Batch protect module (sysops only)
 * Mode of invocation: Tab ("P-batch")
 * Active on: Existing project pages and user pages;
 * existing and non-existing categories; Special:PrefixIndex
 *
 * Protection logic (`evaluate`, `callbacks.main`) lives in
 * `ui/TwBatchProtectDialog.vue`; this file provides the module entry and
 * the page-list loading.
 */
interface ApiQueryPage {
	title: string;
	ns: number;
	missing?: boolean | '';
	redirect?: boolean | '';
	revisions?: {user: string; size: number}[];
	imageinfo?: {user: string}[];
	protection: {type: string; level: string; expiry: string}[];
}

export interface TwinkleBatchProtectModule {
	(): void;
	callback: () => void;
}

declare global {
	interface TwinkleModules {
		batchprotect?: TwinkleBatchProtectModule;
	}
}

const twinklebatchprotect = ((): void => {
	if (
		Morebits.userIsSysop &&
		((mw.config.get('wgArticleId') > 0 && [2, 4].includes(mw.config.get('wgNamespaceNumber'))) ||
			mw.config.get('wgNamespaceNumber') === 14 ||
			mw.config.get('wgCanonicalSpecialPageName') === 'Prefixindex')
	) {
		Twinkle.addPortletLink(twinklebatchprotect.callback, '批保', 'tw-pbatch', '批量保护链出页面');
	}
}) as TwinkleBatchProtectModule;

twinklebatchprotect.callback = () => {
	const listData = reactive({
		pages: [] as PageItem[],
		loaded: false,
	});
	const dialogInstance: {current: TwStatusExposed | null} = {current: null};
	mountLazyDialog('TwBatchProtectDialog', {
		ref: (instance: unknown) => {
			dialogInstance.current = (instance as TwStatusExposed) ?? null;
		},
		title: '批保',
		levels: Twinkle.protect?.protectionLevels ?? [],
		moveLevels: (Twinkle.protect?.protectionLevels ?? []).filter((level) => {
			return level.value !== 'autoconfirmed';
		}),
		lengths: Twinkle.protect?.protectionLengths ?? [],
		list: listData,
		footerLinks: [
			{text: '保护方针', href: mw.util.getUrl('LIB:PROT')},
			{text: uls('帮助文档', '幫助文檔'), href: mw.util.getUrl('H:TW/DOC#保护')},
			{text: uls('问题反馈', '問題反饋'), href: mw.util.getUrl('HT:TW')},
		],
	});
	// Init Morebits.status in the dialog before the page list arrives
	const statusRoot = dialogInstance.current?.getStatusRoot() ?? null;
	if (statusRoot) {
		Morebits.status.init(statusRoot);
	}
	const query: Record<string, unknown> = {
		action: 'query',
		prop: 'revisions|info|imageinfo',
		rvprop: 'size|user',
		inprop: 'protection',
		format: 'json',
	};
	if (mw.config.get('wgNamespaceNumber') === 14) {
		// categories
		query['generator'] = 'categorymembers';
		query['gcmtitle'] = mw.config.get('wgPageName');
		query['gcmlimit'] = Twinkle.getPref('batchMax');
	} else if (mw.config.get('wgCanonicalSpecialPageName') === 'Prefixindex') {
		query['generator'] = 'allpages';
		query['gapnamespace'] =
			mw.util.getParamValue('namespace') ||
			(document.querySelector('select[name="namespace"]') as HTMLSelectElement | null)?.value ||
			'';
		query['gapprefix'] =
			mw.util.getParamValue('prefix') ||
			(document.querySelector('input[name="prefix"]') as HTMLInputElement | null)?.value ||
			'';
		query['gaplimit'] = Twinkle.getPref('batchMax');
	} else {
		query['generator'] = 'links';
		query['titles'] = mw.config.get('wgPageName');
		query['gpllimit'] = Twinkle.getPref('batchMax');
	}
	const api = new Morebits.wiki.api(uls('抓取页面列表', '抓取頁面列表'), query, (apiobj: MorebitsWikiApi) => {
		const queryResult = apiobj.getResponse() as unknown as {query?: {pages?: ApiQueryPage[]}};
		const pages = queryResult.query?.pages ?? [];
		pages.sort(Twinkle.sortByNamespace);
		for (const page of pages) {
			const metadata: string[] = [];
			const missing = !!page.missing;
			if (missing) {
				metadata.push('页面不存在');
			} else {
				if (page.redirect) {
					metadata.push('重定向');
				}
				if (page.ns === 6) {
					metadata.push(`上传者：${page.imageinfo?.[0]?.user}，最后编辑者：${page.revisions?.[0]?.user}`);
				} else {
					metadata.push(`${mw.language.convertNumber(page.revisions?.[0]?.size ?? 0)}字节`);
				}
			}
			const protectionType = missing ? 'create' : 'edit';
			let editProt: ApiQueryPage['protection'][number] | undefined;
			for (let index = page.protection.length - 1; index >= 0; index--) {
				const protection = page.protection[index];
				if (protection?.type === protectionType && protection.level) {
					editProt = protection;
					break;
				}
			}
			if (editProt) {
				let level = '';
				switch (editProt.level) {
					case 'autoconfirmed':
						level = uls('半保护', '半保護');
						break;
					case 'templateeditor':
						level = uls('模板保护', '模板保護');
						break;
					case 'sysop':
						level = uls('全保护', '全保護');
						break;
					case 'revisionprotected':
						level = uls('版本保护', '版本保護');
						break;
					case 'officialprotected':
						level = uls('裁委会保护', '裁委會保護');
						break;
					default:
						level = uls('未知保护类型', '未知保護類別');
						break;
				}
				metadata.push(
					`${missing ? '白纸' : ''}${level}${
						editProt.expiry === 'infinity'
							? '（永久）'
							: `（${new Morebits.date(editProt.expiry).calendar(UTC8_OFFSET_MINUTES)} (UTC+8)过期）`
					}`
				);
			}
			const {title} = page;
			listData.pages.push({
				title,
				label: title + (metadata.length > 0 ? ` (${metadata.join('; ')})` : ''),
				isProtected: !!editProt,
			});
		}
		listData.loaded = true;
		// The page-list query is done; drop the transient status messages
		dialogInstance.current?.clear();
	});
	api.statelem.status(uls('加载中……', '載入中……'));
	api.post();
};

Twinkle.batchprotect = twinklebatchprotect;
Twinkle.addInitCallback(twinklebatchprotect, 'batchprotect');

export {};
