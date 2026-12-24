<script lang="ts">
	import samples from 'samples:errors';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import SampleSections from '#lib/components/SampleSections.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { errors } from '#lib/content/sections.ts';
</script>

<Seo title="Error Decoder" description="The TypeScript errors you’ll meet most, what they mean in plain words, and how to fix each one." />

<PageHeader title="Error Decoder">The errors you’ll meet most, in plain words, with the fix. Paste a code like 2345 or part of the message to find yours.</PageHeader>

<SampleSections {samples} sections={errors} placeholder="Filter by code or message, e.g. 2322, possibly…" noun="errors" errors />
