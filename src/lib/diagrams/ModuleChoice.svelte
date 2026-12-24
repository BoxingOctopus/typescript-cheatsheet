<script lang="ts">
	import Figure from '#lib/components/Figure.svelte';
	import Arrow from './Arrow.svelte';
	import Box from './Box.svelte';
</script>

<Figure
	width={940}
	height={330}
	label="Choosing the module setting. If a bundler builds your code, use module preserve. If not, and Node runs the .ts files directly, use module nodenext with noEmit and erasableSyntaxOnly. Otherwise tsc writes the JavaScript: use module nodenext with an outDir, and add declaration if you publish it."
>
	<Box x={30} y={30} w={260} h={64} title="Does a bundler build it?" lines={['Vite, esbuild, webpack, Next.js']} look="dashed" />
	<Box x={30} y={144} w={260} h={64} title="Does Node run the .ts files?" lines={['node src/main.ts']} look="dashed" />
	<Box x={30} y={254} w={260} h={56} title="Then tsc writes the JavaScript" look="dashed" />
	<Arrow points={[[160, 94], [160, 142]]} />
	<Arrow points={[[160, 208], [160, 252]]} />
	<text class="d-note" x="172" y="124">no</text>
	<text class="d-note" x="172" y="236">no</text>
	<Arrow points={[[290, 62], [398, 62]]} />
	<Arrow points={[[290, 176], [398, 176]]} />
	<Arrow points={[[290, 282], [398, 282]]} />
	<text class="d-note d-mid" x="342" y="52">yes</text>
	<text class="d-note d-mid" x="342" y="166">yes</text>
	<Box x={400} y={30} w={510} h={64} title={'"module": "preserve"'} lines={['+ noEmit. Imports need no file extension.']} code look="solid" />
	<Box x={400} y={144} w={510} h={64} title={'"module": "nodenext"'} lines={['+ noEmit, erasableSyntaxOnly. Import with .ts extensions.']} code look="solid" />
	<Box x={400} y={250} w={510} h={64} title={'"module": "nodenext"'} lines={['+ outDir, and declaration if you publish. Import with .js extensions.']} code look="solid" />
	{#snippet caption()}You rarely need to set <code>moduleResolution</code>: it follows from <code>module</code>.{/snippet}
</Figure>
