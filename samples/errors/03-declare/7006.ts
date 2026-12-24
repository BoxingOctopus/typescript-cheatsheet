// @title Parameter implicitly has an 'any' type
// @note Nothing tells the compiler what this is, so annotate it. Inline callbacks usually don't need this.
function shout(text) {
//! 7006
  return `${text}!`;
}

const loud = (text: string) => `${text}!`;
['hey'].map((text) => `${text}!`);   // inferred
