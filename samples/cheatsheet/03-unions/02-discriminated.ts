// @title Discriminated unions
// @note Give each member a shared literal field. Checking that field picks the member. This is the pattern to learn first.
type Load =
  | { state: 'loading' }
  | { state: 'done'; data: string[] }
  | { state: 'failed'; error: Error };

function render(load: Load): string {
  switch (load.state) {
    case 'loading': return '…';
    case 'done':    return load.data.join(', ');
    case 'failed':  return load.error.message;
  }
}
