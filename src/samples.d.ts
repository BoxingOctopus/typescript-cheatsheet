// Virtual modules from vite/samples.ts, one per folder in samples/.
declare module 'samples:*' {
	const samples: import('./lib/sample.ts').Sample[];
	export default samples;
}
