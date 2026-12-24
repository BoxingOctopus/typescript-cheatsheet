// @title Check data at the door
// @note Types vanish at run time, so anything from outside is `unknown` until you've looked at it.
interface User { id: number; name: string }

function isUser(x: unknown): x is User {
  return (
    typeof x === 'object' && x !== null &&
    'id' in x && typeof x.id === 'number' &&
    'name' in x && typeof x.name === 'string'
  );
}

async function getUser(id: number): Promise<User> {
  const body: unknown = await (await fetch(`/users/${id}`)).json();
  if (!isUser(body)) throw new TypeError('Not a user');
  return body;
}
