// The "what and why" section on the home page. Trusted, hand-written HTML.
export const about = {
	title: 'What is TypeScript, and why use it?',
	what: 'TypeScript is JavaScript with types. You describe the shape of your data, the compiler checks your code against it, and then the types are removed and plain JavaScript runs.',
	why: [
		'<strong>Mistakes show up in the editor.</strong> Typos, missing fields and forgotten nulls get caught before anything runs.',
		'<strong>Your editor knows things.</strong> Autocomplete that’s right, and renames that reach the whole project.',
		'<strong>You can move in gradually.</strong> Your JavaScript already works. Add types one file at a time.',
		'<strong>Everyone’s already here.</strong> Most popular npm packages have types, and current versions of Node run simple TypeScript files as they are.'
	],
	not: [
		'<strong>It’s a ten-line script.</strong> Plain <a href="https://js.cheatsheets.boxingoctopus.io">JavaScript</a> needs no setup, and a <code>// @ts-check</code> at the top still gets you some checking.',
		'<strong>You want your data checked at run time.</strong> Types are gone by then. Check what comes from outside with a library such as Zod.',
		'<strong>It’s heavy number crunching.</strong> TypeScript runs exactly as fast as JavaScript, because it is JavaScript. Look at <a href="https://golang.cheatsheets.boxingoctopus.io">Go</a> or <a href="https://rust.cheatsheets.boxingoctopus.io">Rust</a>.'
	]
};
