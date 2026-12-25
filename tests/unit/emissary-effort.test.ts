import assert from "node:assert/strict";
import { after, test } from "node:test";

import { beginTargetAttempt } from "../../open-sse/services/emissary/attempt.ts";
import { applyEmissaryEffort } from "../../open-sse/services/emissary/effort.ts";
import {
  currentEmissaryScope,
  runWithEmissaryScope,
  type EmissaryDecision,
} from "../../open-sse/services/emissary/scope.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { emissaryHost } from "../../src/lib/emissary/host.ts";

after(() => resetDbInstance());

test("no effort leaves the body as it is", () => {
  const body = { reasoning_effort: "high" };
  assert.equal(applyEmissaryEffort(body, null, "openai", "openai"), body);
});

test("chat", () => {
  assert.deepEqual(
    applyEmissaryEffort(
      { reasoning_effort: "high", reasoningEffort: "high", a: 1 },
      "low",
      "openai",
      "openai"
    ),
    { reasoning_effort: "low", a: 1 }
  );
  assert.deepEqual(applyEmissaryEffort({ a: 1 }, "low", null, "openai"), {
    reasoning_effort: "low",
    a: 1,
  });
});

test("chat: the same effort under another name doesn't survive", () => {
  // What the chat handler makes of a client's canonical `effort: "high"`.
  const body = { effort: "high", reasoning_effort: "high", reasoning: { effort: "high" } };
  assert.deepEqual(applyEmissaryEffort(body, "low", "openai", "openai"), {
    reasoning_effort: "low",
    reasoning: { effort: "low" },
  });
  assert.deepEqual(applyEmissaryEffort({ reasoning: { exclude: true } }, "low", "openai", "x"), {
    reasoning_effort: "low",
    reasoning: { exclude: true },
  });
});

test("responses keeps other reasoning fields", () => {
  assert.deepEqual(
    applyEmissaryEffort(
      { reasoning: { effort: "high", summary: "auto" } },
      "low",
      "openai-responses",
      "openai"
    ),
    { reasoning: { effort: "low", summary: "auto" } }
  );
  assert.deepEqual(
    applyEmissaryEffort({ reasoning_effort: "high" }, "low", "openai-responses", "openai"),
    { reasoning: { effort: "low" } }
  );
});

test("messages", () => {
  const body = {
    output_config: { effort: "max", format: { type: "json" } },
    thinking: { type: "enabled", budget_tokens: 9000 },
  };
  assert.deepEqual(applyEmissaryEffort(body, "low", "claude", "claude"), {
    output_config: { effort: "low", format: { type: "json" } },
    thinking: { type: "enabled", budget_tokens: 9000 },
  });
  assert.deepEqual(applyEmissaryEffort(body, "low", "claude", "gemini").thinking, {
    type: "adaptive",
  });
  assert.deepEqual(
    applyEmissaryEffort({ thinking: { type: "disabled" } }, "low", "claude", "gemini").thinking,
    { type: "disabled" }
  );
  assert.deepEqual(applyEmissaryEffort({ a: 1 }, "low", "claude", "gemini"), {
    a: 1,
    output_config: { effort: "low" },
  });
});

test("the client's body is never changed", () => {
  for (const sourceFormat of ["openai", "openai-responses", "claude"]) {
    const body = {
      reasoning_effort: "high",
      reasoning: { effort: "high" },
      output_config: { effort: "high" },
      thinking: { type: "enabled", budget_tokens: 9000 },
    };
    const before = structuredClone(body);
    applyEmissaryEffort(body, "low", sourceFormat, "gemini");
    assert.deepEqual(body, before);
  }
});

const step = (provider: string, model: string) => ({
  modelStr: `${provider}/${model}`,
  provider,
  connectionId: null,
  allowedConnectionIds: null,
});
const PICK = step("openrouter", "google/gemini-3-pro");
const CLAUDE = step("anthropic", "claude-opus-5-5");
const OTHER = step("openai", "gpt-5.5");

/** Runs `run` in a request where Emissary decided for `combo`, with an effort for two models. */
function decided<T>(run: () => Promise<T>, host = emissaryHost): Promise<T> {
  const decision: EmissaryDecision = {
    decisionId: "rd_1",
    reason: "routed",
    comboName: "combo",
    endpoint: { baseUrl: "https://emissary.test", apiKey: "sk-em-test" },
    reportable: true,
    candidates: [],
    labelByModel: new Map(),
    effortByModel: new Map([
      [PICK.modelStr, "low"],
      [CLAUDE.modelStr, "low"],
    ]),
  };
  return runWithEmissaryScope(host, async () => {
    await currentEmissaryScope()!.decideOnce("combo", async () => decision);
    return run();
  });
}

test("a target is dispatched with the body it had unless Emissary set its effort", async () => {
  const body = { reasoning_effort: "high" };
  const outside = await beginTargetAttempt("combo", PICK, body, "openai");
  assert.equal(outside.attempt, null);
  assert.equal(outside.body, body);

  await decided(async () => {
    const otherCombo = await beginTargetAttempt("other", PICK, body, "openai");
    assert.equal(otherCombo.attempt, null);
    assert.equal(otherCombo.body, body);
    const tail = await beginTargetAttempt("combo", OTHER, body, "openai");
    assert.ok(tail.attempt);
    assert.equal(tail.body, body);
    const pick = await beginTargetAttempt("combo", PICK, body, "openai");
    assert.deepEqual(pick.body, { reasoning_effort: "low" });
  });
});

test("the budget stays only for a target in Claude's format", async () => {
  const thinking = { type: "enabled", budget_tokens: 9000 };
  await decided(async () => {
    const claude = await beginTargetAttempt("combo", CLAUDE, { thinking }, "claude");
    assert.deepEqual(claude.body.thinking, thinking);
    const other = await beginTargetAttempt("combo", PICK, { thinking }, "claude");
    assert.deepEqual(other.body.thinking, { type: "adaptive" });
  });
});

test("the target's format is looked up only when a Messages budget depends on it", async () => {
  const lookups: string[] = [];
  const host = {
    ...emissaryHost,
    modelFormats: async (modelStr: string) => {
      lookups.push(modelStr);
      return {};
    },
  };
  const budget = { thinking: { type: "enabled", budget_tokens: 9000 } };
  await decided(async () => {
    for (const [body, sourceFormat] of [
      [{ reasoning_effort: "high" }, "openai"],
      [budget, "openai"],
      [{ reasoning: { effort: "high" } }, "openai-responses"],
      [{ thinking: { type: "adaptive" } }, "claude"],
      [{}, "claude"],
    ] as const) {
      const sent = await beginTargetAttempt("combo", PICK, body, sourceFormat);
      assert.notEqual(sent.body, body, "the effort is applied");
    }
    assert.deepEqual(lookups, []);
    await beginTargetAttempt("combo", PICK, budget, "claude");
    assert.deepEqual(lookups, [PICK.modelStr]);
  }, host);
});

test("an unknown format sends the client's own body and still counts the attempt", async () => {
  const body = { thinking: { type: "enabled", budget_tokens: 9000 } };
  const host = { ...emissaryHost, modelFormats: () => Promise.reject(new Error("no database")) };
  await decided(async () => {
    const { attempt, body: sent } = await beginTargetAttempt("combo", PICK, body, "claude");
    assert.ok(attempt);
    assert.equal(sent, body);
  }, host);
});
