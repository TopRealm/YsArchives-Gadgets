import * as OPTIONS from '../options.json';
import {CREATE_INTERVAL, SUFFIX_APPEND, SUFFIX_REPLACE, SUFFIX_SETDEFAULT, VARIANTS} from './constant';
import {RedirectCallback, RedirectCreateProgress, RedirectMethod, ToolsRedirectApi} from './types';
import {api} from './api';
import {fixNamespace} from './util/fixNamespace';
import {getLegacyParserParams} from 'ext.gadget.Util';
import {getMessage} from './util/getMessage';
const {wgNamespaceNumber, wgPageName} = mw.config.get();
const IS_CATEGORY = wgNamespaceNumber === 14;
let findRedirectCallbacks: RedirectCallback[] = [];
const pageWithRedirectTextSuffix: Record<string, string[]> = {};
const redirectExcludes: Record<string, boolean> = {};
let createProgressListener: ((progress: RedirectCreateProgress | null) => void) | null = null;

const sleep = (milliseconds: number): Promise<void> => {
	return new Promise((resolve) => {
		setTimeout(resolve, milliseconds);
	});
};

const reportCreateProgress = (progress: RedirectCreateProgress | null): void => {
	if (createProgressListener) {
		createProgressListener(progress);
	}
};

/**
 * Iterate over paragraphs that are direct children of the content root, or of
 * Parsoid's `<section>` wrappers.
 *
 * Parsoid puts top-level content inside nested `<section data-mw-section-id>`
 * elements. Unwrapping or cloning the whole content just to restore the legacy
 * `> p` semantics would duplicate a potentially large article DOM, so this
 * helper walks the live DOM instead and descends only through those Parsoid
 * section wrappers. Paragraphs nested in infoboxes, tables, other `<div>`s, or
 * arbitrary `<section>` elements emitted by templates are therefore still
 * skipped, matching the original `$content.find('> p > …')` behavior.
 *
 * @param $content the `.mw-parser-output` container
 * @param callback called once per matching paragraph, in document order
 */
const forEachTopLevelParagraph = ($content: JQuery, callback: (paragraph: HTMLParagraphElement) => void): void => {
	const visit = (parent: Element): void => {
		// Linked-list traversal avoids materialising an HTMLCollection/NodeList for
		// every container and keeps the walk allocation-free.
		for (let child = parent.firstElementChild; child; child = child.nextElementSibling) {
			if (child.tagName === 'P') {
				callback(child as HTMLParagraphElement);
			} else if (child.tagName === 'SECTION' && child.hasAttribute('data-mw-section-id')) {
				visit(child);
			}
		}
	};

	$content.each((_index: number, root: HTMLElement): void => {
		visit(root);
	});
};

/**
 * Add new custom callback for finding new potential redirect titles.
 *
 * @param {Function} callback (pagename, $content, titles) => title list
 * @param {...Function} args
 * @return {Object}
 */
const findRedirectCallback = function (
	this: ToolsRedirectApi,
	callback: RedirectCallback,
	...args: unknown[]
): ToolsRedirectApi {
	if (callback) {
		findRedirectCallbacks[findRedirectCallbacks.length] = callback;
	} else {
		findRedirectCallbacks = findRedirectCallbacks.concat(callback, ...(args as RedirectCallback[]));
	}
	return this;
};

/**
 * Find new potential redirect titles through selector(s)
 *
 * @param {string} selector
 * @return {Object}
 */
const findRedirectBySelector = function (this: ToolsRedirectApi, selector: string): ToolsRedirectApi {
	/* A shortcut to add CSS selectors as rule to find new potential redirect titles. */
	findRedirectCallbacks[findRedirectCallbacks.length] = () => {
		return $(selector).map((_index, element) => {
			return $(element).eq(0).text().trim(); // empty strings are filtered in findRedirect
		});
	};
	return this;
};

