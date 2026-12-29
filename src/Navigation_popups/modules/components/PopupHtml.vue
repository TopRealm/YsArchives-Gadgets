<script setup lang="ts">
defineProps<{
	htmlContent?: string | null;
}>();
</script>

<template>
	<div v-if="htmlContent" class="popup-html" v-html="htmlContent"></div>
</template>

<style scoped lang="less">
.popup-html {
	display: contents;
}
</style>
