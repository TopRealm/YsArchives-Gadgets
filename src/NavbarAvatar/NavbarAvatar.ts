import './NavbarAvatar.less';
import {getAvatarUrl} from '../ShowAvatar/modules/getAvatarUrl';

const username = mw.user.getName();
const imgsrc = username ? getAvatarUrl(username) : 'https://image.youshou.wiki/avatars/default/default.gif';
const $body: JQuery<HTMLBodyElement> = $('body');
$body.find('.citizen-ui-icon.mw-ui-icon-userAvatar.mw-ui-icon-wikimedia-userAvatar').css({
	background: `url("${imgsrc}") center / 100% no-repeat`,
});
