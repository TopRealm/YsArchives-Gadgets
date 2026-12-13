<script setup lang="ts">
import {GROUP_ICONS, UNKNOWN_GROUP_ICON} from './icons';
import type {Indicator, IndicatorIcon, IndicatorTone} from './types';
import {CdxIcon} from '@wikimedia/codex';
import {TONE_MAP} from './constant';
import {computed} from 'vue';

interface AppProps {
	/** The user groups to display. */
	indicators: Indicator[];
}

interface Badge {
	group: Indicator['group'];
	icon: IndicatorIcon;
	text: string;
	tone: IndicatorTone | undefined;
}

const CLASS_NAME: string = 'gadget-markrights_userpage';

const props = defineProps<AppProps>();

const badges = computed<Badge[]>(() => {
	return props.indicators.map<Badge>(({group, text}) => {
		return {
			group,
			icon: GROUP_ICONS[group] ?? UNKNOWN_GROUP_ICON,
			text,
			tone: TONE_MAP[group],
		};
	});
});
</script>

<template>
	<span
		v-for="badge in badges"
		:key="badge.group"
		class="gadget-markrights_userpage__badge"
		:class="badge.tone ? `${CLASS_NAME}__badge--${badge.tone}` : ''"
		:title="badge.text"
	>
		<cdx-icon class="gadget-markrights_userpage__icon" :icon="badge.icon" size="small" />
		<span class="gadget-markrights_userpage__text">{{ badge.text }}</span>
	</span>
</template>

<style scoped lang="less">
@import (reference) '../../mixins.less';
@import (reference) '../../variables.less';

.gadget-markrights_userpage__badge {
	display: inline-flex;
	align-items: center;
	gap: 0.25em;
	margin: 0 0.25em !important;
	padding: 0 0.5em !important;
	border: 1px solid @const-color-gray;
	font-size: 0.9em;
	white-space: nowrap;
	border-radius: @border-radius--small;
	user-select: none;

	.mw-footer & {
		margin-bottom: 0.25em;
	}

	/* 档案理事团队与站长：紫 */
	&--steward {
		border-color: @color-group--steward;
		color: @color-group--steward;
	}

	/* 荣誉维护员：橙 */
	&--honorary-maintainer {
		border-color: @color-group--honorary-maintainer;
		color: @color-group--honorary-maintainer;
	}

	/* 高级管理人员（管、界、监、查）：紫红 */
	&--sysop {
		border-color: @color-group--sysop;
		color: @color-group--sysop;
	}

	/* 一般管理人员（巡、活）：棕 */
	&--patroller {
		border-color: @color-group--patroller;
		color: @color-group--patroller;
	}

	/* 编辑权限（模、导/汇、发、机器人）：蓝 */
	&--editor {
		border-color: @color-group--bot;
		color: @color-group--bot;
	}

	/* 确认与豁免权限（确、优、认、代、机器用户）：绿 */
	&--confirmed {
		border-color: @color-group--confirmed;
		color: @color-group--confirmed;
	}
}

.gadget-markrights_userpage__icon {
	width: 1em;
	height: 1em;
	color: inherit;

	:deep(svg) {
		width: 100%;
		height: 100%;
		fill: currentColor;
	}
}
</style>
