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

type FetchedPromotions =
  | { ok: true; payload: string; signature: string; parsed: ParsedPromotions }
  | { ok: false; result: PromotionsSyncStatus };

type ParsedPromotions = NonNullable<ReturnType<typeof parseRadarPromotionsFeed>>;

function syncBlocker(
  getFlag: (key: string) => boolean,
  getSettings: () => RadarSettingsSnapshot
): PromotionsSyncStatus | null {
  if (!getFlag("RADAR_ENABLED")) return { status: "disabled" };
  if (!getSettings().optIn) return { status: "opt_out" };
  return null;
}

function decodePromotions(bytes: Uint8Array): { payload: string; parsed: ParsedPromotions } | null {
  try {
    const payload = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
    const parsed = parseRadarPromotionsFeed(JSON.parse(payload));
    return parsed ? { payload, parsed } : null;
  } catch {
    return null;
  }
}

async function fetchSignedPromotions(
  fetchFeed: typeof globalThis.fetch
): Promise<FetchedPromotions> {
  const baseUrl = (process.env.RADAR_FEED_URL || DEFAULT_FEED_BASE_URL).replace(/\/+$/, "");
  const response = await fetchFeed(`${baseUrl}/v1/promotions/latest`, {
    method: "GET",
    signal: AbortSignal.timeout(SYNC_TIMEOUT_MS),
  });
  if (!response.ok) {
    return {
      ok: false,
      result: {
        status: "error",
        reason: `Promotions feed request failed with status ${response.status}`,
      },
    };
  }
  if (response.headers.get("x-omniroute-feed-tier") !== "live") {
    return { ok: false, result: { status: "wrong_tier" } };
  }

  const bytes = await readBoundedBytes(response);
  if (!bytes) return { ok: false, result: { status: "too_large" } };

  const signature = response.headers.get("x-omniroute-feed-signature") ?? "";
  if (!verifyFeedBytes(bytes, signature))
    return { ok: false, result: { status: "invalid_signature" } };

  const decoded = decodePromotions(bytes);
  if (!decoded) return { ok: false, result: { status: "invalid_schema" } };
  return { ok: true, signature, ...decoded };
}

function resolveSyncDeps(deps: PromotionsSyncDeps): Required<PromotionsSyncDeps> {
  return {
    fetch: deps.fetch ?? globalThis.fetch,
    now: deps.now ?? (() => new Date()),
    getFlag: deps.getFlag ?? isFeatureFlagEnabled,
    getSettings: deps.getSettings ?? getRadarSettings,
    getCache: deps.getCache ?? getRadarPromotionsCache,
    setCache: deps.setCache ?? setRadarPromotionsCache,
    touchCache: deps.touchCache ?? touchRadarPromotionsCacheFetchedAt,
  };
}

export async function syncRadarPromotions(
  deps: PromotionsSyncDeps = {}
): Promise<PromotionsSyncStatus> {
  const {
    fetch: fetchFeed,
    now,
    getFlag,
    getSettings,
    getCache,
    setCache,
    touchCache,
  } = resolveSyncDeps(deps);

  try {
    const blocked = syncBlocker(getFlag, getSettings);
    if (blocked) return blocked;

    const fetched = await fetchSignedPromotions(fetchFeed);
    if (!fetched.ok) return fetched.result;

    // The download may have overlapped an opt-out or another sync.
    const blockedAfter = syncBlocker(getFlag, getSettings);
    if (blockedAfter) return blockedAfter;

    const { version } = fetched.parsed.feed;
    const existing = getCache();
    const comparison = existing ? compareVersions(version, existing.version) : 1;
    if (comparison < 0) return { status: "stale" };

    const fetchedAt = now().toISOString();
    if (comparison === 0) {
      touchCache(fetchedAt);
      return { status: "stale" };
    }

    setCache({ version, payload: fetched.payload, signature: fetched.signature, fetchedAt });
    return { status: "updated", version };
  } catch (error: unknown) {
    const reason = (sanitizeErrorMessage(error) || "Radar promotions sync failed").replace(
      /omr_[a-f0-9]{40}/gi,
      "[REDACTED]"
    );
    return { status: "error", reason };
  }
}
