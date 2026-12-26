import assert from "node:assert/strict";
import test from "node:test";

import { summarizeMediaFreeQuotas } from "@omniroute/open-sse/config/mediaFreeQuota.ts";
import {
  WEB_FETCH_FREE_QUOTA,
  WEB_FETCH_PROVIDERS,
  summarizeWebFetchFreeQuotas,
} from "@omniroute/open-sse/config/webFetchProviders.ts";
import { APIKEY_PROVIDERS } from "@/shared/constants/providers.ts";

test("fetch allowances add up per unit, without the balances search already counts", () => {
  assert.deepEqual(
    summarizeWebFetchFreeQuotas({
      a: { monthly: 10, unit: "urls" },
      b: { monthly: 0, unit: "credits" },
      c: { monthly: 5, unit: "credits" },
      d: { monthly: 7, unit: "credits", sharedWithSearch: true },
    }),
    { providers: 2, unit: "native", quota: { urls: 10, credits: 5 } }
  );
});

test("every fetch provider declares its allowance", () => {
  assert.deepEqual(Object.keys(WEB_FETCH_FREE_QUOTA), [...WEB_FETCH_PROVIDERS]);
});

test("media facts are the sum of their kinds", () => {
  const { unit, quota, byKind } = summarizeMediaFreeQuotas(Object.values(APIKEY_PROVIDERS));
  const total: Record<string, number> = {};
  for (const kind of Object.values(byKind)) {
    for (const [name, amount] of Object.entries(kind.quota)) {
      total[name] = (total[name] ?? 0) + amount;
    }
  }
  assert.equal(unit, "native");
  assert.deepEqual(quota, total);
});
