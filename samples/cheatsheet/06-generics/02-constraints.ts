// @title Constraints
// @note `extends` says what T must have at least. `keyof` limits a key to the ones that exist.
function pluck<T, K extends keyof T>(items: T[], key: K) {
  return items.map((item) => item[key]);
}

const users = [{ id: 1, name: 'Ada' }];
const names = pluck(users, 'name');
//    ^?
pluck(users, 'nmae');
//! 2345
