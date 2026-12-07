import * as OPTIONS from '../options.json';
import {
	CLASS_NAME,
	CLASS_NAME_CONTAINER,
	CLASS_NAME_CONTAINER_DATA,
	CLASS_NAME_CONTAINER_DATA_CATEGORY_LIST,
	CLASS_NAME_CONTAINER_DATA_CATEGORY_LIST_ACTION,
	CLASS_NAME_CONTAINER_DATA_CATEGORY_LIST_NO_FOUND,
	CLASS_NAME_CONTAINER_DATA_MARK_COUNTER,
	CLASS_NAME_CONTAINER_DATA_SEARCH_INPUT_CONTAINER_INPUT,
	CLASS_NAME_CONTAINER_DATA_SELECTIONS,
	CLASS_NAME_CONTAINER_DATA_SELECTIONS_ALL,
	CLASS_NAME_CONTAINER_DATA_SELECTIONS_NONE,
	CLASS_NAME_CONTAINER_HEAD,
	CLASS_NAME_CONTAINER_HEAD_LINK,
	CLASS_NAME_CONTAINER_HEAD_LINK_ENABLED,
	CLASS_NAME_CURRENT_COUNTER,
	CLASS_NAME_FEEDBACK,
	CLASS_NAME_FEEDBACK_DONE,
	CLASS_NAME_LABEL,
	CLASS_NAME_LABEL_DONE,
	CLASS_NAME_LABEL_SELECTED,
	DEFAULT_SETTING,
	VARIANTS,
} from './constant';
import type {MessageKey, Setting} from './types';
import {DEFAULT_MESSAGES} from './messages';
import {api} from './api';
import {getCachedKeys} from './getCachedKeys';
import {getLegacyParserParams} from 'ext.gadget.Util';

const {wgCanonicalSpecialPageName, wgFormattedNamespaces, wgNamespaceIds, wgNamespaceNumber, wgTitle} = mw.config.get();

type OpenSearchResponse = [query: string, titles: string[], redirects: string[]];
type CategoriesQueryResponse = {query: {pages: {missing?: boolean; categories?: {title: string}[]}[]}};
type CategoryMembersQueryResponse = {query: {categorymembers?: {title: string}[]}};
type RevisionsQueryResponse = {
	query: {
		tokens: {csrftoken: string};
		pages: {
			starttimestamp?: string | number;
			revisions?: {timestamp?: string | number; slots: {main: {content: string}}}[];
		}[];
	};
};

/**
 * Changes category of multiple files
 */
