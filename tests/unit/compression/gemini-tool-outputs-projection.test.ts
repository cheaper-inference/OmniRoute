import assert from "node:assert/strict";
import test from "node:test";

import { projectGeminiToolOutputs } from "../../../open-sse/services/compression/geminiToolOutputs.ts";

test("mixed Gemini parts retain their original indices when shorter tool output is restored", (t) => {
  const flag = "GEMINI_TOOL_OUTPUT_COMPRESSION_ENABLED";
  const previous = process.env[flag];
  t.after(() => {
    if (previous === undefined) delete process.env[flag];
    else process.env[flag] = previous;
  });
  process.env[flag] = "true";

  const request = (text: string) => ({
    contents: [
      null,
      {
        parts: [
          false,
          null,
          {
            functionResponse: {
              response: {
                nested: { text },
                result: '{"keep":true}',
              },
            },
          },
        ],
      },
    ],
  });
  const body = { request: request("original text") };
  const projection = projectGeminiToolOutputs(body);
  const marker = { contentIndex: 1, partIndex: 2, path: ["nested", "text"] };
  const message = { role: "tool", content: "original text", __geminiToolOutputPath: marker };
  assert.equal(projection.adapted, true);
  assert.deepEqual(projection.body.messages, [message]);
  const restored = projection.restore({
    ...projection.body,
    messages: [null, [], { content: "unrelated" }, { ...message, content: "short" }, message],
  });
  assert.deepEqual(restored, { request: request("short") });
  assert.deepEqual(body, { request: request("original text") });
});
