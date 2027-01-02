import assert from "node:assert/strict";
import { test } from "node:test";

import { parseAlibabaFreeTierQuotaEntries } from "../../open-sse/services/alibabaFreeTierQuotaClassify.ts";

test("mixed quota entries retain valid models in order across both console envelopes", () => {
  const freeTierQuotas = [
    null,
    { model: " first " },
    [],
    { model: " " },
    { model: "second", freeTierOnly: true, quotaStatus: " ACTIVE " },
    false,
  ];
  for (const payload of [
    { DataV2: { data: { freeTierQuotas } } },
    { data: { DataV2: { data: { data: { freeTierQuotas } } } } },
  ]) {
    const rows = parseAlibabaFreeTierQuotaEntries(payload);
    assert.deepEqual(
      rows.map(({ model, freeTierOnly, quotaStatus }) => [model, freeTierOnly, quotaStatus]),
      [
        ["first", false, "UNKNOWN"],
        ["second", true, "ACTIVE"],
      ]
    );
  }
});

test("array-like quota values do not produce entries", () => {
  const freeTierQuotas = { 0: { model: "first" }, length: 1 };
  assert.deepEqual(parseAlibabaFreeTierQuotaEntries({ DataV2: { data: { freeTierQuotas } } }), []);
});
