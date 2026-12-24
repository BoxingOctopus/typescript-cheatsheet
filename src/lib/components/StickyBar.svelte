<script lang="ts">
	// The filter box and section links. Publishes its height as --sticky-h so section anchors land below it.
	import { Badge, Button, Input } from 'flowbite-svelte';
	import { Search } from '@lucide/svelte';

	interface Props {
		query?: string;
		placeholder: string;
		count: string;
		links: { id: string; title: string }[];
	}
	let { query = $bindable(''), placeholder, count, links }: Props = $props();
	let height = $state(0);

	// No cleanup: on client-side navigation the next page's bar sets it before this one is destroyed.
	$effect(() => {
		if (height) document.documentElement.style.setProperty('--sticky-h', `${height}px`);
	});
</script>

<div class="sticky-bar" bind:clientHeight={height}>
	<div class="flex items-center gap-3 pt-2.5">
		<Input type="search" bind:value={query} {placeholder} autocomplete="off" aria-label="Filter this page" class="rounded-sm ps-9 text-[16px]" wrapperClass="min-w-0 flex-1">
			{#snippet left()}<Search size={16} class="text-muted" aria-hidden="true" />{/snippet}
		</Input>
		<Badge color="gray" large class="shrink-0 rounded-sm whitespace-nowrap" aria-live="polite">{count}</Badge>
	</div>
	<nav class="toc" aria-label="Sections">
		{#each links as { id, title } (id)}
			<Button href="#{id}" color="alternative" size="xs" class="shrink-0 rounded-sm px-2.5 py-1 text-[13px] font-medium">{title}</Button>
		{/each}
	</nav>
</div>
