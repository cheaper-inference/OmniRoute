import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { ensureNativeSqlite } from "../../scripts/dev/ensure-native-sqlite.mjs";

function fixture(t: TestContext, code?: string) {
  const root = mkdtempSync(join(tmpdir(), "omni-sqlite-loader-"));
  t.after(() => rmSync(root, { force: true, recursive: true }));
  if (code) {
    const dir = join(root, "node_modules", "better-sqlite3");
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "package.json"), '{"name":"better-sqlite3","version":"13.0.3"}');
    writeFileSync(join(dir, "index.js"), code);
  }
  const warnings: string[] = [];
  const logger = { warn: (message: string) => warnings.push(message) };
  return { root, warnings, logger };
}

test("a v13 loader can open and close an in-memory database without build/Release", (t) => {
  const f = fixture(
    t,
    `
    module.exports = class {
      constructor(path) { require("node:assert/strict").equal(path, ":memory:"); }
      close() { require("node:fs").writeFileSync(require("node:path").join(__dirname, "closed"), "yes"); }
    };
  `
  );
  assert.deepEqual(ensureNativeSqlite(f), { ok: true });
  assert.equal(readFileSync(join(f.root, "node_modules/better-sqlite3/closed"), "utf8"), "yes");
  assert.deepEqual(f.warnings, []);
});

test("a loader failure is reported with a manual repair hint", (t) => {
  const f = fixture(
    t,
    `
    module.exports = class {
      constructor() { throw new Error("fixture: node prebuild could not be loaded"); }
    };
  `
  );
  const result = ensureNativeSqlite(f);
  assert.equal(result.ok, false);
  assert.match(String(result.error), /node prebuild could not be loaded/);
  assert.equal(f.warnings.length, 1);
  assert.match(f.warnings[0], /better-sqlite3.*npm ci --ignore-scripts/s);
  assert.match(f.warnings[0], /npm run build-release/);
});

test("a missing package is reported before development bootstrap", (t) => {
  const f = fixture(t);
  assert.equal(ensureNativeSqlite(f).ok, false);
  assert.match(f.warnings.join("\n"), /better-sqlite3.*npm ci --ignore-scripts/s);
});
