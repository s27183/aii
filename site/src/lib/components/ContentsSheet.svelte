<script lang="ts">
	import { app } from '$lib/stores.svelte';
	import { docs, uiStrings } from '$lib/content';
	import Icon from './Icon.svelte';
	import { onMount } from 'svelte';

	const t = $derived(uiStrings[app.lang]);
	const toc = $derived(docs[app.lang].toc);

	const activeEntry = $derived(
		toc.find(
			(e) => e.id === app.activeId || e.children.some((c) => c.id === app.activeId)
		) ?? null
	);

	const activeNum = $derived.by(() => {
		if (!activeEntry) return '';
		const m = activeEntry.text.match(/^(\d+)\./);
		return m ? m[1].padStart(2, '0') : '—';
	});

	const activeLabel = $derived.by(() => {
		if (!activeEntry) return t.contents;
		return activeEntry.text.replace(/^\d+\.\s*/, '');
	});

	let showFab = $state(false);

	onMount(() => {
		const onScroll = () => {
			showFab = window.scrollY > 120;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && app.sheetOpen) app.closeSheet();
		};
		window.addEventListener('keydown', onKey);
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('keydown', onKey);
		};
	});

	function onLinkClick() {
		app.closeSheet();
	}

	// scroll the active link into view when sheet opens
	let listEl = $state<HTMLElement | null>(null);
	$effect(() => {
		if (app.sheetOpen && listEl) {
			const active = listEl.querySelector<HTMLElement>('.sheet__link--active');
			if (active) {
				queueMicrotask(() => active.scrollIntoView({ block: 'center' }));
			}
		}
	});
</script>

<button
	class="fab"
	class:fab--visible={showFab}
	type="button"
	aria-haspopup="dialog"
	aria-expanded={app.sheetOpen}
	aria-label={t.contents}
	onclick={() => app.openSheet()}
>
	<span class="fab__num">{activeNum}</span>
	<span class="fab__label">{activeLabel}</span>
	<span class="fab__chev" aria-hidden="true">
		<Icon name="menu" size={16} />
	</span>
</button>

