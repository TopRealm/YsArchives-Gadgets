type MaybePromise<T> = T | Promise<T>;

type OnClickParams = {
	sectionNumber: number | string;
	sectionName?: string;
	targetPageName: string;
};
type OnEditParams = {
	title: string;
	summary: string;
	forceOverwrite?: boolean;
};
type OnSuccessParams = {title: string};
type OnClick = (arg0: OnClickParams) => Promise<void> | void;
type OnEdit = (arg0: OnEditParams) => Promise<void>;
type OnSuccess = (arg0: OnSuccessParams) => void;

type WikiplusEditConfig = {
	summary?: string;
	section?: string | number;
	tags?: string | string[];
	minor?: boolean | string;
	notminor?: boolean | string;
	createonly?: boolean | string;
};

type EditPayload = {
	content: string;
	config: WikiplusEditConfig;
};

type EditParams = {
	title?: string;
	content?: string;
	editToken?: string;
	timestamp?: string;
	baseRevisionId?: number;
	config?: WikiplusEditConfig;
	additionalConfig?: WikiplusEditConfig;
};

type PageInfoCacheItem = {timestamp?: string | undefined; revid?: number | undefined; contentmodel: string};
type PageInfo = {timestamp?: string | undefined; revisionId?: number | undefined; contentmodel: string};

type QuickEditPayload = {
	summary: string;
	content: string;
	isMinorEdit: boolean;
};

type QuickEditPageInfo = {
	pageName: string;
	contentModel: string;
	section: string | number | null;
};

type QuickEditPanelOptions = {
	title?: string;
	content?: string;
	summary?: string;
	pageInfo: QuickEditPageInfo;
	onParse?: (wikiText: string) => MaybePromise<string | undefined | void>;
	onEdit?: (arg0: QuickEditPayload) => MaybePromise<void>;
	escExit?: boolean;
};

type ParsedEditUrl = {
	action: string | null;
	title: string | null;
	section: string | null;
	transcluded: boolean;
	origin: string;
};

type RedirectPanelOptions = {
	onEdit?: OnEdit;
	onSuccess?: OnSuccess;
};

type SettingsPanelOptions = {
	onSubmit?: (arg0: {settings: string}) => void;
};

export type {
	EditParams,
	EditPayload,
	MaybePromise,
	OnClick,
	OnClickParams,
	OnEdit,
	OnEditParams,
	OnSuccess,
	OnSuccessParams,
	PageInfo,
	PageInfoCacheItem,
	ParsedEditUrl,
	QuickEditPageInfo,
	QuickEditPanelOptions,
	QuickEditPayload,
	RedirectPanelOptions,
	SettingsPanelOptions,
	WikiplusEditConfig,
};
