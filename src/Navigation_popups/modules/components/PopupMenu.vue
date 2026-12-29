<script setup lang="ts">
import {CdxButton, CdxIcon} from '@wikimedia/codex';
import {cdxIconCheck, cdxIconExpand, cdxIconSettings} from '@wikimedia/codex-icons';
import {computed, nextTick, ref, watch} from 'vue';
import {preferences, togglePreference} from '../preferences';
import type {NavMenuNode} from '../popupState';
import PopupLink from './PopupLink.vue';
import {menuIcons} from '../icons';
import {popupString} from '../strings';

const props = defineProps<{menu: NavMenuNode}>();
const settings = computed(() => props.menu.title === popupString('popupsMenu'));
const label = computed(() => (settings.value ? popupString('popupSettings') : props.menu.title));
const options = [
	{key: 'compact', label: popupString('compactLayout')},
	{key: 'statistics', label: popupString('showStatistics')},
] as const;
const root = ref<HTMLElement>();
const list = ref<HTMLElement>();
const open = ref(false);
let locked = false;
const close = (): void => {
	open.value = false;
	locked = false;
};
const onEnter = (): void => {
	const active = root.value?.closest('.navpopup')?.querySelector('.popup-menu-trigger[aria-expanded="true"]');
	if (!active) {
		open.value = true;
	}
};
const place = (): void => {
	if (!root.value || !list.value || !open.value) {
		return;
	}
	const rect = root.value.getBoundingClientRect();
	const {clientWidth, clientHeight} = document.documentElement;
	const below = clientHeight - rect.bottom;
	const above = below < list.value.scrollHeight + 10 && rect.top > below;
	const {style} = list.value;
	style.maxHeight = `${Math.max(0, (above ? rect.top : below) - 8)}px`;
	style.top = `${above ? rect.top - list.value.offsetHeight : rect.bottom}px`;
	style.left = `${Math.max(8, Math.min(rect.right - list.value.offsetWidth, clientWidth - list.value.offsetWidth - 8))}px`;
};
const dismiss = (event: KeyboardEvent): void => {
	if (event.key === 'Escape') {
		close();
	}
};
const outside = (event: Event): void => {
	if (event.target instanceof Node && !root.value?.contains(event.target)) {
		close();
	}
};
watch(
	open,
	(value, _, cleanup) => {
		if (!value) {
			return;
		}
		place();
		const popup = root.value?.closest('.navpopup');
		popup?.addEventListener('popup-hide', close);
		document.addEventListener('keydown', dismiss);
		document.addEventListener('pointerdown', outside, true);
		document.addEventListener('focusin', outside, true);
		window.addEventListener('resize', place);
		window.addEventListener('scroll', place, true);
		const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(place);
		if (popup) {
			observer?.observe(popup);
		}
		cleanup(() => {
			popup?.removeEventListener('popup-hide', close);
			document.removeEventListener('keydown', dismiss);
			document.removeEventListener('pointerdown', outside, true);
			document.removeEventListener('focusin', outside, true);
			window.removeEventListener('resize', place);
			window.removeEventListener('scroll', place, true);
			observer?.disconnect();
		});
	},
	{flush: 'post'}
);
const focusItem = async (key: string): Promise<void> => {
	locked = true;
	open.value = true;
	await nextTick();
	const items = [...(list.value?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? [])];
	const index = items.findIndex((item) => item === document.activeElement);
	const last = items.length - 1;
	if (key === 'Home' || (index < 0 && key === 'ArrowDown')) {
		items[0]?.focus();
	} else if (key === 'End' || (index < 0 && key === 'ArrowUp')) {
		items[last]?.focus();
	} else {
		items[(index + items.length + (key === 'ArrowDown' ? 1 : -1)) % items.length]?.focus();
	}
};
const toggle = (): void => {
	if (locked) {
		close();
		return;
	}
	locked = true;
	open.value = true;
	if (root.value?.querySelector('button:focus-visible')) {
		void focusItem('Home');
	}
};
const onKeydown = (event: KeyboardEvent): void => {
	if (event.key === 'Escape' && open.value) {
		event.stopPropagation();
		event.preventDefault();
		close();
		root.value?.querySelector('button')?.focus();
	} else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
		event.preventDefault();
		void focusItem(event.key);
	}
};
const onSelect = (event: MouseEvent): void => {
	if (event.target instanceof Element && event.target.closest('a')) {
		close();
	}
};
</script>

