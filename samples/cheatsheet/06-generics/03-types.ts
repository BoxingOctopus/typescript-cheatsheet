// @title Generic types
// @note Interfaces, aliases and classes take type parameters too, with defaults if you like.
interface Page<Item, Cursor = string> {
  items: Item[];
  next: Cursor | null;
}

class Cache<V> {
  #entries = new Map<string, V>();
  get = (key: string) => this.#entries.get(key);
  set = (key: string, value: V) => this.#entries.set(key, value);
}

const hits = new Cache<Page<number>>();
const page = hits.get('home');
//    ^?
