/**
 * `call_logs.artifact_relpath` comes from SQLite, which an operator can restore from a
 * file. It must never lead outside the call_logs directory: not for a read, not for a
 * delete, not through the detail resolver, and not through overflow cleanup.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { useDecollidedMigrationsDir } from "./helpers/decollidedMigrationsDir.ts";

useDecollidedMigrationsDir();
const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(os.tmpdir(), "omniroute-artifact-path-containment-")
);
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.CALL_LOG_MAX_ENTRIES = "1";

const core = await import("../../src/lib/db/core.ts");
const { getCallLogsDir, readCallArtifact, deleteCallArtifact } =
  await import("../../src/lib/usage/callLogArtifacts.ts");
const { cleanupOverflowCallLogFiles } = await import("../../src/lib/usage/callLogs.ts");
const { resolveCallLogDetail } = await import("../../src/lib/usage/callLogDetailResolver.ts");

const LOGS_DIR = getCallLogsDir() as string;
const OUTSIDE = path.join(TEST_DATA_DIR, "outside.json");
const OUTSIDE_REL = "../outside.json";
const SECRET = { requestBody: { marker: "OUTSIDE-FILE" } };

test.beforeEach(() => {
  fs.mkdirSync(LOGS_DIR, { recursive: true });
  fs.writeFileSync(OUTSIDE, JSON.stringify(SECRET));
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function insertCallLog(id: string, timestamp: string, relPath: string) {
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO call_logs (id, timestamp, method, path, status, model, provider, account,
         detail_state, artifact_relpath, has_request_body)
       VALUES (?, ?, 'POST', '/v1/chat/completions', 200, 'm', 'p', 'a', 'ready', ?, 1)`
    )
    .run(id, timestamp, relPath);
}

test("readCallArtifact does not read a file outside the call_logs directory", () => {
  for (const rel of [OUTSIDE_REL, OUTSIDE]) {
    const { artifact, state } = readCallArtifact(rel);
    assert.equal(state, "missing", `${rel} was read`);
    assert.equal(artifact, null);
  }
});

test("deleteCallArtifact does not delete a file outside the call_logs directory", () => {
  for (const rel of [OUTSIDE_REL, OUTSIDE]) {
    assert.equal(deleteCallArtifact(rel), false, `${rel} was deleted`);
    assert.equal(fs.existsSync(OUTSIDE), true);
  }
});

test("the detail resolver does not read a file outside the call_logs directory", async () => {
  const db = { prepare: () => ({ get: () => undefined, all: () => [] }) };
  const entry = {
    id: "outside-path-detail",
    timestamp: "2026-01-01T00:00:00.000Z",
    model: "m",
    status: 200,
    detailState: "ready",
    artifactRelPath: OUTSIDE_REL,
    error: null,
    hasPipelineDetails: false,
  };
  const detail = await resolveCallLogDetail(db, entry, LOGS_DIR);
  assert.equal(detail.requestBody, null);
  assert.notEqual(detail.detailState, "ready");
});

test("overflow cleanup neither deletes the outside file nor stalls on the outside-path row", () => {
  insertCallLog("keep", "2026-02-01T00:00:00.000Z", "2026-02-01/keep.json");
  insertCallLog("outside-path", "2026-01-01T00:00:00.000Z", OUTSIDE_REL);

  assert.equal(cleanupOverflowCallLogFiles(LOGS_DIR, 1, 10), 1);
  assert.equal(fs.existsSync(OUTSIDE), true);
  const row = core
    .getDbInstance()
    .prepare("SELECT artifact_relpath FROM call_logs WHERE id = 'outside-path'")
    .get() as { artifact_relpath: string | null };
  assert.equal(row.artifact_relpath, null);
});

test("an artifact inside the call_logs directory is still read and deleted", () => {
  const rel = "2026-03-01/inside.json";
  fs.mkdirSync(path.join(LOGS_DIR, "2026-03-01"), { recursive: true });
  fs.writeFileSync(path.join(LOGS_DIR, rel), JSON.stringify(SECRET));

  const { artifact, state } = readCallArtifact(rel);
  assert.equal(state, "ready");
  assert.deepEqual(artifact, SECRET);
  assert.equal(deleteCallArtifact(rel), true);
  assert.equal(fs.existsSync(path.join(LOGS_DIR, rel)), false);
});
