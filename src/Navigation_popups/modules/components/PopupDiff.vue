<script setup lang="ts">
import type {DiffBlockModel} from '../popupState';
import PopupHtml from './PopupHtml.vue';
import PopupLink from './PopupLink.vue';
import {popupString} from '../strings';

defineProps<{block: DiffBlockModel}>();
</script>

<template>
	<div class="popup-diff">
		<dl v-if="block.dates.length" class="popup_diff_dates">
			<div v-for="(row, index) in block.dates" :key="index">
				<dt><PopupLink :link="row.label" /></dt>
				<dd>{{ row.date }}</dd>
			</div>
		</dl>
		<div v-for="(chunk, index) in block.htmlChunks" :key="index" class="popup-diff-chunk">
			<PopupHtml :html-content="chunk" />
		</div>
		<strong v-if="block.truncated" class="popup-diff-note">{{ block.truncatedText }}</strong>
		<div v-else-if="!block.htmlChunks.length" class="popup-diff-note">{{ popupString('No differences') }}</div>
	</div>
</template>

<style scoped lang="less">
.popup-diff {
	margin-block-start: 0.5em;
	color: var(--color-base, #202122);
	overflow-wrap: anywhere;

	:deep(ins.popupDiff) {
		background-color: var(--background-color-success-subtle, #d5fdf4);
	}

	:deep(del.popupDiff) {
		background-color: var(--background-color-destructive-subtle, #ffe9e5);
	}
}

.popup_diff_dates {
	display: grid;
	gap: 0.25em;
	margin: 0;
	padding: 0.4em 0.6em;
	border-radius: 0.35em;
	background-color: var(--background-color-neutral-subtle, #f8f9fa);
	font-style: normal;
	font-variant-numeric: tabular-nums;

	> div {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0 0.75em;
	}

	dd {
		margin: 0;
		color: var(--color-subtle, #54595d);
	}
}

.popup-diff-chunk,
.popup-diff-note {
	display: block;
	margin-block-start: 0.4em;
	padding-block-start: 0.4em;
	border-top: 1px solid var(--border-color-subtle, #dadde3);
}
</style>
