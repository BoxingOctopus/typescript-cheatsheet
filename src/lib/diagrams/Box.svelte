<script lang="ts">
	// A labelled box: a heading, and up to a few lines of smaller text under it.
	interface Props {
		x: number;
		y: number;
		w: number;
		h: number;
		title: string;
		lines?: string[];
		look?: '' | 'solid' | 'dashed' | 'red';
		/** Set the title in the code font. */
		code?: boolean;
	}
	let { x, y, w, h, title, lines = [], look = '', code = false }: Props = $props();

	const on = $derived(look === 'solid' ? 'on' : '');
	const top = $derived(y + h / 2 - lines.length * 9.5 + 5);
</script>

<rect class="d-box {look}" {x} {y} width={w} height={h} rx="2" />
<text class="{code ? 'd-code' : 'd-text'} d-mid {on}" x={x + w / 2} y={top}>{title}</text>
{#each lines as line, i (i)}
	<text class="d-note d-mid {on}" x={x + w / 2} y={top + 19 * (i + 1)}>{line}</text>
{/each}
