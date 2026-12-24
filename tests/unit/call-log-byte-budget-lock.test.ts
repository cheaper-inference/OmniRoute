import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { ZodError } from "zod";
import type { LockConnection } from "./helpers/callLogByteBudgetLockPredicates.ts";

const fixture = await import("./helpers/callLogByteBudgetFixture.ts");
const rows = await import("./helpers/callLogByteBudgetRows.ts");
const { default: BetterSqlite } = await import("better-sqlite3");
const { DatabaseSync } = await import("node:sqlite");
const { createBetterSqliteAdapter } =
  await import("../../src/lib/db/adapters/betterSqliteAdapter.ts");
const { createNodeSqliteAdapter } = await import("../../src/lib/db/adapters/nodeSqliteAdapter.ts");
const { cleanupCallLogArtifactsOverByteBudget } = await import("../../src/lib/usage/callLogs.ts");
const lockPredicates = await import("./helpers/callLogByteBudgetLockPredicates.ts");

const temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-lock-probe-"));
const UNSAFE_HALF_TOTAL_BYTES = 5_000_000_000_000_000;
const BUDGET_BYTES = 1;
const SEEDED_ARTIFACT_COUNT = 2;

function removeTemporaryDirectory(): void {
  fs.rmSync(temporaryDirectory, { recursive: true, force: true });
}

function openWriteLockHolder(): LockConnection {
  const databasePath = path.join(fixture.testDataDirectory, "storage.sqlite");
  if (fixture.core.getDbInstance().driver === "node:sqlite") {
    return new DatabaseSync(databasePath);
  }
  return new BetterSqlite(databasePath);
}

function pruneOverBudget(): number {
  return cleanupCallLogArtifactsOverByteBudget(fixture.callLogsDirectory, BUDGET_BYTES);
}

function pruneWhileWriteLocked(): number {
  const lockHolder = openWriteLockHolder();
  try {
    lockHolder.exec("BEGIN IMMEDIATE");
    try {
      return pruneOverBudget();
    } finally {
      lockHolder.exec("ROLLBACK");
    }
  } finally {
    lockHolder.close();
  }
}

test.after(removeTemporaryDirectory);

test.after(fixture.cleanupByteBudgetTestEnvironment);

test("better-sqlite3 immediate() holds the write lock against a second connection", () => {
  const filePath = path.join(temporaryDirectory, "better.sqlite");
  const adapter = createBetterSqliteAdapter(new BetterSqlite(filePath));
  const isWriteLockAvailable = lockPredicates.isWriteLockAvailableWithBetterSqlite;
  try {
    adapter.exec("CREATE TABLE probe (id INTEGER)");
    assert.equal(
      lockPredicates.hasWriteLockDuringImmediate(adapter, isWriteLockAvailable, filePath),
      true
    );
    assert.equal(isWriteLockAvailable(filePath), true);
  } finally {
    adapter.close();
  }
});

test("node:sqlite immediate() holds the write lock against a second connection", async () => {
  const filePath = path.join(temporaryDirectory, "node.sqlite");
  const adapter = await createNodeSqliteAdapter(filePath);
  const isWriteLockAvailable = lockPredicates.isWriteLockAvailableWithNodeSqlite;
  try {
    adapter.exec("CREATE TABLE probe (id INTEGER)");
    assert.equal(
      lockPredicates.hasWriteLockDuringImmediate(adapter, isWriteLockAvailable, filePath),
      true
    );
    assert.equal(isWriteLockAvailable(filePath), true);
  } finally {
    adapter.close();
  }
});

test("the production pruner takes the write lock before reading a single artifact row", () => {
  fixture.resetByteBudgetTestEnvironment();
  rows.seedArtifactsWithRecordedSizes([UNSAFE_HALF_TOTAL_BYTES, UNSAFE_HALF_TOTAL_BYTES]);
  assert.equal(pruneWhileWriteLocked(), 0);
  assert.equal(fixture.countReferencedCallLogs(), SEEDED_ARTIFACT_COUNT);
  assert.throws(pruneOverBudget, ZodError);
});
