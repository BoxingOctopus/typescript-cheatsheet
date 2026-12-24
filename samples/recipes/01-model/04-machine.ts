// @title A tiny state machine
// @note The transition table is the single source of truth. Events a state doesn't handle won't compile.
const machine = {
  idle:    { start: 'running' },
  running: { pause: 'paused', stop: 'idle' },
  paused:  { resume: 'running', stop: 'idle' }
} as const;

type Machine = typeof machine;
function send<S extends keyof Machine, E extends keyof Machine[S]>(
  state: S,
  event: E
): Machine[S][E] {
  return machine[state][event];
}

const next = send('idle', 'start');
//    ^?
send('idle', 'pause');
//! 2345
