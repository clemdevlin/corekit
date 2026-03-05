/**
 * corekit — browser entry point
 * Exports all core modules. CLI is excluded (Node.js only).
 *
 * CDN usage (IIFE global):
 *   <script src="https://cdn.jsdelivr.net/npm/@clem/corekit/dist/browser.global.js"></script>
 *   <script>
 *     corekit.strings.slugify("Hello World!") // "hello-world"
 *     corekit.arrays.chunk([1,2,3,4,5], 2)    // [[1,2],[3,4],[5]]
 *   </script>
 *
 * ESM usage (bundler / modern browser):
 *   import { strings, arrays } from "https://cdn.jsdelivr.net/npm/@clem/corekit/dist/browser.esm.js";
 */
export * as strings from "./strings/index.js";
export * as arrays from "./arrays/index.js";
export * as objects from "./objects/index.js";
export * as dates from "./dates/index.js";
