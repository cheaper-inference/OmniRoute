import test from "node:test";
import assert from "node:assert/strict";

import { getAntigravityQuotaFamily } from "../../open-sse/services/antigravityQuotaFamily.ts";
import { AntigravityExecutor } from "../../open-sse/executors/antigravity.ts";
import {
  openaiToAntigravityRequest,
  openaiToGeminiRequest,
} from "../../open-sse/translator/request/openai-to-gemini.ts";
import { normalizeSyncedAvailableModels } from "../../src/lib/db/models/synced.ts";
import { resolveQuotaAutoPingModel } from "../../src/lib/services/quotaAutoPing.ts";
import { ANTIGRAVITY_AUTO_PING_MODEL } from "../../src/shared/constants/quotaAutoPing.ts";

const GEMINI_4_OUTPUT_LIMIT = 262144;

/** What the upstream receives for an OpenAI-format request, after translation and the executor. */
async function wireMaxOutputTokens(model: string, maxTokens: number): Promise<number | undefined> {
  const translated = openaiToAntigravityRequest(
    model,
    { model, max_tokens: maxTokens, messages: [{ role: "user", content: "hi" }] },
    true,
    { projectId: "project-1" }
  );
  const wire = (await new AntigravityExecutor().transformRequest(model, translated, true, {
    accessToken: "token",
    projectId: "project-1",
  })) as { request?: { generationConfig?: { maxOutputTokens?: number } } };
  return wire.request?.generationConfig?.maxOutputTokens;
}

test("an OpenAI request keeps a Gemini 4 output budget above the provider-neutral 65536", async () => {
  // The shared spec for these ids is 65536 (other providers); Antigravity serves 262144.
  assert.equal(await wireMaxOutputTokens("gemini-4-carbon-high", 100000), 100000);
  assert.equal(await wireMaxOutputTokens("gemini-4-neon-high", 200000), 200000);
  assert.equal(await wireMaxOutputTokens("gemini-4-hydrogen-high", 200000), 200000);
});

test("the Antigravity limit still clamps an oversized budget and leaves a small one alone", async () => {
  assert.equal(await wireMaxOutputTokens("gemini-4-neon-high", 1_000_000), GEMINI_4_OUTPUT_LIMIT);
  assert.equal(await wireMaxOutputTokens("gemini-4-carbon-low", 4000), 4000);
});

test("other providers keep the provider-neutral Gemini 4 limit", () => {
  const request = openaiToGeminiRequest(
    "gemini-4-neon",
    { model: "gemini-4-neon", max_tokens: 200000, messages: [{ role: "user", content: "hi" }] },
    true
  ) as { generationConfig?: { maxOutputTokens?: number } };
  assert.equal(request.generationConfig?.maxOutputTokens, 65536);
});

test("retired Antigravity ids are dropped from a stored account catalog on read", () => {
  const stored = [
    { id: "gemini-3.8-flash-high", name: "Gemini 3.8 Flash (High)", source: "imported" },
    { id: "gemini-4-neon-high", name: "Gemini 4 Neon (High)", source: "imported" },
    { id: "gemini-pro-orchestrator", name: "Orchestrator", source: "imported" },
    { id: "claude-sonnet-4-6", name: "Claude Sonnet 4.6", source: "imported" },
  ];
  for (const provider of ["antigravity", "agy"]) {
    assert.deepEqual(
      normalizeSyncedAvailableModels(stored, provider).map((model) => model.id),
      ["gemini-4-neon-high"],
      provider
    );
  }
  // The same ids belong to other providers' catalogs and must survive there.
  assert.deepEqual(
    normalizeSyncedAvailableModels(stored, "vertex").map((model) => model.id),
    stored.map((model) => model.id)
  );
});

test("the quota auto-ping model spends the regular Gemini quota family", async () => {
  // The scheduler tracks gemini_session / gemini_weekly. Carbon draws from the separate
  // Argon weekly pool, so a Carbon ping would not warm the window it is scheduled for.
  assert.equal(getAntigravityQuotaFamily(ANTIGRAVITY_AUTO_PING_MODEL), "gemini");
  assert.equal(await resolveQuotaAutoPingModel("antigravity"), ANTIGRAVITY_AUTO_PING_MODEL);
});
