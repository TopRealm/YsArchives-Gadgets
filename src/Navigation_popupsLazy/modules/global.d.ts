declare module 'ext.gadget.Navigation_popupsLazy' {
	export const autoEdit: typeof import('./autoedit').autoEdit;
	export const doSelectionPopup: typeof import('./selpop').doSelectionPopup;
	export const loadAPIPreview: typeof import('./querypreview').loadAPIPreview;
	export const loadDiff: typeof import('./diffpreview').loadDiff;
	export const prepPreviewmaker: typeof import('./previewmaker').prepPreviewmaker;
}
