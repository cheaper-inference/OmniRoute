import test from "node:test";
import assert from "node:assert/strict";

// #21868: the Codex backend refuses a model when the CALLER's Codex client is older than the
// model's minimum version:
//   400 The 'gpt-6-luna' model is not supported when using Codex with a ChatGPT account.
// The account is entitled and a current client serves the same model in the same second, so
// this must never lock the model/account for other callers. It reaches the combo's
// model-scoped-400 branch through `isModelScoped400()`, which is why the carve-out has to be
// explicit.

const { isModelScoped400, isClientVersionModelRefusal } =
  await import("../../open-sse/services/modelAccessDenied.ts");

const CLIENT_VERSION_REFUSAL =
  "The 'gpt-6-luna' model is not supported when using Codex with a ChatGPT account.";

test("the Codex client-version refusal is recognized (and would otherwise match the lock pattern)", () => {
  assert.equal(isClientVersionModelRefusal(CLIENT_VERSION_REFUSAL), true);
  // Documents the trap: without the carve-out this sentence takes the 1h model-scoped lock.
  assert.equal(isModelScoped400(CLIENT_VERSION_REFUSAL), true);
});

test("a genuine model/account refusal is not treated as a client-version refusal", () => {
  const stillModelScoped = [
    "The requested model is not supported",
    "invalid model: gpt-6-luna",
    "This integration does not have access to the model",
  ];
  for (const text of stillModelScoped) {
    assert.equal(isModelScoped400(text), true, text);
    assert.equal(isClientVersionModelRefusal(text), false, text);
  }
});

test("request-shape refusals and empty input never count", () => {
  for (const text of [
    "This model does not support assistant message prefill",
    "",
    null,
    undefined,
  ]) {
    assert.equal(isClientVersionModelRefusal(text), false, String(text));
  }
});

test("the sentence is matched regardless of casing and surrounding wrapper text", () => {
  assert.equal(
    isClientVersionModelRefusal(
      "400 [400]: THE 'gpt-6.2-sol' MODEL IS NOT SUPPORTED WHEN USING CODEX WITH A CHATGPT ACCOUNT."
    ),
    true
  );
});
