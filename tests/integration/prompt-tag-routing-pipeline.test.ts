import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("prompt-tag-routing");
const {
  BaseExecutor,
  buildOpenAIResponse,
  buildRequest,
  cleanup,
  combosDb,
  handleChat,
  resetStorage,
  seedApiKey,
  seedConnection,
  toPlainHeaders,
} = harness;
const { isFeatureFlagEnabled } = await import("../../src/shared/utils/featureFlags.ts");

type FetchCall = {
  url: string;
  headers: Record<string, string>;
  body: Record<string, any>;
};

type ChatMessage = Record<string, any>;

function installFetchRecorder(calls: FetchCall[]) {
  globalThis.fetch = async (url, init: RequestInit = {}) => {
    calls.push({
      url: String(url),
      headers: toPlainHeaders(init.headers),
      body: init.body ? JSON.parse(String(init.body)) : {},
    });
    return buildOpenAIResponse("prompt tag routed");
  };
}

async function seedFixtures() {
  await seedConnection("openai", { apiKey: "sk-openai-prompt-tag" });
  await combosDb.createCombo({
    name: "coding-fast",
    strategy: "priority",
    models: ["openai/gpt-4o-mini"],
  });
  await combosDb.createCombo({
    name: "audit-pro",
    strategy: "priority",
    models: ["openai/gpt-4.1-mini"],
  });
}

function chatBody(model: string, messages: ChatMessage[]) {
  return { model, stream: false, messages };
}

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  process.env.PROMPT_TAG_ROUTING_ENABLED = "true";
  await resetStorage();
});

test.afterEach(async () => {
  delete process.env.PROMPT_TAG_ROUTING_ENABLED;
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

test("a tag on a combo request switches the dispatched combo and strips the tag upstream", async () => {
  await seedFixtures();
  const calls: FetchCall[] = [];
  installFetchRecorder(calls);

  const response = await handleChat(
    buildRequest({
      body: chatBody("combo/coding-fast", [
        { role: "user", content: "[audit-pro] review the patch" },
      ]),
    })
  );
  const json = (await response.json()) as any;

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.model, "gpt-4.1-mini");
  assert.equal(calls[0].body.messages.at(-1).content, "review the patch");
  assert.equal(json.choices[0].message.content, "prompt tag routed");
});

test("a history ending in a tool message still routes by the earlier tag", async () => {
  await seedFixtures();
  const calls: FetchCall[] = [];
  installFetchRecorder(calls);

  const response = await handleChat(
    buildRequest({
      body: chatBody("combo/coding-fast", [
        { role: "user", content: "[audit-pro] inspect the logs" },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: "call_logs",
              type: "function",
              function: { name: "read_logs", arguments: "{}" },
            },
          ],
        },
        { role: "tool", tool_call_id: "call_logs", content: "done" },
      ]),
    })
  );

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.model, "gpt-4.1-mini");
  const userMessage = calls[0].body.messages.find(
    (message: ChatMessage) => message.role === "user"
  );
  assert.equal(userMessage.content, "inspect the logs");
});

test("a tag cannot widen an API key's allowedCombos", async () => {
  await seedFixtures();
  const apiKey = await seedApiKey({ allowedCombos: ["coding-fast"] });
  const calls: FetchCall[] = [];
  installFetchRecorder(calls);

  const response = await handleChat(
    buildRequest({
      authKey: apiKey.key,
      body: chatBody("coding-fast", [{ role: "user", content: "[audit-pro] review the patch" }]),
    })
  );

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.model, "gpt-4o-mini");
  assert.equal(calls[0].body.messages.at(-1).content, "[audit-pro] review the patch");
});

test("an explicit concrete model wins over the tag", async () => {
  await seedFixtures();
  const calls: FetchCall[] = [];
  installFetchRecorder(calls);

  const response = await handleChat(
    buildRequest({
      body: chatBody("openai/gpt-4o-mini", [
        { role: "user", content: "[audit-pro] keep this concrete" },
      ]),
    })
  );

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.model, "gpt-4o-mini");
  assert.equal(calls[0].body.messages.at(-1).content, "[audit-pro] keep this concrete");
});

test("prose in brackets passes through unchanged", async () => {
  await seedFixtures();
  const calls: FetchCall[] = [];
  installFetchRecorder(calls);

  const response = await handleChat(
    buildRequest({
      body: chatBody("combo/coding-fast", [
        { role: "user", content: "[see the docs] how does this work?" },
      ]),
    })
  );

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.model, "gpt-4o-mini");
  assert.equal(calls[0].body.messages.at(-1).content, "[see the docs] how does this work?");
});

test("the default-off flag leaves a tagged combo request untouched", async () => {
  delete process.env.PROMPT_TAG_ROUTING_ENABLED;
  assert.equal(isFeatureFlagEnabled("PROMPT_TAG_ROUTING_ENABLED"), false);
  await seedFixtures();
  const calls: FetchCall[] = [];
  installFetchRecorder(calls);

  const response = await handleChat(
    buildRequest({
      body: chatBody("combo/coding-fast", [
        { role: "user", content: "[audit-pro] review the patch" },
      ]),
    })
  );

  assert.equal(response.status, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.model, "gpt-4o-mini");
  assert.equal(calls[0].body.messages.at(-1).content, "[audit-pro] review the patch");
});
