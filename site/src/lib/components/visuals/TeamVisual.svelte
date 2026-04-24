<script lang="ts">
	import { app } from '$lib/stores.svelte';

	const strings = {
		en: {
			standing: 'Standing',
			perEngagement: 'Per-engagement',
			triggered: 'Triggered by workload',
			buildCrew: 'Engagement build crew',
			buildCrewNote: 'per Pillar-2 build · led by the triggered PO · priced into the engagement',
			roles: {
				lead: {
					title: 'AI Lead',
					who: 'Sơn',
					note: '1/3 load · full-FTE output · CAIO-class'
				},
				dev: {
					title: 'Agentic AI Dev',
					who: 'BigSmall-seconded',
					note: 'full-time · full-stack engineering'
				},
				arch: {
					title: 'Software Architect',
					who: 'Bằng (BigSmall)',
					note: 'drawn per Pillar-2 engagement'
				}
			},
			triggers: [
				{ label: 'Product Owner', trigger: 'any Pillar-2 signed · leads build crew' },
				{ label: '2nd Agentic Dev', trigger: 'instrument-gen bottleneck' },
				{ label: 'KB Curation Lead', trigger: '2+ instruments on cadence' },
				{ label: 'Deployment Eng.', trigger: '2+ concurrent deploys' },
				{ label: 'Backend Eng.', trigger: '2nd Pillar-2 engagement' },
				{ label: 'Security Eng.', trigger: 'regulated-industry signing' }
			],
			crew: [
				{ label: '2 × Developer', note: 'QS: 4 months each' },
				{ label: '1 × QC', note: 'QS: 4 months' }
			]
		},
		vi: {
			standing: 'Thường trực',
			perEngagement: 'Theo dự án',
			triggered: 'Theo trigger khối lượng',
			buildCrew: 'Đội build theo dự án',
			buildCrewNote: 'mỗi build Trụ cột 2 · do PO triggered dẫn · tính vào dự án',
			roles: {
				lead: {
					title: 'AI Lead',
					who: 'Sơn',
					note: '1/3 tải · output full-FTE · cấp CAIO'
				},
				dev: {
					title: 'Agentic AI Dev',
					who: 'BigSmall cử',
					note: 'toàn thời gian · kỹ thuật full-stack'
				},
				arch: {
					title: 'Software Architect',
					who: 'Bằng (BigSmall)',
					note: 'rút vào theo từng dự án Trụ cột 2'
				}
			},
			triggers: [
				{ label: 'Product Owner', trigger: 'ký bất kỳ Trụ cột 2 · dẫn đội build' },
				{ label: 'Dev thứ 2', trigger: 'nghẽn sinh instrument' },
				{ label: 'KB Curation', trigger: '2+ instrument theo chu kỳ' },
				{ label: 'Deployment Eng.', trigger: '2+ deploy song song' },
				{ label: 'Backend Eng.', trigger: 'dự án Trụ cột 2 thứ 2' },
				{ label: 'Security Eng.', trigger: 'khách hàng ngành quy định' }
			],
			crew: [
				{ label: '2 × Developer', note: 'QS: 4 tháng mỗi người' },
				{ label: '1 × QC', note: 'QS: 4 tháng' }
			]
		}
	} as const;

	const s = $derived(strings[app.lang]);
</script>

