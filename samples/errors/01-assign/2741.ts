// @title Property is missing in type
// @note Supply it, or mark it optional if it really can be absent.
interface Book { title: string; pages: number }

const draft: Book = { title: 'Untitled' };
//! 2741

const partial: Partial<Book> = { title: 'Untitled' };
