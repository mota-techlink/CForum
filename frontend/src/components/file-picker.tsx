import * as React from 'react';

import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';

/** 允许上传的类型：图片 + 常见文档/文本/压缩包 */
export const UPLOAD_ACCEPT =
	'image/png,image/jpeg,image/gif,image/webp,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.csv,.json,.zip';

export function FilePicker({
	label,
	accept = UPLOAD_ACCEPT,
	disabled,
	onFile
}: {
	label: string;
	accept?: string;
	disabled?: boolean;
	onFile: (file: File) => void;
}) {
	const { t } = useI18n();
	const inputRef = React.useRef<HTMLInputElement | null>(null);
	const [fileName, setFileName] = React.useState('');

	return (
		<div className="space-y-2">
			<div className="text-sm font-medium text-muted-foreground">{label}</div>
			<div className="flex flex-wrap items-center gap-2">
				<input
					ref={inputRef}
					type="file"
					accept={accept}
					className="sr-only"
					tabIndex={-1}
					onChange={(e) => {
						const file = e.target.files?.[0];
						e.target.value = '';
						if (!file) return;
						setFileName(file.name);
						onFile(file);
					}}
				/>
				<Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => inputRef.current?.click()}>
					{t('选择文件')}
				</Button>
				<span className="break-all text-sm text-muted-foreground">{fileName || t('未选择任何文件')}</span>
			</div>
		</div>
	);
}
