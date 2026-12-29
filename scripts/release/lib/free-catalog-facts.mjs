// scripts/release/lib/free-catalog-facts.mjs
//
// The free-catalog half of the facts probe: the real (public) headline, the row-sum reading,
// the counts by access type, the hasFree counts and the printed labels, built from the catalog's
// own functions. Pure: it reads only what the caller passes. The probe passes the modules it
// loaded from the tree being measured (`lib`), so the facts follow that tree's catalog, not the
// copy next to this script. tests/unit/free-catalog-counts.test.ts calls it on fixtures.
//
// The 20 keys below are appended, in this order, to CODE_FACT_KEYS (scripts/release/facts.mjs).
// hasFreeProviders counts providers with hasFree. freeSearchProviders and freeAudioProviders
// report { providers, unit, quota }. Search uses summarizeSearchFreeQuotas to total recurring
// monthly requests, excluding zero and the 999999 sentinel. Audio totals ungated monthly quotas
// by native unit.

import { formatFreeTierTokens, summarizeFreeTierBudget } from "../../docs/readmeFactsFreeTier.mjs";

// Order follows FreeGate, with the legacy regional eligibility check first.
const GATE_LABELS = [
  ["regional-identity", "regional identity"],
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
const TOS_PRECEDENCE = ["avoid", "caution", "ambiguous", "unknown", "ok"];
const NO_MONTHLY_TOTAL_ORDER = [
  "uncapped",
  "recurring",
  "credit (rec.)",
  "signup credit",
  "keyless",
];

function monthlyCell({ freeType, records, openRecords, recurringTypes, tokens, caps }) {
  const recurring = freeType === "recurring";
  const uncapped = freeType === "uncapped";
  if ((recurring || uncapped || freeType === "credit (rec.)") && openRecords.length === 0) {
    const gate = GATE_LABELS.find(([key]) =>
      records.some(({ eligibilityGate, gates }) => eligibilityGate === key || gates?.includes(key))
    );
    if (gate) return `behind a ${gate[1]} check`;
  }
  const recurringRecords = openRecords.filter((row) => recurringTypes.has(row.freeType));
  if (
    recurring &&
    recurringRecords.length &&
    recurringRecords.every(({ tos }) => tos === "avoid")
  ) {
    return "not counted (`avoid`)";
  }
  if (tokens > 0) {
    return `~${formatFreeTierTokens(tokens)}${caps ? ` (${caps} per-model caps)` : ""}`;
  }
  if (uncapped) return "uncapped\\*";
  return recurring ? "not counted" : "—";
}

/** One display row per provider, using the same public pools and credits as the budget card. */
export function buildFreeTierProviderRows({ catalog, entries, budget }) {
  const {
    FREE_MODEL_BUDGETS,
    grantsFreeAccess,
    freeTypesInBucket,
    isCountingGated,
    isSocialGated,
  } = catalog;
  const active = (entries ?? FREE_MODEL_BUDGETS).filter(
    (row) => row.enabled !== false && grantsFreeAccess(row.freeType)
  );
  const byProvider = (row) => row.provider;
  const pools = Map.groupBy(budget.pools, byProvider);
  const credits = Map.groupBy(budget.oneTime, byProvider);
  const recurringTypes = freeTypesInBucket("steady-monthly");
  recurringTypes.delete("keyless");
  const displayTypes = [
    ["recurring", recurringTypes],
    ["uncapped", freeTypesInBucket("uncapped")],
    ["credit (rec.)", freeTypesInBucket("recurring-credit")],
    ["keyless", new Set(["keyless"])],
    ["signup credit", freeTypesInBucket("one-time-credit")],
  ];

  const ranked = [];
  for (const [provider, records] of Map.groupBy(active, byProvider)) {
    const displayType = displayTypes.find(([, types]) =>
      records.some((r) => types.has(r.freeType))
    );
    if (!displayType) throw new Error(`No free-tier table type for ${provider}`);
    const [freeType] = displayType;
    const openRecords = records.filter((row) => !isCountingGated(row) && !isSocialGated(row));
    const providerPools = pools.get(provider) ?? [];
    const tokens = providerPools.reduce((sum, pool) => sum + pool.tokens, 0);
    const caps = providerPools.reduce((sum, pool) => sum + pool.caps, 0);
    const credit = (credits.get(provider) ?? []).reduce((sum, pool) => sum + pool.v, 0);
    const realTokensPerMonth = monthlyCell({
      freeType,
      records,
      openRecords,
      recurringTypes,
      tokens,
      caps,
    });
    const hasTilde = realTokensPerMonth.startsWith("~");
    const group = hasTilde ? 0 : NO_MONTHLY_TOTAL_ORDER.indexOf(freeType) + 1;
    const balance = hasTilde
      ? tokens
      : freeType === "uncapped" || freeType === "signup credit"
        ? credit
        : 0;
    ranked.push({
      group,
      balance,
      row: {
        provider,
        freeType,
        realTokensPerMonth,
        firstMonthCredit: credit > 0 ? formatFreeTierTokens(credit) : "—",
        tos: TOS_PRECEDENCE.find((verdict) => records.some((row) => row.tos === verdict)),
        models: String(records.length),
      },
    });
  }
  return ranked
    .sort(
      (a, b) =>
        a.group - b.group || b.balance - a.balance || compareIds(a.row.provider, b.row.provider)
    )
    .map(({ row }) => row);
}

function compareIds(a, b) {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

/**
 * Sum ungated monthly audio quotas by native unit, ordered alphabetically.
 * @param {Array<{ amount?: number, unit?: string, period?: string, gates?: unknown }>} quotas
 * @returns {Record<string, number>}
 */
export function sumMonthlyAudioQuota(quotas) {
  const totals = new Map();
  for (const { amount, unit, period, gates } of quotas) {
    if (period !== "month" || typeof unit !== "string" || !unit) continue;
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) continue;
    if (gates != null && !(Array.isArray(gates) && gates.length === 0)) continue;
    totals.set(unit, (totals.get(unit) ?? 0) + amount);
  }
  return Object.fromEntries([...totals].sort(([a], [b]) => compareIds(a, b)));
}

/**
 * @param {object} o
 * @param {{ catalog: object, counts: object }} o.lib the freeModelCatalog and freeModelCatalog.counts modules
 * @param {Array<object>} [o.entries] catalog rows; default the shipped catalog
 * @param {Array<object>} [o.retired] retired ledger rows; default the shipped ledger
 * @param {(id: string) => { noAuth: boolean, oauth: boolean, webCookie: boolean }} o.membershipOf
 * @param {Set<string>} o.hasFreeIds distinct provider ids with hasFree === true
 * @param {Set<string>} o.searchIds search provider ids with hasFree === true
 * @param {Set<string>} o.audioIds audio-only provider ids with hasFree === true
 * @param {number | null} [o.searchQuota=null] recurring monthly search requests, or null if unavailable
 * @param {Parameters<typeof sumMonthlyAudioQuota>[0]} [o.audioQuotas=[]] quotas from free audio-only providers
 * @param {(id: string) => string} o.displayName provider display name
 */
export function buildFreeCatalogFacts({
  lib,
  entries,
  retired,
  membershipOf,
  hasFreeIds,
  searchIds,
  audioIds,
  searchQuota = null,
  audioQuotas = [],
  displayName,
}) {
  const { computePublicFreeHeadline, computeRowSumMirror, formatTokenHeadline } = lib.catalog;
  const { computeFreeCatalogCounts } = lib.counts;

  const pub = computePublicFreeHeadline({ entries });
  const mirror = computeRowSumMirror({ entries, retired });
  const counts = computeFreeCatalogCounts({ entries, membershipOf });
  const by = counts.providersWithFreeOffer.byAccess;

  return {
    headlineSteady: pub.steadyRecurringTokens,
    headlineFirst: pub.firstMonthRealisticTokens,
    headlineGated: pub.gatedRecurringTokens,
    headlineSocialGated: pub.socialGatedRecurringTokens,
    rowSumLive: mirror.liveTokens,
    rowSumRetired: mirror.retiredTokens,
    rowSumTotal: mirror.totalTokens,
    rowSumRetiredShare: Math.round(mirror.retiredShare * 1e4) / 1e4,
    freeProviders: {
      total: counts.providersWithFreeOffer.total,
      apiKey: by["api-key"],
      keyless: by.keyless,
      toolAccount: by["tool-account"],
      webChat: by["web-chat"],
    },
    freeModels: counts.freeModels,
    freeAccessRows: counts.accessRows,
    freePublishedPools: counts.publishedQuotaPools,
    hasFreeProviders: hasFreeIds.size,
    freeSearchProviders: { providers: searchIds.size, unit: "requests", quota: searchQuota },
    freeAudioProviders: {
      providers: audioIds.size,
      unit: "native",
      quota: sumMonthlyAudioQuota(audioQuotas),
    },
    headlineSteadyLabel: formatTokenHeadline(pub.steadyRecurringTokens),
    headlineFirstLabel: formatTokenHeadline(pub.firstMonthRealisticTokens),
    rowSumLiveLabel: formatTokenHeadline(mirror.liveTokens),
    rowSumTotalLabel: formatTokenHeadline(mirror.totalTokens),
    publicFreeTierBudget: summarizeFreeTierBudget(pub, displayName),
  };
}
