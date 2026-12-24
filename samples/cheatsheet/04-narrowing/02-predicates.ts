// @title Your own checks
// @note Return `x is T` to teach the compiler a check. For simple filters it works that out by itself.
interface Fish { swim(): void }
interface Bird { fly(): void }

function isFish(pet: Fish | Bird): pet is Fish {
  return 'swim' in pet;
}

const mixed = [1, null, 2, undefined];
const clean = mixed.filter((n) => n != null);
//    ^?
