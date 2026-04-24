<script lang="ts">
	import { app } from '$lib/stores.svelte';
	import { docs, uiStrings } from '$lib/content';
	import TopBar from '$lib/components/TopBar.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Progress from '$lib/components/Progress.svelte';
	import ContentsSheet from '$lib/components/ContentsSheet.svelte';

	const t = $derived(uiStrings[app.lang]);
	const doc = $derived(docs[app.lang]);
</script>

<Progress />

<div class="shell">
	<Sidebar />

	<div class="main">
		<TopBar />

		<main class="main__inner">
			<Hero />

			<article class="prose">
				{@html doc.html}
			</article>

			<footer class="foot">
				<span>© Sơn · BigSmall AI · {t.openingDate}</span>
				<span>
					<a href="https://bigsmallai.com" target="_blank" rel="noopener noreferrer">
						bigsmallai.com
					</a>
				</span>
			</footer>
		</main>
	</div>
</div>

<ContentsSheet />
