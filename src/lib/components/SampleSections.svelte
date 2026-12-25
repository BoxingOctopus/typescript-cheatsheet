<script lang="ts">
	// The body of a sample page: sticky filter, then one section of code cards per folder.
	import type { Snippet } from 'svelte';
	import About from './About.svelte';
	import CodeCard from './CodeCard.svelte';
	import StickyBar from './StickyBar.svelte';
	import { about } from '#lib/about.ts';
	import type { Sample } from '#lib/sample.ts';
	import type { Section } from '#lib/content/sections.ts';

	interface Props {
		samples: Sample[];
		sections: Section[];
		placeholder: string;
		noun?: string;
		/** Shown under a section's intro: diagrams, tables. Hidden while filtering unless its text matches. */
		extra?: Snippet<[id: string]>;
		/** Lowercase search text for the extras, by section id. */
		extraText?: Record<string, string>;
		/** Error pages use the code as anchor and badge. */
		errors?: boolean;
		/** Opens with the "what and why" section. */
		home?: boolean;
	}
	let { samples, sections, placeholder, noun = 'samples', extra, extraText = {}, errors = false, home = false }: Props = $props();

	let query = $state('');
	const words = $derived(query.toLowerCase().split(/\s+/).filter(Boolean));
	const matches = (text: string) => words.every((w) => text.includes(w));

	const shown = $derived(
		sections.map((s) => ({
			...s,
			samples: samples.filter((x) => x.section === s.id && matches(x.text)),
			extra: !words.length || matches(extraText[s.id] ?? '')
		}))
	);
	const count = $derived(shown.reduce((n, s) => n + s.samples.length, 0));
	const visible = $derived(shown.filter((s) => s.samples.length || (s.extra && (!words.length || extraText[s.id]))));
</script>

<StickyBar bind:query {placeholder} links={home ? [{ id: 'what-and-why', title: 'What & why' }, ...sections] : sections} count={words.length ? `${count} of ${samples.length} ${noun}` : `${samples.length} ${noun}`} />

<div class="wrap">
	{#if home && !words.length}
		<section class="section" id="what-and-why">
			<h2 class="dimension">{about.title}</h2>
			<About />
		</section>
	{/if}
	{#each visible as s (s.id)}
		<section class="section" id={s.id}>
			<h2 class="dimension">{s.title}</h2>
			{#if s.intro}<p class="intro">{@html s.intro}</p>{/if}
			{#if s.extra}{@render extra?.(s.id)}{/if}
			{#if s.samples.length}
				<div class="cards">
					{#each s.samples as sample (sample.id)}
						{#if errors}
							<CodeCard {sample} id="ts{sample.name}" badge="TS{sample.name}" />
						{:else}
							<CodeCard {sample} />
						{/if}
					{/each}
				</div>
			{/if}
		</section>
	{:else}
		<p class="empty">Nothing on this page matches “{query}”. Try a shorter word, or an error code like 2345 on the Error Decoder page.</p>
	{/each}
</div>
