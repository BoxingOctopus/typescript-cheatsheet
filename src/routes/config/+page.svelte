<script lang="ts">
	import samples from 'samples:config';
	import { Alert } from 'flowbite-svelte';
	import CodeCard from '#lib/components/CodeCard.svelte';
	import DataTable from '#lib/components/DataTable.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { commands, strictness } from '#lib/content/config.ts';
	import ModuleChoice from '#lib/diagrams/ModuleChoice.svelte';
	import References from '#lib/diagrams/References.svelte';

	const code = (s: string) => `<code>${s}</code>`;
	const inSection = (id: string) => samples.filter((s) => s.section === id);
</script>

<Seo title="tsconfig & tsc" description="Ready-made tsconfig.json files for apps, Node, libraries and monorepos, the strictness flags worth knowing, and the tsc command line." />

<PageHeader title="tsconfig & tsc">Pick the setup that matches how your code gets built, copy it, and get on with your day.</PageHeader>

{#snippet cards(id: string)}
	<div class="cards">{#each inSection(id) as sample (sample.id)}<CodeCard {sample} />{/each}</div>
{/snippet}

<div class="wrap">
	<section class="section" id="setup">
		<h2 class="dimension">Which setup?</h2>
		<ModuleChoice />
		{@render cards('recipes')}
	</section>

	<section class="section" id="strictness">
		<h2 class="dimension">Strictness</h2>
		<p class="intro">Every sample on this site is checked with the defaults, plus <code>noUncheckedIndexedAccess</code> and <code>exactOptionalPropertyTypes</code>.</p>
		<DataTable heads={['Option', 'What it does', 'By default']} rows={strictness.map(([name, ...rest]) => [code(name), ...rest])} />
	</section>

	<section class="section" id="commands">
		<h2 class="dimension">Command line</h2>
		<DataTable heads={['Command', 'What it does']} rows={commands.map(([name, what]) => [code(name), what])} />
		<Alert color="gray" role="note" class="rounded-sm border-l-4 border-accent bg-surface text-[15px] text-fg dark:bg-surface dark:text-fg">
			Vite, esbuild and Node all remove types without checking them. If nothing in CI runs <code>tsc</code>, nothing checks your types.
		</Alert>
	</section>

	<section class="section" id="monorepo">
		<h2 class="dimension">Monorepos</h2>
		<References />
		{@render cards('refs')}
	</section>

	<section class="section" id="publish">
		<h2 class="dimension">package.json</h2>
		{@render cards('publish')}
	</section>
</div>
