import assert from "node:assert/strict";
import { after, test } from "node:test";

import { buildClaudePassthroughBody } from "../../open-sse/handlers/chatCore/claudePassthroughBody.ts";
import {
  prepareClaudeRequest,
  type ClaudeRequestBody,
} from "../../open-sse/translator/helpers/claudeHelper.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { mergeModelCompatOverride } from "../../src/lib/db/models/compat.ts";

after(() => resetDbInstance());

const TOOL_USE = { type: "tool_use", id: "toolu_test", name: "Read", input: {} };
const TOOL_RESULT = { type: "tool_result", tool_use_id: TOOL_USE.id, content: "ok" };
const SIGNED_THINKING = [
  { type: "thinking", thinking: "first prior thought", signature: "CAISBAoCCAE=" },
  { type: "thinking", thinking: "second prior thought", signature: "CAQSBAoCCAI=" },
  { type: "redacted_thinking", data: "opaque-prior-thought" },
];

function toolLoop(): ClaudeRequestBody {
  return {
    model: "claude-sonnet-5-5",
    thinking: { type: "enabled", budget_tokens: 1024 },
    messages: structuredClone([
      {
        role: "user",
        content: [{ type: "text", text: "Read the file", cache_control: { type: "ephemeral" } }],
      },
      { role: "assistant", content: [...SIGNED_THINKING, TOOL_USE] },
      { role: "user", content: [TOOL_RESULT] },
    ]),
  };
}

function passthrough(body: ClaudeRequestBody, provider: string, model: string): ClaudeRequestBody {
  return buildClaudePassthroughBody({
    body,
    provider,
    clientHeaders: null,
    isClaudeCodeSemanticPassthrough: false,
    effectiveModel: model,
    targetFormat: "claude",
    preserveCacheControl: true,
    normalizeClaudeUpstreamMessages: () => {},
    applyReasoningRuleDirective: (input) => input,
  });
}

const builders = {
  passthrough,
  prepared: (body: ClaudeRequestBody, provider: string, model: string) =>
    prepareClaudeRequest(body, provider, true, model),
};

for (const [path, build] of Object.entries(builders)) {
  test(`${path}: preserves current signatures on native and compatible Claude targets`, () => {
    for (const [provider, model] of [
      ["claude", "claude-sonnet-5-5"],
      ["anthropic-compatible-test", "anthropic/claude-sonnet-5-5"],
      ["anthropic-compatible-test", "us.anthropic.claude-sonnet-5-5"],
    ]) {
      const out = build(toolLoop(), provider, model);
      assert.deepEqual(out.messages?.[1]?.content, [...SIGNED_THINKING, TOOL_USE]);
      assert.equal(out.thinking?.type, "enabled");
    }
  });

  test(`${path}: drops Claude blocks for a non-Claude model on a compatible node`, () => {
    const input = toolLoop();
    const out = build(input, "anthropic-compatible-test", "claude-gw/glm-5.3");

    assert.deepEqual(out.messages?.[1]?.content, [TOOL_USE]);
    assert.deepEqual(out.messages?.[2]?.content, [TOOL_RESULT]);
    assert.equal(out.thinking, undefined);
  });

  test(`${path}: preserves an explicit replay declaration for a model alias`, () => {
    const provider = `anthropic-compatible-${path}-replay-override`;
    const model = "custom-sonnet-alias";
    mergeModelCompatOverride(provider, model, { thinkingReplay: "redacted" });

    const out = build(toolLoop(), provider, model);
    assert.deepEqual(out.messages?.[1]?.content, [...SIGNED_THINKING, TOOL_USE]);
    assert.equal(out.thinking?.type, "enabled");
  });
}
