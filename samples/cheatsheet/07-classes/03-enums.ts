// @title Enums, and what to use instead
// @note Enums emit real code, so Node's type stripping and `erasableSyntaxOnly` reject them. A const object does the same job.
enum Level { Debug, Info, Error }
Level.Info;
//    ^?

const LogLevel = { Debug: 0, Info: 1, Error: 2 } as const;
type LogLevel = (typeof LogLevel)[keyof typeof LogLevel];
//   ^?

const level: LogLevel = LogLevel.Info;
