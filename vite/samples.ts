// Turns samples/<page>/ into ready-to-show HTML at build time, so no highlighter ships to the browser.
//
//   import samples from 'samples:cheatsheet';
//
// For TypeScript, every character that Node's own type stripping removes is wrapped in <i class="t">.
// That's what the "Erase types" button hides.
import { globSync, readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { join } from 'node:path';
import { createCssVariablesTheme, createHighlighter, type Highlighter } from 'shiki';
import type { Plugin } from 'vite';
import { parseSample, type Annotations, type ParsedSample } from '../scripts/sample-format.ts';
import type { Sample } from '../src/lib/sample.ts';

const root = join(import.meta.dirname, '..', 'samples');
const theme = createCssVariablesTheme({ name: 'drafting', variablePrefix: '--hl-', fontStyle: false });

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Text with `code` in it, as HTML. */
const prose = (s: string) => escape(s).replace(/`([^`]+)`/g, '<code>$1</code>');

export function samples(): Plugin {
	let highlighter: Promise<Highlighter>;
	return {
		name: 'samples',
		buildStart() {
			highlighter ??= createHighlighter({ themes: [theme], langs: ['typescript', 'jsonc'] });
		},
		resolveId(id) {
			if (id.startsWith('samples:')) return '\0' + id;
		},
		async load(id) {
			if (!id.startsWith('\0samples:')) return;
			const page = id.slice('\0samples:'.length);
			const annotationsFile = join(root, 'annotations.json');
			this.addWatchFile(annotationsFile);
			const annotations: Record<string, Annotations> = JSON.parse(readFileSync(annotationsFile, 'utf8'));
			const explained = new Set(globSync('errors/*/*.ts', { cwd: root }).map((f) => Number(/(\d+)\.ts$/.exec(f)?.[1])));

			const list: Sample[] = [];
			for (const file of globSync(`${page}/**/*.{ts,jsonc}`, { cwd: root }).sort()) {
				if (!/\/\d[^/]*$/.test(file)) continue;
				this.addWatchFile(join(root, file));
				list.push(render(await highlighter, file, annotations[file], explained));
			}
			if (!list.length) this.error(`No samples in samples/${page}`);
			return `export default ${JSON.stringify(list)}`;
		}
	};
}

function render(highlighter: Highlighter, file: string, notes: Annotations | undefined, explained: Set<number>): Sample {
	const parsed = parseSample(readFileSync(join(root, file), 'utf8'));
	const [, section, name] = /\/(?:\d+-)?([^/]+)\/(?:\d+-)?([^/.]+)[^/]*$/.exec(file)!;
	const lang = file.endsWith('.ts') ? 'typescript' : 'jsonc';
	const erased = lang === 'typescript' ? erasedCharacters(parsed.code) : undefined;
	const { html, empty } = toHtml(highlighter, parsed, lang, erased, notes, explained);
	return {
		id: section === name ? name! : `${section}-${name}`,
		section: section!,
		name: name!,
		title: prose(parsed.title),
		note: prose(parsed.note),
		wide: parsed.wide,
		lang: lang === 'typescript' ? 'TypeScript' : /tsconfig/.test(file) ? 'tsconfig.json' : 'package.json',
		code: parsed.code,
		html,
		erase: lang !== 'typescript' ? 'none' : !erased ? 'emits' : empty ? 'all' : erased.some(Boolean) ? 'some' : 'none',
		text: `${parsed.title} ${parsed.note} ${parsed.code} ${notes?.errors.map((e) => `TS${e.code} ${e.message}`).join(' ') ?? ''}`.toLowerCase()
	};
}

/** Which characters are types, or undefined when the code can't simply be erased (enums and the like). */
function erasedCharacters(code: string): boolean[] | undefined {
	let js: string;
	try {
		js = stripTypeScriptTypes(code, { mode: 'strip' });
	} catch {
		return undefined;
	}
	const erased = Array.from({ length: code.length }, (_, i) => code[i] !== js[i]);
	// Spaces inside or right before an erased run go with it, so no gaps are left behind.
	for (let i = 0; i < code.length; i++) {
		if (code[i] !== ' ' || erased[i]) continue;
		let end = i;
		while (code[end] === ' ') end++;
		const before = i > 0 && erased[i - 1];
		const after = end < code.length && erased[end];
		if (after && (before || !/[=(,{[]/.test(code[i - 1] ?? ''))) for (let k = i; k < end; k++) erased[k] = true;
		i = end - 1;
	}
	return erased;
}

function toHtml(
	highlighter: Highlighter,
	{ code }: ParsedSample,
	lang: 'typescript' | 'jsonc',
	erased: boolean[] | undefined,
	notes: Annotations | undefined,
	explained: Set<number>
) {
	const { tokens } = highlighter.codeToTokens(code, { lang, theme: 'drafting' });
	let offset = 0;
	let blankKept = true; // the previous line that stays when erased was blank
	let empty = true;
	const rows = tokens.map((line, n) => {
		const text = line.map((t) => t.content).join('');
		const problems = notes?.errors.filter((e) => e.line === n) ?? [];
		const cells: { char: string; colour: string; type: boolean; bad: boolean }[] = [];
		let col = 0;
		for (const token of line) {
			for (const char of token.content) {
				cells.push({
					char,
					colour: token.color ?? '',
					type: erased?.[offset + col] ?? false,
					bad: problems.some((e) => col >= e.start && col < e.end)
				});
				col += char.length;
			}
		}
		offset += text.length + 1;

		const kept = cells.filter((c) => !c.type).map((c) => c.char).join('').trim();
		const wasBlank = !text.trim();
		const gone = wasBlank ? blankKept : !kept && !!erased;
		if (!gone) blankKept = wasBlank;
		if (kept && !kept.startsWith('//')) empty = false;

		let html = '';
		for (let i = 0; i < cells.length; ) {
			const from = cells[i]!;
			let run = '';
			while (i < cells.length && cells[i]!.colour === from.colour && cells[i]!.type === from.type && cells[i]!.bad === from.bad) run += cells[i++]!.char;
			const classes = [tokenClass(from.colour), from.type && 't', from.bad && 'bad'].filter(Boolean).join(' ');
			html += classes ? `<i class="${classes}">${escape(run)}</i>` : escape(run);
		}
		let row = `<span class="line${gone ? ' gone' : ''}">${html || ' '}</span>`;
		for (const t of notes?.types.filter((t) => t.line === n) ?? []) {
			row += `<span class="hint" style="--col:${t.col}"><b>${escape(t.text)}</b></span>`;
		}
		for (const e of problems) {
			const label = `TS${e.code}`;
			const tag = explained.has(e.code) ? `<a href="/errors#ts${e.code}">${label}</a>` : `<b>${label}</b>`;
			row += `<span class="problem">${tag} ${shorten(e.message)}</span>`;
		}
		return row;
	});
	return { html: rows.join(''), empty };
}

/** The first line of an error, then the last one, which names the actual mismatch. */
function shorten(message: string) {
	const lines = message.split('\n').map((l) => l.trim());
	return lines.length > 1 ? `${escape(lines[0]!)}<br>${lines.length > 2 ? '… ' : ''}${escape(lines.at(-1)!)}` : escape(message);
}

/** var(--hl-token-keyword) becomes "keyword". Plain text gets no class. */
function tokenClass(colour: string) {
	const name = /--hl-token-([\w-]+)/.exec(colour)?.[1];
	return name ? `k-${name}` : '';
}
