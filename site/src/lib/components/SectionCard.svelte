<script lang="ts">
	import type { Section } from '$lib/markdown';
	import { app } from '$lib/stores.svelte';
	import { uiStrings, docs } from '$lib/content';

	type Props = {
		section: Section;
		summary: string;
		variant: 'hero' | 'pillars' | 'default';
		index: number;
	};

	let { section, summary, variant, index }: Props = $props();

	const t = $derived(uiStrings[app.lang]);
	const doc = $derived(docs[app.lang]);

	function open() {
		app.openSection(section.id);
	}
</script>

<button
	class="card"
	class:card--hero={variant === 'hero'}
	class:card--pillars={variant === 'pillars'}
	type="button"
	style:--i={index}
	onclick={open}
	aria-label={`${section.title} — ${t.readMore}`}
>
	{#if variant === 'hero'}
		<div class="card__head card__head--hero">
			<span class="card__kicker">{t.heroKicker}</span>
		</div>
		<h2 class="card__title card__title--hero">{doc.title}</h2>
		<p class="card__summary card__summary--hero">{t.heroTagline}</p>
		<div class="card__meta">
			<span>Sơn · son@bigsmallai.com</span>
			<span aria-hidden="true">·</span>
			<span>{t.openingDate}</span>
			<span aria-hidden="true">·</span>
			<span>{t.readTime}</span>
		</div>
		<div class="card__cta">
			<span>{t.readMore}</span>
			<span class="card__cta-arrow" aria-hidden="true">→</span>
		</div>
	{:else if variant === 'pillars'}
		<div class="card__head">
			<span class="card__num">
				{section.number ? section.number.padStart(2, '0') : '·'}
			</span>
			<span class="card__kicker">{t.pillarOneName} · {t.pillarTwoName}</span>
		</div>
		<h2 class="card__title">{section.label}</h2>
		<p class="card__summary">{summary}</p>
		<div class="card__pillars">
			<div class="card__pillar card__pillar--1">
				<span class="card__pillar-num">I</span>
				<span class="card__pillar-name">{t.pillarOneName}</span>
				<span class="card__pillar-blurb">{t.pillarOneBlurb}</span>
			</div>
			<div class="card__pillar card__pillar--2">
				<span class="card__pillar-num">II</span>
				<span class="card__pillar-name">{t.pillarTwoName}</span>
				<span class="card__pillar-blurb">{t.pillarTwoBlurb}</span>
			</div>
		</div>
		<div class="card__cta">
			<span>{t.readMore}</span>
			<span class="card__cta-arrow" aria-hidden="true">→</span>
		</div>
	{:else}
		<div class="card__head">
			<span class="card__num">
				{section.number ? section.number.padStart(2, '0') : '·'}
			</span>
		</div>
		<h2 class="card__title">{section.label}</h2>
		<p class="card__summary">{summary}</p>
		<div class="card__cta">
			<span>{t.readMore}</span>
			<span class="card__cta-arrow" aria-hidden="true">→</span>
		</div>
	{/if}
</button>
