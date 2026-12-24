import { globSync, readFileSync } from 'node:fs';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { samples } from './vite/samples.ts';

// Absolute site origin for canonical URLs, Open Graph tags and the sitemap.
// Set SITE_URL to pin a custom domain; on Vercel it falls back to the production domain.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (process.env.SITE_URL || (host ? `https://${host}` : '')).replace(/\/+$/, '');

const { version } = JSON.parse(readFileSync('node_modules/typescript/package.json', 'utf8'));
const sampleCount = globSync('samples/**/*.ts').filter((f) => /\/\d[^/]*$/.test(f)).length;

export default defineConfig({
	define: {
		__SITE_URL__: JSON.stringify(siteUrl),
		__TS_VERSION__: JSON.stringify(version),
		__SAMPLE_COUNT__: sampleCount
	},
	// adapter-static detects Vercel at build time and writes to .vercel/output
	plugins: [samples(), tailwindcss(), sveltekit({ adapter: adapter() })]
});
