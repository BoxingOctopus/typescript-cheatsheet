<script lang="ts">
	// A Flowbite table for reference rows. Cells are our own static HTML.
	import { Table, TableBody, TableBodyCell, TableBodyRow, TableHead, TableHeadCell } from 'flowbite-svelte';

	let { heads, rows }: { heads: string[]; rows: string[][] } = $props();
</script>

<div class="data-table">
	<Table>
		<TableHead>{#each heads as head (head)}<TableHeadCell>{head}</TableHeadCell>{/each}</TableHead>
		<TableBody>
			{#each rows as row (row[0])}
				<TableBodyRow>{#each row as cell, i (i)}<TableBodyCell data-label={heads[i]}>{@html cell}</TableBodyCell>{/each}</TableBodyRow>
			{/each}
		</TableBody>
	</Table>
</div>
