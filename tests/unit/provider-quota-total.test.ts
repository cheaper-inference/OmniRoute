import assert from "node:assert/strict";
import { test } from "node:test";
import { parseQuotaData } from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/quotaParsing.ts";
import {
  aggregateProviderQuotas,
  providerQuotaTotals,
  providerQuotaTotalsByProvider,
  type ProviderQuotaTotal,
  withRawUnlimitedFlag,
} from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/providerQuotaTotal.ts";

function byName(totals: ProviderQuotaTotal[], name: string): ProviderQuotaTotal[] {
  return totals.filter((row) => row.name === name);
}

function one(totals: ProviderQuotaTotal[], name: string): ProviderQuotaTotal {
  const rows = byName(totals, name);
  assert.equal(rows.length, 1, `expected one ${name} indicator, got ${rows.length}`);
  return rows[0];
}

test("five Kiro accounts of the same unit and window become one summed indicator", () => {
  const used = [10, 50, 0, 100, 25];
  const total = [100, 100, 200, 100, 50];
  const accounts = used.map((amount, index) => ({
    quotas: parseQuotaData("kiro", {
      quotas: {
        credit: {
          used: amount,
          total: total[index],
          remaining: total[index] - amount,
          resetAt: null,
          unlimited: false,
        },
      },
    }),
  }));

  const credit = one(aggregateProviderQuotas(accounts), "credit");
  assert.equal(credit.kind, "sum");
  assert.equal(credit.additive, true);
  assert.equal(credit.accountCount, 5);
  assert.equal(credit.used, 185);
  assert.equal(credit.total, 550);
  assert.equal(credit.remaining, 365);
  assert.ok(credit.remainingPercentage !== null);
  assert.ok(Math.abs(credit.remainingPercentage - (365 / 550) * 100) < 1e-9);
});

test("distinct windows stay isolated while the same window is summed", () => {
  const accounts = [1, 2, 3, 4, 5].map((used) => ({
    quotas: [
      { name: "session", unit: "requests", used, total: 100 },
      { name: "weekly", unit: "requests", used: used * 10, total: 1000 },
    ],
  }));

  const totals = aggregateProviderQuotas(accounts);
  assert.deepEqual(
    totals.map((row) => row.name),
    ["session", "weekly"]
  );
  const session = one(totals, "session");
  const weekly = one(totals, "weekly");
  assert.equal(session.used, 15);
  assert.equal(session.total, 500);
  assert.equal(session.remaining, 485);
  assert.equal(weekly.used, 150);
  assert.equal(weekly.total, 5000);
  assert.equal(weekly.remaining, 4850);
});

test("the same window in different units is not added together", () => {
  const accounts = [
    { quotas: [{ name: "credit", unit: "requests", used: 1, total: 10 }] },
    { quotas: [{ name: "credit", unit: "requests", used: 2, total: 10 }] },
    { quotas: [{ name: "credit", unit: "requests", used: 3, total: 10 }] },
    { quotas: [{ name: "credit", unit: "tokens", used: 4, total: 10 }] },
    { quotas: [{ name: "credit", unit: "tokens", used: 5, total: 10 }] },
  ];

  const totals = byName(aggregateProviderQuotas(accounts), "credit");
  assert.equal(totals.length, 2);
  const requests = totals.find((row) => row.unit === "requests");
  const tokens = totals.find((row) => row.unit === "tokens");
  assert.equal(requests?.kind, "sum");
  assert.equal(requests?.accountCount, 3);
  assert.equal(requests?.total, 30);
  assert.equal(requests?.used, 6);
  assert.equal(tokens?.accountCount, 2);
  assert.equal(tokens?.total, 20);
  assert.equal(tokens?.used, 9);
});

test("unknown quotas do not become a zero or a full bar", () => {
  const accounts = Array.from({ length: 5 }, () => ({
    quotas: [{ name: "credit", unit: "credit" }],
  }));

  const credit = one(aggregateProviderQuotas(accounts), "credit");
  assert.equal(credit.kind, "unknown");
  assert.equal(credit.additive, false);
  assert.equal(credit.accountCount, 5);
  assert.equal(credit.used, null);
  assert.equal(credit.total, null);
  assert.equal(credit.remaining, null);
  assert.equal(credit.remainingPercentage, null);
});

