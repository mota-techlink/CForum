import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { getUser, logout, type User } from '@/lib/auth';
import { getTheme, toggleTheme, type Theme } from '@/lib/theme';
import { LANGS, useI18n } from '@/lib/i18n';
import { Check, Home, Languages, LogIn, LogOut, Moon, Settings, Shield, Sun, User as UserIcon, UserPlus } from 'lucide-react';

export function SiteHeader({
	currentUser,
	onLogout
}: {
	currentUser: User | null;
	onLogout?: () => void;
}) {
	const user = currentUser ?? getUser();
	const [theme, setTheme] = React.useState<Theme>(() => getTheme());
	const { lang, setLang, t } = useI18n();
	const [langOpen, setLangOpen] = React.useState(false);
	const langWrapRef = React.useRef<HTMLDivElement | null>(null);

	React.useEffect(() => {
		function onThemeChange(e: Event) {
			const next = (e as CustomEvent).detail;
			if (next === 'light' || next === 'dark') setTheme(next);
		}
		window.addEventListener('theme-change', onThemeChange as any);
		setTheme(getTheme());
		return () => window.removeEventListener('theme-change', onThemeChange as any);
	}, []);

	React.useEffect(() => {
		if (!langOpen) return;
		function onPointerDown(e: MouseEvent | TouchEvent) {
			const el = langWrapRef.current;
			if (!el) return;
			if (e.target instanceof Node && !el.contains(e.target)) setLangOpen(false);
		}
		function onKeyDown(e: KeyboardEvent) {
			if (e.key === 'Escape') setLangOpen(false);
		}
		document.addEventListener('mousedown', onPointerDown);
		document.addEventListener('touchstart', onPointerDown);
		document.addEventListener('keydown', onKeyDown);
		return () => {
			document.removeEventListener('mousedown', onPointerDown);
			document.removeEventListener('touchstart', onPointerDown);
			document.removeEventListener('keydown', onKeyDown);
		};
	}, [langOpen]);

	return (
		<header className="w-full border-b bg-background">
			<div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
				<a
					href="/"
					className="inline-flex items-center justify-center rounded-md border border-transparent p-2 text-foreground hover:bg-muted/40"
				>
					<Home className="h-5 w-5" />
					<span className="sr-only">{t('主页')}</span>
				</a>
				<div className="flex items-center gap-2">
					{/* 语言切换：图标 + 下拉框 */}
					<div className="relative" ref={langWrapRef}>
						<Button
							type="button"
							variant="ghost"
							size="sm"
							aria-haspopup="menu"
							aria-expanded={langOpen}
							title={t('选择语言')}
							onClick={() => setLangOpen((open) => !open)}
						>
							<Languages className="h-4 w-4" />
							<span className="sr-only">{t('选择语言')}</span>
						</Button>
						{langOpen ? (
							<div
								role="menu"
								aria-label={t('语言')}
								className="absolute right-0 z-50 mt-1 w-40 overflow-hidden rounded-md border bg-background py-1 shadow-md"
							>
								{LANGS.map((option) => (
									<button
										key={option.code}
										type="button"
										role="menuitemradio"
										aria-checked={lang === option.code}
										className="flex w-full items-center justify-between px-3 py-2 text-sm hover:bg-muted"
										onClick={() => {
											setLang(option.code);
											setLangOpen(false);
										}}
									>
										<span>{option.label}</span>
										{lang === option.code ? <Check className="h-4 w-4" /> : null}
									</button>
								))}
							</div>
						) : null}
					</div>
					<Button type="button" variant="ghost" size="sm" onClick={toggleTheme}>
						{theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
						<span className="sr-only">{t('切换主题')}</span>
					</Button>
					{user ? (
						<>
							<span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
								{user.avatar_url ? (
									<img
										src={user.avatar_url}
										alt=""
										className="h-7 w-7 rounded-full object-cover"
										loading="lazy"
										referrerPolicy="no-referrer"
									/>
								) : (
									<span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-muted text-[10px] text-muted-foreground">
										<UserIcon className="h-4 w-4" />
									</span>
								)}
								<span>
									{t('欢迎')}{lang === 'en' ? ', ' : '，'}<span className="text-foreground">{user.username}</span>
								</span>
								{user.role === 'admin' ? (
									<span className="inline-flex items-center gap-1 rounded border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-medium text-indigo-700 dark:text-indigo-300">
										<Shield className="h-3 w-3" />
										<span className="sr-only">{t('管理员')}</span>
									</span>
								) : null}
							</span>
							{user.role === 'admin' ? (
								<Button asChild variant="ghost" size="sm">
									<a href="/admin">
										<Shield className="h-4 w-4" />
										<span className="sr-only">{t('管理后台')}</span>
									</a>
								</Button>
							) : null}
							<Button asChild variant="ghost" size="sm">
								<a href="/settings">
									<Settings className="h-4 w-4" />
									<span className="sr-only">{t('设置')}</span>
								</a>
							</Button>
							<Separator orientation="vertical" className="h-6" />
							<Button
								variant="destructive"
								size="sm"
								onClick={() => {
									logout();
									onLogout?.();
									window.location.href = '/';
								}}
							>
								<LogOut className="h-4 w-4" />
								<span className="sr-only">{t('退出')}</span>
							</Button>
						</>
					) : (
						<>
							<Button asChild variant="ghost" size="sm">
								<a href="/login">
									<LogIn className="h-4 w-4" />
									<span className="sr-only">{t('登录')}</span>
								</a>
							</Button>
							<Button asChild size="sm">
								<a href="/register">
									<UserPlus className="h-4 w-4" />
									<span className="sr-only">{t('注册')}</span>
								</a>
							</Button>
						</>
					)}
				</div>
			</div>
		</header>
	);
}
