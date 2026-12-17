import test from "node:test";
import assert from "node:assert/strict";

import { resolveAntigravityQuotaGroups } from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/AntigravityQuotaGroups.tsx";

test("resolveAntigravityQuotaGroups returns rawGroups when already provided", () => {
  const rawGroups = [
    {
      id: "gemini",
      displayName: "Gemini Models",
      windows: { session: { remainingPercentage: 80 } },
      models: ["gemini-3.8-flash-high"],
    },
  ];

  const result = resolveAntigravityQuotaGroups(rawGroups, []);
  assert.equal(result.length, 1);
  assert.equal(result[0].id, "gemini");
  assert.equal(result[0].windows?.session?.remainingPercentage, 80);
});

test("resolveAntigravityQuotaGroups synthesizes groups from cached flat quotas", () => {
  const quotas = [
    {
      name: "gemini_session",
      remainingPercentage: 74,
      resetAt: new Date(Date.now() + 60_000).toISOString(),
    },
    {
      name: "gemini_weekly",
      remainingPercentage: 36,
      resetAt: new Date(Date.now() + 604_800_000).toISOString(),
    },
    { modelKey: "gemini-3.8-flash-high", remainingPercentage: 74 },
    { modelKey: "gemini-3.8-flash-medium", remainingPercentage: 74 },
    {
      name: "claude_gpt_session",
      remainingPercentage: 92,
      resetAt: new Date(Date.now() + 60_000).toISOString(),
    },
    {
      name: "claude_gpt_weekly",
      remainingPercentage: 68,
      resetAt: new Date(Date.now() + 604_800_000).toISOString(),
    },
    { modelKey: "claude-sonnet-4-6", remainingPercentage: 92 },
  ];

  const result = resolveAntigravityQuotaGroups([], quotas);
  assert.equal(result.length, 2);

  const gemini = result.find((g) => g.id === "gemini");
  assert.ok(gemini);
  assert.equal(gemini.windows?.session?.remainingPercentage, 74);
  assert.equal(gemini.windows?.weekly?.remainingPercentage, 36);
  assert.deepEqual(gemini.models, ["gemini-3.8-flash-high", "gemini-3.8-flash-medium"]);

  const claude = result.find((g) => g.id === "claude_gpt");
  assert.ok(claude);
  assert.equal(claude.windows?.session?.remainingPercentage, 92);
  assert.equal(claude.windows?.weekly?.remainingPercentage, 68);
  assert.deepEqual(claude.models, ["claude-sonnet-4-6"]);
});

test("a model balance is not a five-hour family balance", () => {
  const model = { modelKey: "gemini-3.7-flash-high", remainingPercentage: 80 };
  assert.deepEqual(resolveAntigravityQuotaGroups([], [model]), []);
  const result = resolveAntigravityQuotaGroups(undefined, [
    model,
    { name: "gemini_weekly", remainingPercentage: 36 },
    { name: "gemini_4_argon_session", remainingPercentage: 12 },
    { name: "gemini-4-carbon-high", remainingPercentage: 98 },
  ]);
  assert.equal(result[0].windows?.session, undefined);
  assert.equal(result[0].windows?.weekly?.remainingPercentage, 36);
  assert.deepEqual(result[0].models, [model.modelKey]);
  assert.equal(result[1].id, "gemini_4_argon");
  assert.equal(result[1].windows?.session?.remainingPercentage, 12);
  assert.deepEqual(result[1].models, ["gemini-4-carbon-high"]);
});

test("expired or unknown group readings cannot mask current flat windows", () => {
  const result = resolveAntigravityQuotaGroups(
    [
      {
        id: "gemini",
        displayName: "Gemini",
        windows: {
          session: { remainingPercentage: 0, resetAt: new Date(Date.now() - 1000).toISOString() },
          weekly: { remainingPercentage: 100, fractionReported: false },
        },
      },
    ],
    [{ name: "gemini_weekly", remainingPercentage: 12.5 }]
  );
  assert.equal(result[0].windows?.session, undefined);
  assert.equal(result[0].windows?.weekly?.remainingPercentage, 12.5);
});

test("quota groups expire retained readings using the same clock as the card", () => {
  const rows = [{ name: "claude_gpt_session", remainingPercentage: 0, retainedUntil: 2000 }];
  const before = resolveAntigravityQuotaGroups([], rows, 1999);
  assert.equal(before[0]?.windows?.session?.remainingPercentage, 0);
  assert.deepEqual(resolveAntigravityQuotaGroups([], rows, 2000), []);
});
