import './loadEasyArchive.less';
import * as OPTIONS from '../options.json';
import {createApp, reactive} from 'vue';
import {getHeadingEditSection, getHeadingId} from 'ext.gadget.Util';
import {getSettings, ifArcLocNotAllowed, isInBlacklist, isNotAllowed, isNotSupported} from './util/getSettings';
import App from './App.vue';
import {createFooterRoot} from './util/createFooterRoot';
import {getMessage} from './i18n';
import {getSections} from './util/getSection';
import {toastify} from 'ext.gadget.Toastify';

const decodeAnchor = (anchor: string): string => {
	try {
		return decodeURIComponent(anchor);
	} catch {
		return anchor;
	}
};

const loadEasyArchive = (): void => {
	if (isNotSupported()) {
		return;
	}

	const mountPoint = document.querySelector<HTMLElement>(OPTIONS.mountPointSelector);
	if (!mountPoint) {
		return;
	}

	let noticeType: FooterNoticeType;
	let arcLoc = '';
	let settings: ReturnType<typeof getSettings> = null;

	if (isInBlacklist()) {
		noticeType = 'blacklist';
	} else if (isNotAllowed()) {
		noticeType = 'notAllowed';
	} else {
		settings = getSettings();
		if (!settings?.arcLoc) {
			noticeType = 'noArcLoc';
		} else if (ifArcLocNotAllowed(settings.arcLoc)) {
			noticeType = 'arcLocNotAllowed';
			arcLoc = settings.arcLoc;
		} else {
			noticeType = 'enabled';
			arcLoc = settings.arcLoc;
		}
	}

	const sectionLinks = reactive<SectionLink[]>([]);
	const app = createApp(App, {
		noticeType,
		arcLoc,
		sectionLinks,
	});
	app.mount(createFooterRoot(mountPoint));

	if (noticeType !== 'enabled' || !settings) {
		return;
	}

	const {wgPageName} = mw.config.get();
	const {arcLevel, secArc, secDel} = settings;
	void getSections(wgPageName)
		.then((sections) => {
			// The section anchor may live on the heading itself (Parsoid) or on the inner
			// `.mw-headline` span (legacy parser). Compare decoded forms so percent-encoded
			// API anchors still match Unicode DOM ids and vice versa.
			const headingsByAnchor = new Map<string, HTMLElement>();
			for (const heading of document.querySelectorAll<HTMLElement>(`h${arcLevel}`)) {
				const id = getHeadingId(heading);
				if (id) {
					headingsByAnchor.set(decodeAnchor(id), heading);
				}
			}

			for (const section of sections) {
				if (section.level !== arcLevel) {
					continue;
				}

				const headline = headingsByAnchor.get(decodeAnchor(section.anchor));
				const editSection = headline ? getHeadingEditSection(headline) : null;
				if (!editSection) {
					continue;
				}

				sectionLinks.push({
					target: editSection,
					indexNo: section.index,
					anchor: section.anchor,
					archiveTo: arcLoc,
					canArchive: secArc === '1',
					canDelete: secDel === '1',
				});
			}
		})
		.catch((error: unknown) => {
			console.error('EasyArchive failed to load sections', error);
			toastify({text: getMessage('Easy Archive operation failed'), close: true}, 'error');
		});
};

export {loadEasyArchive};
