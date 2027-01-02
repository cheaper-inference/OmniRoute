import assert from "node:assert/strict";
import test from "node:test";

import { GttsUpstreamError, parseBatchExecuteResponse } from "../../open-sse/executors/gtts.ts";

const malformedEntries = [
  null,
  { 0: "wrb.fr", 1: "jQ1olc", 2: '["wrong"]' },
  ["wrb.fr", "other", '["wrong"]'],
  ["wrb.fr", "jQ1olc", ["wrong"]],
  ["wrb.fr", "jQ1olc", "broken"],
  ["wrb.fr", "jQ1olc", '{"0":"wrong"}'],
  ["wrb.fr", "jQ1olc", '[42,"wrong"]'],
  ["wrb.fr", "jQ1olc", '[""]'],
];

test("gTTS skips malformed fragments and returns the first matching audio payload", () => {
  const batch = JSON.stringify([
    ...malformedEntries,
    ["wrb.fr", "jQ1olc", '["YQ==",null]'],
    ["wrb.fr", "jQ1olc", '["Yg=="]'],
  ]);
  const response = [")]}'", "invalid", "{}", String(batch.length), batch].join("\n");
  assert.equal(parseBatchExecuteResponse(response), "YQ==");
});

test("gTTS reports a 502 when no batch entry contains usable audio", () => {
  assert.throws(
    () => parseBatchExecuteResponse(JSON.stringify(malformedEntries)),
    (error: unknown) => error instanceof GttsUpstreamError && error.status === 502
  );
});