{#if app.sheetOpen}
	<div
		class="sheet-scrim"
		role="presentation"
		onclick={() => app.closeSheet()}
	></div>

	<div
		class="sheet"
		role="dialog"
		aria-modal="true"
		aria-label={t.contents}
	>
		<div class="sheet__handle" aria-hidden="true"></div>
		<div class="sheet__head">
			<div>
				<div class="sheet__eyebrow">{t.contents}</div>
				<div class="sheet__title">
					{app.lang === 'en' ? 'AI Plan' : 'Kế hoạch AI'}
				</div>
			</div>
			<button
				class="icon-btn"
				type="button"
				aria-label={t.close}
				onclick={() => app.closeSheet()}
			>
				<Icon name="close" />
			</button>
		</div>
		<nav class="sheet__list" aria-label={t.contents} bind:this={listEl}>
			{#each toc as entry (entry.id)}
				{@const isActive =
					app.activeId === entry.id ||
					entry.children.some((c) => c.id === app.activeId)}
				{@const isNumbered = /^\d+\./.test(entry.text)}
				{@const num = isNumbered ? entry.text.match(/^(\d+)\./)?.[1] ?? '' : ''}
				{@const label = isNumbered ? entry.text.replace(/^\d+\.\s*/, '') : entry.text}
				<a
					class="sheet__link"
					class:sheet__link--active={isActive}
					href={`#${entry.id}`}
					onclick={onLinkClick}
				>
					<span class="sheet__link-num">
						{num ? num.padStart(2, '0') : '—'}
					</span>
					<span class="sheet__link-text">{label}</span>
					{#if isActive}
						<span class="sheet__link-dot" aria-hidden="true"></span>
					{/if}
				</a>
			{/each}
		</nav>
	</div>
{/if}

<style>
	/* --------- FAB --------- */

	.fab {
		position: fixed;
		bottom: calc(1rem + env(safe-area-inset-bottom));
		right: 1rem;
		z-index: 30;
		display: none;
		align-items: center;
		gap: 0.6rem;
		padding: 0.55rem 0.9rem 0.55rem 0.7rem;
		border: 1px solid color-mix(in srgb, var(--border-strong) 70%, transparent);
		border-radius: 999px;
		background: color-mix(in srgb, var(--bg-elevated) 62%, transparent);
		backdrop-filter: saturate(1.6) blur(18px);
		-webkit-backdrop-filter: saturate(1.6) blur(18px);
		color: var(--text);
		box-shadow:
			0 8px 28px rgb(0 0 0 / 0.12),
			0 2px 6px rgb(0 0 0 / 0.06);
		cursor: pointer;
		font: inherit;
		max-width: calc(100vw - 2rem);
		opacity: 0;
		transform: translateY(8px);
		transition:
			opacity 220ms var(--ease),
			transform 220ms var(--ease),
			background 140ms var(--ease);
	}

	.fab--visible {
		opacity: 1;
		transform: translateY(0);
	}

	.fab:hover {
		background: color-mix(in srgb, var(--bg-elevated) 85%, transparent);
	}

	.fab:active {
		transform: translateY(1px);
	}

	.fab__num {
		display: inline-grid;
		place-items: center;
		min-width: 28px;
		height: 28px;
		padding: 0 0.4rem;
		border-radius: 999px;
		background: var(--accent);
		color: white;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		font-variant-numeric: tabular-nums;
	}

	.fab__label {
		font-size: 0.86rem;
		font-weight: 500;
		letter-spacing: -0.005em;
		max-width: 55vw;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		color: var(--text);
	}

	.fab__chev {
		color: var(--text-muted);
		display: inline-flex;
	}

	@media (max-width: 960px) {
		.fab {
			display: inline-flex;
		}
	}

	/* --------- Sheet --------- */

	.sheet-scrim {
		position: fixed;
		inset: 0;
		z-index: 50;
		background: rgb(0 0 0 / 0.45);
		animation: scrim-in 180ms var(--ease) both;
	}

	.sheet {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 55;
		max-height: 82vh;
		max-height: 82dvh;
		background: var(--bg-elevated);
		border-top-left-radius: 22px;
		border-top-right-radius: 22px;
		border-top: 1px solid var(--hairline);
		box-shadow: 0 -20px 40px rgb(0 0 0 / 0.18);
		display: grid;
		grid-template-rows: auto auto 1fr;
		padding-bottom: env(safe-area-inset-bottom);
		animation: sheet-in 260ms var(--ease) both;
		overflow: hidden;
	}

	.sheet__handle {
		justify-self: center;
		width: 40px;
		height: 4px;
		border-radius: 999px;
		background: var(--border-strong);
		margin: 0.65rem 0 0.25rem;
	}

	.sheet__head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.6rem 1.1rem 0.9rem;
		border-bottom: 1px solid var(--hairline);
		gap: 1rem;
	}

	.sheet__eyebrow {
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-subtle);
	}

	.sheet__title {
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: -0.015em;
		color: var(--text);
	}

	.sheet__list {
		overflow-y: auto;
		padding: 0.4rem 0 1rem;
		-webkit-overflow-scrolling: touch;
	}

	.sheet__link {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.72rem 1.1rem;
		color: var(--text-muted);
		text-decoration: none;
		font-size: 0.95rem;
		line-height: 1.35;
		border-left: 3px solid transparent;
		transition: background 120ms var(--ease);
	}

	.sheet__link:hover {
		background: var(--bg-subtle);
		color: var(--text);
	}

	.sheet__link-num {
		flex-shrink: 0;
		width: 2ch;
		text-align: right;
		color: var(--text-subtle);
		font-variant-numeric: tabular-nums;
		font-size: 0.8rem;
		font-weight: 500;
	}

	.sheet__link-text {
		flex: 1;
	}

	.sheet__link-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--accent);
		box-shadow: 0 0 0 3px var(--accent-soft);
	}

	.sheet__link--active {
		color: var(--accent-strong);
		font-weight: 600;
		background: color-mix(in srgb, var(--accent-soft) 50%, transparent);
		border-left-color: var(--accent);
	}

	.sheet__link--active .sheet__link-num {
		color: var(--accent);
	}

	@keyframes sheet-in {
		from {
			transform: translateY(100%);
		}
		to {
			transform: translateY(0);
		}
	}

	@keyframes scrim-in {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.sheet,
		.sheet-scrim {
			animation: none;
		}
	}
</style>
