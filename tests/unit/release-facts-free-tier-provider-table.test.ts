import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as prettier from "prettier";
import * as catalog from "../../open-sse/config/freeModelCatalog.ts";
import * as catalogFacts from "../../scripts/release/lib/free-catalog-facts.mjs";
import { normalizeFacts } from "../../scripts/release/facts.mjs";
import {
  formatFreeTierTokens,
  summarizeFreeTierBudget,
} from "../../scripts/docs/readmeFactsFreeTier.mjs";

const REFERENCE = "docs/reference/FREE_TIERS.md";
const { buildFreeTierProviderRows } = catalogFacts;

type Entry = catalog.FreeModelBudget;
type DisplayRow = {
  provider: string;
  freeType: string;
  realTokensPerMonth: string;
  firstMonthCredit: string;
  tos: string;
  models: string;
};

function entry(provider: string, freeType: Entry["freeType"], overrides?: Partial<Entry>): Entry {
  return {
    provider,
    freeType,
    modelId: "model",
    displayName: "Model",
    monthlyTokens: 0,
    creditTokens: 0,
    poolKey: null,
    tos: "ok",
    ...overrides,
  };
}

function build(entries?: Entry[]) {
  const publicTotals = catalog.computePublicFreeHeadline({ entries });
  const budget = summarizeFreeTierBudget(publicTotals, (id: string) => id);
  const rows: DisplayRow[] = buildFreeTierProviderRows({ catalog, entries, budget });
  return { rows, budget, byId: new Map(rows.map((row) => [row.provider, row])) };
}

test("provider rows map every free regime and use the highest-priority regime for mixed offers", () => {
  const { byId } = build([
    entry("daily", "recurring-daily"),
    entry("monthly", "recurring-monthly"),
    entry("uncapped", "recurring-uncapped"),
    entry("credit", "recurring-credit", { creditTokens: 5_000_000 }),
    entry("signup", "one-time-initial"),
    entry("keyless", "keyless"),
    entry("retired", "discontinued", { monthlyTokens: 1_000_000 }),
    entry("mixed", "one-time-initial", { creditTokens: 20_000_000 }),
    entry("mixed", "keyless"),
    entry("mixed", "recurring-credit"),
    entry("mixed", "recurring-uncapped"),
    entry("top", "recurring-uncapped"),
    entry("top", "recurring-monthly"),
    entry("middle", "keyless"),
    entry("middle", "recurring-credit"),
    entry("last", "one-time-initial"),
    entry("last", "keyless"),
  ]);
  for (const [id, freeType, amount] of [
    ["daily", "recurring", "not counted"],
    ["monthly", "recurring", "not counted"],
    ["uncapped", "uncapped", "uncapped\\*"],
    ["credit", "credit (rec.)", "—"],
    ["signup", "signup credit", "—"],
    ["keyless", "keyless", "—"],
    ["mixed", "uncapped", "uncapped\\*"],
    ["top", "recurring", "not counted"],
    ["middle", "credit (rec.)", "—"],
    ["last", "keyless", "—"],
  ]) {
    assert.equal(byId.get(id)?.freeType, freeType, id);
    assert.equal(byId.get(id)?.realTokensPerMonth, amount, id);
  }
  assert.equal(byId.get("mixed")?.firstMonthCredit, "20M");
  assert.equal(byId.has("retired"), false);
});

