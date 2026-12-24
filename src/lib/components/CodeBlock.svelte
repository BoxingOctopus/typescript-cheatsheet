<script lang="ts">
	import { Button } from 'flowbite-svelte';
	import { Check, Copy, Eraser, Undo2 } from '@lucide/svelte';
	import { copyText } from '#lib/copy.ts';
	import type { Sample } from '#lib/sample.ts';

	let { sample, showTypes = false }: { sample: Sample; showTypes?: boolean } = $props();

	let pre: HTMLPreElement;
	let width = $state(0);
	let copied = $state(false);
	let erased = $state(false);
	let preview = $state(false);

	const canErase = $derived(sample.erase === 'some' || sample.erase === 'all');

	async function copy() {
		if (await copyText(sample.code, pre)) {
			copied = true;
			setTimeout(() => (copied = false), 1200);
		}
	}
</script>

<div class={['min-w-0 overflow-hidden rounded-sm border border-rule bg-code', { erased, 'show-types': showTypes || preview }]}>
	<div class="flex items-center justify-between gap-2 border-b border-rule py-1.5 pr-1.5 pl-3.5 text-[13px] text-muted">
		<span>{erased ? 'JavaScript' : sample.lang}</span>
		<div class="flex gap-1.5">
			{#if canErase}
				<Button
					color="alternative"
					size="xs"
					class="gap-1.5 rounded-sm px-2.5 py-1"
					aria-pressed={erased}
					onclick={() => (erased = !erased)}
					onpointerenter={() => (preview = true)}
					onpointerleave={() => (preview = false)}
				>
					{#if erased}<Undo2 size={14} aria-hidden="true" /> Restore types{:else}<Eraser size={14} aria-hidden="true" /> Erase types{/if}
				</Button>
			{:else if sample.erase === 'emits'}
				<span class="self-center pr-1.5">Needs compiling, can’t be erased</span>
			{/if}
			<Button color="alternative" size="xs" class="gap-1.5 rounded-sm px-2.5 py-1" onclick={copy} aria-live="polite">
				{#if copied}<Check size={14} aria-hidden="true" /> Copied{:else}<Copy size={14} aria-hidden="true" /> Copy{/if}
			</Button>
		</div>
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard users need to scroll long lines) -->
	<pre bind:this={pre} bind:clientWidth={width} class="code" style:--code-w={width ? `${width}px` : undefined} tabindex="0"><code>{@html sample.html}{#if erased && sample.erase === 'all'}<span class="line k-comment">// Nothing left. It was all types.</span>{/if}</code></pre>
</div>
