// @title A map instead of a switch
// @note `satisfies Record<…>` insists on every key, and still remembers each value's own type.
type Status = 'draft' | 'live' | 'archived';

const labels = {
  draft: 'Draft',
  live: 'Published'
} satisfies Record<Status, string>;
//! 2741
