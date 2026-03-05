import { defineConfig } from "tsup";

// ── Node build (ESM + CJS, includes CLI) ─────────────────────────────────────
const nodeConfig = defineConfig({
  entry: {
    index: "src/index.ts",
    "strings/index": "src/strings/index.ts",
    "arrays/index": "src/arrays/index.ts",
    "objects/index": "src/objects/index.ts",
    "dates/index": "src/dates/index.ts",
    "cli/index": "src/cli/index.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  splitting: false,
  treeshake: true,
  shims: true,
  platform: "node",
});

// ── Browser build (IIFE global + ESM, no CLI) ─────────────────────────────────
const browserConfig = defineConfig({
  entry: {
    browser: "src/browser.ts",
  },
  format: ["iife", "esm"],
  globalName: "corekit",
  dts: true,
  sourcemap: true,
  splitting: false,
  treeshake: true,
  shims: false,
  platform: "browser",
  outDir: "dist",
  outExtension({ format }) {
    if (format === "iife") return { js: ".global.js" };
    if (format === "esm") return { js: ".esm.js" };
    return { js: ".js" };
  },
  minify: true,
  target: "es2017",
});

export default [nodeConfig, browserConfig];
