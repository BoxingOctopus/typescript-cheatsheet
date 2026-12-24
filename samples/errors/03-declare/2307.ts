// @title Cannot find module or its type declarations
// @note Check the path, install the package, or look for an `@types` package. For assets, declare the pattern yourself.
import { chart } from 'chart-kit';
//! 2307
import type { Settings } from './setings.ts';
//! 2307

// In a .d.ts file, for an untyped package:
//   declare module 'chart-kit';
// …or for assets:
//   declare module '*.svg' { const url: string; export default url }
