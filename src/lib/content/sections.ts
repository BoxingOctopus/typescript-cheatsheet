// Section order, headings and intros for each sample page. The id is the folder name in samples/,
// without its number. `intro` is trusted inline HTML.
export interface Section {
	id: string;
	title: string;
	intro?: string;
}

export const cheatsheet: Section[] = [
	{ id: 'basics', title: 'Basics' },
	{ id: 'objects', title: 'Objects' },
	{ id: 'unions', title: 'Unions' },
	{ id: 'narrowing', title: 'Narrowing', intro: 'Start with a wide type, check it with ordinary JavaScript, and TypeScript follows along.' },
	{ id: 'functions', title: 'Functions' },
	{ id: 'generics', title: 'Generics', intro: 'Types that take types. Use one when the same unknown type shows up twice, such as in a parameter and in the result.' },
	{ id: 'classes', title: 'Classes & enums' },
	{ id: 'modules', title: 'Modules & declarations' },
	{ id: 'async', title: 'Async, errors & iterators' }
];

export const types: Section[] = [
	{ id: 'lookup', title: 'Look types up', intro: 'Get types out of code you already have, so there’s only one place to change.' },
	{ id: 'utility', title: 'Built-in helpers', intro: 'Always available, no import. The examples use the declarations below.' },
	{ id: 'mapped', title: 'Mapped types' },
	{ id: 'conditional', title: 'Conditional types' },
	{ id: 'template', title: 'Template literal types' },
	{ id: 'recursive', title: 'Recursive types' },
	{ id: 'testing', title: 'Testing types' }
];

export const recipes: Section[] = [
	{ id: 'model', title: 'Model the problem', intro: 'If a mistake can’t be written down, you don’t need a test for it.' },
	{ id: 'edges', title: 'Guard the edges', intro: 'Types describe what should arrive. Only a check at run time tells you what did.' },
	{ id: 'apis', title: 'Design nicer APIs' }
];

export const errors: Section[] = [
	{ id: 'assign', title: 'It doesn’t fit' },
	{ id: 'access', title: 'You can’t touch that' },
	{ id: 'declare', title: 'What even is this?' },
	{ id: 'logic', title: 'That can’t be right' }
];
