/**
 * Follow-up to #6328 / #6495 / #6512 — the shared free-model predicate ignored
 * the catalog's own `freeType`, so entries a provider has since put behind a
 * paid key were still reported free.
 *
 * The catalog already records the regime of every entry, and
 * `strictZeroCostFilter` already reads it. These guards pin the same rule into
 * the predicate that `hidePaidModels` and `/v1/models` go through.
 */
import { test } from "vitest";
import assert from "node:assert/strict";

import {
  FREE_MODEL_BUDGETS,
  grantsFreeAccess,
  type FreeModelFreeType,
} from "../../../open-sse/config/freeModelCatalog.ts";
import { isFreeModel, providerHasFreeModels } from "../../../src/shared/utils/freeModels.ts";
import { filterPaidOnlyCandidates } from "../../../open-sse/services/autoCombo/paidModelFilter.ts";
import {
  evaluateCandidateConnections,
  findBudgetEntry,
} from "../../../open-sse/services/autoCombo/strictZeroCostFilter.ts";

/** Catalogued under `pollinations` as `discontinued`: the provider moved them
 * behind an API key, and their `displayName` says so. */
const DISCONTINUED = [
  "gemini",
  "gemini-fast",
  "midijourney",
  "midijourney-large",
  "claude-fast",
  "claude",
  "claude-large",
];

// https://aihorde.net/api/v2/status/models?type=text (2026-12-10) lists workers for these two routes.
const STILL_FREE = ["koboldcpp/Apertus-v1.5-8B", "koboldcpp/Llama-3.2-3B-Instruct"];

test("a model the catalog marks discontinued is not free", () => {
  for (const id of DISCONTINUED) {
    assert.equal(
      isFreeModel("pollinations", { id }),
      false,
      `pollinations/${id} is catalogued discontinued and must not qualify as free`
    );
  }
  assert.equal(isFreeModel("aihorde", { id: "Qwen/Qwen3.8-Flash-Next" }), false);
  assert.equal(isFreeModel("ovhcloud", { id: "Qwen3.6-27B" }), false);
});

test("models still offered without a key remain free", () => {
  for (const id of STILL_FREE) {
    assert.equal(
      isFreeModel("aihorde", { id }),
      true,
      `aihorde/${id} is catalogued keyless and must stay free`
    );
  }
});

test("free-model provider status follows the remaining live offers", () => {
  // https://gen.pollinations.ai/docs (2026-12-02): generation needs a secret key.
  assert.equal(providerHasFreeModels("pollinations"), false);
  assert.equal(providerHasFreeModels("ovhcloud"), false);
  assert.equal(providerHasFreeModels("aihorde"), true);
});

test("hidePaidModels drops them from the auto/* candidate pool", () => {
  const discontinued = { provider: "pollinations", model: "claude" };
  const stillFree = { provider: "aihorde", model: "koboldcpp/Apertus-v1.5-8B" };

  assert.deepEqual(
    filterPaidOnlyCandidates([discontinued, stillFree], true),
    [stillFree],
    "an operator who asked not to route to paid models must not get one that needs a paid key"
  );
  assert.deepEqual(
    filterPaidOnlyCandidates([discontinued, stillFree], false),
    [discontinued, stillFree],
    "opt-in off stays an identity no-op"
  );
});

