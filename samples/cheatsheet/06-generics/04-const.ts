// @title const type parameters
// @note Infer the narrowest type, as if the caller had written `as const`.
function routes<const T extends readonly string[]>(paths: T) {
  return paths;
}

const site = routes(['/', '/about', '/blog']);
//    ^?
type Path = (typeof site)[number];
//   ^?
