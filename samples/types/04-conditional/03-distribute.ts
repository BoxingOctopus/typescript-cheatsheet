// @title Unions distribute
// @note A bare type parameter is tested one union member at a time. Wrap both sides in `[ ]` to test the union as a whole.
type Box<T> = T extends unknown ? { value: T } : never;
type BoxAll<T> = [T] extends [unknown] ? { value: T } : never;

type Each = Box<string | number>;
//   ^?
type Whole = BoxAll<string | number>;
//   ^?
