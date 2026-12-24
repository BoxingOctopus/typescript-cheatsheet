// @title Arrays and tuples
// @note A tuple fixes the length and the type at each position. Labels are optional and only for readers.
const tags: string[] = ['a', 'b'];
const same: Array<string> = tags;
const frozen: readonly string[] = tags;

type Point = [x: number, y: number];
const origin: Point = [0, 0];

type Args = [cmd: string, ...rest: string[]];
const run: Args = ['git', 'push', '--force-with-lease'];

frozen.push('c');
//! 2339
