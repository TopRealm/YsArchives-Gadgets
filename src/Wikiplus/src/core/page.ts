import type {EditPayload} from '../types';
import Log from '../utils/log';
import Wiki from '../services/wiki';
import {normalizeSection} from '../utils/helpers';

class Page {
	timestamp = '';
	editToken = '';
	title: string;
	revisionId: number;

	inited = false;
	isNewPage = false;

	contentmodel = 'wikitext';

	sectionCache: Record<string, string> = {};

	/**
	 * @param {Object} params
	 * @param {string} params.title 页面标题 Page Name (optional)
	 * @param {number} params.revisionId 页面修订编号 Revision Id
	 */
	constructor({title, revisionId = 0}: {title: string; revisionId?: number | undefined}) {
		this.title = title;
		this.revisionId = revisionId;
		this.isNewPage = !revisionId;
	}

	/**
	 * 初始化 获得页面EditToken和初始TimeStamp
	 * Initialization.
	 *
	 * @param {Object} params
	 * @param {string} params.editToken (optional) 如果提供了editToken，将不会再获取
	 */
	async init({editToken = ''}: {editToken?: string} = {}): Promise<void> {
		const promiseArr = [this.getTimestamp(), this.getContentModel()];
		if (!editToken) {
			promiseArr.push(this.getEditToken());
		}
		await Promise.all(promiseArr);
		this.inited = true;
		Log.info(`Page initialization for ${this.title}#${this.revisionId} finished.`);
	}

	/**
	 * 获得 EditToken
	 * Get EditToken
	 */
	async getEditToken(): Promise<void> {
		await mw.loader.using('mediawiki.user');
		const csrfToken = mw.user.tokens.get('csrfToken');
		if (csrfToken && csrfToken !== '+\\') {
			// 如果 MediaWiki JavaScript API 可以直接获得 EditToken 则直接返回
			// Return EditToken retrieved from MediaWiki JavaScript API if accessible
			this.editToken = csrfToken;
			return;
		}
		// 从API获得EditToken
		// Get EditToken from MediaWiki API
		this.editToken = await Wiki.getEditToken();
	}

	/**
	 * 获得编辑基准时间戳
	 * Get Base Timestamp
	 */
	async getTimestamp(): Promise<void> {
		const {timestamp, revisionId} = await Wiki.getPageInfo({
			revisionId: this.revisionId,
			title: this.title,
		});
		this.timestamp = timestamp ?? '';
		if (revisionId) {
			this.revisionId = revisionId;
			this.isNewPage = false;
		}
	}

	/**
	 * 获得页面内容模型
	 *
	 * @param {Object} config
	 * @param {string} config.revisionId
	 */
	async getContentModel(): Promise<void> {
		const {contentmodel} = await Wiki.getPageInfo({
			revisionId: this.revisionId,
			title: this.title,
		});
		this.contentmodel = contentmodel || 'wikitext';
	}

	/**
	 * 获得 WikiText
	 *
	 * @param {Object} config
	 * @param {string|number} config.section
	 * @param {string} config.revisionId
	 */
	async getWikiText({section = ''}: {section?: string | number} = {}): Promise<string> {
		if (!this.revisionId) {
			return '';
		}
		const normalizedSection = normalizeSection(section);
		// Keep whole-page edits separate from the real section 0.
		const sec = normalizedSection === -1 ? '' : normalizedSection;
		if (Object.hasOwn(this.sectionCache, sec)) {
			return this.sectionCache[sec]!;
		}
		const wikiText = await Wiki.getWikiText({
			section: sec,
			revisionId: this.revisionId,
		});
		Log.info(`Wikitext of ${this.title}#${section} fetched.`);
		this.sectionCache[sec] = wikiText;
		return wikiText;
	}

	/**
	 * 解析 WikiText
	 *
	 * @param {string} wikitext
	 */
	async parseWikiText(wikitext: string): Promise<string | undefined> {
		return await Wiki.parseWikiText(wikitext, this.title);
	}

	/**
	 * 编辑页面
	 *
	 * @param {EditPayload} payload
	 */
	async edit(
		payload: EditPayload,
		{useRevisionBase = false}: {useRevisionBase?: boolean} = {}
	): Promise<true | undefined> {
		if (!this.editToken) {
			Log.error('fail_to_get_edittoken');
			return;
		}
		if (!this.isNewPage && (useRevisionBase ? !this.revisionId : !this.timestamp)) {
			// 如果不是创建新页面 又没有编辑基准 则有可能造成编辑覆盖 保险起见直接拒绝
			Log.error('fail_to_get_timestamp');
			return;
		}
		return await Wiki.edit({
			title: this.title,
			editToken: this.editToken,
			...(useRevisionBase ? {baseRevisionId: this.revisionId} : {timestamp: this.timestamp}),
			...payload,
			additionalConfig: {
				...(this.isNewPage ? {createonly: this.isNewPage} : {}),
			},
		});
	}
}

export default Page;
