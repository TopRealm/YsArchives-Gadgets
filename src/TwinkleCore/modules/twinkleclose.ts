/*! Twinkle.js - twinkleclose.ts */
import {getHeadingId} from 'ext.gadget.Util';
import {mountLazyDialog} from './utils/lazyDialogs';
import {uls} from './utils/useUls';

/**
 * twinkleclose.ts: XFD closing module
 * Mode of invocation: Links after section heading
 * Active on: AfD dated archive pages
 * Config directives in: TwinkleConfig
 *
 * Dialog rendering and the closing logic (`evaluate` and `callbacks`) live in
 * `ui/TwCloseDialog.vue`; this file provides the module entry, the close link
 * setup and the dialog data preparation.
 */
export interface TwinkleClose {
	(): void;
	callback: (title: string, section: string, noop: boolean) => void;
}

declare global {
	interface TwinkleModules {
		close?: TwinkleClose;
	}
}

const twinkleclose = (() => {
	if (
		Twinkle.getPref('XfdClose') === 'hide' ||
		!/^有兽档案馆([_ ]talk)?:存废讨论\/记录(?:\/\d+){3}$/.test(mw.config.get('wgPageName'))
	) {
		return;
	}
	mw.hook('wikipage.content').add((item) => {
		if (item.attr('id') === 'mw-content-text') {
			addLinks(item);
		}
	});
}) as TwinkleClose;

const addLinks = ($content: JQuery): void => {
	const spanTag = (color: string, content: string): HTMLSpanElement => {
		const span = document.createElement('span');
		span.style.color = color;
		span.appendChild(document.createTextNode(content));
		return span;
	};
	// Section anchors live on the heading element itself under Parsoid and on the inner
	// `.mw-headline` span under the legacy parser; getHeadingId handles both. TOC headings
	// (which are also h2 elements) must be excluded from the section numbering.
	const headings = $content
		.find('h1, h2, h3, h4, h5, h6')
		.filter((_index, element) => {
			const id = getHeadingId(element);
			return id !== '' && !id.startsWith('mw-toc') && element.closest('#toc, .toc, nav') === null;
		})
		.toArray() as HTMLElement[];
	for (const [index, element] of headings.entries()) {
		element.dataset['section'] = String(index + 1);
	}
	// A NavFrame immediately following the heading indicates an archived discussion;
	// skip the `<section>` wrappers that the Parsoid parser adds around content
	const isFollowedByNavFrame = (heading: HTMLElement): boolean => {
		let next: Element | null = (heading.closest('.mw-heading') ?? heading).nextElementSibling;
		while (next?.tagName === 'SECTION') {
			next = next.nextElementSibling;
		}
		return next?.classList.contains('NavFrame') ?? false;
	};
	const subscribeLinkSelector = '.ext-discussiontools-init-section-subscribe-link';
	const delNode = document.createElement('strong');
	const delLink = document.createElement('a');
	delLink.appendChild(spanTag('Black', '['));
	delLink.appendChild(spanTag('Red', uls('关闭讨论', '關閉討論')));
	delLink.appendChild(spanTag('Black', ']'));
	delNode.appendChild(delLink);
	for (const [index, current] of headings.entries()) {
		if (!current.matches('h2, h3') || isFollowedByNavFrame(current)) {
			continue;
		}
		if (current.matches('h2')) {
			// an h2 followed by any deeper heading is a parent section, not a page title
			const nextHeading = headings[index + 1];
			if (nextHeading?.matches('h3, h4, h5, h6')) {
				continue;
			}
		}
		// A page title heading carries exactly one link, pointing to that page
		const link = $(current).find(`a:not(${subscribeLinkSelector})`).get(0) as HTMLAnchorElement | undefined;
		if (!link) {
			continue;
		}
		const href = link.getAttribute('href') ?? '';
		// Page links are `/wiki/Page?…` in legacy output and `./Page?…` in Parsoid output;
		// both forms (including redlinks) carry the page title before the query string
		const match = href.match(/\/wiki\/([^?#]+)/) ?? href.match(/^\.\/([^?#]+)/);
		if (!match) {
			continue;
		}
		const title = match[1] as string;
		let normalized: string;
		try {
			normalized = decodeURIComponent(title);
		} catch (error) {
			if (!(error instanceof URIError)) {
				throw error;
			}
			normalized = title;
		}
		normalized = normalized.replace(/_/g, ' '); // Normalize for using in interface and summary
		const pagenotexist = link.classList.contains('new');
		const section = current.dataset['section'];
		if (section === undefined) {
			continue;
		}
		// The anchor node is the `.mw-headline` span in legacy output, the heading itself under Parsoid
		const node: HTMLElement = current.querySelector<HTMLElement>('.mw-headline') ?? current;
		node.appendChild(document.createTextNode(' '));
		const tmpNode = delNode.cloneNode(true);
		const anchor = tmpNode.firstChild as HTMLAnchorElement;
		anchor.href = `#${section}`;
		$(anchor).on('click', () => {
			twinkleclose.callback(normalized, section, pagenotexist);
			return false;
		});
		node.appendChild(tmpNode);
	}
};

twinkleclose.callback = (title, section, noop) => {
	mountLazyDialog('TwCloseDialog', {
		title,
		section: section ?? '',
		initialNoop: noop,
		footerLinks: [
			{text: '存废讨论设置', href: mw.util.getUrl('H:TW/PREF#close')},
			{text: 'Twinkle帮助', href: mw.util.getUrl('H:TW/DOC#close')},
			{text: uls('反馈意见', '回報意見'), href: mw.util.getUrl('HT:TW')},
		],
	});
};

Twinkle.close = twinkleclose;
Twinkle.addInitCallback(Twinkle.close, 'close');

export {};
