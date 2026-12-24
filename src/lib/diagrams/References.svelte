<script lang="ts">
	import Figure from '#lib/components/Figure.svelte';
	import Arrow from './Arrow.svelte';
	import Box from './Box.svelte';
</script>

<Figure
	width={900}
	height={230}
	label="Project references in a monorepo. tsc --build builds shared first, then api and web at the same time, because both depend only on shared's .d.ts files."
>
	<Box x={30} y={80} w={190} h={70} title="shared" lines={['no dependencies']} look="solid" />
	<Box x={350} y={80} w={170} h={70} title="shared/dist" lines={['*.d.ts, .tsbuildinfo']} />
	<Box x={660} y={20} w={210} h={70} title="api" lines={['references shared']} look="solid" />
	<Box x={660} y={140} w={210} h={70} title="web" lines={['references shared']} look="solid" />
	<Arrow points={[[220, 115], [348, 115]]} />
	<Arrow points={[[520, 100], [590, 100], [590, 55], [658, 55]]} />
	<Arrow points={[[520, 130], [590, 130], [590, 175], [658, 175]]} />
	<text class="d-note d-mid" x="284" y="105">1. builds</text>
	<text class="d-note d-mid" x="590" y="122">2. both at once</text>
	{#snippet caption()}Change <code>api</code> and only <code>api</code> is rebuilt. Change the inside of <code>shared</code> without touching its exported types and the others don’t need checking again.{/snippet}
</Figure>
