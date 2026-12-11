<script setup lang="ts">
import {CdxButton, CdxDialog, CdxProgressBar} from '@wikimedia/codex';
import {computed, nextTick, ref, watch} from 'vue';
import {PROGRESS_AUTO_CLOSE_DELAY} from './modules/constant';
import type {RedirectCreateProgress} from './modules/types';
import {ToolsRedirect} from './modules/core';
import {getMessage} from './modules/util/getMessage';

const props = defineProps<{
	controller: typeof ToolsRedirect;
}>();

const isOpen = ref(false);
const activeTab = ref('view');
const viewContainer = ref<HTMLElement>();
const createContainer = ref<HTMLElement>();

const createProgress = ref<RedirectCreateProgress | null>(null);
const isProgressOpen = ref(false);
let closeProgressTimer: number | undefined;

const clearCloseProgressTimer = (): void => {
	if (closeProgressTimer !== undefined) {
		window.clearTimeout(closeProgressTimer);
		closeProgressTimer = undefined;
	}
};

props.controller.onCreateProgress((progress) => {
	// Only open the dialog when a new creation starts, so that closing it while running does not pop it up again
	const isRunning = createProgress.value !== null && !createProgress.value.finished;
	createProgress.value = progress;
	if (progress && !isRunning) {
		clearCloseProgressTimer();
		isProgressOpen.value = true;
	}
	if (progress?.finished) {
		clearCloseProgressTimer();
		// Close it automatically after a successful creation; keep it open when there is a failure list to read
		if (progress.total && !progress.failedTitles.length) {
			closeProgressTimer = window.setTimeout(() => {
				closeProgressTimer = undefined;
				isProgressOpen.value = false;
			}, PROGRESS_AUTO_CLOSE_DELAY);
		}
	}
});

const progressMax = computed<number>(() => {
	return Math.max(createProgress.value?.total ?? 0, 1);
});

const progressValue = computed<number>(() => {
	return createProgress.value?.done ?? 0;
});

const progressStatus = computed<string>(() => {
	const progress = createProgress.value;
	if (!progress) {
		return '';
	}
	if (!progress.total) {
		return progress.finished ? getMessage('progressinterrupted') : getMessage('progresswaiting');
	}
	if (progress.finished) {
		return progress.failedTitles.length
			? getMessage('progressfailed')
					.replace('$1', String(progress.total))
					.replace('$2', String(progress.failedTitles.length))
			: getMessage('progressdone').replace('$1', String(progress.total));
	}
	return getMessage('progresscreating')
		.replace('$1', String(Math.min(progress.done + 1, progress.total)))
		.replace('$2', String(progress.total));
});

const progressCurrentTitle = computed<string>(() => {
	const progress = createProgress.value;
	if (!progress || progress.finished || !progress.title) {
		return '';
	}
	return getMessage('progresscurrent').replace('$1', progress.title);
});

const progressFailedTitles = computed<string>(() => {
	const progress = createProgress.value;
	if (!progress?.finished || !progress.failedTitles.length) {
		return '';
	}
	return getMessage('progressfailedlist').replace('$1', progress.failedTitles.join('、'));
});

const open = () => {
	isOpen.value = true;
};

defineExpose({open});

const loadTab = async (tab: string, reload = false) => {
	await nextTick();
	if (!viewContainer.value || !createContainer.value) {
		return;
	}
	props.controller.attachContainers(viewContainer.value, createContainer.value);
	if (tab === 'view') {
		props.controller.loadView(reload);
	} else {
		props.controller.loadCreate(reload);
	}
};

watch(activeTab, (tab) => {
	void loadTab(tab);
});

watch(isOpen, (open) => {
	if (open) {
		void loadTab(activeTab.value);
	}
});

watch(isProgressOpen, (open) => {
	if (!open) {
		clearCloseProgressTimer();
	}
});
</script>

<template>
	<cdx-dialog v-model:open="isOpen" :title="getMessage('dlgtitle')" :use-close-button="true">
		<div class="tools-redirect-tabs" role="tablist">
			<cdx-button
				:weight="activeTab === 'view' ? 'primary' : 'quiet'"
				role="tab"
				:aria-selected="activeTab === 'view'"
				@click="activeTab = 'view'"
			>
				{{ getMessage('tabviewtitle') }}
			</cdx-button>
			<cdx-button
				:weight="activeTab === 'create' ? 'primary' : 'quiet'"
				role="tab"
				:aria-selected="activeTab === 'create'"
				@click="activeTab = 'create'"
			>
				{{ getMessage('tabcreatetitle') }}
			</cdx-button>
		</div>
		<div
			v-show="activeTab === 'view'"
			ref="viewContainer"
			class="dialog-redirect tab-redirect"
			role="tabpanel"
		></div>
		<div
			v-show="activeTab === 'create'"
			ref="createContainer"
			class="dialog-redirect tab-redirect"
			role="tabpanel"
		></div>
	</cdx-dialog>
	<cdx-dialog
		v-model:open="isProgressOpen"
		:title="getMessage('progresstitle')"
		:use-close-button="false"
		:default-action="{label: getMessage('progressclose')}"
		@default="isProgressOpen = false"
	>
		<div class="tools-redirect-progress">
			<p class="tools-redirect-progress__status">{{ progressStatus }}</p>
			<cdx-progress-bar :value="progressValue" :max="progressMax" />
			<p v-if="progressCurrentTitle" class="tools-redirect-progress__title">{{ progressCurrentTitle }}</p>
			<p v-if="progressFailedTitles" class="tools-redirect-progress__failed">
				{{ progressFailedTitles }}
			</p>
		</div>
	</cdx-dialog>
</template>

<style scoped lang="less">
.tools-redirect-tabs {
	display: flex;
	gap: 4px;
	margin-bottom: 12px;
}

.dialog-redirect {
	max-height: 65vh;
	overflow-y: auto;

	:deep(.mw-ajax-loader) {
		top: 0;
	}

	:deep(a) {
		color: #0645ad;

		&:visited {
			color: #0b0080;
		}

		&.new {
			color: #c20;

			&:visited {
				color: #a55858;
			}
		}
	}
}

.tools-redirect-progress {
	display: flex;
	flex-direction: column;
	gap: 0.5rem;
	min-width: min(85vw, 25rem);

	&__status,
	&__title,
	&__failed {
		margin: 0;
		word-break: break-word;
	}

	&__failed {
		color: #d73333;
	}
}
</style>
