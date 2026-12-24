// @title Make bad states impossible
// @note One boolean per state allows nonsense like loading and failed at once. A union doesn't.
interface Loose {
  loading: boolean;
  data?: string;
  error?: Error;
}

type Request =
  | { status: 'idle' }
  | { status: 'loading'; startedAt: number }
  | { status: 'ok'; data: string }
  | { status: 'error'; error: Error };

const nonsense: Request = { status: 'loading', data: 'hi' };
//! 2353
