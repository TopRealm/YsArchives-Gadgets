import {oouiConfirmWithStyle} from './util/dialog';

const fixCheckbox = () => {
	const {wgCanonicalSpecialPageName, wgWikiID} = mw.config.get();

	if (wgCanonicalSpecialPageName !== 'Import') {
		return;
	}

	const interwikiHistory = document.querySelector<HTMLInputElement>('input[name=interwikiHistory]');
	const interwikiTemplates = document.querySelector<HTMLInputElement>('input[name=interwikiTemplates]');

	if (interwikiHistory) {
		interwikiHistory.checked = false;
	}

	if (interwikiTemplates) {
		interwikiTemplates.checked = false;
	}

	if (wgWikiID === 'zhysy') {
		if (interwikiHistory) {
			interwikiHistory.disabled = true;
		}

		if (interwikiTemplates) {
			interwikiTemplates.disabled = true;
		}
	}

	const form = document.querySelector<HTMLFormElement>('#mw-import-interwiki-form');

	if (form) {
		form.addEventListener('submit', async (event: SubmitEvent): Promise<void> => {
			event.preventDefault();

			if (interwikiHistory?.checked) {
				const confirmed = await oouiConfirmWithStyle('您是否要导入此页面的所有版本？');
				if (!confirmed) {
					interwikiHistory.checked = false;
				}
			}

			if (interwikiTemplates?.checked) {
				const confirmed = await oouiConfirmWithStyle('您是否要导入此页面所包含的所有模板和其他页面？');
				if (!confirmed) {
					interwikiTemplates.checked = false;
				}
			}

			form.submit();
		});
	}
};

export {fixCheckbox};
