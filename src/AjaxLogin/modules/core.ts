import {type App as VueApp, createApp} from 'vue';
import App from '../App.vue';

let app: VueApp<Element> | undefined;
let root: HTMLDivElement | undefined;

const ajaxLogin = (toastifyInstance: ToastifyInstance, isAgreeTos: boolean = false): void => {
	if (app) {
		app.unmount();
		app = undefined;
	}
	root?.remove();
	root = document.createElement('div');
	document.body.append(root);
	app = createApp(App, {
		initialAgreeTos: isAgreeTos,
		initialToastifyInstance: toastifyInstance,
		onClose: () => {
			app?.unmount();
			app = undefined;
			root?.remove();
			root = undefined;
		},
	});
	app.mount(root);
};

export {ajaxLogin};