const catALot = async ($body: JQuery<HTMLBodyElement>): Promise<void> => {
	/*! Cat-a-lot | CC-BY-SA-4.0 <https://ysymh.cc/H:CC-BY-SA-4.0> */
	class CAL {
		public static isSearchMode = false;

		private static readonly MESSAGES: Record<MessageKey, string> = DEFAULT_MESSAGES;
		private static readonly DEFAULT_SETTING: Setting = DEFAULT_SETTING;

		private static readonly API_TAG: string = OPTIONS.apiTag;
		private static readonly TARGET_NAMESPACE: number = OPTIONS.targetNamespace;

		private static readonly CURRENT_CATEGROY: string = wgTitle;

		private static readonly wgFormattedNamespaces: Record<number, string> = wgFormattedNamespaces;
		private static readonly wgNamespaceIds: Record<string, number> = wgNamespaceIds;

		private static api = api;

		private static alreadyThere: string[] = [];
		private static connectionError: string[] = [];
		private static notFound: string[] = [];
		private static counterCurrent = 0;
		private static counterNeeded = 0;

		private static counterCat = 0;
		private static currentCategory = '';

		private static dialogHeight = 450;
		private static editToken = '';
		private static localCatName = wgFormattedNamespaces[CAL.TARGET_NAMESPACE] as string;

		private static parentCats: string[] = [];
		private static subCats: string[] = [];

		private static settings: NonNullable<typeof window.CatALotPrefs> = {};
		private static variantCache: Record<string, string[]> = {};

		// Rate limiting: set to 1000 ms for ~1 request per second
		private static requestDelay = 1000;
		private static requestQueue: {
			fn: () => Promise<unknown>;
			resolve: (value: unknown) => void;
			reject: (reason: unknown) => void;
		}[] = [];
		private static processingQueue = false;
		private static lastStart = 0;

		private static enqueueApiCall<T>(fn: () => T): Promise<Awaited<T>> {
			return new Promise<Awaited<T>>((resolve, reject) => {
				CAL.requestQueue.push({
					fn: fn as unknown as () => Promise<unknown>,
					resolve: resolve as (v: unknown) => void,
					reject: reject as (e: unknown) => void,
				});
				if (!CAL.processingQueue) {
					CAL.processingQueue = true;
					void CAL.processQueue();
				}
			});
		}

		private static async processQueue(): Promise<void> {
			while (CAL.requestQueue.length) {
				const {fn, resolve, reject} = CAL.requestQueue.shift()!;
				const now = Date.now();
				const wait = Math.max(0, CAL.requestDelay - (now - CAL.lastStart));
				if (wait) {
					await new Promise((r) => setTimeout(r, wait));
				}
				CAL.lastStart = Date.now();
				try {
					const res = await fn();
					resolve(res);
				} catch (e) {
					reject(e);
				}
			}
			CAL.processingQueue = false;
		}

		private static $counter: JQuery = $();
		private static $progressDialog: JQuery = $();
		private static $labels: JQuery = $();
		private static $selectedLabels: JQuery = $();

		private readonly $body: JQuery<HTMLBodyElement>;
		private readonly $container: JQuery;
		private readonly $dataContainer: JQuery;
		private readonly $markCounter: JQuery;
		private readonly $resultList: JQuery;
		private readonly $searchInput: JQuery<HTMLInputElement>;
		private readonly $head: JQuery;
		private readonly $link: JQuery<HTMLAnchorElement>;
		private resizeCleanup?: (() => void) | undefined;

		public constructor($body: JQuery<HTMLBodyElement>) {
			if (!mw.message('cat-a-lot-loading').parse()) {
				mw.messages.set(CAL.MESSAGES);
			}

			this.$body = $body;
			CAL.initSettings();

			const $container = $('<div>')
				.addClass([CLASS_NAME, CLASS_NAME_CONTAINER, 'noprint'])
				.append(
					$('<div>')
						.addClass(CLASS_NAME_CONTAINER_DATA)
						.append(
							$('<div>').addClass(CLASS_NAME_CONTAINER_DATA_MARK_COUNTER),
							$('<div>').addClass(CLASS_NAME_CONTAINER_DATA_CATEGORY_LIST),
							$('<div>').append(
								$('<input>')
									.addClass(CLASS_NAME_CONTAINER_DATA_SEARCH_INPUT_CONTAINER_INPUT)
									.attr({
										placeholder: CAL.msg('enter-name'),
										type: 'text',
										value: CAL.isSearchMode ? (mw.util.getParamValue('search') ?? '') : '',
									})
									.on('keydown', (event): void => {
										const $element = $(event.currentTarget);
										if (event.key === 'Enter') {
											const cat: string = `${$element.val()}`.trim() ?? '';
											if (cat) {
												this.updateCats(cat);
											}
										}
									})
							),
							$('<div>')
								.addClass(CLASS_NAME_CONTAINER_DATA_SELECTIONS)
								.append(
									`${CAL.msg('select')} `,
									$('<a>')
										.addClass(CLASS_NAME_CONTAINER_DATA_SELECTIONS_ALL)
										.on('click', (): void => {
											this.toggleAll(true);
										})
										.text(CAL.msg('all')),
									' • ',
									$('<a>')
										.addClass(CLASS_NAME_CONTAINER_DATA_SELECTIONS_NONE)
										.on('click', (): void => {
											this.toggleAll(false);
										})
										.text(CAL.msg('none'))
								)
						),
					$('<div>')
						.addClass(CLASS_NAME_CONTAINER_HEAD)
						.append($('<a>').addClass(CLASS_NAME_CONTAINER_HEAD_LINK).text('Cat-a-lot'))
				);

			this.$container = $container;
			this.$container.appendTo(this.$body);

			this.$dataContainer = this.$container.find(`.${CLASS_NAME_CONTAINER_DATA}`);
			this.$markCounter = this.$dataContainer.find(`.${CLASS_NAME_CONTAINER_DATA_MARK_COUNTER}`);
			this.$resultList = this.$dataContainer.find(`.${CLASS_NAME_CONTAINER_DATA_CATEGORY_LIST}`);
			this.$searchInput = this.$dataContainer.find<HTMLInputElement>(
				`.${CLASS_NAME_CONTAINER_DATA_SEARCH_INPUT_CONTAINER_INPUT}`
			);

			this.$head = this.$container.find(`.${CLASS_NAME_CONTAINER_HEAD}`);
			this.$link = this.$head.find<HTMLAnchorElement>(`.${CLASS_NAME_CONTAINER_HEAD_LINK}`);
		}

		public buildElements(): void {
			const regexCat: RegExp = new RegExp(`^\\s*${CAL.localizedRegex(CAL.TARGET_NAMESPACE, 'Category')}:`, '');
			let isCompositionStart: boolean;
			let autocompleteRequest = 0;
			let selectedSuggestion = -1;
			const $suggestions = $('<ul>').addClass(
				`${CLASS_NAME_CONTAINER_DATA_SEARCH_INPUT_CONTAINER_INPUT}-suggestions`
			);
			$suggestions.hide().appendTo(this.$container);
			const hideSuggestions = (): void => {
				selectedSuggestion = -1;
				$suggestions.empty().hide();
			};
			const selectSuggestion = (category: string): void => {
				this.$searchInput.val(category).trigger('focus');
				hideSuggestions();
			};
			const showSuggestions = (categories: string[]): void => {
				selectedSuggestion = -1;
				$suggestions.empty();
				for (const category of categories) {
					$('<li>')
						.text(category)
						.on('mousedown', (event): void => {
							event.preventDefault();
							selectSuggestion(category);
						})
						.appendTo($suggestions);
				}
				if (categories.length) {
					$suggestions.show();
				} else {
					hideSuggestions();
				}
			};

			this.$searchInput.on('compositionstart', () => {
				isCompositionStart = true;
			});

			this.$searchInput.on('compositionend', () => {
				isCompositionStart = false;
			});

			this.$searchInput.on('input keyup', (event): void => {
				if (isCompositionStart) {
					return;
				}
				const {currentTarget} = event;
				const {value: oldVal} = currentTarget;
				const newVal: string = oldVal.replace(regexCat, '');
				if (newVal !== oldVal) {
					currentTarget.value = newVal;
				}
				if (event.type !== 'input') {
					return;
				}
				const requestId = ++autocompleteRequest;
				const search = newVal.trim();
				if (!search) {
					hideSuggestions();
					return;
				}
				this.doAPICall(
					{
						action: 'opensearch',
						namespace: CAL.TARGET_NAMESPACE,
						redirects: 'resolve',
						search,
					},
					(result: OpenSearchResponse): void => {
						if (requestId !== autocompleteRequest) {
							return;
						}
						showSuggestions(
							(result?.[1] || [])
								.map((item: string) => item.replace(regexCat, ''))
								.filter((item: string) => item.length > 0)
						);
					}
				);
			});
			this.$searchInput.on('keydown', (event): void => {
				const suggestions = $suggestions.children();
				if (event.key === 'Escape') {
					hideSuggestions();
				} else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
					if (!suggestions.length) return;
					event.preventDefault();
					selectedSuggestion =
						(event.key === 'ArrowDown'
							? selectedSuggestion + 1
							: selectedSuggestion - 1 + suggestions.length) % suggestions.length;
					suggestions.removeClass('selected').eq(selectedSuggestion).addClass('selected');
				} else if (event.key === 'Enter' && selectedSuggestion >= 0) {
					event.preventDefault();
					selectSuggestion(suggestions.eq(selectedSuggestion).text());
				}
			});
			this.$searchInput.on('blur', () => {
				window.setTimeout(hideSuggestions, 100);
			});
			this.$link.on('click', (event): void => {
				$(event.currentTarget).toggleClass(CLASS_NAME_CONTAINER_HEAD_LINK_ENABLED);
				this.run();
			});
		}

		private static initSettings(): void {
			let catALotPrefs: typeof CAL.settings = window.CatALotPrefs ?? {};
			const typeOfCatALotPrefs = typeof catALotPrefs;
			if ((typeOfCatALotPrefs === 'object' && !Array.isArray(catALotPrefs)) || typeOfCatALotPrefs !== 'object') {
				catALotPrefs = {};
			}

			for (const settingKey of Object.keys(CAL.DEFAULT_SETTING) as (keyof Setting)[]) {
				const setting = CAL.DEFAULT_SETTING[settingKey];

				CAL.settings[settingKey] = catALotPrefs[settingKey] ?? setting.default;

				if (!setting.select_i18n) {
					continue;
				}

				setting.select = {};
				for (const messageKey of Object.keys(setting.select_i18n)) {
					const message: string = setting.select_i18n[messageKey] as keyof typeof setting.select_i18n;
					// Messages that can be used here:
					// * see messages.ts
					// * for more information
					setting.select[CAL.msg(messageKey as never)] = message;
				}
			}
		}

		private static msg(key: MessageKey extends `cat-a-lot-${infer P}` ? P : never, ...args: string[]): string {
			const fullKey: string = `cat-a-lot-${key}`;
			// Messages that can be used here:
			// * see messages.ts
			// * for more information
			return args.length ? mw.message(fullKey, ...args).parse() : mw.message(fullKey).plain();
		}
		private static localizedRegex(namespaceNumber: number, fallback: string): string {
			// Copied from HotCat, thanks Lupo.
			const wikiTextBlank: string = String.raw`[\t _\xA0\u1680\u180E\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+`;
			const wikiTextBlankRE: RegExp = new RegExp(wikiTextBlank, 'g');
			const createRegexStr = (name: string | undefined): string => {
				if (!name?.length) {
					return '';
				}
				let regexName: string = '';
				for (let i: number = 0; i < name.length; i++) {
					const initial: string = name.slice(i, i + 1);
					const ll: string = initial.toLowerCase();
					const ul: string = initial.toUpperCase();
					regexName += ll === ul ? initial : `[${ll}${ul}]`;
				}
				return regexName.replace(/([$()*+.?\\^])/g, String.raw`\$1`).replace(wikiTextBlankRE, wikiTextBlank);
			};
			fallback = fallback.toLowerCase();
			const canonical: string | undefined = CAL.wgFormattedNamespaces[namespaceNumber]?.toLowerCase();
			let regexString: string = createRegexStr(canonical);
			if (fallback && canonical !== fallback) {
				regexString += `|${createRegexStr(fallback)}`;
			}
			for (const catName of Object.keys(CAL.wgNamespaceIds)) {
				if (
					catName.toLowerCase() !== canonical &&
					catName.toLowerCase() !== fallback &&
					CAL.wgNamespaceIds[catName] === namespaceNumber
				) {
					regexString += `|${createRegexStr(catName)}`;
				}
			}
			return `(?:${regexString})`;
		}
		private updateSelectionCounter(): void {
			CAL.$selectedLabels = CAL.$labels.filter(`.${CLASS_NAME_LABEL_SELECTED}`);
			this.$markCounter.show().html(CAL.msg('files-selected', CAL.$selectedLabels.length.toString()));
		}
		private toggleAll(select: boolean): void {
			// The following classes are used here:
			// * see constant.ts
			// * for more information
			CAL.$labels.toggleClass(CLASS_NAME_LABEL_SELECTED, select);
			this.updateSelectionCounter();
		}

		public static async findAllVariants(category: string): Promise<string[]> {
			if (CAL.variantCache[category] !== undefined && Array.isArray(CAL.variantCache[category])) {
				return CAL.variantCache[category];
			}
			// Prefer session storage to avoid filling persistent localStorage
			const store = (mw.storage.session || mw.storage) as typeof mw.storage;
			if (
				store.getObject(OPTIONS.storageKey + category) !== undefined &&
				Array.isArray(store.getObject(OPTIONS.storageKey + category))
			) {
				CAL.variantCache[category] = store.getObject(OPTIONS.storageKey + category) as string[];
				return CAL.variantCache[category];
			}
			const results: string[] = [category];
			const params: ApiParseParams = {
				...getLegacyParserParams(),
				action: 'parse',
				format: 'json',
				formatversion: '2',
				text: `<ul id="cal-variants">
	<li id="cal-zh">-{zh|${category}}-</li>
	<li id="cal-zh-hans">-{zh-hans|${category}}-</li>
	<li id="cal-zh-hant">-{zh-hant|${category}}-</li>
	<li id="cal-zh-cn">-{zh-cn|${category}}-</li>
	<li id="cal-zh-hk">-{zh-hk|${category}}-</li>
	<li id="cal-zh-mo">-{zh-mo|${category}}-</li>
	<li id="cal-zh-my">-{zh-my|${category}}-</li>
	<li id="cal-zh-sg">-{zh-sg|${category}}-</li>
	<li id="cal-zh-tw">-{zh-tw|${category}}-</li>
</ul>`,
				title: 'temp',
				variant: 'zh',
			};
			try {
				const {parse} = await CAL.enqueueApiCall(() => CAL.api.get(params));
				const {text} = parse;
				const parsed = new DOMParser().parseFromString(text, 'text/html');
				for (const variant of VARIANTS) {
					const variantNode = parsed.querySelector(`#cal-${variant}`);
					if (variantNode) {
						results.push(variantNode.textContent);
					}
				}
			} catch {}
			// De-duplicate
			CAL.variantCache[category] = [...new Set(results)];
			store.setObject(OPTIONS.storageKey + category, CAL.variantCache[category], 60 * 60 * 24); // 1 day
			return CAL.variantCache[category];
		}

		private static findCategorySpelling(text: string, regex: RegExp): string | null {
			regex.lastIndex = 0;
			const match = regex.exec(text);
			regex.lastIndex = 0;
			if (!match) {
				return null;
			}
			let name = match[0].slice(match[0].indexOf(':') + 1);
			const pipe = name.indexOf('|');
			if (pipe !== -1) {
				name = name.slice(0, pipe);
			}
			name = name.replace(/\]\]\s*$/, '').trim();
			return name || null;
		}
		private static normalizeCategoryForCompare(name: string): string {
			return name
				.replace(/^[\s_]+/, '')
				.replace(/[\s_]+$/, '')
				.replace(/[\s_]+/g, ' ')
				.replace(/^./, (char: string): string => char.toLowerCase());
		}
		private static async areSameCategoryVariant(a: string, b: string): Promise<boolean> {
			if (CAL.normalizeCategoryForCompare(a) === CAL.normalizeCategoryForCompare(b)) {
				return true;
			}
			const [variantsA, variantsB] = await Promise.all([CAL.findAllVariants(a), CAL.findAllVariants(b)]);
			const variantsBSet = new Set(
				variantsB.map((name: string): string => CAL.normalizeCategoryForCompare(name))
			);
			return variantsA.some((name: string): boolean => variantsBSet.has(CAL.normalizeCategoryForCompare(name)));
		}

		private static async regexBuilder(category: string): Promise<RegExp> {
			// Build a regexp string for matching the given category:
			const catName: string = CAL.localizedRegex(CAL.TARGET_NAMESPACE, 'Category');
			// trim leading/trailing whitespace and underscores
			category = category.replace(/^[\s_]+/, '').replace(/[\s_]+$/, '');
			// Find all variants
			const variants: string[] = await CAL.findAllVariants(category);
			// escape regexp metacharacters (= any ASCII punctuation except _)
			const variantRegExps: string[] = [];
			for (let variant of variants) {
				variant = mw.util.escapeRegExp(variant);
				// any sequence of spaces and underscores should match any other
				variant = variant.replace(/[\s_]+/g, String.raw`[\s_]+`);
				// Make the first character case-insensitive:
				const first: string = variant.slice(0, 1);
				if (first.toUpperCase() !== first.toLowerCase()) {
					variant = `[${first.toUpperCase()}${first.toLowerCase()}]${variant.slice(1)}`;
				}
				variantRegExps.push(variant);
			}
			// Compile it into a RegExp that matches MediaWiki category syntax (yeah, it looks ugly):
			// XXX: the first capturing parens are assumed to match the sortkey, if present, including the | but excluding the ]]
			return new RegExp(
				`\\[\\[[\\s_]*${catName}[\\s_]*:[\\s_]*(?:${variantRegExps.join(
					'|'
				)})[\\s_]*(\\|[^\\]]*(?:\\][^\\]]+)*)?\\]\\]`,
				'g'
			);
		}

		private static async doAPICallAsync(_params: Omit<ApiEditPageParams, 'format'>): Promise<unknown> {
			const params = {
				..._params,
				format: 'json',
				formatversion: '2',
			} as typeof _params & {
				format: 'json';
				title?: string;
			};
			let retryCount: number = 0;
			while (true) {
				try {
					if (params['action'] === 'query') {
						return await CAL.enqueueApiCall(() => CAL.api.get(params));
					}
					return await CAL.enqueueApiCall(() => CAL.api.post(params));
				} catch (error) {
					mw.log.error('[Cat-a-lot] Ajax error:', error);
					if (retryCount < 4) {
						retryCount++;
						await new Promise((resolve) => setTimeout(resolve, 300));
						continue;
					}
					throw error;
				}
			}
		}

		private doAPICall<T>(_params: Omit<ApiEditPageParams, 'format'>, callback: (data: T) => void) {
			CAL.doAPICallAsync(_params)
				.then((data) => {
					callback(data as T);
				})
				.catch((error) => {
					mw.log.error('[Cat-a-lot] Ajax error:', error);
					const params = _params as typeof _params & {
						title?: string;
					};
					if (params.title) {
						CAL.connectionError.push(params.title);
						this.updateCounter();
					}
				});
		}

		private static markAsDone(
			$markedLabel: JQuery,
			targetCategory: string,
			mode: 'add' | 'copy' | 'move' | 'remove'
		): void {
			$markedLabel.addClass(CLASS_NAME_LABEL_DONE);

			switch (mode) {
				case 'add':
					$markedLabel.append($('<br>'), CAL.msg('added-cat', targetCategory));
					break;
				case 'copy':
					$markedLabel.append($('<br>'), CAL.msg('copied-cat', targetCategory));
					break;
				case 'move':
					$markedLabel.append($('<br>'), CAL.msg('moved-cat', targetCategory));
					break;
				case 'remove':
					$markedLabel.append($('<br>'), CAL.msg('removed-cat', targetCategory));
					break;
			}
		}
		private static doCleanup(text: string): string {
			return CAL.settings.docleanup ? text.replace(/{{\s*[Cc]heck categories\s*(\|?.*?)}}/, '') : text;
		} // Remove {{Uncategorized}} (also with comment). No need to replace it with anything
		private static removeUncat(text: string): string {
			return text.replace(/\{\{\s*[Uu]ncategorized\s*(\|?.*?)\}\}/, '');
		}
		private displayResult(): void {
			this.$body.css({
				cursor: '',
				overflow: '',
			});
			this.$body.find(`.${CLASS_NAME_FEEDBACK}`).addClass(CLASS_NAME_FEEDBACK_DONE);

			const $parent: JQuery = CAL.$counter.parent();
			$parent.empty().append($('<h3>').text(CAL.msg('done')));
			$parent.append(CAL.msg('all-done'), $('<br>'));

			$parent.append(
				$('<a>')
					.on('click', (): void => {
						CAL.$progressDialog.remove();
						this.toggleAll(false);
					})
					.text(CAL.msg('return-to-page'))
			);

			if (CAL.alreadyThere.length) {
				$parent.append(
					$('<h5>').text(CAL.msg('skipped-already', CAL.alreadyThere.length.toString())),
					...CAL.alreadyThere.reduce<(string | JQuery<HTMLElement>)[]>(
						(pre, cur, index) =>
							index < CAL.alreadyThere.length - 1 ? [...pre, cur, $('<br>')] : [...pre, cur],
						[]
					)
				);
			}
			if (CAL.notFound.length) {
				$parent.append(
					$('<h5>').text(CAL.msg('skipped-not-found', CAL.notFound.length.toString())),
					...CAL.notFound.reduce<(string | JQuery<HTMLElement>)[]>(
						(pre, cur, index) =>
							index < CAL.notFound.length - 1 ? [...pre, cur, $('<br>')] : [...pre, cur],
						[]
					)
				);
			}
			if (CAL.connectionError.length) {
				$parent.append(
					$('<h5>').text(CAL.msg('skipped-server', CAL.connectionError.length.toString())),
					...CAL.connectionError.reduce<(string | JQuery<HTMLElement>)[]>(
						(pre, cur, index) =>
							index < CAL.connectionError.length - 1 ? [...pre, cur, $('<br>')] : [...pre, cur],
						[]
					)
				);
			}
		}
		private updateCounter(): void {
			CAL.counterCurrent++;
			if (CAL.counterCurrent > CAL.counterNeeded) {
				this.displayResult();
			} else {
				CAL.$counter.text(CAL.counterCurrent);
			}
		}
		private async editCategories(
			result: RevisionsQueryResponse,
			markedLabel: ReturnType<typeof this.getMarkedLabels>[0],
			targetCategory: string,
			mode: 'add' | 'copy' | 'move' | 'remove'
		): Promise<void> {
			const [markedLabelTitle, $markedLabel] = markedLabel;

			if (!result?.['query']) {
				CAL.connectionError.push(markedLabelTitle);
				this.updateCounter();
				return;
			}

			let originText: string = '';
			let starttimestamp: string | number = 0;
			let timestamp: string | number = 0;
			CAL.editToken = result['query'].tokens.csrftoken;
			const {pages} = result['query'];

			const [page] = pages;
			const revision = page?.revisions?.[0];
			if (!page || !revision) {
				// 页面或修订缺失时向上抛出，由 getContent 的 catch 记入连接错误（与原解构抛错行为一致）
				throw new Error('[Cat-a-lot] No revision returned for the page');
			}
			originText = revision.slots.main.content;
			starttimestamp = page.starttimestamp ?? 0;
			timestamp = revision.timestamp ?? 0;

			const sourcecat: string = CAL.CURRENT_CATEGROY;
			const targeRegExp = await CAL.regexBuilder(targetCategory);
			const sourceCatRegExp = await CAL.regexBuilder(sourcecat);
			// 页面里的分类可能写作当前分类的其他变体，沿用页面实际写法，避免只改变繁简
			const matchedSource = CAL.findCategorySpelling(originText, sourceCatRegExp);
			const matchedTarget = CAL.findCategorySpelling(originText, targeRegExp);
			const effectiveSource = matchedSource ?? sourcecat;
			const effectiveTarget = matchedTarget ?? targetCategory;
			// Check if that file is already in that category
			if (mode !== 'remove' && targeRegExp.test(originText) && mode !== 'move') {
				CAL.alreadyThere.push(markedLabelTitle);
				this.updateCounter();
				return;
			}
			// 源分类与目标分类若是同一分类的不同变体，move/copy 都不应产生编辑
			if (
				(mode === 'move' || mode === 'copy') &&
				(matchedSource !== null || matchedTarget !== null) &&
				(await CAL.areSameCategoryVariant(sourcecat, targetCategory))
			) {
				CAL.alreadyThere.push(markedLabelTitle);
				this.updateCounter();
				return;
			}

			// Fix text
			let text: string = originText;
			let summary: string;
			switch (mode) {
				case 'add':
					text += `\n[[${CAL.localCatName}:${effectiveTarget}]]\n`;
					summary = CAL.msg('summary-add').replace('$1', effectiveTarget);
					break;
				case 'copy':
					text = text.replace(
						sourceCatRegExp,
						`[[${CAL.localCatName}:${effectiveSource}$1]]\n[[${CAL.localCatName}:${effectiveTarget}$1]]`
					);
					summary = CAL.msg('summary-copy').replace('$1', effectiveSource).replace('$2', effectiveTarget);
					// If category is added through template:
					if (originText === text) {
						text += `\n[[${CAL.localCatName}:${effectiveTarget}]]`;
					}
					break;
				case 'move':
					text = text.replace(sourceCatRegExp, `[[${CAL.localCatName}:${effectiveTarget}$1]]`);
					summary = CAL.msg('summary-move').replace('$1', effectiveSource).replace('$2', effectiveTarget);
					const escapedSourceCat = effectiveSource.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // 将 sourcecat 转义为正则表达式安全的字符串
					text = text.replace(
						new RegExp(
							String.raw`(\{\{[ \t]*(?:消歧义模板|消歧义|消歧義|[Dd]isambig|[Dd]isamb|[Dd]ab|[Aa]imai)[ \t]*(?:\|[^|{}]*)*?\|[ \t]*[Cc]at[ \t]*=[ \t]*)(${escapedSourceCat})([ \t]*(?=\||\}\}))`,
							'g'
						),
						(_match, prefix: string, _category: string, suffix: string) =>
							`${prefix}${effectiveTarget}${suffix}`
					);
					break;
				case 'remove':
					text = text.replace(sourceCatRegExp, '');
					summary = CAL.msg('summary-remove').replace('$1', effectiveSource);
					break;
			}

			// 如果没有修改任何内容
			if (text === originText) {
				// 如果该页面是模板（Template:）且要执行的从挨揍是移动分类或复制分类
				if (markedLabelTitle.startsWith('Template:') && (mode === 'move' || mode === 'copy')) {
					// 尝试在其文档页（/doc）中修改分类
					const docTitle = `${markedLabelTitle}/doc`;
					const docResult = (await CAL.doAPICallAsync({
						action: 'query',
						formatversion: '2',
						meta: 'tokens',
						titles: docTitle,
						prop: 'revisions',
						rvprop: ['content', 'timestamp'],
						rvslots: 'main',
					})) as Record<string, unknown>;

					// 如果没有找到该文档页
					if (!docResult?.['query']) {
						CAL.connectionError.push(docTitle);
						this.updateCounter();
						return;
					}

					// 获取文档页的文本
					const query = docResult?.['query'] as
						| {
								pages?: {
									starttimestamp?: string | number;
									revisions?: {
										timestamp?: string;
										slots?: {
											main?: {content?: string};
										};
									}[];
								}[];
						  }
						| undefined;
					// 如果没有找到该文档页
					if (!query) {
						CAL.connectionError.push(docTitle);
						this.updateCounter();
						return;
					}

					const {pages: docPages = []} = query;
					const [docPage] = docPages;
					const docOriginText = docPage?.revisions?.[0]?.slots?.main?.content ?? '';
					let docText = docOriginText;
					const docSourceCatRegExp = await CAL.regexBuilder(sourcecat); // 获取模板分类正则
					const docSourceSpelling = CAL.findCategorySpelling(docText, docSourceCatRegExp);
					const docTargetSpelling = CAL.findCategorySpelling(docText, targeRegExp) ?? effectiveTarget;
					if (docSourceSpelling !== null) {
						// 文档页中的源分类与目标分类若为同一分类的不同变体，同样不编辑
						if (
							(mode === 'move' || mode === 'copy') &&
							(await CAL.areSameCategoryVariant(sourcecat, targetCategory))
						) {
							CAL.alreadyThere.push(markedLabelTitle);
							this.updateCounter();
							return;
						}
						if (mode === 'move') {
							docText = docText.replace(
								docSourceCatRegExp,
								`[[${CAL.localCatName}:${docTargetSpelling}$1]]`
							); // 替换模板文档页中的分类
						} else if (mode === 'copy') {
							docText = docText.replace(
								docSourceCatRegExp,
								`[[${CAL.localCatName}:${docSourceSpelling}$1]]\n[[${CAL.localCatName}:${docTargetSpelling}$1]]`
							); // 复制分类
						}
					}

					// 如果模板文档页中的文本有变化
					if (docText !== docOriginText) {
						text = docText;
						const docStarttimestamp = docPage?.starttimestamp ?? 0;
						const docTimestamp = docPage?.revisions?.[0]?.timestamp ?? 0;
						try {
							await CAL.doAPICallAsync({
								action: 'edit',
								token: CAL.editToken,
								tags: CAL.API_TAG,
								title: docTitle,
								assert: 'user',
								bot: true,
								basetimestamp: docTimestamp,
								watchlist: CAL.settings.watchlist as never,
								text,
								summary,
								starttimestamp: docStarttimestamp,
							});
							this.updateCounter(); // 更新计数器
							console.log(`[Cat-a-lot] Successfully edited template doc page: ${docTitle}`);
							// 刷新模板页缓存
							await CAL.doAPICallAsync({
								action: 'purge',
								formatversion: '2',
								meta: 'tokens',
								titles: markedLabelTitle,
							});
							console.log(`[Cat-a-lot] Successfully purged template doc page: ${docTitle}`);
							CAL.markAsDone($markedLabel, effectiveTarget, mode);
						} catch {
							CAL.connectionError.push(docTitle);
							this.updateCounter();
						}
					}
				}

				CAL.notFound.push(markedLabelTitle);
				this.updateCounter();
				return;
			}

			// Remove uncat after we checked whether we changed the text successfully.
			// Otherwise we might fail to do the changes, but still replace {{uncat}}
			if (mode !== 'remove') {
				text = CAL.doCleanup(CAL.removeUncat(text));
			}

			try {
				await CAL.doAPICallAsync({
					action: 'edit',
					token: CAL.editToken,
					tags: CAL.API_TAG,
					title: markedLabelTitle,
					assert: 'user',
					bot: true,
					basetimestamp: timestamp,
					watchlist: CAL.settings.watchlist as never,
					text,
					summary,
					starttimestamp,
				});
				this.updateCounter();
				CAL.markAsDone($markedLabel, effectiveTarget, mode);
			} catch {
				CAL.connectionError.push(markedLabelTitle);
				this.updateCounter();
			}
		}
		private async getContent(
			markedLabel: ReturnType<typeof this.getMarkedLabels>[0],
			targetCategory: string,
			mode: 'add' | 'copy' | 'move'
		): Promise<void> {
			try {
				const result = (await CAL.doAPICallAsync({
					action: 'query',
					formatversion: '2',
					meta: 'tokens',
					titles: markedLabel[0],
					prop: 'revisions',
					rvprop: ['content', 'timestamp'],
					rvslots: 'main',
				})) as RevisionsQueryResponse;
				await this.editCategories(result, markedLabel, targetCategory, mode);
			} catch {
				CAL.connectionError.push(markedLabel[0]);
				this.updateCounter();
			}
		}
		private static getTitleFromLink(href: string | undefined): string {
			try {
				return (decodeURIComponent(href ?? '').match(/wiki\/(.+?)(?:#.+)?$/)?.[1] ?? '').replace(/_/g, ' ');
			} catch {
				return '';
			}
		}
		private getMarkedLabels(): [string, JQuery][] {
			const markedLabels: ReturnType<typeof this.getMarkedLabels> = [];
			CAL.$selectedLabels = CAL.$labels.filter(`.${CLASS_NAME_LABEL_SELECTED}`);
			CAL.$selectedLabels.each((_index, label): void => {
				const $label: JQuery = $(label);
				const $labelLink: JQuery = $label.find('a:not(.CategoryTreeToggle)[title]');
				const title: string =
					$labelLink.attr('title')?.trim() ||
					CAL.getTitleFromLink($labelLink.attr('href')) ||
					CAL.getTitleFromLink($label.find('a:not(.CategoryTreeToggle)').attr('href'));
				markedLabels.push([title, $label]);
			});
			return markedLabels;
		}
		private showProgress(): void {
			this.$body.css({
				cursor: 'wait',
				overflow: 'hidden',
			});
			const $overlay = $('<div>').addClass(`${CLASS_NAME}-overlay`);
			const $dialog = $('<div>')
				.addClass(CLASS_NAME_FEEDBACK)
				.attr('role', 'status')
				.append(
					CAL.msg('editing'),
					$('<span>').addClass(CLASS_NAME_CURRENT_COUNTER).text(`${CAL.counterCurrent}`),
					`${CAL.msg('of')}${CAL.counterNeeded}`
				);
			$overlay.append($dialog).appendTo(this.$body);
			CAL.$progressDialog = $overlay;
			CAL.$counter = $dialog.find(`.${CLASS_NAME_CURRENT_COUNTER}`);
		}
		private async doSomething(targetCategory: string, mode: 'add' | 'copy' | 'move'): Promise<void> {
			const markedLabels: ReturnType<typeof this.getMarkedLabels> = this.getMarkedLabels();
			if (!markedLabels.length) {
				void mw.notify(CAL.msg('none-selected'), {
					tag: 'catALot',
				});
				return;
			}
			CAL.alreadyThere = [];
			CAL.connectionError = [];
			CAL.notFound = [];
			CAL.counterCurrent = 1;
			CAL.counterNeeded = markedLabels.length;
			this.showProgress();
			for (const markedLabel of markedLabels) {
				await this.getContent(markedLabel, targetCategory, mode);
			}
		}
		private addHere(targetCategory: string): void {
			this.doSomething(targetCategory, 'add');
		}
		private copyHere(targetCategory: string): void {
			this.doSomething(targetCategory, 'copy');
		}
		private moveHere(targetCategory: string): void {
			this.doSomething(targetCategory, 'move');
		}
		private createCatLinks(symbol: string, categories: string[]): void {
			categories.sort();
			for (const category of categories) {
				const $tr = $('<tr>')
					.data('category', category)
					.append(
						$('<td>').text(symbol),
						$('<td>').append(
							$('<a>')
								.on('click', (event): void => {
									const $element = $(event.currentTarget);
									this.updateCats($element.closest('tr').data('category') as string);
								})
								.text(category)
						)
					);
				// Can't move to source category
				if (category !== CAL.CURRENT_CATEGROY && CAL.isSearchMode) {
					$tr.append(
						$('<td>').append(
							$('<a>')
								.addClass(CLASS_NAME_CONTAINER_DATA_CATEGORY_LIST_ACTION)
								.on('click', (event): void => {
									const $element = $(event.currentTarget);
									this.addHere($element.closest('tr').data('category') as string);
								})
								.text(CAL.msg('add'))
						)
					);
				} else if (category !== CAL.CURRENT_CATEGROY && !CAL.isSearchMode) {
					$tr.append(
						$('<td>').append(
							$('<a>')
								.addClass(CLASS_NAME_CONTAINER_DATA_CATEGORY_LIST_ACTION)
								.on('click', (event): void => {
									const $element = $(event.currentTarget);
									this.copyHere($element.closest('tr').data('category') as string);
								})
								.text(CAL.msg('copy'))
						),
						$('<td>').append(
							$('<a>')
								.addClass(CLASS_NAME_CONTAINER_DATA_CATEGORY_LIST_ACTION)
								.on('click', (event): void => {
									const $element = $(event.currentTarget);
									this.moveHere($element.closest('tr').data('category') as string);
								})
								.text(CAL.msg('move'))
						)
					);
				}
				this.$resultList.find('table').append($tr);
			}
		}
		private showCategoryList(): void {
			this.$body.css('cursor', '');
			const currentCategories: string[] = [CAL.currentCategory];
			this.$resultList.empty();
			this.$resultList.append($('<table>'));
			this.createCatLinks('↑', CAL.parentCats);
			this.createCatLinks('→', currentCategories);
			this.createCatLinks('↓', CAL.subCats);
			// Reset width
			this.$container.width('');
			this.$container.height('');
			this.$container.width(Math.min((this.$container.width() ?? 0) * 1.1 + 15, ($(window).width() ?? 0) - 10));
			this.$resultList.css({
				'max-height': `${CAL.dialogHeight}px`,
				height: '',
			});
		}
		private getParentCats(): void {
			this.doAPICall(
				{
					action: 'query',
					titles: `Category:${CAL.currentCategory}`,
					prop: 'categories',
				},
				(result: CategoriesQueryResponse): void => {
					if (!result) {
						return;
					}
					CAL.parentCats = [];
					const {pages} = result.query;
					if (pages[0]?.missing) {
						this.$body.css('cursor', '');
						this.$resultList
							.empty()
							.append(
								$('<span>')
									.addClass(CLASS_NAME_CONTAINER_DATA_CATEGORY_LIST_NO_FOUND)
									.text(CAL.msg('cat-not-found'))
							);
						this.createCatLinks('→', [CAL.currentCategory]);
						return;
					}
					let categories: {title: string}[] = [];
					if (pages[0]?.categories) {
						categories = pages[0].categories;
					}
					for (const cat of categories) {
						const catTitle = cat.title.replace(/^[^:]+:/, '');
						CAL.parentCats.push(catTitle);
					}
					CAL.counterCat++;
					if (CAL.counterCat === 2) {
						this.showCategoryList();
					}
				}
			);
		}
		private getSubCats(): void {
			this.doAPICall(
				{
					action: 'query',
					list: 'categorymembers',
					cmtype: 'subcat',
					cmlimit: CAL.settings.subcatcount as never,
					cmtitle: `Category:${CAL.currentCategory}`,
				},
				(result: CategoryMembersQueryResponse): void => {
					const cats: {title: string}[] = result?.query?.categorymembers || [];
					CAL.subCats = [];
					for (const cat of cats) {
						const catTitle = cat.title.replace(/^[^:]+:/, '');
						CAL.subCats.push(catTitle);
					}
					CAL.counterCat++;
					if (CAL.counterCat === 2) {
						this.showCategoryList();
					}
				}
			);
		}
		private getCategoryList(): void {
			CAL.counterCat = 0;
			this.getParentCats();
			this.getSubCats();
		}
		private updateCats(cat: string): void {
			this.$body.css('cursor', 'wait');
			CAL.currentCategory = cat;
			this.$resultList.empty().append($('<div>').text(CAL.msg('loading')));
			this.getCategoryList();
		}

		private findAllLabels(): void {
			// It's possible to allow any kind of pages as well but what happens if you click on "select all" and don't expect it
			if (CAL.isSearchMode) {
				CAL.$labels = this.$body.find('table.searchResultImage').find('tr>td').eq(1);
				if (CAL.settings.editpages) {
					CAL.$labels = CAL.$labels.add('div.mw-search-result-heading');
				}
			} else {
				CAL.$labels = this.$body
					.find('div.gallerytext')
					.add(this.$body.find('div#mw-category-media').find('li[class!="gallerybox"]'));
				if (CAL.settings.editpages) {
					const $pages: JQuery<HTMLLIElement> = this.$body
						.find('div#mw-pages, div#mw-subcategories')
						.find('li');
					CAL.$labels = CAL.$labels.add($pages);
				}
			}
		}
		private makeClickable(): void {
			this.findAllLabels();
			CAL.$labels.addClass(CLASS_NAME_LABEL).onCatALotShiftClick((): void => {
				this.updateSelectionCounter();
			});
		}

		private run(): void {
			if (this.$link.hasClass(CLASS_NAME_CONTAINER_HEAD_LINK_ENABLED)) {
				this.makeClickable();
				this.$dataContainer.show();
				this.enableResize();
				this.$resultList.css('max-height', '450px');
				if (CAL.isSearchMode) {
					this.updateCats('Pictures and images');
				} else {
					this.updateCats(CAL.CURRENT_CATEGROY);
				}
			} else {
				this.$dataContainer.hide();
				this.resizeCleanup?.();
				this.resizeCleanup = undefined;
				this.$container.css('width', '');
				CAL.$labels.off('click.catALot');
			}
		}

		private enableResize(): void {
			this.resizeCleanup?.();
			const $handle = $('<div>').addClass(`${CLASS_NAME_CONTAINER}-resize-handle`).prependTo(this.$container);
			const handle = $handle[0];
			const container = this.$container[0];
			if (!handle || !container) return;
			const onPointerDown = (event: PointerEvent): void => {
				const startHeight = container.getBoundingClientRect().height;
				const startY = event.clientY;
				const onPointerMove = (moveEvent: PointerEvent): void => {
					const height = Math.max(90, startHeight + startY - moveEvent.clientY);
					this.$container.height(height);
					CAL.dialogHeight = height;
					this.$resultList.css({maxHeight: `${Math.max(0, height - 100)}px`, width: ''});
				};
				const onPointerUp = (): void => {
					document.removeEventListener('pointermove', onPointerMove);
					document.removeEventListener('pointerup', onPointerUp);
				};
				document.addEventListener('pointermove', onPointerMove);
				document.addEventListener('pointerup', onPointerUp, {once: true});
			};
			handle.addEventListener('pointerdown', onPointerDown);
			this.resizeCleanup = () => {
				handle.removeEventListener('pointerdown', onPointerDown);
				$handle.remove();
			};
		}
	}

	if (
		(wgNamespaceNumber === -1 && wgCanonicalSpecialPageName === 'Search') ||
		wgNamespaceNumber === OPTIONS.targetNamespace
	) {
		if (wgNamespaceNumber === -1) {
			CAL.isSearchMode = true;
		}
		CAL['variantCache'] = getCachedKeys();
		if (wgNamespaceNumber === OPTIONS.targetNamespace) {
			const category = mw.config.get('wgTitle').replace(/^Category:/, '');
			CAL['variantCache'][category] ||= await CAL.findAllVariants(category);
		}
		new CAL($body).buildElements();
	}
};

export {catALot};
