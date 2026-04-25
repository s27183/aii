<script lang="ts">
	import type { Section } from '$lib/markdown';
	import HeroVisual from './visuals/HeroVisual.svelte';
	import PillarsVisual from './visuals/PillarsVisual.svelte';
	import CostsVisual from './visuals/CostsVisual.svelte';
	import ReadinessVisual from './visuals/ReadinessVisual.svelte';
	import ScopeVisual from './visuals/ScopeVisual.svelte';
	import ContextVisual from './visuals/ContextVisual.svelte';
	import DifferentiationVisual from './visuals/DifferentiationVisual.svelte';
	import TeamVisual from './visuals/TeamVisual.svelte';
	import RisksVisual from './visuals/RisksVisual.svelte';

	type Props = { section: Section };
	let { section }: Props = $props();

	// § 0 At-a-glance is the hero; § 1 (Scope) has no number in the source.
	const isHero = $derived(section.number === '0' || section.origIndex === 0);
	const isScope = $derived(section.number === null && section.origIndex === 1);
</script>

{#if isHero}
	<div class="section-visual"><HeroVisual /></div>
{:else if isScope}
	<div class="section-visual"><ScopeVisual /></div>
{:else if section.number === '2'}
	<div class="section-visual"><ContextVisual /></div>
{:else if section.number === '3'}
	<div class="section-visual"><PillarsVisual /></div>
{:else if section.number === '4'}
	<div class="section-visual"><DifferentiationVisual /></div>
{:else if section.number === '5'}
	<div class="section-visual"><ReadinessVisual /></div>
{:else if section.number === '6'}
	<div class="section-visual"><TeamVisual /></div>
{:else if section.number === '7'}
	<div class="section-visual"><CostsVisual /></div>
{:else if section.number === '8'}
	<div class="section-visual"><RisksVisual /></div>
{/if}

<style>
	.section-visual {
		margin: 0 0 1.75rem;
	}

	.section-visual :global(.viz) {
		margin: 0;
		padding: 0;
	}
</style>
