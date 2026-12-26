import type Page from './core/page';

declare global {
	interface Window {
		_WikiplusPages: Record<string, Page>;
	}
}

export {};
