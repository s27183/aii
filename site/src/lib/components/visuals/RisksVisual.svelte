<script lang="ts">
	import { app } from '$lib/stores.svelte';

	const strings = {
		en: {
			risks: [
				{ name: 'AI-lead schedule', mitigation: 'hiring triggers · training cadence' },
				{ name: 'Thin-skill diffusion', mitigation: 'tier test · dev client-exposure' },
				{ name: 'KB-curation debt', mitigation: 'validator freshness gate' },
				{ name: 'Anthropic platform', mitigation: 'non-compute value · portable 12-props' },
				{ name: 'VN regulatory drift', mitigation: 'tenanted posture · regulator ties' },
				{ name: 'Client-data exposure', mitigation: 'cybersec as structural input · audit' },
				{ name: 'Differentiation erosion', mitigation: 'KB cadence · connector growth' }
			]
		},
		vi: {
			risks: [
				{ name: 'Lịch trình AI Lead', mitigation: 'trigger tuyển dụng · đào tạo đều' },
				{ name: 'Khuếch tán skill mỏng', mitigation: 'kiểm tra tier · dev sát khách' },
				{ name: 'Nợ curate KB', mitigation: 'validator chặn độ tươi' },
				{ name: 'Phụ thuộc Anthropic', mitigation: 'giá trị ngoài token · 12-prop di động' },
				{ name: 'Biến động pháp lý VN', mitigation: 'tenanted · quan hệ cơ quan' },
				{ name: 'Rò rỉ dữ liệu khách', mitigation: 'Cybersec là đầu vào · audit' },
				{ name: 'Xói mòn khác biệt', mitigation: 'chu kỳ KB · mở rộng connector' }
			]
		}
	} as const;

	const s = $derived(strings[app.lang]);
</script>

<figure class="viz viz--risks" aria-hidden="true">
	{#each s.risks as risk, i}
		<article class="viz-risk">
			<div class="viz-risk__num">{String(i + 1).padStart(2, '0')}</div>
			<div class="viz-risk__body">
				<div class="viz-risk__name">{risk.name}</div>
				<div class="viz-risk__mit">
					<span class="viz-risk__mit-arrow" aria-hidden="true">↳</span>
					<span>{risk.mitigation}</span>
				</div>
			</div>
		</article>
	{/each}
</figure>

<style>
	.viz--risks {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0.45rem;
	}

	.viz-risk {
		display: flex;
		align-items: flex-start;
		gap: 0.7rem;
		padding: 0.7rem 0.9rem 0.75rem;
		border-radius: var(--radius);
		border: 1px solid var(--hairline);
		background: var(--bg-subtle);
	}

	.viz-risk__num {
		flex-shrink: 0;
		width: 26px;
		height: 26px;
		display: grid;
		place-items: center;
		border-radius: 999px;
		background: color-mix(in srgb, var(--pillar-2-fg) 18%, transparent);
		color: var(--pillar-2-fg);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.03em;
	}

	.viz-risk__body {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.viz-risk__name {
		font-size: 0.86rem;
		font-weight: 600;
		color: var(--text);
		letter-spacing: -0.005em;
	}

	.viz-risk__mit {
		font-size: 0.76rem;
		color: var(--text-muted);
		display: flex;
		align-items: baseline;
		gap: 0.3rem;
		line-height: 1.4;
	}

	.viz-risk__mit-arrow {
		color: var(--pillar-1-fg);
		font-weight: 700;
	}

	@media (max-width: 620px) {
		.viz--risks {
			grid-template-columns: 1fr;
		}
	}
</style>