test("fully gated recurring offers use the first gate and partially gated offers use public rows", () => {
  const gates: Array<[catalog.FreeGate, string]> = [
    ["card", "card"],
    ["deposit", "deposit"],
    ["kyc", "KYC"],
    ["phone", "phone"],
    ["telegram", "Telegram"],
    ["discord", "Discord"],
    ["region", "region"],
    ["invite", "invite"],
    ["waitlist", "waitlist"],
  ];
  const { byId } = build([
    ...gates.map(([gate]) => entry(gate, "recurring-monthly", { gates: [gate] })),
    entry("eligible", "recurring-monthly", { eligibilityGate: "regional-identity" }),
    entry("eligible", "recurring-monthly", { gates: ["card"] }),
    entry("priority", "recurring-credit", { gates: ["waitlist", "discord"] }),
    entry("priority", "recurring-uncapped", { gates: ["phone", "telegram"] }),
    entry("ungated", "recurring-monthly", { gates: ["new-accounts-only"], monthlyTokens: 800_000 }),
    entry("ungated", "recurring-monthly", { gates: ["phone"], monthlyTokens: 99_000_000 }),
    entry("avoid-ungated", "recurring-monthly", { tos: "avoid", monthlyTokens: 1_000_000 }),
    entry("avoid-ungated", "recurring-monthly", { gates: ["phone"], monthlyTokens: 99_000_000 }),
    entry("gated-credit", "recurring-credit", { gates: ["phone"] }),
    entry("gated-avoid", "recurring-monthly", { tos: "avoid", gates: ["card"] }),
    entry("gated-keyless", "keyless", { gates: ["card"] }),
    entry("gated-signup", "one-time-initial", { gates: ["card"] }),
  ]);
  for (const [id, label] of gates) {
    assert.equal(byId.get(id)?.realTokensPerMonth, `behind a ${label} check`, id);
  }
  for (const [id, amount] of [
    ["eligible", "behind a regional identity check"],
    ["priority", "behind a phone check"],
    ["ungated", "~800K (1 per-model caps)"],
    ["avoid-ungated", "not counted (`avoid`)"],
    ["gated-credit", "behind a phone check"],
    ["gated-avoid", "behind a card check"],
    ["gated-keyless", "—"],
    ["gated-signup", "—"],
  ]) {
    assert.equal(byId.get(id)?.realTokensPerMonth, amount, id);
  }
});

test("public monthly amounts dedupe pools, add independent caps and exclude avoid or gated rows", () => {
  const { byId } = build([
    entry("mixed-pools", "recurring-daily", { poolKey: "shared", monthlyTokens: 1_440_000 }),
    entry("mixed-pools", "recurring-monthly", { poolKey: "shared", monthlyTokens: 800_000 }),
    entry("mixed-pools", "recurring-monthly", { poolKey: "second", monthlyTokens: 2_016_000 }),
    entry("mixed-pools", "recurring-monthly", { monthlyTokens: 350_000, tos: "ambiguous" }),
    entry("mixed-pools", "recurring-monthly", { monthlyTokens: 450_000, tos: "caution" }),
    entry("mixed-pools", "recurring-monthly", { monthlyTokens: 20_000_000, tos: "avoid" }),
    entry("mixed-pools", "recurring-monthly", { monthlyTokens: 30_000_000, gates: ["deposit"] }),
    entry("mixed-pools", "discontinued", { monthlyTokens: 10_000_000 }),
    entry("below-million", "recurring-monthly", { monthlyTokens: 800_000, poolKey: "small" }),
    entry("above-million", "recurring-monthly", { monthlyTokens: 1_440_000, poolKey: "medium" }),
    entry("above-ten", "recurring-monthly", { monthlyTokens: 22_700_000, poolKey: "large" }),
    entry("avoid", "recurring-daily", { monthlyTokens: 4_000_000, tos: "avoid" }),
    entry("avoid", "recurring-monthly", { monthlyTokens: 5_000_000, tos: "avoid" }),
    entry("avoid", "one-time-initial"),
  ]);
  assert.deepEqual(byId.get("mixed-pools"), {
    provider: "mixed-pools",
    freeType: "recurring",
    realTokensPerMonth: "~4.3M (2 per-model caps)",
    firstMonthCredit: "—",
    tos: "avoid",
    models: "7",
  });
  assert.equal(byId.get("below-million")?.realTokensPerMonth, "~800K");
  assert.equal(byId.get("above-million")?.realTokensPerMonth, "~1.4M");
  assert.equal(byId.get("above-ten")?.realTokensPerMonth, "~23M");
  assert.equal(byId.get("avoid")?.realTokensPerMonth, "not counted (`avoid`)");
});

