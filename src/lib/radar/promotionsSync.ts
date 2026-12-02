import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { getRadarSettings } from "@/lib/db/radar";
import {
  getRadarPromotionsCache,
  setRadarPromotionsCache,
  touchRadarPromotionsCacheFetchedAt,
  type RadarPromotionsCache,
} from "@/lib/db/radarPromotions";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { parseRadarPromotionsFeed } from "./promotionsSchema";
import { readBoundedBytes } from "./readBoundedBytes";
import { compareVersions, type RadarSettingsSnapshot } from "./sync";
import { verifyFeedBytes } from "./verify";

const DEFAULT_FEED_BASE_URL = "https://radar.omniroute.online";
const SYNC_TIMEOUT_MS = 30_000;
export const PROMOTIONS_STALE_MS = 6 * 60 * 60 * 1000;

export type PromotionsSyncStatus =
  | { status: "disabled" }
  | { status: "opt_out" }
  | { status: "invalid_signature" }
  | { status: "invalid_schema" }
  | { status: "wrong_tier" }
  | { status: "stale" }
  | { status: "too_large" }
  | { status: "updated"; version: string }
  | { status: "error"; reason: string };

export interface PromotionsSyncDeps {
  fetch?: typeof globalThis.fetch;
  now?: () => Date;
  getFlag?: (key: string) => boolean;
  getSettings?: () => RadarSettingsSnapshot;
  getCache?: () => RadarPromotionsCache | null;
  setCache?: (entry: RadarPromotionsCache) => void;
  touchCache?: (fetchedAt: string) => void;
}

export async function syncRadarPromotions(
  deps: PromotionsSyncDeps = {}
): Promise<PromotionsSyncStatus> {
  const {
    fetch: fetchFeed = globalThis.fetch,
    now = () => new Date(),
    getFlag = isFeatureFlagEnabled,
    getSettings = getRadarSettings,
    getCache = getRadarPromotionsCache,
    setCache = setRadarPromotionsCache,
    touchCache = touchRadarPromotionsCacheFetchedAt,
  } = deps;

  try {
    if (!getFlag("RADAR_ENABLED")) return { status: "disabled" };
    if (!getSettings().optIn) return { status: "opt_out" };

    const baseUrl = (process.env.RADAR_FEED_URL || DEFAULT_FEED_BASE_URL).replace(/\/+$/, "");
    const response = await fetchFeed(`${baseUrl}/v1/promotions/latest`, {
      method: "GET",
      signal: AbortSignal.timeout(SYNC_TIMEOUT_MS),
    });
    if (!response.ok) {
      return {
        status: "error",
        reason: `Promotions feed request failed with status ${response.status}`,
      };
    }
    if (response.headers.get("x-omniroute-feed-tier") !== "live") {
      return { status: "wrong_tier" };
    }

    const bytes = await readBoundedBytes(response);
    if (!bytes) return { status: "too_large" };

    const signature = response.headers.get("x-omniroute-feed-signature") ?? "";
    if (!verifyFeedBytes(bytes, signature)) return { status: "invalid_signature" };

    let payload: string;
    let parsed: ReturnType<typeof parseRadarPromotionsFeed>;
    try {
      payload = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
      parsed = parseRadarPromotionsFeed(JSON.parse(payload));
    } catch {
      return { status: "invalid_schema" };
    }
    if (!parsed) return { status: "invalid_schema" };

    // The download may have overlapped an opt-out or another sync.
    if (!getFlag("RADAR_ENABLED")) return { status: "disabled" };
    if (!getSettings().optIn) return { status: "opt_out" };

    const { version } = parsed.feed;
    const existing = getCache();
    const comparison = existing ? compareVersions(version, existing.version) : 1;
    if (comparison < 0) return { status: "stale" };

    const fetchedAt = now().toISOString();
    if (comparison === 0) {
      touchCache(fetchedAt);
      return { status: "stale" };
    }

    setCache({ version, payload, signature, fetchedAt });
    return { status: "updated", version };
  } catch (error: unknown) {
    const reason = (sanitizeErrorMessage(error) || "Radar promotions sync failed").replace(
      /omr_[a-f0-9]{40}/gi,
      "[REDACTED]"
    );
    return { status: "error", reason };
  }
}
