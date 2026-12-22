// Regression coverage for the identical-request-shape-error circuit breaker
// (combo.ts / comboPredicates.ts): a corrupted conversation history that one
// provider's protocol validation rejects with a 4xx "kind: model" error is
// certain to be rejected identically by every remaining fallback target,
// since the malformed payload itself — not the provider — is at fault.
// Without this breaker, production observed a single malformed request
// burning through all MAX_GLOBAL_ATTEMPTS (30) targets identically, taking
// 13+ minutes before the combo happened to reach a lenient-enough fallback
// or gave up.
import { test } from "node:test";
import assert from "node:assert/strict";

const { hasIdenticalModelErrorStreak, IDENTICAL_MODEL_ERROR_STREAK } =
  await import("../../open-sse/services/combo/comboPredicates.ts");

function entry(
  overrides: Partial<{ status: number; error: string; kind: string; code: string }> = {}
) {
  return {
    model: "gemini/gemini-3.1-flash-lite",
    status: 400,
    error:
      "[400]: Please ensure that function call turn comes immediately after a user turn or after a function response turn.",
    kind: "model",
    ...overrides,
  } as never;
}

test("false when fewer than the streak threshold have been attempted", () => {
  assert.equal(hasIdenticalModelErrorStreak([]), false);
  assert.equal(hasIdenticalModelErrorStreak([entry()]), false);
  assert.equal(
    hasIdenticalModelErrorStreak(
      Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK - 1 }, () => entry())
    ),
    false
  );
});

test("true once the last IDENTICAL_MODEL_ERROR_STREAK targets share status+error+kind", () => {
  const errors = Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK }, () => entry());
  assert.equal(hasIdenticalModelErrorStreak(errors), true);
});

test("stays true once the streak is reached even with more matching entries after it", () => {
  const errors = Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK + 2 }, () => entry());
  assert.equal(hasIdenticalModelErrorStreak(errors), true);
});

test("a selected transport's unsupported media response does not stop other candidates", () => {
  const errors = Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK }, () =>
    entry({ code: "unsupported_media_input", error: "This target requires inline image data" })
  );
  assert.equal(hasIdenticalModelErrorStreak(errors), false);
});

test("false when the tail is not all the same kind (a transient provider failure mixed in)", () => {
  const errors = [
    entry(),
    entry({ kind: "provider", status: 503, error: "[503]: upstream unavailable" }),
    entry(),
  ];
  assert.equal(hasIdenticalModelErrorStreak(errors), false);
});

test("false when the tail is not kind 'model' at all (e.g. every target rate-limited)", () => {
  const errors = Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK }, () =>
    entry({ kind: "rate_limit", status: 429, error: "[429]: Provider returned error" })
  );
  assert.equal(hasIdenticalModelErrorStreak(errors), false);
});

test("false when the same status/kind repeats but with a genuinely different error message", () => {
  const errors = [
    entry({ error: "[400]: missing required field 'model'" }),
    entry({ error: "[400]: unknown tool 'foo'" }),
    entry({
      error:
        "[400]: Please ensure that function call turn comes immediately after a user turn or after a function response turn.",
    }),
  ];
  assert.equal(hasIdenticalModelErrorStreak(errors), false);
});

test("true even when an earlier, unrelated failure precedes the matching streak", () => {
  const errors = [
    entry({ kind: "auth", status: 401, error: "[401]: invalid api key" }),
    ...Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK }, () => entry()),
  ];
  assert.equal(hasIdenticalModelErrorStreak(errors), true);
});

test("a custom streak length is honored", () => {
  const errors = Array.from({ length: 2 }, () => entry());
  assert.equal(hasIdenticalModelErrorStreak(errors, 2), true);
  assert.equal(hasIdenticalModelErrorStreak(errors, 3), false);
});

// #23767: one model can return the same 400 from every connection ("model
// unavailable for your key", "unknown model"). That says nothing about the
// request, so other models and providers in the combo can still serve it.
for (const error of [
  "[400]: model unavailable for this account",
  "[400]: unknown model 'gpt-9-turbo'",
  "[400]: The model `vendor/retired-model` does not exist or you do not have access to it.",
  "[400]: model not found",
]) {
  test(`#23767 a model-scoped 400 streak does not stop the combo: ${error}`, () => {
    const errors = Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK }, () => entry({ error }));
    assert.equal(hasIdenticalModelErrorStreak(errors), false);
  });
}

// Common request-shape rejections must stay outside isModelScoped400(), or the
// guard would stop protecting against a malformed request burning every target.
for (const error of [
  '[400]: messages: roles must alternate between "user" and "assistant"',
  "[400]: prompt is too long: 210000 tokens > 200000 maximum",
  "[400]: tools.0.custom.input_schema: JSON schema is invalid",
  "[400]: * GenerateContentRequest.contents[1].role: Please use a valid role: user, model.",
  // These name the model, but the request carries a parameter the target rejects.
  "[400]: Unsupported parameter: 'temperature' is not supported with this model.",
  "[400]: Invalid value for 'reasoning_effort': this model does not support 'xhigh'.",
]) {
  test(`#23767 a request-shape 400 streak still stops the combo: ${error}`, () => {
    const errors = Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK }, () => entry({ error }));
    assert.equal(hasIdenticalModelErrorStreak(errors), true);
  });
}

test("#23767 a request-shape 400 that names the model still stops the combo", () => {
  // isModelScoped400() treats the prefill rejection as request shape, not a missing model.
  const errors = Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK }, () =>
    entry({ error: "[400]: This model does not support assistant message prefill." })
  );
  assert.equal(hasIdenticalModelErrorStreak(errors), true);
});