test("signup credits use public pool maxima and mixed ToS uses the most cautious verdict", () => {
  const { byId, budget } = build([
    entry("mixed", "one-time-initial", { creditTokens: 2_400_000, poolKey: "first" }),
    entry("mixed", "one-time-initial", { creditTokens: 1_440_000, poolKey: "first" }),
    entry("mixed", "one-time-initial", { creditTokens: 1_056_000, poolKey: "second" }),
    entry("mixed", "one-time-initial", { creditTokens: 30_000_000, tos: "avoid" }),
    entry("mixed", "one-time-initial", { creditTokens: 50_000_000, gates: ["card"] }),
    entry("avoid", "one-time-initial", { creditTokens: 5_000_000, tos: "avoid" }),
    entry("gated", "one-time-initial", { creditTokens: 8_000_000, gates: ["telegram"] }),
    entry("caution", "keyless", { tos: "ambiguous" }),
    entry("caution", "keyless", { tos: "caution", modelId: "other" }),
    entry("ambiguous", "keyless", { tos: "unknown" }),
    entry("ambiguous", "keyless", { tos: "ambiguous", modelId: "other" }),
    entry("unknown", "keyless"),
    entry("unknown", "keyless", { tos: "unknown", modelId: "other" }),
    entry("ok", "keyless"),
    entry("ok", "discontinued", { tos: "avoid", modelId: "other" }),
  ]);
  assert.deepEqual(budget.oneTime, [
    { provider: "mixed", v: 2_400_000 },
    { provider: "mixed", v: 1_056_000 },
  ]);
  assert.equal(byId.get("mixed")?.firstMonthCredit, "3.5M");
  assert.equal(byId.get("avoid")?.firstMonthCredit, "—");
  assert.equal(byId.get("gated")?.firstMonthCredit, "—");
  for (const verdict of ["caution", "ambiguous", "unknown", "ok"]) {
    assert.equal(byId.get(verdict)?.tos, verdict);
  }
  assert.equal(byId.get("ok")?.models, "1");
});

test("provider table orders all six groups by exact balances and breaks ties by id code unit", () => {
  const { rows } = build([
    entry("a-keyless", "keyless"),
    entry("Z-keyless", "keyless"),
    entry("a-signup-zero", "one-time-initial"),
    entry("Z-signup-zero", "one-time-initial"),
    entry("a-signup-small", "one-time-initial", { creditTokens: 2_400_000 }),
    entry("a-signup-large", "one-time-initial", { creditTokens: 2_401_000 }),
    entry("Z-signup-large", "one-time-initial", { creditTokens: 2_401_000 }),
    entry("a-credit", "recurring-credit"),
    entry("Z-credit", "recurring-credit"),
    entry("a-recurring", "recurring-monthly"),
    entry("Z-recurring", "recurring-monthly"),
    entry("a-uncapped", "recurring-uncapped"),
    entry("Z-uncapped", "recurring-uncapped"),
    entry("a-uncapped-small", "recurring-uncapped"),
    entry("a-uncapped-small", "one-time-initial", { creditTokens: 1_440_000 }),
    entry("a-uncapped-large", "recurring-uncapped"),
    entry("a-uncapped-large", "one-time-initial", { creditTokens: 1_441_000 }),
    entry("Z-uncapped-large", "recurring-uncapped"),
    entry("Z-uncapped-large", "one-time-initial", { creditTokens: 1_441_000 }),
    entry("a-pool-small", "recurring-daily", { monthlyTokens: 3_450_000 }),
    entry("a-pool-large", "recurring-daily", { monthlyTokens: 3_456_000 }),
    entry("Z-pool-large", "recurring-daily", { monthlyTokens: 3_456_000, poolKey: "shared" }),
  ]);
  assert.deepEqual(
    rows.map(({ provider }) => provider),
    [
      "Z-pool-large",
      "a-pool-large",
      "a-pool-small",
      "Z-uncapped-large",
      "a-uncapped-large",
      "a-uncapped-small",
      "Z-uncapped",
      "a-uncapped",
      "Z-recurring",
      "a-recurring",
      "Z-credit",
      "a-credit",
      "Z-signup-large",
      "a-signup-large",
      "a-signup-small",
      "Z-signup-zero",
      "a-signup-zero",
      "Z-keyless",
      "a-keyless",
    ]
  );
});

