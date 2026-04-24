<script lang="ts">
	import { app } from '$lib/stores.svelte';
	import { uiStrings } from '$lib/content';
	import Icon from './Icon.svelte';

	const t = $derived(uiStrings[app.lang]);
	const href = $derived(
		app.lang === 'vi'
			? '/downloads/ai-venture-plan-vi.docx'
			: '/downloads/ai-venture-plan.docx'
	);
	const filename = $derived(
		app.lang === 'vi' ? 'ai-venture-plan-vi.docx' : 'ai-venture-plan.docx'
	);
</script>

<a
	class="icon-btn icon-btn--download"
	{href}
	download={filename}
	title={t.download}
	aria-label={t.download}
>
	<Icon name="download" />
	<span class="icon-btn__label">DOCX</span>
</a>

<style>
	.icon-btn__label {
		font-weight: 600;
		letter-spacing: 0.04em;
		font-size: 0.74rem;
	}

	@media (max-width: 520px) {
		.icon-btn__label {
			display: none;
		}
	}
</style>
