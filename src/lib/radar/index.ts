/**
 * index.ts — Radar client public accessor.
 *
 * Thin entry point for the UI screens.  Returns the merged catalog
 * (baseline + feed overlay) when Radar is active, or the raw baseline
 * when the flag is off, sync has no consent, or the cache is missing or invalid.
 *
 * This module is the ONLY thing the screens import from `@/lib/radar`.
 * All heavy lifting (sync, verify, schema, merge) lives in sibling files.
 */

import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog";
import { FREE_CATALOG_CURATED_AT } from "@omniroute/open-sse/config/freeModelCatalog.data";
import {
  RadarFeedSchema,
  type RadarFeed,
  type RadarFeedPriceReference,
  type RadarFeedRowSum,
  type RadarReferral,
} from "./feedSchema";
import {
  RadarReferralsFeedSchema,
  type RadarReferralWithDisclosure,
  type RadarReferralsFeed,
} from "./referralsFeedSchema";
import {
  filterActiveRadarOffers,
  RadarOffersFeedSchema,
  type RadarOffer,
} from "./offersFeedSchema";
import { RadarIntelFeedSchema, type RadarIntelFeed } from "./intelFeedSchema";
import { applyFeed, type FeedModel, type MergedEntry } from "./applyFeed";
import { filterLiveCampaigns, findDefaultReferral } from "./referrals";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import {
  getRadarCache,
  getRadarLocalMergeState,
  getRadarOffersCache,
  getRadarIntelCache,
  getRadarReferralsCache,
  getRadarSettings,
  type RadarLocalMergeState,
} from "@/lib/db/radar";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface RadarCatalogResult {
  /** Merged catalog entries. */
  entries: MergedEntry[];
  /** Metadata for a valid cached feed, including one withheld because of its age. */
  meta: {
    version: string;
    /**
     * Date the feed's data was built. Null for a cache row written before the
     * column existed — unknown, never substituted by `fetchedAt`, which only
     * says when this install downloaded it.
     */
    generatedAt: string | null;
    tier: string;
    fetchedAt: string;
    olderThanRelease: boolean;
    rowSum: RadarFeedRowSum | null;
    priceReference: RadarFeedPriceReference | null;
  } | null;
}

/** Injectable deps for testing. */
export interface GetRadarCatalogDeps {
  getFlag?: (key: string) => boolean;
  getSettings?: () => { optIn: boolean };
  getCache?: () => {
    version: string;
    generatedAt?: string | null;
    tier: string;
    payload: string;
    fetchedAt: string;
  } | null;
  baseline?: MergedEntry[];
  curatedAt?: string;
  localOverrides?: Map<string, Partial<MergedEntry>>;
  tombstones?: Set<string>;
  getLocalState?: () => RadarLocalMergeState;
}

function parseCachedPayload(payload: string): unknown {
  return JSON.parse(payload);
}

// ---------------------------------------------------------------------------
// Baseline converter
// ---------------------------------------------------------------------------

/**
 * Convert the static `FreeModelBudget[]` into `MergedEntry[]` so the
 * merge function has a uniform input shape.
 */
export function baselineToMergedEntries(budgets: typeof FREE_MODEL_BUDGETS): MergedEntry[] {
  return budgets.map((b) => ({
    provider: b.provider,
    modelId: b.modelId,
    displayName: b.displayName,
    monthlyTokens: b.monthlyTokens,
    creditTokens: b.creditTokens,
    freeType: b.freeType,
    poolKey: b.poolKey ?? null,
    tos: b.tos,
    trainsOnPrompts: b.trainsOnPrompts,
    eligibilityGate: b.eligibilityGate,
    gates: b.gates?.slice(),
    enabled: true,
    origin: "baseline" as const,
  }));
}

// ---------------------------------------------------------------------------
// getRadarCatalog
// ---------------------------------------------------------------------------

/**
 * Return the merged Radar catalog.
 *
 * Falls back to the static baseline (no overlay) when:
 *  - The `RADAR_ENABLED` flag is off.
 *  - The operator has not opted in.
 *  - There is no cached feed yet.
 *  - The cached payload fails defensive re-validation.
 * A valid older feed also omits the overlay and keeps local overrides and tombstones.
 *
 * @param deps - Injectable dependencies for testing.
 */
