<script lang="ts">
	// A titled code sample. Config samples name their file, error samples show their code.
	import { Badge } from 'flowbite-svelte';
	import CodeBlock from './CodeBlock.svelte';
	import type { Sample } from '#lib/sample.ts';

	let { sample, id = sample.id, badge }: { sample: Sample; id?: string; badge?: string } = $props();
</script>

<CodeBlock {sample} {id}>
	{#snippet heading()}
		<div class="title">
			{#if badge}<Badge color="red" class="rounded-sm bg-warn-bg font-mono text-[13px] font-semibold text-warn dark:bg-warn-bg dark:text-warn">{badge}</Badge>{/if}
			<h3>{@html sample.title}</h3>
			{#if sample.lang !== 'TypeScript'}<span class="font-mono text-[13px] text-muted">{sample.lang}</span>{/if}
		</div>
	{/snippet}
</CodeBlock>
