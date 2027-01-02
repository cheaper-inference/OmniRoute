import assert from "node:assert/strict";
import test from "node:test";

import { recordLocalCircuitRefusal } from "../../../open-sse/services/combo/localCircuitRefusal.ts";
import { getComboMetrics, resetComboMetrics } from "../../../open-sse/services/comboMetrics.ts";

test("a local circuit refusal without error text reports the status and counts one failed leg", (t) => {
  const comboName = "local-refusal-empty-error";
  const modelStr = "example/model";
  t.after(() => resetComboMetrics(comboName));

  const refusal = recordLocalCircuitRefusal({
    comboName,
    modelStr,
    result: new Response(null, { status: 503 }),
    errorText: "",
    startTime: Date.now(),
    fallbackCount: 2,
    strategy: "priority",
    target: {
      kind: "model",
      stepId: "third",
      executionKey: "third-model",
      modelStr,
      provider: "example",
      providerId: null,
      connectionId: null,
      weight: 1,
      label: null,
    },
  });

  assert.deepEqual(refusal, {
    error: "503",
    status: 503,
    outcome: { model: modelStr, status: 503, error: "503", kind: "provider" },
  });
  const metrics = getComboMetrics(comboName);
  assert.ok(metrics);
  assert.equal(metrics.totalRequests, 1);
  assert.equal(metrics.totalFailures, 1);
  assert.equal(metrics.totalFallbacks, 2);
});
