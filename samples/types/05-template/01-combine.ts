// @title Build strings from unions
// @note Every combination is generated. Large unions multiply quickly.
type Side = 'top' | 'bottom';
type Prop = 'margin' | 'padding';

type Rule = `${Prop}-${Side}`;
//   ^?

type Hex = `#${string}`;
const blue: Hex = '#3178c6';
const nope: Hex = '3178c6';
//! 2322
