<script lang="ts">
	import samples from 'samples:types';
	import DataTable from '#lib/components/DataTable.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import SampleSections from '#lib/components/SampleSections.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { types } from '#lib/content/sections.ts';
	import { utilities } from '#lib/content/utilities.ts';
	import Distribute from '#lib/diagrams/Distribute.svelte';
	import Mapped from '#lib/diagrams/Mapped.svelte';

	const code = (s: string) => `<code>${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>`;
	const rows = utilities.map((u) => [code(u.name), u.what, code(u.example), code(u.result)]);
	const declarations = `interface User { id: number; name: string; email?: string }
type Shape = { kind: 'circle'; r: number } | { kind: 'square'; side: number };
declare function load(id: number, force: boolean): Promise<User>;
declare class Point { constructor(x: number, y: number) }`;
	const extraText = { utility: utilities.map((u) => Object.values(u).join(' ')).join(' ').toLowerCase() };
</script>

<Seo title="Type Toolbox" description="keyof, mapped, conditional and template literal types, plus every built-in utility type with a checked example." />

<PageHeader title="Type Toolbox">Types computed from other types. Handy in libraries and shared code. In app code, reach for the simplest one that works.</PageHeader>

<SampleSections {samples} sections={types} placeholder="Filter, e.g. Omit, infer, readonly…" {extra} {extraText} />

{#snippet extra(id: string)}
	{#if id === 'utility'}
		<pre class="code rounded-sm border border-rule bg-code px-3.5"><code>{declarations}</code></pre>
		<DataTable heads={['Helper', 'What it does', 'Example', 'Gives you']} {rows} />
	{:else if id === 'mapped'}<Mapped />
	{:else if id === 'conditional'}<Distribute />{/if}
{/snippet}
