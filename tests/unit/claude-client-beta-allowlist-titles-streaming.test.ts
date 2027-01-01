/**
 * A client that asks for `thinking.display: "titles"` sends the beta
 * `thinking-display-titles-2026-12-01`. A client that wants fine-grained tool streaming sends
 * `fine-grained-tool-streaming-2025-05-14`. The body fields pass through, so both betas must
 * pass through too when the client sent them. Betas the client did not send are never added.
 */
import test from "node:test";
import assert from "node:assert/strict";

const {
  ANTHROPIC_BETA_API_KEY,
  FORWARDABLE_CLIENT_BETAS,
  applyClientAnthropicBeta,
  mergeClientAnthropicBeta,
} = await import("../../open-sse/config/anthropicHeaders.ts");

const TITLES = "thinking-display-titles-2026-12-01";
const FINE_GRAINED = "fine-grained-tool-streaming-2025-05-14";

for (const beta of [TITLES, FINE_GRAINED]) {
  test(`the forward list holds ${beta}`, () => {
    assert.ok(FORWARDABLE_CLIENT_BETAS.includes(beta));
  });

  test(`an API-key request keeps ${beta} when the client sent it`, () => {
    const out = mergeClientAnthropicBeta(ANTHROPIC_BETA_API_KEY, `other-client-beta,${beta}`);
    assert.equal(out.split(",").filter((token) => token === beta).length, 1, out);
  });

  test(`a relay request with no beta of its own keeps ${beta} when the client sent it`, () => {
    const headers: Record<string, string> = {};
    applyClientAnthropicBeta(headers, `other-client-beta,${beta}`, { seedWhenAbsent: true });
    assert.equal(headers["anthropic-beta"], beta);
  });

  test(`${beta} is not added when the client did not send it`, () => {
    const out = mergeClientAnthropicBeta("oauth-2025-04-20", "effort-2025-11-24");
    assert.equal(out.split(",").includes(beta), false, out);
  });
}

test("a beta that is not on the list is still dropped", () => {
  const out = mergeClientAnthropicBeta("oauth-2025-04-20", "some-future-beta-2099-01-01");
  assert.equal(out, "oauth-2025-04-20");
});
