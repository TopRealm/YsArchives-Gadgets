import {checkElementExist} from './checkElementExist';
import {unwrapSections} from 'ext.gadget.Util';

// 将解析后的wikitext加入页面中
const addParsedWikitext = (parsedWikitext: string | HTMLElement): void => {
	const $body: JQuery<HTMLBodyElement> = $('body');
	// Parsoid 会将内容块包裹在 <section> 标签中，先剥离，保证预览的结构与样式
	// 与 legacy 解析器输出一致
	const $container: JQuery = $('<div>').html(parsedWikitext);
	unwrapSections($container[0]!);
	const $parsedWikitext: JQuery = $container.contents() as JQuery<HTMLElement>;

	if (checkElementExist('#specialwikitext-preview-loading')) {
		const $element: JQuery = $body.find('#specialwikitext-preview-loading');
		$element.empty().append($parsedWikitext);
		mw.hook('wikipage.content').fire($element);
	} else if (checkElementExist('.diff-currentversion-title')) {
		$body.find('.diff-currentversion-title').append($parsedWikitext);
	} else if (checkElementExist('.previewnote')) {
		$body.find('.previewnote').append($parsedWikitext);
	} else if (checkElementExist('.mw-undelete-revision')) {
		$body.find('.mw-undelete-revision').append($parsedWikitext);
	} else if (checkElementExist('#mw-content-text')) {
		$body.find('#mw-content-text').append($parsedWikitext);
	}

	mw.hook('wikipage.content').fire($parsedWikitext);
};

export {addParsedWikitext};
