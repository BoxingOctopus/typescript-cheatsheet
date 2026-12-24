// @title Don't infer from here
// @note `NoInfer` stops a second argument from quietly widening the type set by the first.
declare function pick<T extends string>(
  options: T[],
  initial: NoInfer<T>
): T;

pick(['red', 'green'], 'green');
pick(['red', 'green'], 'blue');
//! 2345
