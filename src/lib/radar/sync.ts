/**
 * sync.ts — Radar feed sync: download, verify, validate, cache.
 *
 * Every step is gated: flag off / opt-out / bad sig / bad schema /
 * stale version all bail early without touching the cache.
 *
 * Errors never escape `syncRadar()` — always return a status object.
 * Stack traces are never included in the `reason` field.
 *
 * Deps are injectable for testing.
 */

import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";

import { RadarFeedSchema, RadarTierSchema, type RadarFeed, type RadarTier } from "./feedSchema";
import { readBoundedBytes } from "./readBoundedBytes";
import { fetchStarGatedFeed } from "./starFeedRequest";
import { fetchRadarStarGateFromHealth } from "./starGateStatus";
import { verifyFeedBytes } from "./verify";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type SyncStatus =
  | { status: "disabled" }
  | { status: "opt_out" }
  | { status: "star_required" }
  | { status: "invalid_signature" }
  | { status: "invalid_schema"; reasons: string[] }
  | { status: "stale" }
  | { status: "too_large" }
  | { status: "updated"; version: string; tier: string }
  | { status: "error"; reason: string };

export interface RadarCacheEntry {
  version: string;
  /** Date the feed's data was built (`generatedAt`), as validated by the schema. */
  generatedAt?: string | null;
  tier: string;
  payload: string;
  signature: string;
  fetchedAt?: string;
}

export interface RadarSettingsSnapshot {
  optIn: boolean;
}

export interface SyncDeps {
  fetch?: typeof globalThis.fetch;
  now?: () => Date;
  getFlag?: (key: string) => boolean;
  getSettings?: () => RadarSettingsSnapshot;
  getCache?: () => RadarCacheEntry | null;
  setCache?: (entry: RadarCacheEntry) => void;
  touchCache?: (fetchedAt: string) => void;
}

// ---------------------------------------------------------------------------
// Served-tier header
// ---------------------------------------------------------------------------

/**
 * Parse & validate the `x-omniroute-feed-tier` response header.
 *
 * The header takes precedence when present. A missing or unrecognized value
 * falls back to the signed body's tier.
 */
function parseServedTierHeader(value: string | null): RadarTier | null {
  const result = RadarTierSchema.safeParse(value);
  return result.success ? result.data : null;
}

// ---------------------------------------------------------------------------
// Version comparison
// ---------------------------------------------------------------------------

/**
 * Compare two `YYYY.MM.DD.n` version strings numerically.
 *
 * @returns negative if a < b, 0 if equal, positive if a > b.
 */
export function compareVersions(a: string, b: string): number {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  const len = Math.max(pa.length, pb.length);

  for (let i = 0; i < len; i++) {
    const na = pa[i] ?? 0;
    const nb = pb[i] ?? 0;
    if (na !== nb) return na - nb;
  }
  return 0;
}