<figure class="viz viz--team" aria-hidden="true">
	<section class="viz-team__band">
		<header class="viz-team__band-head">
			<span class="viz-team__band-dot viz-team__band-dot--solid" aria-hidden="true"></span>
			<span>{s.standing}</span>
		</header>
		<div class="viz-team__row">
			<article class="viz-team__role viz-team__role--solid">
				<div class="viz-team__role-title">{s.roles.lead.title}</div>
				<div class="viz-team__role-who">{s.roles.lead.who}</div>
				<div class="viz-team__role-note">{s.roles.lead.note}</div>
			</article>
			<article class="viz-team__role viz-team__role--solid">
				<div class="viz-team__role-title">{s.roles.dev.title}</div>
				<div class="viz-team__role-who">{s.roles.dev.who}</div>
				<div class="viz-team__role-note">{s.roles.dev.note}</div>
			</article>
		</div>
	</section>

	<section class="viz-team__band">
		<header class="viz-team__band-head">
			<span class="viz-team__band-dot viz-team__band-dot--dashed" aria-hidden="true"></span>
			<span>{s.perEngagement}</span>
		</header>
		<div class="viz-team__row viz-team__row--half">
			<article class="viz-team__role viz-team__role--dashed">
				<div class="viz-team__role-title">{s.roles.arch.title}</div>
				<div class="viz-team__role-who">{s.roles.arch.who}</div>
				<div class="viz-team__role-note">{s.roles.arch.note}</div>
			</article>
		</div>
	</section>

	<section class="viz-team__band">
		<header class="viz-team__band-head">
			<span class="viz-team__band-dot viz-team__band-dot--ring" aria-hidden="true"></span>
			<span>{s.triggered}</span>
		</header>
		<div class="viz-team__triggers">
			{#each s.triggers as trig}
				<article class="viz-team__trigger">
					<div class="viz-team__trigger-label">{trig.label}</div>
					<div class="viz-team__trigger-when">{trig.trigger}</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="viz-team__band">
		<header class="viz-team__band-head">
			<span class="viz-team__band-dot viz-team__band-dot--crew" aria-hidden="true"></span>
			<span>{s.buildCrew}</span>
			<span class="viz-team__band-sub">— {s.buildCrewNote}</span>
		</header>
		<div class="viz-team__crew">
			{#each s.crew as c}
				<article class="viz-team__crew-role">
					<div class="viz-team__crew-label">{c.label}</div>
					<div class="viz-team__crew-note">{c.note}</div>
				</article>
			{/each}
		</div>
	</section>
</figure>

<style>
	.viz--team {
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
	}

	.viz-team__band-head {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-subtle);
		margin-bottom: 0.4rem;
	}

	.viz-team__band-dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
	}

	.viz-team__band-dot--solid {
		background: var(--accent);
	}

	.viz-team__band-dot--dashed {
		background: transparent;
		border: 2px dashed var(--accent);
	}

	.viz-team__band-dot--ring {
		background: transparent;
		border: 2px solid var(--text-subtle);
	}

	.viz-team__band-dot--crew {
		background: transparent;
		border: 2px dotted var(--pillar-2-fg);
	}

	.viz-team__band-sub {
		font-weight: 500;
		letter-spacing: 0;
		text-transform: none;
		color: var(--text-subtle);
		font-size: 0.72rem;
	}

	.viz-team__row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.5rem;
	}

	.viz-team__row--half {
		grid-template-columns: 1fr 1fr;
	}

	.viz-team__row--half .viz-team__role {
		grid-column: span 1;
	}

	.viz-team__role {
		padding: 0.85rem 0.95rem;
		border-radius: var(--radius);
		border: 1px solid;
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.viz-team__role--solid {
		background: color-mix(in srgb, var(--accent-soft) 55%, var(--bg-elevated));
		border-color: color-mix(in srgb, var(--accent) 30%, transparent);
	}

	.viz-team__role--dashed {
		background: var(--bg-subtle);
		border-color: var(--border-strong);
		border-style: dashed;
	}

	.viz-team__role-title {
		font-size: 0.92rem;
		font-weight: 700;
		letter-spacing: -0.01em;
		color: var(--text);
	}

	.viz-team__role-who {
		font-size: 0.78rem;
		color: var(--accent-strong);
		font-weight: 500;
	}

	.viz-team__role-note {
		font-size: 0.76rem;
		color: var(--text-muted);
		line-height: 1.4;
		margin-top: 0.25rem;
	}

	.viz-team__triggers {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.4rem;
	}

	.viz-team__trigger {
		padding: 0.55rem 0.75rem;
		border-radius: 10px;
		background: var(--bg-subtle);
		border: 1px solid var(--hairline);
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.viz-team__trigger-label {
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--text);
	}

	.viz-team__trigger-when {
		font-size: 0.7rem;
		color: var(--text-muted);
		line-height: 1.35;
	}

	.viz-team__crew {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 0.4rem;
	}

	.viz-team__crew-role {
		padding: 0.6rem 0.85rem;
		border-radius: 10px;
		background: color-mix(in srgb, var(--pillar-2-bg) 55%, var(--bg-elevated));
		border: 1px dotted var(--pillar-2-edge);
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.viz-team__crew-label {
		font-size: 0.82rem;
		font-weight: 600;
		color: var(--pillar-2-fg);
	}

	.viz-team__crew-note {
		font-size: 0.72rem;
		color: var(--text-muted);
		line-height: 1.35;
	}

	@media (max-width: 640px) {
		.viz-team__row {
			grid-template-columns: 1fr;
		}

		.viz-team__row--half .viz-team__role {
			grid-column: span 1;
		}

		.viz-team__triggers {
			grid-template-columns: repeat(2, 1fr);
		}

		.viz-team__crew {
			grid-template-columns: 1fr;
		}

		.viz-team__band-sub {
			display: block;
			flex-basis: 100%;
			margin-top: 0.15rem;
		}
	}

	@media (max-width: 400px) {
		.viz-team__triggers {
			grid-template-columns: 1fr;
		}
	}
</style>
