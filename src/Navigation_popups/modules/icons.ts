import {
	type SimpleIcon,
	cdxIconClock,
	cdxIconEdit,
	cdxIconHistory,
	cdxIconLink,
	cdxIconMove,
	cdxIconRecentChanges,
	cdxIconSpeechBubble,
	cdxIconSpeechBubbleAdd,
	cdxIconTrash,
} from '@wikimedia/codex-icons';

const menuIcons: Record<string, SimpleIcon> = {
	popup_edit: cdxIconEdit,
	popup_history: cdxIconHistory,
	popup_lastEdit: cdxIconClock,
	popup_whatLinksHere: cdxIconLink,
	popup_move: cdxIconMove,
	popup_relatedChanges: cdxIconRecentChanges.ltr,
	popup_talk: cdxIconSpeechBubble.ltr,
	popup_editTalk: cdxIconEdit,
	popup_newTalk: cdxIconSpeechBubbleAdd.ltr,
	popup_delete: cdxIconTrash,
};

export {menuIcons};
