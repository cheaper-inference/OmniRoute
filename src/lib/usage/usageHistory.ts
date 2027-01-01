import type { PendingUsageTokens } from "./storedUsageEvidence";
/**
 * Usage History — extracted from usageDb.js (T-15)
 *
 * Usage tracking: saving, querying, and analytics shim for
 * the usage_history SQLite table.
 *
 * @module lib/usage/usageHistory
 */

import { isCallLogContentOff, type CallLogContentScope } from "../db/callLogContentSwitch";
import { getDbInstance } from "../db/core";
import type { UsageEntry } from "./usageEntry";
export type { UsageEntry } from "./usageEntry";
import { normalizePayloadForLog, protectPayloadForLog } from "../logPayloads";
import { getVerifiedEndUserId } from "@omniroute/open-sse/utils/endUserAttributionContext.ts";
import {
  redactUrlQuerySecrets,
  sanitizeErrorMessage,
} from "@omniroute/open-sse/utils/errorSanitization.ts";
import {
  accumulateLatencySample,
  asRecord,
  buildLatencyStatsEntry,
  createLatencyBucket,
  mapUsageHistoryRow,
  normalizeServiceTier,
  resolvePositiveOption,
  toNumber,
  toStringOrNull,
  prunePendingPreview,
  truncatePendingPreviewStrings,
} from "./usageHistory/helpers";
import type { ModelLatencyStatsEntry } from "./usageHistory/helpers";
import {
  clearCompletedDetails,
  maybeEnrichCompletedDetail,
  scheduleCompletedDetailCleanup,
  storeCompletedDetail,
  getCompletedDetails,
} from "./completedRequestDetails";
import * as sessions from "./usageHistory/agentSessionUsage";
import { loggableSessionTurn } from "./usageHistory/sessionTurn";
import { shouldPersistToDisk } from "./migrations";
import {
  attemptWrite,
  isWriteLockError,
  scheduleWriteRetry,
  type UsageWriteOptions,
} from "./usageWriteRetry";
import { getCallLogApiKeyContext, type CallLogApiKeyContext } from "./callLogApiKeyContext";
import { getCallLogRequestTypeContext } from "./callLogRequestTypeContext";
import { enqueueUsageWrite, isUsageBatchWriteEnabled } from "./usageBatchWriter";

export type PendingRequestMetadata = {
  clientEndpoint?: string | null;
  clientRequest?: unknown;
  providerRequest?: unknown;
  providerUrl?: string | null;
  providerResponse?: unknown;
  clientResponse?: unknown;
  status?: number | null;
  error?: string | null;
  errorCode?: string | null;
  stage?: string | null;
  stageUpdatedAt?: number | null;
  correlationId?: string | null;
  sessionTag?: string | null;
  /** API key the request authenticated with (id + display name, never the secret). */
  apiKeyId?: string | null;
  apiKeyName?: string | null;
};
export type PendingRequestDetail = {
  tokens?: PendingUsageTokens;
  id: string;
  /** Actual durable ID, assigned only after a successful insert. */
  persistedLogId?: string;
  /** Private identity for each attempt sharing a public preview ID. */
  attemptGeneration?: string;
  model: string;
  provider: string;
  connectionId: string | null;
  startedAt: number;
  clientEndpoint?: string | null;
  clientRequest?: unknown;
  providerRequest?: unknown;
  providerUrl?: string | null;
  providerResponse?: unknown;
  clientResponse?: unknown;
  status?: number | null;
  error?: string | null;
  errorCode?: string | null;
  completedAt?: number | null;
  durationMs?: number | null;
  stage?: string | null;
  stageUpdatedAt?: number | null;
  correlationId?: string | null;
  sessionTag?: string | null;
  apiKeyId?: string | null;
  apiKeyName?: string | null;
  requestType?: string | null; // internal test tag (model-test/combo-test) for log filters
  stale?: boolean;
  sweptAt?: number | null;
  streamChunks?: {
    provider?: string[];
    openai?: string[];
    client?: string[];
  } | null;
  /** Cached estimatePendingBytes(streamChunks) for delta accounting on sync. */
  streamChunksBytes?: number;
};

export type PendingRequestOwner = Readonly<{
  detailRef: WeakRef<PendingRequestDetail> | null;
}>;
export type PendingRequestIdentity = string | PendingRequestOwner;

// The preview is bounded (MAX_PREVIEW_*), the payload is not: chatCore pushes
// the full provider body through here at every stage of a request, and
// protecting a multi-megabyte agentic body four times per request was a large
// synchronous cost on the event loop. So the structure is pruned to the preview
// shape first, then protected, and only then are strings cut. The regex-based
// stages (error message sanitizing, opt-in PII sanitizing) must see whole
// strings: a secret straddling the cut would otherwise survive as a fragment
// no pattern matches. Normalizing first keeps a JSON string payload parsed.
function protectPendingPreview(payload: unknown): unknown {
  return truncatePendingPreviewStrings(
    protectPayloadForLog(prunePendingPreview(normalizePayloadForLog(payload)))
  );
}

function normalizePendingMetadata(metadata?: PendingRequestMetadata): PendingRequestMetadata {
  if (!metadata) return {};

  const normalized: PendingRequestMetadata = {};

  if (metadata.clientEndpoint !== undefined) {
    normalized.clientEndpoint = toStringOrNull(metadata.clientEndpoint) || null;
  }
  if (metadata.apiKeyId !== undefined) {
    normalized.apiKeyId = toStringOrNull(metadata.apiKeyId) || null;
  }
  if (metadata.apiKeyName !== undefined) {
    normalized.apiKeyName = toStringOrNull(metadata.apiKeyName) || null;
  }
  if (metadata.providerUrl !== undefined) {
    // Live pending detail is served to the dashboard: never retain `?key=`-style credentials.
    const providerUrl = toStringOrNull(metadata.providerUrl);
    normalized.providerUrl = providerUrl ? redactUrlQuerySecrets(providerUrl) : null;
  }
  if (metadata.stage !== undefined) {
    normalized.stage = toStringOrNull(metadata.stage) || null;
    normalized.stageUpdatedAt = Date.now();
  }
  if (metadata.stageUpdatedAt !== undefined) {
    normalized.stageUpdatedAt =
      typeof metadata.stageUpdatedAt === "number" && Number.isFinite(metadata.stageUpdatedAt)
        ? metadata.stageUpdatedAt
        : null;
  }
  if (metadata.clientRequest !== undefined) {
    normalized.clientRequest = protectPendingPreview(metadata.clientRequest);
  }
  if (metadata.providerRequest !== undefined) {
    normalized.providerRequest = protectPendingPreview(metadata.providerRequest);
  }
  if (metadata.providerResponse !== undefined) {
    normalized.providerResponse = protectPendingPreview(metadata.providerResponse);
  }
  if (metadata.clientResponse !== undefined) {
    normalized.clientResponse = protectPendingPreview(metadata.clientResponse);
  }
  if (metadata.status !== undefined) {
    const status = Number(metadata.status);
    normalized.status = Number.isFinite(status) ? status : null;
  }
  if (metadata.error !== undefined) {
    normalized.error = sanitizeErrorMessage(toStringOrNull(metadata.error)) || null;
  }
  if (metadata.errorCode !== undefined) {
    normalized.errorCode = toStringOrNull(metadata.errorCode) || null;
  }
  if (metadata.correlationId !== undefined) {
    normalized.correlationId = toStringOrNull(metadata.correlationId) || null;
  }
  if (metadata.sessionTag !== undefined) {
    normalized.sessionTag = toStringOrNull(metadata.sessionTag) || null;
  }

  return normalized;
}

