<script lang="ts">
	import { app } from '$lib/stores.svelte';

	const strings = {
		en: {
			zones: [
				{
					label: 'Ready now',
					sub: 'Mindgap — deployable today, localisation only',
					tag: 'shipped'
				},
				{
					label: 'One-window',
					sub: 'Finance · HR · QS · Legal · Customer-support',
					tag: '1×'
				},
				{
					label: 'Two-window',
					sub: 'Tax · Healthcare · Banking · Public-sector',
					tag: '2×'
				}
			],
			axisStart: 'signed engagement',
			axisEnd: 'production deployment'
		},
		vi: {
			zones: [
				{
					label: 'Sẵn sàng ngay',
					sub: 'Mindgap — triển khai hôm nay, chỉ cần bản địa hoá',
					tag: 'đã ship'
				},
				{
					label: 'Một chu kỳ',
					sub: 'Finance · HR · QS · Legal · Customer-support',
					tag: '1×'
				},
				{
					label: 'Hai chu kỳ',
					sub: 'Thuế · Y tế · Ngân hàng · Nhà nước',
					tag: '2×'
				}
			],
			axisStart: 'ký dự án',
			axisEnd: 'triển khai production'
		}
	} as const;

	const s = $derived(strings[app.lang]);
</script>

<figure class="viz viz--readiness" aria-hidden="true">
	<div class="viz-ready__track">
		<div class="viz-ready__rail"></div>
		{#each s.zones as zone, i (zone.label)}
			<div class="viz-ready__stop" data-i={i}>
				<div class="viz-ready__dot"></div>
				<div class="viz-ready__tag">{zone.tag}</div>
				<div class="viz-ready__label">{zone.label}</div>
				<div class="viz-ready__sub">{zone.sub}</div>
			</div>
		{/each}
	</div>

	<div class="viz-ready__axis">
		<span>{s.axisStart}</span>
		<span class="viz-ready__axis-arrow" aria-hidden="true">→</span>
		<span>{s.axisEnd}</span>
	</div>
</figure>

<style>
	.viz--readiness {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.viz-ready__track {
		position: relative;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.75rem;
		padding: 1.4rem 0.4rem 0.8rem;
	}

	.viz-ready__rail {
		position: absolute;
		top: 1.95rem;
		left: calc(0.4rem + 16%);
		right: calc(0.4rem + 16%);
		height: 2px;
		background: linear-gradient(
			90deg,
			var(--pillar-1-fg),
			color-mix(in srgb, var(--pillar-1-fg) 50%, var(--pillar-2-fg)),
			var(--pillar-2-fg)
		);
		border-radius: 2px;
		opacity: 0.55;
	}

	.viz-ready__stop {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding-top: 1.4rem;
	}

	.viz-ready__dot {
		position: absolute;
		top: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: var(--bg-elevated);
		border: 2px solid var(--accent);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent);
	}

	.viz-ready__stop[data-i='0'] .viz-ready__dot {
		background: var(--pillar-1-fg);
		border-color: var(--pillar-1-fg);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--pillar-1-fg) 22%, transparent);
	}

	.viz-ready__stop[data-i='2'] .viz-ready__dot {
		border-color: var(--pillar-2-fg);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--pillar-2-fg) 22%, transparent);
	}

	.viz-ready__tag {
		margin-top: 0.35rem;
		display: inline-block;
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		padding: 0.1rem 0.5rem;
		border-radius: 999px;
		background: var(--bg-subtle);
		color: var(--text-muted);
		border: 1px solid var(--hairline);
	}

	.viz-ready__label {
		margin-top: 0.35rem;
		font-size: 0.95rem;
		font-weight: 700;
		letter-spacing: -0.01em;
		color: var(--text);
	}

	.viz-ready__sub {
		margin-top: 0.2rem;
		font-size: 0.76rem;
		color: var(--text-muted);
		line-height: 1.4;
		max-width: 22ch;
	}

	.viz-ready__axis {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0 0.4rem;
		font-size: 0.7rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--text-subtle);
	}

	.viz-ready__axis-arrow {
		opacity: 0.6;
	}

	@media (max-width: 560px) {
		.viz-ready__track {
			grid-template-columns: 1fr;
			padding: 0.25rem 0.4rem 0.4rem;
		}

		.viz-ready__rail {
			top: 0.5rem;
			bottom: 0.5rem;
			left: calc(0.4rem + 6px);
			right: auto;
			width: 2px;
			height: auto;
			background: linear-gradient(
				180deg,
				var(--pillar-1-fg),
				color-mix(in srgb, var(--pillar-1-fg) 50%, var(--pillar-2-fg)),
				var(--pillar-2-fg)
			);
			z-index: 0;
		}

		.viz-ready__dot {
			z-index: 1;
		}

		.viz-ready__stop {
			flex-direction: row;
			flex-wrap: wrap;
			align-items: center;
			text-align: left;
			padding: 0.6rem 0 0.6rem 2rem;
			min-height: 2.2rem;
		}

		.viz-ready__dot {
			top: 50%;
			left: 0.4rem;
			transform: translateY(-50%);
		}

		.viz-ready__tag {
			margin-top: 0;
			margin-right: 0.6rem;
		}

		.viz-ready__label {
			margin-top: 0;
		}

		.viz-ready__sub {
			flex-basis: 100%;
			margin-top: 0.1rem;
			max-width: none;
		}

		.viz-ready__axis {
			flex-direction: column;
			gap: 0.3rem;
		}

		.viz-ready__axis-arrow {
			transform: rotate(90deg);
		}
	}
</style>
