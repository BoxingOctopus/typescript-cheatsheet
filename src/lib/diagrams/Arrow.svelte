<script lang="ts">
	// A line through the given points, with a head at the last one.
	interface Props {
		points: [x: number, y: number][];
		red?: boolean;
		dashed?: boolean;
	}
	let { points, red = false, dashed = false }: Props = $props();

	const [x, y] = $derived(points.at(-1)!);
	const [px, py] = $derived(points.at(-2)!);
	const angle = $derived((Math.atan2(y - py, x - px) * 180) / Math.PI);
</script>

<path class={['d-line', { red, dashed }]} d="M{points.map((p) => p.join(' ')).join('L')}" />
<path class={red ? 'd-red' : 'd-head'} d="M0 0L-10 -4.5L-10 4.5Z" transform="translate({x} {y}) rotate({angle})" />
