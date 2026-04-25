<script lang="ts">
	import { app } from '$lib/stores.svelte';

	const strings = {
		en: {
			pillar1: 'Pillar 1',
			pillar1Name: 'Agentic Instruments',
			pillar1Note: 'Shared venture backend · thin skill interface',
			pillar2: 'Pillar 2',
			pillar2Name: 'Agentic Systems',
			pillar2Note: 'Bespoke backend · regulated · cyber-physical',
			graduates: 'graduates',
			sharedLabel: 'Shared discipline',
			sharedItems:
				'12 properties · IP on venture backend · connector library · reference architecture · validator'
		},
		vi: {
			pillar1: 'Trụ cột 1',
			pillar1Name: 'Công cụ AI tác tử',
			pillar1Note: 'Backend dùng chung · skill interface mỏng',
			pillar2: 'Trụ cột 2',
			pillar2Name: 'Hệ thống AI tác tử',
			pillar2Note: 'Backend theo dự án · ngành quy định · cyber-physical',
			graduates: 'nâng cấp',
			sharedLabel: 'Kỷ luật chung',
			sharedItems:
				'12 thuộc tính · IP trên backend công ty · thư viện connector · kiến trúc tham chiếu · validator'
		}
	} as const;

	const s = $derived(strings[app.lang]);
</script>

<figure class="viz viz--pillars" aria-hidden="true">
	<div class="viz-pillars__row">
		<article class="viz-pillar viz-pillar--1">
			<span class="viz-pillar__glyph">I</span>
			<div class="viz-pillar__body">
				<span class="viz-pillar__kicker">{s.pillar1}</span>
				<h3 class="viz-pillar__name">{s.pillar1Name}</h3>
				<div class="viz-pillar__refs">
					<span class="viz-pillar__ref">Mindgap</span>
				</div>
				<p class="viz-pillar__note">{s.pillar1Note}</p>
			</div>
		</article>

		<div class="viz-pillars__arrow">
			<svg viewBox="0 0 48 24" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
				<path
					d="M 4 12 L 40 12 M 32 6 L 42 12 L 32 18"
					stroke="currentColor"
					stroke-width="1.5"
					fill="none"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
			<span class="viz-pillars__arrow-label">{s.graduates}</span>
		</div>

		<article class="viz-pillar viz-pillar--2">
			<span class="viz-pillar__glyph">II</span>
			<div class="viz-pillar__body">
				<span class="viz-pillar__kicker">{s.pillar2}</span>
				<h3 class="viz-pillar__name">{s.pillar2Name}</h3>
				<div class="viz-pillar__refs">
					<span class="viz-pillar__ref">ATP</span>
					<span class="viz-pillar__ref">Agent Rung</span>
				</div>
				<p class="viz-pillar__note">{s.pillar2Note}</p>
			</div>
		</article>
	</div>

	<div class="viz-pillars__base">
		<span class="viz-pillars__base-label">{s.sharedLabel}</span>
		<span class="viz-pillars__base-items">{s.sharedItems}</span>
	</div>
</figure>

<style>
	.viz-pillars__row {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		gap: 0.75rem;
		align-items: stretch;
	}

	.viz-pillar {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.85rem;
		align-items: start;
		padding: 1rem 1.1rem 1.1rem;
		border-radius: var(--radius);
		border: 1px solid;
	}

	.viz-pillar--1 {
		background: var(--pillar-1-bg);
		border-color: var(--pillar-1-edge);
		color: var(--pillar-1-fg);
	}

	.viz-pillar--2 {
		background: var(--pillar-2-bg);
		border-color: var(--pillar-2-edge);
		color: var(--pillar-2-fg);
	}

	.viz-pillar__glyph {
		font-family: var(--font-mono);
		font-size: 1.8rem;
		font-weight: 300;
		line-height: 1;
		opacity: 0.7;
		align-self: center;
		letter-spacing: -0.02em;
	}

	.viz-pillar__body {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.viz-pillar__kicker {
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		opacity: 0.75;
	}

	.viz-pillar__name {
		margin: 0;
		font-size: 1.02rem;
		font-weight: 700;
		letter-spacing: -0.015em;
		line-height: 1.2;
	}

	.viz-pillar__refs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin: 0.4rem 0 0.15rem;
	}

	.viz-pillar__ref {
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.02em;
		padding: 0.1rem 0.5rem;
		border-radius: 999px;
		background: color-mix(in srgb, currentColor 10%, transparent);
		border: 1px solid color-mix(in srgb, currentColor 22%, transparent);
	}

	.viz-pillar__note {
		margin: 0.2rem 0 0;
		font-size: 0.78rem;
		opacity: 0.8;
		line-height: 1.4;
	}

	.viz-pillars__arrow {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		color: var(--text-muted);
		gap: 0.15rem;
		padding: 0 0.1rem;
	}

	.viz-pillars__arrow svg {
		width: 48px;
		height: 24px;
	}

	.viz-pillars__arrow-label {
		font-size: 0.66rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-subtle);
	}

	.viz-pillars__base {
		margin-top: 0.55rem;
		padding: 0.65rem 1rem;
		border-radius: var(--radius);
		background: var(--bg-subtle);
		border: 1px dashed var(--border-strong);
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.4rem 0.75rem;
		font-size: 0.8rem;
		color: var(--text-muted);
	}

	.viz-pillars__base-label {
		font-weight: 700;
		letter-spacing: 0.03em;
		color: var(--text);
		font-size: 0.74rem;
		text-transform: uppercase;
	}

	.viz-pillars__base-items {
		line-height: 1.45;
	}

	@media (max-width: 620px) {
		.viz-pillars__row {
			grid-template-columns: 1fr;
			gap: 0.5rem;
		}

		.viz-pillars__arrow {
			flex-direction: row;
			gap: 0.4rem;
			padding: 0.25rem 0;
		}

		.viz-pillars__arrow svg {
			transform: rotate(90deg);
			width: 24px;
			height: 24px;
		}
	}
</style>
