// @title Unknown keys
// @note For objects used as dictionaries. With `noUncheckedIndexedAccess`, every lookup admits it might miss.
type Scores = Record<string, number>;
interface Headers {
  [name: string]: string;      // index signature
}

const scores: Scores = { ada: 97 };
const grace = scores['grace'];
//    ^?
grace.toFixed();
//! 18048

// Closed set of keys: no undefined
type Size = Record<'w' | 'h', number>;
