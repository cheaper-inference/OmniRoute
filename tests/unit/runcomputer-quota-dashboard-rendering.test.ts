import test from "node:test";
import assert from "node:assert/strict";

import { getRuncomputerUsage } from "../../open-sse/services/usage/runcomputer.ts";
import { parseQuotaData } from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaParsing.ts";

const originalFetch = globalThis.fetch;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

function mockRuncomputerFetch(payload: unknown) {
  globalThis.fetch = (async () =>
    new Response(JSON.stringify(payload), {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;
}

type ParsedRow = {
  name?: string;
  isCredits?: boolean;
  currency?: string;
  creditCount?: number;
  remaining?: number;
  remainingPercentage?: number;
  displayName?: string;
};

/**
 * RunComputer's `quotas.balance` is a prepaid IDR wallet
 * (open-sse/services/usage/runcomputer.ts). The credits renderer only formats a
 * row as a currency figure ("IDR 375,000") when it carries `isCredits: true` +
 * `currency` + `creditCount`; the generic path never sets those, so a funded
 * wallet rendered as a usage meter ("0 / 375,000" + "100% left"). Route the
 * balance row through buildCreditsQuota() (AgentRouter/Ollama precedent), and
 * keep the unfunded message rendering (Vercel precedent: drop the row so the
 * card shows the sentence instead of a 0% bar).
 */
test("RunComputer: a funded IDR wallet renders as an IDR credits row in the Dashboard Quota UI", async () => {
  mockRuncomputerFetch({
    data: { currency: "IDR", total_credits: 500_000, total_usage: 125_000 },
  });

  const usage = await getRuncomputerUsage("rc_live_test");
  const rows = parseQuotaData("runcomputer", usage) as ParsedRow[];

  assert.equal(rows.length, 1, `expected exactly one quota row, got: ${JSON.stringify(rows)}`);
  const [row] = rows;

  assert.equal(row.isCredits, true, "renderer only formats currency when isCredits is true");
  assert.equal(row.currency, "IDR", "renderer looks up CURRENCY_SYMBOLS[q.currency]");
  assert.equal(row.creditCount, 375_000, "renderer displays q.creditCount as the IDR amount");
  assert.equal(row.remaining, 375_000);
  assert.equal(row.remainingPercentage, 100, "a funded wallet must not read as exhausted");
  assert.equal(row.displayName, "Wallet balance (IDR)", "producer displayName is preserved");
  assert.equal(row.name, "IDR");
});

test("RunComputer: an unfunded wallet keeps its message rendering instead of a broken 0% bar", async () => {
  mockRuncomputerFetch({
    data: { currency: "IDR", total_credits: 0, total_usage: 0 },
  });

  const usage = await getRuncomputerUsage("rc_live_test");
  assert.match(usage.message ?? "", /unfunded/i, "producer must keep the unfunded message");
  assert.ok(!/key/i.test(usage.message ?? ""), `must not blame the key: ${usage.message}`);

  const rows = parseQuotaData("runcomputer", usage);
  assert.equal(
    rows.length,
    0,
    `unfunded balance must not render a quota row, got: ${JSON.stringify(rows)}`
  );
});

test("RunComputer: a negative remaining clamps to zero and never renders NaN/negative", async () => {
  const data = {
    plan: "Pay-as-you-go",
    quotas: {
      balance: {
        used: 0,
        total: 0,
        remaining: -5,
        remainingPercentage: 0,
        resetAt: null,
        unlimited: false,
        currency: "IDR",
        displayName: "Wallet balance (IDR)",
      },
    },
  };

  const rows = parseQuotaData("runcomputer", data) as ParsedRow[];
  assert.equal(rows.length, 1);
  assert.equal(rows[0].isCredits, true);
  assert.equal(rows[0].currency, "IDR");
  assert.equal(rows[0].creditCount, 0);
});
