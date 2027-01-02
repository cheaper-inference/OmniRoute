import assert from "node:assert/strict";
import test from "node:test";

import {
  isPipelineSizeLimitMarker,
  isSizeLimitOmissionMarker,
} from "../../src/shared/constants/callLogSizeLimitMarkers.ts";

test("call logs recognize only complete body and stream omission markers", () => {
  const body = "[omitted: call log artifact size limit exceeded]";
  const chunks = "[stream chunks omitted: call log artifact size limit exceeded]";
  assert.equal(isSizeLimitOmissionMarker(body), true);
  assert.equal(isSizeLimitOmissionMarker(chunks), true);
  assert.equal(isSizeLimitOmissionMarker(`upstream error: ${body}`), false);
  assert.equal(
    isSizeLimitOmissionMarker("[truncated: call log artifact size limit exceeded]"),
    false
  );
  assert.equal(isSizeLimitOmissionMarker([chunks]), false);
});

test("pipeline omission requires both the boolean truncation flag and the size limit reason", () => {
  const reason = "call_log_artifact_size_limit_exceeded";
  assert.equal(isPipelineSizeLimitMarker({ _omniroute_truncated: true, reason }), true);
  for (const error of [
    null,
    reason,
    { reason },
    { _omniroute_truncated: "true", reason },
    { _omniroute_truncated: true, reason: "upstream_timeout" },
    { error: { _omniroute_truncated: true, reason } },
  ]) {
    assert.equal(isPipelineSizeLimitMarker(error), false, JSON.stringify(error));
  }
});
