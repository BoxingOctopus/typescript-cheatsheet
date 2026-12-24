<script lang="ts">
	import Figure from '#lib/components/Figure.svelte';
	const releases = [
		{ x: 180, version: '6.0', date: '23 March 2026', lines: ['New strict defaults,', 'old options deprecated'] },
		{ x: 470, version: '7.0', date: '8 July 2026', lines: ['The compiler, rewritten in Go.', 'Old options removed'] },
		{ x: 760, version: '7.1', date: '17 December 2026', lines: ['The API returns, plus', 'content mappers and es2026'] }
	];
</script>

<Figure
	width={940}
	height={200}
	label="TypeScript releases in 2026. 6.0 on 23 March brought new strict defaults and deprecated old options. 7.0 on 8 July is the compiler rewritten in Go, with the old options removed. 7.1 on 17 December brought back the API, and added content mappers and the es2026 target."
>
	<path class="d-line" d="M40 78H325" />
	<path class="d-line" d="M325 78H900" style="stroke-width:5" />
	<text class="d-note d-mid" x="100" y="66">JavaScript compiler</text>
	<text class="d-note d-mid" x="615" y="62">Go compiler</text>
	{#each releases as r (r.version)}
		<circle class="d-box solid" cx={r.x} cy="78" r="9" />
		<text class="d-mid" x={r.x} y="48" style="font: 700 28px var(--font-display); fill: var(--fg)">{r.version}</text>
		<text class="d-text d-mid" x={r.x} y="116">{r.date}</text>
		{#each r.lines as line, i (line)}<text class="d-note d-mid" x={r.x} y={140 + i * 20}>{line}</text>{/each}
	{/each}
</Figure>
