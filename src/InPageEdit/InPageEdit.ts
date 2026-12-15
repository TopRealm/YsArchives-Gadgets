import {getBody} from 'ext.gadget.Util';

void getBody().then(function inPageEditLoader(): void {
	const {wgNamespaceNumber} = mw.config.get();

	// Special pages (namespace -1) are read-only lists: InPageEdit cannot edit them, but injecting it
	// would pull CodeMirror, Codex and Vue (several MB) and decorate every link on the page.
	if (wgNamespaceNumber < 0) {
		return;
	}

	// InPageEdit NEXT
	// Pinned to an upstream commit: the immutable URL is both the version marker and the cache key,
	// so bumping it is the only step needed to pick up a new upstream build.
	document.body.append(
		Object.assign(document.createElement('script'), {
			src: 'https://gitcdn.qiuwen.net.cn/InterfaceAdmin/inpageedit-next/raw/commit/d471b7fb/packages/core/dist/index.js',
			type: 'module',
		})
	);
});
