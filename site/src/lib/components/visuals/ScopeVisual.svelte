<script lang="ts">
	import { app } from '$lib/stores.svelte';

	const strings = {
		en: {
			inTitle: 'In scope',
			inSub: 'the AI plan',
			outTitle: 'Out of scope',
			outSub: 'the business plan',
			inItems: [
				'AI feasibility',
				'Team capability',
				'Reference instances',
				'Cost physics',
				'Engineering discipline'
			],
			outItems: [
				'Pricing',
				'Revenue targets',
				'Market sizing',
				'Go-to-market',
				'Competitive positioning'
			]
		},
		vi: {
			inTitle: 'Trong phạm vi',
			inSub: 'kế hoạch AI',
			outTitle: 'Ngoài phạm vi',
			outSub: 'kế hoạch kinh doanh',
			inItems: [
				'Tính khả thi AI',
				'Năng lực đội ngũ',
				'Phiên bản tham chiếu',
				'Vật lý chi phí',
				'Kỷ luật kỹ thuật'
			],
			outItems: [
				'Định giá',
				'Mục tiêu doanh thu',
				'Quy mô thị trường',
				'Go-to-market',
				'Định vị cạnh tranh'
			]
		}
	} as const;

	const s = $derived(strings[app.lang]);
</script>

<figure class="viz viz--scope" aria-hidden="true">
	<div class="viz-scope__col viz-scope__col--in">
		<header class="viz-scope__head">
			<span class="viz-scope__icon" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16">
					<path
						d="M 4 10 L 8 14 L 16 6"
						stroke="currentColor"
						stroke-width="2.2"
						fill="none"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			</span>
			<div>
				<div class="viz-scope__title">{s.inTitle}</div>
				<div class="viz-scope__sub">— {s.inSub}</div>
			</div>
		</header>
		<ul class="viz-scope__list">
			{#each s.inItems as item}
				<li>{item}</li>
			{/each}
		</ul>
	</div>

	<div class="viz-scope__col viz-scope__col--out">
		<header class="viz-scope__head">
			<span class="viz-scope__icon viz-scope__icon--cross" aria-hidden="true">
				<svg viewBox="0 0 20 20" width="16" height="16">
					<path
						d="M 5 5 L 15 15 M 15 5 L 5 15"
						stroke="currentColor"
						stroke-width="2.2"
						fill="none"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			</span>
			<div>
				<div class="viz-scope__title">{s.outTitle}</div>
				<div class="viz-scope__sub">— {s.outSub}</div>
			</div>
		</header>
		<ul class="viz-scope__list">
			{#each s.outItems as item}
				<li>{item}</li>
			{/each}
		</ul>
	</div>
</figure>

<style>
	.viz--scope {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem;
	}

	.viz-scope__col {
		padding: 1rem 1.15rem 1.1rem;
		border-radius: var(--radius);
		border: 1px solid;
	}

	.viz-scope__col--in {
		background: color-mix(in srgb, var(--pillar-1-bg) 70%, var(--bg-elevated));
		border-color: var(--pillar-1-edge);
		color: var(--pillar-1-fg);
	}

	.viz-scope__col--out {
		background: var(--bg-subtle);
		border-color: var(--border-strong);
		color: var(--text-muted);
		border-style: dashed;
	}

	.viz-scope__head {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		margin-bottom: 0.7rem;
	}

	.viz-scope__icon {
		display: inline-grid;
		place-items: center;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: color-mix(in srgb, currentColor 12%, transparent);
		flex-shrink: 0;
	}

	.viz-scope__title {
		font-size: 0.95rem;
		font-weight: 700;
		letter-spacing: -0.01em;
		color: inherit;
	}

	.viz-scope__sub {
		font-size: 0.74rem;
		font-weight: 500;
		opacity: 0.7;
		margin-top: 0.05rem;
	}

	.viz-scope__list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.86rem;
		line-height: 1.4;
	}

	.viz-scope__col--out .viz-scope__list {
		text-decoration: line-through;
		text-decoration-color: color-mix(in srgb, currentColor 40%, transparent);
		opacity: 0.85;
	}

	.viz-scope__list li::before {
		content: '';
	}

	@media (max-width: 560px) {
		.viz--scope {
			grid-template-columns: 1fr;
		}
	}
</style>
