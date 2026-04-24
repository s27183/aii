<script lang="ts">
	import { app } from '$lib/stores.svelte';

	type Cell = 0 | 1 | 2 | 3; // 0 none · 1 weak · 2 partial · 3 strong

	const strings = {
		en: {
			tiers: ['Thin-skill', 'Instrument', 'Backend-bound'],
			builders: ['Client self-build', 'Freelancer', 'Venture'],
			levels: ['—', 'weak', 'partial', 'strong']
		},
		vi: {
			tiers: ['Skill mỏng', 'Instrument', 'Backend-bound'],
			builders: ['Khách tự build', 'Freelancer', 'Công ty'],
			levels: ['—', 'yếu', 'một phần', 'mạnh']
		}
	} as const;

	// Rows: tier. Columns: client / freelancer / venture.
	const matrix: Cell[][] = [
		[3, 3, 3], // Thin-skill: everyone can ship it
		[1, 2, 3], // Instrument: venture clearly ahead
		[0, 1, 3] // Backend-bound: venture only
	];

	const s = $derived(strings[app.lang]);
</script>

<figure class="viz viz--diff" aria-hidden="true">
	<div class="viz-diff__grid">
		<div class="viz-diff__corner"></div>
		{#each s.builders as builder}
			<div class="viz-diff__colhead">{builder}</div>
		{/each}

		{#each s.tiers as tier, row}
			<div class="viz-diff__rowhead">{tier}</div>
			{#each matrix[row] as level, col}
				<div
					class="viz-diff__cell"
					class:viz-diff__cell--venture={col === 2}
					data-level={level}
					title={s.levels[level]}
				>
					<span class="viz-diff__dots">
						<span class="viz-diff__dot" data-on={level >= 1}></span>
						<span class="viz-diff__dot" data-on={level >= 2}></span>
						<span class="viz-diff__dot" data-on={level >= 3}></span>
					</span>
				</div>
			{/each}
		{/each}
	</div>
</figure>

<style>
	.viz--diff {
		display: flex;
		justify-content: center;
	}

	.viz-diff__grid {
		display: grid;
		grid-template-columns: auto repeat(3, 1fr);
		gap: 0.3rem 0.4rem;
		padding: 1rem;
		border-radius: var(--radius);
		background: var(--bg-subtle);
		border: 1px solid var(--hairline);
		width: 100%;
	}

	.viz-diff__corner {
		min-width: 6rem;
	}

	.viz-diff__colhead {
		text-align: center;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--text-subtle);
		padding-bottom: 0.35rem;
		border-bottom: 1px solid var(--hairline);
	}

	.viz-diff__colhead:last-of-type {
		color: var(--accent-strong);
	}

	.viz-diff__rowhead {
		display: flex;
		align-items: center;
		padding: 0.5rem 0.7rem 0.5rem 0;
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--text);
		border-right: 1px solid var(--hairline);
	}

	.viz-diff__cell {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.55rem 0.4rem;
		border-radius: 8px;
		background: var(--bg-elevated);
		border: 1px solid transparent;
	}

	.viz-diff__cell--venture {
		background: color-mix(in srgb, var(--accent-soft) 60%, var(--bg-elevated));
		border-color: color-mix(in srgb, var(--accent) 30%, transparent);
	}

	.viz-diff__dots {
		display: inline-flex;
		gap: 4px;
	}

	.viz-diff__dot {
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--border-strong);
		opacity: 0.5;
	}

	.viz-diff__dot[data-on='true'] {
		background: var(--accent);
		opacity: 1;
	}

	.viz-diff__cell--venture .viz-diff__dot[data-on='true'] {
		background: var(--accent-strong);
	}

	@media (max-width: 560px) {
		.viz-diff__rowhead {
			font-size: 0.78rem;
			padding-right: 0.4rem;
		}

		.viz-diff__colhead {
			font-size: 0.65rem;
		}
	}
</style>
