import { browser } from '$app/environment';
import { docs, type Lang } from './content';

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
	return 'en';
}

class AppState {
	theme: Theme = $state(readTheme());
	lang: Lang = $state(readLang());
	activeSectionId: string | null = $state(null);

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
		const prevLang = this.lang;
		this.lang = next;
		if (browser) {
			localStorage.setItem('aiplan-lang', next);
			document.documentElement.lang = next;
		}

		// Keep the open modal in sync: find the same position in the new language.
		if (this.activeSectionId && prevLang !== next) {
			const prevSections = docs[prevLang].sections;
			const newSections = docs[next].sections;
			const idx = prevSections.findIndex((s) => s.id === this.activeSectionId);
			if (idx >= 0 && idx < newSections.length) {
				this.activeSectionId = newSections[idx].id;
				if (browser) {
					history.replaceState({ section: this.activeSectionId }, '', `#${this.activeSectionId}`);
				}
			}
		}
	}

	toggleLang() {
		this.setLang(this.lang === 'en' ? 'vi' : 'en');
	}

	openSection(id: string) {
		this.activeSectionId = id;
		if (browser) {
			document.body.style.overflow = 'hidden';
			if (location.hash !== `#${id}`) {
				history.pushState({ section: id }, '', `#${id}`);
			}
		}
	}

	closeSection() {
		this.activeSectionId = null;
		if (browser) {
			document.body.style.overflow = '';
			if (location.hash) {
				history.pushState({}, '', location.pathname + location.search);
			}
		}
	}

	initFromHash() {
		if (!browser) return;
		const hash = location.hash.replace(/^#/, '');
		if (!hash) return;
		const section = docs[this.lang].sections.find((s) => s.id === hash);
		if (section) {
			this.activeSectionId = section.id;
			document.body.style.overflow = 'hidden';
		}
	}

	syncFromHash() {
		if (!browser) return;
		const hash = location.hash.replace(/^#/, '');
		if (!hash) {
			if (this.activeSectionId) this.closeSection();
			return;
		}
		const section = docs[this.lang].sections.find((s) => s.id === hash);
		if (section && section.id !== this.activeSectionId) {
			this.activeSectionId = section.id;
			document.body.style.overflow = 'hidden';
		}
	}
}

export const app = new AppState();
