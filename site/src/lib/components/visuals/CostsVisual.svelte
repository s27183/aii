<script lang="ts">
	import { app } from '$lib/stores.svelte';

	const strings = {
		en: {
			pillar1: 'Pillar 1 · backend',
			pillar2: 'Pillar 2 · backend',
			unit1: 'per delivered deliverable',
			unit2: 'per delivered deliverable',
			note1: 'shared multi-tenant · to be measured in pilot',
			note2: '~$10 / report × 3× iteration multiplier',
			vs: 'vs.'
		},
		vi: {
			pillar1: 'Trụ cột 1 · backend',
			pillar2: 'Trụ cột 2 · backend',
			unit1: 'mỗi kết quả giao',
			unit2: 'mỗi kết quả giao',
			note1: 'dùng chung đa tenant · đo trong pilot',
			note2: '~10 USD/báo cáo × hệ số lặp 3×',
			vs: 'vs.'
		}
	} as const;

	const s = $derived(strings[app.lang]);
</script>

<figure class="viz viz--costs" aria-hidden="true">
	<div class="viz-cost viz-cost--1">
		<span class="viz-cost__pillar">{s.pillar1}</span>
		<div class="viz-cost__number viz-cost__number--fraction">
			<span class="viz-cost__much-less" aria-label="much less than">≪</span>
			<span class="viz-cost__currency">$</span>
			<span class="viz-cost__digits">30</span>
		</div>
		<span class="viz-cost__unit">{s.unit1}</span>
		<span class="viz-cost__note">{s.note1}</span>
	</div>

	<div class="viz-costs__sep" aria-hidden="true">
		<span class="viz-costs__sep-line"></span>
		<span class="viz-costs__sep-label">{s.vs}</span>
		<span class="viz-costs__sep-line"></span>
	</div>

	<div class="viz-cost viz-cost--2">
		<span class="viz-cost__pillar">{s.pillar2}</span>
		<div class="viz-cost__number">
			<span class="viz-cost__currency">$</span>
			<span class="viz-cost__digits">30</span>
		</div>
		<span class="viz-cost__unit">{s.unit2}</span>
		<span class="viz-cost__note">{s.note2}</span>
	</div>
</figure>

<style>
	.viz--costs {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: 1rem;
	}

	.viz-cost {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.25rem;
		padding: 1.2rem 1rem 1.35rem;
		border-radius: var(--radius);
		border: 1px solid;
		text-align: center;
	}

	.viz-cost--1 {
		background: var(--pillar-1-bg);
		border-color: var(--pillar-1-edge);
		color: var(--pillar-1-fg);
	}

	.viz-cost--2 {
		background: var(--pillar-2-bg);
		border-color: var(--pillar-2-edge);
		color: var(--pillar-2-fg);
	}

	.viz-cost__pillar {
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		opacity: 0.78;
	}

	.viz-cost__number {
		display: inline-flex;
		align-items: flex-start;
		gap: 0.08em;
		margin: 0.15rem 0 0.2rem;
		line-height: 0.95;
		font-family: var(--font-sans);
		font-weight: 700;
		font-feature-settings:
			'tnum' on,
			'lnum' on;
		font-variant-numeric: tabular-nums lining-nums;
	}

	.viz-cost__currency {
		font-size: 1.6rem;
		opacity: 0.65;
		padding-top: 0.35rem;
		letter-spacing: -0.02em;
	}

	.viz-cost__digits {
		font-size: clamp(3.5rem, 8vw, 5rem);
		letter-spacing: -0.05em;
	}

	.viz-cost__number--fraction .viz-cost__digits,
	.viz-cost__number--fraction .viz-cost__currency {
		opacity: 0.55;
	}

	.viz-cost__much-less {
		font-size: clamp(2.6rem, 6vw, 3.6rem);
		line-height: 1;
		padding-top: 0.2rem;
		margin-right: 0.1em;
		font-weight: 500;
		letter-spacing: -0.02em;
	}

	.viz-cost__unit {
		font-size: 0.88rem;
		font-weight: 500;
		opacity: 0.85;
	}

	.viz-cost__note {
		margin-top: 0.35rem;
		font-size: 0.72rem;
		opacity: 0.68;
		font-family: var(--font-mono);
	}

	.viz-costs__sep {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.3rem;
		color: var(--text-subtle);
	}

	.viz-costs__sep-line {
		display: block;
		width: 1px;
		height: 28px;
		background: var(--border-strong);
	}

	.viz-costs__sep-label {
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	@media (max-width: 560px) {
		.viz--costs {
			grid-template-columns: 1fr;
			gap: 0.4rem;
		}

		.viz-costs__sep {
			flex-direction: row;
			padding: 0.25rem 0;
		}

		.viz-costs__sep-line {
			width: 32px;
			height: 1px;
		}
	}
</style>
