import type {MessageKey} from './types';

const {wgUserLanguage} = mw.config.get();

const setMessages = (): void => {
	const DEFAULT_MESSAGES_HANS = {
		'toolsredirect-btntitle': '重定向',
		'toolsredirect-btndesc': '创建和管理此页面的重定向',
		'toolsredirect-dlgtitle': '创建和管理重定向',
		'toolsredirect-rediloading': '数据加载中，请稍候……',
		'toolsredirect-rediedit': '编辑',
		'toolsredirect-selectall': '全选',
		'toolsredirect-selectinverse': '反选',
		'toolsredirect-tabviewtitle': '查看',
		'toolsredirect-tabviewdesc': '以下是指向此页面的重定向页：',
		'toolsredirect-tabviewnotfound': '没有找到任何指向此页面的重定向页。',
		'toolsredirect-tabviewmulti': '多重',
		'toolsredirect-tabviewfix': '修复',
		'toolsredirect-fixloading': '请稍候，正在自动修复重定向……',
		'toolsredirect-fixtext': '#REDIRECT [[$1]]',
		'toolsredirect-fixsummary': '编辑工具：修复多重重定向',
		'toolsredirect-tabcreatetitle': '创建',
		'toolsredirect-tabcreatedesc': '以下是尚未创建的重定向页：',
		'toolsredirect-tabcreatenotfound': '没有找到可以创建的重定向页。',
		'toolsredirect-tabcreateall': '全部创建',
		'toolsredirect-createloading': '请稍候，正在自动创建重定向……',
		'toolsredirect-createtext': '#REDIRECT [[$1]]',
		'toolsredirect-createtext-category': '{{分类重定向|$1}}',
		'toolsredirect-createsummary': '编辑工具：自动创建重定向到[[$1]]',
		'toolsredirect-errcycleredirect': '无法自动修复：发现循环重定向',
		'toolsredirect-refresh': '刷新',
		'toolsredirect-progresstitle': '重定向创建进度',
		'toolsredirect-progresswaiting': '正在准备创建重定向……',
		'toolsredirect-progresscreating': '正在创建第$1个重定向（共$2个）',
		'toolsredirect-progressinterrupted': '创建过程中断，请稍后重试。',
		'toolsredirect-progresscurrent': '当前页面：$1',
		'toolsredirect-progressdone': '已创建$1个重定向。',
		'toolsredirect-progressfailed': '共$1个重定向，其中$2个创建失败。',
		'toolsredirect-progressfailedlist': '创建失败：$1',
		'toolsredirect-progressclose': '关闭',
	} satisfies Record<MessageKey, string>;
	const DEFAULT_MESSAGES_HANT = {
		'toolsredirect-btntitle': '重新導向',
		'toolsredirect-btndesc': '創建和管理此頁面的重新導向',
		'toolsredirect-dlgtitle': '創建和管理重新導向',
		'toolsredirect-rediloading': '數據加載中，請稍候……',
		'toolsredirect-rediedit': '編輯',
		'toolsredirect-selectall': '全選',
		'toolsredirect-selectinverse': '反選',
		'toolsredirect-tabviewtitle': '查看',
		'toolsredirect-tabviewdesc': '以下是指向此頁面的重新導向頁：',
		'toolsredirect-tabviewnotfound': '沒有找到任何指向此頁面的重新導向頁。',
		'toolsredirect-tabviewmulti': '多重',
		'toolsredirect-tabviewfix': '修復',
		'toolsredirect-fixloading': '請稍候，正在自動修復重新導向……',
		'toolsredirect-fixtext': '#REDIRECT [[$1]]',
		'toolsredirect-fixsummary': '編輯工具：修復多重重新導向',
		'toolsredirect-tabcreatetitle': '創建',
		'toolsredirect-tabcreatedesc': '以下是尚未創建的重新導向頁：',
		'toolsredirect-tabcreatenotfound': '沒有找到可以創建的重新導向頁。',
		'toolsredirect-tabcreateall': '全部創建',
		'toolsredirect-createloading': '請稍候，正在自動創建重新導向……',
		'toolsredirect-createtext': '#REDIRECT [[$1]]',
		'toolsredirect-createtext-category': '{{分类重定向|$1}}',
		'toolsredirect-createsummary': '編輯工具：自動創建重新導向到[[$1]]',
		'toolsredirect-errcycleredirect': '無法自動修復：發現循環重新導向',
		'toolsredirect-refresh': '刷新',
		'toolsredirect-progresstitle': '重新導向創建進度',
		'toolsredirect-progresswaiting': '正在準備創建重新導向……',
		'toolsredirect-progresscreating': '正在創建第$1個重新導向（共$2個）',
		'toolsredirect-progressinterrupted': '創建過程中斷，請稍後重試。',
		'toolsredirect-progresscurrent': '當前頁面：$1',
		'toolsredirect-progressdone': '已創建$1個重新導向。',
		'toolsredirect-progressfailed': '共$1個重新導向，其中$2個創建失敗。',
		'toolsredirect-progressfailedlist': '創建失敗：$1',
		'toolsredirect-progressclose': '關閉',
	} satisfies Record<MessageKey, string>;

	if (['zh-hant', 'zh-hk', 'zh-mo', 'zh-tw'].includes(wgUserLanguage)) {
		mw.messages.set(DEFAULT_MESSAGES_HANT);
	} else {
		mw.messages.set(DEFAULT_MESSAGES_HANS);
	}
};

export {setMessages};