// ──────────────── Pending Requests (in-memory) ────────────────

declare global {
  var __omnirouteUsageHistoryPendingState:
    | {
        pendingRequests: {
          byModel: Record<string, number>;
          byAccount: Record<string, Record<string, number>>;
          details: Record<string, Record<string, PendingRequestDetail[]>>;
        };
        // Absent/non-finite on state created by older module instances; recounted once below.
        totalPendingDetailBytes: number;
        pendingById: Map<string, PendingRequestDetail>;
        pendingIdByCorrelation: Map<string, { id: string; touchedAt: number }>;
      }
    | undefined;
}

// Reuse the SAME object/Map across Next.js dev HMR module re-evaluations —
// same pattern (and reason) as src/lib/db/core.ts's `globalThis.__omnirouteDb`.
// Without this, an edit anywhere in this module's dependency graph resets
// in-flight request tracking to empty mid-stream, so a live poll against
// getPendingById() (RequestLoggerDetail.tsx's Conversation Context section)
// silently stops seeing partialAssistantText for a request that started
// before the reload — the request keeps streaming fine, but the *next*
// module instance's pendingById has never heard of it.
const pendingState = (globalThis.__omnirouteUsageHistoryPendingState ??= {
  pendingRequests: {
    byModel: Object.create(null) as Record<string, number>,
    byAccount: Object.create(null) as Record<string, Record<string, number>>,
    details: Object.create(null) as Record<string, Record<string, PendingRequestDetail[]>>,
  },
  totalPendingDetailBytes: 0,
  pendingById: new Map<string, PendingRequestDetail>(),
  pendingIdByCorrelation: new Map<string, { id: string; touchedAt: number }>(),
});

const pendingRequests = pendingState.pendingRequests;

/**
 * O(1) ID → PendingRequestDetail lookup map.
 * Populated when a detail is created and cleaned up when it is removed/finalized.
 */
const pendingById = pendingState.pendingById;

// Live incident: a combo dispatch calls trackPendingRequest once PER TARGET
// ATTEMPT (open-sse/handlers/chatCore.ts's single "started" call site, hit
// again on every fallback), each generating its OWN fresh id. A dashboard tab
// polling /api/logs/<id> for the FIRST attempt goes stale the moment that
// attempt finalizes and the combo silently retries with a different target
// under a different id -- the tab has no way to discover the new id, and the
// request keeps streaming (successfully) with nobody watching it live. Since
// correlationId is already stable across every attempt of one client request
// (see the trackPendingRequest call site's `correlationId` metadata field),
// reusing the SAME pending id for every attempt sharing a correlationId keeps
// one dashboard tab's poll target valid across combo fallbacks. Bounded by
// PENDING_SWEEP_INTERVAL_MS's existing reaper cycle (see sweepStalePendingRequests)
// so this never grows unboundedly with one-shot correlation ids.
const pendingIdByCorrelation = pendingState.pendingIdByCorrelation;

const DEFAULT_MAX_PENDING_REQUEST_AGE_MS = 60 * 60 * 1000;
const DEFAULT_MAX_PENDING_DETAILS = 5000;
const PENDING_SWEEP_INTERVAL_MS = 5 * 60 * 1000;
const MAX_PENDING_DETAIL_BYTES = 256 * 1024 * 1024;

/** Monotonic suffix making pending ids unique even inside one millisecond. */
let pendingIdSequence = 0;

/** Recursive retained-size estimate (string bytes + fixed per-node overhead). */
function estimatePendingBytes(value: unknown, seen = new WeakSet<object>()): number {
  if (value === null || value === undefined) return 0;
  if (typeof value === "string") return Buffer.byteLength(value, "utf8");
  if (typeof value === "number" || typeof value === "bigint") return 8;
  if (typeof value === "boolean") return 4;
  if (typeof value !== "object" || seen.has(value)) return 0;
  seen.add(value);
  if (Array.isArray(value)) {
    return 32 + value.reduce((total, entry) => total + estimatePendingBytes(entry, seen), 0);
  }
  let bytes = 64;
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    bytes += Buffer.byteLength(key, "utf8") + estimatePendingBytes(entry, seen);
  }
  return bytes;
}

/**
 * Variable-size fields counted against the pending-map byte ceiling. Stream
 * captures are charged too: updatePendingRequestStreamChunksById stores an owned
 * snapshot and re-measures it, so removal must subtract the same field.
 */
const PENDING_PAYLOAD_FIELDS = [
  "providerUrl",
  "clientRequest",
  "providerRequest",
  "providerResponse",
  "clientResponse",
  "streamChunks",
] as const;

function pendingDetailBytes(detail: PendingRequestDetail): number {
  let bytes = 256; // scalars: id/model/provider/correlationId/tokens
  for (const field of PENDING_PAYLOAD_FIELDS) {
    bytes += estimatePendingBytes(detail[field]);
  }
  return bytes;
}

/**
 * Merge normalized metadata into a tracked detail. Only a payload field can move
 * the retained byte total, so scalar-only updates (stage, status, tokens) skip the
 * before/after walks over the retained previews.
 */
