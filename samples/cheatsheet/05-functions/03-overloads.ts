// @title Overloads
// @note When the return type depends on the arguments. If a union parameter would do, use that instead.
function parse(input: string): object;
function parse(input: string, fallback: null): object | null;
function parse(input: string, fallback?: null) {
  try {
    return JSON.parse(input);
  } catch (error) {
    if (fallback === undefined) throw error;
    return fallback;
  }
}

const a = parse('{}');
//    ^?
const b = parse('oops', null);
//    ^?
