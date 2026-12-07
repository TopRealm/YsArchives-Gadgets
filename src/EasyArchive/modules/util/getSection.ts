import {api} from './api';

type Section = {
	level: string;
	index: string;
	anchor: string;
};

type TocDataSection = {
	hLevel?: number;
	index?: string;
	anchor?: string;
};

// `prop=tocdata` was backported to 1.43.6, but is absent from earlier 1.43.x
// releases. Start with tocdata, then fall back to the deprecated prop=sections
// once, so both old 1.43 and 1.47 work without a version check.
let tocDataUnsupported = false;

const normalizeSection = (section: {level?: string | number; index?: string; anchor?: string}): Section => ({
	level: String(section.level ?? ''),
	index: String(section.index ?? ''),
	anchor: section.anchor ?? '',
});

const getSections = async (title: string): Promise<Section[]> => {
	if (!tocDataUnsupported) {
		try {
			const params: ApiParseParams = {
				action: 'parse',
				format: 'json',
				formatversion: '2',
				page: title,
				prop: 'tocdata',
			};
			const {parse} = await api.get(params);
			const tocData = (parse as {tocdata?: {sections?: TocDataSection[]}}).tocdata;
			if (tocData) {
				return (tocData.sections ?? [])
					.map((section) =>
						normalizeSection({
							level: section.hLevel ?? '',
							index: section.index ?? '',
							anchor: section.anchor ?? '',
						})
					)
					.filter((section) => !section.index.startsWith('T-'));
			}
		} catch {
			// Older 1.43.x does not know prop=tocdata; fall back to prop=sections.
		}
		tocDataUnsupported = true;
	}

	const params: ApiParseParams = {
		action: 'parse',
		format: 'json',
		formatversion: '2',
		page: title,
		prop: 'sections',
	};

	const {parse} = await api.get(params);
	const {sections} = parse as {
		sections: {
			level: string;
			index: string;
			anchor: string;
		}[];
	};

	const sectionsToArchive: Section[] = [];

	for (const section of sections) {
		const {level, index, anchor} = section;

		if (index.startsWith('T-')) {
			continue;
		}

		sectionsToArchive[sectionsToArchive.length] = {
			level,
			index,
			anchor,
		};
	}

	return sectionsToArchive;
};

const getSectionContent = async ({title, section}: {title: string; section: string}): Promise<string | null> => {
	const params: ApiQueryRevisionsParams = {
		action: 'query',
		prop: 'revisions',
		rvprop: 'content',
		format: 'json',
		formatversion: '2',
		titles: title,
		rvsection: section,
		rvslots: 'main',
	};

	const response = await api.get(params);

	return (response['query'].pages[0]?.revisions?.[0].slots.main.content as string) ?? null;
};

export {getSections, getSectionContent};
