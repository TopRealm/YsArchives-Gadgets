import {getHeadingEditSection, getHeadingId} from 'ext.gadget.Util';
import {ArchiveAndDeleteSectionLink} from './components/sectionLink';
import {EditConflictNotice} from './components/editConflictNotice';
import React from 'ext.gadget.JSX';
import {getSections} from './util/getSection';
import {refresh} from './util/refreshPage';
import {toastify} from 'ext.gadget.Toastify';

// The section anchor may be percent-encoded by the API while the DOM `id` holds the
// decoded form (or vice versa), so compare decoded anchors on both sides.
const decodeAnchor = (anchor: string): string => {
	try {
		return decodeURIComponent(anchor);
	} catch {
		return anchor;
	}
};

const addLinks = async ({
	arcLevel,
	arcLoc,
	secArc,
	secDel,
}: {
	arcLevel: string;
	arcLoc: string;
	secArc: string;
	secDel: string;
}) => {
	const {wgPageName} = mw.config.get();
	const sectionsToArchive = await getSections(wgPageName);

	const headingsByAnchor = new Map<string, HTMLElement>();
	for (const heading of document.querySelectorAll<HTMLElement>(`h${arcLevel}`)) {
		const anchor = getHeadingId(heading);
		if (anchor) {
			headingsByAnchor.set(decodeAnchor(anchor), heading);
		}
	}

	const sectionIdSpans: Element[] = [];
	let toastifyInstance: ToastifyInstance = {
		hideToast: () => {},
	};

	const messageChannel: BroadcastChannel = new BroadcastChannel(`${wgPageName}_message`);
	const refreshChannel: BroadcastChannel = new BroadcastChannel(`${wgPageName}_refresh`);

	for (const section of sectionsToArchive) {
		if (section.level !== arcLevel) {
			continue;
		}

		const {index: indexNo, anchor} = section;
		const heading = headingsByAnchor.get(decodeAnchor(anchor));
		const editSection = heading ? getHeadingEditSection(heading) : null;
		if (!editSection) {
			continue;
		}

		const sectionIDSpan = (
			<ArchiveAndDeleteSectionLink
				sectionIdSpans={sectionIdSpans}
				messageChannel={messageChannel}
				refreshChannel={refreshChannel}
				indexNo={indexNo}
				anchor={anchor}
				toastifyInstance={toastifyInstance}
				arcLoc={arcLoc}
				secArc={secArc}
				secDel={secDel}
			/>
		);

		editSection.prepend(sectionIDSpan);
		sectionIdSpans[sectionIdSpans.length] = sectionIDSpan;
	}

	messageChannel.addEventListener('message', (event) => {
		for (const span of sectionIdSpans) {
			span.remove();
		}
		toastifyInstance.hideToast();
		toastifyInstance = toastify(
			{
				text: event.data as string,
				close: true,
				duration: 3 * 1000,
			},
			'info'
		);
	});

	refreshChannel.addEventListener('message', () => {
		toastifyInstance.hideToast();
		toastifyInstance = toastify(
			{
				node: (
					<EditConflictNotice
						onClick={() => {
							toastifyInstance.hideToast();
							refresh();
						}}
					/>
				),
				close: true,
				duration: -1,
			},
			'info'
		);
	});
};

export {addLinks};
