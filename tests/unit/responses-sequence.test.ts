import assert from "node:assert/strict";
import test from "node:test";

import { withResponsesFailureContext } from "../../open-sse/utils/responsesSequence.ts";

const failed = { type: "response.failed", response: { id: "original" } };

test("before the first upstream event the failure keeps its supplied sequence or omission", () => {
  assert.deepEqual(withResponsesFailureContext(failed), failed);
  const event = { ...failed, sequence_number: 1 };
  assert.deepEqual(withResponsesFailureContext(event), event);
});

test("after an upstream event only a higher safe integer survives", () => {
  const context = { lastSequenceNumber: 7, id: "upstream" };
  for (const sequence_number of [
    undefined,
    null,
    2,
    7,
    "10",
    9.5,
    Infinity,
    Number.MAX_SAFE_INTEGER + 1,
  ]) {
    const result = withResponsesFailureContext({ ...failed, sequence_number }, context);
    assert.equal(result.sequence_number, 8);
    assert.deepEqual(result.response, { id: "upstream" });
  }
  assert.equal(
    withResponsesFailureContext({ ...failed, sequence_number: 12 }, context).sequence_number,
    12
  );
  assert.equal(withResponsesFailureContext(failed, { lastSequenceNumber: 0 }).sequence_number, 1);
});
