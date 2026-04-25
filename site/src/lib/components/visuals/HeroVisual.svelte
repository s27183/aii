<script lang="ts">
	import { app } from '$lib/stores.svelte';

	const strings = {
		en: {
			clientTitle: 'Client side',
			clientSub: 'thin skill interface',
			clientItems: ['Claude Max', 'Skill contract', 'Elicits user input', 'Renders deliverable'],
			serverTitle: 'Venture backend',
			serverSub: 'where the IP lives',
			serverItems: [
				'Curated KB',
				'Multi-agent pipeline',
				'Deterministic calculators',
				'Rendering templates',
				'Validator · audit'
			],
			protocol: 'authenticated MCP',
			ipBadge: 'IP-protection principle',
			ipNote:
				"Sensitive IP never ships inside the client environment. Both pillars share this architecture — they differ in the backend's operational complexity.",
			pillar1Tag: 'Pillar 1 · shared backend',
			pillar2Tag: 'Pillar 2 · bespoke backend'
		},
		vi: {
			clientTitle: 'Phía client',
			clientSub: 'skill interface mỏng',
			clientItems: ['Claude Max', 'Hợp đồng skill', 'Thu thập input', 'Render kết quả'],
			serverTitle: 'Backend công ty',
			serverSub: 'nơi IP sinh sống',
			serverItems: [
				'KB được curate',
				'Pipeline đa tác tử',
				'Calculator tất định',
				'Template render',
				'Validator · audit'
			],
			protocol: 'MCP có xác thực',
			ipBadge: 'Nguyên tắc bảo vệ IP',
			ipNote:
				'IP nhạy cảm không bao giờ đi vào môi trường khách. Cả hai trụ cột dùng chung kiến trúc — khác nhau ở độ phức tạp vận hành của backend.',
			pillar1Tag: 'Trụ cột 1 · backend dùng chung',
			pillar2Tag: 'Trụ cột 2 · backend riêng'
		}
	} as const;

	const s = $derived(strings[app.lang]);
</script>

<figure class="viz viz--hero" aria-hidden="true">
	<div class="viz-hero__row">
		<article class="viz-hero__node viz-hero__node--client">
			<header class="viz-hero__node-head">
				<span class="viz-hero__node-kicker">{s.clientTitle}</span>
				<span class="viz-hero__node-sub">{s.clientSub}</span>
			</header>
			<ul class="viz-hero__list">
				{#each s.clientItems as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</article>

		<div class="viz-hero__link">
			<svg class="viz-hero__arrow" viewBox="0 0 80 32" preserveAspectRatio="none" aria-hidden="true">
				<defs>
					<marker id="hero-head-r" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
						<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
					</marker>
					<marker id="hero-head-l" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
						<path d="M 10 0 L 0 5 L 10 10 z" fill="currentColor" />
					</marker>
				</defs>
				<line
					x1="6"
					y1="16"
					x2="74"
					y2="16"
					stroke="currentColor"
					stroke-width="1.5"
					marker-start="url(#hero-head-l)"
					marker-end="url(#hero-head-r)"
				/>
			</svg>
			<span class="viz-hero__link-label">{s.protocol}</span>
		</div>

		<article class="viz-hero__node viz-hero__node--server">
			<header class="viz-hero__node-head">
				<span class="viz-hero__node-kicker">{s.serverTitle}</span>
				<span class="viz-hero__node-sub">{s.serverSub}</span>
			</header>
			<ul class="viz-hero__list">
				{#each s.serverItems as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
			<div class="viz-hero__tags">
				<span class="viz-hero__tag viz-hero__tag--p1">{s.pillar1Tag}</span>
				<span class="viz-hero__tag viz-hero__tag--p2">{s.pillar2Tag}</span>
			</div>
		</article>
	</div>

	<footer class="viz-hero__ip">
		<span class="viz-hero__ip-badge">{s.ipBadge}</span>
		<span class="viz-hero__ip-note">{s.ipNote}</span>
	</footer>
</figure>

<style>
	.viz--hero {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.viz-hero__row {
		display: grid;
		grid-template-columns: 1fr auto 1.25fr;
		align-items: stretch;
		gap: 0.55rem;
	}

	.viz-hero__node {
		padding: 0.95rem 1rem 1rem;
		border-radius: var(--radius);
		border: 1px solid;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.viz-hero__node--client {
		background: var(--bg-subtle);
		border-color: var(--border-strong);
		border-style: dashed;
		color: var(--text);
	}

	.viz-hero__node--server {
		background: color-mix(in srgb, var(--accent-soft) 55%, var(--bg-elevated));
		border-color: color-mix(in srgb, var(--accent) 35%, transparent);
		color: var(--text);
		box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 15%, transparent);
	}

	.viz-hero__node-head {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.viz-hero__node-kicker {
		font-size: 0.88rem;
		font-weight: 700;
		letter-spacing: -0.01em;
		color: var(--text);
	}

	.viz-hero__node--server .viz-hero__node-kicker {
		color: var(--accent-strong);
	}

	.viz-hero__node-sub {
		font-size: 0.72rem;
		font-weight: 500;
		color: var(--text-muted);
		letter-spacing: 0.02em;
	}

	.viz-hero__list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		font-size: 0.78rem;
		line-height: 1.35;
		color: var(--text-muted);
	}

	.viz-hero__list li {
		position: relative;
		padding-left: 0.8rem;
	}

	.viz-hero__list li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.5em;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: currentColor;
		opacity: 0.4;
	}

	.viz-hero__node--server .viz-hero__list {
		color: var(--text);
	}

	.viz-hero__link {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.25rem;
		color: var(--text-muted);
		padding: 0 0.1rem;
		min-width: 82px;
	}

	.viz-hero__arrow {
		width: 78px;
		height: 28px;
	}

	.viz-hero__link-label {
		font-size: 0.64rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-subtle);
		text-align: center;
		line-height: 1.2;
	}

	.viz-hero__tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
		margin-top: 0.2rem;
	}

	.viz-hero__tag {
		font-size: 0.66rem;
		font-weight: 600;
		letter-spacing: 0.02em;
		padding: 0.18rem 0.5rem;
		border-radius: 999px;
		background: var(--bg-elevated);
		border: 1px solid;
	}

	.viz-hero__tag--p1 {
		color: var(--pillar-1-fg);
		border-color: var(--pillar-1-edge);
	}

	.viz-hero__tag--p2 {
		color: var(--pillar-2-fg);
		border-color: var(--pillar-2-edge);
	}

	.viz-hero__ip {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.55rem;
		padding: 0.7rem 0.95rem;
		border-radius: var(--radius);
		background: var(--bg-subtle);
		border: 1px dashed var(--border-strong);
	}

	.viz-hero__ip-badge {
		flex-shrink: 0;
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--accent-strong);
		padding: 0.12rem 0.5rem;
		border-radius: 999px;
		background: var(--bg-elevated);
		border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);
	}

	.viz-hero__ip-note {
		font-size: 0.76rem;
		color: var(--text-muted);
		line-height: 1.45;
		flex: 1 1 20ch;
	}

	@media (max-width: 680px) {
		.viz-hero__row {
			grid-template-columns: 1fr;
			gap: 0.45rem;
		}

		.viz-hero__link {
			flex-direction: column;
			padding: 0.25rem 0;
			min-width: 0;
		}

		.viz-hero__arrow {
			width: 28px;
			height: 40px;
			transform: rotate(90deg);
		}
	}
</style>
