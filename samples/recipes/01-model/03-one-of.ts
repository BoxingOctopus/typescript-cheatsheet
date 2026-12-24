// @title Exactly one of
// @note Mark the other option as `?: never` and callers can't pass both.
type Target =
  | { url: string; path?: never }
  | { path: string; url?: never };

function open(target: Target) {
  return target.url ?? target.path;
}

open({ url: 'https://example.com' });
open({ url: 'https://example.com', path: '/tmp' });
//! 2345
