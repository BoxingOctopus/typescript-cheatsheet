// @title Rename or drop keys
// @note `as` renames each key. Map a key to `never` and it disappears.
interface User { id: number; name: string; save(): void }

type Getters<T> = {
  [K in keyof T & string as `get${Capitalize<K>}`]: () => T[K];
};
type DataOnly<T> = {
  [K in keyof T as T[K] extends Function ? never : K]: T[K];
};

type G = Getters<{ id: number; name: string }>;
//   ^?
type D = DataOnly<User>;
//   ^?
