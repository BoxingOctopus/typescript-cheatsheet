<script lang="ts">
	// Code with Copy and, where it makes sense, Erase types. `heading` replaces the language name in the bar.
	import type { Snippet } from 'svelte';
	import { Check, Copy, Eraser, Undo2 } from '@lucide/svelte';
	import { copyText } from '#lib/copy.ts';
	import type { Sample } from '#lib/sample.ts';

	interface Props {
		sample: Sample;
		showTypes?: boolean;
		id?: string;
		heading?: Snippet;
	}
	let { sample, showTypes = false, id, heading }: Props = $props();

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

<article {id} class={['card', { wide: sample.wide, erased, 'show-types': showTypes || preview }]}>
	<div class="card-head">
		{#if heading}{@render heading()}{:else}<span class="file">{erased ? 'JavaScript' : sample.lang}</span>{/if}
		<div class="actions">
			{#if canErase}
				<button
					type="button"
					class="copy"
					aria-pressed={erased}
					onclick={() => (erased = !erased)}
					onpointerenter={() => (preview = true)}
					onpointerleave={() => (preview = false)}
				>
					{#if erased}<Undo2 size={15} aria-hidden="true" /> Restore types{:else}<Eraser size={15} aria-hidden="true" /> Erase types{/if}
				</button>
			{/if}
			<button type="button" class="copy" onclick={copy} aria-live="polite">
				{#if copied}<Check size={15} aria-hidden="true" /> Copied{:else}<Copy size={15} aria-hidden="true" /> Copy{/if}
			</button>
		</div>
	</div>
	{#if heading && sample.note}<p class="card-note">{@html sample.note}</p>{/if}
	{#if sample.erase === 'emits'}<p class="card-note">Needs compiling, so its types can’t just be erased.</p>{/if}
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard users need to scroll long lines) -->
	<pre bind:this={pre} bind:clientWidth={width} class="code" style:--code-w={width ? `${width}px` : undefined} tabindex="0"><code>{@html sample.html}{#if erased && sample.erase === 'all'}<span class="line k-comment">// Nothing left. It was all types.</span>{/if}</code></pre>
</article>
