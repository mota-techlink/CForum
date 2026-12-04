import '@/styles/globals.css';
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { initTheme } from '@/lib/theme';
import { I18nProvider, initLang } from '@/lib/i18n';
import { DialogProvider } from '@/components/app-dialog';

export function mount(nodeId: string, element: React.ReactNode) {
	initTheme();
	initLang();
	const el = document.getElementById(nodeId);
	if (!el) throw new Error(`Missing root element #${nodeId}`);
	createRoot(el).render(
		<React.StrictMode>
			<I18nProvider>
				<DialogProvider>{element}</DialogProvider>
			</I18nProvider>
		</React.StrictMode>
	);
}
