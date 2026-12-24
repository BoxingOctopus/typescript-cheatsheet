// @title Parameters
// @note Optional parameters come last. A default makes a parameter optional and gives it a type.
function connect(
  host: string,
  port = 443,                       // default
  user?: string,                    // optional
  ...flags: string[]                // the rest
): string {
  return `${user ?? 'anon'}@${host}:${port} ${flags}`;
}

connect('db');
connect('db', 5432, 'ryan', '--ssl', '--verbose');
