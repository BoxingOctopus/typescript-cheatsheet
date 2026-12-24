// @title Errors as values
// @note Callers can't forget the failure case, because they can't reach `value` without checking `ok`.
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function toPort(raw: string): Result<number, string> {
  const port = Number(raw);
  return Number.isInteger(port) && port > 0 && port < 65536
    ? { ok: true, value: port }
    : { ok: false, error: `Not a port: ${raw}` };
}

const port = toPort('8080');
port.value;
//! 2339
if (port.ok) port.value.toFixed();
