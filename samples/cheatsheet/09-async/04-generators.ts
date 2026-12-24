// @title Iterators and generators
// @note The three parameters are what it yields, what it returns, and what `next()` accepts.
function* ids(prefix: string): Generator<string, void, unknown> {
  for (let n = 1; ; n++) yield `${prefix}-${n}`;
}

const batch = ids('job').take(3).toArray();
//    ^?

async function* lines(url: string): AsyncGenerator<string> {
  yield* (await (await fetch(url)).text()).split('\n');
}
