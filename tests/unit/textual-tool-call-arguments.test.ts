import assert from "node:assert/strict";
import test from "node:test";

import { parseTextualToolCallCandidate } from "../../open-sse/utils/textualToolCall.ts";

const header = "[Tool call: lookup]\nArguments: ";

test("textual calls preserve nested arrays and scalar JSON argument types", () => {
  for (const args of [null, 0, false, "42", { values: [0, false, null, ["text"]] }]) {
    assert.deepEqual(parseTextualToolCallCandidate(header + JSON.stringify(args)), {
      kind: "complete",
      name: "lookup",
      args,
    });
  }
});

test("incomplete nested arguments stay partial until the closing delimiter arrives", () => {
  const partial = header + '[{"key":"value"}';
  assert.deepEqual(parseTextualToolCallCandidate(partial), { kind: "partial" });
  assert.deepEqual(parseTextualToolCallCandidate(partial + "]"), {
    kind: "complete",
    name: "lookup",
    args: [{ key: "value" }],
  });
});
