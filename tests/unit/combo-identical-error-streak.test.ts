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

// #23767: these 400s are about the target that answered (its model catalog, context window or
// parameter limits), so another target can still serve the same request.
for (const [label, error] of [
  ["model availability", "[400]: model unavailable for your key"],
  [
    "context window",
    "[400]: This model's maximum context length is 8192 tokens. However, your messages resulted in 9000 tokens.",
  ],
  ["parameter limit", "[400]: max_tokens must be in range [1, 8192]"],
  ["unsupported parameter", "[400]: Invalid parameter: tools, thinking"],
  ["unsupported message field", "[400]: messages.1.tool_call_id: Extra inputs are not permitted"],
]) {
  test(`false when the identical error is target-scoped (${label})`, () => {
    const errors = Array.from({ length: IDENTICAL_MODEL_ERROR_STREAK }, () => entry({ error }));
    assert.equal(hasIdenticalModelErrorStreak(errors), false);
  });
}

// Broken tool history is a property of the request, even when the provider words it like a
// parameter limit ("Invalid parameter", "Invalid input").
for (const error of [
  "[400]: Invalid parameter: messages with role 'tool' must be a response to a preceding message with 'tool_calls'.",
  "[400]: Invalid parameter: An assistant message with 'tool_calls' must be followed by tool messages responding to each 'tool_call_id'.",
  "[400]: Invalid input: tool_call_id does not match any tool call.",
  "[400]: Invalid parameter: 'tool_call_id' of 'call_1' not found in 'tool_calls' of previous message.",
]) {
  test(`true when the identical error is broken tool history (${error})`, () => {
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
