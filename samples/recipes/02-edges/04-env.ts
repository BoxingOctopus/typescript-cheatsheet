// @title Environment variables
// @note Check them once at startup. After that they're plain strings, not `string | undefined`.
declare const process: { env: Record<string, string | undefined> };

function readEnv<const K extends string>(...keys: K[]) {
  const missing = keys.filter((key) => !process.env[key]);
  if (missing.length) throw new Error(`Set ${missing.join(', ')}`);
  return Object.fromEntries(
    keys.map((key) => [key, process.env[key]])
  ) as Record<K, string>;
}

const env = readEnv('DATABASE_URL', 'API_KEY');
//    ^?
