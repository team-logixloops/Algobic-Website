/* Teaches Node the `@/` path alias, so tests import the real source files.
   Node strips the TypeScript types itself. No test framework, no build step. */
import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const src = new URL("../src/", import.meta.url);

registerHooks({
  resolve(specifier, context, next) {
    if (!specifier.startsWith("@/")) return next(specifier, context);
    const url = new URL(`${specifier.slice(2)}.ts`, src);
    return existsSync(fileURLToPath(url)) ? next(url.href, context) : next(specifier, context);
  },
});
