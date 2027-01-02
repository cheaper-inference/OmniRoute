import assert from "node:assert/strict";
import { test } from "node:test";

import { buildUsageOnlyChunk } from "../../open-sse/utils/usageOnlyChunk";

test("trailing usage without an upstream ID uses milliseconds for the ID and whole seconds for created", (t) => {
  t.mock.method(Date, "now", () => 1_700_000_000_999);
  const usage = { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 };
  for (const id of [null, undefined]) {
    assert.deepEqual(buildUsageOnlyChunk(id, "example-model", usage), {
      id: "chatcmpl-1700000000999",
      object: "chat.completion.chunk",
      created: 1_700_000_000,
      model: "example-model",
      choices: [],
      usage,
    });
  }
});

test("trailing usage keeps the upstream completion ID", () => {
  const id = "chatcmpl-upstream";
  assert.equal(buildUsageOnlyChunk(id, "example-model", { total_tokens: 0 }).id, id);
});
