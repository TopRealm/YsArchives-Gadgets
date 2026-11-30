/**
 * Minimal typing for the vendored `ext.gadget.morebits` global, covering only
 * the surface used by this gadget (`Morebits.date`).
 */
declare global {
	interface Window {
		Morebits: {
			date: new (input?: string | number | Date) => {
				calendar(): string;
			};
		};
	}
}

const Morebits = window.Morebits;

export {Morebits};
