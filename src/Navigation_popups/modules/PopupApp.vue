<script setup lang="ts">
import {CdxButton, CdxIcon} from '@wikimedia/codex';
import {cdxIconClose, cdxIconPushPin} from '@wikimedia/codex-icons';
import {computed, watch} from 'vue';
import type {Navpopup} from './navpopup';
import PopupLayout from './components/PopupLayout.vue';
import PopupSection from './components/PopupSection.vue';
import {popupString} from './strings';
import {preferences} from './preferences';

const props = defineProps<{popup: Navpopup}>();
const {popup} = props;
const {ui} = popup;
const pinLabel = computed(() => popupString(ui.pinned ? 'unpinPopup' : 'pinPopup'));
const body = computed(() =>
	ui.modern
		? ui.layout.filter(({name}) => name !== 'popupTopLinks' && name !== 'popupData' && name !== 'popupTitle')
		: ui.layout
);
const createUrl = computed(() =>
	ui.missing ? mw.util.getUrl(popup.article.toString(true), {action: 'edit', redlink: '1'}) : ''
);
const close = (): void => {
	const restoreFocus = popup.mainDiv.contains(document.activeElement);
	popup.banish();
	if (restoreFocus) {
		popup.parentAnchor?.focus({preventScroll: true});
	}
};
watch(() => ui.preview, popup.fitViewport, {flush: 'post'});
</script>

<template>
	<div
		class="popup-content"
		:class="{'popup-modern': ui.modern, 'popup-compact': preferences.compact, 'popup-pinned': ui.pinned}"
		@pointerdown="popup.raise()"
		@keydown.esc.stop="close"
	>
		<header v-if="ui.modern" class="popup-header">
			<PopupSection name="popupTopLinks" :popup="popup" />
			<CdxButton
				weight="quiet"
				size="small"
				:aria-label="pinLabel"
				:title="pinLabel"
				:aria-pressed="ui.pinned"
				@click="popup.togglePin()"
			>
				<CdxIcon :icon="cdxIconPushPin" size="small" />
			</CdxButton>
			<CdxButton
				v-if="ui.pinned"
				weight="quiet"
				size="small"
				:title="popupString('closePopup')"
				:aria-label="popupString('closePopup')"
				@click="close"
			>
				<CdxIcon :icon="cdxIconClose" size="small" />
			</CdxButton>
		</header>
		<div class="popup-body" :aria-busy="ui.loading && !ui.failed">
			<PopupLayout :nodes="body" :popup="popup" />
			<div v-if="ui.failed" class="popup-status" role="alert">
				{{ popupString('previewFailed') }}
				<CdxButton size="small" weight="quiet" action="progressive" @click="popup.retry?.()">{{
					popupString('retryPreview')
				}}</CdxButton>
			</div>
			<div v-else-if="ui.missing" class="popup-status">
				{{ popupString('missingPage') }}
				<a :href="createUrl" data-nopopup="1">{{ popupString('createPage') }}</a>
			</div>
			<div v-else-if="ui.loading && !ui.preview?.length" class="popup-status popup-loading" role="status">
				{{ popupString('loadingPreview') }}
			</div>
			<PopupSection v-if="ui.modern && preferences.statistics && ui.htmlData" name="popupData" :popup="popup" />
		</div>
	</div>
</template>

<style scoped lang="less">
.popup-content {
	--popup-padding: 16px;
	display: flex;
	flex-direction: column;
	max-height: min(68vh, var(--popup-space, 68vh));
	border-radius: inherit;
	text-align: start;
}
.popup-compact {
	--popup-padding: 10px;
	font-size: 0.93em;
}
.popup-pinned {
	box-shadow: inset 0 2px var(--color-progressive, #36c);
}
.popup-header {
	display: flex;
	align-items: center;
	padding: 10px 10px 10px var(--popup-padding);
	gap: 2px;
	:deep(.popupTopLinks) {
		display: flex;
		flex: 1;
		min-width: 0;
		align-items: center;
		flex-wrap: wrap;
		gap: 2px;
	}
	:deep(.popup_mainlink) {
		flex: 1 1 7em;
		min-width: 0;
		display: -webkit-box;
		overflow: hidden;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		margin-inline-end: 4px;
		line-height: 1.35;
	}
	:deep(.cdx-button.cdx-button--weight-quiet:enabled) {
		color: var(--color-base, #202122);
		&:hover,
		&:focus-visible,
		&[aria-expanded='true'] {
			background: var(--background-color-interactive, #eaecf0);
			color: var(--color-emphasized, #101418);
		}
	}
	:deep(.cdx-button.cdx-button--weight-quiet:enabled[aria-pressed='true']) {
		background: var(--background-color-progressive-subtle, #eaf3ff);
		color: var(--color-progressive, #36c);
	}
}
@media (max-width: 420px) {
	.popup-header :deep(.popup_mainlink) {
		flex-basis: 100%;
	}
}
.popup-body {
	overflow: auto;
	padding: var(--popup-padding);
	overscroll-behavior: contain;
	border-radius: inherit;
}
.popup-modern .popup-body {
	padding-top: 0;
	&:not(:has(> :not(:empty))) {
		padding-bottom: 0;
	}
	:deep(.popupData) {
		clear: both;
		padding-top: 9px;
		border-top: 1px solid var(--border-color-subtle, #dadde3);
		margin-top: 12px;
		color: var(--color-subtle, #54595d);
		font-size: 0.875em;
		line-height: 1.6;
	}
	:deep(.popupPrePreviewSep) {
		display: none;
	}
}
.popup-status {
	display: flex;
	align-items: center;
	gap: 8px;
	color: var(--color-subtle, #54595d);
}
.popup-loading::before {
	flex: none;
	width: 10px;
	height: 10px;
	border: 2px solid var(--border-color-subtle, #dadde3);
	border-top-color: var(--color-progressive, #36c);
	border-radius: 50%;
	content: '';
}
@media (prefers-reduced-motion: no-preference) {
	.popup-content {
		animation: popup-appear 120ms ease-out;
	}
	.popup-loading::before {
		animation: popup-spin 750ms linear infinite;
	}
}
@keyframes popup-appear {
	from {
		opacity: 0;
	}
}
@keyframes popup-spin {
	to {
		transform: rotate(1turn);
	}
}
</style>
