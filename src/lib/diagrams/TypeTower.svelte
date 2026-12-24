<script lang="ts">
	import Figure from '#lib/components/Figure.svelte';
	import Arrow from './Arrow.svelte';
	import Box from './Box.svelte';

	const middle = [
		{ x: 30, title: 'string', lines: ["'a' | 'b'", '`id-${number}`'] },
		{ x: 200, title: 'number', lines: ['0 | 1', 'enums'] },
		{ x: 370, title: 'boolean', lines: ['true | false'] },
		{ x: 540, title: 'object', lines: ['arrays, functions,', 'classes, { … }'] },
		{ x: 710, title: 'null, undefined', lines: ['kept separate', 'by strict'] }
	];
</script>

<Figure
	width={890}
	height={370}
	label="Which types fit into which. unknown is at the top and accepts every value. Below it are string, number, boolean, object, null and undefined, each with narrower types inside. never is at the bottom: it fits into everything, and nothing fits into it. any ignores the rules in both directions."
>
	<Box x={270} y={20} w={350} h={62} title="unknown" lines={['accepts anything, lets you do nothing yet']} code look="solid" />
	{#each middle as m (m.title)}
		<Box x={m.x} y={140} w={150} h={88} title={m.title} lines={m.lines} code />
		<Arrow points={[[m.x + 75, 140], [m.x + 75, 111], [445, 111], [445, 84]]} />
		<Arrow points={[[445, 288], [445, 259], [m.x + 75, 259], [m.x + 75, 230]]} />
	{/each}
	<Box x={270} y={288} w={350} h={62} title="never" lines={['no value at all: fits everywhere']} code />
	<Box x={690} y={20} w={170} h={62} title="any" lines={['switches checks off']} code look="red" />
	{#snippet caption()}An arrow means “can be assigned to”. Narrowing moves you down; widening moves you up.{/snippet}
</Figure>
