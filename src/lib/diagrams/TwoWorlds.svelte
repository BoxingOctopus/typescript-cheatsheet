<script lang="ts">
	import Figure from '#lib/components/Figure.svelte';
	import Arrow from './Arrow.svelte';
	const only = (x: number, items: string[]) => items.map((text, i) => ({ text, x, y: 96 + i * 30 }));
	const labels = [
		...only(165, ['interface', 'type', 'type parameters', 'import type']),
		...only(450, ['class', 'enum', 'import']),
		...only(735, ['const, let', 'function', 'parameters', 'namespace'])
	];
</script>

<Figure
	width={900}
	height={300}
	label="Two sets of names. Interfaces, type aliases, type parameters and import type exist only as types and are erased. const, let, functions and parameters exist only as values and stay in the JavaScript. Classes and enums create both. typeof takes you from a value to its type; nothing goes the other way."
>
	<rect class="d-box" x="30" y="40" width="560" height="190" rx="2" style="fill-opacity:.6" />
	<rect class="d-box dashed" x="310" y="54" width="560" height="190" rx="2" style="fill-opacity:.6" />
	<text class="d-text" x="30" y="28">Types: erased</text>
	<text class="d-text" x="870" y="28" text-anchor="end">Values: in your JavaScript</text>
	{#each labels as l (l.text)}<text class="d-code d-mid" x={l.x} y={l.y}>{l.text}</text>{/each}
	<Arrow points={[[735, 246], [735, 276], [165, 276], [165, 232]]} />
	<text class="d-code" x="396" y="268">typeof value</text>
	{#snippet caption()}A class or an enum makes a value and a type with the same name. There is no way back from a type to a value, which is why you can’t loop over an interface.{/snippet}
</Figure>
