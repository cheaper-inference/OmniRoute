import { getRadarPromotionsCache, type RadarPromotionsCache } from "@/lib/db/radarPromotions";
import type { FreeTierActivePromotions } from "@/shared/types/freeTierSummary";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { computeActivePromotions } from "./promotionsCompute";
import { parseRadarPromotionsFeed, type RadarPromotion } from "./promotionsSchema";

interface RadarPromotionsDeps {
  getFlag?: (key: string) => boolean;
  getCache?: () => Pick<RadarPromotionsCache, "version" | "payload" | "fetchedAt"> | null;
  now?: () => Date;
}

interface RadarPromotionsResult {
  promotions: RadarPromotion[];
  meta: { version: string; fetchedAt: string; dropped: number } | null;
}

export function getRadarPromotions(deps: RadarPromotionsDeps = {}): RadarPromotionsResult {
  const { getFlag = isFeatureFlagEnabled, getCache = getRadarPromotionsCache } = deps;
  if (!getFlag("RADAR_ENABLED")) return { promotions: [], meta: null };

  const cache = getCache();
  if (!cache) return { promotions: [], meta: null };

  try {
    const parsed = parseRadarPromotionsFeed(JSON.parse(cache.payload));
    if (parsed && parsed.feed.version === cache.version) {
      return {
        promotions: parsed.feed.promotions,
        meta: { version: cache.version, fetchedAt: cache.fetchedAt, dropped: parsed.dropped },
      };
    }
  } catch {
    // Treat unreadable cache payloads as missing.
  }
  return { promotions: [], meta: null };
}

export function getActivePromotionsSummary(
  deps: RadarPromotionsDeps = {}
): FreeTierActivePromotions | null {
  const { promotions, meta } = getRadarPromotions(deps);
  return meta ? computeActivePromotions(promotions, deps.now?.() ?? new Date()) : null;
}
