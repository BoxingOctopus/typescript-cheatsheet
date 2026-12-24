// @title Optional and readonly
// @note With `exactOptionalPropertyTypes`, absent and `undefined` are different things.
interface Options {
  readonly url: string;
  timeout?: number;
}
const options: Options = { url: '/api' };

options.url = '/v2';
//! 2540
options.timeout = undefined;
//! 2412

declare function load(): Options;
const ms = load().timeout ?? 5_000;
//    ^?
