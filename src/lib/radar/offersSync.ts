/**
 * Server-side sync for the separately signed Radar offers feed.
 * Every failure preserves the last verified local cache.
 */

import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { RadarOffersFeedSchema, type RadarOffersFeed } from "./offersFeedSchema";
import { compareVersions, type RadarSettingsSnapshot } from "./sync";
import { verifyFeedBytes } from "./verify";
import { readBoundedBytes } from "./readBoundedBytes";
import { fetchStarGatedFeed } from "./starFeedRequest";

export type OffersSyncStatus =
  | { status: "disabled" }
  | { status: "opt_out" }
  | { status: "star_required" }
  | { status: "invalid_signature" }
  | { status: "invalid_schema" }
  | { status: "stale" }
  | { status: "too_large" }
  | { status: "updated"; version: string }
  | { status: "error"; reason: string };

export interface RadarOffersCacheEntry {
  version: string;
  tier: "live";
  payload: string;
  signature: string;
  fetchedAt?: string;
}

export interface OffersSyncDeps {
  fetch?: typeof globalThis.fetch;
  now?: () => Date;
  getFlag?: (key: string) => boolean;
  getSettings?: () => RadarSettingsSnapshot;
  getCache?: () => (Omit<RadarOffersCacheEntry, "tier"> & { tier: string }) | null;
  setCache?: (entry: RadarOffersCacheEntry) => void;
  touchCache?: (fetchedAt: string) => void;
}

export async function syncRadarOffers(deps: OffersSyncDeps = {}): Promise<OffersSyncStatus> {
  const {
    fetch: fetchFn = globalThis.fetch,
    now = () => new Date(),
    getFlag = isFeatureFlagEnabled,
    getSettings: getSettingsFn,
    getCache: getCacheFn,
    setCache: setCacheFn,
    touchCache: touchCacheFn,
  } = deps;

  try {
    if (!getFlag("RADAR_ENABLED")) return { status: "disabled" };

    const settings = getSettingsFn
      ? getSettingsFn()
      : (await import("@/lib/db/radar")).getRadarSettings();
    if (!settings.optIn) return { status: "opt_out" };

    const fetched = await fetchStarGatedFeed("offers", { fetchImpl: fetchFn, now });
    if ("status" in fetched) return fetched;
    const { response } = fetched;
    if (!response.ok) {
      return {
        status: "error",
        reason: `Offers feed request failed with status ${response.status}`,
      };
    }

    const rawBytes = await readBoundedBytes(response);
    if (!rawBytes) return { status: "too_large" };

    const signature = response.headers.get("x-omniroute-feed-signature") ?? "";
    if (!verifyFeedBytes(rawBytes, signature)) return { status: "invalid_signature" };

    let feed: RadarOffersFeed;
    try {
      feed = RadarOffersFeedSchema.parse(JSON.parse(rawBytes.toString("utf8")));
    } catch {
      return { status: "invalid_schema" };
    }

    const existing = getCacheFn
      ? getCacheFn()
      : (await import("@/lib/db/radar")).getRadarOffersCache();
    const versionComparison = existing ? compareVersions(feed.version, existing.version) : 1;
    if (versionComparison === 0) {
      const touchCache =
        touchCacheFn ?? (await import("@/lib/db/radar")).touchRadarOffersCacheFetchedAt;
      touchCache(now().toISOString());
    }
    if (versionComparison <= 0) {
      return { status: "stale" };
    }

    const cacheEntry: RadarOffersCacheEntry = {
      version: feed.version,
      tier: "live",
      payload: rawBytes.toString("utf8"),
      signature,
      fetchedAt: now().toISOString(),
    };
    if (setCacheFn) {
      setCacheFn(cacheEntry);
    } else {
      (await import("@/lib/db/radar")).setRadarOffersCache(cacheEntry);
    }

    return { status: "updated", version: feed.version };
  } catch (error: unknown) {
    const reason = (sanitizeErrorMessage(error) || "Radar offers sync failed").replace(
      /omr_[a-f0-9]{40}/gi,
      "[REDACTED]"
    );
    return { status: "error", reason };
  }
}
