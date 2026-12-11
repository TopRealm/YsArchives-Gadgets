import * as OPTIONS from '../options.json';

const getCachedKeys = () => {
	const variantCache: Record<string, string[]> = {};
	// Prefer session storage to avoid filling persistent localStorage (matches core.ts)
	const store = (mw.storage.session || mw.storage) as typeof mw.storage;
	for (const [key, value] of Object.entries((store as unknown as Storage)['store'] as Record<string, string[]>)) {
		if (key.startsWith(OPTIONS.storageKey) && Array.isArray(value)) {
			const cacheKey = key.replace(OPTIONS.storageKey, '');
			variantCache[cacheKey] = value;
		}
	}
	return variantCache;
};

export {getCachedKeys};
