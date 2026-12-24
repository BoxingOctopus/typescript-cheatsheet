// @title Object literal may only specify known properties
// @note Usually a typo, or an option that doesn't exist. Only checked on object literals written in place.
interface Options { recursive?: boolean }
declare function remove(path: string, options: Options): void;

remove('/tmp/x', { recursve: true });
//! 2561
remove('/tmp/x', { force: true });
//! 2353
