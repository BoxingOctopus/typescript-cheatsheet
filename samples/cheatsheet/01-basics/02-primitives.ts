// @title The everyday types
// @note Lowercase names. `String`, `Number` and `Boolean` are the wrapper objects, and you almost never want those.
const title: string = 'Blueprint';
const scale: number = 1.5;
const signed: boolean = true;
const big: bigint = 9007199254740993n;
const id: symbol = Symbol('id');
const nothing: null = null;
const missing: undefined = undefined;
const when: Date = new Date();
const pattern: RegExp = /^v\d+/;
