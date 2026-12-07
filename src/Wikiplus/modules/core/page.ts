import Log from '../utils/log';
import Wiki from '../services/wiki';

class Page {
	timestamp: string = '';
	editToken: string = '';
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
	constructor({title, revisionId = 0}: {title: string; revisionId: number}) {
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
	async init({editToken}: {editToken: string} = {editToken: ''}): Promise<void> {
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
	async getEditToken(): Promise<string | void> {
		await mw.loader.using('mediawiki.user');
		if (mw.user.tokens.get('csrfToken') && mw.user.tokens.get('csrfToken') !== '+\\') {
			// 如果 MediaWiki JavaScript API 可以直接获得 EditToken 则直接返回
			// Return EditToken retrieved from MediaWiki JavaScript API if accessible
			this.editToken = mw.user.tokens.get('csrfToken');
			return;
		}
		// 从API获得EditToken
		// Get EditToken from MediaWiki API
		this.editToken = (await Wiki.getEditToken()) as string;
	}

	/**
	 * 获得编辑基准时间戳
	 * Get Base Timestamp
	 */
	async getTimestamp(): Promise<string | void> {
		const {timestamp, revisionId} = (await Wiki.getPageInfo({
			revisionId: this.revisionId,
			title: this.title,
		})) as Partial<PageInfo>;
		this.timestamp = timestamp as string;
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
		const {contentmodel} = (await Wiki.getPageInfo({
			revisionId: this.revisionId,
			title: this.title,
		})) as PageInfo;
		this.contentmodel = contentmodel || 'wikitext';
	}

	/**
	 * 获得 WikiText
	 *
	 * @param {Object} config
	 * @param {string|number} config.section
	 * @param {string} config.revisionId
	 */
	async getWikiText({section = ''}: {section?: number | string} = {}): Promise<string> {
		if (!this.revisionId) {
			return '';
		}
		const sec = section === -1 ? 0 : section;
		if (this.sectionCache[sec]) {
			return this.sectionCache[sec];
		}
		const wikiText = (await Wiki.getWikiText({
			section: sec,
			revisionId: this.revisionId,
		})) as string;
		Log.info(`Wikitext of ${this.title}#${section} fetched.`);
		this.sectionCache[sec] = wikiText;
		return wikiText;
	}

	/**
	 * 解析 WikiText
	 *
	 * @param {string} wikitext
	 */
	async parseWikiText(wikitext: string): Promise<string | void> {
		return await Wiki.parseWikiText(wikitext, this.title);
	}

	/**
	 * 编辑页面
	 *
	 * @param {ApiEditPageParams} payload
	 */
	async edit(payload: ApiEditPageParams): Promise<true | void> {
		if (!this.editToken) {
			Log.error('fail_to_get_edittoken');
			return;
		}
		if (!this.timestamp && !this.isNewPage) {
			// 如果不是创建新页面 又没有基准时间戳 则有可能造成编辑覆盖 保险起见直接拒绝
			Log.error('fail_to_get_timestamp');
			return;
		}
		return await Wiki.edit({
			title: this.title,
			editToken: this.editToken,
			...(this.timestamp ? {timestamp: this.timestamp} : {}),
			...payload,
			additionalConfig: {
				...(this.isNewPage ? {createonly: this.isNewPage} : {}),
			},
		});
	}
}

export default Page;
