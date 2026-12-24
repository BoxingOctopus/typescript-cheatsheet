// @title Methods infer like arrows
// @note Property order no longer matters for methods that don't use `this`.
declare function pipeline<T>(steps: {
  produce(n: number): T;
  consume(value: T): void;
}): void;

pipeline({
  consume(value) { value.toFixed(); },
  //      ^?
  produce(n: number) { return n * 2; }
});
