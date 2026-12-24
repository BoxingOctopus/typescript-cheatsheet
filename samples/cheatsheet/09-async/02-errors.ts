// @title Catching errors
// @note Anything can be thrown, so `catch` gives you `unknown`. Check before you use it.
try {
  JSON.parse('{ nope');
} catch (error) {
//       ^?
  error.message;
  //! 18046
  if (error instanceof SyntaxError) console.warn(error.message);
  else throw error;
}
