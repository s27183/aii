<script lang="ts">
	import { app } from '$lib/stores.svelte';

	function set(next: 'en' | 'vi') {
		app.setLang(next);
	}
</script>

<div class="lang-toggle" role="group" aria-label="Language">
	<button
		type="button"
		class:active={app.lang === 'en'}
		aria-pressed={app.lang === 'en'}
		onclick={() => set('en')}
	>
		EN
	</button>
	<button
		type="button"
		class:active={app.lang === 'vi'}
		aria-pressed={app.lang === 'vi'}
		onclick={() => set('vi')}
	>
		VI
	</button>
</div>

<style>
	.lang-toggle {
		display: inline-flex;
		border: 1px solid var(--border);
		border-radius: 999px;
		padding: 2px;
		background: var(--bg-elevated);
	}

	.lang-toggle button {
		height: 32px;
		padding: 0 0.85rem;
		border: 0;
		background: transparent;
		color: var(--text-muted);
		font-size: 0.78rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		cursor: pointer;
		border-radius: 999px;
		transition:
			background 140ms var(--ease),
			color 140ms var(--ease);
	}

	.lang-toggle button:hover {
		color: var(--text);
	}

	.lang-toggle button.active {
		background: var(--text);
		color: var(--bg-elevated);
	}
</style>
