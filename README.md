# typescript-cheatsheet

TypeScript 7 on a few pages, with every sample checked by the real compiler.

- **Cheat Sheet** (`/`): the everyday syntax, from annotations to `using`
- **Type Toolbox** (`/types`): `keyof`, mapped, conditional and template literal types, and every built-in helper
- **Recipes** (`/recipes`): patterns to copy
- **Error Decoder** (`/errors`): common errors in plain words, with the fix. Link straight to one with `/errors#ts2345`
- **tsconfig & tsc** (`/config`): ready-made configs, strictness flags, the command line, monorepos
- **What's New** (`/whats-new`): 6.0, 7.0 and 7.1, and how to upgrade

Built with SvelteKit, Tailwind CSS 4 and [flowbite-svelte](https://flowbite-svelte.com/), and prerendered to static HTML with `@sveltejs/adapter-static`.

## Develop

Needs Node 22.18 or later.

```bash
npm install
npm run dev
npm run check      # type-check the site
npm run samples    # type-check the samples
npm run build      # writes ./build (or .vercel/output on Vercel)
```

## The Samples

Each file in `samples/<page>/<section>/` is one card. The numbers in the names only set the order.

```ts
// @title Annotate or infer
// @note Card text, with `code` if you need it.
let host = 'localhost';
//  ^?
host = 42;
//! 2322
```

- `//  ^?` shows the type of whatever is above the caret.
- `//! 2322` says the line above must fail with that error code.

Run `npm run samples:write` after changing one. It asks the compiler for the types and error messages and saves them in `samples/annotations.json`. `npm run samples` fails if a sample breaks, an expected error goes away, or that file is out of date, so run it after upgrading TypeScript. It also checks the tsconfig samples, the utility type table, and that every option in the tables exists.

The **Erase types** button is real too: `vite/samples.ts` runs each sample through Node's own type stripping and marks the characters it removes.

## Layout

- `src/routes/`: one folder per page
- `src/lib/components/`: the Flowbite-based pieces
- `src/lib/diagrams/`: the drawings, as SVG components
- `src/lib/content/`: section order and the reference tables
- `src/app.css`: colours, type and the blueprint styling
- `vite/samples.ts`: turns `samples/` into HTML at build time, so no highlighter ships to the browser

## Deploy

Import the repo in Vercel. It detects SvelteKit and needs no settings. Canonical URLs and the sitemap use the production domain; set `SITE_URL` to use another one.

## License

[![Creative Commons BY-NC-SA 4.0](static/cc-by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

[A Boxing Octopus Creative Project](https://boxingoctop.us), licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The full text is in [LICENSE](LICENSE).

The code samples are the exception: they're under the [MIT License](LICENSE-MIT), so you can paste them into anything, including work projects. That covers everything in `samples/` and the code snippets shown on the pages. The text, diagrams, design and the site's own source stay CC BY-NC-SA.

The TypeScript logo belongs to Microsoft and isn't covered by either license. It's used under Microsoft's [branding guidelines](https://www.typescriptlang.org/branding/). This site is unofficial and not affiliated with Microsoft.
