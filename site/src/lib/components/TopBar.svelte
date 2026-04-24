<script lang="ts">
	import { app } from '$lib/stores.svelte';
	import { uiStrings } from '$lib/content';
	import ThemeToggle from './ThemeToggle.svelte';
	import LangToggle from './LangToggle.svelte';
	import DownloadButton from './DownloadButton.svelte';

	const t = $derived(uiStrings[app.lang]);
</script>

<header class="topbar">
	<a class="topbar__brand" href="/">
		<span class="topbar__brand-mark">AI</span>
		<span>
			<span class="topbar__title">
				{app.lang === 'en' ? 'AI Plan' : 'Kế hoạch AI'}
			</span>
			<span class="topbar__title-sub" style="display: block">
				{t.heroKicker}
			</span>
		</span>
	</a>

	<div class="topbar__spacer"></div>

	<div class="topbar__controls">
		<DownloadButton />
		<LangToggle />
		<ThemeToggle />
	</div>
</header>
