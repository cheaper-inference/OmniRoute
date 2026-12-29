import assert from "node:assert/strict";
import test from "node:test";

import { fetchKiroAvailableModels } from "@omniroute/open-sse/services/kiroModels.ts";
import { FORMATS } from "@omniroute/open-sse/translator/formats.ts";
import { translateRequest } from "@omniroute/open-sse/translator/index.ts";

import { resetDbInstance } from "@/lib/db/core.ts";

const modelId = "claude-sonnet-5.5";
const thinkingAlias = `${modelId}-thinking`;

test.after(() => resetDbInstance());

test("Kiro adds the Sonnet 5.5 Thinking alias only when the account exposes the base model", async () => {
  const entitled = await fetchKiroAvailableModels({
    accessToken: "catalog-with-sonnet55",
    fetchImpl: async () => Response.json({ models: [{ modelId, modelName: "Claude Sonnet 5.5" }] }),
  });
  const restricted = await fetchKiroAvailableModels({
    accessToken: "catalog-without-sonnet55",
    fetchImpl: async () => Response.json({ models: [{ modelId: "claude-sonnet-5" }] }),
  });

  assert.equal(entitled.source, "api");
  assert.deepEqual(
    entitled.models.map((model) => [model.id, model.upstreamModelId, model.capabilities?.thinking]),
    [
      [modelId, modelId, false],
      [thinkingAlias, modelId, true],
    ]
  );
  assert.equal(restricted.source, "api");
  assert.ok(restricted.models.every((model) => model.upstreamModelId !== modelId));
});

for (const stream of [true, false]) {
  test(`Kiro translates the Sonnet 5.5 Thinking alias with tools (stream=${stream})`, () => {
    const payload = translateRequest(
      FORMATS.OPENAI,
      FORMATS.KIRO,
      thinkingAlias,
      {
        messages: [{ role: "user", content: "Check the weather" }],
        max_tokens: 2048,
        tools: [
          {
            type: "function",
            function: { name: "get_weather", parameters: { type: "object", properties: {} } },
          },
        ],
      },
      stream,
      null,
      "kiro"
    );

    const request = payload.conversationState.currentMessage.userInputMessage;
    assert.equal(request.modelId, modelId);
    assert.equal(request.userInputMessageContext.tools[0].toolSpecification.name, "get_weather");
    assert.deepEqual(payload.additionalModelRequestFields, {
      output_config: { effort: "high" },
      thinking: { type: "adaptive", display: "summarized" },
      max_tokens: 2048,
    });
  });
}

test("Kiro preserves Sonnet 5.5 max effort from the Responses API", () => {
  const payload = translateRequest(
    FORMATS.OPENAI_RESPONSES,
    FORMATS.KIRO,
    modelId,
    { model: modelId, input: "Reply OK", reasoning: { effort: "max" } },
    true,
    null,
    "kiro"
  );

  assert.equal(payload.conversationState.currentMessage.userInputMessage.modelId, modelId);
  assert.deepEqual(payload.additionalModelRequestFields?.output_config, { effort: "max" });
  assert.deepEqual(payload.additionalModelRequestFields?.thinking, {
    type: "adaptive",
    display: "summarized",
  });
});
