/**
 * 帖子详情页词典：正文操作、评论、编辑区文案。
 * key = 中文原文（zh-CN 直接返回 key），value = English。
 * 注意：key 必须与源码里的原文逐字一致（含全角标点）。
 */
export const postStrings: Record<string, string> = {
	// 帖子主体
	'返回首页': 'Back to home',
	'帖子不存在': 'Post not found',
	'点赞': 'Like',
	'取消点赞': 'Unlike',
	'观看数': 'Views',
	'编辑': 'Edit',
	'取消编辑': 'Cancel editing',
	'更多': 'More',
	'置顶': 'Pin',
	'取消置顶': 'Unpin',
	'移动到分类': 'Move to category',

	// 编辑区
	'上传图片': 'Upload image',
	'上传中…': 'Uploading…',
	'上传失败': 'Upload failed',
	'文件过大 (最大 2MB)': 'File too large (max 2MB)',
	'预览': 'Preview',
	'打开预览': 'Open preview',
	'关闭预览': 'Close preview',
	'标题过长 (最多 30 字符)': 'Title is too long (max 30 characters)',
	'内容过长 (最多 3000 字符)': 'Content is too long (max 3000 characters)',

	// 评论区
	'评论': 'Comments',
	'暂无评论': 'No comments yet',
	'回复': 'Reply',
	'写下你的评论...': 'Write a comment...',
	'发布评论': 'Post comment',
	'发布中...': 'Posting...',
	'登录后评论': 'Sign in to comment',
	'评论过长 (最多 3000 字符)': 'Comment is too long (max 3000 characters)',
	'请完成验证码验证': 'Please complete the captcha verification',
	'确定要删除此评论吗？此操作无法撤销。': 'Delete this comment? This action cannot be undone.',
	'确定要删除这个帖子吗？此操作无法撤销。': 'Delete this post? This action cannot be undone.',

	// validateText 组合出的校验提示
	'评论不能为空': 'Comment cannot be empty',
	'评论不能为空（包含不可见字符）': 'Comment cannot be empty (contains invisible characters)',
	'评论包含非法隐形字符': 'Comment contains illegal invisible characters',
	'评论包含非法控制字符': 'Comment contains illegal control characters',
	'标题不能为空': 'Title cannot be empty',
	'标题不能为空（包含不可见字符）': 'Title cannot be empty (contains invisible characters)',
	'标题包含非法隐形字符': 'Title contains illegal invisible characters',
	'标题包含非法控制字符': 'Title contains illegal control characters',
	'内容不能为空': 'Content cannot be empty',
	'内容不能为空（包含不可见字符）': 'Content cannot be empty (contains invisible characters)',
	'内容包含非法隐形字符': 'Content contains illegal invisible characters',
	'内容包含非法控制字符': 'Content contains illegal control characters'
};
