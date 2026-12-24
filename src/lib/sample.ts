/** One code card, as built by vite/samples.ts from a file in samples/. */
export interface Sample {
	id: string;
	section: string;
	name: string;
	/** HTML. */
	title: string;
	/** HTML. */
	note: string;
	wide: boolean;
	lang: string;
	/** The plain code, for the copy button. */
	code: string;
	/** The highlighted code, one <span class="line"> per line. */
	html: string;
	/** What "Erase types" leaves: some code, nothing at all, no change, or it can't be done because the syntax emits code. */
	erase: 'some' | 'all' | 'none' | 'emits';
	/** Lowercase text the filter searches. */
	text: string;
}
