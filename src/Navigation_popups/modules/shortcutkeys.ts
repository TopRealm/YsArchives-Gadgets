// 快捷键导航（原 shortcutkeys.js）：在 Vue 渲染的弹窗锚点上依据 data-popupkey 聚焦。
import {killPopup} from './actions';
import {pg} from './pg';

let lastPopupLinkSelected: HTMLAnchorElement | null = null;
const popupHandleKeypress = function popupHandleKeypress(evt: KeyboardEvent) {
	const keyCode = evt.keyCode;
	if (!keyCode || !pg.current.link || !pg.current.link.navpopup) {
		return;
	}
	if (keyCode === 27) {
		// escape
		killPopup.call(undefined);
		return false; // swallow keypress
	}
	const letter = String.fromCodePoint(keyCode);
	const links = pg.current.link.navpopup.mainDiv.querySelectorAll<HTMLAnchorElement>('a');
	let startLink = 0;
	let i;
	let j;
	if (lastPopupLinkSelected) {
		for (const [i, link] of Object.entries(links)) {
			if (link === lastPopupLinkSelected) {
				startLink = Number(i);
			}
		}
	}
	for (j = 0; j < links.length; ++j) {
		i = (startLink + j + 1) % links.length;
		if (links[i]!.getAttribute('data-popupkey') === letter) {
			if (evt && evt.preventDefault) {
				evt.preventDefault();
			}
			links[i]!.focus();
			lastPopupLinkSelected = links[i]!;
			return false; // swallow keypress
		}
	}
	// pass keypress on
	if (document.oldPopupOnkeypress) {
		return document.oldPopupOnkeypress(evt);
	}
	return true;
};
const addPopupShortcuts = () => {
	if (document.onkeypress !== popupHandleKeypress) {
		document.oldPopupOnkeypress = document.onkeypress;
	}
	document.onkeypress = popupHandleKeypress;
};
const rmPopupShortcuts = () => {
	lastPopupLinkSelected = null;
	if (document.oldPopupOnkeypress && document.oldPopupOnkeypress === popupHandleKeypress) {
		// panic
		document.onkeypress = null; // () => {};
		return;
	}
	document.onkeypress = document.oldPopupOnkeypress ?? null;
};

export {addPopupShortcuts, popupHandleKeypress, rmPopupShortcuts};
