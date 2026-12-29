<script lang="ts">
import {type PropType, type VNodeChild, computed, defineComponent, h} from 'vue';
import {CdxButton} from '@wikimedia/codex';
import type {Navpopup} from '../navpopup';
import PopupHtml from './PopupHtml.vue';
import PopupImage from './PopupImage.vue';
import PopupLink from './PopupLink.vue';
import PopupNav from './PopupNav.vue';
import PopupPreview from './PopupPreview.vue';
import {getValueOf} from '../options';

export default defineComponent({
	name: 'PopupSection',
	props: {
		name: {type: String, required: true},
		popup: {type: Object as PropType<Navpopup>, required: true},
	},
	setup(props, {slots}) {
		const sectionId = computed(() => {
			return `${props.name}${props.popup.idNumber ?? ''}`;
		});
		const sectionClasses = computed(() => {
			const classes = [props.name];
			if (props.name === 'popupSecondPreview') {
				classes.push('popupPreview');
			}
			if (props.name === getValueOf('popupDragHandle')) {
				classes.push('popupDragHandle');
			}
			return classes;
		});
		const renderContent = (): VNodeChild => {
			const ui = props.popup.ui;
			switch (props.name) {
				case 'popupError': {
					const errors: VNodeChild[] = [];
					if (ui.debug) {
						errors.push(h('div', {class: 'popup-error-debug'}, ui.debug));
					}
					if (ui.error) {
						errors.push(h('div', {class: 'popup-error'}, ui.error));
					}
					return errors;
				}
				case 'popupImage':
					return h(PopupImage, {image: ui.image});
				case 'popupTopLinks':
					return h(PopupNav, {nodes: ui.topLinks});
				case 'popupOtherLinks':
					return h(PopupNav, {nodes: ui.otherLinks});
				case 'popupTitle':
					return h(PopupNav, {nodes: ui.title});
				case 'popupRedirTopLinks':
					return h(PopupNav, {nodes: ui.redir.topLinks});
				case 'popupRedirOtherLinks':
					return h(PopupNav, {nodes: ui.redir.otherLinks});
				case 'popupRedirTitle':
					return ui.modern ? null : h(PopupNav, {nodes: ui.redir.title});
				case 'popupWarnRedir':
					return h(PopupNav, {nodes: ui.redir.warn});
				case 'popupUserData':
					return h(PopupPreview, {blocks: ui.userData});
				case 'popupData':
					return h(PopupHtml, {htmlContent: ui.htmlData});
				case 'popupRedirData':
					return h(PopupHtml, {htmlContent: ui.redir.htmlData});
				case 'popupMiscTools':
					return h('div', {class: 'popup-misc-tools'}, [
						slots['default']?.(),
						...ui.miscTools.map((tool, index) => {
							return h(
								CdxButton,
								{
									key: index,
									title: tool.title,
									weight: 'quiet',
									size: 'small',
									onClick: () => {
										void tool.action?.();
									},
								},
								{default: () => tool.label}
							);
						}),
					]);
				case 'popupRedlink':
					return h(PopupNav, {nodes: ui.redlink});
				case 'popupPrePreviewSep':
					return ui.prePreviewSep ? h('hr') : null;
				case 'popupPreview': {
					const button = ui.previewButton;
					const children: VNodeChild[] = [];
					if (button) {
						children.push(
							h(
								CdxButton,
								{
									class: 'popup-preview-button',
									weight: 'quiet',
									size: 'small',
									onClick: () => {
										button.action();
									},
								},
								{default: () => button.label}
							)
						);
					}
					children.push(h(PopupPreview, {blocks: ui.preview}));
					return children;
				}
				case 'popupSecondPreview':
					return h(PopupPreview, {blocks: ui.secondPreview});
				case 'popupPreviewMore': {
					const more = ui.previewMore;
					if (!more) {
						return null;
					}
					return h(
						CdxButton,
						{
							class: 'popup-more-link',
							weight: 'quiet',
							size: 'small',
							onClick: () => {
								more.action();
							},
						},
						{default: () => more.label}
					);
				}
				case 'popupPostPreview':
					return h(PopupPreview, {blocks: ui.postPreview});
				case 'popupFixDab': {
					const fixDab = ui.fixDab;
					if (!fixDab) {
						return null;
					}
					return h('div', {class: 'popup-fix-dab'}, [
						h('strong', fixDab.label),
						h(
							'ul',
							fixDab.links.map((link, index) => h('li', {key: index}, h(PopupLink, {link})))
						),
					]);
				}
				case 'popupRedir':
				case 'popupGroup':
					return slots['default']?.();
				default:
					return null;
			}
		};
		return () => {
			return h('div', {id: sectionId.value, class: sectionClasses.value}, [renderContent()]);
		};
	},
});
</script>

<style scoped lang="less">
.popup-misc-tools {
	display: flex;
	flex-wrap: wrap;
	gap: 0.25em;
}

.popup-more-link {
	display: block;
	margin-inline-start: auto;
	color: var(--color-progressive, #36c);
}
.popup-fix-dab {
	margin-top: 12px;
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(9em, 100%), 1fr));
		padding: 0;
		margin: 4px 0 0;
		gap: 4px;
		list-style: none;
	}
	:deep(a) {
		display: block;
		padding: 4px;
	}
	:deep(a:hover) {
		background: var(--background-color-neutral-subtle, #f8f9fa);
	}
}
</style>
