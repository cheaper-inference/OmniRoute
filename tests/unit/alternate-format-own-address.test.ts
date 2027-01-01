import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

// A connection can carry its own address and an alternate API protocol. The body and the auth
// header follow the protocol, so the address has to follow it too.

const harness = await createChatPipelineHarness("alternate-format-own-address");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");

test.after(() => harness.cleanup());

const urlOf = (provider: string, targetFormat: string, baseUrl?: string) =>
  new DefaultExecutor(provider).buildUrl("model-1", false, 0, {
    apiKey: "unit-test",
    providerSpecificData: { targetFormat, baseUrl },
  });

const GATEWAY = "https://gateway.example.com";

for (const [provider, format, saved, expected] of [
  // Another server: the endpoint of the protocol, next to where its chat endpoint is.
  ["bf16", "claude", `${GATEWAY}/v1`, `${GATEWAY}/v1/messages`],
  ["bf16", "claude", `${GATEWAY}/v1/`, `${GATEWAY}/v1/messages`],
  ["bf16", "claude", GATEWAY, `${GATEWAY}/v1/messages`],
  ["bf16", "claude", `${GATEWAY}/v1/chat/completions`, `${GATEWAY}/v1/messages`],
  ["bf16", "openai-responses", `${GATEWAY}/v1`, `${GATEWAY}/v1/responses`],
  ["dothoosh", "openai", `${GATEWAY}/v1`, `${GATEWAY}/v1/chat/completions`],
  ["dothoosh", "openai", `${GATEWAY}/v1/chat`, `${GATEWAY}/v1/chat`],
  ["deepseek", "claude", `${GATEWAY}/v1`, `${GATEWAY}/v1/messages`],
  ["xiaomi-mimo", "claude", `${GATEWAY}/anthropic`, `${GATEWAY}/anthropic/v1/messages`],
  ["hcnsec", "gemini", `${GATEWAY}/v1`, `${GATEWAY}/v1beta/models/model-1:generateContent`],
  ["hcnsec", "gemini", `${GATEWAY}/v1beta`, `${GATEWAY}/v1beta/models/model-1:generateContent`],

  // The saved address is already the endpoint of the protocol.
  ["bf16", "claude", `${GATEWAY}/llm/messages`, `${GATEWAY}/llm/messages`],
  ["bf16", "openai-responses", `${GATEWAY}/llm/responses`, `${GATEWAY}/llm/responses`],

  // The provider's own site: the path the registry gives for the protocol, on the saved host.
  [
    "xiaomi-mimo",
    "claude",
    "https://api.xiaomimimo.com/v1",
    "https://api.xiaomimimo.com/anthropic/v1/messages",
  ],
  [
    "deepseek",
    "claude",
    "https://api.deepseek.com/v1",
    "https://api.deepseek.com/anthropic/v1/messages",
  ],
  [
    "hcnsec",
    "gemini",
    "https://api.hcnsec.cn/v1",
    "https://api.hcnsec.cn/v1beta/models/model-1:generateContent",
  ],

  // These two never use a saved address, so the protocol goes to the provider's endpoint for it.
  ["agentrouter", "openai", `${GATEWAY}/v1`, "https://agentrouter.org/v1/chat/completions"],
  ["tabitoken", "openai", `${GATEWAY}/v1`, "https://tabitoken.com/v1/chat/completions"],

  // A blank address is no address.
  ["bf16", "claude", "  ", "https://api.bf16.ai/v1/messages"],
] as const) {
  test(`${provider} over ${format} with the saved address "${saved}"`, () => {
    assert.equal(urlOf(provider, format, saved), expected);
  });
}

test("a saved Xiaomi Token Plan regional address follows the region selector", () => {
  const url = new DefaultExecutor("xiaomi-mimo-token-plan").buildUrl("model-1", false, 0, {
    apiKey: "unit-test",
    providerSpecificData: {
      targetFormat: "claude",
      region: "ams",
      baseUrl: "https://token-plan-sgp.xiaomimimo.com/v1",
    },
  });
  assert.equal(url, "https://token-plan-ams.xiaomimimo.com/anthropic/v1/messages");
});

test("without an alternate protocol, a saved address keeps its chat endpoint", () => {
  assert.equal(urlOf("bf16", "", `${GATEWAY}/v1`), `${GATEWAY}/v1/chat/completions`);
  assert.equal(urlOf("bf16", "unknown", `${GATEWAY}/v1`), `${GATEWAY}/v1/chat/completions`);
});

test("Xiaomi MiMo over Anthropic, with the address the form fills in, reaches the Messages endpoint", async () => {
  await harness.resetStorage();
  await harness.seedConnection("xiaomi-mimo", {
    apiKey: "mimo-credential",
    providerSpecificData: { baseUrl: "https://api.xiaomimimo.com/v1", targetFormat: "claude" },
  });
  const calls: { url: string; key: string | undefined; hasMaxTokens: boolean }[] = [];
  globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
    calls.push({
      url: String(url),
      key: harness.toPlainHeaders(init?.headers)["x-api-key"],
      hasMaxTokens: "max_tokens" in JSON.parse(String(init?.body)),
    });
    return harness.buildClaudeResponse("OK", "mimo-v2.5-pro");
  }) as typeof fetch;

  const response = await harness.handleChat(
    harness.buildRequest({
      body: {
        model: "xiaomi-mimo/mimo-v2.5-pro",
        messages: [{ role: "user", content: "Reply with OK only." }],
        stream: false,
      },
    })
  );

  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(calls, [
    {
      url: "https://api.xiaomimimo.com/anthropic/v1/messages",
      key: "mimo-credential",
      hasMaxTokens: true,
    },
  ]);
});
