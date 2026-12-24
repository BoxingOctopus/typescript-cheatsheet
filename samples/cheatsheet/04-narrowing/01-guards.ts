// @title Built-in checks
// @note Ordinary JavaScript checks narrow the type inside the branch.
function describe(x: string | number | Date | { id: number } | null) {
  if (x === null) return 'nothing';
  if (typeof x === 'string') return x.trim();
  if (x instanceof Date) return x.toISOString();
  if (typeof x === 'object' && 'id' in x) return `#${x.id}`;
  return x;
  //     ^?
}
