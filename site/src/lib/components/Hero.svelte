<script lang="ts">
	import { app } from '$lib/stores.svelte';
	import { uiStrings, docs } from '$lib/content';

	const t = $derived(uiStrings[app.lang]);
	const title = $derived(docs[app.lang].title);
</script>

<section class="hero" aria-labelledby="hero-title">
	<span class="hero__kicker">{t.heroKicker}</span>
	<h1 class="hero__title" id="hero-title">{title}</h1>
	<p class="hero__tagline">{t.heroTagline}</p>

	<div class="hero__meta">
		<div class="hero__meta-item">
			<span>Sơn</span>
			<span aria-hidden="true">·</span>
			<a href="mailto:son@bigsmallai.com">son@bigsmallai.com</a>
		</div>
		<div class="hero__meta-item">
			<strong>{t.openingDate}</strong>
		</div>
		<div class="hero__meta-item">
			<span>{t.readTime}</span>
		</div>
	</div>

	<div class="pillars" aria-label={t.twoPillars}>
		<article class="pillar pillar--1">
			<span class="pillar__glyph">I</span>
			<span class="pillar__num">{t.pillarOne}</span>
			<h2 class="pillar__name">{t.pillarOneName}</h2>
			<p class="pillar__blurb">{t.pillarOneBlurb}</p>
			<span class="pillar__tag">Mindgap</span>
		</article>
		<article class="pillar pillar--2">
			<span class="pillar__glyph">II</span>
			<span class="pillar__num">{t.pillarTwo}</span>
			<h2 class="pillar__name">{t.pillarTwoName}</h2>
			<p class="pillar__blurb">{t.pillarTwoBlurb}</p>
			<a
				class="pillar__tag pillar__tag--link"
				href="https://atp.bigsmallai.com"
				target="_blank"
				rel="noopener noreferrer"
			>
				ATP ↗ · ~$30 / deliverable
			</a>
		</article>
	</div>

	<div class="shared-strip">
		<strong>{t.shared}:</strong>
		{t.sharedList}
	</div>
</section>
