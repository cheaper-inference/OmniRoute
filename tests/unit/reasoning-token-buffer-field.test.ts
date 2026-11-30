/**
 * Output-budget field names: the reasoning buffer must honour the field the
 * caller actually used.
 *
 * OpenAI's chat-completions API renamed `max_tokens` to `max_completion_tokens`
 * (the old name is deprecated but still accepted), and current client SDKs
 * send the new one. Before the fix the buffer read `body.max_tokens` only, so
 * for those callers `OMNIROUTE_REASONING_MIN_BUDGET` was silently inert: a
 * small budget on a thinking model stayed small, reasoning consumed all of it,
 * and validateQuality rejected the zero-content `finish_reason: "length"`
 * response — which the combo then repeated on every remaining account.
 *
 * Unit level. The behavioural check through the real combo dispatcher lives in
 * reasoning-token-buffer-wiring.test.ts.
 *
 * Run: node --import tsx/esm --test tests/unit/reasoning-token-buffer-field.test.ts
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-buffer-field-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { saveModelsDevCapabilities, clearModelsDevCapabilities } =
  await import("../../src/lib/modelsDevSync.ts");
const { readOutputBudget, applyReasoningBufferToBody, REASONING_MIN_BUDGET_ENV } =
  await import("../../open-sse/services/reasoningTokenBuffer.ts");

function capabilityEntry(overrides: Record<string, unknown> = {}) {
  return {
    tool_call: true,
    reasoning: false,
    attachment: false,
    structured_output: true,
    temperature: true,
    modalities_input: JSON.stringify(["text"]),
    modalities_output: JSON.stringify(["text"]),
    knowledge_cutoff: null,
    release_date: null,
    last_updated: null,
    status: null,
    family: null,
    open_weights: false,
    limit_context: 200000,
    limit_input: 200000,
    limit_output: 65536,
    interleaved_field: null,
    ...overrides,
  };
}

test.before(() => {
  saveModelsDevCapabilities({
    zhipu: {
      "glm-5.2": capabilityEntry({ reasoning: true }),
      "glm-5.2-non-thinking": capabilityEntry({ reasoning: false }),
    },
  });
});
test.after(() => {
  delete process.env[REASONING_MIN_BUDGET_ENV];
  clearModelsDevCapabilities();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const THINKING = "zhipu/glm-5.2";
const NON_THINKING = "zhipu/glm-5.2-non-thinking";
const setEnv = (v: string | undefined) => {
  if (v === undefined) delete process.env[REASONING_MIN_BUDGET_ENV];
  else process.env[REASONING_MIN_BUDGET_ENV] = v;
};

// ── readOutputBudget ───────────────────────────────────────────────────────

test("reads the legacy field", () => {
  assert.deepEqual(readOutputBudget({ max_tokens: 512 }), { field: "max_tokens", value: 512 });
});

test("reads the current OpenAI field", () => {
  assert.deepEqual(readOutputBudget({ max_completion_tokens: 4096 }), {
    field: "max_completion_tokens",
    value: 4096,
  });
});

test("when both fields are present the newer one wins (it is what the caller meant)", () => {
  assert.deepEqual(readOutputBudget({ max_tokens: 512, max_completion_tokens: 4096 }), {
    field: "max_completion_tokens",
    value: 4096,
  });
});

test("no budget field → null", () => {
  assert.equal(readOutputBudget({ model: "m", messages: [] }), null);
});

test("non-positive / non-finite / garbage values are not a budget", () => {
  assert.equal(readOutputBudget({ max_tokens: 0 }), null);
  assert.equal(readOutputBudget({ max_tokens: -5 }), null);
  assert.equal(readOutputBudget({ max_completion_tokens: Number.NaN }), null);
  assert.equal(readOutputBudget({ max_tokens: "abc" }), null);
  // numeric strings are accepted exactly like the pre-existing path (toPositiveInteger)
  assert.deepEqual(readOutputBudget({ max_tokens: "512" }), { field: "max_tokens", value: 512 });
});

test("a newer field with an invalid value falls back to a valid legacy field", () => {
  assert.deepEqual(readOutputBudget({ max_tokens: 512, max_completion_tokens: 0 }), {
    field: "max_tokens",
    value: 512,
  });
});

// ── applyReasoningBufferToBody ─────────────────────────────────────────────

test("the floor applies to a max_completion_tokens budget (the bug)", () => {
  setEnv("32768");
  const body = { model: "m", max_completion_tokens: 4096 };
  const result = applyReasoningBufferToBody(body, THINKING);
  assert.equal(result.current, 4096);
  assert.equal(result.buffered, 32768);
  assert.deepEqual(body, { model: "m", max_completion_tokens: 32768 });
});

test("single-field body: the result is written back to the SAME field — the other one is not introduced", () => {
  setEnv("32768");
  const legacy = { max_tokens: 4096 };
  applyReasoningBufferToBody(legacy, THINKING);
  assert.deepEqual(legacy, { max_tokens: 32768 });

  const modern = { max_completion_tokens: 4096 };
  applyReasoningBufferToBody(modern, THINKING);
  assert.deepEqual(modern, { max_completion_tokens: 32768 });
});

test("both fields present: BOTH are raised to the same value (the downstream merge keeps only one of them)", () => {
  setEnv("32768");
  const body = { max_tokens: 4096, max_completion_tokens: 4096 };
  const result = applyReasoningBufferToBody(body, THINKING);
  assert.equal(
    result.field,
    "max_completion_tokens",
    "the newer field is the budget that was read"
  );
  assert.equal(result.buffered, 32768);
  assert.deepEqual(body, { max_tokens: 32768, max_completion_tokens: 32768 });
});

test("both fields present with different values: the newer one is the budget, both are raised", () => {
  setEnv("32768");
  const body = { max_tokens: 900, max_completion_tokens: 4096 };
  applyReasoningBufferToBody(body, THINKING);
  assert.deepEqual(body, { max_tokens: 32768, max_completion_tokens: 32768 });
});

test("no budget field → nothing written", () => {
  setEnv("32768");
  const body = { model: "m" };
  assert.equal(applyReasoningBufferToBody(body, THINKING), null);
  assert.deepEqual(body, { model: "m" });
});

test("env unset → no enlargement, body untouched (the opt-in contract)", () => {
  setEnv(undefined);
  const body = { max_completion_tokens: 4096 };
  const result = applyReasoningBufferToBody(body, THINKING);
  assert.equal(result?.buffered, 4096);
  assert.deepEqual(body, { max_completion_tokens: 4096 });
});

test("disabled → nothing read, nothing written", () => {
  setEnv("32768");
  const body = { max_completion_tokens: 4096 };
  assert.equal(applyReasoningBufferToBody(body, THINKING, { enabled: false }), null);
  assert.deepEqual(body, { max_completion_tokens: 4096 });
});

test("non-thinking model → the buffer leaves the budget alone (upstream returns null)", () => {
  setEnv("32768");
  const body = { max_completion_tokens: 4096 };
  const result = applyReasoningBufferToBody(body, NON_THINKING);
  assert.equal(result?.buffered, 4096);
  assert.deepEqual(body, { max_completion_tokens: 4096 });
  // upstream's resolveReasoningBufferedMaxTokens returns null for non-thinking
  // models BEFORE the over-cap clamp, so an over-cap budget is passed through
  // verbatim here — the same behaviour the previous inline call sites had.
  const over = { max_completion_tokens: 999999 };
  const overResult = applyReasoningBufferToBody(over, NON_THINKING);
  assert.equal(overResult?.buffered, 999999);
  assert.deepEqual(over, { max_completion_tokens: 999999 });
});

test("thinking model: an over-cap budget is clamped to the model output cap on the new field", () => {
  setEnv(undefined);
  const body = { max_completion_tokens: 999999 };
  const result = applyReasoningBufferToBody(body, THINKING);
  assert.equal(result?.buffered, 65536);
  assert.deepEqual(body, { max_completion_tokens: 65536 });
});

test("probe budgets below the trigger stay verbatim on the new field too", () => {
  setEnv("32768");
  const body = { max_completion_tokens: 100 };
  const result = applyReasoningBufferToBody(body, THINKING);
  assert.equal(result?.buffered, 100);
  assert.deepEqual(body, { max_completion_tokens: 100 });
});

test("floor is clamped by the model output cap", () => {
  setEnv("999999");
  const body = { max_completion_tokens: 4096 };
  const result = applyReasoningBufferToBody(body, THINKING);
  assert.equal(result?.buffered, 65536);
});
