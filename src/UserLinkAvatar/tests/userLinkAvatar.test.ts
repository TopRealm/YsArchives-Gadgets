import {type Element, Window} from 'happy-dom';
import {strict as assert} from 'node:assert';
import {buildSync} from 'esbuild';
import {fileURLToPath} from 'node:url';
import {runInNewContext} from 'node:vm';
import {test} from 'node:test';

const bundle = buildSync({
	entryPoints: [fileURLToPath(new URL('../UserLinkAvatar.ts', import.meta.url))],
	bundle: true,
	loader: {'.less': 'empty'},
	write: false,
}).outputFiles[0]!.text;

const setup = (window: Window, useObserver: boolean) => {
	const {document} = window;
	let fire: (roots: Element[]) => void;
	let intersect: (target: Element, isIntersecting: boolean) => void;
	const pending = new Set<Element>();
	class Observer {
		constructor(callback: (entries: {target: Element; isIntersecting: boolean}[], observer: Observer) => void) {
			intersect = (target, isIntersecting) => callback([{target, isIntersecting}], this);
		}
		observe = pending.add.bind(pending);
		unobserve = pending.delete.bind(pending);
	}
	runInNewContext(bundle, {
		document,
		IntersectionObserver: useObserver ? Observer : undefined,
		mw: {
			config: {get: () => '/w'},
			hook: (name: string) => {
				assert.equal(name, 'wikipage.content');
				return {add: (handler: typeof fire) => (fire = handler)};
			},
		},
	});
	return {fire: fire!, intersect: intersect!, pending};
};

test('近期更改仅在链接接近视口时插入头像，刷新只处理新增内容', (t) => {
	const window = new Window();
	t.after(() => window.happyDOM.close());
	const {body} = window.document;
	body.innerHTML = '<a class="mw-userlink">甲 + B&amp;C</a>'.repeat(500);
	const {fire, intersect, pending} = setup(window, true);
	fire([body]);
	const link = body.querySelector('a')!;
	intersect(link, false);
	assert.equal(body.querySelectorAll('img').length, 0);
	intersect(link, true);
	fire([body]);
	assert.equal(pending.size, 499);
	assert.equal(body.querySelectorAll('img').length, 1);
	assert.equal(
		link.querySelector('img')!.getAttribute('src'),
		'/w/extensions/MW-Avatar-Next/avatar.php?user=%E7%94%B2%20%2B%20B%26C&res=64'
	);

	const next = window.document.createElement('a');
	next.className = 'mw-userlink';
	next.textContent = link.textContent;
	body.append(next, next.cloneNode(true));
	fire([next]);
	assert.equal(pending.size, 500);
	intersect(next, true);
	assert.equal(next.querySelector('img')!.src, link.querySelector('img')!.src);
});

test('无 IntersectionObserver 时保留原生懒加载，重复触发或复制链接不叠加头像', (t) => {
	const window = new Window();
	t.after(() => window.happyDOM.close());
	const {body} = window.document;
	body.innerHTML = '<a class="mw-userlink">Alice</a><a class="mw-userlink"></a>';
	const {fire} = setup(window, false);
	fire([body]);
	body.append(body.querySelector('a')!.cloneNode(true));
	fire([body]);
	assert.equal(body.querySelectorAll('img').length, 2);
	assert.equal(body.querySelector('img')!.loading, 'lazy');
});
