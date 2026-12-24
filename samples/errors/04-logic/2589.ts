// @title Type instantiation is excessively deep
// @note A recursive type never reaches its end, or takes too many steps. Give it a base case, or a limit.
type Count<N extends number, A extends 0[] = []> =
  A['length'] extends N ? A : Count<N, [...A, 0]>;

type Three = Count<3>['length'];
//   ^?
type Never = Count<-1>;
//! 2589
