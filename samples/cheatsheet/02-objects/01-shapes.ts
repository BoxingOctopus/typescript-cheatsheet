// @title interface and type
// @note Both describe objects. Use `interface` for object shapes you extend, `type` for unions and everything else.
interface User {
  readonly id: number;
  name: string;
  email?: string;              // may be absent
  greet(other: User): string;  // method
}

type Id = number | string;     // only type can do this
type Admin = User & { permissions: string[] };

interface Owner extends User {
  company: string;
}
