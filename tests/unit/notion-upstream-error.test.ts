import assert from "node:assert/strict";
import test from "node:test";

import { extractNotionUpstreamError } from "../../open-sse/services/notionStreamParser.ts";

test("Notion errors prefer the record, then data steps, then top-level steps", () => {
  const nested = { type: "error", message: "nested", subType: "timeout", isRetryable: false };
  const top = { type: "error", message: "top" };
  const record = { data: { s: [null, 1, [top], nested] }, s: [top] };
  assert.equal(
    extractNotionUpstreamError(JSON.stringify({ ...record, ...top, message: "record" }))?.message,
    "record"
  );
  assert.deepEqual(extractNotionUpstreamError(JSON.stringify(record)), {
    message: "nested",
    subType: "timeout",
    isRetryable: true,
  });
  assert.equal(extractNotionUpstreamError(JSON.stringify({ s: [null, top] }))?.message, "top");
});

test("Notion NDJSON skips malformed lines and keeps the first nested error", () => {
  const raw = [
    "invalid",
    JSON.stringify({ type: "patch-start", data: { s: [{ type: "error", error: "first" }] } }),
    JSON.stringify({ type: "error", message: "second" }),
  ].join("\n");
  assert.equal(extractNotionUpstreamError(raw)?.message, "first");
  assert.equal(extractNotionUpstreamError('{"s":[[{"type":"error"}]]}'), null);
});
