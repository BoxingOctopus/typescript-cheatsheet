// @title Temporal
// @note Types for the replacement for `Date`, built in since 6.0.
const today = Temporal.PlainDate.from('2026-12-24');
const due = today.add({ weeks: 2 });
due.toString();                         // '2027-01-07'

const left = today.until(due);
//    ^?
left.days;                              // 14

Temporal.PlainDate.compare(today, due); // -1
today < due;   // compiles, but throws a TypeError
