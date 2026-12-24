// @title Function types
// @note Callbacks get their parameter types from where you pass them.
type Compare<T> = (a: T, b: T) => number;

interface Search {
  (term: string): string[];   // callable…
  lastTerm: string;           // …with a property
}

const byLength: Compare<string> = (a, b) => a.length - b.length;

['pear', 'fig'].map((fruit, i) => `${i}: ${fruit}`);
//                   ^?
