// @title Shape is what counts
// @note Types match by structure, not by name. Fresh object literals get an extra check for unknown properties.
interface Named { name: string }
function hello(it: Named) {
  return `Hi ${it.name}`;
}

const dog = { name: 'Rex', legs: 4 };
hello(dog);                       // fine: it has a name
hello({ name: 'Rex', legs: 4 });  // a fresh literal
//! 2353
