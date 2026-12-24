// @title If, for types
// @note Read `A extends B ? X : Y` as "if A fits into B, then X, otherwise Y".
type IsString<T> = T extends string ? true : false;

type Yes = IsString<'hi'>;
//   ^?
type No = IsString<42>;
//   ^?

type Flatten<T> = T extends readonly (infer Item)[] ? Item : T;
type Item = Flatten<string[]>;
//   ^?
