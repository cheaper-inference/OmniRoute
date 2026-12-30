import assert from "node:assert/strict";
import test from "node:test";
import { createCurrencyFormatter } from "../../src/app/(dashboard)/dashboard/costs/createCurrencyFormatter.ts";

test("cost cards keep USD cents and localized grouping", () => {
  const usd = createCurrencyFormatter("en-US");
  assert.equal(usd.format(0), "$0.00");
  assert.equal(usd.format(1234.567), "$1,234.57");
  const german = createCurrencyFormatter("de-DE");
  assert.equal(german.resolvedOptions().currency, "USD");
  assert.equal(german.format(1234.5), "1.234,50\u00a0$");
});
