// @title keyof
// @note The union of a type's property names.
interface User { id: number; name: string; admin: boolean }

type Key = keyof User;
//   ^?

function get<K extends keyof User>(user: User, key: K): User[K] {
  return user[key];
}
