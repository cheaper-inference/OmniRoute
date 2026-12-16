import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("kea-10844-ollama-options");
const { handleChat, buildRequest, resetStorage, seedConnection, buildOpenAIResponse } = harness;

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

function captureUpstream() {
  const bodies: Record<string, unknown>[] = [];
  globalThis.fetch = async (_url, init) => {
    bodies.push(JSON.parse(String((init as RequestInit)?.body ?? "{}")));
    return buildOpenAIResponse("OK", "gpt-4o-mini");
  };
  return bodies;
}

// KEA-10844: /v1/api/chat passed Ollama `options` through untouched, so num_predict never
// limited the output.
test("KEA-10844: Ollama options.num_predict and options.stop reach the provider as max_tokens and stop", async () => {
  await seedConnection("openai", { apiKey: "sk-test" });
  const bodies = captureUpstream();
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/api/chat",
      body: {
        model: "openai/gpt-4o-mini",
        stream: false,
        options: { num_predict: 5, stop: ["7"] },
        messages: [{ role: "user", content: "List the numbers from 1 to 30." }],
      },
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
  const sent = bodies.at(-1) as Record<string, unknown>;
  assert.equal(sent.max_tokens ?? sent.max_completion_tokens, 5);
  assert.deepEqual(sent.stop, ["7"]);
});
