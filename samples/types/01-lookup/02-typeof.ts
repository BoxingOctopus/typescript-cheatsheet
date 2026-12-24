// @title typeof
// @note In a type position, `typeof` reads the type of a value. Write the value once and derive the rest.
const defaults = { theme: 'dark', size: 14, wrap: true };

type Settings = typeof defaults;
//   ^?
type Setting = keyof typeof defaults;
//   ^?
