// @title Go all the way down
// @note `Readonly` and `Partial` stop after one level. Recurse to go deeper.
type DeepReadonly<T> =
  T extends (...args: never[]) => unknown ? T
  : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;

interface State { user: { name: string; tags: string[] } }
declare const state: DeepReadonly<State>;

state.user.name = 'Ada';
//! 2540
state.user.tags.push('x');
//! 2339
