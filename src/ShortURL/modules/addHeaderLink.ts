import {addEventListenerWithRemover} from 'ext.gadget.Util';
import {copyText} from './copyText';
import {getMessage} from './i18n';
import {getShortDomains} from './util/getShortDomains';
import {tippy} from 'ext.gadget.Tippy';

const {wgUserName} = mw.config.get();
const domains = getShortDomains();

let headerLinkEventListener: ReturnType<typeof addEventListenerWithRemover> = {
	remove: (): void => {},
};

const addHeaderLink = (link: string, permaLink: string): void => {
	let headerLink: HTMLAnchorElement | null = document.querySelector('#mw-indicator-shortURL a');
	if (!headerLink) {
		headerLink = document.createElement('a');
		headerLink.href = '#';
		headerLink.setAttribute(
			'aria-label',
			wgUserName ? getMessage('Short URL') : getMessage('Share URL for the page')
		);
		const icon = document.createElement('span');
		// The following classes are used here:
		// * see ShortURL-pagestyles
		// * for more information
		icon.className = 'gadget-short-link__icon';
		icon.textContent = wgUserName ? getMessage('Short URL') : getMessage('Share URL for the page');
		headerLink.append(icon);

		tippy(headerLink, {
			arrow: true,
			content: wgUserName ? getMessage('Short URL') : getMessage('Share URL for the page'),
			placement: 'bottom',
		});

		const headerElement = document.createElement('div');
		headerElement.className = 'mw-indicator';
		headerElement.id = 'mw-indicator-shortURL';
		headerElement.append(headerLink);
		document.querySelector('.mw-indicators')?.prepend(headerElement);
	}

	const fullLink: string = wgUserName ? `https://${domains[0]}${link}` : `https://${location.host}${permaLink}`;

	const headerLinkClickListener = (event: MouseEvent): void => {
		event.preventDefault();
		void copyText(fullLink);
	};

	headerLinkEventListener.remove();
	headerLinkEventListener = addEventListenerWithRemover({
		target: headerLink,
		type: 'click',
		listener: headerLinkClickListener,
	});
};

export {addHeaderLink};
