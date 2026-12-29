import "../_setup/isolateDataDir.ts";
import assert from "node:assert/strict";
import test from "node:test";

import { OpencodeExecutor } from "../../open-sse/executors/opencode.ts";

// OpenCode Go/Zen MiniMax: Crush v0.105.0 sends thinking {type: "adaptive"} and reasoning_split
// true so the reasoning comes back in reasoning_content and not inline in content.
function opencode(provider: string, model: string, extra: Record<string, unknown>) {
  return new OpencodeExecutor(provider).transformRequest(
    model,
    { model, stream: true, messages: [{ role: "user", content: "hi" }], ...extra },
    true,
    { apiKey: "k" } as never
  ) as Record<string, unknown>;
}

test("opencode-zen minimax-m3 with reasoning requested asks for adaptive thinking and a reasoning split", () => {
  const out = opencode("opencode-zen", "minimax-m3", { reasoning_effort: "high" });
  assert.deepEqual(out.thinking, { type: "adaptive" });
  assert.equal(out.reasoning_split, true);
});

test("opencode-zen minimax-m3 without reasoning, with effort none, or with the client's own fields is not rewritten", () => {
  const plain = opencode("opencode-zen", "minimax-m3", {});
  assert.equal("reasoning_split" in plain, false);
  assert.equal("thinking" in plain, false);
  const none = opencode("opencode-zen", "minimax-m3", { reasoning_effort: "none" });
  assert.equal("reasoning_split" in none, false);
  const own = opencode("opencode-zen", "minimax-m3", {
    reasoning_effort: "low",
    thinking: { type: "enabled", budget_tokens: 2048 },
    reasoning_split: false,
  });
  assert.deepEqual(own.thinking, { type: "enabled", budget_tokens: 2048 });
  assert.equal(own.reasoning_split, false);
});

test("opencode: other models and the Claude-wire minimax-m3 on Go are untouched", () => {
  const other = opencode("opencode-zen", "kimi-k3", { reasoning_effort: "high" });
  assert.equal("reasoning_split" in other, false);
  const goClaudeWire = opencode("opencode-go", "minimax-m3", { reasoning_effort: "high" });
  assert.equal("reasoning_split" in goClaudeWire, false);
});
