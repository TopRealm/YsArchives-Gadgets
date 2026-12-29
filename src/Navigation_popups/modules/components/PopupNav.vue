<script lang="ts">
import {Fragment, type PropType, type VNodeChild, defineComponent, h} from 'vue';
import type {NavNode} from '../popupState';
import PopupMenu from './PopupMenu.vue';
import {renderNavNode} from './navRender';

export default defineComponent({
	name: 'PopupNav',
	props: {
		nodes: {type: Array as PropType<NavNode[] | null | undefined>, default: null},
	},
	setup(props) {
		return () => {
			if (!props.nodes) {
				return null;
			}
			const children: VNodeChild[] = props.nodes.map((node, index) => {
				if (node.type === 'menu') {
					return h(PopupMenu, {key: index, menu: node});
				}
				return renderNavNode(node, index);
			});
			return h(Fragment, children);
		};
	},
});
</script>