function applyPendingMetadata(detail: PendingRequestDetail, normalized: PendingRequestMetadata) {
  if (!PENDING_PAYLOAD_FIELDS.some((field) => field in normalized)) {
    Object.assign(detail, normalized);
    return;
  }
  const before = pendingDetailBytes(detail);
  Object.assign(detail, normalized);
  pendingState.totalPendingDetailBytes += pendingDetailBytes(detail) - before;
}

function removePendingCorrelationFor(detail: PendingRequestDetail): void {
  if (!detail.correlationId) return;
  const correlationEntry = pendingIdByCorrelation.get(detail.correlationId);
  if (correlationEntry?.id === detail.id) {
    pendingIdByCorrelation.delete(detail.correlationId);
  }
}

/**
 * Accounted pending-preview byte total for `pendingById`
 * (`pendingState.totalPendingDetailBytes`, shared across module reloads). The
 * 5000-entry cap bounds COUNT but not preview bytes: each entry retains up to
 * four payloads (clientRequest + providerRequest + providerResponse +
 * clientResponse, see pendingRequestScope.ts::PENDING_PAYLOAD_KEYS). Payloads
 * are preview-truncated first, so a worst-case entry measures ~50 KB and the
 * 5000 cap lands near 250 MB — close enough to the process ceiling that a byte
 * ceiling is the safer invariant, and it bounds those previews within a single
 * burst instead of waiting for the 5-minute age sweep. Mirrors the accounting
 * completedRequestDetails.ts already does for the same payloads.
 */
// Older module instances preserved the map without a shared byte total. Recount
// that legacy state once, after the payload-size helpers are initialized.
if (!Number.isFinite(pendingState.totalPendingDetailBytes)) {
  pendingState.totalPendingDetailBytes = 0;
  for (const detail of pendingById.values()) {
    pendingState.totalPendingDetailBytes += pendingDetailBytes(detail);
  }
}

/**
 * Hard byte ceiling on the pending map. Runs after every insert so a burst of
 * large-context requests cannot push the process past the 85% heap guard before
 * the 5-minute age sweep runs. Eviction order matches the count-cap path
 * (stale-marked first, then oldest) so the dashboard's pending counters self-heal.
 */
function enforcePendingByteCeiling(): void {
  if (pendingState.totalPendingDetailBytes <= MAX_PENDING_DETAIL_BYTES) return;
  const victims = [...pendingById.values()].sort((a, b) => {
    if (Boolean(a.stale) !== Boolean(b.stale)) return a.stale ? -1 : 1;
    return a.startedAt - b.startedAt;
  });
  for (const detail of victims) {
    if (pendingState.totalPendingDetailBytes <= MAX_PENDING_DETAIL_BYTES) break;
    const modelKey = detail.provider ? `${detail.model} (${detail.provider})` : detail.model;
    forgetPendingDetail(detail);
    removePendingCorrelationFor(detail);
    if (detail.connectionId && isSafeKey(modelKey)) {
      const bucket = pendingRequests.details[detail.connectionId]?.[modelKey];
      if (bucket) {
        const index = bucket.indexOf(detail);
        if (index >= 0) bucket.splice(index, 1);
      }
      cleanupPendingDetails(detail.connectionId, modelKey);
      decrementPendingCounters(modelKey, detail.connectionId);
    }
  }
}

/** Retained bytes currently held by the pending map (diagnostics + tests). */
export function getPendingRetainedBytes(): number {
  return pendingState.totalPendingDetailBytes;
}
let _pendingSweepTimer: ReturnType<typeof setInterval> | null = null;

