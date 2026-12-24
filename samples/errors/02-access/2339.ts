// @title Property does not exist on type
// @note Either a typo, or a union you haven't narrowed yet.
type Reply = { ok: true; body: string } | { ok: false; status: number };
declare const reply: Reply;

reply.body;
//! 2339

if (reply.ok) reply.body;
else reply.status;
