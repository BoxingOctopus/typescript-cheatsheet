<script lang="ts">
	import Figure from '#lib/components/Figure.svelte';
	import Arrow from './Arrow.svelte';
	import Box from './Box.svelte';
	const members = [
		{ t: "'a'", keep: false },
		{ t: "'b'", keep: true },
		{ t: "'c'", keep: true }
	];
</script>

<Figure
	width={900}
	height={250}
	label="How Exclude works. The union a, b, c is split into its members. Each is tested on its own: does it extend a? a does, so it becomes never and vanishes. b and c don't, so they stay. The results are joined into the union b or c."
>
	<Box x={20} y={101} w={150} h={48} title="'a' | 'b' | 'c'" code look="solid" />
	{#each members as m, i (m.t)}
		{const y = $derived(30 + i * 71)}
		<Arrow points={[[170, 125], [200, 125], [200, y + 24], [228, y + 24]]} />
		<Box x={230} {y} w={250} h={48} title="{m.t} extends 'a' ?" code look="dashed" />
		<Arrow points={[[480, y + 24], [558, y + 24]]} red={!m.keep} />
		<text class="d-note d-mid" x="516" y={y + 16}>{m.keep ? 'no' : 'yes'}</text>
		<Box x={560} {y} w={100} h={48} title={m.keep ? m.t : 'never'} code look={m.keep ? '' : 'red'} />
		{#if m.keep}<Arrow points={[[660, y + 24], [695, y + 24], [695, 125], [738, 125]]} />{/if}
	{/each}
	<Box x={740} y={101} w={140} h={48} title="'b' | 'c'" code look="solid" />
	{#snippet caption()}<code>{"Exclude<'a' | 'b' | 'c', 'a'>"}</code> tests each member separately. <code>never</code> is an empty union, so it drops out when the results are joined.{/snippet}
</Figure>
