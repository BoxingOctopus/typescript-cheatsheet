<script lang="ts">
	import Figure from '#lib/components/Figure.svelte';
	import Arrow from './Arrow.svelte';
	import Box from './Box.svelte';
</script>

<Figure
	width={960}
	height={270}
	label="How TypeScript runs. A .ts file goes two ways. The type checker reads it and reports errors. Separately, a tool erases the types and leaves JavaScript, which is what runs. Declarations, .d.ts files, keep the types for other projects."
>
	<Box x={30} y={95} w={170} h={80} title="app.ts" lines={['code + types']} code look="solid" />
	<Box x={330} y={20} w={230} h={76} title="Check" lines={['tsc --noEmit, your editor']} />
	<Box x={330} y={174} w={230} h={76} title="Erase" lines={['Vite, Node, Bun, Deno, tsc']} />
	<Box x={700} y={20} w={230} h={76} title="Errors" lines={['for you, before it runs']} look="red" />
	<Box x={700} y={174} w={230} h={76} title="app.js" lines={['no types, no checks']} code />
	<Arrow points={[[200, 120], [265, 120], [265, 58], [328, 58]]} />
	<Arrow points={[[200, 150], [265, 150], [265, 212], [328, 212]]} />
	<Arrow points={[[560, 58], [698, 58]]} red />
	<Arrow points={[[560, 212], [698, 212]]} />
	<text class="d-note d-mid" x="445" y="140">These two don’t wait for each other</text>
	{#snippet caption()}Checking and running are separate jobs. Code with type errors can still run, and types never do anything at run time.{/snippet}
</Figure>
