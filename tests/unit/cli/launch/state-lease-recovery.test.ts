import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  rmdirSync,
  unlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";

import { leasePath } from "../../../../bin/cli/launch/core/gateway/state.mjs";
import { createLease } from "../../../../bin/cli/launch/core/lease.mjs";

function setupLease(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "lease-recovery-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const handle = createLease(dir, { toolId: "local", heartbeatMs: 60_000 });
  t.after(() => handle.release());
  return { handle, file: leasePath(dir, handle.leaseId) };
}

test("a missed heartbeat does not prevent the next write from restoring the same lease", (t) => {
  const { handle, file } = setupLease(t);
  // A directory at the destination blocks replacement even with elevated permissions.
  unlinkSync(file);
  mkdirSync(file);
  assert.doesNotThrow(() => handle.heartbeat());
  rmdirSync(file);
  handle.heartbeat();
  const restored = JSON.parse(readFileSync(file, "utf8"));
  assert.equal(restored.leaseId, handle.leaseId);
  assert.equal(restored.toolId, "local");
  assert.equal(restored.pid, process.pid);
  assert.equal(restored.heartbeatAt, handle.record.heartbeatAt);
});

test("a late heartbeat cannot recreate a released lease", (t) => {
  const { handle, file } = setupLease(t);
  const lateHeartbeat = handle.heartbeat;
  assert.ok(existsSync(file));
  handle.release();
  lateHeartbeat();
  assert.equal(existsSync(file), false);
});
