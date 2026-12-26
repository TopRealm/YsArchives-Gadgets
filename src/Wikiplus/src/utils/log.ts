import i18n from './i18n';

class WikiplusError extends Error {
	code: string;
	constructor(message: string, code: string) {
		super(message);
		this.code = code;
	}
}

const Log = {
	debug(message = ''): void {
		console.debug(`[Wikiplus-DEBUG] ${message}`);
	},
	info(message = ''): void {
		console.info(`[Wikiplus-INFO] ${message}`);
	},
	error(errorCode: string, payloads: string[] = []): never {
		let template = i18n.translate(errorCode);
		if (payloads.length > 0) {
			// Fill
			for (const [i, v] of payloads.entries()) {
				template = template.replace(new RegExp(`\\${i + 1}`, 'ig'), v);
			}
		}
		console.error(`[Wikiplus-ERROR] ${template}`);
		throw new WikiplusError(`${template}`, errorCode);
	},
};

export {WikiplusError};

export default Log;
