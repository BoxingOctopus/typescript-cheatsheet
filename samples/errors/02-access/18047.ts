// @title 'x' is possibly 'null' or 'undefined'
// @note Handle the empty case. Use `!` only if you can prove it never happens.
const button = document.querySelector('button');
button.click();
//! 18047

button?.click();                      // skip if missing
if (!button) throw new Error('No button');
button.click();                       // narrowed

const first = ['a', 'b'][0];
first.trim();
//! 18048
