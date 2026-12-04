import * as React from 'react';

import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle
} from '@/components/ui/dialog';
import { useI18n } from '@/lib/i18n';

type ConfirmOptions = {
	title?: string;
	description: string;
	confirmText?: string;
	cancelText?: string;
	destructive?: boolean;
};

type DialogApi = {
	confirm: (options: ConfirmOptions) => Promise<boolean>;
	alert: (description: string, title?: string) => Promise<void>;
};

const DialogContext = React.createContext<DialogApi | null>(null);

export function useDialog(): DialogApi {
	const ctx = React.useContext(DialogContext);
	if (!ctx) throw new Error('useDialog must be used inside <DialogProvider>');
	return ctx;
}

type DialogState = {
	open: boolean;
	mode: 'confirm' | 'alert';
	title?: string;
	description: string;
	confirmText?: string;
	cancelText?: string;
	destructive?: boolean;
	resolve?: (value: boolean) => void;
};

export function DialogProvider({ children }: { children: React.ReactNode }) {
	const { t } = useI18n();
	const [state, setState] = React.useState<DialogState>({ open: false, mode: 'alert', description: '' });

	const close = React.useCallback((result: boolean) => {
		setState((prev) => {
			prev.resolve?.(result);
			return { ...prev, open: false, resolve: undefined };
		});
	}, []);

	const api = React.useMemo<DialogApi>(
		() => ({
			confirm(options: ConfirmOptions) {
				return new Promise<boolean>((resolve) => {
					setState({
						open: true,
						mode: 'confirm',
						title: options.title,
						description: options.description,
						confirmText: options.confirmText,
						cancelText: options.cancelText,
						destructive: options.destructive,
						resolve
					});
				});
			},
			alert(description: string, title?: string) {
				return new Promise<void>((resolve) => {
					setState({
						open: true,
						mode: 'alert',
						title,
						description,
						resolve: () => resolve()
					});
				});
			}
		}),
		[]
	);

	return (
		<DialogContext.Provider value={api}>
			{children}
			<Dialog open={state.open} onOpenChange={(open) => (!open ? close(false) : undefined)}>
				<DialogContent className="max-w-sm">
					<DialogHeader>
						<DialogTitle>{state.title || (state.mode === 'confirm' ? t('请确认') : t('提示'))}</DialogTitle>
						<DialogDescription className="whitespace-pre-wrap break-words">{state.description}</DialogDescription>
					</DialogHeader>
					<DialogFooter className="flex flex-row justify-end gap-2">
						{state.mode === 'confirm' ? (
							<Button variant="outline" onClick={() => close(false)}>
								{state.cancelText || t('取消')}
							</Button>
						) : null}
						<Button variant={state.destructive ? 'destructive' : 'default'} onClick={() => close(true)}>
							{state.confirmText || t('确定')}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</DialogContext.Provider>
	);
}
