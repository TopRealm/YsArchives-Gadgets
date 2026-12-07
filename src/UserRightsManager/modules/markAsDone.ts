import * as OPTIONS from '../options.json';
import {api} from './api';
import {getHeadingEditSection} from 'ext.gadget.Util';
const tagLine = OPTIONS.userRightsManagerSummary;

const queryRevisions = async (titles: string | string[], rvsection: string) => {
	const params: ApiQueryRevisionsParams = {
		titles,
		rvsection,
		action: 'query',
		format: 'json',
		formatversion: '2',
		prop: 'revisions',
		curtimestamp: true,
		rvprop: ['content', 'timestamp'],
		rvslots: 'main',
	};

	return await api.get(params);
};

const markAsDone = ({userName, index, closingRemarks}: {userName: string; index: string; closingRemarks: string}) => {
	const {wgPageName, wgUserName} = mw.config.get();
	const sectionNode = document.getElementById(
		`User:${userName.replace(/"/g, '.22').replace(/ /g, '_')}${index ?? ''}`
	);
	if (!sectionNode) {
		throw new Error('markAsDone: unable to locate the section heading');
	}

	// Works with all heading markups: the `.mw-editsection` block sits inside the
	// heading element itself (legacy output) or next to it within its `.mw-heading`
	// wrapper / Parsoid `<section>` container (MediaWiki ≥1.42 / Parsoid output)
	const sectionEditLink = getHeadingEditSection(sectionNode)?.querySelector<HTMLAnchorElement>(
		'a:not(.mw-editsection-visualeditor)[href*="section="]'
	);
	const sectionNumber = sectionEditLink?.href.match(/section=(\d+)/)?.[1];
	if (!sectionNumber) {
		throw new Error('markAsDone: unable to locate the section edit link');
	}

	let basetimestamp: string;
	let curtimestamp: string;
	let content: string;
	let revision;

	return queryRevisions(wgPageName, sectionNumber)
		.then((data) => {
			if (!data['query'] || !data['query'].pages) {
				return $.Deferred().reject('unknown');
			}

			const {pages} = data['query'] as {
				pages: {
					invalid?: boolean;
					missing?: boolean;
					revisions: {
						timestamp: string;
						slots: {
							main: {
								content: string;
							};
						};
					}[];
				}[];
			};
			const [page] = pages;

			if (!page || page.invalid) {
				return $.Deferred().reject('invalidtitle');
			}

			if (page.missing) {
				return $.Deferred().reject('nocreate-missing');
			}

			[revision] = page.revisions;
			if (revision) {
				({
					slots: {
						main: {content},
					},
					timestamp: basetimestamp,
				} = revision);
			}
			curtimestamp = data['curtimestamp'] as string;
			return $.Deferred().resolve();
		})
		.then(() => {
			content = content.trim();
			content = content.replace(/(:\s*{{Status)(\|.*?)?}}/i, '$1|+}}');
			content += closingRemarks;

			const editParams: ApiEditPageParams = {
				action: 'edit',
				format: 'json',
				formatversion: '2',
				title: wgPageName,
				section: sectionNumber,
				text: content,
				summary: `/* User:${userName} */ 完成${tagLine}`,
				basetimestamp,
				starttimestamp: curtimestamp,
				nocreate: true,
			};
			if (wgUserName) {
				editParams.assert = 'user';
			}

			return api.postWithEditToken(editParams);
		});
};

export {markAsDone};
