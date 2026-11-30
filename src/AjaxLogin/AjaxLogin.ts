import * as OPTIONS from './options.json';
import {checkA11yConfirmKey, getBody} from 'ext.gadget.Util';
import {addListener} from './modules/addListener';
import {ajaxLogin} from './modules/core';

void getBody().then(function initAutoLogin($body: JQuery<HTMLBodyElement>): void {
	const {wgUserName} = mw.config.get();

	if (wgUserName) {
		return;
	}

	const $loginElement: JQuery<HTMLAnchorElement> = $body.find<HTMLAnchorElement>(OPTIONS.loginElementSelector);
	if (!$loginElement.length) {
		return;
	}

	const fakeToastifyInstance: ToastifyInstance = {
		hideToast: () => {},
	};

	const eventListener = (event: JQuery.ClickEvent | JQuery.KeyDownEvent): void => {
		if (!checkA11yConfirmKey(event)) {
			return;
		}

		event.preventDefault();
		ajaxLogin(fakeToastifyInstance);
	};
	addListener($loginElement, eventListener);
});
