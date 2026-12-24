// @title infer
// @note Pattern-match a type and give the part you want a name.
type First<T> = T extends [infer Head, ...unknown[]] ? Head : never;
type Payload<F> = F extends (event: infer E) => void ? E : never;
type Unwrap<T> = T extends Promise<infer Inner> ? Unwrap<Inner> : T;

type A = First<[Date, string]>;
//   ^?
type B = Payload<(event: MouseEvent) => void>;
//   ^?
type C = Unwrap<Promise<Promise<number>>>;
//   ^?
