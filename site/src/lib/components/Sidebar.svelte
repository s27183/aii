<script lang="ts">
	import { app } from '$lib/stores.svelte';
	import { docs, uiStrings } from '$lib/content';
	import { onMount, untrack } from 'svelte';

	const t = $derived(uiStrings[app.lang]);
	const toc = $derived(docs[app.lang].toc);

	let observer: IntersectionObserver | null = null;

	function observe() {
		if (typeof window === 'undefined') return;
		if (observer) observer.disconnect();
		const headings = Array.from(
			document.querySelectorAll<HTMLElement>('.prose h2[id], .prose h3[id]')
		);
		if (headings.length === 0) return;

		const visible = new Map<string, number>();
		observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					const id = entry.target.id;
					if (entry.isIntersecting) {
						visible.set(id, entry.intersectionRatio);
					} else {
						visible.delete(id);
					}
				}
				if (visible.size === 0) return;
				let best: string = '';
				let bestTop = Number.POSITIVE_INFINITY;
				for (const id of visible.keys()) {
					const el = document.getElementById(id);
					if (!el) continue;
					const top = el.getBoundingClientRect().top;
					if (top < bestTop) {
						bestTop = top;
						best = id;
					}
				}
				if (best) app.activeId = best;
			},
			{
				rootMargin: '-80px 0px -65% 0px',
				threshold: [0, 0.25, 0.5, 1]
			}
		);
		for (const el of headings) observer.observe(el);
	}

	onMount(() => {
		observe();
		return () => observer?.disconnect();
	});

	$effect(() => {
		void app.lang;
		untrack(() => {
			queueMicrotask(() => observe());
		});
	});
</script>

<aside class="sidebar" aria-label={t.contents}>
	<div class="sidebar__brand">
		<div class="sidebar__brand-title">
			{app.lang === 'en' ? 'AI Plan' : 'Kế hoạch AI'}
		</div>
		<div class="sidebar__brand-sub">
			{t.heroKicker}
		</div>
		<div class="sidebar__byline">
			<span>Sơn · son@bigsmallai.com</span>
			<span>{t.openingDate}</span>
			<span>{t.readTime}</span>
		</div>
	</div>

	<div class="sidebar__heading">{t.contents}</div>

	<nav class="sidebar__nav" aria-label={t.contents}>
		{#each toc as entry (entry.id)}
			{@const isNumbered = /^\d+\./.test(entry.text)}
			{@const num = isNumbered ? entry.text.match(/^(\d+)\./)?.[1] ?? '' : ''}
			{@const label = isNumbered ? entry.text.replace(/^\d+\.\s*/, '') : entry.text}
			<a
				class="sidebar__link"
				class:sidebar__link--active={app.activeId === entry.id ||
					entry.children.some((c) => c.id === app.activeId)}
				href={`#${entry.id}`}
			>
				{#if num}
					<span class="sidebar__num">{num.padStart(2, '0')}</span>
				{:else}
					<span class="sidebar__num">—</span>
				{/if}
				<span>{label}</span>
			</a>
		{/each}
	</nav>
</aside>
