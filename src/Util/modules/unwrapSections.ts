type UnwrapSections = (root: ParentNode) => void;

/**
 * Remove the `<section>` wrapper tags that the Parsoid parser puts around content
 * blocks of parsed wikitext, so that downstream selectors, layout and styles behave
 * the same as with legacy parser output.
 *
 * Apply it to any HTML obtained from `action=parse&prop=text` (or similar API calls)
 * before inserting it into the document or querying it with child-structure selectors.
 *
 * @param root container holding the parsed HTML; may be detached
 * (`$('<div>').html(html)[0]`, `template.content`, …)
 */
const unwrapSections: UnwrapSections = (root: ParentNode): void => {
	for (const section of root.querySelectorAll('section')) {
		section.replaceWith(...section.childNodes);
	}
};

export {type UnwrapSections, unwrapSections};
