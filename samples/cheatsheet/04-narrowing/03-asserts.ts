// @title Assertion functions
// @note Throw if it's wrong, and everything after the call is narrowed.
function assert(ok: unknown, why: string): asserts ok {
  if (!ok) throw new Error(why);
}

const form = document.querySelector('form');
//    ^?
assert(form, 'No form on this page');
form.submit();
//^?
