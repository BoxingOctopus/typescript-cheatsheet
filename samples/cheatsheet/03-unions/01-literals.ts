// @title Literal unions
// @note The lightweight alternative to an enum: autocompletes, costs nothing at run time.
type Align = 'left' | 'center' | 'right';
type Dice = 1 | 2 | 3 | 4 | 5 | 6;

function align(to: Align) {}

align('center');
align('middle');
//! 2345
