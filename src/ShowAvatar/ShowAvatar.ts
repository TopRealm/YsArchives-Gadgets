import './ShowAvatar.less';
import {getAvatarUrl} from './modules/getAvatarUrl';

const {wgNamespaceNumber, wgTitle} = mw.config.get();

if (wgNamespaceNumber === 2 && !wgTitle.includes('/')) {
	const $body: JQuery<HTMLBodyElement> = $('body');
	const header = $body.find(
		'#citizen-page-header .citizen-page-header-inner .citizen-page-heading .firstHeading-container'
	);
	header.prepend(
		$('<a/>')
			.attr({
				href: mw.util.getUrl('Special:ViewAvatar', {user: wgTitle}),
				title: '查看头像',
			})
			.prepend(
				$('<img/>')
					.attr({
						src: getAvatarUrl(wgTitle),
						id: 'user-rootpage-avatar',
					})
					.css({
						width: '2.2em',
						height: '2.2em',
					})
			)
	);
}
