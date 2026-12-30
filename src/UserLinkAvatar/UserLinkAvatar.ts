import './UserLinkAvatar.less';
import {getAvatarUrl} from '../ShowAvatar/modules/getAvatarUrl';

const processed = new WeakSet<Element>();
const avatarUrls = new Map<string, string>();

const insertAvatar = (link: Element): void => {
	const userName = link.textContent?.trim();
	if (!userName || link.querySelector('img.userlink-avatar')) {
		return;
	}

	let url = avatarUrls.get(userName);
	if (!url) {
		url = getAvatarUrl(userName);
		// Bound the cache on long-running RecentChanges feeds.
		if (avatarUrls.size >= 500) {
			avatarUrls.clear();
		}
		avatarUrls.set(userName, url);
	}

	const img = document.createElement('img');
	img.className = 'userlink-avatar';
	img.loading = 'lazy';
	img.src = url;
	img.alt = `用户${userName}的头像`;
	link.prepend(img);
};

const onIntersection: IntersectionObserverCallback = (entries, observer) => {
	for (const {target, isIntersecting} of entries) {
		if (!target.isConnected) {
			observer.unobserve(target);
			processed.delete(target);
		} else if (isIntersecting) {
			observer.unobserve(target);
			insertAvatar(target);
		}
	}
};

const observer =
	typeof IntersectionObserver === 'undefined'
		? null
		: new IntersectionObserver(onIntersection, {rootMargin: '200px 0px'});

const queueAvatar = (link: Element): void => {
	if (processed.has(link)) {
		return;
	}
	processed.add(link);
	if (observer) {
		observer.observe(link);
	} else {
		insertAvatar(link);
	}
};

let initialized = false;
mw.hook('wikipage.content').add(($content): void => {
	// Include links outside #mw-content-text only on the initial pass.
	const roots = initialized ? $content : [document.body];
	initialized = true;
	for (const root of roots) {
		if (root.matches('.mw-userlink')) {
			queueAvatar(root);
		}
		root.querySelectorAll('.mw-userlink').forEach(queueAvatar);
	}
});
