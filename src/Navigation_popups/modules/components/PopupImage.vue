<script setup lang="ts">
import {ref, watch} from 'vue';
import type {PopupImageState} from '../popupState';

const props = defineProps<{
	image: PopupImageState | null;
}>();

const expanded = ref(false);

const toggleSize = (): void => {
	if (!props.image?.togglable) {
		return;
	}
	expanded.value = !expanded.value;
};

watch(
	() => props.image?.url,
	() => {
		expanded.value = false;
	}
);
</script>

<template>
	<span v-if="image" class="popup-image" :class="{'popup-image--expanded': expanded}">
		<a v-if="image.href" class="popup-image__link" :href="image.href" :title="image.title">
			<img
				class="popup-image__thumb"
				:src="image.url"
				:width="image.width"
				:style="expanded ? {width: '100%'} : undefined"
				alt=""
			/>
		</a>
		<button
			v-else-if="image.togglable"
			type="button"
			class="popup-image__link"
			:title="image.title"
			:aria-label="image.title"
			:aria-expanded="expanded"
			@click="toggleSize"
		>
			<img
				class="popup-image__thumb"
				:src="image.url"
				:width="image.width"
				:style="expanded ? {width: '100%'} : undefined"
				alt=""
			/>
		</button>
		<img v-else class="popup-image__thumb" :src="image.url" :width="image.width" alt="" />
	</span>
</template>

<style scoped lang="less">
.popup-image {
	float: right;
	max-width: 42%;
	margin: 3px 0 8px 12px;
	line-height: 0;
	&--expanded {
		float: none;
		display: block;
		max-width: 100%;
		margin-left: 0;
		text-align: center;
	}
}

.popup-image__link {
	display: inline-block;
	max-width: 100%;
	padding: 0;
	border: 0;
	background: none;
	cursor: pointer;
	line-height: 0;
}

.popup-image__thumb {
	max-width: 100%;
	height: auto;
	max-height: 32vh;
	border-radius: 6px;
	object-fit: contain;
}
</style>
