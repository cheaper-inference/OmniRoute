import assert from "node:assert/strict";
import test from "node:test";

import { buildClovaPayload } from "../../open-sse/translator/request/openai-to-clova.ts";

test("CLOVA keeps object and array arguments and falls back for malformed or primitive JSON", () => {
  const values = [{ x: 1 }, [2], '{"x":3}', "[4]", "null", "true", "5", "{"];
  const payload = buildClovaPayload(
    "HCX-005",
    {
      tools: [null, 7, { name: "read" }],
      messages: [
        {
          role: "assistant",
          content: [null, { text: "start" }, { text: 4 }, "skip", { text: "end" }],
          tool_calls: values.map((args) => ({ function: { name: "read", arguments: args } })),
        },
      ],
    },
    false
  );
  assert.deepEqual(payload.messages, [
    {
      role: "assistant",
      content: "start\nend",
      toolCalls: [{ x: 1 }, [2], { x: 3 }, [4], {}, {}, {}, {}].map((args) => ({
        id: "",
        type: "function",
        function: { name: "read", arguments: args },
      })),
    },
  ]);
});

test("CLOVA ignores non-list messages and preserves string stop sequences in order", () => {
  const payload = buildClovaPayload(
    "HCX-005",
    { messages: { role: "user" }, stop: [null, "a", 5, "", "b"] },
    false
  );
  assert.deepEqual(payload.messages, []);
  assert.deepEqual(payload.stop, ["a", "", "b"]);
});
