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
  // W06: 56 → 58 provider rows and 21 → 23 public pools.
  // W07: 58 → 62 provider rows. Uncapped access adds no public pool.
  // W08: 62 → 66 provider rows. Signup credits add no recurring pool.
  // W08z: 66 → 67 provider rows. Z.AI adds no public pool.
  // W09 adds six rows, including three public pools.
  // W10 adds one row with the Inferbase public pool.
  // W11 adds one row with the JamAI Base public pool.
  // Radar v2 plan 09 W01 adds four provider rows and two public pools.
  // W12 adds five gated providers and retires the glm and Baichuan offers: 79 → 82.
  // W16 adds the GonkaRouter signup credit.
  // W18 adds one row and one public pool for Hanzo: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  // 2026-12-10: OVHcloud's anonymous tier is one request per model, IP and year, so its row leaves: 84 → 83.
  // W15 adds the Nabh Cloud row: 83 → 84.
  // W23 adds the Merkium and Gonka Broker rows; neither adds a public pool: 84 → 86.
  // #23022 adds the Kilo Code row; its uncapped pool adds no public pool: 86 → 87.
  // Logfare shut down 2026-12-17 and its row leaves the catalog: 87 → 86.
  // Moondream adds its monthly dollar credit row; it adds no public pool: 86 → 87.
  // MonsterAPI is retired and its signup row leaves the catalog: 87 → 86.
  assert.equal(rows.length, 86);
  assert.equal(budget.pools.length, 31);
  assert.equal(tildeRows.length, 31);
  for (const id of ["zylo-api", "requesty", "routeway", "gitlawb", "onomeo", "dgrid", "naga-ac"]) {
    assert.ok(byId.get(id)?.realTokensPerMonth.startsWith("~"), id);
  }
  assert.equal(byId.has("uncloseai"), false);
  assert.equal(byId.has("api-airforce"), false);
  assert.equal(byId.get("aion")?.realTokensPerMonth, "behind a card check");
  assert.equal(byId.get("dahl")?.firstMonthCredit, "100M");
  assert.equal(byId.get("regolo")?.firstMonthCredit, "30M");
  assert.equal(byId.get("gonkarouter")?.firstMonthCredit, "1M");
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
  const ids = [...new Set([...oldRows.keys(), ...newRows.keys()])];
  const differences = Object.fromEntries(
    ids.flatMap((id) => {
      const before = oldRows.get(id);
      const after = newRows.get(id);
      return JSON.stringify(before) === JSON.stringify(after) ? [] : [[id, { before, after }]];
    })
  );
  // W15 adds the Nabh Cloud row with access but no token allowance.
  const nabhCloud = { before: undefined, after: ["recurring", "not counted", "—", "caution", "1"] };
  // #19940 adds three documented Gemini Flash IDs.
  const gemini = {
    before: ["uncapped", "uncapped\\*", "—", "caution", "4"],
    after: ["uncapped", "uncapped\\*", "—", "caution", "7"],
  };
  // W23 adds the Merkium and Gonka Broker rows.
  const w23 = {
    merkium: { before: undefined, after: ["uncapped", "uncapped\\*", "—", "ok", "7"] },
    "gonka-broker": {
      before: undefined,
      after: ["recurring", "behind a phone check", "—", "ok", "3"],
    },
  };
  // #23022 adds the Kilo Code row and six NVIDIA models.
  const pr23022 = {
    nvidia: {
      before: ["uncapped", "uncapped\\*", "—", "caution", "1"],
      after: ["uncapped", "uncapped\\*", "—", "caution", "7"],
    },
    kilocode: { before: undefined, after: ["uncapped", "uncapped\\*", "—", "caution", "12"] },
  };
  // Moondream's monthly dollar credit has no token figure.
  const moondream = { before: undefined, after: ["credit (rec.)", "—", "—", "caution", "1"] };
  // #25178: Synap402's recurring quota went from 50,000 to 30,000 tokens a day.
  const synap = {
    before: ["recurring", "~1.5M", "—", "caution", "1"],
    after: ["recurring", "~900K", "—", "caution", "1"],
  };
  if (oldRows.has("moondream") && oldRows.has("monsterapi")) {
    // The v3.8.57 refresh wrote the generated table with every row. MonsterAPI is retired, so its
    // row stays there only until the next derived refresh.
    assert.deepEqual(differences, {
      monsterapi: { before: ["signup credit", "—", "—", "ambiguous", "1"], after: undefined },
    });
  } else if (oldRows.size === 86 && oldRows.has("kilocode") && !oldRows.has("logfare")) {
    // The latest derived table already includes #23022, #19940 and Logfare retirement.
    assert.deepEqual(differences, { moondream, synap });
  } else if (oldRows.size === 87) {
    // The 2026-12-17 derived refresh wrote the generated table through the #23022 rows.
    // Logfare shut down the same day, so its row is the only difference until the next refresh.
    assert.deepEqual(differences, {
      gemini,
      moondream,
      logfare: {
        before: ["recurring", "behind a Discord check", "—", "caution", "4"],
        after: undefined,
      },
    });
  } else if (oldRows.size === 86) {
    // A derived refresh wrote the generated table through the W23 rows.
    // Logfare shut down 2026-12-17: its catalog row leaves, so the hand-written
    // table (still carrying the row until the next derived refresh) differs by it.
    assert.deepEqual(differences, {
      gemini,
      moondream,
      ...pr23022,
      logfare: {
        before: ["recurring", "behind a Discord check", "—", "caution", "4"],
        after: undefined,
      },
    });
  } else if (oldRows.size === 84) {
    // The 2026-12-13 derived refresh wrote the generated table through the Nabh Cloud row.
    assert.deepEqual(differences, { gemini, moondream, ...w23, ...pr23022 });
  } else if (oldRows.size === 83) {
    // The release base's derived refresh includes the OVHcloud and AI Horde corrections.
    assert.deepEqual(differences, {
      gemini,
      moondream,
      "nabh-cloud": nabhCloud,
      ...w23,
      ...pr23022,
    });
  } else {
    // The derived refresh (#22367) wrote the generated table with every row through MartLLM and the
    // Antigravity roster (74 rows). W11 adds JamAI Base.
    assert.equal(oldRows.size, 74);
    // W11, Radar v2 plan 09 W01, W12, W16, W18 and the 2026-12-10 OVHcloud and AI Horde
    // corrections account for the differences from the refreshed table.
    assert.deepEqual(differences, {
      gemini,
      moondream,
      // 2026-12-10: https://oai.endpoints.kepler.ai.cloud.ovh.net answers x-ratelimit-limit-year: 1.
      ovhcloud: { before: ["keyless", "—", "—", "ok", "5"], after: undefined },
      // 2026-12-10: https://aihorde.net/api/v2/status/models?type=text has no worker for Qwen Flash Next.
      aihorde: {
        before: ["keyless", "—", "—", "ok", "3"],
        after: ["keyless", "—", "—", "ok", "2"],
      },
      // W18: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
      hanzo: { before: undefined, after: ["recurring", "~1.2M", "—", "caution", "1"] },
      jamaibase: { before: undefined, after: ["recurring", "~3M", "—", "ambiguous", "1"] },
      crazyrouter: { before: undefined, after: ["signup credit", "—", "—", "caution", "1"] },
      dreamprompting: { before: undefined, after: ["recurring", "~15M", "—", "caution", "1"] },
      rewind: { before: undefined, after: ["recurring", "~150K", "—", "caution", "1"] },
      "siliconflow-cn": {
        before: undefined,
        after: ["uncapped", "behind a KYC check", "—", "caution", "2"],
      },
      glm: { before: ["uncapped", "uncapped\\*", "—", "ok", "2"], after: undefined },
      baichuan: { before: ["signup credit", "—", "—", "ambiguous", "1"], after: undefined },
      bigmodel: {
        before: undefined,
        after: ["uncapped", "behind a phone check", "—", "caution", "6"],
      },
      gigachat: {
        before: undefined,
        after: ["recurring", "behind a phone check", "—", "caution", "2"],
      },
      logfare: {
        before: undefined,
        after: ["recurring", "behind a Discord check", "—", "caution", "4"],
      },
      alibaba: { before: undefined, after: ["signup credit", "—", "—", "caution", "2"] },
      "alibaba-cn": { before: undefined, after: ["signup credit", "—", "—", "caution", "3"] },
      gonkarouter: { before: undefined, after: ["signup credit", "—", "1M", "caution", "3"] },
      "nabh-cloud": nabhCloud,
      ...w23,
      ...pr23022,
    });
  }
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
