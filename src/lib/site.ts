// Site-wide metadata used by the <Seo> component, sitemap and robots.txt.
export const siteName = 'TypeScript Cheat Sheet';

/** Absolute origin, e.g. "https://example.vercel.app", or '' when unknown (local dev). */
export const siteUrl = __SITE_URL__;

/** Social share image, served from /static. */
export const shareImage = {
	path: '/og-image.png',
	width: 1200,
	height: 630,
	alt: 'TypeScript Cheat Sheet: syntax, types, recipes, errors and tsconfig, every sample checked by the compiler'
};

/** Every page, for the menu and the sitemap. */
export const pages = [
	{ path: '/', label: 'Cheat Sheet' },
	{ path: '/types', label: 'Type Toolbox' },
	{ path: '/recipes', label: 'Recipes' },
	{ path: '/errors', label: 'Error Decoder' },
	{ path: '/config', label: 'tsconfig & tsc' },
	{ path: '/whats-new', label: 'What’s New' }
] as const;

export const absolute = (path: string) => (siteUrl ? siteUrl + path : path);
