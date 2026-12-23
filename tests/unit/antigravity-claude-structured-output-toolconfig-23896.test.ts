import { test } from "node:test";
import assert from "node:assert/strict";

import { AntigravityExecutor } from "../../open-sse/executors/antigravity.ts";

async function transform(
  model: string,
  requestPayload: Record<string, unknown>
): Promise<Record<string, unknown>> {
  const executor = new AntigravityExecutor();
  const result = await executor.transformRequest(
    model,
    { request: requestPayload },
    true,
    { projectId: "project-1" }
  );
  if (result instanceof Response) {
    throw new Error("Unexpected Response from transformRequest");
  }
  return (result as Record<string, unknown>).request as Record<string, unknown>;
}

const SAMPLE_TOOLS = [
  {
    functionDeclarations: [
      {
        name: "memory_save",
        description: "Save a memory entry",
        parameters: {
          type: "object",
          properties: { key: { type: "string" } },
          required: ["key"],
        },
      },
    ],
  },
];

test("#23896: omits injected VALIDATED toolConfig for Claude when tools + responseSchema are present", async () => {
  const req = await transform("antigravity/claude-opus-5-5-high", {
    contents: [{ role: "user", parts: [{ text: "Name this chat." }] }],
    tools: SAMPLE_TOOLS,
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "object",
        properties: { title: { type: "string" } },
        required: ["title"],
      },
    },
  });

  assert.ok(Array.isArray(req.tools), "tools should still be forwarded");
  assert.equal(
    req.toolConfig,
    undefined,
    "toolConfig must not be injected as VALIDATED when structured output is requested"
  );
});

test("#23896: preserves VALIDATED toolConfig for Claude tools-only requests without structured output", async () => {
  const req = await transform("antigravity/claude-opus-5-5-high", {
    contents: [{ role: "user", parts: [{ text: "Save memory." }] }],
    tools: SAMPLE_TOOLS,
    generationConfig: {},
  });

  assert.deepEqual(req.toolConfig, {
    functionCallingConfig: { mode: "VALIDATED" },
  });
});
