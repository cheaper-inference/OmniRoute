import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("chat-model-name-length");
const { handleChat, buildRequest, resetStorage, seedConnection } = harness;
const PREFIX = "openai/";
const nameOf = (length: number) => PREFIX + "m".repeat(length - PREFIX.length);

test.beforeEach(async () => {
  await resetStorage();
  await seedConnection("openai", { apiKey: "sk-openai" });
});

test.after(async () => {
  await harness.cleanup();
});

async function send(model: string, headers: Record<string, string> = {}) {
  let upstreamCalled = false;
  globalThis.fetch = async () => {
    upstreamCalled = true;
    return Response.json({
      id: "x",
      object: "chat.completion",
      choices: [{ index: 0, message: { role: "assistant", content: "hi" }, finish_reason: "stop" }],
    });
  };
  const body = { model, stream: false, messages: [{ role: "user", content: "hi" }] };
  const response = await handleChat(buildRequest({ body, headers }));
  return { status: response.status, text: await response.text(), upstreamCalled };
}

test("a model name of 512 characters is sent to the provider", async () => {
  const result = await send(nameOf(512));
  assert.equal(result.status, 200, result.text);
  assert.equal(result.upstreamCalled, true);
});

for (const [place, model, headers] of [
  ["model field", nameOf(513), {}],
  ["X-Route-Model header", "openai/gpt-4.1", { "x-route-model": nameOf(513) }],
] as const) {
  test(`a model name of 513 characters in the ${place} is refused`, async () => {
    const result = await send(model, headers);
    assert.equal(result.status, 400);
    assert.match(result.text, /model: Expected at most 512 characters/);
    assert.equal(result.upstreamCalled, false);
  });
}
