/* eslint-disable class-methods-use-this */
import type {EditParams, PageInfo, PageInfoCacheItem} from '../types';
import {getEditConflictParams, normalizeSection} from '../utils/helpers';
import requests, {type RequestParams} from '../utils/requests';
import Log from '../utils/log';
import i18n from '../utils/i18n';
import {unwrapSections} from '../utils/unwrap';

interface ApiError {
	code?: string;
	info?: string;
}

interface QueryTokensResponse {
	query?: {
		tokens?: {
			csrftoken?: string;
		};
	};
	error?: ApiError;
}

interface PageInfoQuery extends RequestParams {
	action: 'query';
	prop: 'revisions|info';
	rvprop: 'timestamp|ids';
	format: 'json';
	formatversion: '2';
	revids?: number;
	titles?: string;
}

interface PageInfoPage {
	contentmodel: string;
	missing?: boolean;
	revisions?: Array<{
		timestamp?: string;
		revid?: number;
	}>;
}

interface QueryPageInfoResponse {
	query?: {
		pages?: PageInfoPage[];
	};
	error?: ApiError;
}

interface WikitextQuery extends RequestParams {
	action: 'query';
	prop: 'revisions';
	rvprop: 'content';
	rvslots: 'main';
	format: 'json';
	formatversion: '2';
	revids?: number;
	rvsection?: string;
}

interface RevisionContent {
	slots?: {
		main?: {
			content?: string;
		};
	};
}

interface WikitextPage {
	missing?: boolean;
	revisions?: RevisionContent[];
}

interface QueryWikitextResponse {
	query?: {
		pages?: WikitextPage[];
	};
	error?: ApiError;
}

interface ParseResponse {
	parse?: {
		text?: string;
	};
	error?: ApiError;
}

interface EditResult {
	result?: string;
	code?: string;
	info?: string;
	warning?: string;
}

interface EditResponse {
	edit?: EditResult;
	error?: ApiError;
	code?: string;
}

class Wiki {
	pageInfoCache: Record<string, PageInfoCacheItem> = {};

	/**
	 * 获得 Edit Token
	 * Get Edit Token
	 */
	async getEditToken(): Promise<string> {
		// 尝试从 API 获得 EditToken
		// Try to get EditToken from API
		const response = await requests.get<QueryTokensResponse>({
			action: 'query',
			meta: 'tokens',
			format: 'json',
		});
		const csrfToken = response.query?.tokens?.csrftoken;
		if (csrfToken && csrfToken !== '+\\') {
			return csrfToken;
		}
		return Log.error('fail_to_get_edittoken');
	}

	/**
	 * 获得页面上一版本时间戳
	 * Get the timestamp of the last revision of page specified.
	 *
	 * @param param
	 * @param param.title 页面名 / Pagename
	 * @param param.revisionId 修订版本号 / Revision ID
	 */
	async getPageInfo({title, revisionId}: {title: string; revisionId?: number}): Promise<PageInfo> {
		try {
			const params: PageInfoQuery = {
				action: 'query',
				prop: 'revisions|info',
				rvprop: 'timestamp|ids',
				format: 'json',
				formatversion: '2',
			};
			if (revisionId) {
				params.revids = revisionId;
			} else if (title) {
				const cachedPageInfo = this.pageInfoCache[title];
				if (cachedPageInfo) {
					// Hit cache
					return {
						timestamp: cachedPageInfo.timestamp,
						revisionId: cachedPageInfo.revid,
						contentmodel: cachedPageInfo.contentmodel,
					};
				}
				params.titles = title;
			}
			const response = await requests.get<QueryPageInfoResponse>(params);
			if (response.query?.pages) {
				// `formatversion=2` returns `pages` as an array and flags missing pages
				// with `missing` instead of a `-1` page id
				const [page] = response.query.pages;
				if (!page) {
					return Log.error('fail_to_get_pageinfo');
				}
				const {contentmodel} = page;
				if (page.missing) {
					// 不存在这一页面
					// Page not found.
					this.pageInfoCache[title] = {contentmodel};
					return {
						contentmodel,
					};
				}
				const [pageInfo] = page.revisions ?? [];
				if (!pageInfo) {
					return Log.error('fail_to_get_pageinfo');
				}
				if (title) {
					this.pageInfoCache[title] = {...pageInfo, contentmodel};
				}
				return {
					timestamp: pageInfo.timestamp,
					revisionId: pageInfo.revid,
					contentmodel,
				};
			}
		} catch {
			return Log.error('fail_to_get_edittoken');
		}
		return Log.error('fail_to_get_pageinfo');
	}

