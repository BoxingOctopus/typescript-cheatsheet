// @title This comparison appears to be unintentional
// @note The two sides can never be equal. Often a leftover case, or a check that already happened above.
type Status = 'open' | 'closed';
declare const status: Status;

if (status === 'done') console.log('finished');
//! 2367
if (status === 'closed') console.log('finished');
