import assert from "node:assert/strict";
import test from "node:test";

import {
  managedStateToSteps,
  managedOutcomeView,
  runManagedUpdateFlow,
} from "../../src/app/(dashboard)/dashboard/managedUpdateTracker.ts";

const base = { operationId: "sample", previousVersion: "1.0", targetVersion: "2.0" };
const translate = (key: string, values?: Record<string, string | number>) =>
  values?.version ? key + " " + values.version : key;

test("unsupported updates fail at the first step and leave later steps pending", () => {
  const state = { ...base, status: "unsupported" as const, phase: "preflight" };
  assert.deepEqual(
    managedStateToSteps(state, translate).map((row) => row.status),
    ["failed", "pending", "pending", "pending"]
  );
  assert.deepEqual(managedOutcomeView(state, translate), {
    phase: "failed",
    error: { step: "error", status: "failed", message: "managedUpdateMessage.notApplied" },
  });
});

test("manual recovery after a failed snapshot leaves installation and verification pending", () => {
  const state = {
    ...base,
    status: "manual-recovery" as const,
    phase: "restoring",
    reason: "snapshot-failed",
  };
  const rows = managedStateToSteps(state, translate);
  assert.deepEqual(
    rows.map((row) => row.status),
    ["done", "failed", "pending", "pending", "failed"]
  );
  assert.equal(rows.at(-1)?.message, "managedUpdateMessage.restore.failed 1.0");
  assert.equal(
    managedOutcomeView(state, translate).recovery?.message,
    "managedUpdateMessage.manualRecovery"
  );
});

for (const status of ["updated", "unsupported", "running"] as const) {
  test(`a ${status} verdict at the deadline clears the busy flag before a single notice`, async () => {
    const events: string[] = [];
    await runManagedUpdateFlow({
      ...base,
      currentVersion: base.previousVersion,
      t: translate,
      now: () => 0,
      deadlineMs: 0,
      fetchFn: async () => Response.json({ ...base, status, phase: "verifying" }),
      setSteps: () => {},
      setPhase: (phase) => events.push(phase),
      setUpdating: (busy) => events.push("busy=" + busy),
      notify: {
        success: (message) => events.push("success " + message),
        error: (message) => events.push("error " + message),
      },
    });
    assert.deepEqual(
      events.slice(-3),
      status === "updated"
        ? ["done", "busy=false", "success updateCompleted 2.0"]
        : ["failed", "busy=false", "error updateFailed"]
    );
    assert.equal(events.filter((event) => /^(success|error) /.test(event)).length, 1);
  });
}

test("an ongoing restore names the previous version and keeps the dialog running", () => {
  const state = { ...base, status: "running" as const, phase: "restoring" };
  assert.deepEqual(managedStateToSteps(state, translate).at(-1), {
    step: "managed-restore",
    status: "running",
    message: "managedUpdateMessage.restore.running 1.0",
  });
  assert.deepEqual(managedOutcomeView(state, translate), { phase: "running" });
});
