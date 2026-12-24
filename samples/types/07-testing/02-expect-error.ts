// @title Expect an error
// @note `@ts-expect-error` hides one error, and complains if there's nothing to hide. Prefer it to `@ts-ignore`.
function double(n: number) { return n * 2; }

// @ts-expect-error: strings must be rejected
double('2');

// @ts-expect-error: but this one is fine
//! 2578
double(2);
