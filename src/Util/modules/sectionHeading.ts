type GetHeadingId = (heading: Element) => string;
type GetHeadingEditSection = (heading: Element) => HTMLElement | null;
type GetNearestPrecedingHeading = (element: Element) => HTMLElement | null;

const HEADINGS = 'h1, h2, h3, h4, h5, h6';

/**
 * Get the section anchor ID of a heading element.
 *
 * Compatible with both heading markups: MediaWiki ≥1.43 and Parsoid output place
 * the anchor ID on the heading element itself, while older legacy output places
 * it on the inner `<span class="mw-headline">`.
 *
 * @param heading heading element (h1–h6)
 * @return the section anchor ID, or an empty string if not found
 */
const getHeadingId: GetHeadingId = (heading: Element): string =>
	(heading as HTMLElement).id || heading.querySelector<HTMLElement>('.mw-headline')?.id || '';

/**
 * Get the section edit links (`.mw-editsection`) associated with a heading element.
 *
 * Works with all heading markups: the `.mw-editsection` block sits inside the
 * heading element itself in legacy and MediaWiki ≥1.43 output, and next to the
 * heading — within its `.mw-heading` wrapper or directly inside the Parsoid
 * `<section>` container — in MediaWiki ≥1.43 and Parsoid output.
 *
 * @param heading heading element (h1–h6), or the element carrying the heading
 * anchor (`.mw-headline` span in legacy output)
 * @return the `.mw-editsection` element, or `null` if not found
 */
const getHeadingEditSection: GetHeadingEditSection = (heading: Element): HTMLElement | null => {
	// Inside the heading itself: legacy and some MediaWiki ≥1.43 output
	const own = heading.querySelector<HTMLElement>('.mw-editsection');
	if (own) {
		return own;
	}

	// Next to the heading: within its `.mw-heading` wrapper (MediaWiki ≥1.43 /
	// Parsoid output), or as a direct child of the surrounding container
	const wrapper = heading.closest('.mw-heading') ?? heading.parentElement;

	return wrapper?.querySelector<HTMLElement>(':scope > .mw-editsection') ?? null;
};

/**
 * Get the section heading that immediately precedes the given element.
 *
 * Traverses preceding siblings at every ancestor level, so it keeps working when
 * the Parsoid parser wraps headings and their content in `<section>` tags.
 *
 * @param element element to start the lookup from
 * @return the nearest preceding heading element, or `null` if not found
 */
const getNearestPrecedingHeading: GetNearestPrecedingHeading = (element: Element): HTMLElement | null => {
	for (let current: Element | null = element; current && current !== document.body; current = current.parentElement) {
		let sibling = current.previousElementSibling;
		while (sibling) {
			if (sibling.matches(HEADINGS)) {
				return sibling as HTMLElement;
			}

			const nested = [...sibling.querySelectorAll<HTMLElement>(HEADINGS)].at(-1) ?? null;
			if (nested) {
				return nested;
			}

			sibling = sibling.previousElementSibling;
		}
	}

	return null;
};

export {
	type GetHeadingEditSection,
	type GetHeadingId,
	type GetNearestPrecedingHeading,
	getHeadingEditSection,
	getHeadingId,
	getNearestPrecedingHeading,
};
