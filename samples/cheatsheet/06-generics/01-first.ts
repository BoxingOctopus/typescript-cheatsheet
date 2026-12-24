// @title Generic functions
// @note A type parameter links the input to the output. You rarely pass it yourself.
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

const n = first([10, 20]);
//    ^?
const s = first(['a', 'b']);
//    ^?
const none = first<Date>([]);   // spelled out
//    ^?
