/**
 * Responses -> Chat downgrade (retention is not part of this change: the shared executor
 * sanitizer drops `prompt_cache_retention` for every provider, so it is still dropped here): `prompt_cache_options` and `safety_identifier` are OpenAI-only
 * Chat Completions parameters. They survive the downgrade for the same destinations as
 * `prompt_cache_key` (OpenAI-operated: `openai`, `codex`) and are dropped for every other
 * destination, because a strict Chat upstream answers 400 to an unknown top-level parameter.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { openaiResponsesToOpenAIRequest } from "../../open-sse/translator/request/openai-responses.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";

const CACHE_OPTIONS = { mode: "explicit", ttl: "12h" };

function translate(provider?: string): Record<string, unknown> {
  return openaiResponsesToOpenAIRequest(
    "gpt-5",
    {
      input: "Hello",
      prompt_cache_key: "synthetic-cache-key",
      prompt_cache_options: CACHE_OPTIONS,
      prompt_cache_retention: "24h",
      safety_identifier: "synthetic-user-1",
    },
    false,
    provider ? { provider } : null
  ) as Record<string, unknown>;
}

for (const provider of ["openai", "codex"]) {
  test(`Responses -> Chat keeps prompt_cache_options and safety_identifier for ${provider}`, () => {
    const out = translate(provider);
    assert.deepEqual(out.prompt_cache_options, CACHE_OPTIONS);
    assert.equal(out.safety_identifier, "synthetic-user-1");
    assert.equal(out.prompt_cache_key, "synthetic-cache-key");
    assert.equal("prompt_cache_retention" in out, false);
  });
}

for (const provider of ["nvidia", "mistral", undefined]) {
  test(`Responses -> Chat drops prompt_cache_options and safety_identifier for ${provider ?? "an unknown destination"}`, () => {
    const out = translate(provider);
    assert.equal("prompt_cache_options" in out, false);
    assert.equal("safety_identifier" in out, false);
    assert.equal("prompt_cache_key" in out, false);
  });
}

test("the openai executor sends the kept fields on the upstream chat body", () => {
  const chat = translate("openai");
  const upstream = new DefaultExecutor("openai").transformRequest(
    "gpt-5",
    chat,
    true,
    {}
  ) as Record<string, unknown>;
  assert.deepEqual(upstream.prompt_cache_options, CACHE_OPTIONS);
  assert.equal(upstream.safety_identifier, "synthetic-user-1");
});
