import assert from "node:assert/strict";
import test from "node:test";

import { AI_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { FREE_TIER_TOS } from "../../open-sse/config/freeTierCatalog.ts";
import { FREE_MODEL_BUDGETS } from "../../open-sse/config/freeModelCatalog.data.ts";

// Radar v2, plan 09, wave W00: the 11 providers already marked `avoid` in FREE_TIER_TOS get the
// subscription risk notice. Their terms (re-read 2026-12-03) restrict proxy, automated or resold
// use, which the "unofficial-service" notice covers ("...or its terms restrict this kind of use").
// The wave changes no catalog row, quota, free flag or count.
const W00_IDS = [
  "iflytek",
  "nlpcloud",
  "duckduckgo-web",
  "t3-web",
  "muse-spark-web",
  "modal",
  "fireworks",
  "featherless-ai",
  "friendliai",
  "ai21",
  "coze",
] as const;

test("W00: every avoid provider shows the unofficial-service risk notice", () => {
  for (const id of W00_IDS) {
    const provider = AI_PROVIDERS[id];
    assert.ok(provider, `${id} is registered`);
    assert.equal(FREE_TIER_TOS[id], "avoid", `${id} stays avoid`);
    assert.equal(provider.subscriptionRisk, true, `${id} asks for the risk acknowledgment`);
    assert.equal(provider.riskNoticeVariant, "unofficial-service", `${id} uses the terms notice`);
  }
});

test("W00: no avoid provider gains a quota, a counted row or a free flag", () => {
  const rows = FREE_MODEL_BUDGETS.filter((row) =>
    (W00_IDS as readonly string[]).includes(row.provider)
  );
  for (const row of rows) {
    assert.equal(row.monthlyTokens, 0, `${row.provider}/${row.modelId} has no monthly quota`);
    assert.equal(row.creditTokens, 0, `${row.provider}/${row.modelId} has no credit`);
    assert.equal(row.tos, "avoid", `${row.provider}/${row.modelId} stays avoid`);
  }
  // hasFree is the value these entries already had before W00; the wave must not flip any.
  // Plan 05 W05 later set friendliai (paid credits, $10 minimum) and coze (no chat route) to
  // hasFree false, so they leave this list; no avoid provider may gain the flag.
  const withFree = W00_IDS.filter((id) => AI_PROVIDERS[id]?.hasFree === true);
  assert.deepEqual(withFree, [
    "iflytek",
    "nlpcloud",
    "duckduckgo-web",
    "t3-web",
    "muse-spark-web",
    "modal",
    "ai21",
  ]);
});