export function getRadarCatalog(deps: GetRadarCatalogDeps = {}): RadarCatalogResult {
  const {
    getFlag = isFeatureFlagEnabled,
    getSettings = getRadarSettings,
    getCache: getCacheFn = getRadarCache,
    baseline: baselineInput,
    curatedAt = FREE_CATALOG_CURATED_AT,
    localOverrides,
    tombstones,
    getLocalState: getLocalStateFn = getRadarLocalMergeState,
  } = deps;

  // Resolve baseline
  const baseline = baselineInput ?? baselineToMergedEntries(FREE_MODEL_BUDGETS);

  // Flag gate
  const flagOn = getFlag("RADAR_ENABLED");
  if (!flagOn) {
    return { entries: baseline, meta: null };
  }

  if (!getSettings().optIn) {
    return { entries: baseline, meta: null };
  }

  // Cache gate
  const cache = getCacheFn();
  if (!cache) {
    return { entries: baseline, meta: null };
  }

  // Defensive parse
  let feed: RadarFeed;
  try {
    feed = RadarFeedSchema.parse(parseCachedPayload(cache.payload));
  } catch {
    return { entries: baseline, meta: null };
  }

  const persistedState =
    localOverrides === undefined || tombstones === undefined ? getLocalStateFn() : null;

  const generatedAt = cache.generatedAt ?? null;
  const olderThanRelease = generatedAt === null || generatedAt.slice(0, 10) < curatedAt;
  const entries = applyFeed({
    baseline,
    // The schema requires the nullable fields that non-strict Zod inference marks optional.
    feed: olderThanRelease ? [] : (feed.models as FeedModel[]),
    localOverrides: localOverrides ?? persistedState?.localOverrides ?? new Map(),
    tombstones: tombstones ?? persistedState?.tombstones ?? new Set(),
  });

  return {
    entries,
    meta: {
      version: cache.version,
      generatedAt,
      tier: cache.tier,
      fetchedAt: cache.fetchedAt,
      olderThanRelease,
      rowSum: feed.totals.rowSum ?? null,
      priceReference: feed.priceReference ?? null,
    },
  };
}

// ---------------------------------------------------------------------------
// getRadarReferrals / getDefaultReferralFor
// ---------------------------------------------------------------------------

export interface RadarReferralsResult {
  fixed: RadarReferralWithDisclosure[];
  campaigns: RadarReferralWithDisclosure[];
}

const EMPTY_REFERRALS: RadarReferralsResult = { fixed: [], campaigns: [] };

/**
 * Injectable deps for testing. `getCache` now reads the STANDALONE referrals
 * feed cache (`radar_referrals_cache`, populated by
 * `syncRadarReferrals()`/`GET /v1/referrals/latest`) — no longer the
 * catalog's `radar_feed_cache`. This is what removes the up-to-30-day
 * community-tier delay referral links used to inherit from the catalog
 * feed: referrals now sync on their own, much shorter cadence
 * (`REFERRALS_STALE_MS`, see `referralsSync.ts`).
 */
export interface GetRadarReferralsDeps {
  getFlag?: (key: string) => boolean;
  getSettings?: () => { optIn: boolean };
  getCache?: () => { generatedAt: string; tier: string; payload: string; fetchedAt: string } | null;
}

/**
 * Return the referral links section of the cached Radar REFERRALS feed
 * (`GET /v1/referrals/latest` — see `referralsSync.ts`).
 *
 * Returns empty lists when the flag is off, sync has no consent, or the
 * cached payload is missing or invalid.
 */
export function getRadarReferrals(deps: GetRadarReferralsDeps = {}): RadarReferralsResult {
  const {
    getFlag = isFeatureFlagEnabled,
    getSettings = getRadarSettings,
    getCache: getCacheFn = getRadarReferralsCache,
  } = deps;

  if (!getFlag("RADAR_ENABLED") || !getSettings().optIn) {
    return EMPTY_REFERRALS;
  }

  const cache = getCacheFn();
  if (!cache) {
    return EMPTY_REFERRALS;
  }

  let feed: RadarReferralsFeed;
  try {
    feed = RadarReferralsFeedSchema.parse(parseCachedPayload(cache.payload));
  } catch {
    return EMPTY_REFERRALS;
  }

  const { fixed, campaigns } = feed.referrals;
  return { fixed, campaigns: filterLiveCampaigns(campaigns, new Date()) };
}

