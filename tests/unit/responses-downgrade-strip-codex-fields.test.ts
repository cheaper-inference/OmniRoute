/**
 * Responses -> Chat downgrade: `request_country` and `access_programs` are Codex-only
 * Responses fields. A strict Chat upstream answers 400 to an unknown top-level parameter,
 * so the downgrade must not copy them onto the Chat body, whatever the destination.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { openaiResponsesToOpenAIRequest } from "../../open-sse/translator/request/openai-responses.ts";

function translate(provider?: string): Record<string, unknown> {
  return openaiResponsesToOpenAIRequest(
    "gpt-5",
    {
      input: "Hello",
      access_programs: { cyber: "standard" },
      request_country: "US",
      metadata: { keep: true },
    },
    false,
    provider ? { provider } : null
  ) as Record<string, unknown>;
}

for (const provider of [undefined, "openai", "codex", "nvidia"]) {
  test(`Responses -> Chat drops request_country and access_programs for ${provider ?? "an unknown destination"}`, () => {
    const out = translate(provider);
    assert.equal("access_programs" in out, false);
    assert.equal("request_country" in out, false);
  });
}

test("Responses -> Chat keeps the other pass-through fields", () => {
  const out = translate("nvidia");
  assert.deepEqual(out.metadata, { keep: true });
  assert.ok(Array.isArray(out.messages));
});
