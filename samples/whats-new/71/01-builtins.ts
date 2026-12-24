// @title es2026, now a stable target
// @note `--target es2026` and `--lib es2026` cover the features that were finished this year.
const total = Math.sumPrecise([0.1, 0.2, 0.3]);
const both = Iterator.concat([1, 2], new Set([3])).toArray();
//    ^?
const bytes = Uint8Array.fromBase64('VFM=');
const pages = await Array.fromAsync(fetchPages());
//    ^?

const seen = new Map<string, number>();
const visits = seen.getOrInsert('/', 0);
//    ^?

async function* fetchPages() { yield 'page'; }
