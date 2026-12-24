// How a file in samples/ is read. Shared by the checker and the Vite plugin.
//
//   // @title Union types          card heading
//   // @note  Text with `code`.    card text (repeat for more lines)
//   // @wide                       span both columns
//
//   const n = 1;
//   //    ^?                       show the type of the thing above the caret
//   const s: string = n;
//   //! 2322                       the line above must fail with TS2322

export interface Query {
	/** 0-based line and column, in the displayed code. */
	line: number;
	col: number;
}

export interface ExpectedError {
	line: number;
	code: number;
}

export interface ParsedSample {
	title: string;
	note: string;
	wide: boolean;
	/** The code as shown and copied: header and markers removed. */
	code: string;
	queries: Query[];
	errors: ExpectedError[];
}

export interface Annotations {
	types: { line: number; col: number; text: string }[];
	errors: { line: number; start: number; end: number; code: number; message: string }[];
}

export function parseSample(source: string): ParsedSample {
	const out: ParsedSample = { title: '', note: '', wide: false, code: '', queries: [], errors: [] };
	const lines: string[] = [];
	for (const raw of source.replace(/\r/g, '').split('\n')) {
		const header = /^\/\/ @(title|note|wide)\s*(.*)$/.exec(raw);
		const query = /^\s*\/\/\s*\^\?\s*$/.exec(raw);
		const error = /^\s*\/\/! (\d+)$/.exec(raw);
		if (header) {
			if (header[1] === 'title') out.title = header[2]!;
			else if (header[1] === 'note') out.note += (out.note && ' ') + header[2]!;
			else out.wide = true;
		} else if (query) {
			out.queries.push({ line: lines.length - 1, col: raw.indexOf('^') });
		} else if (error) {
			out.errors.push({ line: lines.length - 1, code: Number(error[1]) });
		} else if (raw.trim() || lines.length) {
			lines.push(raw);
		}
	}
	out.code = lines.join('\n').trimEnd();
	return out;
}
