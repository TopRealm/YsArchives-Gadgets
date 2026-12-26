import type {ParsedEditUrl} from '../types';

/**
 * 解析URL参数列表
 * Parse URL query.
 *
 * @param {string} url
 */

export function parseQuery(url: string): Record<string, string> {
	const reg = /(([^?&=]+)(?:=([^?&=]*))*)/g;
	const params: Record<string, string> = {};
	let match;
	while ((match = reg.exec(url))) {
		const key = match[2] as string;
		const value = match[3] as string;
		try {
			params[key] = decodeURIComponent(value);
		} catch {
			params[key] = value;
		}
	}
	return params;
}

/**
 * 解析编辑链接
 * Parse edit URL, extracting title from query or articlePath.
 * @param {string} url
 * @param {string} [articlePath]
 * @returns {{ action: string | null, title: string | null, section: string | null, transcluded: boolean, origin: string } | null}
 */
export function parseEditUrl(url: string, articlePath?: string | null): ParsedEditUrl | null {
	let parsed: URL;
	try {
		parsed = new URL(url, location.href);
	} catch {
		return null;
	}
	const action = parsed.searchParams.get('action');
	const section = parsed.searchParams.get('section') ?? parsed.searchParams.get('vesection');
	let title: string | null = parsed.searchParams.get('title');
	if (!title && articlePath) {
		try {
			const template = new URL(articlePath, location.href);
			if (template.origin === parsed.origin && template.pathname.includes('$1')) {
				const escapedPath = template.pathname.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
				const pattern = escapedPath.replace('\\$1', '(.+)');
				const match = new RegExp(`^${pattern}$`).exec(parsed.pathname);
				if (match) {
					const matchedTitle = match[1];
					if (matchedTitle !== undefined) {
						title = matchedTitle;
						title = decodeURIComponent(title);
					}
				}
			}
		} catch {
			// Keep the original title if decoding fails.
		}
	}
	return {
		action,
		title,
		section: section?.replace(/^T-/i, '') ?? null,
		transcluded: /^T-/i.test(section ?? ''),
		origin: parsed.origin,
	};
}

/**
 * Only offer section Quick Edit when the number belongs to the rendered page.
 * For unverified sections, keep MediaWiki's existing links unchanged.
 */
export function canQuickEditLink(parsed: ParsedEditUrl | null, renderedTitle: string): boolean {
	if (!parsed?.title || parsed.action !== 'edit' || parsed.origin !== location.origin || parsed.transcluded) {
		return false;
	}
	if (!parsed.section) {
		return true;
	}
	return (
		/^(?:0|[1-9][0-9]*)$/.test(parsed.section) &&
		parsed.title.replace(/[ _]+/g, '_') === renderedTitle.replace(/[ _]+/g, '_')
	);
}

/**
 * Normalize a MediaWiki section identifier.
 * Whole-page edits use -1, while real section numbers are kept as strings.
 *
 * @param {string|number|null|undefined} section
 * @returns {string|-1}
 */
export function normalizeSection(section: string | number | null | undefined): string | -1 {
	if (section === null || section === undefined || section === '' || section === -1) {
		return -1;
	}
	return String(section);
}

export function getEditConflictParams({
	baseRevisionId,
	timestamp,
}: {
	baseRevisionId?: number | undefined;
	timestamp?: string | undefined;
}): {baserevid?: number; basetimestamp?: string} {
	if (baseRevisionId) {
		// basetimestamp would let MediaWiki ignore some conflicts from the same user.
		return {baserevid: baseRevisionId};
	}
	return timestamp ? {basetimestamp: timestamp} : {};
}
