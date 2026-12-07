import {type App as VueApp, createApp} from 'vue';
import ContentModelConfirm from './ContentModelConfirm.vue';

/**
 * Ask the user to choose the content model of the page being edited.
 *
 * Resolves to `true` when the primary action (Wikitext) is chosen, `false` when
 * the default action (Widget / Lua) is chosen or the dialog is closed.
 *
 * @param message The message to display in the dialog
 * @param primaryLabel Label of the primary (accept) action
 * @param defaultLabel Label of the default (reject) action
 * @return {Promise<boolean>}
 */
const confirmContentModel = (message: string, primaryLabel: string, defaultLabel: string): Promise<boolean> =>
	new Promise((resolve) => {
		const root = document.createElement('div');
		document.body.append(root);

		let settled = false;
		const settle = (value: boolean): void => {
			if (settled) {
				return;
			}
			settled = true;
			app.unmount();
			root.remove();
			resolve(value);
		};

		const app: VueApp<Element> = createApp(ContentModelConfirm, {
			open: true,
			message,
			primaryLabel,
			defaultLabel,
			onConfirm: (): void => {
				settle(true);
			},
			onCancel: (): void => {
				settle(false);
			},
		});
		app.mount(root);
	});

export {confirmContentModel};
