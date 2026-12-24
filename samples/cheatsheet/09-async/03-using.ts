// @title using
// @note Cleans up when the block ends, even if it throws. The object needs a `Symbol.dispose` method.
function openFile(path: string) {
  return {
    read: () => `contents of ${path}`,
    [Symbol.dispose]: () => console.log('closed', path)
  };
}

{
  using file = openFile('plan.txt');
  file.read();
}  // closed here
