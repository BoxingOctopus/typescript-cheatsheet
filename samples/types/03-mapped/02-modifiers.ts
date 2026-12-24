// @title Add and remove modifiers
// @note `-readonly` and `-?` strip a modifier. This is how `Required` is built.
interface Config { readonly url: string; retries?: number }

type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Complete<T> = { [K in keyof T]-?: T[K] };

type A = Mutable<Config>;
//   ^?
type B = Complete<Config>;
//   ^?