	/**
	 * 获得页面的 Wikitext
	 * Get wikitext of the page.
	 *
	 * @param config
	 * @param config.revisionId 版本号
	 * @param config.section 段落号
	 * @return wikitext内容
	 */
	async getWikiText({section, revisionId}: {section?: string | number; revisionId?: number}): Promise<string> {
		if (!revisionId) {
			return '';
		}
		const params: WikitextQuery = {
			action: 'query',
			prop: 'revisions',
			rvprop: 'content',
			// `formatversion=2` nests the revision content under `slots.main`
			rvslots: 'main',
			format: 'json',
			formatversion: '2',
		};
		if (revisionId) {
			params.revids = revisionId;
		}
		const normalizedSection = normalizeSection(section);
		if (normalizedSection !== -1) {
			params.rvsection = normalizedSection;
		}
		let response: QueryWikitextResponse;
		try {
			response = await requests.get<QueryWikitextResponse>(params);
		} catch {
			return Log.error('fail_to_get_wikitext');
		}
		if (response.query?.pages) {
			const [page] = response.query.pages;
			if (!page) {
				return Log.error('fail_to_get_wikitext');
			}
			if (page.missing) {
				// 不存在这一页面
				// Page not found.
				return '';
			}
			const [revision] = page.revisions ?? [];
			if (!revision) {
				return Log.error('fail_to_get_wikitext');
			}
			const content = revision.slots?.main?.content;
			if (typeof content === 'string') {
				return content;
			}
			return Log.error('fail_to_get_wikitext');
		}
		return Log.error('fail_to_get_wikitext');
	}

	/**
	 * 解析 Wikitext
	 *
	 * @param wikitext wikitext
	 * @param title 页面标题
	 * @param config 设置
	 * @return 解析结果 HTML
	 */
	async parseWikiText(wikitext: string, title: string = '', config: RequestParams = {}): Promise<string | undefined> {
		try {
			const response = await requests.post<ParseResponse>({
				format: 'json',
				formatversion: '2',
				action: 'parse',
				text: wikitext,
				title,
				pst: 'true',
				...config,
			});
			if (response.parse?.text) {
				// `formatversion=2` returns `parse.text` as a plain string
				// 剥离 Parsoid 输出中的 <section> 包装，保证预览结构与页面渲染一致
				const $container = $('<div>').html(response.parse.text);
				const container = $container[0];
				if (!container) {
					return;
				}
				unwrapSections(container);
				return $container.html();
			}
		} catch {
			return Log.error('cant_parse_wikitext');
		}
		return undefined;
	}

	/**
	 * 编辑页面
	 *
	 * @param param
	 */
	async edit({
		title,
		content,
		editToken,
		timestamp,
		baseRevisionId,
		config = {},
		additionalConfig = {},
	}: EditParams = {}): Promise<true> {
		let response: EditResponse;
		try {
			response = await requests.post<EditResponse>({
				action: 'edit',
				format: 'json',
				text: content,
				title,
				token: editToken,
				...config,
				...additionalConfig,
				...getEditConflictParams({baseRevisionId, timestamp}),
			});
		} catch {
			return Log.error('network_edit_error');
		}
		if (response.edit) {
			if (response.edit.result === 'Success') {
				return true;
			}
			if (response.edit.code) {
				// Abuse Filter
				const {info = '', warning = ''} = response.edit;
				throw new Error(`
                        ${i18n.translate('hit_abusefilter')}:${info.replace('/Hit AbuseFilter: /ig', '')}
                        <br>
                        <div style="font-size: smaller;">${warning}</div>
                    `);
			} else {
				return Log.error('unknown_edit_error');
			}
		} else if (response.error?.code) {
			return Log.error(response.error.code);
		} else if (response.code) {
			return Log.error(response.code);
		} else {
			return Log.error('unknown_edit_error');
		}
	}

	/**
	 * 获得指定页面最新修订编号
	 * Get latest revisionId of a page.
	 */
	async getLatestRevisionIdForPage(title: string): Promise<number | undefined> {
		const {revisionId} = await this.getPageInfo({title});
		return revisionId;
	}
}

export default new Wiki();
