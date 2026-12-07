import assert from "node:assert/strict";
import test from "node:test";

import {
  summarizeMediaFreeQuotas,
  type MediaFreeQuota,
} from "@omniroute/open-sse/config/mediaFreeQuota.ts";

test("summarizeMediaFreeQuotas sums only monthly ungated quotas", () => {
  const monthly = {
    kind: "ocr",
    amount: 10,
    unit: "requests",
    period: "month",
    checkedAt: "2026-12-07",
  } satisfies MediaFreeQuota;
  const summary = summarizeMediaFreeQuotas([
    {
      id: "monthly",
      hasFree: true,
      freeQuotas: [monthly, { ...monthly, kind: "embedding", amount: 20 }],
    },
    {
      id: "once",
      hasFree: true,
      freeQuotas: [{ ...monthly, amount: 50, period: "once" }],
    },
    {
      id: "uncapped",
      hasFree: true,
      freeQuotas: [{ ...monthly, amount: 0, period: "uncapped" }],
    },
    {
      id: "gated",
      hasFree: true,
      freeQuotas: [{ ...monthly, gates: ["card"] }],
    },
    { id: "paid", hasFree: false, freeQuotas: [monthly] },
    { id: "unspecified", freeQuotas: [monthly] },
    { id: "no-quota", hasFree: true, freeQuotas: [] },
  ]);

  assert.deepEqual(summary, {
    providers: 4,
    unit: "native",
    quota: { requests: 30 },
    byKind: {
      ocr: { providers: 4, quota: { requests: 10 } },
      embedding: { providers: 1, quota: { requests: 20 } },
      rerank: { providers: 0, quota: {} },
      image: { providers: 0, quota: {} },
      video: { providers: 0, quota: {} },
    },
  });
});
