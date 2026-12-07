import './FloatTOC.less';
import {floatTOC} from './modules/core';
import {getBody} from 'ext.gadget.Util';

/**
 * FloatTOC is enabled only on the legacy Vector skin (see definition.json),
 * where the in-content `#toc` exists. Vector 2022, Citizen, and Gongbi use
 * their own TOC containers; SmoothTOC covers `#p-toc` / `.sidebar-toc-link`.
 */
void getBody().then(($body: JQuery<HTMLBodyElement>): void => {
	const $originToc: JQuery = $body.find('#toc');
	if (!$originToc.length) {
		return;
	}

	floatTOC($originToc);
});
