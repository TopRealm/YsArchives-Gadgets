<script lang="ts">
import type {PreviewBlock, UserInfoEntry} from '../popupState';
import {type PropType, type VNodeChild, defineComponent, h} from 'vue';
import PopupDiff from './PopupDiff.vue';
import PopupHistoryTable from './PopupHistoryTable.vue';
import PopupHtml from './PopupHtml.vue';
import PopupLink from './PopupLink.vue';

const renderEntry = (entryText: UserInfoEntry): VNodeChild => {
	let content: VNodeChild = entryText.text;
	if (entryText.italic) {
		content = h('i', content);
	}
	if (entryText.bold) {
		content = h('b', content);
	}
	return content;
};

const renderBlock = (block: PreviewBlock, key: number): VNodeChild[] => {
	const nodes: VNodeChild[] = [];
	if (block.hrBefore) {
		nodes.push(h('hr', {key: `hr-${key}`}));
	}
	switch (block.kind) {
		case 'html':
			nodes.push(h(PopupHtml, {key, htmlContent: block.htmlContent}));
			break;
		case 'text':
			nodes.push(h('div', {key, class: 'popup-text'}, block.text));
			break;
		case 'links': {
			const items = block.links.map((link, index) => h('li', {key: index}, [h(PopupLink, {link})]));
			nodes.push(
				h('div', {key, class: 'popup-links-block'}, [
					h('h2', {class: 'popup-links-heading'}, [
						block.heading,
						h('span', {class: 'popup-links-count'}, String(items.length)),
						block.suffix ? h('span', {class: 'popup-links-more'}, block.suffix) : null,
					]),
					h('ul', {class: 'popup-links-grid'}, items),
				])
			);
			break;
		}
		case 'history':
			nodes.push(h(PopupHistoryTable, {key, rows: block.rows}));
			break;
		case 'userinfo': {
			const tags: VNodeChild[] = [];
			const stats: VNodeChild[] = [];
			for (const entry of block.entries) {
				if (entry.label) {
					stats.push(h('div', [h('dt', entry.label), h('dd', [renderEntry(entry)])]));
				} else {
					tags.push(h('span', {class: {'popup-user-warning': entry.bold}}, [renderEntry(entry)]));
				}
			}
			nodes.push(
				h('div', {key, class: 'popup-userinfo'}, [
					tags.length ? h('div', {class: 'popup-user-tags'}, tags) : null,
					stats.length ? h('dl', {class: 'popup-user-stats'}, stats) : null,
				])
			);
			break;
		}
		case 'diff':
			nodes.push(h(PopupDiff, {key, block}));
			break;
		case 'alt':
			nodes.push(h('div', {key, class: 'popup-alt'}, [h('b', block.label), ' ', block.text]));
			break;
		case 'shared':
			nodes.push(h('div', {key, class: 'popup-shared'}, [block.label, ': ', h(PopupLink, {link: block.link})]));
			break;
	}
	return nodes;
};

export default defineComponent({
	name: 'PopupPreview',
	props: {
		blocks: {type: Array as PropType<PreviewBlock[] | null | undefined>, default: null},
	},
	setup(props) {
		return () => {
			if (!props.blocks || props.blocks.length === 0) {
				return null;
			}
			const children: VNodeChild[] = [];
			props.blocks.forEach((block, index) => {
				children.push(...renderBlock(block, index));
			});
			return h('div', {class: 'popupPreview'}, children);
		};
	},
});
</script>

<style scoped lang="less">
.popupPreview {
	word-wrap: break-word;

	:deep(a.extiw) {
		padding: 0;
		background: none;
	}

	:deep(a.extiw),
	:deep(.external) {
		color: var(--color-progressive, #36c);
	}

	:deep(.plainlinks a) {
		padding: 0 !important;
		background: none !important;
	}
}

.popup-links-block,
.popup-userinfo {
	display: grid;
	gap: 0.5em;
	margin-block: 0.5em;
	color: var(--color-base, #202122);
	overflow-wrap: anywhere;
}

.popup-links-heading,
.popup-user-tags,
.popup-user-stats {
	display: flex;
	flex-wrap: wrap;
	align-items: baseline;
	gap: 0.35em;
	margin: 0;
}

.popup-links-heading {
	padding: 0;
	border: 0;
	color: inherit;
	font: inherit;
	font-weight: 600;
}

.popup-links-count,
.popup-user-tags > span {
	padding: 0.1em 0.55em;
	border-radius: 0.35em;
	background-color: var(--background-color-neutral-subtle, #f8f9fa);
	font-size: 0.94em;
}

.popup-user-tags > .popup-user-warning {
	background-color: var(--background-color-destructive-subtle, #ffe9e5);
	color: var(--color-destructive, #bf3c2c);
}

.popup-links-more,
.popup-text,
.popup-user-stats dt {
	color: var(--color-subtle, #54595d);
	font-weight: normal;
}

.popup-links-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(11em, 100%), 1fr));
	gap: 0.3em 1em;
	margin: 0;
	padding: 0;
	list-style: none;

	li {
		min-width: 0;
		margin: 0;
	}
}

.popup-user-stats {
	gap: 0.4em 0.8em;

	> div {
		flex: 1 1 auto;
	}

	dd {
		margin: 0;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
	}
}
</style>
