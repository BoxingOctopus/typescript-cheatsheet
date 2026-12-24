// @title With 'exactOptionalPropertyTypes: true'
// @note Optional means "may be missing", not "may be `undefined`". Leave the key out, or allow `undefined` in the type.
interface Query { page?: number }
declare const page: number | undefined;

const query: Query = { page };
//! 2375

const spread: Query = page === undefined ? {} : { page };
interface Relaxed { page?: number | undefined }
const relaxed: Relaxed = { page };
