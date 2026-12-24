// @title Typing this
// @note A fake first parameter. It is erased from the output, so callers never see it.
interface Counter { count: number }

function bump(this: Counter, by = 1) {
  this.count += by;
}

const clicks = { count: 0, bump };
clicks.bump();
bump();
//! 2684
