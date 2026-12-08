import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

// @simplewebauthn/server reaches tsyringe through its nested @peculiar/x509 2.x,
// which needs the Reflect metadata polyfill loaded first; the library's own
// certificate helpers import "reflect-metadata" right before "@peculiar/x509".
// Turbopack's production scope hoisting merged tsyringe with @peculiar/asn1-schema
// into one module group, so an earlier asn1 import evaluated tsyringe before that
// polyfill import and `next build --turbopack` failed collecting page data for
// /api/auth/passkey/* ("tsyringe requires a reflect polyfill"). Keeping the
// package external hands the graph to Node's loader, which honours import order.
test("next.config keeps @simplewebauthn/server out of the server bundle", () => {
  const src = readFileSync(new URL("../../next.config.mjs", import.meta.url), "utf8");
  // Strip // line comments first: a commented-out entry must not satisfy the check.
  const uncommented = src
    .split("\n")
    .map((line) => line.replace(/[/][/].*$/, ""))
    .join("\n");
  const externalBlock = uncommented.match(/serverExternalPackages:\s*\[([\s\S]*?)\]/);
  assert.ok(externalBlock, "serverExternalPackages block must exist");
  assert.ok(
    /["']@simplewebauthn[/]server["']/.test(externalBlock[1]),
    "serverExternalPackages must externalize @simplewebauthn/server"
  );
});

// The external path only works while the package itself loads the polyfill before
// tsyringe. Load it in a fresh Node process (no polyfill preloaded) through both
// entry points and check that it initialises and leaves Reflect.getMetadata behind.
for (const [label, loader] of [
  ["import", 'await import("@simplewebauthn/server")'],
  ["require", 'createRequire(import.meta.url)("@simplewebauthn/server")'],
]) {
  test(`@simplewebauthn/server loads natively through ${label} without a preloaded polyfill`, () => {
    const script = [
      'import { createRequire } from "node:module";',
      'if (typeof Reflect.getMetadata === "function") throw new Error("polyfill already present");',
      `const mod = ${loader};`,
      'if (typeof mod.verifyRegistrationResponse !== "function") throw new Error("missing export");',
      "process.stdout.write(typeof Reflect.getMetadata);",
    ].join("\n");
    const result = spawnSync(process.execPath, ["--input-type=module", "-e", script], {
      cwd: new URL("../..", import.meta.url),
      encoding: "utf8",
      timeout: 120_000,
    });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout, "function");
  });
}
