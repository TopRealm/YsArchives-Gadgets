<script setup lang="ts">
import type {HistoryRow} from '../popupState';
import PopupHtml from './PopupHtml.vue';
import PopupLink from './PopupLink.vue';
import {computed} from 'vue';

const props = defineProps<{rows: HistoryRow[]}>();

const days = computed(() => {
	const groups: {label: string; edits: Extract<HistoryRow, {type: 'edit'}>[]}[] = [];
	for (const row of props.rows) {
		if (row.type === 'day') {
			groups.push({label: row.label, edits: []});
		} else {
			groups.at(-1)?.edits.push(row);
		}
	}
	return groups;
});
</script>

<template>
	<table class="popup-history">
		<tbody v-for="(day, index) in days" :key="index">
			<tr>
				<th class="popup_history_date" colspan="2" scope="rowgroup">{{ day.label }}</th>
			</tr>
			<tr v-for="row in day.edits" :key="row.index">
				<td class="popup-history-time"><PopupLink :link="row.time" /></td>
				<td>
					<div class="popup-history-meta">
						<span><b v-if="row.minorCol3">m </b><PopupLink :link="row.editor" /></span>
						<span class="popup-history-actions">
							<template v-for="(link, linkIndex) in row.col1" :key="linkIndex">
								<span v-if="linkIndex"> · </span><PopupLink :link="link" />
							</template>
						</span>
					</div>
					<div v-if="row.minorCol4 || row.htmlComment" class="popup-history-summary">
						<b v-if="row.minorCol4">m </b><PopupHtml :html-content="row.htmlComment" />
					</div>
				</td>
			</tr>
		</tbody>
	</table>
</template>

<style scoped lang="less">
.popup-history {
	width: 100%;
	border-collapse: collapse;
	background: none;
	color: var(--color-base, #202122);
	overflow-wrap: anywhere;

	th,
	td {
		padding: 0.35em 0.45em;
		vertical-align: top;
	}

	tr + tr td {
		border-top: 1px solid var(--border-color-subtle, #dadde3);
	}
}

.popup_history_date {
	background-color: var(--background-color-neutral-subtle, #f8f9fa);
	font-size: 1em;
	text-align: start;
}

.popup-history-time {
	width: 1%;
	font-variant-numeric: tabular-nums;
	white-space: nowrap;
}

.popup-history-meta {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 0 0.6em;
}

.popup-history-actions,
.popup-history-summary {
	color: var(--color-subtle, #54595d);
}

.popup-history-actions {
	white-space: nowrap;
}
</style>
