<script lang="ts">
	import type { Snippet } from 'svelte';
	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<header class="wrap grid items-end gap-x-10 gap-y-4 pt-10 pb-8 sm:grid-cols-[minmax(0,1fr)_auto]">
	<div class="grid gap-3">
		<h1>{title}</h1>
		<p class="lede">{@render children()}</p>
	</div>
	<img src="/typescript-logo.svg" alt="TypeScript" width="88" height="88" class="hidden sm:block" />
</header>
