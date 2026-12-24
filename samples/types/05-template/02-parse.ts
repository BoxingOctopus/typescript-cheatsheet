// @title Take strings apart
// @note Combine with `infer` and recursion to parse a string at compile time.
type Params<Path extends string> =
  Path extends `${string}:${infer Name}/${infer Rest}`
    ? Name | Params<Rest>
    : Path extends `${string}:${infer Name}`
      ? Name
      : never;

type P = Params<'/shops/:shop/orders/:order'>;
//   ^?

declare function link<T extends string>(
  path: T,
  params: Record<Params<T>, string>
): string;

link('/users/:id', { id: '42' });
link('/users/:id', {});
//! 2741
