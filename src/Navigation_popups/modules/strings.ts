// 文案查询与格式化（原 strings.js）：翻译表集中在 string.ts。
import {message} from './string';
import {simplePrintf} from './tools';

const popupString = (str: string): string => {
	return message[str] || str;
};
const tprintf = (str: string, subs?: unknown) => {
	const list = Array.isArray(subs) ? subs : [subs];
	return simplePrintf(popupString(str), list);
};

export {popupString, tprintf};
