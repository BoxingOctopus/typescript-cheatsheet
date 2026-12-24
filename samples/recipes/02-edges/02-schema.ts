// @title Schema first, type for free
// @note The idea behind Zod and Valibot, in miniature: write the validator and derive the type from it.
type Check<T> = (x: unknown) => x is T;
type Infer<C> = C extends Check<infer T> ? T : never;

const str: Check<string> = (x) => typeof x === 'string';
const num: Check<number> = (x) => typeof x === 'number';

function object<S extends Record<string, Check<unknown>>>(shape: S) {
  return (x: unknown): x is { [K in keyof S]: Infer<S[K]> } =>
    typeof x === 'object' && x !== null &&
    Object.entries(shape).every(([k, check]) =>
      check((x as Record<string, unknown>)[k])
    );
}

const isUser = object({ id: num, name: str });
type User = Infer<typeof isUser>;
//   ^?
