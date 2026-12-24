<script lang="ts">
	import '../app.css';
	import { ThemeProvider } from 'flowbite-svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { theme } from '#lib/flowbite-theme.ts';
	import { pages, siteName } from '#lib/site.ts';

	let { children } = $props();

	const links = pages.slice(1).map((p) => ({ href: p.path, label: p.label }));
</script>

<ThemeProvider {theme}>
	<div class="site">
		<a class="skip-link" href="#main">Skip to content</a>

		<SiteHeader name={siteName} {links}>
			{#snippet mark()}<img src="/favicon.svg" alt="" width="26" height="26" />{/snippet}
		</SiteHeader>

		<main id="main">{@render children()}</main>

		<footer class="site-footer">
			<div class="wrap">
				<div>
					<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">
						<img src="/cc-by-nc-sa.svg" alt="CC BY-NC-SA 4.0" width="100" height="35" />
					</a>
					<p>
						<a href="https://boxingoctop.us" target="_blank" rel="noopener">A Boxing Octopus Creative Project</a>.
						Licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">CC BY-NC-SA 4.0</a>, except for the TypeScript logo.
						Code samples: <a href="/LICENSE-MIT.txt" target="_blank" rel="noopener">MIT</a>.
					</p>
				</div>
				<p class="trademark">
					Unofficial, and not affiliated with or endorsed by Microsoft. The TypeScript logo belongs to Microsoft.
					For the full story, read the <a href="https://www.typescriptlang.org/docs/" target="_blank" rel="noopener">TypeScript docs</a>.
				</p>
			</div>
		</footer>
	</div>
</ThemeProvider>
