// @title The type is 'readonly' and cannot be assigned to a mutable type
// @note Something wants permission to change your array. If it doesn't need to, make its parameter `readonly`.
const days = ['Mon', 'Tue'] as const;

declare function print(list: string[]): void;
print(days);
//! 4104

const copy: string[] = days;
//! 4104

declare function show(list: readonly string[]): void;
show(days);
print([...days]);   // or hand over a copy
