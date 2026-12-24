// @title Argument of type 'X' is not assignable
// @note The same mismatch, at a function call. A common cause: a `const` object whose strings widened to `string`.
declare function send(o: { method: 'GET' | 'POST' }): void;

const request = { method: 'GET' };
send(request);
//! 2345

// Keep the literal
const exact = { method: 'GET' } as const;
send(exact);
