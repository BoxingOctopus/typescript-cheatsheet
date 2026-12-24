// Built-in utility types. `example` and `result` are compared by scripts/check-samples.ts,
// with the User, Shape, load and Point declarations shown above the table.
export interface Utility {
	name: string;
	what: string;
	example: string;
	result: string;
}

export const utilities: Utility[] = [
	{ name: 'Partial<T>', what: 'Every property optional.', example: 'Partial<User>', result: '{ id?: number; name?: string; email?: string }' },
	{ name: 'Required<T>', what: 'Every property required.', example: 'Required<User>', result: '{ id: number; name: string; email: string }' },
	{ name: 'Readonly<T>', what: 'Every property read-only. One level deep.', example: 'Readonly<{ n: number }>', result: '{ readonly n: number }' },
	{ name: 'Pick<T, K>', what: 'Keep only these keys.', example: "Pick<User, 'id' | 'name'>", result: '{ id: number; name: string }' },
	{ name: 'Omit<T, K>', what: 'Drop these keys. Misspelled keys are not caught.', example: "Omit<User, 'email'>", result: '{ id: number; name: string }' },
	{ name: 'Record<K, V>', what: 'An object with keys K and values V.', example: "Record<'on' | 'off', number>", result: '{ on: number; off: number }' },
	{ name: 'Exclude<U, X>', what: 'Remove members from a union.', example: "Exclude<'a' | 'b' | 'c', 'a'>", result: "'b' | 'c'" },
	{ name: 'Extract<U, X>', what: 'Keep the union members that match.', example: "Extract<Shape, { kind: 'circle' }>", result: "{ kind: 'circle'; r: number }" },
	{ name: 'NonNullable<T>', what: 'Remove null and undefined.', example: 'NonNullable<string | null | undefined>', result: 'string' },
	{ name: 'Parameters<F>', what: 'A function’s parameters, as a tuple.', example: 'Parameters<typeof load>', result: '[id: number, force: boolean]' },
	{ name: 'ReturnType<F>', what: 'What a function returns.', example: 'ReturnType<typeof load>', result: 'Promise<User>' },
	{ name: 'Awaited<T>', what: 'What you get after await, however deeply nested.', example: 'Awaited<ReturnType<typeof load>>', result: 'User' },
	{ name: 'ConstructorParameters<C>', what: 'A constructor’s parameters.', example: 'ConstructorParameters<typeof Point>', result: '[x: number, y: number]' },
	{ name: 'InstanceType<C>', what: 'What new C() gives you.', example: 'InstanceType<typeof Point>', result: 'Point' },
	{ name: 'NoInfer<T>', what: 'Use T here, but don’t infer it from here.', example: "NoInfer<'a' | 'b'>", result: "'a' | 'b'" },
	{ name: 'Uppercase<S>', what: 'Also Lowercase, Capitalize and Uncapitalize.', example: "Uppercase<'get' | 'post'>", result: "'GET' | 'POST'" }
];
