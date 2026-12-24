// @title Map over the keys
// @note A loop at the type level: one property in, one property out.
interface User { id: number; name: string }

type Nullable<T> = { [K in keyof T]: T[K] | null };
type Flags<T> = { [K in keyof T]: boolean };

type Draft = Nullable<User>;
//   ^?
type Touched = Flags<User>;
//   ^?
