// @title Promises
// @note An async function always returns a `Promise`. Annotate what it resolves to.
interface Repo { name: string; stars: number }

async function getRepo(name: string): Promise<Repo> {
  const response = await fetch(`/repos/${name}`);
  if (!response.ok) throw new Error(response.statusText);
  return response.json();      // any: nothing checks this
}

const pair = await Promise.all([getRepo('a'), 42]);
//    ^?
