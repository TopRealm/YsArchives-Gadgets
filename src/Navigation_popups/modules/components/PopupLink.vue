<script setup lang="ts">
import type {PopupLinkModel} from '../popupState';

const props = defineProps<{
	link: PopupLinkModel;
	menuItem?: boolean;
}>();

const onClick = (event: MouseEvent): void => {
	if (!props.link.action) {
		return;
	}
	event.preventDefault();
	event.stopPropagation();
	void props.link.action();
};

const onKeydown = (event: KeyboardEvent): void => {
	if (!props.link.action || props.link.href) {
		return;
	}
	if (event.key === 'Enter' || event.key === ' ') {
		event.preventDefault();
		void props.link.action();
	}
};
</script>

<template>
	<span class="popup-link-wrapper" :class="props.link.wrapperClass">
		<a
			class="popup-link"
			:class="props.link.className"
			:href="props.link.href"
			:title="props.link.title"
			:target="props.link.newWindow ? '_blank' : undefined"
			:rel="props.link.newWindow ? 'noopener' : undefined"
			:role="props.menuItem ? 'menuitem' : props.link.action && !props.link.href ? 'button' : undefined"
			:tabindex="props.link.action && !props.link.href ? 0 : undefined"
			:data-nopopup="props.link.noPopup ? '1' : undefined"
			:data-popupkey="props.link.shortcut"
			@click="onClick"
			@keydown="onKeydown"
			><slot />{{ props.link.label }}</a
		>
	</span>
</template>

<style scoped lang="less">
.popup-link-wrapper {
	display: inline;
}

.popup-link {
	padding: 0;
	color: var(--color-progressive, #36c);
	cursor: pointer;
	text-decoration: none;

	&:hover {
		text-decoration: underline;
	}
}
</style>
