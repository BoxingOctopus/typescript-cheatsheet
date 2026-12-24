<script lang="ts">
	import Figure from '#lib/components/Figure.svelte';
	import Arrow from './Arrow.svelte';
	import Box from './Box.svelte';

	const steps = [
		{ y: 82, check: 'x === null', out: 'null', left: 'string | number | Date' },
		{ y: 162, check: "typeof x === 'string'", out: 'string', left: 'number | Date' },
		{ y: 242, check: 'x instanceof Date', out: 'Date', left: 'number' }
	];
</script>

<Figure
	width={880}
	height={320}
	label="Narrowing a union step by step. x starts as string, number, Date or null. Checking for null removes null. Checking typeof string removes string. Checking instanceof Date removes Date. Only number is left."
>
	<text class="d-note" x="40" y="26">Type of x</text>
	<text class="d-note d-mid" x="475" y="26">Check</text>
	<text class="d-note" x="690" y="26">Inside the if</text>
	<Box x={40} y={38} w={280} h={36} title="string | number | Date | null" code look="solid" />
	{#each steps as s, i (s.check)}
		<Box x={350} y={s.y - 8} w={250} h={36} title={s.check} code look="dashed" />
		<Box x={690} y={s.y - 8} w={150} h={36} title={s.out} code />
		<Arrow points={[[600, s.y + 10], [688, s.y + 10]]} />
		<text class="d-note d-mid" x="644" y={s.y + 3}>yes</text>
		<Arrow points={[[180, i ? s.y - 12 : 74], [180, s.y + 30]]} />
		<path class="d-line dashed" d="M182 {s.y + 10}H350" />
		<Box x={40} y={s.y + 32} w={280} h={36} title={s.left} code />
	{/each}
	{#snippet caption()}Each check that returns early takes one member off the union for the rest of the function.{/snippet}
</Figure>
