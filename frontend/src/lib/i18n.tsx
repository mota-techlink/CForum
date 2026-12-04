import * as React from 'react';

import { commonStrings } from '@/lib/i18n/common';
import { indexStrings } from '@/lib/i18n/index';
import { postStrings } from '@/lib/i18n/post';
import { authStrings } from '@/lib/i18n/auth';
import { settingsStrings } from '@/lib/i18n/settings';
import { adminStrings } from '@/lib/i18n/admin';

export type Lang = 'zh-CN' | 'en';

export type LangOption = { code: Lang; label: string; short: string };

export const LANGS: LangOption[] = [
	{ code: 'zh-CN', label: '简体中文', short: '中' },
	{ code: 'en', label: 'English', short: 'EN' }
];

const DEFAULT_LANG: Lang = 'zh-CN';
const STORAGE_KEY = 'lang';

/**
 * 词典以「中文原文」为 key：zh-CN 直接返回 key 本身，
 * 未翻译的条目会自然回退为中文，不会出现空白。
 */
const DICT: Record<string, string> = {
	...commonStrings,
	...indexStrings,
	...postStrings,
	...authStrings,
	...settingsStrings,
	...adminStrings
};

export function isLang(value: unknown): value is Lang {
	return value === 'zh-CN' || value === 'en';
}

function detectLang(): Lang {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (isLang(stored)) return stored;
	} catch {}
	const candidates = (navigator.languages && navigator.languages.length
		? navigator.languages
		: [navigator.language]
	).filter(Boolean) as string[];
	for (const item of candidates) {
		const code = item.toLowerCase();
		if (code.startsWith('zh')) return 'zh-CN';
		if (code.startsWith('en')) return 'en';
	}
	return DEFAULT_LANG;
}

export function getLang(): Lang {
	return detectLang();
}

export function applyLang(lang: Lang) {
	document.documentElement.lang = lang;
	try {
		localStorage.setItem(STORAGE_KEY, lang);
	} catch {}
	window.dispatchEvent(new CustomEvent('lang-change', { detail: lang }));
}

export function translate(lang: Lang, text: string): string {
	if (lang === 'zh-CN') return text;
	return DICT[text] ?? text;
}

/** 非 React 模块（lib/api.ts 等）使用的即时翻译，读取当前语言快照。 */
export function tr(text: string): string {
	return translate(getLang(), text);
}

type I18nValue = {
	lang: Lang;
	setLang: (lang: Lang) => void;
	t: (text: string) => string;
};

const I18nContext = React.createContext<I18nValue>({
	lang: DEFAULT_LANG,
	setLang: () => {},
	t: (text: string) => text
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
	const [lang, setLangState] = React.useState<Lang>(() => (typeof window === 'undefined' ? DEFAULT_LANG : detectLang()));
	const originalTitle = React.useRef<string>(typeof document === 'undefined' ? 'CForum' : document.title);

	React.useEffect(() => {
		document.documentElement.lang = lang;
	}, [lang]);

	// 页面标题形如「登录 - CForum」，按语言翻译前缀，无需每个页面单独处理
	React.useEffect(() => {
		const raw = originalTitle.current || 'CForum';
		const matched = raw.match(/^(.*?)\s+-\s+(.*)$/);
		document.title = matched ? `${translate(lang, matched[1])} - ${matched[2]}` : translate(lang, raw);
	}, [lang]);

	React.useEffect(() => {
		function onLangChange(e: Event) {
			const next = (e as CustomEvent).detail;
			if (isLang(next)) setLangState(next);
		}
		window.addEventListener('lang-change', onLangChange as any);
		return () => window.removeEventListener('lang-change', onLangChange as any);
	}, []);

	const value = React.useMemo<I18nValue>(
		() => ({
			lang,
			setLang: (next: Lang) => {
				setLangState(next);
				applyLang(next);
			},
			t: (text: string) => translate(lang, text)
		}),
		[lang]
	);

	return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
	return React.useContext(I18nContext);
}

export function initLang() {
	const lang = detectLang();
	document.documentElement.lang = lang;
	return lang;
}
