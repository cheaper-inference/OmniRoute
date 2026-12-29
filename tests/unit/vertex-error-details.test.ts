import assert from "node:assert/strict";
import test from "node:test";

import { isVertexConnectionWidePermissionDenied as classify } from "../../src/sse/services/vertexErrorClassifier.ts";

const disabled = { reason: "SERVICE_DISABLED" };
const denied = { reason: "IAM_PERMISSION_DENIED" };
const project = { resource: "projects/demo" };

test("Vertex recognizes connection-wide details across all supported envelopes", () => {
  const details = [null, 3, { ...denied, metadata: project }];
  for (const body of [
    details,
    { details },
    { error: { details } },
    { error: { details: null }, details },
    [disabled],
  ]) {
    assert.equal(classify(JSON.stringify(body)), true);
  }
});

test("Vertex keeps reasons and resources local to each detail and prefers nested details", () => {
  const details = [
    denied,
    { metadata: project },
    { ...denied, metadata: { resource: "projects/demo/models/a" } },
    { ...denied, metadata: { resource: 42 } },
  ];
  assert.equal(classify(JSON.stringify({ error: { details }, details: [disabled] })), false);
  assert.equal(classify(JSON.stringify([null, false, ...details])), false);
});

test("Vertex retains text fallback for malformed, empty and non-array details", () => {
  assert.equal(classify('prefix {"reason":"SERVICE_DISABLED"'), true);
  for (const details of [[], false, {}]) {
    assert.equal(classify(JSON.stringify({ details, ...disabled })), true);
  }
  assert.equal(classify("null"), false);
  assert.equal(classify(undefined), false);
});
