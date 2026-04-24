<script lang="ts">
	import { app } from '$lib/stores.svelte';
	import { uiStrings } from '$lib/content';
	import Icon from './Icon.svelte';

	const t = $derived(uiStrings[app.lang]);
</script>

<button
	class="icon-btn"
	type="button"
	aria-label={t.theme}
	title={t.theme}
	onclick={() => app.toggleTheme()}
>
	{#if app.theme === 'light'}
		<Icon name="moon" />
	{:else}
		<Icon name="sun" />
	{/if}
</button>
