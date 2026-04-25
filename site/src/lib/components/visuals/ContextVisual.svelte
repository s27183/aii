<script lang="ts">
	import { app } from '$lib/stores.svelte';

	const strings = {
		en: {
			forcesLabel: 'Why adoption is inevitable',
			forcesSub: 'six structural forces',
			forces: [
				{ head: 'Economic', body: '$100/mo agent vs unassisted operator' },
				{ head: 'Management', body: 'SOPs emerge as byproduct of instruments' },
				{ head: 'Technology', body: 'Sits on existing stack · no replatform' },
				{ head: 'Cultural-linguistic', body: 'Vietnamese-first primary context' },
				{ head: 'Regulatory', body: 'National AI strategy + PDPD favours discipline' },
				{ head: 'Geopolitical', body: 'Regional adoption pressure · diaspora reach' }
			],
			givensLabel: 'What the plan takes as given',
			givensSub: "inputs the reasoning rests on",
			items: [
				{ head: 'Team', body: '3-person start · 2 standing + 1 per-engagement' },
				{ head: 'Reference instances', body: 'Mindgap · ATP · Agent Rung — all in production' },
				{ head: 'Innovation Centre', body: 'Cybersec + IoT companies as structural siblings' },
				{ head: 'Deployment surface', body: 'Vietnamese businesses + government · local ERP stack' },
				{ head: 'BigSmall partnership', body: 'Talent · low-cost basis · equity-contingent' },
				{ head: 'Origin engagement', body: "Bằng's QS quote — 1.59 bn VND, 6 months, team of 6" }
			]
		},
		vi: {
			forcesLabel: 'Vì sao adoption là tất yếu',
			forcesSub: 'sáu lực cấu trúc',
			forces: [
				{ head: 'Kinh tế', body: 'Agent 100 USD/tháng vs vận hành thủ công' },
				{ head: 'Quản lý', body: 'SOP hình thành như sản phẩm phụ của instrument' },
				{ head: 'Công nghệ', body: 'Chạy trên stack có sẵn · không cần replatform' },
				{ head: 'Văn hoá–ngôn ngữ', body: 'Ngữ cảnh gốc tiếng Việt' },
				{ head: 'Pháp lý', body: 'Chiến lược AI quốc gia + Nghị định 13 ưu tiên kỷ luật' },
				{ head: 'Địa chính trị', body: 'Áp lực adoption khu vực · phạm vi diaspora' }
			],
			givensLabel: 'Kế hoạch coi là cho trước',
			givensSub: 'các đầu vào mà lập luận dựa vào',
			items: [
				{ head: 'Đội ngũ', body: '3 người khởi điểm · 2 thường trực + 1 theo dự án' },
				{
					head: 'Phiên bản tham chiếu',
					body: 'Mindgap · ATP · Agent Rung — đã đưa vào sản xuất'
				},
				{
					head: 'Trung tâm Đổi mới',
					body: 'Cybersec + IoT như các công ty anh em cấu trúc'
				},
				{
					head: 'Mặt bằng triển khai',
					body: 'Doanh nghiệp + cơ quan nhà nước Việt Nam · stack ERP nội địa'
				},
				{
					head: 'Đối tác BigSmall',
					body: 'Nhân lực · cơ sở chi phí thấp · phụ thuộc cổ phần'
				},
				{
					head: 'Dự án khởi nguồn',
					body: 'Báo giá QS của Bằng — 1,59 tỉ VND, 6 tháng, đội 6 người'
				}
			]
		}
	} as const;

	const s = $derived(strings[app.lang]);
</script>

<figure class="viz viz--context" aria-hidden="true">
	<section class="viz-context__band">
		<header class="viz-context__band-head">
			<span class="viz-context__band-dot viz-context__band-dot--forces" aria-hidden="true"></span>
			<span>{s.forcesLabel}</span>
			<span class="viz-context__band-sub">— {s.forcesSub}</span>
		</header>
		<div class="viz-context__grid viz-context__grid--forces">
			{#each s.forces as f (f.head)}
				<div class="viz-context__tile viz-context__tile--force">
					<div class="viz-context__head viz-context__head--force">{f.head}</div>
					<div class="viz-context__body">{f.body}</div>
				</div>
			{/each}
		</div>
	</section>

	<section class="viz-context__band">
		<header class="viz-context__band-head">
			<span class="viz-context__band-dot viz-context__band-dot--givens" aria-hidden="true"></span>
			<span>{s.givensLabel}</span>
			<span class="viz-context__band-sub">— {s.givensSub}</span>
		</header>
		<div class="viz-context__grid">
			{#each s.items as item (item.head)}
				<div class="viz-context__tile">
					<div class="viz-context__head">{item.head}</div>
					<div class="viz-context__body">{item.body}</div>
				</div>
			{/each}
		</div>
	</section>
</figure>

<style>
	.viz--context {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.viz-context__band-head {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-subtle);
		margin-bottom: 0.45rem;
		flex-wrap: wrap;
	}

	.viz-context__band-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		flex-shrink: 0;
	}

	.viz-context__band-dot--forces {
		background: transparent;
		border: 2px solid var(--pillar-2-fg);
	}

	.viz-context__band-dot--givens {
		background: var(--accent);
	}

	.viz-context__band-sub {
		font-weight: 500;
		letter-spacing: 0;
		text-transform: none;
		color: var(--text-subtle);
		font-size: 0.72rem;
	}

	.viz-context__grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.5rem;
	}

	.viz-context__tile {
		padding: 0.85rem 0.95rem;
		border-radius: var(--radius);
		border: 1px solid var(--hairline);
		background: var(--bg-subtle);
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		min-height: 90px;
	}

	.viz-context__tile--force {
		min-height: 76px;
		border-color: color-mix(in srgb, var(--pillar-2-fg) 20%, var(--hairline));
		background: color-mix(in srgb, var(--pillar-2-bg) 40%, var(--bg-subtle));
	}

	.viz-context__head {
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--accent-strong);
	}

	.viz-context__head--force {
		color: var(--pillar-2-fg);
	}

	.viz-context__body {
		font-size: 0.82rem;
		line-height: 1.4;
		color: var(--text);
	}

	@media (max-width: 720px) {
		.viz-context__grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 440px) {
		.viz-context__grid {
			grid-template-columns: 1fr;
		}
	}
</style>
