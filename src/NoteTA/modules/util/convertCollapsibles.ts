import {getMessage} from '../i18n';
import {unwrapSections} from 'ext.gadget.Util';

const HEADING_SELECTOR = ':scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6';

/**
 * Find the heading of a collapsible.
 *
 * MediaWiki 1.43 (legacy heading DOM) puts the heading directly in the
 * collapsible; 1.43 with `$wgParserEnableLegacyHeadingDOM=false`, 1.44+, and
 * Parsoid wrap it in `.mw-heading`. Both forms are supported so the same code
 * works across 1.43–1.47.
 */
const getCollapsibleHeading = (collapsible: HTMLElement): HTMLElement | null => {
	const wrapper = collapsible.querySelector<HTMLElement>(':scope > .mw-heading');
	if (wrapper) {
		const wrappedHeading = wrapper.querySelector<HTMLElement>(`${HEADING_SELECTOR}, :scope > .mw-headline`);
		if (wrappedHeading) {
			return wrappedHeading;
		}
	}

	return collapsible.querySelector<HTMLElement>(
		`${HEADING_SELECTOR}, :scope > .mw-collapsible-heading, :scope > dl, :scope > dt`
	);
};

const convertCollapsibles = (html: string): string => {
	const template = document.createElement('template');
	template.innerHTML = html;
	// 剥离 Parsoid 的 <section> 包装，避免破坏下方 `:scope >` 标题查找
	unwrapSections(template.content);

	for (const collapsible of template.content.querySelectorAll<HTMLElement>('.mw-collapsible')) {
		const details = document.createElement('details');
		details.open = !collapsible.classList.contains('mw-collapsed');

		for (const className of collapsible.classList) {
			if (!['mw-collapsible', 'mw-collapsed'].includes(className)) {
				details.classList.add(className);
			}
		}
		for (const attribute of collapsible.attributes) {
			if (attribute.name !== 'class') {
				details.setAttribute(attribute.name, attribute.value);
			}
		}

		const summary = document.createElement('summary');
		const heading = getCollapsibleHeading(collapsible);
		if (heading) {
			// Preserve the section anchor: in 1.43 the id lives on `.mw-headline`
			// (which is moved into the summary); in 1.44+/Parsoid it lives on the
			// heading element itself, which is removed below. A 1.43 HTML-style
			// heading may carry both ids, so avoid creating a duplicate.
			if (!summary.id && heading.id && !heading.querySelector('.mw-headline[id]')) {
				summary.id = heading.id;
			}

			while (heading.firstChild) {
				summary.append(heading.firstChild);
			}

			// For the `.mw-heading` form, remove the wrapper as well; otherwise the
			// empty heading wrapper (and its edit links) would remain in the details
			// body. For the 1.43 direct-heading form, `closest()` returns null.
			const wrapper = heading.closest<HTMLElement>('.mw-heading');
			heading.remove();
			if (wrapper?.parentElement === collapsible) {
				wrapper.remove();
			}
		} else {
			summary.textContent = getMessage('ExpandCollapse');
		}
		details.append(summary, ...collapsible.childNodes);
		collapsible.replaceWith(details);
	}

	return template.innerHTML;
};

export {convertCollapsibles};
