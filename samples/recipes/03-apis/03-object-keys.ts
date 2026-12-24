// @title Object.keys, typed
// @note It returns `string[]` on purpose, since objects may have extra keys. Assert only for objects you created.
const prices = { tea: 3, coffee: 4 };

const loose = Object.keys(prices);
//    ^?

const keysOf = <T extends object>(o: T) =>
  Object.keys(o) as (keyof T)[];

for (const drink of keysOf(prices)) {
  prices[drink].toFixed(2);
}
