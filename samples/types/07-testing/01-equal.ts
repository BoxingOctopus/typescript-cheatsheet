// @title Test your types
// @note Types can have bugs too. These two helpers fail the build when a type isn't exactly what you expect.
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends
  (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

type tests = [
  Expect<Equal<Capitalize<'ts'>, 'Ts'>>,
  Expect<Equal<Awaited<Promise<1>>, 1>>,
  Expect<Equal<keyof { a: 1; b: 2 }, 'a'>>
  //! 2344
];