function cachedSchemaVersion(cache: RadarCacheEntry): 1 | 2 | null {
  try {
    const parsed = RadarFeedSchema.safeParse(JSON.parse(cache.payload) as unknown);
    return parsed.success ? parsed.data.schemaVersion : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Scheduling helper (exported for UI/route wiring later)
// ---------------------------------------------------------------------------

/**
 * Compute the next sync time given the last successful sync timestamp.
 * Returns a Date that is ~24h after `lastSyncAt`.  If `lastSyncAt` is
 * null, sync should happen immediately.
 */
export function nextSyncTime(lastSyncAt: string | null): Date {
  if (!lastSyncAt) return new Date(0); // epoch = "sync now"
  const last = new Date(lastSyncAt);
  return new Date(last.getTime() + 24 * 60 * 60 * 1000);
}

/** Max path-labelled reasons returned for a feed that fails the shape check. */
const MAX_SHAPE_REASONS = 8;

/**
 * Path + zod message only. A feed value is never echoed: the feed is signed but the
 * reasons are stored and shown, and a bad value could be long or private.
 */
function shapeReasons(error: { issues: ReadonlyArray<{ path: PropertyKey[]; message: string }> }) {
  return error.issues.slice(0, MAX_SHAPE_REASONS).map((issue) => {
    const where = issue.path
      .map((part, i) =>
        typeof part === "number" ? `[${part}]` : i === 0 ? String(part) : `.${String(part)}`
      )
      .join("");
    return `${where || "body"}: ${issue.message}`;
  });
}

// ---------------------------------------------------------------------------
// syncRadar
// ---------------------------------------------------------------------------

async function downloadRadarCatalog(
  fetchImpl: typeof fetch,
  now: () => Date
): Promise<{ response: Response; rawBytes: Buffer } | SyncStatus> {
  const fetched = await fetchStarGatedFeed("catalog", {
    fetchImpl,
    now,
    headers: { "x-omniroute-radar-schema": "2" },
  });
  if ("status" in fetched) return fetched;

  const { response } = fetched;
  if (!response.ok) {
    return { status: "error", reason: `Feed request failed with status ${response.status}` };
  }
  const rawBytes = await readBoundedBytes(response);
  return rawBytes ? { response, rawBytes } : { status: "too_large" };
}

async function observeRadarStarGate(fetchImpl: typeof fetch) {
  const gate = await fetchRadarStarGateFromHealth({ fetchImpl });
  if (gate !== undefined) {
    const { setRadarStarGateFromHealth } = await import("@/lib/db/radar");
    // Without strictNullChecks, z.infer marks nullable fields as optional.
    setRadarStarGateFromHealth(
      gate && { mode: gate.mode, enforceAfter: gate.enforceAfter ?? null }
    );
  }
}

/**
 * Download, verify, validate, and cache the Radar feed.
 *
 * Steps:
 *  1. Feature flag off => `{status:"disabled"}`, no network.
 *  2. Opt-in false     => `{status:"opt_out"}`, no network.
 *  3. GET feed with timeout.
 *  4. Verify Ed25519 signature over exact bytes.
 *  5. Parse+validate with RadarFeedSchema.
 *  6. Check the version floor and refresh the fetch time on a matching version and tier.
 *  7. Cache a replacement when the version, served tier, or schema allows it.
 *
 * @param deps - Injectable dependencies for testing.
 */
export async function syncRadar(deps: SyncDeps = {}): Promise<SyncStatus> {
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
    // Step 1: Feature flag gate
    const flagOn = getFlag("RADAR_ENABLED");
    if (!flagOn) {
      return { status: "disabled" };
    }

    // Step 2: Opt-in gate
    let settings: RadarSettingsSnapshot;
    if (getSettingsFn) {
      settings = getSettingsFn();
    } else {
      const mod = await import("@/lib/db/radar");
      settings = mod.getRadarSettings();
    }
    if (!settings.optIn) {
      return { status: "opt_out" };
    }

    // Step 3: Observe the gate and download the signed feed in parallel.
    const [fetched] = await Promise.all([
      downloadRadarCatalog(fetchFn, now),
      observeRadarStarGate(fetchFn),
    ]);
    if ("status" in fetched) return fetched;
    const { response: res, rawBytes } = fetched;

    const signature = res.headers.get("x-omniroute-feed-signature") ?? "";

    // Step 5: Verify signature
    const sigValid = verifyFeedBytes(rawBytes, signature);
    if (!sigValid) {
      return { status: "invalid_signature" };
    }

    // Step 6: Parse + validate
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBytes.toString("utf-8"));
    } catch {
      return { status: "invalid_schema", reasons: ["body: not valid JSON"] };
    }
    const checked = RadarFeedSchema.safeParse(parsed);
    if (!checked.success) {
      return { status: "invalid_schema", reasons: shapeReasons(checked.error) };
    }
    const feed: RadarFeed = checked.data;

    // Resolve the served tier before comparing versions. A legacy feed may
    // serve an older community snapshot to an installation with a live cache.
    const servedTier = parseServedTierHeader(res.headers.get("x-omniroute-feed-tier")) ?? feed.tier;

    let existingCache: RadarCacheEntry | null = null;
    if (getCacheFn) {
      existingCache = getCacheFn();
    } else {
      const mod = await import("@/lib/db/radar");
      existingCache = mod.getRadarCache();
    }

    const isLegacyTierDowngrade = existingCache?.tier === "live" && servedTier === "community";
    const versionComparison = existingCache
      ? compareVersions(feed.version, existingCache.version)
      : 1;
    const isSameVersionSchemaUpgrade =
      existingCache !== null &&
      existingCache.tier === servedTier &&
      versionComparison === 0 &&
      feed.schemaVersion === 2 &&
      cachedSchemaVersion(existingCache) === 1;
    if (
      existingCache &&
      !isLegacyTierDowngrade &&
      !isSameVersionSchemaUpgrade &&
      versionComparison <= 0
    ) {
      if (versionComparison === 0 && existingCache.tier === servedTier) {
        const fetchedAt = now().toISOString();
        if (touchCacheFn) {
          touchCacheFn(fetchedAt);
        } else {
          const mod = await import("@/lib/db/radar");
          mod.touchRadarCacheFetchedAt(fetchedAt);
        }
      }
      return { status: "stale" };
    }

    // Step 9: Cache the result
    const cacheEntry: RadarCacheEntry = {
      version: feed.version,
      generatedAt: feed.generatedAt,
      tier: servedTier,
      payload: rawBytes.toString("utf-8"),
      signature,
      fetchedAt: now().toISOString(),
    };

    if (setCacheFn) {
      setCacheFn(cacheEntry);
    } else {
      const mod = await import("@/lib/db/radar");
      mod.setRadarCache(cacheEntry);
    }

    return { status: "updated", version: feed.version, tier: servedTier };
  } catch (err: unknown) {
    const reason = sanitizeErrorMessage(err) || "Radar sync failed";
    return { status: "error", reason };
  }
}
