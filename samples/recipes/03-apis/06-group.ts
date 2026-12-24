// @title Group and index
// @note The built-in grouping functions keep their types. `Map.groupBy` accepts any kind of key.
const people = [
  { name: 'Ada', team: 'core' },
  { name: 'Lin', team: 'docs' }
] as const;

const byTeam = Object.groupBy(people, (p) => p.team);
byTeam.core?.map((p) => p.name);

const index = new Map(people.map((p) => [p.name, p]));
index.get('Ada')?.team;
//                ^?