test("unlimited quotas are not summed into a finite capacity", () => {
  const accounts = Array.from({ length: 5 }, () => ({
    quotas: [
      {
        name: "credit",
        unit: "credit",
        used: 10,
        total: 1000,
        remainingPercentage: 100,
        unlimited: true,
      },
    ],
  }));

  const credit = one(aggregateProviderQuotas(accounts), "credit");
  assert.equal(credit.kind, "unlimited");
  assert.equal(credit.additive, false);
  assert.equal(credit.accountCount, 5);
  assert.equal(credit.total, null);
  assert.equal(credit.used, null);
  assert.equal(credit.remaining, null);
  assert.equal(credit.remainingPercentage, null);
});

test("percentage quotas are averaged per account and their denominators are not summed", () => {
  const percents = [80, 60, 40, 20, 100];
  const accounts = percents.map((remainingPercentage) => ({
    quotas: [
      {
        name: "session",
        used: 100 - remainingPercentage,
        total: 100,
        remainingPercentage,
        isPercentageOnly: true,
      },
    ],
  }));

  const session = one(aggregateProviderQuotas(accounts), "session");
  assert.equal(session.kind, "percentage");
  assert.equal(session.additive, false);
  assert.equal(session.accountCount, 5);
  assert.equal(session.used, null);
  assert.equal(session.total, null);
  assert.equal(session.remaining, null);
  assert.equal(session.remainingPercentage, 60);
});

test("a shared credit balance is not multiplied by the number of accounts", () => {
  const accounts = Array.from({ length: 5 }, () => ({
    quotas: [
      {
        name: "credits",
        isCredits: true,
        currency: "USD",
        remaining: 10,
        total: 0,
        remainingPercentage: 100,
      },
    ],
  }));

  const credits = one(aggregateProviderQuotas(accounts), "credits");
  assert.equal(credits.kind, "shared");
  assert.equal(credits.additive, false);
  assert.equal(credits.accountCount, 5);
  assert.equal(credits.remaining, null);
  assert.equal(credits.total, null);
  assert.equal(credits.remainingPercentage, null);
});

test("absolute rows do not absorb percentage rows of the same window", () => {
  const totals = aggregateProviderQuotas([
    { quotas: [{ name: "credit", unit: "credit", used: 10, total: 100 }] },
    { quotas: [{ name: "credit", unit: "credit", used: 20, total: 100 }] },
    {
      quotas: [
        {
          name: "credit",
          unit: "credit",
          used: 20,
          total: 100,
          remainingPercentage: 80,
          isPercentageOnly: true,
        },
      ],
    },
  ]);

  const rows = byName(totals, "credit");
  assert.equal(rows.length, 2);
  const summed = rows.find((row) => row.kind === "sum");
  const percentage = rows.find((row) => row.kind === "percentage");
  assert.equal(summed?.accountCount, 2);
  assert.equal(summed?.used, 30);
  assert.equal(summed?.total, 200);
  assert.equal(percentage?.accountCount, 1);
  assert.equal(percentage?.total, null);
  assert.equal(percentage?.remainingPercentage, 80);
});

test("a repeated window on one account is counted once", () => {
  const totals = aggregateProviderQuotas([
    {
      quotas: [
        { name: "credit", unit: "credit", used: 10, total: 100 },
        { name: "credit", unit: "credit", used: 10, total: 100 },
      ],
    },
    { quotas: [{ name: "credit", unit: "credit", used: 10, total: 100 }] },
  ]);

  const credit = one(totals, "credit");
  assert.equal(credit.accountCount, 2);
  assert.equal(credit.used, 20);
  assert.equal(credit.total, 200);
});

test("an unlimited flag that survived only on the raw payload is not summed", () => {
  const parsed = parseQuotaData("kiro", {
    quotas: {
      credit: {
        used: 10,
        total: 1000,
        remaining: 990,
        remainingPercentage: 100,
        resetAt: null,
        unlimited: true,
      },
    },
  });
  const accounts = Array.from({ length: 5 }, () => ({
    quotas: withRawUnlimitedFlag(parsed, {
      credit: { unlimited: true, used: 10, total: 1000 },
    }),
  }));

  const credit = one(aggregateProviderQuotas(accounts), "credit");
  assert.equal(credit.kind, "unlimited");
  assert.equal(credit.total, null);
  assert.equal(credit.accountCount, 5);
});

