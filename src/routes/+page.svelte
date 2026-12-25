<script lang="ts">
	import samples from 'samples:cheatsheet';
	import home from 'samples:home';
	import CodeBlock from '#lib/components/CodeBlock.svelte';
	import SampleSections from '#lib/components/SampleSections.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { cheatsheet } from '#lib/content/sections.ts';
	import Narrowing from '#lib/diagrams/Narrowing.svelte';
	import Pipeline from '#lib/diagrams/Pipeline.svelte';
	import TwoWorlds from '#lib/diagrams/TwoWorlds.svelte';
	import TypeTower from '#lib/diagrams/TypeTower.svelte';
</script>

<Seo title="TypeScript Cheat Sheet" description="TypeScript syntax on one page: types, unions, narrowing, functions, generics, classes and modules, in samples checked by the compiler." />

<div class="wrap">
	<header class="sheet-grid mt-2 mb-8 border border-rule">
		<div class="grid items-center gap-x-10 gap-y-8 p-5 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
			<div class="grid justify-items-start gap-5">
				<img src="/typescript-logo.svg" alt="" width="84" height="84" />
				<h1>TypeScript Cheat&nbsp;Sheet</h1>
				<p class="lede">
					Types are the plan, not the building. The compiler checks your code against them, then they’re erased and plain JavaScript runs.
					Try it: press <b class="font-semibold text-fg">Erase types</b>.
				</p>
			</div>
			{#each home as sample (sample.id)}<CodeBlock {sample} showTypes />{/each}
		</div>
		<!-- The title block every drawing has in its corner. -->
		<dl class="grid border-t border-rule bg-surface text-[15px] sm:grid-cols-3">
			<div class="px-5 py-3"><dt class="text-sm text-muted">Compiler</dt><dd class="font-medium">TypeScript {__TS_VERSION__}</dd></div>
			<div class="border-rule px-5 py-3 max-sm:border-t sm:border-l"><dt class="text-sm text-muted">Checked</dt><dd class="font-medium">All {__SAMPLE_COUNT__} samples, errors included</dd></div>
			<div class="border-rule px-5 py-3 max-sm:border-t sm:border-l"><dt class="text-sm text-muted">Settings</dt><dd class="font-medium">Defaults, plus <a href="/config#strictness">two stricter flags</a></dd></div>
		</dl>
	</header>
</div>

<SampleSections {samples} sections={cheatsheet} placeholder="Filter, e.g. readonly, keyof, catch…" {extra} home />

{#snippet extra(id: string)}
	{#if id === 'basics'}<Pipeline /><TypeTower />
	{:else if id === 'narrowing'}<Narrowing />
	{:else if id === 'modules'}<TwoWorlds />{/if}
{/snippet}
