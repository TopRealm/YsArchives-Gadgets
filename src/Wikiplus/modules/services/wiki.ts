/* eslint-disable class-methods-use-this */
import Log from '../utils/log';
import i18n from '../utils/i18n';
import requests from '../utils/requests';
import {unwrapSections} from '../utils/unwrap';

class Wiki {
	pageInfoCache: Record<string, PageInfoCacheItem> = {};
	/**
	 * 获得 Edit Token
	 * Get Edit Token
	 *
	 * @returns {Promise<string| void>}
	 */
	async getEditToken(): Promise<string | void> {
		// 尝试从 API 获得 EditToken
		// Try to get EditToken from API
		const response = await requests.get({
			action: 'query',
			meta: 'tokens',
			format: 'json',
		});
		if (
			response.query &&
			response.query.tokens &&
			response.query.tokens.csrftoken &&
			response.query.tokens.csrftoken !== '+\\'
		) {
			return response.query.tokens.csrftoken;
		}
		Log.error('fail_to_get_edittoken');
	}
	/**
	 * 获得页面上一版本时间戳
	 * Get the timestamp of the last revision of page specified.
	 *
	 * @param {Object} param
	 * @param {string} param.title 页面名 / Pagename
	 * @param {number} param.revisionId 修订版本号 / Revision ID
	 * @param {string} param.contentmodel 内容模型 / Content Model
	 * @returns {Promise<{timestamp?: string; revisionId?: number; contentmodel: string;}>}
	 */
	async getPageInfo({title, revisionId}: {title: string; revisionId?: number}): Promise<PageInfo | void> {
		try {
			const params: ApiQueryRevisionsParams & ApiQueryInfoParams = {
				action: 'query',
				prop: 'revisions|info',
				rvprop: 'timestamp|ids',
				format: 'json',
				formatversion: '2',
			};
			if (revisionId) {
				params.revids = revisionId;
			} else if (title) {
				if (this.pageInfoCache[title]) {
					// Hit cache
					return {
						timestamp: this.pageInfoCache[title].timestamp as string,
						revisionId: this.pageInfoCache[title].revid as number,
						contentmodel: this.pageInfoCache[title].contentmodel,
					};
				}
				params.titles = title;
			}
			const response = await requests.get(params);
			if (response.query && response.query.pages) {
				// `formatversion=2` returns `pages` as an array and flags missing pages
				// with `missing` instead of a `-1` page id
				const [page] = response.query.pages;
				const contentmodel = page.contentmodel;
				if (page.missing) {
					// 不存在这一页面
					// Page not found.
					this.pageInfoCache[title] = {contentmodel};
					return {
						contentmodel,
					};
				}
				const pageInfo = page.revisions[0];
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
			Log.error('fail_to_get_edittoken');
		}
	}
	/**
	 * 获得页面的 Wikitext
	 * Get wikitext of the page.
	 *
	 * @param {Object} config
	 * @param {number} config.revisionId 版本号
	 * @param {string} config.section 段落号
	 * @return {Promise<string>} wikitext内容
	 */
	async getWikiText({section, revisionId}: {section: string | number; revisionId: number}): Promise<string | void> {
		if (!revisionId) {
			return '';
		}
		const params: ApiQueryRevisionsParams = {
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
		if (section) {
			params.rvsection = section;
		}
		let response;
		try {
			response = await requests.get(params);
		} catch {
			Log.error('fail_to_get_wikitext');
		}
		if (response.query && response.query.pages) {
			const [page] = response.query.pages;
			if (page.missing) {
				// 不存在这一页面
				// Page not found.
				return '';
			}
			const [revision] = page.revisions;
			const content = revision.slots.main.content as string;
			if (typeof content === 'string') {
				return content;
			}
			Log.error('fail_to_get_wikitext');
		}
		Log.error('fail_to_get_wikitext');
	}
	/**
	 * 解析 Wikitext
	 *
	 * @param {string} wikitext wikitext
	 * @param {string} title 页面标题
	 * @param {Object} config 设置
	 * @return {Promise<string>} 解析结果 HTML
	 */
	async parseWikiText(wikitext: string, title: string = '', config = {}): Promise<string | void> {
		try {
			const response = await requests.post({
				format: 'json',
				formatversion: '2',
				action: 'parse',
				text: wikitext,
				title,
				pst: 'true',
				...config,
			});
			if (response.parse && response.parse.text) {
				// `formatversion=2` returns `parse.text` as a plain string
				// 剥离 Parsoid 输出中的 <section> 包装，保证预览结构与页面渲染一致
				const $container: JQuery = $('<div>').html(response.parse.text as string);
				unwrapSections($container[0]!);
				return $container.html();
			}
		} catch {
			Log.error('cant_parse_wikitext');
		}
	}

	/**
	 * 编辑页面
	 *
	 * @param {EditParams} param
	 */
	async edit({
		title,
		content,
		editToken,
		timestamp,
		config = {},
		additionalConfig = {},
	}: EditParams): Promise<true | void> {
		let response;
		try {
			response = await requests.post({
				action: 'edit',
				format: 'json',
				text: content,
				title,
				token: editToken,
				...(timestamp ? {basetimestamp: timestamp} : {}),
				...config,
				...additionalConfig,
			});
		} catch {
			Log.error('network_edit_error');
		}
		if (response.edit) {
			if (response.edit.result === 'Success') {
				return true;
			}
			if (response.edit.code) {
				// Abuse Filter
				throw new Error(`
                        ${i18n.translate('hit_abusefilter')}:${response.edit.info.replace('/Hit AbuseFilter: /ig', '')}
                        <br>
                        <div style="font-size: smaller;">${response.edit.warning}</div>
                    `);
			} else {
				Log.error('unknown_edit_error');
			}
		} else if (response.error && response.error.code) {
			Log.error(response.error.code);
		} else if (response.code) {
			Log.error(response.code);
		} else {
			Log.error('unknown_edit_error');
		}
	}

	/**
	 * 获得指定页面最新修订编号
	 * Get latest revisionId of a page.
	 *
	 * @param {string} title
	 */
	async getLatestRevisionIdForPage(title: string): Promise<number> {
		const {revisionId} = (await this.getPageInfo({title})) as {
			revisionId: number;
		};
		return revisionId;
	}
}

export default new Wiki();
