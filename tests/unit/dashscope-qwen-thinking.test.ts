import test from "node:test";
import assert from "node:assert/strict";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";

type Rec = Record<string, unknown>;

const PROVIDERS = ["alibaba", "alibaba-cn", "qwen-cloud", "qwen-cloud-token-plan"] as const;
const creds = { apiKey: "synthetic" };

const tool = {
  type: "function",
  function: { name: "read", description: "read a file", parameters: { type: "object" } },
};
const messages = [
  { role: "system", content: "You are terse." },
  { role: "user", content: "hello" },
  { role: "assistant", content: "hi" },
  { role: "user", content: "read a.txt" },
];

function run(provider: string, model: string, extra: Rec = {}, stream = false): Rec {
  return new DefaultExecutor(provider).transformRequest(
    model,
    { model, messages: structuredClone(messages), ...structuredClone(extra) },
    stream,
    creds
  ) as Rec;
}

// ── enable_thinking ─────────────────────────────────────────────────────────────────
for (const provider of PROVIDERS) {
  test(`${provider}: a qwen model asked to reason gets top-level enable_thinking true`, () => {
    for (const extra of [
      { reasoning_effort: "high" },
      { reasoning: { effort: "medium" } },
      { reasoning_effort: "low" },
    ]) {
      assert.equal(
        run(provider, "qwen3.7-plus", extra).enable_thinking,
        true,
        JSON.stringify(extra)
      );
    }
  });
}

test("no reasoning request, or reasoning off, adds no enable_thinking", () => {
  assert.equal("enable_thinking" in run("alibaba", "qwen3.7-plus"), false);
  assert.equal(
    "enable_thinking" in run("alibaba", "qwen3.7-plus", { reasoning_effort: "none" }),
    false
  );
  assert.equal(
    "enable_thinking" in run("alibaba", "qwen3.7-plus", { reasoning: { effort: "none" } }),
    false
  );
});

test("an enable_thinking the client sent is never overwritten", () => {
  const out = run("alibaba", "qwen3.7-plus", { reasoning_effort: "high", enable_thinking: false });
  assert.equal(out.enable_thinking, false);
});

test("tiered qwen families take reasoning_effort alone, without enable_thinking", () => {
  for (const model of ["qwen3.8-max", "qwen4-max"]) {
    const out = run("alibaba", model, { reasoning_effort: "high" });
    assert.equal("enable_thinking" in out, false, model);
    assert.equal(out.reasoning_effort, "high", model);
  }
});

test("a non-qwen model on the same endpoint and another provider are left alone", () => {
  assert.equal("enable_thinking" in run("alibaba", "glm-5.2", { reasoning_effort: "high" }), false);
  assert.equal(
    "enable_thinking" in run("openai", "qwen3.7-plus", { reasoning_effort: "high" }),
    false
  );
});

// ── tool_choice under thinking ──────────────────────────────────────────────────────
test("tool_choice required or an object is dropped while thinking is on", () => {
  for (const tool_choice of ["required", { type: "function", function: { name: "read" } }]) {
    const viaEffort = run("alibaba", "qwen3.7-plus", {
      reasoning_effort: "high",
      tools: [tool],
      tool_choice,
    });
    assert.equal("tool_choice" in viaEffort, false, "reasoning_effort");
    const viaClientFlag = run("qwen-cloud", "qwen3.7-plus", {
      enable_thinking: true,
      tools: [tool],
      tool_choice,
    });
    assert.equal("tool_choice" in viaClientFlag, false, "client enable_thinking");
    assert.equal(viaClientFlag.enable_thinking, true);
  }
});

test("tool_choice stays when thinking is off or the value is compatible", () => {
  assert.equal(
    run("alibaba", "qwen3.7-plus", { tools: [tool], tool_choice: "required" }).tool_choice,
    "required"
  );
  assert.equal(
    run("alibaba", "qwen3.7-plus", { reasoning_effort: "high", tools: [tool], tool_choice: "auto" })
      .tool_choice,
    "auto"
  );
  assert.equal(
    run("alibaba", "qwen3.7-plus", {
      enable_thinking: false,
      tools: [tool],
      tool_choice: "required",
    }).tool_choice,
    "required"
  );
  assert.equal(
    run("openai", "gpt-4.1", { reasoning_effort: "high", tools: [tool], tool_choice: "required" })
      .tool_choice,
    "required"
  );
});
