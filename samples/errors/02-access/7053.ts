// @title Element implicitly has an 'any' type
// @note You're indexing with a `string`, but the object only has certain keys. Narrow the key first.
const prices = { tea: 3, coffee: 4 };
declare const drink: string;

prices[drink];
//! 7053

type Drink = keyof typeof prices;
const isDrink = (s: string): s is Drink => Object.hasOwn(prices, s);

if (isDrink(drink)) prices[drink].toFixed(2);
