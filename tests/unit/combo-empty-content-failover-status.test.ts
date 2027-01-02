import assert from "node:assert/strict";
import { test } from "node:test";

import { resetComboMetrics } from "../../open-sse/services/comboMetrics";
import {
  handleEmptyContentRetry,
  isEarlyEofResponse,
  isEmptyContentResponse,
  isReadinessFailure,
} from "../../open-sse/services/combo/emptyContentRetry";

test("empty content requires a structured error on a 502, unlike stream readiness failures", () => {
  for (const status of [500, 502, 504]) {
    const response = new Response(null, { status });
    const empty = { error: { code: "empty_content" } };
    const eof = { error: { code: "STREAM_EARLY_EOF" } };
    const timeout = { error: { code: "STREAM_READINESS_TIMEOUT" } };
    assert.equal(isEmptyContentResponse(response, empty), status === 502);
    for (const body of [null, { error: "empty_content" }, eof, timeout]) {
      assert.equal(isEmptyContentResponse(response, body), false);
    }
    assert.equal(isReadinessFailure(response, empty), false);
    assert.equal(isReadinessFailure(response, timeout), status !== 500);
    assert.equal(isReadinessFailure(response, eof), status !== 500);
    assert.equal(isEarlyEofResponse(response, eof), status !== 500);
    assert.equal(isEarlyEofResponse(response, timeout), false);
  }
});

const name = "empty-content-retry-fixture";
const modelStr = "example/model";

for (const [label, retry, aborted, protectedPriorityTarget, shouldRetry] of [
  ["retry while budget remains", 0, false, false, true],
  ["advance when attempts are exhausted", 1, false, false, false],
  ["stop retrying after cancellation", 0, true, false, false],
  ["return the protected target response on exhaustion", 1, false, true, false],
] as const) {
  test("empty content: " + label, (t) => {
    t.after(() => resetComboMetrics(name));
    const release = t.mock.fn();
    const observe = t.mock.fn();
    const response = new Response(null, {
      status: 502,
      headers: { "X-OmniRoute-Selected-Connection-Id": "selected" },
    });
    const options: Parameters<typeof handleEmptyContentRetry>[0] = {
      response,
      errorText: "No output",
      modelStr,
      retry,
      protectedPriorityTarget,
      target: {
        kind: "model",
        stepId: "step",
        executionKey: "step-model",
        modelStr,
        provider: "example",
        providerId: null,
        connectionId: null,
        weight: 1,
        label: null,
      },
      state: {
        comboErrors: [],
        fallbackCount: 0,
        lastError: null,
        lastStatus: null,
        observeFailure: observe,
        recordedAttempts: 0,
      },
      deps: {
        maxRetries: 1,
        signal: aborted ? AbortSignal.abort() : null,
        combo: { name, models: [modelStr] },
        strategy: "priority",
        startTime: Date.now(),
        sticky: { targets: [], messageHash: "message", stuck: true },
        releaseStickyPinOnFailure: release,
      },
    };
    const outcome = handleEmptyContentRetry(options);
    assert.equal(outcome.shouldRetry, shouldRetry);
    assert.equal(outcome.connectionId, "selected");
    if (outcome.shouldRetry === false) {
      if (protectedPriorityTarget) {
        assert.equal(outcome.result?.ok, false);
        assert.equal(outcome.result?.response, response);
      } else assert.equal(outcome.result, null);
    }
    assert.deepEqual(
      release.mock.calls.map((call) => call.arguments),
      [["message", "selected", modelStr, "step-model"]]
    );
    assert.deepEqual(
      observe.mock.calls.map((call) => call.arguments),
      [[false, "step-model"]]
    );
    assert.equal(options.state.recordedAttempts, 1);
    assert.equal(options.state.lastStatus, 502);
    assert.equal(options.state.lastError, "No output");
    assert.equal(options.state.comboErrors.length, 1);
    assert.equal(options.state.comboErrors[0].code, "empty_content");
  });
}
