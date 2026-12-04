/**
 * 首页（帖子列表 / 发帖 / 分页）词典。
 * key = 中文原文（zh-CN 直接返回 key），value = English。
 * 注意：key 必须与源码里的原文逐字一致（含全角标点、省略号）。
 */
export const indexStrings: Record<string, string> = {
	// 数据加载与提示
	'加载帖子失败': 'Failed to load posts',
	'邮箱验证成功，现在可以登录。': 'Email verified. You can sign in now.',
	'邮箱更换成功。': 'Email changed successfully.',
	'确定要删除这个帖子吗？此操作无法撤销。': 'Delete this post? This action cannot be undone.',

	// 表单校验
	'标题': 'Title',
	'内容': 'Content',
	'标题过长 (最多 30 字符)': 'Title is too long (max 30 characters)',
	'内容过长 (最多 3000 字符)': 'Content is too long (max 3000 characters)',
	'请完成验证码验证': 'Please complete the captcha verification',

	// 页头与筛选
	'由 Cloudflare Workers、Pages、D1、R2 提供服务。': 'Powered by Cloudflare Workers, Pages, D1 and R2.',
	'分类': 'Category',
	'全部': 'All',
	'未分类': 'Uncategorized',
	'排序': 'Sort',
	'最新发布': 'Newest first',
	'最早发布': 'Oldest first',
	'最多点赞': 'Most liked',
	'最多评论': 'Most commented',
	'最多观看': 'Most viewed',
	'搜索标题/内容': 'Search title/content',
	'搜索': 'Search',
	'清除': 'Clear',
	'刷新': 'Refresh',

	// 发帖卡片
	'发布新帖': 'New post',
	'收起': 'Collapse',
	'展开': 'Expand',
	'点击右侧按钮展开编辑器。': 'Click the button on the right to open the editor.',
	'分类 (可选)': 'Category (optional)',
	'无分类': 'No category',
	'内容 (支持 Markdown)': 'Content (Markdown supported)',
	'快捷键：Ctrl+1/2/3、Ctrl+B/I/U、Ctrl+K、Ctrl+Shift+K':
		'Shortcuts: Ctrl+1/2/3, Ctrl+B/I/U, Ctrl+K, Ctrl+Shift+K',
	'关闭预览': 'Close preview',
	'打开预览': 'Open preview',
	'Ctrl+T 表格，Ctrl+Shift+M 公式，Ctrl+Shift+Q 引用，Alt+Shift+5 删除线':
		'Ctrl+T table, Ctrl+Shift+M formula, Ctrl+Shift+Q quote, Alt+Shift+5 strikethrough',
	'预览': 'Preview',
	'上传图片': 'Upload image',
	'文件过大 (最大 2MB)': 'File is too large (max 2MB)',
	'上传失败': 'Upload failed',
	'上传中…': 'Uploading…',
	'发布中...': 'Publishing...',
	'发布': 'Publish',
	'登录': 'Sign in',
	'后可发布、点赞和评论。': 'to publish, like and comment.',

	// 列表状态与帖子卡片
	'加载中...': 'Loading...',
	'暂无帖子': 'No posts yet',
	'置顶': 'Pinned',
	'更多': 'More',
	'取消置顶': 'Unpin',
	'删除': 'Delete',
	'移动到分类': 'Move to category',
	'管理员': 'Admin',

	// 分页
	'上一页': 'Previous',
	'下一页': 'Next',
	'第': 'Page',
	'页': '', // 「第 x / y 页」→「Page x / y」，英文无对应后缀
	'跳页': 'Go to page',
	'跳转': 'Go'
};
