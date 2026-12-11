import {findRedirectCallback, forEachTopLevelParagraph, setRedirectTextSuffix} from 'ext.gadget.ToolsRedirect';

const checkRedirect = (): void => {
	const REGEX_PREFIX: RegExp = /[学學]名\s*[:：]?\s*$/;
	const REGEX_COLON: RegExp = /^\s*[:：]?\s*$/;

	findRedirectCallback((_pageName: string, $content: JQuery): string[] => {
		const titles: string[] = [];

		forEachTopLevelParagraph($content, (paragraph: HTMLParagraphElement): void => {
			for (let element = paragraph.firstElementChild; element; element = element.nextElementSibling) {
				if (!element.matches('[lang="la"], i')) {
					continue;
				}

				const {textContent} = element;
				let {previousSibling: previousNode} = element;

				if (previousNode && REGEX_COLON.test(previousNode.textContent ?? '')) {
					previousNode = previousNode.previousSibling;
				}

				if (previousNode && REGEX_PREFIX.test(previousNode.textContent ?? '')) {
					const title: string | undefined = textContent?.trim();
					if (!title) {
						continue;
					}

					titles[titles.length] = title; // Replace Array#push to avoid core-js polyfilling
					setRedirectTextSuffix(title, '{{学名重定向}}');
				}
			}
		});

		return [...new Set(titles)]; // Replace Set with uniqueArray, avoiding core-js polyfilling
	});
};

export {checkRedirect};
