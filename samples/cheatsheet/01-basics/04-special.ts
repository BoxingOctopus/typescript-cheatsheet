// @title any, unknown, never, void
// @note `any` switches checking off. `unknown` makes you check first. Reach for `unknown`.
declare const loose: any;
declare const strict: unknown;

loose.anything.goes();       // no help at all
strict.toFixed();
//! 18046
if (typeof strict === 'number') strict.toFixed();

function fail(why: string): never {
  throw new Error(why);      // never returns
}
function log(line: string): void {
  console.log(line);         // returns nothing useful
}
