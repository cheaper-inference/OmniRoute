// #22776 (#22684): when the target's reasoning transport is "none",
// stripChatReasoningDetails drops every reasoning_details entry: the summary
// details and the id/index stubs go too, not only the plaintext and opaque parts.
// No provider in the registry declares "none" today, so this test registers one
// before the policy module builds its transport map from the registry.

import test from "node:test";
import assert from "node:assert/strict";

const { REGISTRY } = await import("../../open-sse/config/providerRegistry.ts");

const NONE_PROVIDER = "test-none-transport-22776";
REGISTRY[NONE_PROVIDER] = {
  id: NONE_PROVIDER,
  format: "openai",
  executor: "default",
  reasoningTransport: "none",
  models: [],
};

const { applyReasoningInputPolicy, resolveReasoningTransport } =
  await import("../../open-sse/services/reasoningInputPolicy.ts");

type ChatMessage = Record<string, unknown>;

function replayedHistory(reasoningDetails: unknown[], extra: ChatMessage = {}) {
  return {
    messages: [
      { role: "user", content: "What is 2+2?" },
      { role: "assistant", content: "4", ...extra, reasoning_details: reasoningDetails },
      { role: "user", content: "Reply OK" },
    ] as ChatMessage[],
  };
}

test("the registered provider resolves to the none transport", () => {
  assert.equal(resolveReasoningTransport(NONE_PROVIDER), "none");
});

test("a none-transport route drops summary details and id/index stubs next to plaintext reasoning", () => {
  const body = replayedHistory(
    [
      { type: "reasoning.summary", summary: "Added the numbers." },
      { id: "rs_foreign", index: 0 },
      { type: "reasoning.text", text: "foreign provider thinking" },
    ],
    { reasoning_content: "foreign provider thinking" }
  );

  applyReasoningInputPolicy(body, "chat", { provider: NONE_PROVIDER });

  const assistant = body.messages[1];
  assert.equal("reasoning_details" in assistant, false);
  assert.equal("reasoning_content" in assistant, false);
  assert.equal(assistant.content, "4");
});

test("a none-transport route drops the id stub an opaque detail leaves behind", () => {
  const body = replayedHistory([
    { type: "reasoning.encrypted", data: "Q-PaDg", id: "rs_foreign" },
    { type: "reasoning.summary", summary: "Planned the answer." },
    { index: 1 },
  ]);

  applyReasoningInputPolicy(body, "chat", { provider: NONE_PROVIDER });

  const assistant = body.messages[1];
  assert.equal("reasoning_details" in assistant, false);
  assert.equal(assistant.content, "4");
});

test("Copilot, cheaperinference and Perplexity Agent use none for Responses targets only", () => {
  const responses = "openai-responses";
  for (const provider of ["github", "ghe-copilot", "cheaperinference", "perplexity-agent"]) {
    assert.equal(resolveReasoningTransport(provider, false, responses), "none", provider);
    assert.equal(resolveReasoningTransport(provider, true, responses), "opaque", provider);
    assert.equal(resolveReasoningTransport(provider, false, "openai"), "plaintext", provider);
    assert.equal(resolveReasoningTransport(provider), "plaintext", provider);
  }
  // The gateways of these two ask for the reasoning_text item.
  for (const provider of ["opencode-zen", "opencode-go"]) {
    assert.equal(resolveReasoningTransport(provider, false, responses), "plaintext", provider);
  }
});
