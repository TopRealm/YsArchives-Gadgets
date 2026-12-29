import {reactive} from 'vue';

const storageKey = 'Navigation_popups.layout';
const saved = mw.storage.getObject(storageKey) as {compact?: boolean; statistics?: boolean} | null;
const preferences = reactive({compact: saved?.compact === true, statistics: saved?.statistics !== false});

const togglePreference = (key: keyof typeof preferences): void => {
	preferences[key] = !preferences[key];
	mw.storage.setObject(storageKey, preferences);
};

export {preferences, togglePreference};
