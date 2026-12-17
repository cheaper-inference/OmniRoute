/**
 * Quota Cache — snapshot persistence helpers.
 *
 * Split out of `quotaCache.ts` (file-size cap) without behavior change: decides which
 * observed quota windows are worth persisting as DB snapshot rows (#4438 dedupe, Codex
 * restart-durability) and writes them. `quotaCache.ts` re-exports `quotaSnapshotChanged`
 * so existing importers keep their path. This module must not import `quotaCache.ts`.
 *
 * @module domain/quotaSnapshotPersistence
 */

import { hasMeasuredWindows } from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import {
  saveQuotaSnapshot,
  getLatestQuotaSnapshotsForConnection,
  isUnreportedQuotaSnapshot,
  RETIRED_QUOTA_WINDOW_RAW_DATA,
} from "@/lib/db/quotaSnapshots";
import { recordProviderQuotaResetEventIfChanged } from "@/lib/db/quotaResetEvents";
import { ACTIVE_TTL_MS, parseDate, type QuotaCacheEntry, type QuotaInfo } from "./quotaCacheState";

/**
 * #4438 — Decide whether a quota snapshot row is worth persisting.
 *
 * The background refresh ticks every 60s for ALL connections, so idle accounts
 * (whose quota never changes) were generating 400K+ identical snapshot rows/day.
 * Returns true only when this window has no prior cached observation, or when its
 * `remaining_percentage` / `is_exhausted` differs from the last cached entry — so
 * the first observation and every real change persist, but idle no-op refreshes
 * stop writing. Pure (no I/O) for trivial unit testing.
 */
export function quotaSnapshotChanged(
  prior:
    | { quotas?: Record<string, { remainingPercentage: number }>; exhausted?: boolean }
    | null
    | undefined,
  windowKey: string,
  remainingPercentage: number,
  exhausted: boolean
): boolean {
  if (!prior) return true;
  const priorWindow = prior.quotas?.[windowKey];
  if (!priorWindow) return true;
  return (
    priorWindow.remainingPercentage !== remainingPercentage ||
    (prior.exhausted ?? false) !== exhausted
  );
}

/** A persisted snapshot already records this exact fresh observation. */
function savedQuotaSnapshotMatches(
  snapshots: ReturnType<typeof getLatestQuotaSnapshotsForConnection> | undefined,
  windowKey: string,
  remainingPercentage: number,
  windowExhausted: boolean,
  resetAt: string | null
): boolean {
  const snapshot = snapshots?.find((row) => {
    const saved = row as unknown as Record<string, unknown>;
    return (saved.windowKey ?? row.window_key) === windowKey;
  });
  if (!snapshot || isUnreportedQuotaSnapshot(snapshot)) return false;
  const saved = snapshot as unknown as Record<string, unknown>;
  const savedAt = parseDate(String(saved.createdAt ?? saved.created_at ?? ""));
  if (savedAt === null || savedAt > Date.now() || Date.now() - savedAt >= ACTIVE_TTL_MS)
    return false;
  return (
    Number(saved.remainingPercentage ?? saved.remaining_percentage) === remainingPercentage &&
    Number(saved.isExhausted ?? saved.is_exhausted) === Number(windowExhausted) &&
    (saved.nextResetAt ?? saved.next_reset_at ?? null) === resetAt
  );
}

function normalizeDisplayName(displayName?: string): string | null {
  return typeof displayName === "string" && displayName.trim() ? displayName.trim() : null;
}

function normalizeWindowSeconds(windowSeconds?: number | null): number | null {
  return typeof windowSeconds === "number" && Number.isFinite(windowSeconds) && windowSeconds > 0
    ? windowSeconds
    : null;
}

function snapshotWindowMetadataMatches(
  priorWindow: QuotaInfo | undefined,
  normalized: QuotaInfo
): boolean {
  if (!priorWindow) return true;
  return (
    priorWindow.fractionReported === normalized.fractionReported &&
    normalizeDisplayName(priorWindow.displayName) ===
      normalizeDisplayName(normalized.displayName) &&
    normalizeWindowSeconds(priorWindow.windowSeconds) ===
      normalizeWindowSeconds(normalized.windowSeconds)
  );
}

/**
 * Codex and Antigravity expire individual windows. A recent in-memory read cannot
 * extend a deduplicated snapshot past its original expiry after a restart.
 */
function quotaWindowSnapshotIsCurrent(
  connectionId: string,
  provider: string,
  windowKey: string,
  normalized: QuotaInfo,
  windowExhausted: boolean,
  fractionReported: boolean,
  prior: QuotaCacheEntry | null,
  codexSnapshots: { current?: ReturnType<typeof getLatestQuotaSnapshotsForConnection> }
): boolean {
  const priorWindow = prior?.quotas?.[windowKey];
  if (
    quotaSnapshotChanged(prior, windowKey, normalized.remainingPercentage, windowExhausted) ||
    !snapshotWindowMetadataMatches(priorWindow, normalized)
  )
    return false;
  if (!fractionReported || (provider !== "codex" && !hasMeasuredWindows(provider))) return true;
  codexSnapshots.current ??= getLatestQuotaSnapshotsForConnection(connectionId);
  return savedQuotaSnapshotMatches(
    codexSnapshots.current,
    windowKey,
    normalized.remainingPercentage,
    windowExhausted,
    normalized.resetAt
  );
}

