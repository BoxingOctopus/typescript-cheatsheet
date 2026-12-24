<script lang="ts">
	import samples from 'samples:recipes';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import SampleSections from '#lib/components/SampleSections.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { recipes } from '#lib/content/sections.ts';
</script>

<Seo title="Recipes" description="TypeScript patterns to copy: branded ids, state machines, validated input, typed events, results instead of exceptions." />

<PageHeader title="Recipes">Patterns that earn their keep in real projects. Copy one and change the names.</PageHeader>

<SampleSections {samples} sections={recipes} placeholder="Filter, e.g. env, events, brand…" noun="recipes" />
