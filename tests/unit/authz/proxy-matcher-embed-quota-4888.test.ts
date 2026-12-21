import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

// src/proxy.ts warms the settings cache from SQLite on import: point it at a throwaway
// DATA_DIR before it loads, so an inherited DATA_DIR is never touched.
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-embed-quota-4888-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../../src/lib/db/core.ts");
const { config } = await import("../../../src/proxy.ts");
const { classifyRoute } = await import("../../../src/server/authz/classify.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
});

const require = createRequire(import.meta.url);
const { tryToParsePath } = require("next/dist/lib/try-to-parse-path.js");

// Next compiles the matcher from regexp.source only (no flags), as in GHSA-jvqc-mp9f-q936.
function isMatchedByProxy(pathname: string): boolean {
  return (config.matcher as string[]).some((entry) => {
    const parsed = tryToParsePath(entry);
    return new RegExp(parsed.regexStr as string).test(pathname);
  });
}

test("proxy matcher runs the authz pipeline on the quota embed route (#4888)", () => {
  for (const route of ["/embed/quota", "/embed/quota/"]) {
    assert.equal(isMatchedByProxy(route), true, `proxy matcher must match ${route}`);
  }
});

test("classifyRoute treats the quota embed route as MANAGEMENT (#4888)", () => {
  const result = classifyRoute("/embed/quota", "GET");
  assert.equal(result.routeClass, "MANAGEMENT");
  assert.equal(result.normalizedPath, "/embed/quota");
});
