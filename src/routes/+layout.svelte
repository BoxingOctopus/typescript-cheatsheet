<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import { Button, Dropdown, DropdownItem, Footer, NavBrand, Navbar, ThemeProvider } from 'flowbite-svelte';
	import { Menu, X } from '@lucide/svelte';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { theme } from '#lib/flowbite-theme.ts';
	import { pages } from '#lib/site.ts';

	let { children } = $props();
	let menuOpen = $state(false);

	// Prerendered with the build year, then corrected in the browser so it's always the current year.
	let year = $state(new Date().getFullYear());
	onMount(() => (year = new Date().getFullYear()));

	const link = 'text-accent underline underline-offset-2';
</script>

<ThemeProvider {theme}>
	<div class="wrap">
		<Navbar fluid class="bg-transparent px-0 py-3 sm:px-0 dark:bg-transparent" aria-label="Site">
			<NavBrand href="/" class="gap-2.5 text-fg no-underline">
				<img src="/favicon.svg" alt="" width="26" height="26" />
				<span class="font-display text-[18px] font-semibold">TypeScript Cheat Sheet</span>
			</NavBrand>
			<div class="flex items-center gap-1">
				<div class="mr-2 hidden gap-1 lg:flex">
					{#each pages.slice(1) as p (p.path)}
						{const here = $derived(page.url.pathname === p.path)}
						<a href={p.path} aria-current={here ? 'page' : undefined} class="border-b-2 px-2.5 py-1 text-[15px] font-medium no-underline hover:border-rule {here ? 'border-accent text-accent' : 'border-transparent text-fg'}">{p.label}</a>
					{/each}
				</div>
				<ThemeToggle />
				<div class="lg:hidden">
					<Button color="alternative" size="xs" class="rounded-sm p-2" aria-label="Menu" title="Menu" aria-haspopup="menu" aria-expanded={menuOpen}>
						{#if menuOpen}<X size={18} aria-hidden="true" />{:else}<Menu size={18} aria-hidden="true" />{/if}
					</Button>
					<Dropdown bind:isOpen={menuOpen} simple placement="bottom-end" activeUrl={page.url.pathname} class="z-50 w-56">
						{#each pages as p (p.path)}
							<DropdownItem href={p.path} classes={{ active: 'font-semibold' }} onclick={() => (menuOpen = false)}>{p.label}</DropdownItem>
						{/each}
					</Dropdown>
				</div>
			</div>
		</Navbar>

		<main>{@render children()}</main>

		<Footer class="mt-20 rounded-none border-t border-rule bg-transparent px-0 py-5 text-sm text-muted shadow-none md:block md:px-0 md:py-5 dark:bg-transparent">
			<a href="https://boxingoctop.us" target="_blank" rel="noopener" class={link}>A Boxing Octopus Creative Project</a>
			<span class="mx-1.5" aria-hidden="true">|</span>
			© {year} Boxing Octopus Creative. All rights reserved.
			<span class="mx-1.5" aria-hidden="true">|</span>
			An unofficial reference, not affiliated with Microsoft. The TypeScript logo belongs to Microsoft. For the full story, read the
			<a href="https://www.typescriptlang.org/docs/" target="_blank" rel="noopener" class={link}>TypeScript docs</a>.
		</Footer>
	</div>
</ThemeProvider>
