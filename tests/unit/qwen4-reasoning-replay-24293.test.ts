/**
 * Issue #24293 — Qwen4-35B-A3B multi-turn tool calls must keep real
 * reasoning_content instead of stripping it as an OpenAI-incompatible echo.
 *
 * Qwen4's preserve_thinking default is on, and hosts such as NVIDIA and
 * Inferway accept the echoed field, so client/translated reasoning must
 * survive translation and OmniRoute's captured reasoning must replay on
 * follow-up tool turns. The -nothink variants stay excluded, and non-strict
 * Qwen4 hosts never receive synthetic placeholders.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-qwen4-reasoning-"));
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "qwen4-reasoning-test-secret";

const {
  cacheReasoning,
  cacheReasoningFromAssistantMessage,
  clearReasoningCacheAll,
  requiresReasoningReplay,
} = await import("../../open-sse/services/reasoningCache.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { requiresReasoningContentPresence } =
  await import("../../open-sse/utils/reasoningPlaceholder.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  clearReasoningCacheAll();
  resetDbInstance();
});

const QWEN4_CASES = [
  { provider: "nvidia", model: "qwen/qwen4-35b-a3b" },
  { provider: "inferway", model: "qwen/qwen4-35b-a3b-uncensored" },
  { provider: "lunomi", model: "qwen4-35b-a3b-uncensored" },
];

function openAIToolHistory(callId: string, reasoningContent?: string) {
  const assistant: Record<string, unknown> = {
    role: "assistant",
    content: null,
    tool_calls: [
      { id: callId, type: "function", function: { name: "read_file", arguments: "{}" } },
    ],
  };
  if (reasoningContent !== undefined) assistant.reasoning_content = reasoningContent;
  return {
    messages: [
      { role: "user", content: "use a tool" },
      assistant,
      { role: "tool", tool_call_id: callId, content: "tool result" },
    ],
  };
}

function findAssistant(translated: { messages?: Record<string, unknown>[] }) {
  const assistant = translated.messages?.find((message) => message.role === "assistant");
  assert.ok(assistant, "assistant message present");
  return assistant;
}

function claudeToolHistory(callId: string, thinkingEnabled = false) {
  const body: Record<string, unknown> = {
    messages: [
      { role: "user", content: "use a tool" },
      {
        role: "assistant",
        content: [{ type: "tool_use", id: callId, name: "read_file", input: {} }],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: callId, content: "tool result" }],
      },
    ],
  };
  if (thinkingEnabled) body.thinking = { type: "enabled", budget_tokens: 1024 };
  return body;
}

function assistantThinkingBlocks(translated: { messages?: Record<string, unknown>[] }) {
  const assistant = findAssistant(translated);
  const content = Array.isArray(assistant.content) ? assistant.content : [];
  return content.filter(
    (block) =>
      block &&
      typeof block === "object" &&
      ((block as Record<string, unknown>).type === "thinking" ||
        (block as Record<string, unknown>).type === "redacted_thinking")
  ) as Record<string, unknown>[];
}

test("#24293 qwen4 models require reasoning replay while nothink variants stay excluded", () => {
  for (const { provider, model } of QWEN4_CASES) {
    assert.equal(requiresReasoningReplay({ provider, model }), true, `${provider}/${model}`);
    assert.equal(
      requiresReasoningReplay({ provider, model, allowLegacyFallback: false }),
      false,
      `${provider}/${model} is opportunistic preservation, not a strict placeholder contract`
    );
  }

  for (const model of [
    "qwen4-35b-a3b-uncensored-nothink",
    "qwen/qwen4-35b-a3b-uncensored-nothink",
    "lunomi/qwen4-35b-a3b-uncensored-nothink",
    "qwen/qwen4-35b-a3b-nothink",
    "qwen4-thinking-nothink",
    "lunomi/qwen4-thinking-nothink",
  ]) {
    assert.equal(requiresReasoningReplay({ provider: "lunomi", model }), false, model);
  }

  // The Qwen4 family id must end at a model-id boundary, not match a larger number.
  for (const model of ["qwen4", "qwen4-max", "qwen/qwen4-max", "nvidia/qwen/qwen4-35b-a3b"]) {
    assert.equal(requiresReasoningReplay({ provider: "unknown-provider", model }), true, model);
  }
  assert.equal(
    requiresReasoningReplay({ provider: "unknown-provider", model: "qwen40-preview" }),
    false
  );

  // Existing qwen thinking models still match (nothink-aware think pattern).
  for (const model of ["qwen3-thinking-235b", "qwen3-235b-a22b-thinking-2507"]) {
    assert.equal(requiresReasoningReplay({ provider: "unknown-provider", model }), true, model);
  }
});

test("#24293 non-strict qwen4 hosts never require the placeholder", () => {
  for (const { provider, model } of QWEN4_CASES) {
    assert.equal(requiresReasoningContentPresence(provider, model), false, `${provider}/${model}`);
  }
});

test("#24293 real reasoning_content survives OpenAI-format tool history translation", () => {
  for (const { provider, model } of QWEN4_CASES) {
    const translated = translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI,
      model,
      openAIToolHistory("call_qwen4_real", "REAL-QWEN4-REASONING"),
      false,
      null,
      provider
    );
    assert.equal(
      findAssistant(translated).reasoning_content,
      "REAL-QWEN4-REASONING",
      `${provider}/${model}`
    );
  }
});

test("#24293 translated Claude thinking survives for qwen4 tool follow-up", () => {
  for (const { provider, model } of QWEN4_CASES) {
    const translated = translateRequest(
      FORMATS.CLAUDE,
      FORMATS.OPENAI,
      model,
      {
        messages: [
          { role: "user", content: "use a tool" },
          {
            role: "assistant",
            content: [
              { type: "thinking", thinking: "CLAUDE-QWEN4-THINKING", signature: "sig" },
              { type: "tool_use", id: "toolu_qwen4", name: "read_file", input: {} },
            ],
          },
          {
            role: "user",
            content: [{ type: "tool_result", tool_use_id: "toolu_qwen4", content: "tool result" }],
          },
        ],
      },
      false,
      null,
      provider
    );
    assert.equal(
      findAssistant(translated).reasoning_content,
      "CLAUDE-QWEN4-THINKING",
      `${provider}/${model}`
    );
  }
});

test("#24293 cached qwen4 reasoning replays on a tool follow-up", () => {
  for (const { provider, model } of QWEN4_CASES) {
    clearReasoningCacheAll();
    const callId = `call_qwen4_replay_${provider}`;
    cacheReasoning(callId, provider, model, "CAPTURED-QWEN4-REASONING");

    const translated = translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI,
      model,
      openAIToolHistory(callId),
      false,
      null,
      provider
    );
    assert.equal(
      findAssistant(translated).reasoning_content,
      "CAPTURED-QWEN4-REASONING",
      `${provider}/${model}`
    );
  }
});

test("#24293 captured qwen4 reasoning is written under a tool_call id for replay", () => {
  clearReasoningCacheAll();
  const captured = cacheReasoningFromAssistantMessage(
    {
      role: "assistant",
      reasoning_content: "QWEN4-CAPTURED-TURN",
      tool_calls: [{ id: "call_qwen4_capture", type: "function" }],
    },
    "nvidia",
    "qwen/qwen4-35b-a3b"
  );
  assert.equal(captured, 1);

  const translated = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    "qwen/qwen4-35b-a3b",
    openAIToolHistory("call_qwen4_capture"),
    false,
    null,
    "nvidia"
  );
  assert.equal(findAssistant(translated).reasoning_content, "QWEN4-CAPTURED-TURN");
});

test("#24293 Claude-target qwen4 cache miss adds no synthetic thinking block", () => {
  for (const thinkingEnabled of [false, true]) {
    for (const { provider, model } of QWEN4_CASES) {
      clearReasoningCacheAll();
      const translated = translateRequest(
        FORMATS.CLAUDE,
        FORMATS.CLAUDE,
        model,
        claudeToolHistory(`toolu_qwen4_claude_miss_${provider}`, thinkingEnabled),
        false,
        null,
        provider
      );
      assert.equal(
        assistantThinkingBlocks(translated).length,
        0,
        `${provider}/${model} (thinkingEnabled=${thinkingEnabled}) must not get synthetic thinking`
      );
    }
  }
});

test("#24293 Claude-target qwen4 replays cached reasoning as a thinking block", () => {
  for (const thinkingEnabled of [false, true]) {
    for (const { provider, model } of QWEN4_CASES) {
      clearReasoningCacheAll();
      const callId = `toolu_qwen4_claude_replay_${provider}_${thinkingEnabled}`;
      cacheReasoning(callId, provider, model, "CLAUDE-CACHED-QWEN4-REASONING");
      const translated = translateRequest(
        FORMATS.CLAUDE,
        FORMATS.CLAUDE,
        model,
        claudeToolHistory(callId, thinkingEnabled),
        false,
        null,
        provider
      );
      const thinking = assistantThinkingBlocks(translated);
      assert.equal(
        thinking.some((block) => block.thinking === "CLAUDE-CACHED-QWEN4-REASONING"),
        true,
        `${provider}/${model} (thinkingEnabled=${thinkingEnabled}) must replay cached reasoning`
      );
    }
  }
});

test("#24293 Claude-target qwen4 empty client thinking block stays non-synthetic on a cache miss", () => {
  for (const { provider, model } of QWEN4_CASES) {
    clearReasoningCacheAll();
    const callId = `toolu_qwen4_claude_empty_${provider}`;
    const body = claudeToolHistory(callId);
    const assistant = (body.messages as Array<Record<string, unknown>>)[1];
    assistant.content = [{ type: "thinking", thinking: "" }, ...(assistant.content as unknown[])];
    const translated = translateRequest(
      FORMATS.CLAUDE,
      FORMATS.CLAUDE,
      model,
      body,
      false,
      null,
      provider
    );
    const thinking = assistantThinkingBlocks(translated);
    assert.equal(thinking.length, 1, `${provider}/${model} must keep the client block`);
    assert.equal(
      thinking[0].thinking,
      "",
      `${provider}/${model} must not replace empty client thinking with a placeholder`
    );
  }
});

test("#24293 Claude-target qwen4 empty client thinking block replays cached reasoning", () => {
  for (const { provider, model } of QWEN4_CASES) {
    clearReasoningCacheAll();
    const callId = `toolu_qwen4_claude_empty_replay_${provider}`;
    cacheReasoning(callId, provider, model, "EMPTY-BLOCK-CACHED-QWEN4");
    const body = claudeToolHistory(callId);
    const assistant = (body.messages as Array<Record<string, unknown>>)[1];
    assistant.content = [{ type: "thinking", thinking: "" }, ...(assistant.content as unknown[])];
    const translated = translateRequest(
      FORMATS.CLAUDE,
      FORMATS.CLAUDE,
      model,
      body,
      false,
      null,
      provider
    );
    const thinking = assistantThinkingBlocks(translated);
    assert.equal(thinking.length, 1);
    assert.equal(
      thinking[0].thinking,
      "EMPTY-BLOCK-CACHED-QWEN4",
      `${provider}/${model} must fill the empty block with cached reasoning`
    );
  }
});

test("#24293 qwen4 cache miss leaves reasoning_content absent (no synthetic placeholder)", () => {
  clearReasoningCacheAll();
  for (const { provider, model } of QWEN4_CASES) {
    const translated = translateRequest(
      FORMATS.OPENAI,
      FORMATS.OPENAI,
      model,
      openAIToolHistory(`call_qwen4_miss_${provider}`),
      false,
      null,
      provider
    );
    const assistant = findAssistant(translated);
    assert.equal(
      Object.hasOwn(assistant, "reasoning_content"),
      false,
      `${provider}/${model} must not receive a synthetic reasoning_content`
    );
  }
});

test("#24293 nothink qwen4 translation still drops client reasoning_content", () => {
  const translated = translateRequest(
    FORMATS.OPENAI,
    FORMATS.OPENAI,
    "qwen4-35b-a3b-uncensored-nothink",
    openAIToolHistory("call_qwen4_nothink", "SHOULD-BE-STRIPPED"),
    false,
    null,
    "lunomi"
  );
  assert.equal(findAssistant(translated).reasoning_content, undefined);
});

test("#24293 qwen4 executors do not inject synthetic reasoning placeholders", () => {
  for (const { provider, model } of QWEN4_CASES) {
    const output = new DefaultExecutor(provider).transformRequest(
      model,
      {
        model,
        messages: [
          { role: "user", content: "hi" },
          { role: "assistant", content: "answer" },
          { role: "user", content: "continue" },
        ],
        stream: false,
      },
      false,
      { apiKey: "k" }
    ) as { messages?: Record<string, unknown>[] };
    assert.ok(Array.isArray(output.messages), `${provider}/${model} output keeps messages`);
    for (const message of output.messages) {
      assert.equal(
        Object.hasOwn(message, "reasoning_content"),
        false,
        `${provider}/${model} must not inject a placeholder`
      );
    }
  }
});
