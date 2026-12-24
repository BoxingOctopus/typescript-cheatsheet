// @title Types that refer to themselves
// @note Trees, JSON and nested menus are all one recursive type.
type Json =
  | string | number | boolean | null
  | Json[]
  | { [key: string]: Json };

const ok: Json = { tags: ['a', 1, null], nested: { deep: true } };
const bad: Json = { created: new Date() };
//! 2322
