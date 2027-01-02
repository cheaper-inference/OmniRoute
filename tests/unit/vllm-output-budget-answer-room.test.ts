// A compatible node with little room left: the answer keeps its share and the change is visible.
import test from "node:test";
import assert from "node:assert/strict";
import { fitNodeOutputBudget } from "../../open-sse/handlers/chatCore/nodeOutputBudget.ts";
import {
  enforceFinalOutputTokenBudget,
  requiredOutputHeadroom,
} from "../../open-sse/handlers/chatCore/finalOutputBudget.ts";

const NODE = "anthropic-compatible-test-node";
const messages = [{ role: "user", content: "hi" }];

function gate(room: number, body: Record<string, unknown>, sourceFormat = "openai") {
  return enforceFinalOutputTokenBudget({
    body: { messages, ...body },
    finalEstimatedInputTokens: 1000,
    finalContextLimit: 1000 + room,
    contextWindowChecksDisabled: false,
    modelOutputCap: null,
    effectiveInputCap: null,
    provider: NODE,
    effectiveModel: "local-model",
    sourceFormat,
    targetFormat: "claude",
  }).ok;
}

function fit(
  room: number,
  maxTokens: number,
  budget?: number,
  extra: Record<string, unknown> = {}
) {
  const lines: string[] = [];
  const thinking = budget ? { thinking: { type: "enabled", budget_tokens: budget } } : {};
  const body: Record<string, unknown> = { messages, max_tokens: maxTokens, ...thinking, ...extra };
  const log = { info: (...args: unknown[]) => void lines.push(args.join(" ")) };
  const fitted = fitNodeOutputBudget(body, NODE, "claude", room, log);
  const kept = fitted.thinking as { budget_tokens: number } | undefined;
  return { fitted, max: fitted.max_tokens, budget: kept?.budget_tokens, lines };
}

test("without a client limit, less than 1024 tokens of room is an overflow", () => {
  assert.equal(gate(1023, {}), false);
  assert.equal(gate(1024, {}), true);
});

test("a client limit still goes through with little room", () => {
  assert.equal(gate(100, { max_tokens: 50 }), true);
  assert.equal(gate(100, { max_tokens: 50 }, "claude"), true);
});

test("compaction keeps a third of the window for the answer, up to the default", () => {
  const headroom = (window: number, body: Record<string, unknown> = {}, source = "openai") =>
    requiredOutputHeadroom({ messages, ...body }, source, "claude", "local-model", NODE, window);
  assert.equal(headroom(200_000), 64_000);
  assert.equal(headroom(32_768), 10_922);
  assert.equal(headroom(2000), 1024);
  assert.equal(headroom(200_000, { max_tokens: 50 }), 0);
  assert.equal(headroom(200_000, {}, "claude"), 0);
});

test("the answer keeps the tokens the client asked for beside the thinking budget", () => {
  // The translator adds the budget on top of the 2000 tokens asked for.
  const { max, budget } = fit(8180, 133_072, 131_072);
  assert.deepEqual([max, budget], [8180, 6180]);
});

test("the answer gets half of the room when it cannot have all it asked for", () => {
  assert.equal(fit(8180, 163_072, 131_072).budget, 4090);
  // The gate already lowered max_tokens below the budget: the share asked for is unknown.
  assert.equal(fit(8180, 8180, 16_000).budget, 4090);
  assert.equal(fit(2048, 2048, 16_000).budget, 1024);
});

test("thinking that does not fit goes away with the edits that need it", () => {
  const keep = { type: "clear_tool_uses_20250919" };
  const edits = [{ type: "clear_thinking_20251015", keep: "all" }, keep];
  const { fitted, budget } = fit(2047, 2047, 16_000, { context_management: { edits } });
  assert.equal(budget, undefined);
  assert.deepEqual(fitted.context_management, { edits: [keep] });
  assert.equal(edits.length, 2);
});

test("a lowered limit leaves a log line, and a body that fits leaves none", () => {
  assert.match(fit(8180, 133_072, 131_072).lines.join(), /133072 -> 8180.*131072 -> 6180/);
  assert.match(fit(2047, 2047, 16_000).lines.join(), /thinking budget 16000 -> off/);
  assert.match(fit(8180, 64_000).lines.join(), /64000 -> 8180/);
  assert.deepEqual(fit(8180, 6000, 4000).lines, []);
  // The gate already lowered max_tokens to the room, and said so.
  assert.deepEqual(fit(8180, 8180).lines, []);
  assert.deepEqual(fit(8180, 8180, 2000).lines, []);
  assert.doesNotMatch(fit(8180, 8180, 16_000).lines.join(), /max_tokens/);
});
