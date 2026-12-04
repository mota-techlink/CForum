/**
 * 管理后台页词典。
 * key = 中文原文（zh-CN 直接返回 key），value = English。
 */
export const adminStrings: Record<string, string> = {
	// 页面头部
	'站点设置、分类与用户管理': 'Manage site settings, categories and users',
	'无权限访问': 'Access denied',
	'无权限访问管理后台': 'You do not have permission to access the admin panel',

	// 统计
	'统计': 'Statistics',
	'用户': 'Users',
	'用户数': 'Users',
	'帖子数': 'Posts',
	'评论数': 'Comments',

	// 站点设置
	'站点设置': 'Site settings',
	'启用 Cloudflare Turnstile': 'Enable Cloudflare Turnstile',
	'删除账号时通知用户': 'Notify the user when their account is deleted',
	'修改用户名时通知用户': 'Notify the user when their username is changed',
	'修改头像时通知用户': 'Notify the user when their avatar is changed',
	'手动验证通过时通知用户': 'Notify the user when they are manually verified',
	'保存设置': 'Save settings',
	'设置已保存': 'Settings saved',

	// 分类管理
	'分类管理': 'Categories',
	'分类名称': 'Category name',
	'添加': 'Add',
	'暂无分类': 'No categories yet',
	'确定删除此分类？': 'Delete this category?',

	// 用户管理
	'用户管理': 'User management',
	'角色': 'Role',
	'已验证': 'Verified',
	'操作': 'Actions',
	'是': 'Yes',
	'否': 'No',
	'验证': 'Verify',
	'重发': 'Resend',
	'确定删除此用户？': 'Delete this user?',
	'确认手动验证此用户？': 'Manually verify this user?',
	'重新发送验证邮件？': 'Resend the verification email?',
	'已发送': 'Sent',

	// 编辑用户对话框
	'编辑用户': 'Edit user',
	'修改用户名/邮箱/头像/密码': 'Change username / email / avatar / password',
	'新密码 (留空不变)': 'New password (leave blank to keep current)'
};