/**
 * Return the fixed, isDefault:true referral link for `provider`, or `null`
 * when there isn't one (flag off, no opt-in, no cache, or no matching default). Only
 * looks at `fixed` referrals — see `findDefaultReferral` in `./referrals.ts`.
 */
export function getDefaultReferralFor(
  provider: string,
  deps: GetRadarReferralsDeps = {}
): RadarReferral | null {
  const { fixed } = getRadarReferrals(deps);
  return findDefaultReferral(fixed, provider);
}

// ---------------------------------------------------------------------------
// getRadarOffers
// ---------------------------------------------------------------------------

export interface RadarOffersResult {
  offers: RadarOffer[];
  meta: { version: string; tier: string; fetchedAt: string } | null;
}

export interface GetRadarOffersDeps {
  getFlag?: (key: string) => boolean;
  getSettings?: () => { optIn: boolean };
  getCache?: () => {
    version: string;
    tier: string;
    payload: string;
    fetchedAt: string;
  } | null;
  now?: () => Date;
}

const EMPTY_OFFERS: RadarOffersResult = { offers: [], meta: null };

/** Return only revalidated, unexpired offers from the local cache. */
export function getRadarOffers(deps: GetRadarOffersDeps = {}): RadarOffersResult {
  const {
    getFlag = isFeatureFlagEnabled,
    getSettings = getRadarSettings,
    getCache: getCacheFn = getRadarOffersCache,
    now = () => new Date(),
  } = deps;
  if (!getFlag("RADAR_ENABLED") || !getSettings().optIn) return EMPTY_OFFERS;

  const cache = getCacheFn();
  if (!cache) return EMPTY_OFFERS;

  try {
    const feed = RadarOffersFeedSchema.parse(parseCachedPayload(cache.payload));
    if (feed.version !== cache.version) return EMPTY_OFFERS;
    return {
      offers: filterActiveRadarOffers(feed.offers, now()),
      meta: { version: cache.version, tier: cache.tier, fetchedAt: cache.fetchedAt },
    };
  } catch {
    return EMPTY_OFFERS;
  }
}

export interface RadarIntelResult {
  intel: RadarIntelFeed | null;
  meta: {
    version: string;
    tier: string;
    fetchedAt: string;
  } | null;
}

export interface GetRadarIntelDeps {
  getFlag?: (key: string) => boolean;
  getSettings?: () => { optIn: boolean };
  getCache?: typeof getRadarIntelCache;
}

const EMPTY_INTEL: RadarIntelResult = { intel: null, meta: null };

/** Return only a defensively revalidated Intel cache. */
export function getRadarIntel(deps: GetRadarIntelDeps = {}): RadarIntelResult {
  const {
    getFlag = isFeatureFlagEnabled,
    getSettings = getRadarSettings,
    getCache: getCacheFn = getRadarIntelCache,
  } = deps;
  if (!getFlag("RADAR_ENABLED") || !getSettings().optIn) return EMPTY_INTEL;
  const cache = getCacheFn();
  if (!cache) return EMPTY_INTEL;
  try {
    const feed = RadarIntelFeedSchema.parse(parseCachedPayload(cache.payload));
    if (feed.version !== cache.version) return EMPTY_INTEL;
    return {
      intel: feed,
      meta: {
        version: cache.version,
        tier: cache.tier,
        fetchedAt: cache.fetchedAt,
      },
    };
  } catch {
    return EMPTY_INTEL;
  }
}

// Re-export merge types for convenience
export { applyFeed, type MergedEntry, type FeedModel } from "./applyFeed";
export { findDefaultReferral } from "./referrals";
export type { RadarReferral } from "./feedSchema";
export type { RadarOffer, RadarOfferBenefit, RadarOfferLocalizedText } from "./offersFeedSchema";
export type { RadarIntelFeed, RadarIntelRanking, RadarIntelCatalog } from "./intelFeedSchema";
