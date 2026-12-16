import test from "node:test";
import assert from "node:assert/strict";
import {
  FREE_TIER_BUDGETS,
  FREE_TIER_TOS,
  computeFreeTierTotals,
} from "../../open-sse/config/freeTierCatalog.ts";

test("FREE_TIER_BUDGETS holds positive integer monthly-token budgets", () => {
  // 2026-09-02 re-audit: gemini + ollama-cloud left (no published cap), nara joined;
  // #12591 then dropped cerebras (one-time credit) → 17 legacy keys. 2026-11-23 re-audit: the map
  // mirrors the per-model catalog; ended offers and doubao (no recurring quota) left → 10 keys.
  // E1a adds seven provider budgets: 10 → 17.
  // E1b adds MegaNova, Free.ai and Kenari: 17 → 20.
  // W03c removes api-airforce after its Free key returned 402 paid_model_required.
  // W04 adds Plugsky, Kiosapi and Septor: 19 → 22.
  // W06 adds Meldport and Lucidity: 22 → 24.
  // W07 adds free access without a published token budget.
  // W08 adds uncapped access and signup credits without adding a recurring budget.
  // W09 adds Synap, Bee and MIAPI: 24 → 27.
  // W10 adds Inferbase: 27 → 28.
  // W11 adds JamAI Base: 28 → 29.
  // Radar v2 plan 09 W01 adds DreamPrompting and Rewind: 29 → 31.
  // W18 adds Hanzo's daily request quota: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  assert.equal(Object.keys(FREE_TIER_BUDGETS).length, 32);
  for (const [id, tokens] of Object.entries(FREE_TIER_BUDGETS)) {
    assert.ok(Number.isInteger(tokens) && tokens > 0, `${id} must be a positive integer`);
  }
  // docs.mistral.ai usage-limits (2026-11-23): the free mode has no API access.
  assert.equal(FREE_TIER_BUDGETS.mistral, undefined);
  assert.equal(FREE_TIER_BUDGETS["api-airforce"], undefined);
  // 10,000 Neurons/day priced on glm-4.7-flash (Workers AI pricing page, 2026-11-23).
  assert.equal(FREE_TIER_BUDGETS["cloudflare-ai"], 22_700_000);
  assert.equal(FREE_TIER_BUDGETS.inferbase, 1_200_000);
  assert.equal(FREE_TIER_BUDGETS.jamaibase, 3_000_000);
  assert.equal(FREE_TIER_TOS.jamaibase, "ambiguous");
  // #11773: Cerebras is a one-time $5 signup credit, not a recurring monthly grant.
  assert.equal(FREE_TIER_BUDGETS.cerebras, undefined);
  // LongCat documents paid API billing: https://longcat.chat/platform/docs/change-log (2026-11-27).
  assert.equal(FREE_TIER_BUDGETS.longcat, undefined);
  for (const id of [
    "anyapi",
    "empiriolabs",
    "llm-kiwi",
    "mixlayer",
    "opper",
    "typhoon",
    "zai",
    "dahl",
    "regolo",
    "gonkarouter",
    "alibaba",
    "alibaba-cn",
    "bigmodel",
    "gigachat",
    "logfare",
  ]) {
    assert.equal(FREE_TIER_BUDGETS[id], undefined, `${id} has no ungated recurring token budget`);
  }
  assert.equal(FREE_TIER_BUDGETS.dreamprompting, 15_000_000);
  assert.equal(FREE_TIER_BUDGETS.rewind, 150_000);
  assert.equal(FREE_TIER_BUDGETS.crazyrouter, undefined);
  assert.equal(FREE_TIER_BUDGETS["siliconflow-cn"], undefined);
});

test("FREE_TIER_TOS marks proxy-prohibited providers as avoid", () => {
  for (const id of ["kiro", "amazon-q", "blackbox", "fireworks", "literouter"]) {
    assert.equal(FREE_TIER_TOS[id], "avoid", `${id} must be flagged avoid`);
  }
});

test("computeFreeTierTotals sums the documented budgets", () => {
  const t = computeFreeTierTotals();
  // 2026-11-23 re-audit: 10 providers; 24 + 24 + 22.7 + 15 + 1.44 + 1.2 + 0.8 + 0.48 + 0.16 +
  // 0.025 = 89,805,000 (the legacy map now mirrors the per-model catalog, ToS-avoid kiro included).
  // E1a adds 27,456,000 to the old 89,805,000 total.
  // E1b adds MegaNova (1.2M), Free.ai (0.8M), and Kenari (1.2M).
  // W03c removes api-airforce's 24M request-based estimate.
  // W04 adds 9.9M across three provider budgets.
  // W06 adds 4.92M across two provider budgets.
  // W09 adds 3.58M across three provider budgets.
  // W10 adds Inferbase's estimated 1.2M.
  // W11 adds the 3M JamAI Base pool.
  // Radar v2 plan 09 W01 adds 15.15M across two provider budgets.
  // W18 adds Hanzo's estimated 1.2M: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  assert.equal(t.providerCount, 32);
  assert.equal(t.documentedMonthlyTokens, 135_411_000);
  assert.equal(typeof t.headline, "string");
  assert.match(t.headline, /over 135M /);
});

test("computeFreeTierTotals can exclude ToS-avoid providers", () => {
  const all = computeFreeTierTotals();
  const clean = computeFreeTierTotals({ excludeTosAvoid: true });
  assert.equal(all.documentedMonthlyTokens - clean.documentedMonthlyTokens, 25_000);
  // W18 adds one caution-rated Hanzo budget: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  assert.equal(clean.documentedMonthlyTokens, 135_386_000);
  // 32 legacy provider budgets, minus one ToS-avoid provider.
  assert.equal(clean.providerCount, 31);
});