<template>
	<span
		ref="root"
		class="popup-menu-wrapper"
		@mouseenter="onEnter"
		@mouseleave="!locked && close()"
		@keydown="onKeydown"
	>
		<CdxButton
			class="popup-menu-trigger"
			weight="quiet"
			size="small"
			:aria-label="label"
			:title="settings ? label : undefined"
			:aria-expanded="open"
			aria-haspopup="menu"
			@click="toggle"
		>
			<CdxIcon v-if="settings" :icon="cdxIconSettings" size="small" />
			<template v-else>{{ label }}<CdxIcon :icon="cdxIconExpand" size="x-small" /></template>
		</CdxButton>
		<ul v-show="open" ref="list" class="popup-menu" role="menu" :aria-label="label" @click.capture="onSelect">
			<template v-if="settings">
				<li v-for="option in options" :key="option.key" role="none">
					<button
						type="button"
						role="menuitemcheckbox"
						:aria-checked="preferences[option.key]"
						@click="togglePreference(option.key)"
					>
						{{ option.label }}<CdxIcon v-if="preferences[option.key]" :icon="cdxIconCheck" size="small" />
					</button>
				</li>
				<li role="separator"></li>
			</template>
			<template v-for="(item, index) in menu.items" :key="index">
				<li v-if="item.type === 'hr'" role="separator"></li>
				<li v-else role="none" class="popup-menu__row">
					<template v-for="(node, i) in item.nodes" :key="i">
						<PopupLink v-if="node.type === 'link'" :link="node.link" menu-item>
							<CdxIcon
								v-if="menuIcons[node.link.wrapperClass ?? '']"
								:icon="menuIcons[node.link.wrapperClass ?? '']!"
								size="small"
							/>
						</PopupLink>
						<span v-else-if="node.type === 'text'" aria-hidden="true">{{ node.text }}</span>
					</template>
				</li>
			</template>
		</ul>
	</span>
</template>

<style scoped lang="less">
.popup-menu-wrapper {
	display: inline-flex;
	vertical-align: middle;
}
.popup-menu-trigger {
	font-size: 14px;
	&[aria-expanded='true'] {
		background: var(--background-color-interactive, #eaecf0);
	}
}
.popup-menu {
	position: fixed;
	z-index: 2;
	overflow: auto;
	box-sizing: border-box;
	width: max-content;
	min-width: min(180px, 95vw);
	max-width: calc(100vw - 16px);
	padding: 4px;
	border: 1px solid var(--border-color-subtle, #dadde3);
	border-radius: 8px;
	margin: 0;
	background: var(--background-color-base, #fff);
	box-shadow: var(--box-shadow-medium, 0 4px 12px #0002);
	font-size: 14px;
	line-height: 1.4;
	list-style: none;
	overscroll-behavior: contain;
	li {
		margin: 0;
	}
	[role='separator'] {
		height: 1px;
		margin: 4px 6px;
		background: var(--border-color-subtle, #dadde3);
	}
	button,
	:deep(.popup-link) {
		display: flex;
		box-sizing: border-box;
		width: 100%;
		align-items: center;
		padding: 7px 10px;
		border: 0;
		border-radius: 4px;
		background: none;
		color: var(--color-base, #202122);
		cursor: pointer;
		font: inherit;
		gap: 8px;
		text-align: start;
		&:hover,
		&:focus-visible {
			background: var(--background-color-interactive, #eaecf0);
			text-decoration: none;
		}
	}
	button {
		justify-content: space-between;
	}
	:deep(.popup_delete a),
	:deep(.popup_block a) {
		color: var(--color-destructive, #b32424);
	}
}
.popup-menu__row {
	display: flex;
	align-items: center;
	color: var(--border-color-base, #a2a9b1);
	:deep(.popup-link-wrapper) {
		flex: 1 1 auto;
	}
}
</style>
