// 图片缩略图预览（原 images.js）：把结果写入 PopupUIState，由 Vue 组件渲染。
import {type Title, isValidImageName} from './titles';
import {anyChild, getJsObj, upcaseFirst} from './tools';
import {completedNavpopTask, pendingNavpopTask} from './actions';
import type {Dow} from './types';
import type {Navpopup} from './navpopup';
import type {PopupImageState} from './popupState';
import {getPageWithCaching} from './getpage';
import {getValueOf} from './options';
import {pg} from './pg';
import {popupString} from './strings';

interface ImageInfo {
	descriptionurl?: string;
	mime?: string;
	thumburl?: string;
	url?: string;
}

const loadImage = (image: Title, navpop: Navpopup): boolean | undefined => {
	if (typeof image.stripNamespace !== 'function') {
		void mw.notify('loadImages bad', {tag: 'popups', type: 'error'});
	}
	// API call to retrieve image info.
	if (!getValueOf('popupImages')) {
		return;
	}
	if (!isValidImageName(image.toString())) {
		return false;
	}
	const art = image.urlString();
	let url = `${pg.wiki.apiwikibase}?format=json&formatversion=2&action=query`;
	url += `&prop=imageinfo&iiprop=url|mime&iiurlwidth=${getValueOf('popupImageSizeLarge')}`;
	url += `&titles=${art}`;
	pendingNavpopTask(navpop);
	const callback = (d: Dow) => {
		completedNavpopTask(navpop);
		popupsInsertImage(navpop, d);
	};
	const go = () => {
		getPageWithCaching(url, callback, navpop);
		return true;
	};
	if (navpop.visible || !getValueOf('popupLazyDownloads')) {
		go();
	} else {
		navpop.addHook(go, 'unhide', 'after', 'DOWNLOAD_IMAGE_QUERY_DATA');
	}
	return false;
};
const popupsInsertImage = (navpop: Navpopup, download: Dow): null | undefined => {
	log('popupsInsertImage');
	let imageinfo: ImageInfo | undefined;
	try {
		const jsObj = getJsObj(download.data!);
		const imagepage = anyChild(jsObj.query.pages);
		if (!imagepage || imagepage.imageinfo === undefined) {
			return;
		}
		[imageinfo] = imagepage.imageinfo as ImageInfo[];
	} catch {
		log('popupsInsertImage failed :(');
		return;
	}
	if (!imageinfo) {
		return;
	}
	let imageUrl = '';
	if (imageinfo.thumburl) {
		imageUrl = imageinfo.thumburl;
	} else if (imageinfo.mime && imageinfo.mime.indexOf('image') === 0 && imageinfo.url) {
		imageUrl = imageinfo.url;
		log('a thumb could not be found, using original image');
	} else {
		log("fullsize imagethumb, but not sure if it's an image");
	}
	if (!imageUrl) {
		return null;
	}
	const state: PopupImageState = {
		url: imageUrl,
		width: Number(getValueOf('popupImageSize')),
	};
	// Determine the action of the surrounding imagelink.
	const thumbAction = getValueOf('popupThumbAction');
	const isCurrentPageImage = navpop.article.namespaceId() === pg.nsImageId;
	state.title = navpop.article.toString();
	if (thumbAction === 'imagepage' && !isCurrentPageImage) {
		if (imageinfo.descriptionurl) {
			state.href = imageinfo.descriptionurl;
		}
	} else {
		switch (thumbAction) {
			case 'imagepage':
			case 'sizetoggle':
				state.togglable = true;
				state.title = popupString('Toggle image size');
				break;
			case 'linkfull':
				if (imageinfo.url) {
					state.href = imageinfo.url;
				}
				state.title = popupString('Open full-size image');
				break;
			default:
				break;
		}
	}
	navpop.ui.image = state;
	return null;
};
const getValidImageFromWikiText = (wikiText: string) => {
	// nb in pg.re.image we're interested in the second bracketed expression
	// this may change if the regex changes :-(
	// let match=pg.re.image.exec(wikiText);
	let matched: string | undefined;
	let match;
	// strip html comments, used by evil bots :-(
	const t = removeMatchesUnless(wikiText, /(<!--[\S\s]*?-->)/, 1, /^<!--[^[]*popup/i);
	while ((match = pg.re.image.exec(t)) !== null) {
		// now find a sane image name - exclude templates by seeking {
		// 无有效名时 matched 保持 undefined，与原版走到 return null 一致
		const m = match[2] || match[6];
		if (m && isValidImageName(m)) {
			matched = m;
			break;
		}
	}
	pg.re.image.lastIndex = 0;
	if (!matched) {
		return null;
	}
	return `${mw.config.get('wgFormattedNamespaces')[pg.nsImageId!]}:${upcaseFirst(matched)}`;
};
const removeMatchesUnless = (str: string, re1: RegExp, parencount: number, re2: RegExp) => {
	const split = str.split(re1);
	const c = parencount + 1;
	for (let i = 0; i < split.length; ++i) {
		if (i % c === 0 || re2.test(split[i]!)) {
			continue;
		}
		split[i] = '';
	}
	return split.join('');
};

export {getValidImageFromWikiText, loadImage, popupsInsertImage, removeMatchesUnless};
