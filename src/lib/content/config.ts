// Reference tables for /config and /whats-new. Cells are trusted inline HTML.
// scripts/check-samples.ts checks that every option named here exists in the installed compiler.
const c = (s: string) => `<code>${s}</code>`;

/** [option, what it does, on by default?] */
export const strictness: [string, string, string][] = [
	['strict', 'The whole family: no implicit <code>any</code>, checks for <code>null</code>, safer functions, classes and <code>catch</code>.', 'On since 6.0'],
	['noUncheckedIndexedAccess', 'Looking something up by index or key may give <code>undefined</code>.', 'Off, on in <code>--init</code>'],
	['exactOptionalPropertyTypes', '<code>x?: string</code> means missing, not <code>undefined</code>.', 'Off, on in <code>--init</code>'],
	['noImplicitOverride', 'Say <code>override</code> when a method replaces its parent’s.', 'Off'],
	['noFallthroughCasesInSwitch', 'Every non-empty <code>case</code> must end.', 'Off'],
	['noImplicitReturns', 'Every path returns something, or none do.', 'Off'],
	['noUnusedLocals', 'Unused variables are errors. Many leave this to a linter.', 'Off'],
	['noUncheckedSideEffectImports', '<code>import "./setup"</code> must point at a real file.', 'On since 6.0'],
	['erasableSyntaxOnly', 'Bans syntax that needs compiling: enums, parameter properties, namespaces with code in them.', 'Off'],
	['skipLibCheck', 'Doesn’t check <code>.d.ts</code> files. Faster, and hides problems in packages you can’t fix.', 'Off, on in <code>--init</code>']
];

export const commands: [string, string][] = [
	['npm install -D typescript', 'Install it for this project.'],
	['npx tsc --init', 'Write a starter <code>tsconfig.json</code>.'],
	['npx tsc --noEmit', 'Check the project and write nothing. The one for CI.'],
	['npx tsc --watch', 'Keep checking as you save.'],
	['npx tsc --build', 'Build this project and everything it references, skipping what hasn’t changed.'],
	['npx tsc --ignoreConfig demo.ts', 'Compile a single file. Without the flag it’s an error if there is a <code>tsconfig.json</code>.'],
	['npx tsc --showConfig', 'Print the settings after every <code>extends</code> and default is applied.'],
	['npx tsc --traceResolution', 'Explain where each import was looked for.'],
	['npx tsc --explainFiles', 'Explain why each file is part of the project.'],
	['npx tsc --extendedDiagnostics', 'Show where the time and memory went.'],
	['npx tsc --checkers 8', 'Use more checker threads. The default is 4. Faster, and uses more memory.'],
	['node src/main.ts', 'Run it. Node 22.18 and later strips the types itself, without checking them.']
];

/** [before, after, note] */
export const migration: [string, string, string][] = [
	['@types packages just work', c('"types": ["node"]'), 'The list is empty by default since 6.0. This is the change most projects notice.'],
	[c('"baseUrl": "."'), c('"paths": { "@/*": ["./src/*"] }'), 'Removed. Write the folder into each path.'],
	[c('"moduleResolution": "node"'), c('"bundler"') + ' or ' + c('"nodenext"'), 'Removed, along with <code>node10</code> and <code>classic</code>.'],
	[c('"target": "es5"'), c('"es2015"') + ' or later', 'Removed. For ES5, run another tool on the output.'],
	[c('"module": "amd"'), c('"esnext"') + ' and a bundler', 'Removed, along with <code>umd</code>, <code>systemjs</code> and <code>outFile</code>.'],
	[c('"esModuleInterop": false'), 'Delete it', 'Always on now.'],
	['Output in <code>dist/index.js</code>', c('"rootDir": "src"'), 'The root is now the folder of the <code>tsconfig.json</code>, so without this you get <code>dist/src/index.js</code>.'],
	[c('module Shop { }'), c('namespace Shop { }'), '<code>declare module "x"</code> is still fine.'],
	[c('assert { type: "json" }'), c('with { type: "json" }'), 'The final syntax for import attributes.'],
	[c("import ts from 'typescript'"), c("'typescript/sync'") + ' or ' + c("'typescript/async'"), 'The old compiler API is gone. Tools that need it can use <code>@typescript/typescript6</code>.']
];

/** Full builds, from Microsoft's 7.0 announcement: [project, 6.0 seconds, 7.0 seconds] */
export const buildTimes: [string, number, number][] = [
	['VS Code', 125.7, 10.6],
	['Sentry', 139.8, 15.7],
	['Bluesky', 24.3, 2.8],
	['Playwright', 12.8, 1.47],
	['tldraw', 11.2, 1.46]
];