test("no provider loses its free status without a recorded decision", () => {
  const withFreeRegime = new Set(
    FREE_MODEL_BUDGETS.filter((m) => grantsFreeAccess(m.freeType)).map((m) => m.provider)
  );
  const lost = [...new Set(FREE_MODEL_BUDGETS.map((m) => m.provider))].filter(
    (p) => !withFreeRegime.has(p)
  );
  // Decided deliberately in the November 2026 re-audit (sources reopened on 2026-11-23, owner
  // decisions of 2026-11-21 and 2026-11-23): these offers ended, went paid-only or lost every
  // evidence of a quota, so every row of each provider is discontinued. Any other provider losing
  // its free status must be decided deliberately too.
  // Nara and Navy have live pools again, per the W03c audit.
  assert.deepEqual(
    lost.sort(),
    [
      // W05, 2026-12-02: trial pricing and usage billing supersede these offers.
      "agnes",
      "agnes-cn",
      "ainative",
      // On 2026-12-03, both advertised models returned 402 paid_model_required with a Free key.
      "api-airforce",
      "arcee-ai",
      // W12, 2026-12-07: the price list bills Baichuan4 and shows no current free credit.
      "baichuan",
      "baidu",
      "blackbox",
      "bluesminds",
      // Current billing and API pricing (2026-11-27).
      // https://deepinfra.com/pricing and https://api-docs.deepseek.com/quick_start/pricing/
      "deepinfra",
      "deepseek",
      // https://docs.fireworks.ai/faq-new/billing-pricing/how-does-billing-and-credit-usage-work (2026-11-27).
      "fireworks",
      "friendliai",
      // https://docs.bigmodel.cn/cn/coding-plan/overview.md (2026-11-27).
      // W12, 2026-12-07: the zero-priced Flash routes live on the BigModel standard API (bigmodel).
      "glm",
      "glm-cn",
      "huggingchat",
      "huggingface",
      // https://www.hyperbolic.ai/docs/inference/overview (2026-11-27).
      "hyperbolic",
      "inference-net",
      "llm7",
      // https://longcat.chat/platform/docs/change-log (2026-11-27).
      "longcat",
      "mistral",
      // https://docs.tokenfactory.nebius.com/other-capabilities/billing-new.md (2026-11-27).
      "nebius",
      // https://docs.nscale.com/docs/manage/credit.md (2026-11-27).
      "nscale",
      // 2026-12-10: anonymous requests are capped at one per model, IP and year.
      "ovhcloud",
      "pollinations",
      "predibase",
      "reka",
      // routeway left this list in the plan 05 E1a wave: https://api.routeway.ai/v1/models lists seven
      // current :free ids again and the rate-limit docs publish 200 requests/day (reopened 2026-11-27).
      "stepfun",
      // #19385: UncloseAI ended its public beta and now requires an API key.
      "uncloseai",
    ],
    "only providers with a recorded decision are discontinued across the board"
  );
});

test("every regime is classified, with the expected verdict", () => {
  const expected: Record<FreeModelFreeType, boolean> = {
    "recurring-daily": true,
    "recurring-monthly": true,
    "recurring-credit": true,
    "recurring-uncapped": true,
    "one-time-initial": true,
    keyless: true,
    discontinued: false,
  };
  for (const [freeType, verdict] of Object.entries(expected)) {
    assert.equal(
      grantsFreeAccess(freeType as FreeModelFreeType),
      verdict,
      `${freeType} must be classified ${verdict}`
    );
  }
});

test("the strict filter (G1c) excludes a discontinued entry, matching its prior literal", () => {
  const budgetEntry = findBudgetEntry({ provider: "pollinations", model: "claude" });
  assert.ok(budgetEntry, "discontinued pollinations/claude must be in the catalog");
  assert.equal(budgetEntry.freeType, "discontinued", "sanity: the entry this guard protects");

  // A discontinued entry must be excluded by the strict filter regardless of
  // connection safety — it collapses the regime to "no free access" before any
  // quota lookup, exactly as the previous `freeType === "discontinued"` literal did.
  const excluded = evaluateCandidateConnections(
    { provider: "pollinations", model: "claude", connectionId: "some-real-conn" },
    budgetEntry,
    () => ({
      status: "SAFE",
      remainingFreeAllowance: 1000,
      resetAt: null,
      checkedAt: new Date().toISOString(),
    }),
    { minRemainingAllowance: 0, maxStateAgeMs: 1e9 }
  );
  assert.deepEqual(
    excluded,
    [],
    "a discontinued entry is excluded by the strict filter, independent of connection safety"
  );
});
