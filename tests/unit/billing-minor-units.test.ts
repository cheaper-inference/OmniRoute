import assert from "node:assert/strict";
import test from "node:test";
import {
  GROK_BUILD_ADDITIONAL_CREDITS_URL,
  formatGrokMinorUnits,
  sanitizeGrokBillingStatus,
} from "../../src/shared/utils/grokBilling.ts";
import {
  KIMI_CODE_ADDITIONAL_CREDITS_URL,
  buildKimiBillingCardRows,
  sanitizeKimiBillingStatus,
} from "../../src/shared/utils/kimiBilling.ts";

const grok = {
  currency: "USD",
  autoTopUp: { available: false },
  additionalCreditsUrl: GROK_BUILD_ADDITIONAL_CREDITS_URL,
};
const kimi = {
  currency: "eur",
  extraUsageStatus: "enabled",
  additionalCreditsUrl: KIMI_CODE_ADDITIONAL_CREDITS_URL,
};

test("both billing adapters accept zero and omit invalid minor units without dropping the status", () => {
  for (const extraCreditsMinorUnits of [
    0,
    Number.MAX_SAFE_INTEGER,
    -1,
    0.1,
    "10",
    null,
    Infinity,
    Number.MAX_SAFE_INTEGER + 1,
  ]) {
    const expected =
      extraCreditsMinorUnits === 0 || extraCreditsMinorUnits === Number.MAX_SAFE_INTEGER
        ? extraCreditsMinorUnits
        : undefined;
    for (const status of [
      sanitizeGrokBillingStatus({ ...grok, extraCreditsMinorUnits }),
      sanitizeKimiBillingStatus({ ...kimi, extraCreditsMinorUnits }),
    ]) {
      assert.ok(status);
      assert.equal(Object.hasOwn(status, "extraCreditsMinorUnits"), expected !== undefined);
      assert.equal(status.extraCreditsMinorUnits, expected);
    }
  }
});

test("currency rules remain provider-specific while both format hundredths", () => {
  assert.equal(sanitizeGrokBillingStatus({ ...grok, currency: "EUR" }), undefined);
  assert.equal(formatGrokMinorUnits(undefined, "USD"), null);
  assert.equal(formatGrokMinorUnits(125, "USD", "en-US"), "$1.25");
  const status = sanitizeKimiBillingStatus({ ...kimi, extraCreditsMinorUnits: 125 });
  assert.ok(status);
  assert.equal(status.currency, "EUR");
  const balance = buildKimiBillingCardRows(status, "en-US").find((row) => row.kind === "balance");
  assert.ok(balance?.kind === "balance");
  assert.equal(balance.value, "€1.25");
});
