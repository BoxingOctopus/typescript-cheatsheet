// @title satisfies
// @note Checks a value against a type without widening it. An annotation would forget that `accent` is a string.
type Colour = string | [r: number, g: number, b: number];

const palette = {
  accent: '#3178c6',
  ink: [16, 42, 72]
} satisfies Record<string, Colour>;

palette.accent.toUpperCase();   // still a string
palette.ink.map((n) => n / 255);  // still a tuple
palette.akcent;
//! 2551
