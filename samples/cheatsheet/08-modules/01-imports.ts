// @title Importing types
// @note `import type` always disappears from the output. With `verbatimModuleSyntax` you must mark type imports this way.
import type { Settings } from './settings.ts';
import { load, type Loader } from './settings.ts';

const loader: Loader = load;
const settings: Settings = loader('./app.json');

// Without an import statement
type Theme = import('./settings.ts').Settings['theme'];
//   ^?
