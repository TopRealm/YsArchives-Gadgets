/**
 * 解析URL参数列表
 * Parse URL query.
 *
 * @param {string} url
 * @param url
 */

export function parseQuery(url: string) {
	const reg = /(([^?&=]+)(?:=([^?&=]*))*)/g;
	const params: Record<string, string> = {};
	let match: RegExpExecArray | null;
	while ((match = reg.exec(url))) {
		try {
			params[match[2] as string] = decodeURIComponent(match[3] as string);
		} catch {
			params[match[2] as string] = match[3] as string;
		}
	}
	return params;
}

/**
 * 解析编辑链接
 * Parse edit URL, extracting title from query or articlePath.
 * @param {string} url
 * @param {string} [articlePath]
 * @returns {{ action: string | null, title: string | null, section: string | null, origin: string } | null}
 */
export function parseEditUrl(
	url: string,
	articlePath: string | null
): {action: string | null; title: string | null; section: string | null; origin: string} | null {
	let parsed;
	try {
		parsed = new URL(url, location.href);
	} catch {
		return null;
	}
	const action = parsed.searchParams.get('action');
	const section = parsed.searchParams.get('section') ?? parsed.searchParams.get('vesection');
	let title = parsed.searchParams.get('title');
	if (!title && articlePath) {
		try {
			const template = new URL(articlePath, location.href);
			if (template.origin === parsed.origin && template.pathname.includes('$1')) {
				const escapedPath = template.pathname.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
				const pattern = escapedPath.replace('\\$1', '(.+)');
				const match = new RegExp(`^${pattern}$`).exec(parsed.pathname);
				if (match) {
					title = match[1] as string;
					title = decodeURIComponent(title);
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
		origin: parsed.origin,
	};
}
