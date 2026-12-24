// @title 'x' is of type 'unknown'
// @note Common in `catch` blocks and after parsing. Check the type before you use the value.
function messageOf(error: unknown): string {
  return error.message;
  //! 18046
}

function safeMessageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
