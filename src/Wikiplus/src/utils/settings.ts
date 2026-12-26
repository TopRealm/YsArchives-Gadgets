/* eslint-disable class-methods-use-this */
class Settings {
	getSetting<T = unknown>(key: string, object: Record<string, unknown> = {}): T | undefined {
		const w = object;
		let settings: Record<string, unknown>;
		try {
			settings = JSON.parse(localStorage['Wikiplus_Settings']) as Record<string, unknown>;
		} catch {
			return;
		}
		try {
			const customSettingFunction = new Function(`return ${String(settings[key])}`) as () => (
				w: Record<string, unknown>
			) => unknown;
			if (typeof customSettingFunction === 'function') {
				try {
					if (customSettingFunction()(w) === true) {
					} else {
						return (customSettingFunction()(w) ?? settings[key]) as T;
					}
				} catch {
					return settings[key] as T;
				}
			} else {
				return settings[key] as T;
			}
		} catch {
			try {
				let result = settings[key];
				for (const property of Object.keys(object)) {
					if (typeof result !== 'string') {
						return;
					}
					result = result.replace(`\${${property}}`, String(object[property]));
				}
				return result as T;
			} catch {}
		}
		return undefined;
	}
}

export default new Settings();
