import assert from "node:assert/strict";
import test from "node:test";

import { isReasoningContinuationIncompatible } from "../../open-sse/handlers/chatCore/reasoningInputGate.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

function continuation() {
  return {
    body: {
      input: [
        { type: "reasoning", id: "rs_example", encrypted_content: "opaque" },
        { type: "message", role: "user", content: [{ type: "input_text", text: "continue" }] },
      ],
    },
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    provider: "openai-compatible-example",
    credentials: null,
    reasoningTransportFallback: "skip",
    isCombo: false,
    comboStepId: null,
    comboExecutionKey: null,
    headers: { "x-omniroute-reasoning-fallback": "drop" },
  };
}

test("either combo identifier preserves incompatible reasoning for the next target", () => {
  for (const marker of [{ comboStepId: "step" }, { comboExecutionKey: "execution" }]) {
    const request = { ...continuation(), ...marker };
    const original = structuredClone(request.body);
    assert.equal(isReasoningContinuationIncompatible(request), true);
    assert.deepEqual(request.body, original);
  }
});

test("a single target drops incompatible reasoning and keeps the user message", () => {
  const request = continuation();
  const message = structuredClone(request.body.input[1]);
  assert.equal(isReasoningContinuationIncompatible(request), false);
  assert.deepEqual(request.body.input, [message]);
});

test("the reasoning gate leaves other input formats untouched", () => {
  const request = { ...continuation(), sourceFormat: FORMATS.CLAUDE, isCombo: true };
  const original = structuredClone(request.body);
  assert.equal(isReasoningContinuationIncompatible(request), false);
  assert.deepEqual(request.body, original);
});
