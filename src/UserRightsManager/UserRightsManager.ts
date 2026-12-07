import {getBody, getHeadingId, getNearestPrecedingHeading} from 'ext.gadget.Util';
import {getPagePermissions} from './modules/getPagePermissions';
import {showDialog} from './modules/showDialog';

void getBody().then(($body: JQuery<HTMLBodyElement>): void => {
	const permission = getPagePermissions();
	if (!permission) {
		return;
	}

	$body.find('.perm-assign-permissions a').on('click', function (event) {
		event.preventDefault();

		const $element: JQuery<HTMLAnchorElement> = $(this as HTMLAnchorElement);
		const userName = mw.util.getParamValue('user', $element.attr('href'));
		if (!userName) {
			return;
		}

		// The section heading precedes the request `<dl>`, possibly across `<section>`
		// wrappers in Parsoid output; look it up structurally instead of `prev('h4')`
		const requestList = $element.parents('dl')[0];
		const heading = requestList ? getNearestPrecedingHeading(requestList) : null;
		const sectionId: string = heading ? getHeadingId(heading) : '';
		const index: string =
			sectionId === `User:${userName}` || sectionId === `User:${userName}`.replace(/"/g, '.22').replace(/ /g, '_')
				? ''
				: sectionId
						.replace('User:', '')
						.replace(userName, '')
						.replace(userName.replace(/"/g, '.22').replace(/ /g, '_'), '');

		showDialog({$body, userName, permission, index});
	});
});
