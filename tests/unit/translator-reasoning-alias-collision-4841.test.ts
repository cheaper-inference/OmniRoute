import test from "node:test";
import assert from "node:assert/strict";

const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

// Regression for upstream issue 9router#4841: serde-based OpenAI-compatible
// upstreams (z-ai GLM, Moonshot Kimi) declare `reasoning` as an alias of
// `reasoning_content`. A replayed assistant turn carrying BOTH keys is rejected
// with 400 "duplicate field `reasoning_content`". On reasoning-replay targets
// `reasoning_content` is the canonical carrier, so `reasoning` must be dropped.
const historyWith = (assistant: Record<string, unknown>) => ({
  messages: [
    { role: "user", content: "hi" },
    {
      role: "assistant",
      content: "ok",
      tool_calls: [{ id: "c1", type: "function", function: { name: "f", arguments: "{}" } }],
      ...assistant,
    },
    { role: "tool", tool_call_id: "c1", content: "r" },
    { role: "user", content: "say ok" },
  ],
});

const plainHistoryWith = (assistant: Record<string, unknown>) => ({
  messages: [
    { role: "user", content: "hi" },
    { role: "assistant", content: "ok", ...assistant },
    { role: "user", content: "say ok" },
  ],
});

const TARGETS: Array<[string, string]> = [
  ["glm", "glm-4.6-thinking"],
  ["moonshot", "kimi-k2.5"],
  ["moonshot", "kimi-k3"],
];

for (const [provider, model] of TARGETS) {
  test(`${provider}/${model}: assistant turn with both reasoning and reasoning_content forwards only reasoning_content (9router#4841)`, () => {
    const result = translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI,
      model,
      { model, ...historyWith({ reasoning: "dup test", reasoning_content: "dup test" }) },
      true,
      null,
      provider
    );
    const assistant = result.messages.find((m) => m.role === "assistant");
    assert.ok(assistant, "assistant message present");
    assert.equal(assistant.reasoning_content, "dup test");
    assert.equal("reasoning" in assistant, false, "alias `reasoning` must not be forwarded");
  });

  test(`${provider}/${model}: reasoning-only assistant turn is still promoted to reasoning_content (9router#4841)`, () => {
    const result = translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI,
      model,
      { model, ...historyWith({ reasoning: "only reasoning" }) },
      true,
      null,
      provider
    );
    const assistant = result.messages.find((m) => m.role === "assistant");
    assert.ok(assistant, "assistant message present");
    assert.equal(assistant.reasoning_content, "only reasoning");
    assert.equal("reasoning" in assistant, false, "alias `reasoning` must not be forwarded");
  });
}

test("nvidia/moonshotai/kimi-k3.1-pro: plain assistant turn with both reasoning fields forwards only reasoning_content", () => {
  const provider = "nvidia";
  const model = "moonshotai/kimi-k3.1-pro";
  const result = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    model,
    {
      model,
      ...plainHistoryWith({ reasoning: "duplicate text", reasoning_content: "duplicate text" }),
    },
    true,
    null,
    provider
  );
  const assistant = result.messages.find((m) => m.role === "assistant");
  assert.ok(assistant, "assistant message present");
  assert.equal(assistant.reasoning_content, "duplicate text");
  assert.equal("reasoning" in assistant, false, "alias `reasoning` must not be forwarded");
});

test("nvidia/moonshotai/kimi-k3.1-pro: blank reasoning_content promotes the reasoning alias before it is dropped", () => {
  const provider = "nvidia";
  const model = "moonshotai/kimi-k3.1-pro";
  const result = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    model,
    { model, ...plainHistoryWith({ reasoning: "real reasoning", reasoning_content: "   " }) },
    true,
    null,
    provider
  );
  const assistant = result.messages.find((m) => m.role === "assistant");
  assert.ok(assistant, "assistant message present");
  assert.equal(assistant.reasoning_content, "real reasoning");
  assert.equal("reasoning" in assistant, false, "alias `reasoning` must not be forwarded");
});

test("deepinfra/nvidia-nemotron: a plain turn on a non-NVIDIA provider keeps both reasoning fields", () => {
  // Control for the provider gate: several non-NVIDIA providers (kilo-gateway,
  // cline, cloudflare-playground, deepinfra) catalog `nvidia/*` model ids. The
  // NVIDIA serde alias must key on the ROUTED PROVIDER, never the model id, or
  // those routes silently lose a meaningful `reasoning` value.
  const provider = "deepinfra";
  const model = "nvidia/nemotron-3-super-120b-a12b";
  const result = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    model,
    {
      model,
      ...plainHistoryWith({ reasoning: "kept alias", reasoning_content: "kept content" }),
    },
    true,
    null,
    provider
  );
  const assistant = result.messages.find((m) => m.role === "assistant");
  assert.ok(assistant, "assistant message present");
  assert.equal(assistant.reasoning_content, "kept content");
  assert.equal(assistant.reasoning, "kept alias");
});

test("deepseek/deepseek-v4.1-flash: a plain assistant turn keeps both reasoning fields", () => {
  const provider = "deepseek";
  const model = "deepseek-v4.1-flash";
  const result = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    model,
    {
      model,
      ...plainHistoryWith({ reasoning: "kept alias", reasoning_content: "kept content" }),
    },
    true,
    null,
    provider
  );
  const assistant = result.messages.find((m) => m.role === "assistant");
  assert.ok(assistant, "assistant message present");
  assert.equal(assistant.reasoning_content, "kept content");
  assert.equal(assistant.reasoning, "kept alias");
});
