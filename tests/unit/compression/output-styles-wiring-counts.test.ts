import assert from "node:assert/strict";
import { test } from "node:test";

import { buildOutputStyleTelemetry } from "../../../open-sse/services/compression/outputStyles/telemetry.ts";

const request = {
  requestId: "fixture",
  model: "model",
  provider: "provider",
  source: "default",
  tokensBefore: 200,
  tokensAfter: 150,
};

test("a measured zero is distinct from an unavailable output token count", () => {
  const skipped = { ...request, applied: false, skippedReason: "no_messages" };
  const pending = buildOutputStyleTelemetry(skipped);
  assert.equal(Object.hasOwn(pending, "outputTokens"), false);

  const complete = buildOutputStyleTelemetry({ ...skipped, outputTokens: 0 });
  assert.deepEqual(complete, { ...request, ratio: 0.75, outputTokens: 0 });
});

test("output tokens are independent of the input ratio and applied style list", () => {
  const record = buildOutputStyleTelemetry({
    ...request,
    applied: true,
    appliedStyles: [],
    outputTokens: 37,
  });
  assert.deepEqual(record, { ...request, ratio: 0.75, outputTokens: 37 });
});
