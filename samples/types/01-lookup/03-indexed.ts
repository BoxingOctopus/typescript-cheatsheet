// @title Indexed access
// @note Look up the type of a property, or use `[number]` for an array's elements.
interface Order {
  id: string;
  lines: { sku: string; qty: number }[];
}

type Line = Order['lines'][number];
//   ^?
type Sku = Order['lines'][number]['sku'];
//   ^?

const sizes = ['S', 'M', 'L'] as const;
type Size = (typeof sizes)[number];
//   ^?
