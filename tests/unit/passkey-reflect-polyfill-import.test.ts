import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// @simplewebauthn/server reaches tsyringe through its nested @peculiar/x509 2.x, which needs
// the reflect-metadata polyfill loaded before it. Turbopack's production scope hoisting merged
// tsyringe with @peculiar/asn1-schema into one module group, so the library's early asn1
// import evaluated tsyringe before the library's own polyfill import and
// `next build --turbopack` failed collecting page data for /api/auth/passkey/*
// ("tsyringe requires a reflect polyfill"). passkey.ts is the only module that imports the
// library, so it loads the polyfill first.
const readRepoFile = (relativePath: string) =>
  readFileSync(new URL(`../../${relativePath}`, import.meta.url), "utf8");

const importSources = (source: string): string[] =>
  [
    ...source
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .matchAll(/^import\s+(?:[^;]*?\s+from\s+)?["']([^"']+)["'];?/gm),
  ].map((match) => match[1]);

test("passkey.ts imports reflect-metadata before anything else, including @simplewebauthn/server", () => {
  const sources = importSources(readRepoFile("src/lib/auth/passkey.ts"));
  assert.ok(
    sources.includes("@simplewebauthn/server"),
    "passkey.ts must import @simplewebauthn/server"
  );
  assert.equal(
    sources[0],
    "reflect-metadata",
    "the first import of passkey.ts must be the Reflect polyfill"
  );
});

test("@simplewebauthn/server is imported only by passkey.ts in src/", async () => {
  const { execFileSync } = await import("node:child_process");
  const out = execFileSync("git", ["grep", "-l", "-e", "@simplewebauthn/server", "--", "src"], {
    cwd: new URL("../..", import.meta.url),
    encoding: "utf8",
  });
  assert.deepEqual(out.trim().split("\n"), ["src/lib/auth/passkey.ts"]);
});

test("reflect-metadata is a declared runtime dependency", () => {
  const pkg = JSON.parse(readRepoFile("package.json")) as { dependencies?: Record<string, string> };
  assert.ok(pkg.dependencies?.["reflect-metadata"], "reflect-metadata must be in dependencies");
});
