<script setup lang="ts">
import {CdxButton, CdxDialog} from '@wikimedia/codex';
import {getMessage} from './modules/i18n';

const props = defineProps<{
	onLogin: () => void;
	onRegister: () => void;
	onClose: () => void;
}>();

const close = (): void => {
	props.onClose();
};

const handleOpenChange = (open: boolean): void => {
	if (!open) {
		close();
	}
};

const runLogin = (): void => {
	close();
	props.onLogin();
};

const runRegister = (): void => {
	close();
	props.onRegister();
};
</script>

<template>
	<cdx-dialog
		:open="true"
		:title="getMessage('DialogTitle')"
		:primary-action="{label: getMessage('Login'), actionType: 'progressive'}"
		:default-action="{label: getMessage('Cancel')}"
		:use-close-button="true"
		@update:open="handleOpenChange"
		@default="close"
		@primary="runLogin"
	>
		<p>{{ getMessage('DialogMessage') }}</p>
		<div class="login-to-edit__actions">
			<cdx-button weight="normal" action="progressive" @click="runRegister">
				{{ getMessage('Register') }}
			</cdx-button>
		</div>
	</cdx-dialog>
</template>

<style scoped lang="less">
.login-to-edit__actions {
	display: flex;
	flex-flow: row wrap;
	gap: 1em;
	margin-top: 0.75rem;
	place-content: space-between center;
}
</style>
