import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  catalogFingerprint,
  validateCatalogEvidence,
} from "../../scripts/check/freeCatalogEvidence.mjs";

import { FREE_CATALOG_CURATED_AT } from "@omniroute/open-sse/config/freeModelCatalog.data.ts";
import { FREE_TIER_BUDGETS } from "@omniroute/open-sse/config/freeTierCatalog.ts";
import {
  FREE_MODEL_BUDGETS,
  FREE_QUOTA_UNIT,
  FREE_TIER_BOOSTS,
  RETIRED_FREE_ROWS,
  grantsFreeAccess,
  resolveFreeQuotaUnit,
  computePublicFreeHeadline,
  computeRowSumMirror,
  formatTokenHeadline,
  freeTypesInBucket,
  isCountingGated,
  isSocialGated,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import {
  computeFreeCatalogCounts,
  resolveFreeAccessType,
} from "@omniroute/open-sse/config/freeModelCatalog.counts.ts";
import { FREE_TIER_PROVIDER_SET } from "@omniroute/open-sse/config/freeTierProviders.ts";
import { isCatalogFreeModel } from "@/shared/utils/freeModels.ts";
import { membershipFromProviderConstants } from "./_helpers/providerAccessMembership.ts";
import { PROVIDER_EXPECTATIONS } from "./free-provider-coverage.expectations.ts";

/**
 * Pinned at the November 2026 re-audit. A later catalog PR that moves these numbers updates them
 * in the same PR and shows the arithmetic in its body.
 *
 * Sources were reopened on 2026-11-23; each block of `open-sse/config/freeModelCatalog.data.ts`
 * carries the URL and the quoted line in its `// evidence:` comment.
 */
const rows = (provider: string) => FREE_MODEL_BUDGETS.filter((m) => m.provider === provider);
const live = (provider: string) => rows(provider).filter((m) => m.freeType !== "discontinued");
const retired = (provider: string) => rows(provider).filter((m) => m.freeType === "discontinued");
const ids = (list: Array<{ modelId: string }>) => list.map((m) => m.modelId).sort();

function assertRetired(provider: string, modelIds?: string[]) {
  const list = modelIds
    ? rows(provider).filter((m) => modelIds.includes(m.modelId))
    : rows(provider);
  assert.ok(list.length > 0, `${provider} keeps its retired rows for at least one release`);
  if (modelIds) assert.deepEqual(ids(list), [...modelIds].sort(), `${provider} retired ids`);
  for (const m of list) {
    assert.equal(m.freeType, "discontinued", `${provider}/${m.modelId}`);
    assert.equal(m.monthlyTokens, 0, `${provider}/${m.modelId}`);
    assert.equal(m.creditTokens, 0, `${provider}/${m.modelId}`);
  }
}

function assertLive(
  provider: string,
  modelIds: string[],
  expected: { monthlyTokens: number; poolKey: string | null; freeType?: string }
) {
  assert.deepEqual(ids(live(provider)), [...modelIds].sort(), `${provider} live ids`);
  for (const m of live(provider)) {
    assert.equal(m.monthlyTokens, expected.monthlyTokens, `${provider}/${m.modelId}`);
    assert.equal(m.poolKey, expected.poolKey, `${provider}/${m.modelId}`);
    if (expected.freeType) assert.equal(m.freeType, expected.freeType, `${provider}/${m.modelId}`);
  }
}

// --- Ended offers -------------------------------------------------------------------------

test("mistral: the free mode has no API access; the 5-row pool is retired", () => {
  assertRetired("mistral");
  assert.equal(rows("mistral").length, 5);
  assert.ok(rows("mistral").every((m) => m.poolKey === "mistral"));
});

test("nara: Agnes 2.5 Flash returns with a Telegram-gated 7M daily quota", () => {
  // https://router.bynara.id/api/plans and https://router.bynara.id/docs (2026-11-27).
  assertLive("nara", ["agnes-2.5-flash"], {
    monthlyTokens: 210_000_000,
    poolKey: "nara-free",
    freeType: "recurring-daily",
  });
  assert.deepEqual(live("nara")[0].gates, ["telegram"]);
  assertRetired("nara", PROVIDER_EXPECTATIONS.nara.discontinued);
  assert.equal(rows("nara").length, 8);
  assert.ok(rows("nara").every((m) => m.poolKey === "nara-free"));
  assert.ok(FREE_TIER_PROVIDER_SET.has("nara"));
  assert.ok(isCatalogFreeModel("nara", "agnes-2.5-flash"));
  for (const m of retired("nara")) assert.ok(!isCatalogFreeModel("nara", m.modelId));
});

test("navy: the published 150K daily pool is available through Discord sign-in", () => {
  const pool = live("navy").find((m) => m.modelId === "shared-pool");
  assert.equal(pool?.poolKey, "navy-free");
  assert.equal(pool.monthlyTokens, 4_500_000);
  assert.deepEqual(pool.gates, ["discord"]);
  assert.ok(FREE_TIER_PROVIDER_SET.has("navy"));
  for (const m of live("navy")) {
    assert.equal(isCatalogFreeModel("navy", m.modelId), true, m.modelId);
  }
});

test("llm7: the limits page is gone and every listed model is paid; the pool is retired", () => {
  assertRetired("llm7");
  assert.equal(rows("llm7").length, 4);
  assert.equal(live("llm7").length, 0);
  assert.ok(rows("llm7").every((m) => m.poolKey === "llm7-free"));
});

test("bluesminds, arcee-ai, huggingface and huggingchat offer no free quota any more", () => {
  assertRetired("bluesminds");
  assert.equal(rows("bluesminds").length, 22);
  assertRetired("arcee-ai", ["arcee-ai/trinity-large-preview:free"]);
  assertRetired("huggingface");
  assert.equal(rows("huggingface").length, 6);
  assertRetired("huggingchat");
  assert.equal(rows("huggingchat").length, 24);
});

test("ainative, StepFun and Predibase ended their offers, and Routeway retired eight ids", () => {
  assertRetired("ainative");
  assert.equal(rows("ainative").length, 7);
  // https://api.routeway.ai/v1/models (2026-11-27): eight old ids retired, seven live replacements.
  assertRetired("routeway", PROVIDER_EXPECTATIONS.routeway.discontinued);
  assert.equal(rows("routeway").length, 15);
  assertRetired("stepfun", ["step-1v"]);
  assertRetired("predibase", ["llama-3.3-70b"]);
});

// --- Corrected quotas and dead ids ----------------------------------------------------------

test("xkiro: 38 live chat ids share 500K tokens per day", () => {
  // https://api.xkiro.com/v1/models and https://xkiro.com/ (2026-11-27).
  assertLive("xkiro", ids(PROVIDER_EXPECTATIONS.xkiro.live), {
    monthlyTokens: 15_000_000,
    poolKey: "xkiro-free",
    freeType: "recurring-daily",
  });
  assertRetired("xkiro", PROVIDER_EXPECTATIONS.xkiro.discontinued);
  assert.equal(retired("xkiro").length, 21);
});

test("groq: four models at 200K TPD; qwen/qwen3.6-27b was deprecated", () => {
  assertLive(
    "groq",
    [
      "openai/gpt-oss-120b",
      "openai/gpt-oss-20b",
      "openai/gpt-oss-safeguard-20b",
      "qwen/qwen3.8-27b",
    ],
    { monthlyTokens: 6_000_000, poolKey: null, freeType: "recurring-daily" }
  );
  assertRetired("groq", ["qwen/qwen3.6-27b"]);
});

test("cloudflare-ai: 10,000 neurons/day priced on glm-4.7-flash; four IDs are discontinued", () => {
  const byId = new Map(rows("cloudflare-ai").map((m) => [m.modelId, m]));
  assert.equal(byId.get("@cf/zai-org/glm-4.7-flash")?.monthlyTokens, 22_700_000);
  assert.equal(byId.get("@cf/meta/llama-3.3-70b-instruct-fp8-fast")?.monthlyTokens, 0);
  assertRetired("cloudflare-ai", PROVIDER_EXPECTATIONS["cloudflare-ai"].discontinued);
  assert.ok(live("cloudflare-ai").every((m) => m.poolKey === "cloudflare-ai"));
  assert.equal(FREE_QUOTA_UNIT["cloudflare-ai"], "neurons");
});

test("sambanova: 20 requests a day on the two models left in the free table", () => {
  assertLive("sambanova", ["gpt-oss-120b", "gemma-4-31B-it"], {
    monthlyTokens: 480_000,
    poolKey: "sambanova",
    freeType: "recurring-daily",
  });
  assertRetired("sambanova", ["DeepSeek-V3.1", "DeepSeek-V3.2", "Meta-Llama-3.3-70B-Instruct"]);
  assert.equal(FREE_QUOTA_UNIT.sambanova, "requests");
});

test("bazaarlink: 60 weighted units a day through auto:free; the named ids are not free", () => {
  assertLive("bazaarlink", ["auto:free"], {
    monthlyTokens: 1_440_000,
    poolKey: "bazaarlink",
    freeType: "recurring-daily",
  });
  assert.equal(retired("bazaarlink").length, 31);
  assertRetired("bazaarlink", ids(retired("bazaarlink")));
});

test("morph: 200 free requests a month", () => {
  assertLive("morph", ["morph-v3-fast", "morph-v3-large"], {
    monthlyTokens: 160_000,
    poolKey: "morph",
  });
});

test("openrouter: ten live :free ids share the 50 RPD pool", () => {
  // https://openrouter.ai/api/v1/models and https://openrouter.ai/docs/api_reference/limits (2026-11-27).
  assertLive("openrouter", ids(PROVIDER_EXPECTATIONS.openrouter.live), {
    monthlyTokens: 1_200_000,
    poolKey: "openrouter-free",
    freeType: "recurring-daily",
  });
  assertRetired("openrouter", ["auto", "liquid/lfm-2.5-2.6b:free", "stealth/ox-alpha"]);
});

test("api-airforce: the Free key returned paid_model_required for both advertised models", () => {
  const provider = "api-airforce";
  const expected = PROVIDER_EXPECTATIONS[provider];
  assert.deepEqual(ids(live(provider)), ids(expected.live));
  assertRetired(provider, expected.discontinued);
  assert.equal(FREE_TIER_PROVIDER_SET.has(provider), false);
  for (const m of rows(provider)) {
    assert.equal(m.tos, "caution", m.modelId);
    assert.equal(m.poolKey, provider, m.modelId);
    assert.equal(isCatalogFreeModel(provider, m.modelId), false, m.modelId);
  }
  for (const modelId of expected.absent ?? []) {
    assert.ok(!rows(provider).some((m) => m.modelId === modelId), modelId);
    assert.ok(
      !RETIRED_FREE_ROWS.some((m) => m.provider === provider && m.modelId === modelId),
      modelId
    );
  }
});

test("cohere, kiro and modelscope keep their quotas", () => {
  assertLive("cohere", ids(rows("cohere")), { monthlyTokens: 800_000, poolKey: "cohere" });
  assert.equal(rows("cohere").length, 6);
  assertLive("kiro", ids(rows("kiro")), { monthlyTokens: 25_000, poolKey: "kiro" });
  assert.ok(rows("kiro").every((m) => m.tos === "avoid"));
  assertLive("modelscope", ids(rows("modelscope")), {
    monthlyTokens: 6_000_000,
    poolKey: "modelscope-free",
  });
  assert.ok(rows("modelscope").every((m) => m.eligibilityGate === "regional-identity"));
});

test("onomeo: only the ids in today's freeModels stay live", () => {
  // https://onomeo.com/api/info and https://onomeo.com/models (2026-11-27), owner answer to Q22.
  assertLive(
    "onomeo",
    ["auto", "gemma-4-31b", "llama-4-scout", "mistral-small-3.1", "glm-4.7-flash", "glm-5.3"],
    {
      monthlyTokens: 3_456_000,
      poolKey: "onomeo",
      freeType: "recurring-daily",
    }
  );
  assert.equal(retired("onomeo").length, 11);
  assertRetired("onomeo", ids(retired("onomeo")));
});

test("requesty and aion: the ids that left the free list are retired", () => {
  // https://router.requesty.ai/v1/models (2026-11-27): five offered ids and two more retirements.
  assertRetired("requesty", [
    "openai/gpt-oss-120b",
    "mistral/leanstral-1-5",
    "nvidia/nemotron-3-nano-30b-a3b",
  ]);
  assert.deepEqual(ids(live("requesty")), [
    "google/gemma-4-31b-it",
    "nvidia/muse-glimmer-30b",
    "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
    "nvidia/nemotron-3-ultra-550b-a55b",
    "nvidia/nemotron-3.5-lightning-30b-a3b",
  ]);
  // https://api.aionlabs.ai/v1/models (2026-11-27): 3.5 and 3.5 Mini are live.
  assertRetired("aion", ["aion-labs/aion-2.5"]);
  assert.equal(live("aion").length, 6);
});

test("agentrouter stays free on the id listed today, with no token credit", () => {
  assert.deepEqual(ids(live("agentrouter")), ["gpt-5.6-sol"]);
  const [m] = live("agentrouter");
  assert.equal(m.freeType, "one-time-initial");
  assert.equal(m.creditTokens, 0, "a dollar credit never becomes tokens");
  assert.equal(m.monthlyTokens, 0);
  assert.equal(m.tos, "caution");
  assertRetired("agentrouter", ["claude-opus-4-8", "claude-opus-5"]);
  assert.ok(!RETIRED_FREE_ROWS.some((r) => r.provider === "agentrouter"));
});

// --- Rules and aggregate pins --------------------------------------------------------------

test("only official API rows feed the real figure", () => {
  const S = freeTypesInBucket("steady-monthly");
  for (const m of FREE_MODEL_BUDGETS.filter(
    (r) =>
      S.has(r.freeType) &&
      r.monthlyTokens > 0 &&
      r.tos !== "avoid" &&
      !isCountingGated(r) &&
      !isSocialGated(r)
  ))
    assert.ok(
      ["api-key", "keyless"].includes(
        resolveFreeAccessType(m, membershipFromProviderConstants(m.provider))
      ),
      `${m.provider}/${m.modelId}`
    );
});

test("public free-token figures after the re-audit", () => {
  const pub = computePublicFreeHeadline();
  // E1a adds 6M + 4.8M + 4.8M + 3.6M + 3.456M + 2.4M + 2.4M to both headlines.
  // E1b adds MegaNova (1.2M), Free.ai (0.8M), and Kenari (1.2M) to both headlines.
  // Aion's 0.6M is card-gated (https://www.aionlabs.ai/docs/rate-limits/, 2026-11-27).
  // W03c removes api-airforce's 24M request-based estimate after the Free-key test.
  // W04 adds 7.5M Plugsky, 1.2M Kiosapi and 1.2M Septor (2026-11-27).
  // W06 adds 3M from Meldport and an estimated 1.92M from Lucidity.
  // W09 adds 0.9M from Synap, 2M from Bee and an estimated 80K from MIAPI.
  // W10 adds an estimated 1.2M from Inferbase's daily request quota.
  // W11 adds the shared 3M monthly ELLM chat pool.
  // Radar v2 plan 09 W01 adds DreamPrompting (15M) and Rewind (150K).
  // W18 adds Hanzo's estimated 1.2M to both headlines: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  assert.equal(pub.steadyRecurringTokens, 134_786_000);
  // E2 removes 63.5M from first-month signup pools; Scaleway moves behind a payment method.
  // W08 adds 100M for Dahl and up to 30M for Regolo.
  // W16 adds GonkaRouter's 1M-token signup pool.
  assert.equal(pub.firstMonthRealisticTokens, 265_786_000);
  // W12 adds the monthly equivalents of the GigaChat Pro and Max annual allowances.
  assert.equal(pub.gatedRecurringTokens, 12_016_666);
  // Nara and the Telegram boost total 225M. Navy adds a Discord-gated 4.5M.
  // W12 added a 60M request-based estimate for Standard Logfare accounts; it left
  // on 2026-12-17 when the service shut down and the provider was removed.
  // W23 adds Gonka Broker's phone-gated 1M monthly grant.
  assert.equal(pub.socialGatedRecurringTokens, 230_500_000);
  assert.equal(pub.boostMonthlyTokens, sumOf(depositGains()));
});

// Monthly total each pool reaches once unlocked, at the limits its source documents (requests a
// day × 800 tokens × 30 days; xKiro publishes tokens). Sources are cited next to each boost.
const UNLOCKED_TOTAL: Record<string, number> = {
  "openrouter-free": 1_000 * 800 * 30,
  dgrid: 1_000 * 800 * 30,
  "septor-free": 200 * 800 * 30,
  "xkiro-free": 1_000_000 * 30,
};

/** What each deposit unlock adds, by provider: the unlocked total minus the free pool. */
function depositGains(): Record<string, number> {
  return Object.fromEntries(
    Object.entries(FREE_TIER_BOOSTS)
      .filter(([, boost]) => (boost.gate ?? "deposit") === "deposit")
      .map(([pool, boost]) => [boost.provider, UNLOCKED_TOTAL[pool] - freePoolTokens(pool)])
  );
}

const freePoolTokens = (pool: string) =>
  Math.max(...FREE_MODEL_BUDGETS.filter((m) => m.poolKey === pool).map((m) => m.monthlyTokens));
const sumOf = (gains: Record<string, number>) => Object.values(gains).reduce((a, b) => a + b, 0);

test("every boost is what the unlock adds on top of the free pool", () => {
  // A new boost needs its unlocked total above, so it cannot be stored as a total by mistake.
  assert.deepEqual(Object.keys(FREE_TIER_BOOSTS).sort(), Object.keys(UNLOCKED_TOTAL).sort());
  for (const [pool, total] of Object.entries(UNLOCKED_TOTAL)) {
    assert.ok(freePoolTokens(pool) > 0, pool);
    assert.equal(FREE_TIER_BOOSTS[pool].boostMonthlyTokens, total - freePoolTokens(pool), pool);
  }
});

test("the OpenRouter boost is its own gain, never the sum of the three deposit boosts", () => {
  const gains = depositGains();
  assert.deepEqual(Object.keys(gains).sort(), ["dgrid", "openrouter", "septor"]);
  const pub = computePublicFreeHeadline();
  assert.equal(pub.openrouterBoostTokens, gains.openrouter);
  assert.ok(pub.openrouterBoostTokens < pub.boostMonthlyTokens);
  // No live OpenRouter pool in the served catalog, nothing to unlock.
  const without = FREE_MODEL_BUDGETS.filter((m) => m.provider !== "openrouter");
  const rest = computePublicFreeHeadline({ entries: without });
  assert.equal(rest.openrouterBoostTokens, 0);
  assert.equal(rest.boostMonthlyTokens, gains.dgrid + gains.septor);
});

test("row-sum reading and retired ledger after the re-audit", () => {
  const m = computeRowSumMirror();
  // E1a adds 10 Zylo token rows × 6M; the other six providers are metered by requests.
  // E1b adds six Aion token rows × 0.6M (https://www.aionlabs.ai/docs/rate-limits/, 2026-11-27).
  // Nara's revival wins its 210M tie. The 17 xKiro revivals keep their 150M historical
  // quotas in the retired reading, alongside the eight new 15M retirements.
  // LLM7 keeps its last 3M quota in the ledger (largest-quota rule, #21465 and #21425).
  // Navy's public 150K/day plan revives its 4.5M historical quota with the same amount.
  // W04 adds two 7.5M token rows from Plugsky.
  // W06 adds six 3M token rows from Meldport. Lucidity's numeric pool is metered by requests.
  // W09 adds 2.9M in token rows. MIAPI meters queries, like the request-metered Lucidity pool.
  // W10's Inferbase quota is also metered by requests, so it only raises the real figure.
  // W11 adds one JamAI Base row metered in tokens.
  // Radar v2 plan 09 W01 adds 15.15M across two monthly token estimates.
  // W12 adds 5,416,666 from GigaChat. (Metered-by-requests providers such as the
  // since-removed Logfare never entered this token sum.)
  // W23 adds three 1M Gonka Broker rows; the row-sum reading counts each row.
  assert.equal(m.liveTokens, 679_566_666);
  assert.equal(m.retiredTokens, 11_099_000_000);
  assert.equal(m.totalTokens, 11_778_566_666);
  // Hanzo meters requests, which contribute only to the real figure here: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  assert.equal(m.realSteadyTokens, 134_786_000);
  assert.equal(formatTokenHeadline(m.totalTokens), "~11.8B");
  assert.equal(m.retiredShare, 11_099_000_000 / 11_778_566_666);
  assert.equal(Math.round(m.retiredShare * 1000) / 10, 94.2);
  // W05 records 61 retirements with no published quota, leaving the summed amounts unchanged.
  // 210 → 215: W05b records five free rows that had no published monthly quota.
  // 215 → 218: Gemini 3.1 Pro (High, Low) and Gemini 3.1 Flash Lite left the Antigravity roster.
  // W12 records Baichuan4 and two GLM Coding retirements with zero published quota.
  // The five OVHcloud rows and the AI Horde Qwen row retire with zero historical quota.
  assert.equal(RETIRED_FREE_ROWS.length, 227);
  assert.deepEqual(
    m.byProvider.filter((row) => row.provider === "llm7"),
    [{ provider: "llm7", liveRows: 0, retiredRows: 1, tokens: 3_000_000 }]
  );
});

test("catalog counts after the re-audit", () => {
  const c = computeFreeCatalogCounts({ membershipOf: membershipFromProviderConstants });
  // #19385 ends one keyless offer covering one model with no published quota.
  // E1a adds seven quota pools and five API-key offers; Requesty and Onomeo already counted.
  // E1b adds three ungated quota pools and API-key offers. Aion's offer already counted.
  // W03c removes api-airforce's published quota pool.
  // W04 adds the Plugsky, Kiosapi and Septor ungated quota pools.
  // W06 adds the two numeric pools from Meldport and Lucidity.
  // W09 adds three numeric pools across Synap, Bee and MIAPI.
  // W10 adds one numeric pool from Inferbase.
  // W11 adds the JamAI Base monthly pool.
  // Radar v2 plan 09 W01 adds two ungated quota pools.
  // W18 adds one Hanzo quota pool: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  assert.equal(c.publishedQuotaPools, 34);
  // E2 removes eight API-key offers after rechecking their routes or eligibility.
  // E1c adds two API-key offers. W03c adds Navy and removes api-airforce.
  // W04 adds four API-key offers: Plugsky, Kiosapi, Septor and Gizmo.
  // W05 removes five API-key offers and the Pollinations gateway’s keyless offer.
  // W05b: 49 → 48 offers. Liquid leaves and SparkDesk becomes an API-key offer
  // (API-key 44 → 45, keyless 4 → 2).
  // W06 adds two API-key offers with catalog rows.
  // W07 adds four uncapped API-key offers.
  // W08 adds two uncapped and two signup-credit API-key offers.
  // W08z adds the uncapped Z.AI API-key offer.
  // W09 adds six catalog offers with API keys. SimpleLLM is registry-only.
  // W10 adds the Inferbase API-key offer.
  // W11 adds the JamAI Base API-key offer.
  // Radar v2 plan 09 W01 adds four API-key providers with catalog offers.
  // W12 adds five providers with gated catalog rows; glm and Baichuan leave the count.
  // W16 adds one API-key catalog offer from GonkaRouter.
  // W18 adds one API-key offer for Hanzo: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  // The annual anonymous limit removes OVHcloud's keyless offer from the catalog.
  // W15 adds one API-key offer for Nabh Cloud.
  // W23 adds the Merkium and Gonka Broker API-key offers.
  // #22966 adds kilocode as a tool-account offer and six live NVIDIA NIM models to the
  // existing api-key nvidia offer.
  // Logfare leaves the count on 2026-12-17 (service shut down, provider removed):
  // total 79 → 78, api-key 76 → 75.
  // Moondream adds one API-key offer, a monthly dollar credit: total 78 → 79, api-key 75 → 76.
  // MonsterAPI leaves the count (service shut down, provider removed): total 79 → 78,
  // api-key 76 → 75.
  assert.equal(c.providersWithFreeOffer.total, 78);
  assert.deepEqual(c.providersWithFreeOffer.byAccess, {
    "api-key": 75,
    keyless: 1,
    "tool-account": 2,
    "web-chat": 0,
  });
  // E1b added 35 access rows. E2 removes 65 on net, representing 48 unique model IDs.
  // E1c adds 53 access rows representing 43 previously uncounted model IDs.
  // W03c removes two access rows and two unique models on net.
  // W04 adds 58 access rows, including six model IDs already counted for another provider.
  // W05 removes a net 44 counted rows representing 38 unique model IDs.
  // W05b: 287 → 282 counted access rows and 259 → 256 unique model IDs.
  // W06 adds 14 counted access rows, including six previously uncounted model IDs.
  // W07 adds eight access rows and seven unique model IDs.
  // W08 adds nine access rows and eight unique model IDs.
  // W08z adds three access rows and one unique model ID.
  // W09 adds six access rows and six unique model IDs.
  // W10 adds one access row for the already-counted auto model ID.
  // W11 adds one access row and one model ID.
  // Radar v2 plan 09 W01 adds five access rows across four new model IDs.
  // W12 adds 17 gated rows and retires three; 11 new distinct active model IDs on net.
  // W16 adds three GonkaRouter rows for model IDs already counted under Dahl.
  // W18 adds enso-auto at Hanzo: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  // OVHcloud removes five access rows, including GPT-OSS 120B, which other providers still offer.
  // AI Horde removes one access row and swaps one unique model ID for another.
  // W15 adds one row and restores gpt-oss-20b to the distinct count after OVHcloud retires it.
  // W23 adds ten rows: seven new Merkium model IDs and three Gonka Broker IDs already counted.
  // #22966 adds 18 uncapped access rows (12 kilocode, 6 nvidia), seven distinct model IDs.
  // Logfare removes four access rows on 2026-12-17 (provider shut down): 370 → 366.
  // #19940 adds three documented Gemini Flash access rows.
  // Moondream adds one access row and one model ID: 369 → 370 and 311 → 312.
  // MonsterAPI's retirement removes one access row and one unique model.
  assert.equal(c.accessRows, 369);
  // Logfare's four rows carried three distinct model IDs not offered elsewhere.
  assert.equal(c.freeModels, 311);
});

test("Z.AI lists three uncapped Flash models in one pool without a token allowance", () => {
  const flash = rows("zai");
  assert.deepEqual(flash.map((row) => row.modelId).sort(), [
    "glm-4.5-flash",
    "glm-4.6v-flash",
    "glm-4.7-flash",
  ]);
  for (const row of flash) {
    assert.equal(row.freeType, "recurring-uncapped");
    assert.equal(row.poolKey, "zai-flash-free");
    assert.equal(row.tos, "caution");
    assert.equal(row.trainsOnPrompts, true);
    assert.equal(row.monthlyTokens, 0);
    assert.equal(row.creditTokens, 0);
  }
});

// --- Retired pools and their ledger --------------------------------------------------------

const RETIRED_POOLS = [
  "mistral",
  "llm7",
  "huggingface",
  "bluesminds",
  "arcee-ai",
  "huggingchat",
  "ainative",
  "stepfun",
  "predibase",
];

test("retired pools grant no free access anywhere", () => {
  for (const p of RETIRED_POOLS) {
    assertRetired(p);
    assert.equal(FREE_TIER_PROVIDER_SET.has(p), false, `${p} must not be a free-tier provider`);
    for (const m of rows(p))
      assert.equal(isCatalogFreeModel(p, m.modelId), false, `${p}/${m.modelId} is not free`);
  }
  assert.ok(!computePublicFreeHeadline().uncappedProviders.includes("ainative"));
});

const LEDGER_BLOCKS: Array<[string, number, string]> = [
  ["mistral", 1_000_000_000, "ended"],
  ["nara", 210_000_000, "no-models"],
  ["navy", 4_500_000, "unverifiable"],
  ["bluesminds", 7_200_000, "ended"],
  ["arcee-ai", 4_800_000, "paid-only"],
  ["huggingface", 200_000, "paid-only"],
  ["huggingchat", 500_000, "paid-only"],
];

test("the ledger keeps the last quota of every retired pool row, with its reason", () => {
  for (const [provider, tokens, reason] of LEDGER_BLOCKS) {
    const ledger = RETIRED_FREE_ROWS.filter((r) => r.provider === provider);
    assert.deepEqual(
      ids(ledger.filter((r) => r.revivedAt === undefined)),
      ids(retired(provider)),
      `${provider} retired ledger ids`
    );
    const revived = ledger.filter((r) => r.revivedAt !== undefined);
    const expectedRevivals: Record<string, Array<[string, string]>> = {
      nara: [["agnes-2.5-flash", "2026-11-27"]],
      navy: [["shared-pool", "2026-12-01"]],
    };
    assert.deepEqual(
      revived.map((r) => [r.modelId, r.revivedAt]),
      expectedRevivals[provider] ?? [],
      `${provider} revived ledger ids and dates`
    );
    for (const r of ledger) {
      assert.equal(r.lastListedMonthlyTokens, tokens, `${provider}/${r.modelId}`);
      assert.equal(r.reason, reason, `${provider}/${r.modelId}`);
      assert.equal(r.retiredAt, "2026-11-23");
      assert.equal(r.poolKey, rows(provider).find((m) => m.modelId === r.modelId)?.poolKey);
      assert.match(r.evidence, /https:\/\/\S+ .*2026-11-23/);
    }
  }
  // Rows without a quota (uncapped or credit) stay out of the ledger.
  for (const p of ["ainative", "stepfun", "predibase"])
    assert.ok(!RETIRED_FREE_ROWS.some((r) => r.provider === p), p);
});

test("the ledger keeps LLM7's last published quota on one pool row", () => {
  assert.deepEqual(
    RETIRED_FREE_ROWS.filter((r) => r.provider === "llm7"),
    [
      {
        provider: "llm7",
        modelId: "gpt-4o-mini-2024-07-18",
        poolKey: "llm7-free",
        lastListedMonthlyTokens: 3_000_000,
        retiredAt: "2026-11-23",
        reason: "unverifiable",
        evidence:
          "https://docs.llm7.io/limits listed 100,000 tokens per 24 hours on 2026-11-18 and answered 404 on 2026-11-23",
      },
    ]
  );
});

// --- Ledger rows of the corrected pools and dated evidence ----------------------------------

test("retired ids of corrected pools keep their last listed quota in the ledger", () => {
  const expect: Array<[string, number, string, number]> = [
    ["xkiro", 150_000_000, "id-retired", 29],
    ["xkiro", 150_000_000, "paid-only", 1],
    ["groq", 6_000_000, "id-retired", 1],
    ["bazaarlink", 3_600_000, "id-retired", 31],
    ["api-airforce", 24_000_000, "id-retired", 2],
    ["openrouter", 1_200_000, "id-retired", 1],
    ["sambanova", 6_000_000, "id-retired", 3],
  ];
  for (const [provider, tokens, reason, n] of expect) {
    const ledger = RETIRED_FREE_ROWS.filter(
      (r) => r.provider === provider && r.reason === reason && r.retiredAt === "2026-11-23"
    );
    assert.equal(ledger.length, n, `${provider} ${reason}`);
    const revived = ledger.filter((r) => r.revivedAt !== undefined);
    assert.equal(revived.length, provider === "xkiro" && reason === "id-retired" ? 17 : 0);
    for (const r of ledger) {
      assert.equal(r.lastListedMonthlyTokens, tokens, `${provider}/${r.modelId}`);
      const row = rows(provider).find((m) => m.modelId === r.modelId);
      if (r.revivedAt === undefined) {
        assert.equal(row?.freeType, "discontinued", `${provider}/${r.modelId} is retired`);
      } else {
        assert.equal(r.revivedAt, "2026-11-27", `${provider}/${r.modelId} revival date`);
        assert.equal(row?.freeType, "recurring-daily", `${provider}/${r.modelId} is live`);
      }
      assert.equal(r.poolKey, row?.poolKey);
    }
  }
  assert.deepEqual(
    RETIRED_FREE_ROWS.filter((r) => r.reason === "paid-only" && r.provider === "xkiro").map(
      (r) => r.modelId
    ),
    ["deepseek/deepseek-v4-flash"]
  );
  // https://api.xkiro.com/v1/models (2026-11-27): eight former free IDs are absent.
  const newRetirements = RETIRED_FREE_ROWS.filter(
    (r) => r.provider === "xkiro" && r.retiredAt === "2026-11-27"
  );
  assert.deepEqual(ids(newRetirements), ids(PROVIDER_EXPECTATIONS.xkiro.retired ?? []));
  for (const row of newRetirements) {
    assert.equal(row.lastListedMonthlyTokens, 15_000_000);
    assert.equal(row.reason, "id-retired");
    assert.equal(row.poolKey, "xkiro-free");
    assert.match(row.evidence, /https:\/\/api\.xkiro\.com\/v1\/models/);
  }
  const paid = RETIRED_FREE_ROWS.filter(
    (r) => r.provider === "api-airforce" && r.retiredAt === "2026-12-01"
  );
  assert.deepEqual(ids(paid), ids(PROVIDER_EXPECTATIONS["api-airforce"].retired ?? []));
  for (const row of paid) {
    assert.equal(row.lastListedMonthlyTokens, 24_000_000);
    assert.equal(row.reason, "paid-only");
    assert.equal(row.poolKey, "api-airforce");
    assert.equal(row.evidence, "https://api.airforce/models/");
  }
  // Rows that never carried a quota stay out of the ledger.
  for (const p of ["onomeo", "routeway", "requesty", "aion", "agentrouter", "cloudflare-ai"])
    assert.ok(!RETIRED_FREE_ROWS.some((r) => r.provider === p), p);
});

test("every free row with a quota carries dated evidence that matches its economics", () => {
  const read = (rel: string) => JSON.parse(readFileSync(new URL(rel, import.meta.url), "utf8"));
  const policy = read("../../config/quality/free-catalog-evidence.json");
  const seed = read("../../config/quality/free-catalog-legacy-seed.json");
  const key = (m: { provider: string; modelId: string }) => `${m.provider}/${m.modelId}`;
  // Require evidence for every live row covered by these wave expectations.
  const added = new Set(
    Object.entries(PROVIDER_EXPECTATIONS).flatMap(([provider, { live, lastWave }]) =>
      [
        "E1c",
        "W03c",
        "N1",
        "W05b",
        "C1",
        "E4a",
        "E4b",
        "N2",
        "W10",
        "W11",
        "Radar v2 09 W01",
        "E5",
        "N3",
        "N5",
      ].includes(lastWave)
        ? live.map(({ modelId }) => key({ provider, modelId }))
        : []
    )
  );
  const baseKeys = new Set(FREE_MODEL_BUDGETS.map(key).filter((k) => !added.has(k)));
  assert.deepEqual(
    validateCatalogEvidence(FREE_MODEL_BUDGETS, policy, {
      seed: seed.entries,
      previousDebt: seed.entries.map(key),
      today: new Date().toISOString().slice(0, 10),
      baseKeys,
      grantsFreeAccess,
      unitOf: resolveFreeQuotaUnit,
    }),
    []
  );
  const quota = policy.evidence.filter((e: { claim: string }) => e.claim === "recurring-quota");
  // The seven E1a pools document 43 live model rows, on top of the previous 40 records.
  // E1b adds 39 quota records, including Aion's six card-gated rows.
  // E1c adds 39 net recurring quota records (29 xKiro, nine OpenRouter, one Nara).
  // W03c drops five api-airforce request-quota records and adds one for Navy.
  // W04 adds 52 quota records: 47 Septor, three Kiosapi and two Plugsky.
  // W06 adds six Meldport and seven Lucidity quota records. Synth has no daily cap.
  // W09 adds three quota records for Synap, Bee and MIAPI.
  // W10 adds one quota record for Inferbase Auto.
  // W11 adds one quota record for JamAI Base.
  // Radar v2 plan 09 W01 adds two recurring token-quota records.
  // W12 adds four Logfare request-quota rows and two GigaChat token-quota rows; the
  // four Logfare records were removed with the provider on 2026-12-17 (-4).
  // W18 adds the enso-auto evidence record: https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  // W23 adds three Gonka Broker token-quota records.
  assert.equal(quota.length, 235);
  assert.ok(!quota.some((e: { provider: string }) => e.provider === "api-airforce"));
  const dateByWave: Record<string, string> = {
    E1a: "2026-11-27",
    E1b: "2026-11-27",
    E1c: "2026-11-27",
    W03c: "2026-12-01",
    N1: "2026-11-27",
    C1: "2026-12-04",
    N2: "2026-12-06",
    W10: "2026-12-06",
    W11: "2026-12-06",
    "Radar v2 09 W01": "2026-12-04",
    N5: "2026-12-07", // https://docs.hanzo.ai/docs/agents/ (2026-12-07).
    E5: "2026-12-07",
    N4: "2026-12-13",
  };
  // Quotas read again after their wave, because the provider changed them.
  const recheckedOn: Record<string, string> = {
    synap: "2026-12-31", // https://synap402.com/api/account/free-tier (#25178).
  };
  for (const e of quota) {
    const sourceDate =
      recheckedOn[e.provider] ??
      dateByWave[PROVIDER_EXPECTATIONS[e.provider]?.lastWave] ??
      "2026-11-23";
    assert.equal(e.checkedAt, sourceDate, key(e));
    const row = FREE_MODEL_BUDGETS.find((m) => key(m) === key(e));
    assert.equal(e.catalogHash, row && catalogFingerprint(row));
  }
});

// --- Card gates and the Telegram bonus ------------------------------------------------------

test("gated offers keep their rows and stay out of the public token figures", () => {
  // https://www.scaleway.com/en/docs/billing/how-to/add-payment-method/ (2026-11-27).
  for (const p of ["cerebras", "aion", "scaleway"]) {
    assert.ok(live(p).length > 0, `${p} stays in the catalog`);
    for (const m of live(p)) assert.deepEqual(m.gates, ["card"], `${p}/${m.modelId}`);
  }
  // https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/overview (2026-11-27).
  assert.equal(live("vertex").length, 5);
  for (const row of live("vertex")) assert.deepEqual(row.gates, ["new-accounts-only"], row.modelId);
  // https://docs.tokenfactory.nebius.com/other-capabilities/billing-new.md (2026-11-27).
  assertRetired("nebius");
  const pub = computePublicFreeHeadline();
  const ungated = computePublicFreeHeadline({
    entries: FREE_MODEL_BUDGETS.map(({ gates: _gates, ...m }) => m),
  });
  // Scaleway's 1M signup allowance and Aion's monthly 0.6M require a payment method.
  // https://www.scaleway.com/en/generative-apis-signup/ and https://www.aionlabs.ai/docs/rate-limits/ (2026-11-27).
  // W12 counts 14 independent BytePlus grants instead of one, adds 5M Alibaba signup
  // tokens and keeps GigaChat recurring amounts out of the public totals. (Logfare's
  // gated 60M pool left the catalog on 2026-12-17.)
  // W23 keeps Gonka Broker's phone-gated 1M out of them too.
  assert.equal(ungated.firstMonthRealisticTokens - pub.firstMonthRealisticTokens, 234_516_666);
  assert.ok(!pub.uncappedProviders.includes("aion"), "aion needs a verified card");
  assert.equal(ungated.steadyRecurringTokens - pub.steadyRecurringTokens, 221_516_666);
});

test("the xKiro Telegram bonus is a social boost, never a deposit boost", () => {
  assert.deepEqual(
    { ...FREE_TIER_BOOSTS["xkiro-free"], note: undefined },
    { provider: "xkiro", boostMonthlyTokens: 15_000_000, gate: "telegram", note: undefined }
  );
  assert.match(FREE_TIER_BOOSTS["xkiro-free"].note, /Telegram/);
  const pub = computePublicFreeHeadline();
  assert.equal(pub.boostMonthlyTokens, sumOf(depositGains()));
  // https://router.bynara.id/api/plans and https://router.bynara.id/docs (2026-11-27): 7M/day with Telegram.
  // W23 adds Gonka Broker's phone-gated 1M monthly grant.
  // Logfare's 60M social-gated estimate left on 2026-12-17 with the provider removal.
  assert.equal(pub.socialGatedRecurringTokens, 230_500_000);
});

// --- Curation date, data-file rule and the legacy per-provider map --------------------------

test("the catalog is curated as of the re-audit day and states where retired quotas go", () => {
  // 2026-12-03 → 2026-12-04: W05b reopens the sources for the stale rows.
  // W07 and W08 verify their offers on the same day.
  // W09 verifies its offers on December 6. The agy rows were reread against the Antigravity
  // model selector on December 5.
  // W23 verifies its offers on December 13.
  // #22966 verifies the kilocode and NVIDIA NIM free rows on December 15/16.
  // The Moondream monthly credit is verified on December 25.
  // #25178 reads the Synap402 quota again on December 31.
  assert.equal(FREE_CATALOG_CURATED_AT, "2027-01-01");
  const src = readFileSync(
    new URL("../../open-sse/config/freeModelCatalog.data.ts", import.meta.url),
    "utf8"
  );
  assert.ok(
    src
      .replace(/\n\/\/ /g, " ")
      .includes(
        "Retired rows stay here as `discontinued` (0 tokens) for at least one release; their last quota lives in freeModelCatalog.retired.data.ts"
      )
  );
});

test("legacy provider budgets agree with the per-model catalog", () => {
  const S = freeTypesInBucket("steady-monthly");
  const expected = new Map<string, number>();
  const pools = new Map<string, Map<string, number>>();
  for (const m of FREE_MODEL_BUDGETS) {
    if (!S.has(m.freeType) || !(m.monthlyTokens > 0) || isCountingGated(m) || isSocialGated(m))
      continue;
    if (m.poolKey) {
      const byPool = pools.get(m.provider) ?? new Map<string, number>();
      byPool.set(m.poolKey, Math.max(byPool.get(m.poolKey) ?? 0, m.monthlyTokens));
      pools.set(m.provider, byPool);
    } else expected.set(m.provider, (expected.get(m.provider) ?? 0) + m.monthlyTokens);
  }
  for (const [provider, byPool] of pools)
    for (const v of byPool.values()) expected.set(provider, (expected.get(provider) ?? 0) + v);
  assert.deepEqual(
    Object.fromEntries(Object.entries(FREE_TIER_BUDGETS).sort()),
    Object.fromEntries([...expected].sort())
  );
});