const setRedirectTextSuffix = (title: string, suffix: string, flag?: number): void => {
	let flag_set = false;
	let flag_append = false;
	flag ||= SUFFIX_APPEND; // default append
	flag_set = flag === SUFFIX_REPLACE;
	title = fixNamespace(title);
	if (title in pageWithRedirectTextSuffix) {
		flag_append = flag === SUFFIX_APPEND;
	} else {
		// if not exist, every flag can set
		flag_set = true;
	}
	if (flag_set) {
		pageWithRedirectTextSuffix[title] = ([] as string[]).concat(suffix);
	} else if (flag_append) {
		pageWithRedirectTextSuffix[title] = (pageWithRedirectTextSuffix[title] ?? []).concat(suffix);
	}
};

const ToolsRedirect: ToolsRedirectApi = {
	variants: VARIANTS,
	init($body, onOpen) {
		const button = $('<li>')
			.addClass('mw-list-item collapsible vector-tab-noicon')
			.attr('id', 'ca-redirect')
			.css('cursor', 'pointer')
			.append($('<a>').attr('title', getMessage('btndesc')).text(getMessage('btntitle')));
		button.on('click', (event) => {
			event.preventDefault();
			onOpen();
		});
		$body.find('li#ca-history').after(button);
	},
	attachContainers(viewContainer, createContainer) {
		this.tabs.view = {cont: $(viewContainer), loaded: false};
		this.tabs.create = {cont: $(createContainer), loaded: false};
	},
	tabs: {
		view: {cont: $(), loaded: false},
		create: {cont: $(), loaded: false},
	},
	fix(pagenames) {
		const self = this;
		$('p.desc', self.tabs.view.cont).text(getMessage('fixloading'));
		$('p[class!=desc]', self.tabs.view.cont).remove();
		self.loading(self.tabs.view.cont);
		void self
			.bulkEditByRegex(pagenames, /\s*\[\[.*?(#.*?)?\]\]/, ` [[${wgPageName}$1]]`, getMessage('fixsummary'))
			.then(() => {
				// delay load before the asynchronous tasks on server finished
				setTimeout(() => {
					self.loaded(self.tabs.view.cont);
					self.loadView(true);
				}, 3000);
			});
	},
	create(pagenames) {
		const self = this;
		const showProgress = pagenames.length > 1;
		$('p.desc', self.tabs.create.cont).text(getMessage('createloading'));
		$('p[class!=desc]', self.tabs.create.cont).remove();
		self.loading(self.tabs.create.cont);
		if (showProgress) {
			reportCreateProgress({total: pagenames.length, done: 0, title: '', failedTitles: [], finished: false});
		}
		void self
			.bulkEditSequential(
				pagenames,
				getMessage(IS_CATEGORY ? 'createtext-category' : 'createtext').replace('$1', wgPageName),
				getMessage('createsummary').replace('$1', wgPageName),
				showProgress ? reportCreateProgress : undefined
			)
			.then(() => {
				// delay load before the asynchronous tasks on server finished
				setTimeout(() => {
					self.loaded(self.tabs.create.cont);
					self.tabs.view.loaded = false;
					self.loadCreate(true);
				}, 500);
			});
	},
	addRedirectTextSuffix(title, text) {
		if (title in pageWithRedirectTextSuffix) {
			text += `\n${[...new Set(pageWithRedirectTextSuffix[title] ?? [])].join('\n')}`; // Replace Set with uniqueArray, avoiding core-js polyfilling
		}
		return text;
	},
	bulkEdit(titles, text, summary) {
		const self = this;
		titles = titles.filter((v, i, arr) => {
			return arr.indexOf(v) === i;
		});
		return api
			.post({
				action: 'query',
				format: 'json',
				formatversion: '2',
				prop: 'info',
				titles,
			})
			.then(({query}) => {
				const deferreds = [];
				for (const {title} of query.pages) {
					deferreds[deferreds.length] = api.postWithToken('csrf', {
						action: 'edit',
						format: 'json',
						formatversion: '2',
						title,
						text: self.addRedirectTextSuffix(title, text),
						summary,
						tags: OPTIONS.apiTag,
					});
				}
				return $.when(...deferreds);
			});
	},
	bulkEditSequential(titles, text, summary, onProgress) {
		const self = this;
		titles = titles.filter((v, i, arr) => {
			return arr.indexOf(v) === i;
		});
		const deferred = $.Deferred<string[]>();
		const failedTitles: string[] = [];
		let total = 0;
		void (async (): Promise<void> => {
			const {query} = await api.post({
				action: 'query',
				format: 'json',
				formatversion: '2',
				prop: 'info',
				titles,
			});
			const pages: {title: string}[] = query.pages;
			total = pages.length;
			for (const [index, {title}] of pages.entries()) {
				onProgress?.({
					total,
					done: index,
					title,
					failedTitles: [...failedTitles],
					finished: false,
				});
				try {
					await api.postWithToken('csrf', {
						action: 'edit',
						format: 'json',
						formatversion: '2',
						title,
						text: self.addRedirectTextSuffix(title, text),
						summary,
						tags: OPTIONS.apiTag,
					});
				} catch {
					failedTitles[failedTitles.length] = title;
				}
				onProgress?.({
					total,
					done: index + 1,
					title,
					failedTitles: [...failedTitles],
					finished: false,
				});
				if (index + 1 < total) {
					// Never send two creation requests at the same time
					await sleep(CREATE_INTERVAL);
				}
			}
			deferred.resolveWith(self, [failedTitles]);
		})()
			.catch((error: unknown) => {
				deferred.rejectWith(self, [error]);
			})
			.finally(() => {
				onProgress?.({
					total,
					done: total,
					title: '',
					failedTitles: [...failedTitles],
					finished: true,
				});
			});
		return deferred.promise();
	},
	onCreateProgress(listener) {
		createProgressListener = listener;
	},
	bulkEditByRegex(titles, regex, text, summary) {
		titles = titles.filter((v, i, arr) => {
			return arr.indexOf(v) === i;
		});
		return api
			.post({
				action: 'query',
				format: 'json',
				formatversion: '2',
				prop: 'revisions',
				rvprop: 'content',
				rvslots: 'main',
				titles,
			})
			.then(({query}) => {
				const deferreds: JQuery.Promise<unknown>[] = [];
				for (const page of query.pages) {
					const {content} = page.revisions[0].slots['main'];
					const newContent = content.replace(regex, text);
					deferreds[deferreds.length] = api.postWithToken('csrf', {
						action: 'edit',
						format: 'json',
						formatversion: '2',
						title: page.title,
						text: newContent,
						tags: OPTIONS.apiTag,
						basetimestamp: page.revisions[0].timestamp,
						summary,
					});
				}
				return $.when(...deferreds);
			});
	},
	loadTabCont(tabname, callback, reload) {
		const self = this;
		const tab = self.tabs[tabname];
		if (reload) {
			tab.loaded = false;
		}
		if (!tab.loaded) {
			tab.cont.html('');
			//
			const $desc = $('<p>')
				.addClass('desc')
				.append($('<span>').addClass('desc-text').text(getMessage('rediloading')))
				.appendTo(tab.cont);
			const $text = $desc.find('> .desc-text');
			callback
				.apply(self)
				.done(() => {
					// Messages that can be used here:
					// * see messages.js
					// * for more information
					$text.text(getMessage(`tab${tabname}desc`));
				})
				.fail(() => {
					// Messages that can be used here:
					// * see messages.js
					// * for more information
					$text.text(getMessage(`tab${tabname}notfound`));
				})
				.always(() => {
					self.addMethods($desc, [
						{
							href: '#refresh',
							title: getMessage('refresh'),
							click(event) {
								event.preventDefault();
								self.loadTabCont(tabname, callback, true);
							},
						},
					]);
				});
			tab.loaded = true;
		}
	},
	loading(container) {
		if (container.prop('tagName').toLowerCase() === 'span') {
			container.addClass('mw-ajax-loader');
		} else if ($('span.mw-ajax-loader', container).length === 0) {
			$('<span>').addClass('mw-ajax-loader').appendTo(container);
		}
	},
	loaded(container) {
		if (container.prop('tagName').toLowerCase() === 'span') {
			container.removeClass('mw-ajax-loader');
		} else {
			$('span.mw-ajax-loader', container).remove();
		}
	},
	selectAll(cont) {
		$('input[type=checkbox]:not(:disabled)', cont).prop('checked', true);
	},
	selectInverse(cont) {
		$('input[type=checkbox]:not(:disabled)', cont).each((_index, element) => {
			const $element = $(element);
			$element.prop('checked', !$element.prop('checked'));
		});
	},
	selectAction(cont, cb) {
		const pagenames: string[] = [];
		$('input[type=checkbox]:checked', cont).each((_index, pagename) => {
			pagenames[pagenames.length] = $(pagename).data('page-title');
		});
		if (pagenames.length > 0) {
			cb.call(this, pagenames);
		}
	},
	clickAction(cont, cb) {
		const pagename = $('input[type="checkbox"]', cont).data('page-title');
		cb.call(this, [pagename]);
	},
	buildLink({title, href, click, classname}) {
		const a = $('<a>')
			.attr({
				title,
				href,
				target: '_blank',
				rel: ['noopener', 'noreferrer'].join(' '),
			})
			.text(title);
		if (click) {
			a.on('click', click);
		}
		if (classname) {
			a.addClass(classname);
		}
		return $('<span>').addClass('tools-redirect_link').append(a);
	},
	addMethods($parent, methods) {
		const self = this;
		let $container = $parent.find('> .tools-redirect_methods');
		const methodExist = ({href}: RedirectMethod): boolean => {
			return $container.find(`a[href=${JSON.stringify(href)}]`).length > 0;
		};
		if ($container.length === 0) {
			$container = $('<span>').addClass('tools-redirect_methods').appendTo($parent);
		}
		for (const method of methods) {
			if (!methodExist(method)) {
				self.buildLink(method).appendTo($container);
			}
		}
	},
	buildSelection(main, metd, mt, dsab) {
		const cont = $('<span>');
		const sele = $('<input>').attr('type', 'checkbox').appendTo(cont);
		this.buildLink(main).appendTo(cont);
		this.addMethods(cont, metd);
		sele.data('page-title', mt);
		if (dsab) {
			sele.prop('disabled', 'disabled');
		}
		return cont;
	},
	loadView(reload) {
		const $container = this.tabs.view.cont;
		this.loadTabCont(
			'view',
			() => {
				return this.loadRedirect(wgPageName, $container, 0);
			},
			reload
		);
	},
	loadCreate(reload) {
		this.loadTabCont(
			'create',
			() => {
				return this.findRedirect(wgPageName);
			},
			reload
		);
	},
	loadRedirect(pagename, container, deep, loaded) {
		this.loading(container);
		const self = this;
		const deferred = $.Deferred();
		const top = deep ? $('<dl>').appendTo(container) : container;
		if (!loaded) {
			loaded = {};
			loaded[pagename] = true;
		}
		const onClickFix = (event: JQuery.Event): void => {
			const entry = $(this).parents('dd, p').first();
			event.preventDefault();
			self.clickAction(entry, this.fix);
		};
		void api
			.post({
				action: 'query',
				format: 'json',
				formatversion: '2',
				prop: 'redirects',
				titles: pagename,
				rdlimit: 'max',
			})
			.then(({query}) => {
				self.loaded(container);
				let has_redirect = false;
				const desc = $('p.desc', self.tabs.view.cont);
				const maximumRedirectDepth = 10;
				for (const page of query.pages) {
					if (page.redirects) {
						const {redirects} = page;
						for (const {title} of redirects) {
							const rdtitle = title;
							const ultitle = rdtitle.replace(/ /g, '_');
							const entry = (deep ? $('<dd>') : $('<p>')).appendTo(top);
							const methods: RedirectMethod[] = [
								{
									href: mw.util.getUrl(ultitle, {action: 'edit'}),
									title: getMessage('rediedit'),
								},
							];
							const isCycleRedirect = rdtitle in loaded;
							loaded[rdtitle] = true;
							if (!isCycleRedirect && deep) {
								methods[methods.length] = {
									href: '#fix-redirect',
									title: getMessage('tabviewfix'),
									click: onClickFix,
								};
							}
							const $container = self
								.buildSelection(
									{
										href: mw.util.getUrl(ultitle, {redirect: 'no'}),
										title: rdtitle,
									},
									methods,
									ultitle,
									!deep
								)
								.appendTo(entry);
							if (isCycleRedirect) {
								$container.append(`<span class="error">${getMessage('errcycleredirect')}</span>`);
							} else if (deep < maximumRedirectDepth) {
								void deferred.then(() => {
									return self.loadRedirect(rdtitle, entry, deep + 1, loaded);
								});
							}
							has_redirect = true;
						}
					} else {
						has_redirect = false;
					}
				}
				if (has_redirect && deep === 1) {
					self.addMethods(desc, [
						{
							href: '#select-all',
							title: getMessage('selectall'),
							click(event) {
								event.preventDefault();
								self.selectAll(self.tabs.view.cont);
							},
						},
						{
							href: '#select-inverse',
							title: getMessage('selectinverse'),
							click(event) {
								event.preventDefault();
								self.selectInverse(self.tabs.view.cont);
							},
						},
						{
							href: '#fix-selected',
							title: getMessage('tabviewfix'),
							click(event) {
								event.preventDefault();
								self.selectAction(self.tabs.view.cont, self.fix);
							},
						},
					]);
				}
				if (has_redirect) {
					void deferred.resolveWith(self);
				} else {
					void deferred.rejectWith(self);
				}
			});
		return deferred.promise();
	},
	findVariants(pagename, titles) {
		const self = this;
		const suffixReg = /^.+?((（|[ _]\().+?([)）]))$/;
		let retTitles: string[] = [];
		const deferreds = [];
		for (const variant of VARIANTS) {
			const xhr = api
				.post({
					...getLegacyParserParams(),
					action: 'parse',
					format: 'json',
					formatversion: '2',
					page: pagename,
					prop: 'displaytitle',
					uselang: variant,
					variant,
				})
				.then(({parse}) => {
					const {displaytitle} = parse;
					// Example:
					// - Before: <span class="mw-page-title-namespace">有兽档案馆</span><span class="mw-page-title-separator">:</span><span class="mw-page-title-main">沙盒</span>
					// - After: 有兽档案馆:沙盒
					let title = $('<span>').append(displaytitle).eq(0).text().trim();
					title = fixNamespace(title);
					setRedirectTextSuffix(title, '{{简繁重定向}}', SUFFIX_APPEND);
					return title;
				});
			deferreds[deferreds.length] = xhr;
		}
		return $.when(...deferreds).then((...args: string[]) => {
			const suffixes = [];
			for (const title of args) {
				let suffix;
				// find title suffix,
				// for example " (济南市)" to "市中区 (济南市)"
				const suffixArr = suffixReg.exec(title);
				if (suffixArr && suffixArr.length === 2) {
					[, suffix] = suffixArr;
				} else {
					suffix = '';
				}
				retTitles[retTitles.length] = title;
				suffixes[suffixes.length] = suffix;
			}
			// append suffixes
			for (const suffix of new Set(suffixes)) {
				retTitles = [
					...retTitles,
					...titles.map((title) => {
						const modifiedTitle = fixNamespace(title);
						return suffixReg.test(modifiedTitle) ? modifiedTitle : modifiedTitle + suffix;
					}),
				];
			}

			return self.findNotExists([...new Set(retTitles)]); // Replace Set with uniqueArray, avoiding core-js polyfilling
		});
	},
	findNotExists(titles) {
		const deferreds = [];
		const excludes = ['用字模式'];
		let alltitles: string[] = [];
		for (const variant of VARIANTS) {
			deferreds[deferreds.length] = api
				.get({
					...getLegacyParserParams(),
					action: 'parse',
					format: 'json',
					formatversion: '2',
					text: titles,
					prop: 'text',
					title: 'MediaWiki:Gadget-ToolsRedirect.js/-',
					contentmodel: 'wikitext',
					uselang: variant,
					variant,
				})
				.then(({parse}) => {
					return $(parse.text).text().trim().split('|');
				});
		}
		return $.when(...deferreds).then((...titlesArr: string[][]) => {
			for (const titles of titlesArr) {
				alltitles = [...alltitles].concat(titles);
			}
			alltitles = alltitles.filter((v, i, arr) => {
				return arr.indexOf(v) === i;
			});
			return api
				.post({
					action: 'query',
					format: 'json',
					formatversion: '2',
					prop: 'info',
					titles: alltitles,
				})
				.then(({query}) => {
					titles = [];
					for (const page of query.pages) {
						const {title} = page;
						if (page.missing && !excludes.includes(title)) {
							if (title in redirectExcludes) {
								// exclude special titles
								return [];
							}
							titles[titles.length] = title;
							if (IS_CATEGORY) {
								const target = wgPageName.replace(/^Category:/, '');
								setRedirectTextSuffix(title, '{{分类重定向|$1}}'.replace('$1', target));
							}
							// only set default suffix
							setRedirectTextSuffix(title, '{{别名重定向}}', SUFFIX_SETDEFAULT);
						}
					}
					return titles;
				});
		});
	},
	findRedirect(pagename) {
		const self = this;
		const frcDeferreds = [];
		const container = self.tabs.create.cont;
		const $body = $('body');
		// descendant lookup: Parsoid output may wrap `.mw-parser-output` in `<section>` tags
		const $primary = $body.find('#mw-content-text > div.mw-parser-output');
		const $content = $primary.length ? $primary : $body.find('#mw-content-text .mw-parser-output').first();
		const deferred = $.Deferred();
		let titles: string[] = [];
		self.loading(container);
		for (const callback of findRedirectCallbacks) {
			const ret = callback(pagename, $content, titles);
			if (typeof ret === 'string') {
				titles[titles.length] = ret;
			} else if ('done' in ret) {
				// is Deferred
				frcDeferreds[frcDeferreds.length] = ret;
			} else {
				titles = [...new Set([...titles, ...ret])]; // Replace Set with uniqueArray, avoiding core-js polyfilling
			}
		}
		// remove all empty titles
		titles = titles.map((title) => title || '').filter(Boolean);
		const onClickCreate = function (this: HTMLElement, event: JQuery.Event): void {
			const entry = $(this).parents('p:first');
			event.preventDefault();
			self.clickAction(entry, self.create);
		};
		// handles the deferred callbacks
		void $.when(...frcDeferreds)
			.then((...responses) => {
				for (const ret of responses) {
					if (typeof ret === 'string') {
						titles[titles.length] = ret;
					} else {
						titles = [...new Set([...titles, ...ret])]; // Replace Set with uniqueArray, avoiding core-js polyfilling
					}
				}
				return self.findVariants(pagename, titles);
			})
			.then((fvtitles) => {
				// build HTML
				self.loaded(container);
				for (const title of fvtitles) {
					const ultitle = title.replace(' ', '_');
					const entry = $('<p>').appendTo(container);
					self.buildSelection(
						{
							href: mw.util.getUrl(ultitle, {action: 'edit', redlink: '1'}),
							title,
							classname: 'new',
						},
						[
							{
								href: '#create-redirect',
								title: getMessage('tabcreatetitle'),
								click: onClickCreate,
							},
						],
						ultitle,
						false
					).appendTo(entry);
				}
				const desc = $('p.desc', container);
				if (fvtitles.length > 0) {
					self.addMethods(desc, [
						{
							href: '#select-all',
							title: getMessage('selectall'),
							click(event) {
								event.preventDefault();
								self.selectAll(container);
							},
						},
						{
							href: '#select-inverse',
							title: getMessage('selectinverse'),
							click(event) {
								event.preventDefault();
								self.selectInverse(container);
							},
						},
						{
							href: '#create-selected',
							title: getMessage('tabcreatetitle'),
							click(event) {
								event.preventDefault();
								self.selectAction(container, self.create);
							},
						},
					]);
					void deferred.resolveWith(self, [fvtitles]);
				} else {
					void deferred.rejectWith(self, [fvtitles]);
				}
			});
		return deferred.promise();
	},
};

export {ToolsRedirect, findRedirectCallback, findRedirectBySelector, forEachTopLevelParagraph, setRedirectTextSuffix};
