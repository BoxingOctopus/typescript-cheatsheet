// @title Hero
// @note The sample on the front page.
interface Plan {
  name: string;
  floors: number;
  notes?: string[];
}

function describe(plan: Plan): string {
  const notes: string[] = plan.notes ?? [];
  return `${plan.name}, ${notes.length} notes`;
}

describe({ name: 'Lighthouse', floors: '9' });
//! 2322
