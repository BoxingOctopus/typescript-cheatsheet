// @title Never miss a case
// @note Assign the leftovers to `never`. Add a member to the union and every switch that forgot it fails to compile.
type Shape =
  | { kind: 'circle'; r: number }
  | { kind: 'square'; side: number }
  | { kind: 'line'; length: number };   // new!

function area(s: Shape): number {
  switch (s.kind) {
    case 'circle': return Math.PI * s.r ** 2;
    case 'square': return s.side ** 2;
    default: {
      const missed: never = s;
      //! 2322
      return missed;
    }
  }
}
