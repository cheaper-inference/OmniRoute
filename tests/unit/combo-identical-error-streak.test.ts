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

// #23767: these 400s are about the target that answered (its model catalog or context window), so
// another target can still serve the same request.
for (const error of [
  "[400]: model unavailable for your key",
  "[400]: unknown model 'gpt-x'",
  "[400]: The model `gpt-x` does not exist or you do not have access to it.",
  "[400]: This model's maximum context length is 8192 tokens. However, your messages resulted in 9000 tokens.",
  "[400]: This model's maximum context length is 8192 tokens. (parameter=input_tokens, value=9000)",
  "[400]: input length and `max_tokens` exceed context limit: 188240 + 21333 > 200000",
  "[400]: Invalid input: maximum context length is 8192 tokens",
  "[400]: Input exceeds model context_length",
  "[400]: context_window_exceeded",
  "[400]: bad_request: context_window_exceeded",
  "[400]: Your request exceeded model token limit: 262144 (requested: 308458)",
  "[400]: prompt is too long: 210000 tokens > 200000 maximum",
  "[400]: The number of tokens required exceeds the maximum number of tokens allowed: 9000 > 8192",
]) {
  test(`false when the identical error is about the target (${error})`, () => {
    const errors = Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK }, () => entry({ error }));
    assert.equal(hasIdenticalModelErrorStreak(errors), false);
  });
}

// Everything else keeps ending the combo, including text that only names a model or a token field.
for (const error of [
  "[400]: Invalid parameter: messages with role 'tool' must be a response to a preceding message with 'tool_calls'.",
  "[400]: Invalid input: tool_call_id does not match any tool call.",
  "[400]: Invalid field: foo is not a recognized field",
  "[400]: foo: Extra inputs are not permitted",
  "[400]: The parameter is illegal",
  "[400]: Unsupported parameter: 'temperature' is not supported with this model.",
  "[400]: Invalid value for 'reasoning_effort': this model does not support 'xhigh'.",
  "[400]: Unknown field: max_tokens",
  "[400]: Unrecognized field: maxTokens",
  "[400]: max_tokens is required",
  "[400]: max_tokens: Extra inputs are not permitted",
  "[400]: max_tokens must be an integer, received 3.5",
  "[400]: Max output tokens must be an integer",
  "[400]: max_completion_tokens must be between 1 and 8192",
  "[400]: Unknown field: context_window",
]) {
  test(`true when the identical error is about the request (${error})`, () => {
    const errors = Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK }, () => entry({ error }));
    assert.equal(hasIdenticalModelErrorStreak(errors), true);
  });
}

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
