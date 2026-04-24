<script lang="ts">
	import { onMount } from 'svelte';

	let width = $state('0%');

	onMount(() => {
		let raf = 0;
		function compute() {
			raf = 0;
			const doc = document.documentElement;
			const scrolled = doc.scrollTop || document.body.scrollTop;
			const max = (doc.scrollHeight || document.body.scrollHeight) - doc.clientHeight;
			const pct = max > 0 ? Math.min(100, Math.max(0, (scrolled / max) * 100)) : 0;
			width = pct.toFixed(2) + '%';
		}
		function schedule() {
			if (raf) return;
			raf = requestAnimationFrame(compute);
		}
		compute();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		return () => {
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
			if (raf) cancelAnimationFrame(raf);
		};
	});
</script>

<div class="progress" aria-hidden="true">
	<div class="progress__bar" style:width></div>
</div>
