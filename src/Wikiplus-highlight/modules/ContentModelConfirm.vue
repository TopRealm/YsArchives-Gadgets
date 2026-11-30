<script setup lang="ts">
import {CdxDialog} from '@wikimedia/codex';

const props = defineProps<{
	open: boolean;
	message: string;
	primaryLabel: string;
	defaultLabel: string;
	onConfirm: () => void;
	onCancel: () => void;
}>();

const emit = defineEmits<{
	'update:open': [value: boolean];
}>();

const close = (): void => {
	emit('update:open', false);
};

const confirm = (): void => {
	close();
	props.onConfirm();
};

const cancel = (): void => {
	close();
	props.onCancel();
};

const handleOpenChange = (open: boolean): void => {
	emit('update:open', open);
	if (!open) {
		props.onCancel();
	}
};
</script>

<template>
	<cdx-dialog
		:open="open"
		:title="message"
		:primary-action="{label: primaryLabel, actionType: 'progressive'}"
		:default-action="{label: defaultLabel}"
		:use-close-button="true"
		@update:open="handleOpenChange"
		@primary="confirm"
		@default="cancel"
	/>
</template>
