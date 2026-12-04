/**
 * 公共词典：导航栏、页面外壳、通用提示、API 层错误文案。
 * key = 中文原文（zh-CN 直接返回 key），value = English。
 * 注意：key 必须与源码里的原文逐字一致（含全角标点）。
 */
export const commonStrings: Record<string, string> = {
	// 导航栏
	'主页': 'Home',
	'切换主题': 'Toggle theme',
	'选择语言': 'Change language',
	'语言': 'Language',
	'欢迎': 'Welcome',
	'管理员': 'Admin',
	'管理后台': 'Admin panel',
	'设置': 'Settings',
	'退出': 'Sign out',
	'退出登录': 'Sign out',
	'登录': 'Sign in',
	'注册': 'Sign up',

	// 通用状态与提示
	'加载中': 'Loading',
	'加载中...': 'Loading...',
	'保存中...': 'Saving...',
	'提交中...': 'Submitting...',
	'处理中...': 'Processing...',
	'保存成功': 'Saved',
	'操作成功': 'Success',
	'操作失败': 'Operation failed',
	'删除成功': 'Deleted',
	'复制成功': 'Copied',
	'复制失败': 'Copy failed',
	'复制': 'Copy',
	'删除': 'Delete',
	'保存': 'Save',
	'保存修改': 'Save changes',
	'取消': 'Cancel',
	'确认': 'Confirm',
	'关闭': 'Close',
	'返回': 'Back',
	'上一页': 'Previous',
	'下一页': 'Next',
	'跳转': 'Go',
	'刷新': 'Refresh',
	'搜索': 'Search',
	'全部': 'All',
	'未分类': 'Uncategorized',
	'暂无数据': 'No data',
	'未知错误': 'Unknown error',
	'请求失败': 'Request failed',
	'网络错误': 'Network error',
	'登录已过期，请重新登录': 'Session expired, please sign in again',
	'Turnstile 脚本加载失败': 'Failed to load Turnstile script',
	'无法加载站点配置': 'Failed to load site configuration',
	'评论': 'Comment',
	'标题': 'Title',
	'内容': 'Content',

	// 页面标题前缀（<title>xx - CForum</title>）
	'忘记密码': 'Forgot password',
	'重置密码': 'Reset password',
	'帖子': 'Post'
};
