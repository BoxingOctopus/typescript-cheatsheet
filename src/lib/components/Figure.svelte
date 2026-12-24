<script lang="ts">
	// Frame for a diagram. Wide drawings scroll sideways on phones so their labels stay readable.
	import type { Snippet } from 'svelte';

	interface Props {
		/** What the drawing shows, for people who can't see it. */
		label: string;
		width: number;
		height: number;
		children: Snippet;
		caption?: Snippet;
	}
	let { label, width, height, children, caption }: Props = $props();
</script>

<figure class="figure">
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard users need to scroll it) -->
	<div class="sheet-grid overflow-x-auto" tabindex="0" role="group" aria-label={label}>
		<svg viewBox="0 0 {width} {height}" style:min-width="{Math.min(width, 860) * 0.86}px" style:max-width="{width * 1.15}px" class="mx-auto" aria-hidden="true">
			{@render children()}
		</svg>
	</div>
	{#if caption}<figcaption>{@render caption()}</figcaption>{/if}
</figure>
