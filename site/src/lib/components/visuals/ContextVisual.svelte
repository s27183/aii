<script lang="ts">
	import { app } from '$lib/stores.svelte';

	const strings = {
		en: {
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
	{#each s.items as item}
		<div class="viz-context__tile">
			<div class="viz-context__head">{item.head}</div>
			<div class="viz-context__body">{item.body}</div>
		</div>
	{/each}
</figure>

<style>
	.viz--context {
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

	.viz-context__head {
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--accent-strong);
	}

	.viz-context__body {
		font-size: 0.82rem;
		line-height: 1.4;
		color: var(--text);
	}

	@media (max-width: 720px) {
		.viz--context {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 440px) {
		.viz--context {
			grid-template-columns: 1fr;
		}
	}
</style>