/** Interpretation-only snapshot metadata; the Codex owner epoch is opaque, never credentials. */
function quotaSnapshotMetadata(
  codexOwnerEpoch: string | null,
  fractionReported: boolean,
  displayName?: string,
  windowSeconds?: number | null
): string | null {
  const cleanDisplayName = normalizeDisplayName(displayName);
  const cleanWindowSeconds = normalizeWindowSeconds(windowSeconds);
  if (!codexOwnerEpoch && fractionReported && !cleanDisplayName && cleanWindowSeconds === null) {
    return null;
  }
  return JSON.stringify({
    ...(!fractionReported ? { fractionReported: false } : {}),
    ...(codexOwnerEpoch ? { codexOwnerEpoch } : {}),
    ...(cleanDisplayName ? { displayName: cleanDisplayName } : {}),
    ...(cleanWindowSeconds !== null ? { windowSeconds: cleanWindowSeconds } : {}),
  });
}

function persistOneQuotaWindow(
  connectionId: string,
  provider: string,
  entry: QuotaCacheEntry,
  windowKey: string,
  quotaInfo: unknown,
  quotas: Record<string, QuotaInfo>,
  prior: QuotaCacheEntry | null,
  retainedCodexWindows: Set<string>,
  codexSnapshots: { current?: ReturnType<typeof getLatestQuotaSnapshotsForConnection> },
  codexOwnerEpoch: string | null
): void {
  if (!quotaInfo || typeof quotaInfo !== "object") return;
  const normalized = quotas[windowKey];
  // Retaining an old fact is not a new observation, including in restart snapshots.
  if (!normalized || retainedCodexWindows.has(windowKey)) return;
  const { remainingPercentage } = normalized;
  const fractionReported = normalized.fractionReported !== false;
  if (fractionReported) {
    recordProviderQuotaResetEventIfChanged({
      provider,
      connectionId,
      windowKey,
      currentResetAt: normalized.resetAt,
      currentRemainingPercentage: remainingPercentage,
      previousObservation: prior?.quotas?.[windowKey]
        ? {
            resetAt: prior.quotas[windowKey].resetAt,
            remainingPercentage: prior.quotas[windowKey].remainingPercentage,
          }
        : null,
    });
  }
  // #5923 (Finding #5) — is_exhausted must reflect THIS window's own remaining
  // percentage, not the connection-wide AND-across-all-windows aggregate
  // (`entry.exhausted`). A connection with one 0% window and other non-zero
  // windows previously never flagged that window's row as exhausted.
  const windowExhausted = fractionReported && remainingPercentage <= 0;
  if (
    quotaWindowSnapshotIsCurrent(
      connectionId,
      provider,
      windowKey,
      normalized,
      windowExhausted,
      fractionReported,
      prior,
      codexSnapshots
    )
  )
    return;
  try {
    saveQuotaSnapshot(
      {
        provider,
        connection_id: connectionId,
        window_key: windowKey,
        remaining_percentage: remainingPercentage,
        is_exhausted: windowExhausted ? 1 : 0,
        next_reset_at: normalized.resetAt,
        window_duration_ms: entry.windowDurationMs ?? null,
        // Persist only the interpretation, never the raw provider payload.
        raw_data: quotaSnapshotMetadata(
          codexOwnerEpoch,
          fractionReported,
          normalized.displayName,
          normalized.windowSeconds
        ),
      },
      hasMeasuredWindows(provider) ? entry.fetchedAt : undefined
    );
  } catch (error) {
    console.error("[quotaCache] Failed to save snapshot:", error);
  }
}

export function persistQuotaWindowSnapshots(
  connectionId: string,
  provider: string,
  entry: QuotaCacheEntry,
  rawQuotas: Record<string, unknown>,
  quotas: Record<string, QuotaInfo>,
  prior: QuotaCacheEntry | null,
  retainedCodexWindows: Set<string>,
  codexOwnerEpoch: string | null = null
): void {
  const codexSnapshots: { current?: ReturnType<typeof getLatestQuotaSnapshotsForConnection> } = {};
  for (const [windowKey, quotaInfo] of Object.entries(rawQuotas)) {
    persistOneQuotaWindow(
      connectionId,
      provider,
      entry,
      windowKey,
      quotaInfo,
      quotas,
      prior,
      retainedCodexWindows,
      codexSnapshots,
      codexOwnerEpoch
    );
  }
}

/**
 * Retire every window known for this connection (cached or persisted) that a complete usage
 * reading no longer reports: providers add and remove windows, so its absence there means the
 * window is gone. Appends one retirement record per window (history is kept) so a restart does
 * not rehydrate it. Returns the retired window keys.
 */
export function retireUnreportedQuotaWindows(
  connectionId: string,
  provider: string,
  reported: Record<string, QuotaInfo>,
  prior: QuotaCacheEntry | null,
  observedAt?: number
): string[] {
  const reportedKeys = new Set(Object.keys(reported));
  const known = new Set(Object.keys(prior?.quotas ?? {}));
  try {
    for (const row of getLatestQuotaSnapshotsForConnection(connectionId)) {
      const saved = row as unknown as Record<string, unknown>;
      const key = saved.windowKey ?? row.window_key;
      if (typeof key === "string" && key) known.add(key);
    }
  } catch (error) {
    console.error("[quotaCache] Failed to read snapshots for window retirement:", error);
  }
  const retired = [...known].filter((key) => !reportedKeys.has(key)).sort();
  for (const windowKey of retired) {
    try {
      saveQuotaSnapshot(
        {
          provider,
          connection_id: connectionId,
          window_key: windowKey,
          remaining_percentage: null,
          is_exhausted: 0,
          next_reset_at: null,
          window_duration_ms: null,
          raw_data: RETIRED_QUOTA_WINDOW_RAW_DATA,
        },
        observedAt
      );
    } catch (error) {
      console.error("[quotaCache] Failed to retire quota window:", error);
    }
  }
  return retired;
}
