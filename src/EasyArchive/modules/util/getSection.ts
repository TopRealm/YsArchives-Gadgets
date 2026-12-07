import {api} from './api';

type Section = {
	level: string;
	index: string;
	anchor: string;
};

interface TocDataSection {
	hLevel?: number;
	index?: string;
	anchor?: string;
}

// `prop=tocdata` replaced the deprecated `prop=sections` in MediaWiki 1.44 and was
// backported to 1.43.7+. Ask for tocdata first and fall back to `prop=sections` once,
// so that older 1.43.x and newer releases both work without a version check.
let tocDataUnsupported = false;

interface RawSection {
	level?: string | number | undefined;
	index?: string | undefined;
	anchor?: string | undefined;
}

const normalizeSection = ({level = '', index = '', anchor = ''}: RawSection): Section => ({
	level: String(level),
	index,
	anchor,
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
			const {tocdata: tocData} = parse as {tocdata?: {sections?: TocDataSection[]}};

			if (tocData) {
				return (tocData.sections ?? [])
					.map(({hLevel, index, anchor}) => normalizeSection({level: hLevel, index, anchor}))
					.filter(({index}) => !index.startsWith('T-'));
			}
		} catch {
			// MediaWiki <1.43.7 does not support `prop=tocdata`.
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

	const sectionsToArchive = [];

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
