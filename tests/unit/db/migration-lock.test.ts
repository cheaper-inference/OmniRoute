import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { tryOpenSync } from "../../../src/lib/db/adapters/driverFactory.ts";
import {
  acquireMigrationLock,
  migrationLockPath,
} from "../../../src/lib/db/migrationRunner/migrationLock.ts";

// Set before core.ts loads. With a DATA_DIR of your own in the environment, the last test would
// otherwise delete a row from the migration ledger of that database.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-migration-lock-"));
process.env.DATA_DIR = dir;

const { closeDbInstance, getDbInstance, resetDbInstance } =
  await import("../../../src/lib/db/core.ts");
const { hasPendingMigrations } = await import("../../../src/lib/db/migrationRunner.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("waiting for another migration ends with an explanation once the limit passes", () => {
  const file = path.join(dir, "limit.sqlite");
  const release = acquireMigrationLock(file);
  try {
    const startedAt = performance.now();
    assert.throws(
      () => acquireMigrationLock(file, 400),
      /Another OmniRoute process has been updating .*limit\.sqlite.*Stop the other OmniRoute processes/
    );
    const tookMs = performance.now() - startedAt;
    assert.ok(tookMs >= 350 && tookMs < 5_000, `gave up after ${Math.round(tookMs)} ms`);
  } finally {
    release();
  }
});

test("the migration lock is free again after its owner releases it", () => {
  const file = path.join(dir, "released.sqlite");
  acquireMigrationLock(file)();
  const startedAt = performance.now();
  acquireMigrationLock(file, 5_000)();
  assert.ok(performance.now() - startedAt < 1_000);
});

test("a lock file that cannot be used does not stop the upgrade", () => {
  const file = path.join(dir, "unusable.sqlite");
  fs.writeFileSync(
    migrationLockPath(file),
    "this is not a SQLite file, and it is long enough".repeat(20)
  );
  const release = acquireMigrationLock(file);
  assert.doesNotThrow(release);
});

test("an up-to-date database opens without waiting for the migration lock", () => {
  const file = getDbInstance().name;
  closeDbInstance();
  const holder = tryOpenSync(migrationLockPath(file));
  assert.ok(holder);
  holder.exec("BEGIN EXCLUSIVE");
  try {
    const startedAt = performance.now();
    const db = getDbInstance();
    assert.ok(performance.now() - startedAt < 10_000);
    assert.equal(hasPendingMigrations(db), false);
    db.prepare("DELETE FROM _omniroute_migrations WHERE version = '002'").run();
    assert.equal(hasPendingMigrations(db), true);
  } finally {
    holder.exec("ROLLBACK");
    holder.close();
  }
});
