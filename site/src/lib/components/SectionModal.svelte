<script lang="ts">
	import type { Section } from '$lib/markdown';
	import { app } from '$lib/stores.svelte';
	import { docs, uiStrings } from '$lib/content';
	import Icon from './Icon.svelte';
	import SectionVisual from './SectionVisual.svelte';
	import { onMount, tick } from 'svelte';

	const t = $derived(uiStrings[app.lang]);
	const doc = $derived(docs[app.lang]);

	const section = $derived<Section | null>(
		doc.sections.find((s) => s.id === app.activeSectionId) ?? null
	);

	const idx = $derived(
		section ? doc.sections.findIndex((s) => s.id === section.id) : -1
	);
	const prev = $derived(idx > 0 ? doc.sections[idx - 1] : null);
	const next = $derived(
		idx >= 0 && idx < doc.sections.length - 1 ? doc.sections[idx + 1] : null
	);

	let bodyEl = $state<HTMLElement | null>(null);

	$effect(() => {
		// Reset scroll whenever the active section changes
		void app.activeSectionId;
		if (bodyEl) {
			tick().then(() => {
				if (bodyEl) bodyEl.scrollTop = 0;
			});
		}
	});

	onMount(() => {
		function onKey(e: KeyboardEvent) {
			if (!app.activeSectionId) return;
			if (e.key === 'Escape') {
				e.preventDefault();
				app.closeSection();
			} else if (e.key === 'ArrowLeft' && prev) {
				e.preventDefault();
				app.openSection(prev.id);
			} else if (e.key === 'ArrowRight' && next) {
				e.preventDefault();
				app.openSection(next.id);
			}
		}
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});
</script>

{#if section}
	<div class="modal-scrim" role="presentation" onclick={() => app.closeSection()}></div>

	<div
		class="modal"
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-title"
	>
		<header class="modal__head">
			<div class="modal__head-left">
				<span class="modal__num">
					{section.number ? section.number.padStart(2, '0') : '·'}
				</span>
				<h2 class="modal__title" id="modal-title">{section.label}</h2>
			</div>
			<button
				class="icon-btn"
				type="button"
				aria-label={t.close}
				onclick={() => app.closeSection()}
			>
				<Icon name="close" />
			</button>
		</header>

		<div class="modal__body prose" bind:this={bodyEl}>
			<SectionVisual {section} />
			{@html section.html}
		</div>

		<footer class="modal__foot">
			<button
				class="modal__nav"
				type="button"
				disabled={!prev}
				onclick={() => prev && app.openSection(prev.id)}
				aria-label={prev ? `${t.previous}: ${prev.label}` : t.previous}
			>
				<span class="modal__nav-arrow" aria-hidden="true">←</span>
				<span class="modal__nav-text">
					<span class="modal__nav-label">{t.previous}</span>
					<span class="modal__nav-title">{prev ? prev.label : ''}</span>
				</span>
			</button>
			<button
				class="modal__nav modal__nav--right"
				type="button"
				disabled={!next}
				onclick={() => next && app.openSection(next.id)}
				aria-label={next ? `${t.next}: ${next.label}` : t.next}
			>
				<span class="modal__nav-text">
					<span class="modal__nav-label">{t.next}</span>
					<span class="modal__nav-title">{next ? next.label : ''}</span>
				</span>
				<span class="modal__nav-arrow" aria-hidden="true">→</span>
			</button>
		</footer>
	</div>
{/if}
