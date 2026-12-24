// @title Annotate or infer
// @note Annotate parameters and public APIs. Let TypeScript infer the rest: it's often more precise than what you'd write.
let retries: number = 3;   // annotated
let host = 'localhost';    // inferred
//  ^?
const port = 5432;         // const keeps the literal
//    ^?

retries = 'three';
//! 2322