test("the live catalog publishes the expected provider rows, public pools and signup credits", async () => {
  const { fmtTokens } = await import("../../scripts/docs/gen-readme-free-tier-budget.mjs");
  for (const tokens of [
    500, 800_000, 999_499, 999_500, 1_440_000, 9_999_999, 22_700_000, 999_600_000, 1.62e9,
  ]) {
    assert.equal(formatFreeTierTokens(tokens), fmtTokens(tokens), String(tokens));
  }
  const { rows, budget, byId } = build();
  const poolIds = new Set(budget.pools.map(({ provider }: { provider: string }) => provider));
  const tildeRows = rows.filter(({ realTokensPerMonth }) => realTokensPerMonth.startsWith("~"));
  // W05b: 57 → 56 provider rows after Liquid leaves the free-model table.
  // Radar v2 plan 09 W01 adds four providers, including two with recurring quotas.
  assert.equal(rows.length, 60);
  assert.equal(budget.pools.length, 23);
  assert.equal(tildeRows.length, 23);
  for (const id of ["zylo-api", "requesty", "routeway", "gitlawb", "onomeo", "dgrid", "naga-ac"]) {
    assert.ok(byId.get(id)?.realTokensPerMonth.startsWith("~"), id);
  }
  assert.equal(byId.has("uncloseai"), false);
  assert.equal(byId.has("api-airforce"), false);
  assert.equal(byId.get("aion")?.realTokensPerMonth, "behind a card check");
  assert.ok(rows.length > budget.pools.length);
  assert.deepEqual(new Set(tildeRows.map(({ provider }) => provider)), poolIds);
  for (const row of rows) {
    const tokens = budget.oneTime
      .filter(({ provider }: { provider: string }) => provider === row.provider)
      .reduce((sum: number, { v }: { v: number }) => sum + v, 0);
    assert.equal(row.firstMonthCredit, tokens ? fmtTokens(tokens) : "—", row.provider);
  }
});

