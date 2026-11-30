import * as OPTIONS from '~/Editform_AiAssisted/options.json';
import AssistedCheckbox from './AssistedCheckbox.vue';
import {createApp} from 'vue';
import {generateChangeTags} from './generateChangeTags';
import {getMessage} from './i18n';

const processVisualEditor = (): void => {
	// Guard against double inclusions
	if (mw.config.get(OPTIONS.configKeyVe)) {
		return;
	}

	const {target} = window.ve.init;
	const {saveDialog, saveFields} = target;
	const {$saveCheckboxes} = saveDialog;
	if (!$saveCheckboxes.length) {
		return;
	}

	// Set guard
	mw.config.set(OPTIONS.configKeyVe, true);

	const onChange = (selected: boolean): void => {
		const originalChangeTags: string = saveFields.wpChangeTags?.() ?? '';
		saveFields.wpChangeTags = (): string => {
			return generateChangeTags({
				selected,
				originalChangeTags,
				changeTag: OPTIONS.changeTag,
			});
		};
	};

	if (!saveDialog.$element.find(`#${OPTIONS.inputId}`).length) {
		const root = document.createElement('div');
		root.id = OPTIONS.inputId;
		$saveCheckboxes.append(root);
		createApp(AssistedCheckbox, {
			label: getMessage('AiAssisted'),
			onChange,
		}).mount(root);
	}

	// Reinitialization is required for switching between VisualEditor and New Wikitext Editor (2017)
	mw.hook('ve.activationComplete').add(() => {
		if (mw.config.get(OPTIONS.configKeyVe)) {
			mw.config.set(OPTIONS.configKeyVe, false);
		}
	});
};

export {processVisualEditor};
