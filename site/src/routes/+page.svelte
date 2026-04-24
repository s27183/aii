<script lang="ts">
	import { app } from '$lib/stores.svelte';
	import { docs, summaries, uiStrings } from '$lib/content';
	import TopBar from '$lib/components/TopBar.svelte';
	import SectionCard from '$lib/components/SectionCard.svelte';
	import SectionModal from '$lib/components/SectionModal.svelte';
	import { onMount } from 'svelte';

	const doc = $derived(docs[app.lang]);
	const sums = $derived(summaries[app.lang]);
	const t = $derived(uiStrings[app.lang]);

	function variantFor(index: number, number: string | null): 'hero' | 'pillars' | 'default' {
		if (index === 0) return 'hero';
		if (number === '3') return 'pillars';
		return 'default';
	}

	onMount(() => {
		app.initFromHash();
		function onHash() {
			app.syncFromHash();
		}
		window.addEventListener('hashchange', onHash);
		window.addEventListener('popstate', onHash);
		return () => {
			window.removeEventListener('hashchange', onHash);
			window.removeEventListener('popstate', onHash);
		};
	});
</script>

<svelte:head>
	<title>{t.planTitle} · BigSmall AI × Innovation Centre</title>
	<meta name="description" content={t.heroTagline} />
</svelte:head>

<TopBar />

<main class="grid-page">
	<div class="grid-page__inner">
		<div class="cards">
			{#each doc.sections as section, i (section.id)}
				<SectionCard
					{section}
					summary={sums[section.origIndex] ?? ''}
					variant={variantFor(i, section.number)}
					index={i}
				/>
			{/each}
		</div>

		<footer class="foot">
			<span>© Sơn · BigSmall AI · {t.openingDate}</span>
			<span>
				<a href="https://bigsmallai.com" target="_blank" rel="noopener noreferrer">
					bigsmallai.com
				</a>
			</span>
		</footer>
	</div>
</main>

<SectionModal />
