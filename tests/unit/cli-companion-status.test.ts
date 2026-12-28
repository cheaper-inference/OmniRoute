import assert from "node:assert/strict";
import { test } from "node:test";

import { companionStatus } from "../../src/shared/utils/cliCompanion";

test("a runnable tool can still need configuration", () => {
  const status = companionStatus(
    {
      detection: { installed: true, runnable: true },
      config: { status: "not_configured" },
    },
    false,
    false
  );
  assert.deepEqual(status, {
    detection: "detected",
    runtime: "runnable",
    configuration: "notConfigured",
  });
});

test("a missing installation leaves configuration unknown", () => {
  const status = companionStatus(
    {
      detection: { installed: false, runnable: false },
      config: { status: "not_installed" },
    },
    false,
    false
  );
  assert.deepEqual(status, {
    detection: "notDetected",
    runtime: "notRunnable",
    configuration: "unknown",
  });
});

test("an inconclusive configuration check preserves detection and runtime", () => {
  for (const status of ["unknown", "other"] as const) {
    assert.deepEqual(
      companionStatus(
        {
          detection: { installed: true, runnable: true },
          config: { status },
        },
        false,
        false
      ),
      {
        detection: "detected",
        runtime: "runnable",
        configuration: "unknown",
      }
    );
  }
});
