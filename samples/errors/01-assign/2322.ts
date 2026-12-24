// @title Type 'X' is not assignable to type 'Y'
// @note The value doesn't fit where you're putting it. In a long message, read the last line first: that's the actual mismatch.
interface Task { title: string; done: boolean }

const task: Task = { title: 'Ship it', done: 'yes' };
//! 2322

// Fix the value
const fixed: Task = { title: 'Ship it', done: true };
