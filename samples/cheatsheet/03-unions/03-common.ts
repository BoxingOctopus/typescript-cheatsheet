// @title What a union lets you touch
// @note Until you narrow, you can only use what every member has.
declare const input: string | string[];

input.length;                    // both have it
input.toUpperCase();
//! 2339

const list = Array.isArray(input) ? input : [input];
//    ^?