test("the live table differs from the hand-maintained table only in the recorded rows", async () => {
  const { locateFreeTierProviderTable, renderFreeTierProviderTable } =
    await import("../../scripts/docs/freeTierProviderTable.mjs");
  const content = readFileSync(REFERENCE, "utf8");
  const table = locateFreeTierProviderTable(content);
  assert.ok(!table.error, table.error);
  const { rows } = build();
  const rendered = renderFreeTierProviderTable(rows);
  const current = content.slice(table.start, table.end);
  // The next derived refresh replaces the legacy table. Accept the exact generated result too.
  if (current === rendered) return;
  const cellsByProvider = (text: string) =>
    new Map(
      text
        .split("\n")
        .slice(2)
        .map((line) => {
          const [id, ...cells] = line
            .slice(1, -1)
            .split("|")
            .map((cell) => cell.trim());
          return [id.slice(1, -1), cells] as const;
        })
    );
  const oldRows = cellsByProvider(current);
  const newRows = cellsByProvider(rendered);
  assert.equal(oldRows.size, 66);
  const ids = [...new Set([...oldRows.keys(), ...newRows.keys()])];
  const differences = Object.fromEntries(
    ids.flatMap((id) => {
      const before = oldRows.get(id);
      const after = newRows.get(id);
      return JSON.stringify(before) === JSON.stringify(after) ? [] : [[id, { before, after }]];
    })
  );
  assert.deepEqual(differences, {
    "api-airforce": {
      before: ["recurring", "~24M", "—", "caution", "5"],
      after: undefined,
    },
    "cloudflare-ai": {
      before: ["recurring", "~23M", "—", "caution", "8"],
      after: ["recurring", "~23M", "—", "caution", "6"],
    },
    xkiro: {
      before: ["recurring", "~15M", "—", "caution", "9"],
      after: ["recurring", "~15M", "—", "caution", "38"],
    },
    openrouter: {
      before: ["recurring", "~1.2M", "—", "caution", "1"],
      after: ["recurring", "~1.2M", "—", "caution", "10"],
    },
    "glm-cn": { before: ["uncapped", "uncapped\\*", "20M", "ok", "4"], after: undefined },
    agnes: { before: ["uncapped", "uncapped\\*", "—", "ok", "3"], after: undefined },
    "agnes-cn": { before: ["uncapped", "uncapped\\*", "—", "ok", "3"], after: undefined },
    aion: {
      before: ["uncapped", "behind a card check", "—", "ok", "4"],
      after: ["recurring", "behind a card check", "—", "ok", "6"],
    },
    baidu: { before: ["uncapped", "uncapped\\*", "—", "caution", "1"], after: undefined },
    "kilo-gateway": {
      before: ["uncapped", "uncapped\\*", "—", "caution", "12"],
      after: ["uncapped", "uncapped\\*", "—", "caution", "4"],
    },
    coze: { before: ["recurring", "not counted (`avoid`)", "—", "avoid", "1"], after: undefined },
    "inference-net": {
      before: ["recurring", "not counted", "—", "caution", "3"],
      after: undefined,
    },
    // W05b: retirement and free-access classifications measured on 2026-12-04.
    nvidia: {
      before: ["uncapped", "uncapped\\*", "—", "caution", "3"],
      after: ["uncapped", "uncapped\\*", "—", "caution", "1"],
    },
    nlpcloud: {
      before: ["recurring", "not counted (`avoid`)", "—", "avoid", "1"],
      after: ["uncapped", "uncapped\\*", "—", "avoid", "1"],
    },
    cerebras: {
      before: ["signup credit", "—", "—", "caution", "2"],
      after: ["signup credit", "—", "—", "caution", "1"],
    },
    publicai: {
      before: ["signup credit", "—", "—", "caution", "3"],
      after: ["signup credit", "—", "—", "caution", "2"],
    },
    iflytek: {
      before: ["keyless", "—", "—", "avoid", "1"],
      after: ["uncapped", "uncapped\\*", "—", "avoid", "1"],
    },
    liquid: { before: ["keyless", "—", "—", "unknown", "1"], after: undefined },
    sparkdesk: {
      before: ["keyless", "—", "—", "caution", "1"],
      after: ["uncapped", "uncapped\\*", "—", "caution", "1"],
    },
    reka: { before: ["recurring", "not counted", "—", "caution", "2"], after: undefined },
    doubao: {
      before: ["signup credit", "—", "15M", "ambiguous", "1"],
      after: ["signup credit", "—", "—", "ambiguous", "3"],
    },
    longcat: { before: ["signup credit", "—", "10M", "caution", "1"], after: undefined },
    deepseek: { before: ["signup credit", "—", "5M", "ok", "2"], after: undefined },
    hyperbolic: { before: ["signup credit", "—", "5M", "ok", "8"], after: undefined },
    nscale: { before: ["signup credit", "—", "5M", "caution", "6"], after: undefined },
    deepinfra: { before: ["signup credit", "—", "1M", "caution", "22"], after: undefined },
    qoder: {
      before: ["signup credit", "—", "1M", "caution", "9"],
      after: ["signup credit", "—", "—", "caution", "1"],
    },
    scaleway: {
      before: ["signup credit", "—", "1M", "ok", "6"],
      after: ["signup credit", "—", "—", "ok", "3"],
    },
    novita: { before: ["signup credit", "—", "500K", "caution", "1"], after: undefined },
    fireworks: { before: ["signup credit", "—", "—", "avoid", "10"], after: undefined },
    nebius: { before: ["signup credit", "—", "—", "caution", "1"], after: undefined },
    vertex: {
      before: ["signup credit", "—", "—", "caution", "16"],
      after: ["signup credit", "—", "—", "caution", "5"],
    },
    agy: {
      before: ["keyless", "—", "—", "avoid", "9"],
      after: ["keyless", "—", "—", "avoid", "3"],
    },
    blackbox: { before: ["keyless", "—", "—", "avoid", "6"], after: undefined },
    friendliai: { before: ["keyless", "—", "—", "avoid", "2"], after: undefined },
    pollinations: { before: ["keyless", "—", "—", "caution", "24"], after: undefined },
    plugsky: { before: undefined, after: ["recurring", "~7.5M", "—", "caution", "2"] },
    kenari: { before: undefined, after: ["recurring", "~1.2M", "—", "caution", "15"] },
    kiosapi: { before: undefined, after: ["recurring", "~1.2M", "—", "caution", "3"] },
    "meganova-ai": { before: undefined, after: ["recurring", "~1.2M", "—", "caution", "8"] },
    septor: { before: undefined, after: ["recurring", "~1.2M", "—", "caution", "47"] },
    "free-ai": { before: undefined, after: ["recurring", "~800K", "—", "ok", "10"] },
    gizmo: { before: undefined, after: ["uncapped", "behind a region check", "—", "caution", "6"] },
    nara: {
      before: undefined,
      after: ["recurring", "behind a Telegram check", "—", "caution", "1"],
    },
    navy: {
      before: undefined,
      after: ["recurring", "behind a Discord check", "—", "caution", "5"],
    },
    byteplus: { before: undefined, after: ["signup credit", "—", "—", "caution", "14"] },
    crazyrouter: { before: undefined, after: ["signup credit", "—", "—", "caution", "1"] },
    dreamprompting: { before: undefined, after: ["recurring", "~15M", "—", "caution", "1"] },
    rewind: { before: undefined, after: ["recurring", "~150K", "—", "caution", "1"] },
    "siliconflow-cn": {
      before: undefined,
      after: ["uncapped", "behind a KYC check", "—", "caution", "2"],
    },
  });
  // Rows that are identical in both tables keep their relative order.
  assert.deepEqual(
    [...newRows.keys()].filter((id) => !(id in differences)),
    [...oldRows.keys()].filter((id) => !(id in differences))
  );
});

test("snapshot normalization registers provider rows after the established code facts", () => {
  const code = normalizeFacts({
    code: { aFutureKey: true, freeTierProviderRows: [], publicFreeTierBudget: {} },
  }).code;
  assert.deepEqual(Object.keys(code), [
    "publicFreeTierBudget",
    "freeTierProviderRows",
    "aFutureKey",
  ]);
  assert.deepEqual(normalizeFacts({ code: { publicFreeTierBudget: {} } }).code, {
    publicFreeTierBudget: {},
  });
});

test("the rendered provider table including escaped punctuation is already Prettier-formatted", async () => {
  const { renderFreeTierProviderTable } =
    await import("../../scripts/docs/freeTierProviderTable.mjs");
  const { rows } = build();
  const table = renderFreeTierProviderTable(rows);
  const options = await prettier.resolveConfig(REFERENCE);
  const format = (text: string) => prettier.format(text, { ...options, filepath: REFERENCE });
  assert.equal(await format(table), table + "\n");
  const short = renderFreeTierProviderTable(rows.filter(({ provider }) => provider === "glm-cn"));
  assert.equal(await format(short), short + "\n");
});
