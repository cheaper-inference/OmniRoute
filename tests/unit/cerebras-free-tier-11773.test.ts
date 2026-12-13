import test from "node:test";
import assert from "node:assert/strict";

import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers/apikey/index.ts";
import { getProviderById } from "../../src/shared/constants/providers.ts";
import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_BUDGETS } from "../../open-sse/config/freeTierCatalog.ts";
import { LEGACY_FREE_PROVIDERS } from "../../open-sse/services/tierConfig.ts";
import { classifyTier, clearTierCache } from "../../open-sse/services/tierResolver.ts";
import { PROVIDER_TIER } from "../../open-sse/services/tierTypes.ts";

const CEREBRAS_SIGNUP_MODEL = "gpt-oss-120b";

test("#11773 cerebras stays catalogued, but not as a recurring zero-cost tier", () => {
  const entry = APIKEY_PROVIDERS.cerebras;
  assert.ok(entry, "APIKEY_PROVIDERS.cerebras must remain registered");
  assert.equal(entry.hasFree, true);
  assert.equal(Object.hasOwn(FREE_TIER_BUDGETS, "cerebras"), false);
  assert.equal(LEGACY_FREE_PROVIDERS.includes("cerebras"), false);
});

test("#11773 cerebras freeNote describes the $5 card-gated signup credit", () => {
  const note = getProviderById("cerebras")?.freeNote ?? "";
  assert.match(note, /\$5/);
  assert.match(note, /30.?day|30 days/i);
  assert.match(note, /payment method|credit card/i);
  assert.equal(/1M tokens\/day|30K TPM/.test(note), false);
});

test("#11773 cerebras catalog keeps a one-time signup credit with a documented hard stop", () => {
  const rows = FREE_MODEL_BUDGETS.filter((row) => row.provider === "cerebras");
  // https://inference-docs.cerebras.ai/support/deprecation (2026-12-04) lists GLM 4.7 as retired.
  const retired = rows.find((row) => row.modelId === "zai-glm-4.7");
  assert.ok(retired, "catalog must keep the retired GLM 4.7 row");
  assert.equal(retired.freeType, "discontinued");
  assert.equal(retired.monthlyTokens, 0);
  assert.equal(retired.creditTokens, 0);

  const signup = rows.find((row) => row.modelId === CEREBRAS_SIGNUP_MODEL);
  assert.ok(signup, `missing catalog row for ${CEREBRAS_SIGNUP_MODEL}`);
  assert.equal(signup.freeType, "one-time-initial");
  assert.equal(signup.monthlyTokens, 0);
  assert.equal(signup.creditTokens, 0);
  assert.deepEqual(signup.gates, ["card"]);
  // https://www.cerebras.ai/pricing (2026-12-04) says access pauses when the credit expires
  // or runs out. Continued paid access requires a separate purchase.
  assert.equal(signup.hardStopGuaranteed, true);
});

test("#11773 cerebras is not classified as the free routing tier", () => {
  clearTierCache();
  const result = classifyTier("cerebras", CEREBRAS_SIGNUP_MODEL);
  assert.notEqual(result.tier, PROVIDER_TIER.FREE);
});
