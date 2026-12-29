import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";

import {
  lookupVersion,
  storeVersion,
  versionCacheKey,
} from "../../../../bin/cli/launch/core/version-cache.mjs";

function cacheDir(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "version-boundaries-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

const key = { id: "tool", path: "tool" };
const at = 123456789;
const day = 24 * 60 * 60 * 1000;

test("the version is usable from insertion through exactly 24 hours", (t) => {
  const dir = cacheDir(t);
  storeVersion(dir, key, "1.2.3", () => at);
  assert.equal(
    lookupVersion(dir, key, () => at - 1),
    undefined
  );
  assert.equal(
    lookupVersion(dir, key, () => at),
    "1.2.3"
  );
  assert.equal(
    lookupVersion(dir, key, () => at + day),
    "1.2.3"
  );
  assert.equal(
    lookupVersion(dir, key, () => at + day + 1),
    undefined
  );
});

test("a malformed timestamp or empty version invalidates only its own entry", (t) => {
  const dir = cacheDir(t);
  const entries = {
    tool: { version: "1.2.3", at },
    malformed: { version: "2.0.0", at: String(at) },
    empty: { version: "", at },
  };
  writeFileSync(join(dir, "version-cache.json"), JSON.stringify({ v: 1, entries }));
  for (const id of ["malformed", "empty"]) {
    assert.equal(
      lookupVersion(dir, { id }, () => at),
      undefined
    );
  }
  assert.equal(
    lookupVersion(dir, key, () => at),
    "1.2.3"
  );
});

test("a binary disappearing between path resolution and stat disables caching", (t) => {
  const missing = join(cacheDir(t), "removed");
  assert.equal(versionCacheKey({ command: "tool" }, {}, { realpath: () => missing }), null);
});

test("a clock failure turns a lookup into a miss and preserves the previous version on write", (t) => {
  const dir = cacheDir(t);
  const unavailable = () => {
    throw new Error("clock unavailable");
  };
  storeVersion(dir, key, "1.2.3", () => at);
  assert.equal(lookupVersion(dir, key, unavailable), undefined);
  storeVersion(dir, key, "2.0.0", unavailable);
  assert.equal(
    lookupVersion(dir, key, () => at),
    "1.2.3"
  );
});

test("omitted probe arguments and pattern share a key with explicit empty defaults", () => {
  const bin = { command: "tool" };
  const deps = { realpath: () => "resolved-tool", stat: () => ({ mtimeMs: 42, size: 100 }) };
  const implicit = versionCacheKey(bin, {}, deps);
  assert.equal(implicit?.path, "resolved-tool");
  assert.deepEqual(implicit, versionCacheKey(bin, { args: [], pattern: "" }, deps));
});

test("an empty probe result cannot replace a cached version", (t) => {
  const dir = cacheDir(t);
  storeVersion(dir, key, "1.2.3", () => at);
  storeVersion(dir, key, "", () => at + 1);
  assert.equal(
    lookupVersion(dir, key, () => at + 1),
    "1.2.3"
  );
});
