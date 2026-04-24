import { browser } from '$app/environment';
import type { Lang } from './content';

type Theme = 'light' | 'dark';

function readTheme(): Theme {
	if (!browser) return 'light';
	const stored = localStorage.getItem('aiplan-theme');
	if (stored === 'dark' || stored === 'light') return stored;
	return 'light';
}

function readLang(): Lang {
	if (!browser) return 'en';
	const stored = localStorage.getItem('aiplan-lang');
	if (stored === 'en' || stored === 'vi') return stored;
	const nav = navigator.language || '';
	return nav.toLowerCase().startsWith('vi') ? 'vi' : 'en';
}

class AppState {
	theme: Theme = $state(readTheme());
	lang: Lang = $state(readLang());
	menuOpen = $state(false);
	sheetOpen = $state(false);
	activeId = $state('');

	setTheme(next: Theme) {
		this.theme = next;
		if (browser) {
			localStorage.setItem('aiplan-theme', next);
			document.documentElement.dataset.theme = next;
		}
	}

	toggleTheme() {
		this.setTheme(this.theme === 'light' ? 'dark' : 'light');
	}

	setLang(next: Lang) {
		this.lang = next;
		if (browser) {
			localStorage.setItem('aiplan-lang', next);
			document.documentElement.lang = next;
		}
	}

	toggleLang() {
		this.setLang(this.lang === 'en' ? 'vi' : 'en');
	}

	openMenu() {
		this.menuOpen = true;
	}
	closeMenu() {
		this.menuOpen = false;
	}

	openSheet() {
		this.sheetOpen = true;
		if (browser) document.body.style.overflow = 'hidden';
	}
	closeSheet() {
		this.sheetOpen = false;
		if (browser) document.body.style.overflow = '';
	}
}

export const app = new AppState();
