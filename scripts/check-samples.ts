// Type-checks every sample with the real compiler and compares the result with what the site shows.
//
//   npm run samples          fail if a sample or samples/annotations.json is out of date
//   npm run samples:write    regenerate samples/annotations.json (types on hover, error text)
import { execFileSync } from 'node:child_process';
import { globSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { API, flattenDiagnosticMessage, isUnionType, TypeFormatFlags, type Type } from 'typescript/sync';
import { createFileSystemLayer } from 'typescript/fs';
import { parseSample, type Annotations } from './sample-format.ts';
import { commands, strictness } from '../src/lib/content/config.ts';
import { utilities } from '../src/lib/content/utilities.ts';

const root = join(import.meta.dirname, '..', 'samples');
const annotationsFile = join(root, 'annotations.json');
const write = process.argv.includes('--write');
const problems: string[] = [];

// Samples start with a number. Anything else is only there to be imported.
const files = globSync('**/*.ts', { cwd: root }).filter((f) => /\/\d[^/]*$/.test(f)).sort();
const samples = new Map(files.map((f) => [f, parseSample(readFileSync(join(root, f), 'utf8'))]));

// The utility-type table is checked too: each example must be identical to the result printed next to it.
const utilityFile = '__utilities.ts';
const utilityLines = utilities.map((u) => `check<Same<${u.example}, ${u.result}>>(true);`);
const utilityCode = [
	'interface User { id: number; name: string; email?: string }',
	'type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number };',
	'declare function load(id: number, force: boolean): Promise<User>;',
	'declare class Point { constructor(x: number, y: number); }',
	'type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;',
	'declare function check<T extends true>(ok: T): void;',
	...utilityLines
];

// The compiler sees the code exactly as displayed, so line numbers match.
const layer = createFileSystemLayer([
	...[...samples].map(([f, s]) => [join(root, f), s.code] as const),
	[join(root, utilityFile), utilityCode.join('\n')] as const
]);
const api = new API({ cwd: root });
const snapshot = api.createSnapshot({ openProjects: [join(root, 'tsconfig.json')], fileSystem: layer });
const project = snapshot.getConfiguredProject(join(root, 'tsconfig.json'));
if (!project) throw new Error('samples/tsconfig.json did not load');
const { program, checker } = project;

for (const d of [...program.getConfigFileParsingDiagnostics(), ...program.getGlobalDiagnostics()]) {
	problems.push(`tsconfig: ${flattenDiagnosticMessage(d, '\n')}`);
}

const diagnosticsOf = (path: string) => [...program.getSyntacticDiagnostics(path), ...program.getSemanticDiagnostics(path)];

const result: Record<string, Annotations> = {};
for (const [file, sample] of samples) {
	const path = join(root, file);
	const starts = lineStarts(sample.code);
	const locate = (pos: number) => {
		const line = starts.findLastIndex((s) => s <= pos);
		return { line, col: pos - starts[line]! };
	};
	const lines = sample.code.split('\n');

	if (!sample.title) problems.push(`${file}: no @title`);

	const errors: Annotations['errors'] = diagnosticsOf(path).map((d) => {
		const from = locate(d.pos);
		const to = locate(d.end);
		return {
			line: from.line,
			start: from.col,
			end: to.line === from.line ? to.col : lines[from.line]!.length,
			code: d.code,
			message: flattenDiagnosticMessage(d, '\n').trim()
		};
	});
	const key = (e: { line: number; code: number }) => `line ${e.line + 1} TS${e.code}`;
	const wanted = sample.errors.map(key).sort();
	const got = errors.map(key).sort();
	for (const e of errors) if (!wanted.includes(key(e))) problems.push(`${file}: unexpected ${key(e)}: ${e.message}`);
	for (const w of wanted) if (!got.includes(w)) problems.push(`${file}: expected ${w}, but it compiled`);

	const types: Annotations['types'] = [];
	for (const q of sample.queries) {
		const pos = starts[q.line]! + q.col;
		const symbol = checker.getSymbolAtPosition(path, pos);
		const type = checker.getTypeAtPosition(path, pos);
		if (!type) {
			problems.push(`${file}: nothing to show at line ${q.line + 1}, column ${q.col + 1}`);
			continue;
		}
		const flags = TypeFormatFlags.NoTruncation | TypeFormatFlags.InTypeAlias | TypeFormatFlags.UseSingleQuotesForStringLiteralType;
		types.push({ line: q.line, col: q.col, text: `${symbol?.name ?? ''}: ${show(type, flags)}` });
	}
	if (types.length || errors.length) result[file] = { types, errors };
}

for (const d of diagnosticsOf(join(root, utilityFile))) {
	const line = utilityCode.join('\n').slice(0, d.pos).split('\n').length - 1;
	problems.push(`utility table: ${utilityCode[line]} ${flattenDiagnosticMessage(d, ' ')}`);
}

// `keyof User` is accurate but not much help: spell out its members instead.
function show(type: Type, flags: TypeFormatFlags): string {
	const text = checker.typeToString(type, undefined, flags);
	if (!text.startsWith('keyof ') || !isUnionType(type)) return text;
	return type.getTypes().map((t) => checker.typeToString(t, undefined, flags)).join(' | ');
}

snapshot.dispose();
api.close();

// The tsconfig samples must load without complaints, and every option in the /config tables must exist.
const tsc = join(root, '..', 'node_modules', 'typescript', 'bin', 'tsc');
const runTsc = (...args: string[]) => {
	try {
		return execFileSync(process.execPath, [tsc, ...args], { encoding: 'utf8' });
	} catch (error) {
		return (error as { stdout: string }).stdout;
	}
};
const temp = mkdtempSync(join(tmpdir(), 'samples-'));
mkdirSync(join(temp, 'packages/api/src'), { recursive: true });
mkdirSync(join(temp, 'packages/api/node_modules'), { recursive: true });
writeFileSync(join(temp, 'packages/api/src/index.ts'), 'export {};');
writeFileSync(join(temp, 'tsconfig.base.json'), '{}');
const configs = globSync('config/**/*.tsconfig.jsonc', { cwd: root });
for (const file of configs) {
	const config = join(temp, 'packages/api/tsconfig.json');
	writeFileSync(config, parseSample(readFileSync(join(root, file), 'utf8')).code);
	for (const line of runTsc('-p', config, '--showConfig').split('\n')) if (/error TS/.test(line)) problems.push(`${file}: ${line}`);
}
rmSync(temp, { recursive: true });

const known = new Set(runTsc('--all').match(/(?<=^--?|, -)\w+/gm));
for (const [name] of strictness) if (!known.has(name)) problems.push(`strictness table: no option called ${name}`);
for (const [command] of commands) {
	if (!command.startsWith('npx tsc')) continue;
	for (const [, flag] of command.matchAll(/--(\w+)/g)) if (!known.has(flag!)) problems.push(`command table: no option called --${flag}`);
}

const json = JSON.stringify(result, null, '\t') + '\n';
if (write) writeFileSync(annotationsFile, json);
else if (readFileSync(annotationsFile, 'utf8') !== json) problems.push('annotations.json is out of date: run npm run samples:write');

if (problems.length) {
	console.error(problems.join('\n'));
	process.exitCode = 1;
} else {
	const count = Object.values(result).reduce((n, a) => n + a.types.length + a.errors.length, 0);
	console.log(`${samples.size} samples, ${configs.length} tsconfig files, ${count} annotations and ${utilities.length} utility types checked (${relative(process.cwd(), root)}/)`);
}

function lineStarts(text: string): number[] {
	const starts = [0];
	for (let i = 0; i < text.length; i++) if (text[i] === '\n') starts.push(i + 1);
	return starts;
}
