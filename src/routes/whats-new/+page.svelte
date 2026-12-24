<script lang="ts">
	import samples from 'samples:whats-new';
	import CodeCard from '#lib/components/CodeCard.svelte';
	import DataTable from '#lib/components/DataTable.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { buildTimes, migration } from '#lib/content/config.ts';
	import Timeline from '#lib/diagrams/Timeline.svelte';

	const inSection = (id: string) => samples.filter((s) => s.section === id);
	const blog = 'https://devblogs.microsoft.com/typescript/';
</script>

<Seo title="What’s New" description="TypeScript 6.0, 7.0 and 7.1: what changed, what broke, and how to upgrade an older project." />

<PageHeader title="What’s New">Three big releases in one year: stricter defaults, a compiler rewritten in Go, and a new API to go with it.</PageHeader>

<div class="wrap">
	<Timeline />

	<section class="section" id="upgrade">
		<h2 class="dimension">Coming from 5.x</h2>
		<p class="intro">Go to 6.0 first. It warns about everything 7.0 removes, and <code>"ignoreDeprecations": "6.0"</code> keeps the old options working while you sort them out. Then install 7.</p>
		<DataTable heads={['If you have', 'Use', 'Why']} rows={migration} />
	</section>

	<section class="section" id="v71">
		<h2 class="dimension">TypeScript 7.1</h2>
		<ul class="grid max-w-[75ch] list-disc gap-1.5 pl-5">
			<li><b class="font-semibold">An API for tools.</b> <code>typescript/sync</code> and <code>typescript/async</code> talk to the Go compiler. This site uses it to read the types you see under each sample.</li>
			<li><b class="font-semibold">Content mappers.</b> Plugins that let <code>tsc</code> check <code>.svelte</code>, <code>.vue</code>, <code>.astro</code> and other files. They run code, so <code>tsc</code> needs <code>--runExternalCode</code>.</li>
			<li><b class="font-semibold">Faster again.</b> Microsoft measured 17 to 54 percent less checking time than 7.0, and 27 to 49 percent less memory.</li>
		</ul>
		<div class="cards">{#each inSection('71') as sample (sample.id)}<CodeCard {sample} />{/each}</div>
		<p class="intro">More in the <a href="{blog}announcing-typescript-7-1/">7.1 announcement</a>.</p>
	</section>

	<section class="section" id="v70">
		<h2 class="dimension">TypeScript 7.0</h2>
		<p>The same language, with a new compiler that uses all your cores. Seconds for a full build, as <a href="{blog}announcing-typescript-7-0/">published by Microsoft</a>:</p>
		<DataTable heads={['Project', '6.0', '7.0', 'Speed-up']} rows={buildTimes.map(([name, before, after]) => [name, `${before} s`, `${after} s`, `${(before / after).toFixed(1)}×`])} />
	</section>

	<section class="section" id="v60">
		<h2 class="dimension">TypeScript 6.0</h2>
		<p>The last release of the original compiler. <code>strict</code> is on, <code>types</code> is empty, and the target is the latest finished JavaScript version unless you say otherwise.</p>
		<div class="cards">{#each inSection('60') as sample (sample.id)}<CodeCard {sample} />{/each}</div>
		<p class="intro">More in the <a href="{blog}announcing-typescript-6-0/">6.0 announcement</a>.</p>
	</section>
</div>