export function getMaxPendingRequestAgeMs(
  rawValue: string | undefined = process.env.MAX_PENDING_REQUEST_AGE_MS
): number {
  const parsed = Number.parseInt(rawValue ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_MAX_PENDING_REQUEST_AGE_MS;
}

export function getMaxPendingDetails(
  rawValue: string | undefined = process.env.MAX_PENDING_DETAILS
): number {
  const parsed = Number(rawValue);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : DEFAULT_MAX_PENDING_DETAILS;
}

function enforcePendingCorrelationLimit(maxEntries = getMaxPendingDetails()): void {
  while (pendingIdByCorrelation.size > maxEntries) {
    const oldest = pendingIdByCorrelation.keys().next();
    if (oldest.done) return;
    pendingIdByCorrelation.delete(oldest.value);
  }
}

function ensurePendingSweepTimer(): void {
  if (_pendingSweepTimer || typeof setInterval !== "function") return;
  _pendingSweepTimer = setInterval(() => {
    try {
      sweepStalePendingRequests();
    } catch {
      /* never let the reaper throw on the timer thread */
    }
  }, PENDING_SWEEP_INTERVAL_MS);
  // Don't keep the process alive just for the reaper.
  (_pendingSweepTimer as { unref?: () => void })?.unref?.();
}

/**
 * Marks over-age pending-request details so a stuck request stays visible on the
 * dashboard for one sweep interval, then removes the payload-free detail and
 * enforces a hard size cap. Exported for deterministic testing.
 * @returns number of entries removed.
 */
export function sweepStalePendingRequests(
  now: number = Date.now(),
  maxAgeMs: number = getMaxPendingRequestAgeMs()
): number {
  let removed = 0;

  const remove = (detail: PendingRequestDetail): void => {
    const modelKey = detail.provider ? `${detail.model} (${detail.provider})` : detail.model;
    forgetPendingDetail(detail);
    if (detail.connectionId && isSafeKey(modelKey)) {
      const bucket = pendingRequests.details[detail.connectionId]?.[modelKey];
      if (bucket) {
        const index = bucket.indexOf(detail);
        if (index >= 0) bucket.splice(index, 1);
      }
      cleanupPendingDetails(detail.connectionId, modelKey);
      decrementPendingCounters(modelKey, detail.connectionId);
    }
    removePendingCorrelationFor(detail);
    removed++;
  };

  for (const detail of pendingById.values()) {
    if (detail.stale) {
      if (typeof detail.sweptAt === "number" && now - detail.sweptAt >= PENDING_SWEEP_INTERVAL_MS) {
        remove(detail);
      }
      continue;
    }
    if (now - detail.startedAt > maxAgeMs) {
      // Prune heavyweight payloads while preserving lightweight metadata
      // needed for dashboard visibility: model, provider, correlationId, tokens,
      // and the counters. The full request/response bodies are discarded so they
      // no longer accumulate in RSS.
      const before = pendingDetailBytes(detail);
      detail.clientRequest = undefined;
      detail.providerRequest = undefined;
      detail.providerResponse = undefined;
      detail.clientResponse = undefined;
      detail.streamChunks = undefined;
      detail.streamChunksBytes = undefined;
      detail.stage = undefined;
      detail.stageUpdatedAt = undefined;
      detail.error = undefined;
      detail.errorCode = undefined;
      pendingState.totalPendingDetailBytes += pendingDetailBytes(detail) - before;
      detail.sweptAt = now;
      detail.stale = true;
    }
  }

  // Hard backstop: if entries are still piling up faster than they age out, drop the oldest
  // beyond the cap.
  const maxPendingDetails = getMaxPendingDetails();
  if (pendingById.size > maxPendingDetails) {
    const overflow = pendingById.size - maxPendingDetails;
    const oldest = [...pendingById.values()]
      .sort((a, b) => {
        if (Boolean(a.stale) !== Boolean(b.stale)) return a.stale ? -1 : 1;
        return a.startedAt - b.startedAt;
      })
      .slice(0, overflow);
    for (const detail of oldest) remove(detail);
  }

  // pendingIdByCorrelation entries are correlation ids, never reused across
  // separate client requests, so nothing else ever removes them — same
  // age/cap sweep as pendingById above, or the map grows unboundedly.
  for (const [correlationId, entry] of pendingIdByCorrelation) {
    if (now - entry.touchedAt > maxAgeMs) pendingIdByCorrelation.delete(correlationId);
  }
  enforcePendingCorrelationLimit(maxPendingDetails);

  return removed;
}

/** Prototype-pollution denylist — prevents crafted model/provider names from mutating Object.prototype. */
const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
function isSafeKey(key: string): boolean {
  return !UNSAFE_KEYS.has(key);
}

/** Capture attempt ownership before an async boundary can replace the shared ID view. */
export function capturePendingRequestOwner(id: string): PendingRequestOwner {
  const detail = pendingById.get(id);
  return { detailRef: detail ? new WeakRef(detail) : null };
}

function resolvePendingIdentity(identity: PendingRequestIdentity | null | undefined) {
  if (typeof identity === "string") return pendingById.get(identity);
  const detail = identity?.detailRef?.deref();
  if (!detail?.connectionId) return undefined;
  const modelKey = detail.provider ? `${detail.model} (${detail.provider})` : detail.model;
  const bucket = pendingRequests.details[detail.connectionId]?.[modelKey];
  return bucket?.includes(detail) ? detail : undefined;
}

function forgetPendingDetail(detail: PendingRequestDetail, bytes = pendingDetailBytes(detail)) {
  if (pendingById.get(detail.id) === detail) pendingById.delete(detail.id);
  pendingState.totalPendingDetailBytes -= bytes;
}

function removePendingDetail(detail: PendingRequestDetail): boolean {
  if (!detail.connectionId) return false;
  const modelKey = detail.provider ? `${detail.model} (${detail.provider})` : detail.model;
  const bucket = pendingRequests.details[detail.connectionId]?.[modelKey];
  const index = bucket?.indexOf(detail) ?? -1;
  if (index < 0) return false;
  const bytes = pendingDetailBytes(detail);
  bucket.splice(index, 1);
  forgetPendingDetail(detail, bytes);
  cleanupPendingDetails(detail.connectionId, modelKey);
  decrementPendingCounters(modelKey, detail.connectionId);
  return true;
}

/**
 * Track a pending request.
 */
export function trackPendingRequest(
  model: string,
  provider: string,
  connectionId: string | null,
  started: boolean,
  metadata?: PendingRequestMetadata,
  pendingRequestId?: PendingRequestIdentity
) {
  if (!started && pendingRequestId && typeof pendingRequestId !== "string") {
    const detail = resolvePendingIdentity(pendingRequestId);
    if (detail) removePendingDetail(detail);
    return;
  }
  const legacyRequestId = typeof pendingRequestId === "string" ? pendingRequestId : undefined;
  const modelKey = provider ? `${model} (${provider})` : model;
  if (!isSafeKey(modelKey)) return;
  const normalizedMetadata = normalizePendingMetadata(metadata);
  // An id that is no longer listed was already withdrawn (completion and
  // disconnect both end the same request): leave every counter untouched.
  if (!started && legacyRequestId && connectionId) {
    const listed = pendingRequests.details[connectionId]?.[modelKey];
    if (!listed?.some((entry) => entry.id === legacyRequestId)) return;
  }

  // Ensure the orphaned-pending reaper is running once pending tracking is in use.
  if (started) ensurePendingSweepTimer();

  // Use hasOwnProperty guard to prevent prototype pollution via crafted keys
  if (!Object.hasOwn(pendingRequests.byModel, modelKey)) {
    pendingRequests.byModel[modelKey] = 0;
  }
  pendingRequests.byModel[modelKey] = Math.max(
    0,
    pendingRequests.byModel[modelKey] + (started ? 1 : -1)
  );

  if (connectionId) {
    if (!Object.hasOwn(pendingRequests.byAccount, connectionId)) {
      pendingRequests.byAccount[connectionId] = Object.create(null) as Record<string, number>;
    }
    if (!Object.hasOwn(pendingRequests.details, connectionId)) {
      pendingRequests.details[connectionId] = Object.create(null) as Record<
        string,
        PendingRequestDetail[]
      >;
    }
    if (!Object.hasOwn(pendingRequests.byAccount[connectionId], modelKey)) {
      pendingRequests.byAccount[connectionId][modelKey] = 0;
    }
    pendingRequests.byAccount[connectionId][modelKey] = Math.max(
      0,
      pendingRequests.byAccount[connectionId][modelKey] + (started ? 1 : -1)
    );

    const nextCount = pendingRequests.byAccount[connectionId][modelKey];
    if (started && nextCount > 0) {
      if (!pendingRequests.details[connectionId][modelKey]) {
        pendingRequests.details[connectionId][modelKey] = [];
      }
      const now = Date.now();
      // Reuse the same pending id across every target attempt of one client
      // request (see pendingIdByCorrelation's module-level comment) so a
      // dashboard tab's live poll survives a combo fallback to a different
      // target instead of silently going stale. Concurrent speculative
      // attempts (combo.ts's zeroLatencyOptimizationsEnabled hedging) can
      // race two "started" calls for the same correlationId — the second
      // simply overwrites the id-keyed view of the first's still-live entry,
      // no worse than today's per-attempt id (which loses tracking entirely
      // once any attempt finalizes) and self-corrects on the next attempt.
      const reusableId = normalizedMetadata.correlationId
        ? pendingIdByCorrelation.get(normalizedMetadata.correlationId)?.id
        : undefined;
      const newDetail = {
        // crypto RNG (not Math.random) to satisfy CodeQL js/insecure-randomness —
        // this pending-request id flows into attempt logging; it's a correlation
        // id, not a security secret.
        // A pending id must be unique across CONCURRENT requests, and thousands can
        // be tracked inside one millisecond. The old `${now}-${uuid.slice(0,6)}`
        // form had only a 24-bit random suffix, so a 5,000-request burst collided
        // ~52% of the time (birthday bound); `pendingById.set` then silently
        // overwrote the earlier entry, so a live request's pending row vanished
        // from the map while its bucket still listed it. Keep the timestamp for
        // ordering/readability, and add a monotonic counter + full random bytes.
        id:
          reusableId ??
          `${now}-${(globalThis.crypto.randomUUID() as string).replace(/-/g, "").slice(0, 12)}-${(++pendingIdSequence).toString(
            36
          )}`,
        attemptGeneration: globalThis.crypto.randomUUID(),
        model,
        provider,
        connectionId,
        startedAt: now,
        requestType: getCallLogRequestTypeContext() ?? null,
        ...normalizedMetadata,
      };
      pendingRequests.details[connectionId][modelKey].push(newDetail);
      pendingById.set(newDetail.id, newDetail);
      pendingState.totalPendingDetailBytes += pendingDetailBytes(newDetail);
      enforcePendingByteCeiling();
      if (normalizedMetadata.correlationId && pendingById.get(newDetail.id) === newDetail) {
        pendingIdByCorrelation.delete(normalizedMetadata.correlationId);
        pendingIdByCorrelation.set(normalizedMetadata.correlationId, {
          id: newDetail.id,
          touchedAt: now,
        });
        enforcePendingCorrelationLimit();
      }
      return newDetail.id;
    } else if (!started && nextCount >= 0) {
      if (legacyRequestId) {
        const bucket = pendingRequests.details[connectionId][modelKey];
        const [removed] = bucket.splice(
          bucket.findIndex((entry) => entry.id === legacyRequestId),
          1
        );
        if (removed) {
          forgetPendingDetail(removed);
        }
      } else if (pendingRequests.details[connectionId]?.[modelKey]?.length) {
        const removed = pendingRequests.details[connectionId][modelKey].shift();
        if (removed) {
          forgetPendingDetail(removed);
        }
      }
      if (!pendingRequests.details[connectionId]?.[modelKey]?.length) {
        delete pendingRequests.details[connectionId]?.[modelKey];
        if (Object.keys(pendingRequests.details[connectionId] || {}).length === 0) {
          delete pendingRequests.details[connectionId];
        }
      }
    }
  }
}

export function updatePendingRequest(
  model: string,
  provider: string,
  connectionId: string | null,
  metadata: PendingRequestMetadata
) {
  if (!connectionId) return;
  const modelKey = provider ? `${model} (${provider})` : model;
  if (!isSafeKey(modelKey)) return;
  const details = pendingRequests.details[connectionId]?.[modelKey];
  if (!details?.length) return;
  const lastIdx = details.length - 1;
  // providerRequest / providerResponse / clientResponse land HERE, on an
  // already-tracked entry, not on insert. Without re-measuring, the running total
  // undercounts and the byte ceiling silently stops enforcing in production.
  const detail = details[lastIdx];
  const normalized = normalizePendingMetadata(metadata);
  if (!pendingRequests.details[connectionId]?.[modelKey]?.includes(detail)) return;
  applyPendingMetadata(detail, normalized);
  enforcePendingByteCeiling();
}

export function updatePendingRequestById(
  id: PendingRequestIdentity | null,
  metadata: PendingRequestMetadata
) {
  const detail = resolvePendingIdentity(id);
  if (!detail) return false;
  const normalized = normalizePendingMetadata(metadata);
  if (resolvePendingIdentity(id) !== detail) return false;
  applyPendingMetadata(detail, normalized);
  enforcePendingByteCeiling();
  return true;
}

/** Link the first confirmed insert to its exact preview, before or after finalization. */
export function markRequestPersistedById(
  id: unknown,
  attemptGeneration: unknown,
  persistedLogId: string
) {
  if (typeof id !== "string" || typeof attemptGeneration !== "string") return;
  const pending = pendingById.get(id);
  if (pending?.attemptGeneration === attemptGeneration) pending.persistedLogId ??= persistedLogId;
  const completed = getCompletedDetails().get(id);
  if (completed?.attemptGeneration === attemptGeneration && !completed.persistedLogId) {
    storeCompletedDetail({ ...completed, persistedLogId });
  }
}

/** Attach scalar usage to the exact attempt, even if its stream already finalized. */
export function updateRequestTokensById(id: unknown, tokens: PendingRequestDetail["tokens"]) {
  if (typeof id !== "string") return;
  const pending = pendingById.get(id);
  if (pending) {
    pending.tokens = tokens;
    return;
  }
  const completed = getCompletedDetails().get(id);
  if (completed) storeCompletedDetail({ ...completed, tokens });
}

/**
 * Update the first (oldest) pending request detail and then remove it.
 * Unlike updatePendingRequest which targets the last entry, this is designed
 * for the non-streaming completion path where the oldest entry must be finalized
 * before trackPendingRequest(false) removes it from the FIFO queue.
 */
function decrementPendingCounters(modelKey: string, connectionId: string) {
  if (Object.hasOwn(pendingRequests.byModel, modelKey)) {
    pendingRequests.byModel[modelKey] = Math.max(0, pendingRequests.byModel[modelKey] - 1);
    if (pendingRequests.byModel[modelKey] === 0) delete pendingRequests.byModel[modelKey];
  }
  if (Object.hasOwn(pendingRequests.byAccount, connectionId)) {
    if (Object.hasOwn(pendingRequests.byAccount[connectionId], modelKey)) {
      pendingRequests.byAccount[connectionId][modelKey] = Math.max(
        0,
        pendingRequests.byAccount[connectionId][modelKey] - 1
      );
      if (pendingRequests.byAccount[connectionId][modelKey] === 0) {
        delete pendingRequests.byAccount[connectionId][modelKey];
      }
    }
    if (
      !pendingRequests.byAccount[connectionId] ||
      Object.keys(pendingRequests.byAccount[connectionId]).length === 0
    ) {
      delete pendingRequests.byAccount[connectionId];
    }
  }
}

function cleanupPendingDetails(connectionId: string, modelKey: string) {
  if (!pendingRequests.details[connectionId]?.[modelKey]?.length) {
    delete pendingRequests.details[connectionId]?.[modelKey];
  }
  if (
    !pendingRequests.details[connectionId] ||
    Object.keys(pendingRequests.details[connectionId]).length === 0
  ) {
    delete pendingRequests.details[connectionId];
  }
}

function finalizePendingDetailAt(
  connectionId: string,
  modelKey: string,
  index: number,
  metadata: PendingRequestMetadata
): string | null {
  if (!isSafeKey(modelKey)) return null;
  const details = pendingRequests.details[connectionId]?.[modelKey];
  if (!details?.length || index < 0 || index >= details.length) return null;

  const detail = details[index];
  try {
    const completedAt = Date.now();
    const updated = {
      ...detail,
      ...normalizePendingMetadata(metadata),
      completedAt,
      durationMs: Math.max(0, completedAt - detail.startedAt),
    };
    const storedCompletedDetail = storeCompletedDetail(updated);
    if (storedCompletedDetail) {
      maybeEnrichCompletedDetail(updated, connectionId);
      scheduleCompletedDetailCleanup(updated.id);
    }
    return detail.id;
  } finally {
    // Completed-detail retention must not keep a terminal attempt pending.
    removePendingDetail(detail);
  }
}

export function finalizePendingRequest(
  model: string,
  provider: string,
  connectionId: string | null,
  metadata: PendingRequestMetadata
) {
  if (!connectionId) return;
  const modelKey = provider ? `${model} (${provider})` : model;
  finalizePendingDetailAt(connectionId, modelKey, 0, metadata);
}

export function finalizePendingRequestById(
  id: PendingRequestIdentity | null | undefined,
  metadata: PendingRequestMetadata
): boolean {
  const detail = resolvePendingIdentity(id);
  if (!detail?.connectionId) return false;
  const modelKey = detail.provider ? `${detail.model} (${detail.provider})` : detail.model;
  if (!isSafeKey(modelKey)) return false;
  const details = pendingRequests.details[detail.connectionId]?.[modelKey];
  const index = details?.indexOf(detail) ?? -1;
  return finalizePendingDetailAt(detail.connectionId, modelKey, index, metadata) !== null;
}

/**
 * Finalize the most recent (last) pending request for the given model/provider/connection.
 * This remains as a compatibility fallback for callers that do not have a request id.
 */
export function finalizeMostRecentPendingRequest(
  model: string,
  provider: string,
  connectionId: string | null,
  metadata: PendingRequestMetadata
) {
  if (!connectionId) return;
  const modelKey = provider ? `${model} (${provider})` : model;
  if (!isSafeKey(modelKey)) return;
  const details = pendingRequests.details[connectionId]?.[modelKey];
  if (!details?.length) return;
  finalizePendingDetailAt(connectionId, modelKey, details.length - 1, metadata);
}

export { getCompletedDetails } from "./completedRequestDetails";

/** Store an owned snapshot so caller array mutations cannot bypass byte accounting. */
export function updatePendingRequestStreamChunksById(
  id: string,
  streamChunks: PendingRequestDetail["streamChunks"]
): boolean {
  const entry = pendingById.get(id);
  if (!entry) return false;
  // Charge only the streamChunks delta instead of re-walking the whole
  // detail before+after every 64 KB sync (was O(stream²) over a long stream).
  const before = entry.streamChunksBytes ?? estimatePendingBytes(entry.streamChunks);
  entry.streamChunks = streamChunks
    ? Object.fromEntries(
        Object.entries(streamChunks).map(([key, chunks]) => [key, chunks?.slice()])
      )
    : streamChunks;
  const after = estimatePendingBytes(entry.streamChunks);
  entry.streamChunksBytes = after;
  pendingState.totalPendingDetailBytes += after - before;
  enforcePendingByteCeiling();
  return true;
}

export function updatePendingRequestStreamChunks(
  model: string,
  provider: string,
  connectionId: string | null,
  streamChunks: {
    provider?: string[];
    openai?: string[];
    client?: string[];
  } | null
) {
  if (!connectionId) return;
  const modelKey = provider ? `${model} (${provider})` : model;
  if (!isSafeKey(modelKey)) return;
  const details = pendingRequests.details[connectionId]?.[modelKey];
  if (!details?.length) return;
  updatePendingRequestStreamChunksById(details[0].id, streamChunks);
}

/**
 * Get the pending requests state (for usageStats).
 * @returns {{ byModel: Record<string, number>, byAccount: Record<string, Record<string, number>> }}
 */
export function getPendingRequests(): {
  byModel: Record<string, number>;
  byAccount: Record<string, Record<string, number>>;
} {
  return pendingRequests;
}

export function getPendingById(): Map<string, PendingRequestDetail> {
  return pendingById;
}

/** Live in-flight request count for the healthz stall sampler. */
export function getInflightRequestCount(): number {
  return pendingById.size;
}

/**
 * Clear all pending request counts.
 * Used for admin reset when counts leak due to uncaught timeouts or process-level errors.
 */
export function clearPendingRequests() {
  pendingRequests.byModel = Object.create(null) as Record<string, number>;
  pendingRequests.byAccount = Object.create(null) as Record<string, Record<string, number>>;
  pendingRequests.details = Object.create(null) as Record<
    string,
    Record<string, PendingRequestDetail[]>
  >;
  pendingById.clear();
  pendingIdByCorrelation.clear();
  pendingState.totalPendingDetailBytes = 0;
  clearCompletedDetails();
}

// ──────────────── getUsageDb Shim (backward compat) ────────────────

const MAX_ROWS = 10000;

/**
 * Returns an object compatible with the old LowDB interface.
 * Only `api/usage/analytics/route.js` uses this — it reads `db.data.history`.
 *
 * @param sinceIso - ISO timestamp to filter from (inclusive)
 * @param limit - Max rows to return (default 10,000)
 * @param cursor - Timestamp cursor for pagination (exclusive, for next page)
 */
export async function getUsageDb(sinceIso?: string | null, limit?: number, cursor?: string | null) {
  const db = getDbInstance();
  const maxRows = Number.isFinite(Number(limit)) && Number(limit) > 0 ? Number(limit) : MAX_ROWS;

  let rows;
  if (cursor) {
    // Cursor-based pagination (next page after cursor)
    // Use > cursor to get rows after the last timestamp of previous page (ASC order)
    rows = sinceIso
      ? db
          .prepare(
            `SELECT * FROM usage_history WHERE timestamp >= ? AND timestamp > ? ORDER BY timestamp ASC LIMIT ?`
          )
          .all(sinceIso, cursor, maxRows)
      : db
          .prepare(`SELECT * FROM usage_history WHERE timestamp > ? ORDER BY timestamp ASC LIMIT ?`)
          .all(cursor, maxRows);
  } else if (sinceIso) {
    // Initial query with date filter
    rows = db
      .prepare(`SELECT * FROM usage_history WHERE timestamp >= ? ORDER BY timestamp ASC LIMIT ?`)
      .all(sinceIso, maxRows);
  } else {
    // No filter - get all (with limit)
    rows = db.prepare(`SELECT * FROM usage_history ORDER BY timestamp ASC LIMIT ?`).all(maxRows);
  }

  const history = rows.map(mapUsageHistoryRow);
  await attachCpaAccountLabels(history);

  // Provide next cursor if we hit the limit (more rows exist)
  const nextCursor =
    rows.length === maxRows ? toStringOrNull(asRecord(rows[rows.length - 1]).timestamp) : null;

  return { data: { history, nextCursor } };
}

// ──────────────── Save Request Usage ────────────────

/**
 * Controls the legacy natural-key guard for one usage write.
 *
 * Normal callers keep the default so repeated callbacks for one request remain
 * one row. A writer that already owns a distinct physical-attempt boundary may
 * explicitly disable that guard without changing the row, cache, event, or
 * account-attribution paths below.
 */
export interface SaveRequestUsageOptions {
  deduplicate?: boolean;
}

function observeMediaUsage(entry: UsageEntry, mediaWrites: CallLogApiKeyContext["mediaWrites"]) {
  if (
    mediaWrites &&
    entry.success === true &&
    (entry.endpoint === mediaWrites.endpoint ||
      (entry.endpoint === "video" && mediaWrites.endpoint === "/v1/videos/generations"))
  ) {
    mediaWrites.usage = true;
  }
}

/** A request whose Logging switches are off keeps its usage row, without the verified subject. */
function getLoggableEndUserId(apiKeyId: string | null, scope: CallLogContentScope) {
  const endUserId = getVerifiedEndUserId(apiKeyId);
  return endUserId && !isCallLogContentOff(scope) ? endUserId : null;
}

function resolveUsageAttribution(entry: UsageEntry) {
  const apiKeyContext = getCallLogApiKeyContext();
  const mediaWrites = apiKeyContext?.mediaWrites;
  const apiKeyId = entry.apiKeyId || apiKeyContext?.apiKeyId || null;
  const connectionId =
    entry.connectionId ?? (mediaWrites ? apiKeyContext?.connectionId : undefined);
  observeMediaUsage(entry, mediaWrites);
  return {
    ...entry,
    timestamp: entry.timestamp || new Date().toISOString(),
    apiKeyId,
    apiKeyName: entry.apiKeyName || apiKeyContext?.apiKeyName || null,
    endUserId: getLoggableEndUserId(apiKeyId, { ...entry, connectionId }),
    connectionId,
  };
}

/** Save request usage entry to SQLite. */
export async function saveRequestUsage(entry: UsageEntry, options: SaveRequestUsageOptions = {}) {
  if (!shouldPersistToDisk) return;

  // Freeze the timestamp on the first attempt so the deferred retry replays
  // the same value and the dedup guard keys both attempts identically.
  // Fall back to the request-scoped api-key context, exactly as saveCallLogOperation
  // does. The context exists so callers need not thread identity through every
  // handler, but this writer only ever read `entry.apiKeyId` — so media paths, which
  // set the context once in the route, stored an unattributed usage row while their
  // call-log row came out attributed. Attribution matters here more than in call_logs:
  // this table is what the per-key usage aggregation reads. Resolved before the write
  // so a deferred retry (outside the request's async context) keeps the attribution.
  const frozenEntry = resolveUsageAttribution(entry);

  // Agent-session counters are priced before the write (pricing is async) and replayed
  // unchanged by the deferred retry; requests without an agent identity skip the await.
  let writeOptions: UsageWriteOptions = options;
  try {
    if (frozenEntry.agentContext) {
      const serviceTier = normalizeServiceTier(entry.serviceTier ?? entry.service_tier);
      const agentSession = await sessions.buildAgentSessionUsage(
        frozenEntry,
        frozenEntry.timestamp,
        serviceTier
      );
      // The turn transcript is stored on the session, so it only matters when there is one.
      const sessionTurn = agentSession ? await loggableSessionTurn(frozenEntry) : null;
      writeOptions = { ...options, agentSession, sessionTurn };
    }
    if (isUsageBatchWriteEnabled()) enqueueUsageWrite(frozenEntry, writeOptions);
    else attemptWrite(frozenEntry, writeOptions);
  } catch (error) {
    if (!isWriteLockError(error)) {
      console.error("Failed to save usage stats:", error);
      return;
    }
    scheduleWriteRetry(frozenEntry, writeOptions);
  }
}

// ──────────────── Get Usage History ────────────────

export interface UsageHistoryFilter {
  provider?: string;
  model?: string;
  startDate?: string | number | Date;
  endDate?: string | number | Date;
}

/**
 * Get usage history with optional filters.
 */
export async function getUsageHistory(filter: UsageHistoryFilter = {}) {
  const db = getDbInstance();
  let sql = "SELECT * FROM usage_history";
  const conditions: string[] = [];
  const params: Record<string, unknown> = {};

  if (filter.provider) {
    conditions.push("provider = @provider");
    params.provider = filter.provider;
  }
  if (filter.model) {
    conditions.push("model = @model");
    params.model = filter.model;
  }
  if (filter.startDate) {
    conditions.push("timestamp >= @startDate");
    params.startDate = new Date(filter.startDate).toISOString();
  }
  if (filter.endDate) {
    conditions.push("timestamp <= @endDate");
    params.endDate = new Date(filter.endDate).toISOString();
  }

  if (conditions.length > 0) {
    sql += " WHERE " + conditions.join(" AND ");
  }
  sql += " ORDER BY timestamp ASC";

  const rows = db.prepare(sql).all(params);
  const history = rows.map(mapUsageHistoryRow);
  await attachCpaAccountLabels(history);
  return history;
}

async function attachCpaAccountLabels(
  rows: Array<{ cpaAuthIndex: string | null; cpaAccountLabel: string | null }>
): Promise<void> {
  if (!rows.some((row) => row.cpaAuthIndex)) return;
  try {
    const { getCliproxyAccountHealth, labelForCliproxyAuthIndex } =
      await import("@/lib/services/cliproxyAccountHealth");
    const health = await getCliproxyAccountHealth();
    for (const row of rows) {
      row.cpaAccountLabel = labelForCliproxyAuthIndex(row.cpaAuthIndex, health.accounts);
    }
  } catch {
    // The opaque index remains when the sanitized account-health read fails.
  }
}

export type { ModelLatencyStatsEntry } from "./usageHistory/helpers";

/**
 * Aggregate rolling latency stats per provider/model from usage_history.
 * Used by auto-combo routing to incorporate real-world latency and reliability.
 * Also computes avgTtftMs/avgE2ELatencyMs/avgTokensPerSecond (#6875) via the
 * accumulateLatencySample/buildLatencyStatsEntry helpers.
 */
export async function getModelLatencyStats(
  options: {
    windowHours?: number;
    minSamples?: number;
    maxRows?: number;
    provider?: string;
    model?: string;
  } = {}
): Promise<Record<string, ModelLatencyStatsEntry>> {
  const windowHours = resolvePositiveOption(options.windowHours, 24);
  const minSamples = resolvePositiveOption(options.minSamples, 1);
  const maxRows = resolvePositiveOption(options.maxRows, 10000);

  const db = getDbInstance();
  const sinceIso = new Date(Date.now() - windowHours * 60 * 60 * 1000).toISOString();

  type LatencyRow = {
    provider: string | null;
    model: string | null;
    success: number | null;
    latency_ms: number | null;
    ttft_ms: number | null;
    tokens_output: number | null;
    tokens_reasoning: number | null;
  };

  const conditions = ["timestamp >= @sinceIso", "provider IS NOT NULL", "model IS NOT NULL"];
  const queryParams: Record<string, unknown> = { sinceIso, maxRows };
  if (options.provider) {
    conditions.push("provider = @provider");
    queryParams.provider = options.provider;
  }
  if (options.model) {
    conditions.push("model = @model");
    queryParams.model = options.model;
  }
  // Opt-in: a provider bad minute (429, 408, 5xx) is not evidence about the model, so it
  // stays out of the reliability stats. Rows with no status keep counting.
  if (/^(1|true|yes|on)$/i.test(process.env.OMNIROUTE_STATS_SKIP_PROVIDER_MOMENT?.trim() ?? "")) {
    conditions.push(
      "(COALESCE(success, 1) != 0 OR status IS NULL OR (CAST(status AS INTEGER) NOT IN (408, 429) AND CAST(status AS INTEGER) < 500))"
    );
  }

  const rows = db
    .prepare(
      `
      SELECT provider, model, success, latency_ms, ttft_ms, tokens_output, tokens_reasoning
      FROM usage_history
      WHERE ${conditions.join(" AND ")}
      ORDER BY timestamp DESC
      LIMIT @maxRows
    `
    )
    .all(queryParams) as LatencyRow[];

  const grouped = new Map<string, ReturnType<typeof createLatencyBucket>>();

  for (const row of rows) {
    const provider = toStringOrNull(row.provider);
    const model = toStringOrNull(row.model);
    if (!provider || !model) continue;

    const key = `${provider}/${model}`;
    if (!grouped.has(key)) grouped.set(key, createLatencyBucket(provider, model));
    const bucket = grouped.get(key);
    if (!bucket) continue;

    bucket.totalRequests += 1;
    const isSuccess = toNumber(row.success) !== 0;
    if (isSuccess) bucket.successfulRequests += 1;

    accumulateLatencySample(
      bucket,
      toNumber(row.latency_ms),
      toNumber(row.ttft_ms),
      toNumber(row.tokens_output),
      isSuccess,
      toNumber(row.tokens_reasoning)
    );
  }

  const stats: Record<string, ModelLatencyStatsEntry> = {};
  for (const [key, bucket] of grouped.entries()) {
    const entry = buildLatencyStatsEntry(key, bucket, minSamples, windowHours);
    if (entry) stats[key] = entry;
  }

  return stats;
}

// ──────────────── Request Log Compatibility Shim ────────────────

/**
 * Legacy compatibility shim.
 * Request summary lines are no longer written to data/log.txt.
 */
export async function appendRequestLog({
  model: _model,
  provider: _provider,
  connectionId: _connectionId,
  tokens: _tokens,
  status: _status,
}: {
  model?: string;
  provider?: string;
  connectionId?: string;
  tokens?: unknown;
  status?: string | number;
}) {
  // Deprecated: request summaries now come from SQLite call_logs.
}

/**
 * Return recent request summaries generated from SQLite call_logs rows.
 */
export async function getRecentLogs(limit = 200) {
  try {
    const db = getDbInstance();
    const rows = db
      .prepare(
        `
        SELECT timestamp, model, provider, account, tokens_in, tokens_out, status
        FROM call_logs
        ORDER BY timestamp DESC
        LIMIT ?
      `
      )
      .all(limit) as Array<Record<string, unknown>>;

    return rows.map((row) => {
      const timestamp =
        typeof row.timestamp === "string" ? row.timestamp : new Date().toISOString();
      const provider = typeof row.provider === "string" ? row.provider.toUpperCase() : "-";
      const model = typeof row.model === "string" ? row.model : "-";
      const account = typeof row.account === "string" ? row.account : "-";
      const tokensIn = toNumber(row.tokens_in);
      const tokensOut = toNumber(row.tokens_out);
      const status = typeof row.status === "number" ? row.status : String(row.status || "-");
      return `${timestamp} | ${model} | ${provider} | ${account} | ${tokensIn} | ${tokensOut} | ${status}`;
    });
  } catch (error) {
    console.error(
      "[usageDb] Failed to read recent call logs:",
      error instanceof Error ? error.message : String(error)
    );
    return [];
  }
}
