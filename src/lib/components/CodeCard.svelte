<script lang="ts">
	// A titled code sample with Copy and, where it makes sense, Erase types.
	import { Badge } from 'flowbite-svelte';
	import CodeBlock from './CodeBlock.svelte';
	import type { Sample } from '#lib/sample.ts';

	let { sample, id = sample.id, badge }: { sample: Sample; id?: string; badge?: string } = $props();
</script>

<article {id} class="grid scroll-mt-[calc(var(--sticky-h,110px)+16px)] gap-2.5" style:grid-column={sample.wide ? '1 / -1' : undefined}>
	<h3 class="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
		{#if badge}<Badge color="red" class="rounded-sm bg-warn-bg font-mono text-[13px] font-semibold text-warn dark:bg-warn-bg dark:text-warn">{badge}</Badge>{/if}
		<span>{@html sample.title}</span>
	</h3>
	<p class="text-[15px] text-muted">{@html sample.note}</p>
	<CodeBlock {sample} />
</article>
