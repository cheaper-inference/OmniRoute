import assert from "node:assert/strict";
import { test } from "node:test";

import { normalizeAdvisorToolModels } from "../../open-sse/handlers/chatCore/claudeAdvisorTool.ts";

const type = "advisor_20260301";

test("absent or non-array tool fields stay untouched", () => {
  const absent = {};
  normalizeAdvisorToolModels(absent);
  assert.equal(Object.hasOwn(absent, "tools"), false);
  for (const tools of [null, "advisor", { type, model: "claude-opus-5.5" }]) {
    const body = { tools };
    normalizeAdvisorToolModels(body);
    assert.strictEqual(body.tools, tools);
  }
});

test("only changed advisors are copied from a shared frozen tool list", () => {
  const first = Object.freeze({ type, model: " claude/claude-opus-5.5 ", name: "primary" });
  const last = Object.freeze({ type, model: "claude-sonnet-5.5", name: "secondary" });
  const unchanged = [
    { type, model: "claude-haiku-5-5" },
    { type, model: "other/model-1.2" },
    { type: "function", model: "claude-opus-5.5" },
  ];
  const tools = Object.freeze([first, ...unchanged, last]);
  const body = { tools };
  normalizeAdvisorToolModels(body);
  assert.notStrictEqual(body.tools, tools);
  assert.deepEqual(body.tools[0], { ...first, model: "claude-opus-5-5" });
  assert.deepEqual(body.tools.at(-1), { ...last, model: "claude-sonnet-5-5" });
  unchanged.forEach((entry, index) => assert.strictEqual(body.tools[index + 1], entry));
});

test("malformed tools retain their positions without blocking a later advisor", () => {
  const malformed = [
    null,
    false,
    "tool",
    { type },
    { type, model: 42 },
    { type: 1, model: "claude-opus-5.5" },
  ];
  const body = { tools: [...malformed, { type, model: "claude-opus-5.5" }] };
  normalizeAdvisorToolModels(body);
  malformed.forEach((entry, index) => assert.strictEqual(body.tools[index], entry));
  assert.deepEqual(body.tools.at(-1), { type, model: "claude-opus-5-5" });
});
