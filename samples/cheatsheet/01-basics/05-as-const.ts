// @title as const
// @note Freezes a value's type: literals stay literal, arrays become readonly tuples. It has no effect at run time.
const loose = { method: 'GET', codes: [200, 204] };
//    ^?
const exact = { method: 'GET', codes: [200, 204] } as const;
//    ^?
