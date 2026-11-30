import * as OPTIONS from '~/AjaxLogin/options.json';
import {type App as VueApp, createApp} from 'vue';
import App from '../App.vue';
import {getMessage} from './i18n';

const {skin, wgAction, wgPageName} = mw.config.get();
const isCitizen: boolean = skin === 'citizen';
const loginURL: string = mw.util.getUrl('Special:UserLogin', {
	returnto: wgPageName,
});
const registerURL: string = mw.util.getUrl('Special:CreateAccount', {
	returnto: wgPageName,
});

let app: VueApp<Element> | undefined;
let root: HTMLDivElement | undefined;

const closeDialog = (): void => {
	app?.unmount();
	app = undefined;
	root?.remove();
	root = undefined;
};

const openDialog = (): void => {
	if (app) {
		closeDialog();
		return;
	}

	root = document.createElement('div');
	document.body.append(root);
	app = createApp(App, {
		onLogin: (): void => {
			const $element: JQuery<HTMLAnchorElement> = $(OPTIONS.loginElementSelector);
			if ($element.length) {
				$element.trigger('click');
			} else {
				location.href = loginURL;
			}
		},
		onRegister: (): void => {
			location.href = registerURL;
		},
		onClose: closeDialog,
	});
	app.mount(root);
};

const initDialog = ($body: JQuery<HTMLBodyElement>): void => {
	const $caViewsource: JQuery = $body.find('#ca-viewsource');
	if ($caViewsource.length) {
		const editIcon: string = isCitizen ? '<span class="citizen-ui-icon mw-ui-icon-wikimedia-edit"></span>' : '';
		$caViewsource
			.attr('id', 'ca-edit')
			.find('a')
			.attr('aria-label', getMessage('DialogMessage'))
			.html(editIcon + getMessage('Edit'))
			.on('click', (event: JQuery.ClickEvent): void => {
				event.preventDefault();
				openDialog();
			});
	}

	if (['edit', 'submit'].includes(wgAction)) {
		openDialog();
	}
};

export {initDialog};
