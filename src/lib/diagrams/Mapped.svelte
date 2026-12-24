<script lang="ts">
	import Figure from '#lib/components/Figure.svelte';
	import Arrow from './Arrow.svelte';
	import Box from './Box.svelte';
	const rows = [
		{ key: 'id', from: 'number' },
		{ key: 'name', from: 'string' },
		{ key: 'admin', from: 'boolean' }
	];
</script>

<Figure
	width={900}
	height={250}
	label="A mapped type at work. Each property of User, id, name and admin, goes through the same template and comes out with a new name and a new type: getId, getName and getAdmin, each a function returning the original type."
>
	<text class="d-text" x="30" y="32">User</text>
	<text class="d-text d-mid" x="450" y="32">For each key K</text>
	<text class="d-text" x="620" y="32">{'Getters<User>'}</text>
	<rect class="d-box solid" x="300" y="48" width="290" height="180" rx="2" />
	<text class="d-code on d-mid" x="445" y="112">{'[K in keyof T'}</text>
	<text class="d-code on d-mid" x="445" y="138">{'as `get${Capitalize<K>}`]'}</text>
	<text class="d-code on d-mid" x="445" y="164">{': () => T[K]'}</text>
	{#each rows as r, i (r.key)}
		{const y = $derived(48 + i * 66)}
		<Box x={30} {y} w={200} h={48} title="{r.key}: {r.from}" code />
		<Arrow points={[[230, y + 24], [298, y + 24]]} />
		<Arrow points={[[590, y + 24], [618, y + 24]]} />
		<Box x={620} {y} w={255} h={48} title="get{r.key[0]?.toUpperCase()}{r.key.slice(1)}: () => {r.from}" code />
	{/each}
	{#snippet caption()}Read <code>[K in keyof T]</code> as a loop. <code>as</code> changes the key; the part after the colon changes the value.{/snippet}
</Figure>
