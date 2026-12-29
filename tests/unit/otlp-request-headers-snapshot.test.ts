import assert from "node:assert/strict";
import test from "node:test";

import { requestHeaderAttributes } from "../../src/lib/logExport/destinations/otlpRequestHeaders.ts";

const allowed = ["x-project"];

test("missing and damaged snapshots yield no OTLP header attributes", () => {
  for (const snapshot of [
    null,
    "{",
    "null",
    "[]",
    "42",
    "{}",
    '{"headers":[]}',
    '{"headers":"x-project"}',
  ]) {
    assert.deepEqual(requestHeaderAttributes(snapshot, allowed), []);
  }
});

test("OTLP combines allowed string values in stored order and ignores other headers", () => {
  const snapshot = JSON.stringify({
    headers: { "X-Project": "one", "x-project": ["two", "three"], "x-other": "four" },
  });
  assert.deepEqual(requestHeaderAttributes(snapshot, []), []);
  assert.deepEqual(requestHeaderAttributes(snapshot, allowed), [
    {
      key: "http.request.header.x-project",
      value: {
        arrayValue: { values: ["one", "two", "three"].map((stringValue) => ({ stringValue })) },
      },
    },
  ]);
});

test("one malformed case variant omits the complete OTLP header", () => {
  for (const value of [null, 1, {}, [], ["two", false], [["nested"]]]) {
    const snapshot = JSON.stringify({ headers: { "X-Project": "one", "x-project": value } });
    assert.deepEqual(requestHeaderAttributes(snapshot, allowed), []);
  }
});
