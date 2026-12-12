// Check that a Claude-format request with no reasoning choice gets the same body for a sponsor
// provider and for a peer: no provider receives thinking from a default effort.
import assert from "node:assert/strict";
import test from "node:test";

import { FORMATS } from "@omniroute/open-sse/translator/formats.ts";
import { prepareUpstreamBody } from "@omniroute/open-sse/handlers/chatCore/upstreamBody.ts";

import { SYNTHETIC_PROVIDER_ID } from "./_invariance.ts";

async function prepareFor(provider: string, model: string, defaultThinkingEffort?: string) {
  const prepared = (await prepareUpstreamBody({
    translatedBody: { max_tokens: 4096, temperature: 0.2 },
    modelToCall: model,
    provider,
    targetFormat: FORMATS.CLAUDE,
    credentials: null,
    originModel: model,
    ...(defaultThinkingEffort ? { defaultThinkingEffort } : {}),
  })) as Record<string, unknown>;
  return {
    thinking: prepared.thinking,
    output_config: prepared.output_config,
    max_tokens: prepared.max_tokens,
    temperature: prepared.temperature,
  };
}

for (const [model, defaultThinkingEffort] of [
  ["claude-sonnet-4.6", "high"],
  ["claude-opus-4.7", "low"],
  ["claude-opus-5-5", undefined],
] as const) {
  test(`Claude-format default effort adds no thinking for the sponsor or a peer: ${model}`, async () => {
    const sponsor = await prepareFor("cheaperinference", model, defaultThinkingEffort);
    const peer = await prepareFor(SYNTHETIC_PROVIDER_ID, model, defaultThinkingEffort);
    const anthropic = await prepareFor("anthropic", model, defaultThinkingEffort);
    assert.deepEqual(sponsor, peer);
    assert.deepEqual(sponsor, anthropic);
    assert.equal(sponsor.thinking, undefined);
    assert.equal(sponsor.max_tokens, 4096);
  });
}
