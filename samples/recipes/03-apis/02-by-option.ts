// @title Return type from an option
// @note Look the result up in a map keyed by the option. Tidier than a stack of overloads.
interface Formats {
  json: unknown;
  text: string;
  bytes: Uint8Array;
}

declare function read<F extends keyof Formats = 'text'>(
  path: string,
  format?: F
): Promise<Formats[F]>;

const words = await read('notes.md');
//    ^?
const image = await read('logo.png', 'bytes');
//    ^?
