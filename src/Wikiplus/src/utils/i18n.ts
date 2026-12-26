import Constants from './constants';
import en from '../../languages/en.json';
import enGb from '../../languages/en-gb.json';
import zhHans from '../../languages/zh-hans.json';
import zhHant from '../../languages/zh-hant.json';
import zhHk from '../../languages/zh-hk.json';

type LanguageMessages = Record<string, string | string[]>;

const bundledLanguages: Record<string, LanguageMessages> = {
	en,
	'en-gb': enGb,
	'zh-hans': zhHans,
	'zh-hant': zhHant,
	'zh-hk': zhHk,
};
const enMessages: LanguageMessages = en;
const languageFallbacks = new Map<string, string[]>([
	['zh-hk', ['zh-hant', 'zh-hans']],
	['zh-hant', ['zh-hans']],
]);
const baseLanguages = new Set(['id', 'ja', 'ka', 'ur', 'vi']);

function normalizeLanguage(language: unknown): string {
	const requested = String(language).trim().toLowerCase().replaceAll('_', '-');
	const [base, variant, region] = requested.split('-');
	if (base === 'en') {
		const englishRegion = variant === 'latn' ? region : variant;
		if (englishRegion === 'gb' || englishRegion === 'uk') {
			return 'en-gb';
		}
		return 'en';
	}
	if (base === 'zh') {
		if (/^zh-(?:hant-)?(?:hk|mo)(?:-|$)/.test(requested)) {
			return 'zh-hk';
		}
		return variant === 'hant' || variant === 'tw' ? 'zh-hant' : 'zh-hans';
	}
	return base && baseLanguages.has(base) ? base : requested || 'en';
}

class I18n {
	language: string;
	i18nData: Record<string, LanguageMessages> = Object.assign(
		Object.create(null) as Record<string, LanguageMessages>,
		bundledLanguages
	);
	constructor() {
		let language: unknown;
		try {
			language =
				(JSON.parse(localStorage['Wikiplus_Settings']) as {language?: unknown} | null)?.language ||
				window?.navigator?.language ||
				'en';
		} catch {
			language = window?.navigator?.language || 'en';
		}
		this.language = normalizeLanguage(language);
	}
	async loadLanguage(): Promise<void> {
		if (!baseLanguages.has(this.language)) {
			return;
		}

		// Bound startup delay if the CDN is unavailable.
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 2000);
		try {
			const version = encodeURIComponent(Constants.version);
			const response = await fetch(
				`https://cdn.jsdelivr.net/npm/wikiplus-core@${version}/languages/${this.language}.json`,
				{signal: controller.signal}
			);
			if (!response.ok) {
				return;
			}
			const entries = (await response.json()) as LanguageMessages;
			if (entries?.['__language'] === this.language) {
				this.i18nData[this.language] = entries;
			}
		} catch {
			// Missing or unavailable packs leave the built-in English fallback in place.
		} finally {
			clearTimeout(timeout);
		}
	}
	translate(key: string, placeholders: string[] = []): string {
		const translation = this.i18nData[this.language]?.[key];

		const fallbacks = languageFallbacks.get(this.language) ?? [this.language.split('-')[0] ?? this.language];
		let result =
			[translation, ...fallbacks.map((code) => this.i18nData[code]?.[key]), enMessages[key]].find(
				(message): message is string => typeof message === 'string'
			) ?? key;

		if (placeholders.length > 0) {
			for (const [index, placeholder] of placeholders.entries()) {
				result = result.replace(`$${index + 1}`, () => placeholder);
			}
		}
		return result;
	}
}

export default new I18n();
