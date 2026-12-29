import {type VNodeChild, h} from 'vue';
import type {NavNode} from '../popupState';
import PopupLink from './PopupLink.vue';

const renderNavNode = (node: NavNode, key: number): VNodeChild => {
	if (node.type === 'link') {
		return node.bold ? h('b', {key}, h(PopupLink, {link: node.link})) : h(PopupLink, {key, link: node.link});
	}
	if (node.type === 'text') {
		return node.bold ? h('b', {key}, node.text) : h('span', {key}, node.text);
	}
	if (node.type === 'break') {
		return h('br', {key});
	}
	if (node.type === 'hr') {
		return h('hr', {key});
	}
	return null;
};

export {renderNavNode};
