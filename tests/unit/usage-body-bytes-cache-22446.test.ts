// #22446: the request body's serialized size is cached per body object, so a caller that does not
// pass a shared usage basis (the native Claude receipt path in open-sse/utils/nativeClaudeUsage.ts
// calls sanitizeProviderUsageForRequest once per usage event) does not serialize, or walk, the
// whole request body again for every event.
import test from "node:test";
import assert from "node:assert/strict";

import { sanitizeProviderUsageForRequest } from "../../open-sse/utils/usageTracking.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";

// Above the 8192-token fixed allowance, so the guard needs the body size, and well below the
// bound for the ~14 KB body below, so the reported count stays plausible and is returned as is.
const LARGE_PLAUSIBLE_INPUT = 10_000;
const LONG_PROMPT = "Explain why the build fails on CI. ".repeat(400);

// A body that counts how many times it is serialized, as in usage-plausible-skip-serialize.test.ts.
function countingBody(extra: Record<string, unknown> = {}) {
  const state = { serialized: 0 };
  const payload = {
    model: "claude-sonnet-5",
    messages: [{ role: "user", content: LONG_PROMPT }],
    ...extra,
  };
  const body = {
    ...payload,
    toJSON() {
      state.serialized++;
      return payload;
    },
  };
  return { body, state };
}

test("two sanitize calls without a basis serialize the same body only once (#22446)", () => {
  const { body, state } = countingBody();
  const usage = { input_tokens: LARGE_PLAUSIBLE_INPUT, output_tokens: 5 };

  assert.equal(sanitizeProviderUsageForRequest(usage, body, FORMATS.CLAUDE), usage);
  assert.equal(sanitizeProviderUsageForRequest(usage, body, FORMATS.CLAUDE), usage);
  assert.equal(state.serialized, 1, `body serialized ${state.serialized} times for two calls`);
});

test("a body with a remote context reference is walked once and never serialized (#22446)", () => {
  const { body, state } = countingBody({ conversationId: "conv_123" });
  // Object.entries reads every enumerable getter once per walk of the body.
  let walks = 0;
  const messages = body.messages;
  Object.defineProperty(body, "messages", {
    enumerable: true,
    get() {
      walks++;
      return messages;
    },
  });
  const usage = { input_tokens: LARGE_PLAUSIBLE_INPUT, output_tokens: 5 };

  assert.equal(sanitizeProviderUsageForRequest(usage, body, FORMATS.CLAUDE), usage);
  assert.equal(sanitizeProviderUsageForRequest(usage, body, FORMATS.CLAUDE), usage);
  assert.equal(
    state.serialized,
    0,
    "a body with a remote context reference has no comparable size"
  );
  assert.equal(walks, 1, `remote-reference walk ran ${walks} times for two calls`);
});
