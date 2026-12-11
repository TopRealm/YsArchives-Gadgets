/**
 * @name Wikiplus-highlight Wikiplus编辑器的CodeMirror语法高亮扩展
 * @author Bhsd <https://github.com/bhsd-harry>
 * @license GPL-3.0-or-later
 */
import '../styles.less';
import {renderEditor} from './core';

// eslint-disable-next-line @typescript-eslint/no-namespace
declare namespace mediaWiki.libs {
	let wphl: {version?: string; cmVersion?: string; monacoVersion?: string; CDN?: string} | undefined;
}

const $VERSION: string = '3.6.0';

(async () => {
	if (!mw.config.get('wgIsArticle') || mw.config.get('wgAction') !== 'view') {
		return;
	}
	const {libs} = mediaWiki,
		{wphl} = libs;
	if (!wphl?.version) {
		const version = $VERSION;
		libs.wphl = {version, ...wphl}; // 开始加载

		// 路径
		const CM_CDN =
			'https://gitcdn.qiuwen.net.cn/InterfaceAdmin/codemirror-mediawiki/raw/branch/npm/dist/mw.min.js?version=20261130';

		if (typeof CodeMirror6 !== 'function') {
			await $.ajax(CM_CDN, {dataType: 'script', cache: true});
		}
		Object.assign(CodeMirror6!, {
			monacoVersion: wphl?.monacoVersion,
		});

		// 监视 Wikiplus 编辑框
		const observer = new MutationObserver((records) => {
			const selector = '#Wikiplus-Quickedit, #Wikiplus-Setting-Input',
				[added] = $(records.flatMap(({addedNodes}) => [...addedNodes])).find<HTMLTextAreaElement>(selector);
			if (added) {
				void renderEditor(added, added.id === 'Wikiplus-Setting-Input');
			}
			const [removed] = $(records.flatMap(({removedNodes}) => [...removedNodes])).find<HTMLTextAreaElement>(
				selector
			);
			CodeMirror6.instances.get(removed!)?.destroy();
		});
		observer.observe(document.body, {childList: true});
	}
})();