test("provider totals include only visible quota rows from the same provider", () => {
  const totals = providerQuotaTotalsByProvider(
    [
      { id: "kiro-first", provider: "kiro" },
      { id: "kiro-hidden", provider: "kiro" },
      { id: "kiro-second", provider: "kiro" },
      { id: "codex-first", provider: "codex" },
      { id: "no-snapshot", provider: "kiro" },
      { id: "no-provider" },
    ],
    {
      "kiro-first": { quotas: [{ name: "session", used: 5, total: 20 }] },
      "kiro-hidden": { quotas: [{ name: "session", used: 50, total: 100 }] },
      "kiro-second": { quotas: [{ name: "session", used: 10, total: 30 }] },
      "codex-first": { quotas: [{ name: "session", used: 10, total: 100 }] },
      "no-provider": { quotas: [{ name: "session", used: 5, total: 25 }] },
    },
    { "kiro-hidden": { hidden: ["session"] } }
  );

  assert.deepEqual([...totals.keys()], ["kiro", "codex"]);
  const kiro = one(totals.get("kiro") ?? [], "session");
  assert.equal(kiro.accountCount, 2);
  assert.equal(kiro.total, 50);
  assert.equal(kiro.remaining, 35);
  const codex = one(totals.get("codex") ?? [], "session");
  assert.equal(codex.accountCount, 1);
  assert.equal(codex.total, 100);
  assert.equal(codex.remaining, 90);
});

test("combined totals exclude disabled connections from capacity and account count", () => {
  const totals = providerQuotaTotals(
    [
      { id: "active", provider: "kiro", isActive: true },
      { id: "disabled", provider: "kiro", isActive: false },
      { id: "default-active", provider: "kiro" },
    ],
    {
      active: { quotas: [{ name: "credit", used: 10, total: 100 }] },
      disabled: { quotas: [{ name: "credit", used: 90, total: 900 }] },
      "default-active": { quotas: [{ name: "credit", used: 20, total: 200 }] },
    }
  );

  const credit = one(totals, "credit");
  assert.equal(credit.accountCount, 2);
  assert.equal(credit.used, 30);
  assert.equal(credit.total, 300);
  assert.equal(credit.remaining, 270);
  assert.ok(Math.abs((credit.remainingPercentage ?? 0) - 90) < 1e-9);
});

test("combined totals drop connections when only disabled accounts remain", () => {
  const totals = providerQuotaTotals(
    [
      { id: "disabled-a", provider: "kiro", isActive: false },
      { id: "disabled-b", provider: "kiro", isActive: false },
    ],
    {
      "disabled-a": { quotas: [{ name: "credit", used: 10, total: 100 }] },
      "disabled-b": { quotas: [{ name: "credit", used: 20, total: 200 }] },
    }
  );

  assert.deepEqual(totals, []);
});

test("provider totals by provider ignore disabled connections before visibility filtering", () => {
  const totals = providerQuotaTotalsByProvider(
    [
      { id: "kiro-active", provider: "kiro", isActive: true },
      { id: "kiro-disabled", provider: "kiro", isActive: false },
      { id: "kiro-disabled-only", provider: "kiro", isActive: false },
    ],
    {
      "kiro-active": { quotas: [{ name: "session", used: 5, total: 20 }] },
      "kiro-disabled": { quotas: [{ name: "session", used: 50, total: 100 }] },
      "kiro-disabled-only": { quotas: [{ name: "session", used: 90, total: 100 }] },
    },
    { "kiro-disabled": { hidden: ["session"] } }
  );

  assert.deepEqual([...totals.keys()], ["kiro"]);
  const kiro = one(totals.get("kiro") ?? [], "session");
  assert.equal(kiro.accountCount, 1);
  assert.equal(kiro.total, 20);
  assert.equal(kiro.remaining, 15);
});

test("percentage totals use numeric strings and exclude accounts without a reported fraction", () => {
  const totals = aggregateProviderQuotas([
    { quotas: [{ name: "session", isPercentageOnly: true, used: "2", total: "10" }] },
    { quotas: [{ name: "session", remainingPercentage: "40" }] },
    { quotas: [{ name: "session", fractionReported: false, remainingPercentage: "100" }] },
    { quotas: [{ name: "session", isPercentageOnly: true, remainingPercentage: "" }] },
  ]);

  assert.deepEqual(
    totals.map(({ kind, accountCount, remainingPercentage }) => ({
      kind,
      accountCount,
      remainingPercentage,
    })),
    [
      { kind: "percentage", accountCount: 2, remainingPercentage: 60 },
      { kind: "unknown", accountCount: 2, remainingPercentage: null },
    ]
  );
});
