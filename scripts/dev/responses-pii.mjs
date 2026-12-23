// Source checkouts compile the same standalone helper in memory, once per process.
// A packaged tree ships responses-pii.bundle.mjs instead and has no esbuild: it is
// a devDependency, so importing it at module scope would break `server-ws` boot.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

/** Single source for the prebuilt bundle name; the assembler and the pack lists
 * must agree with it, and tests/unit/build/responses-pii-bundle-name.test.ts checks that. */
export const RESPONSES_PII_BUNDLE = "responses-pii.bundle.mjs";

export function buildResponsesPii(rootDir) {
  const { buildSync } = createRequire(import.meta.url)("esbuild");
  const built = buildSync({
    absWorkingDir: rootDir,
    entryPoints: ["src/lib/ws/responsesPii.ts"],
    platform: "node",
    target: "node22",
    format: "esm",
    bundle: true,
    write: false,
    minify: true,
  });
  return { bytes: built.outputFiles[0].contents };
}

export async function loadResponsesPii() {
  const prebuilt = new URL(`./${RESPONSES_PII_BUNDLE}`, import.meta.url);
  try {
    return await import(prebuilt.href);
  } catch (error) {
    if (error?.code !== "ERR_MODULE_NOT_FOUND") throw error;
  }
  const { bytes } = buildResponsesPii(fileURLToPath(new URL("../../", import.meta.url)));
  return import(`data:text/javascript;base64,${Buffer.from(bytes).toString("base64")}`);
}
