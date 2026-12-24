// @title Overruling the compiler
// @note `as` and `!` are unchecked claims. If you're wrong, it fails at run time. Narrow instead when you can.
const box = document.getElementById('box') as HTMLInputElement;
box.value = 'trust me';

const maybe = ['a', 'b'].find((s) => s === 'b');
//    ^?
maybe!.toUpperCase();          // "it's never undefined"

const n = 'five' as number;
//! 2352
