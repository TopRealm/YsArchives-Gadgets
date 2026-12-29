<script setup lang="ts">
import type {LayoutNode} from '../popupState';
import type {Navpopup} from '../navpopup';
import PopupSection from './PopupSection.vue';

const props = defineProps<{
	nodes: LayoutNode[];
	popup: Navpopup;
}>();

const shouldRender = (node: LayoutNode): boolean => {
	if (node.name === 'popupRedir') {
		return props.popup.ui.redirActive;
	}
	return true;
};
</script>

<template>
	<template v-for="node in nodes" :key="node.key">
		<PopupSection v-if="shouldRender(node)" :name="node.name" :popup="popup">
			<PopupLayout v-if="node.children && node.children.length" :nodes="node.children" :popup="popup" />
		</PopupSection>
	</template>
</template>
