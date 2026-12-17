import {
  getProviderLimitsCache,
  getStoredProviderLimitsFetchedAt,
  setProviderLimitsCache,
  type ProviderLimitsCacheEntry,
} from "@/lib/db/providerLimits";
import { assertCurrentAgyHome, expectedAgyHome } from "@/lib/db/providers/agyAccountHome";
import { hasMeasuredWindows } from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { requiresAgySignIn } from "@omniroute/open-sse/services/agyCliPlatform.ts";
import { quotaObservationStart } from "@/lib/usage/usageReading";
import { invalidateCodexQuotaCache } from "@omniroute/open-sse/services/codexQuotaFetcher.ts";
import { mergeProviderLimitsCacheEntry, toProviderLimitsCacheEntry } from "../providerLimitsCache";
import type { ProviderConnectionLike } from "./credentialRefresh";

type JsonRecord = Record<string, unknown>;
type SyncSource = "manual" | "scheduled";

export function cacheReadObservedAt(
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  readStartedAt: string
): string | undefined {
  const timedProvider =
    hasMeasuredWindows(connection.provider) ||
    ["codex", "codex-app-server"].includes(connection.provider);
  if (!timedProvider || usage._stale === true) return undefined;
  return new Date(
    quotaObservationStart(connection.provider, usage, Date.parse(readStartedAt))
  ).toISOString();
}

// Changing homes deletes the persisted cache in the same transaction. Read it only
// after the CLI returns, and reject legacy observations from before the latest login.
export function previousAgyReading(connection: ProviderConnectionLike, home: string) {
  assertCurrentAgyHome(connection.id, home);
  if (requiresAgySignIn(connection)) return null;
  const entry = getProviderLimitsCache(connection.id);
  const signedIn = Date.parse(String(connection.providerSpecificData?.importedAt ?? ""));
  if (entry && Number.isFinite(signedIn) && !(Date.parse(entry.fetchedAt) >= signedIn)) return null;
  return entry;
}

function storedQuotaResult(
  connection: ProviderConnectionLike,
  mergedUsage: JsonRecord,
  cache: ProviderLimitsCacheEntry,
  stored: ProviderLimitsCacheEntry,
  agyHome: string | undefined
): PersistedLimits | null {
  if ((agyHome !== undefined || cache.quotaProvider) && stored.fetchedAt !== cache.fetchedAt) {
    return { connection, usage: { ...stored }, cache: stored };
  }
  if (hasMeasuredWindows(connection.provider)) {
    return {
      connection,
      usage: {
        ...mergedUsage,
        quotas: stored.quotas,
        quotaGroups: stored.quotaGroups,
        fetchedAt: stored.fetchedAt,
      },
      cache: stored,
    };
  }
  if (
    typeof stored.resetCreditRedemptionAvailable === "boolean" ||
    typeof cache.resetCreditRedemptionAvailable === "boolean"
  ) {
    return { connection, usage: { ...stored }, cache: stored };
  }
  return null;
}

/** Reads are dated at dispatch, so a later stored date means a newer read already landed. */
function isOlderThanStoredRead(connectionId: string, fetchedAt: string): boolean {
  const stored = Date.parse(getStoredProviderLimitsFetchedAt(connectionId) ?? "");
  return Number.isFinite(stored) && stored > Date.parse(fetchedAt);
}

function servePreviousLimitsCache(
  connectionId: string,
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  newCache: ProviderLimitsCacheEntry,
  previous: ProviderLimitsCacheEntry
): { connection: ProviderConnectionLike; usage: JsonRecord; cache: ProviderLimitsCacheEntry } {
  if (previous.resetCreditRedemptionPending)
    return { connection, usage: { ...previous }, cache: previous };
  // Claude's banked count lives in the list-seeded memo (already on `usage` when known),
  // so a cached count — e.g. from before a redeem — must not come back through here.
  const isClaude = connection.provider === "claude";
  const bankedResetCredits = isClaude ? newCache.bankedResetCredits : previous.bankedResetCredits;
  let served = previous;
  if (isClaude && previous.bankedResetCredits !== bankedResetCredits) {
    const { bankedResetCredits: _cached, ...rest } = previous;
    served = setProviderLimitsCache(
      connectionId,
      bankedResetCredits === undefined ? rest : { ...rest, bankedResetCredits }
    );
  }
  const staleUsage: JsonRecord = {
    ...usage,
    quotas: previous.quotas,
    quotaGroups: previous.quotaGroups,
    modelQuotas: previous.modelQuotas,
    plan: previous.plan ?? usage.plan ?? null,
    bankedResetCredits,
    paidCredits: previous.paidCredits,
    resetCreditRedemptionAvailable: previous.resetCreditRedemptionAvailable,
    billing: previous.billing,
    message: null,
    ...(hasMeasuredWindows(connection.provider) && { fetchedAt: previous.fetchedAt }),
    _stale: true,
    _staleSince: previous.fetchedAt,
    _staleReason: newCache.message,
  };
  if (bankedResetCredits === undefined) delete staleUsage.bankedResetCredits;
  return { connection, usage: staleUsage, cache: served };
}

type PersistedLimits = {
  connection: ProviderConnectionLike;
  usage: JsonRecord;
  cache: ProviderLimitsCacheEntry;
};

/** A later flight already stored a newer read: serve that read instead of this one. */
function serveNewerStoredRead(
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  previous: ProviderLimitsCacheEntry
): PersistedLimits {
  return {
    connection,
    usage: {
      ...usage,
      quotas: previous.quotas,
      fetchedAt: previous.fetchedAt,
      source: previous.source,
      oauthUsageFetchedAt: previous.oauthUsageFetchedAt,
    },
    cache: previous,
  };
}

/** Codex serves the row as stored now, and drops the quota cache once this read is the current one. */
function serveCodexCurrentRead(
  connectionId: string,
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  mergedUsage: JsonRecord,
  cache: ProviderLimitsCacheEntry
): PersistedLimits {
  const current = getProviderLimitsCache(connectionId) ?? cache;
  if (!usage._stale && !usage.message && current.fetchedAt === cache.fetchedAt) {
    invalidateCodexQuotaCache(connectionId);
  }
  const { quotas, fetchedAt, source: cacheSource, oauthUsageFetchedAt } = current;
  return {
    connection,
    usage: {
      ...mergedUsage,
      quotas,
      fetchedAt,
      source: cacheSource,
      oauthUsageFetchedAt,
    },
    cache: current,
  };
}

export function persistMergedProviderLimitsCache(
  connectionId: string,
  connection: ProviderConnectionLike,
  usage: JsonRecord,
  source: SyncSource,
  readStartedAt: string,
  appServer?: { appServerBinding?: string; appServerAccountKey?: string }
): PersistedLimits {
  const newCache = toProviderLimitsCacheEntry(
    usage,
    source,
    cacheReadObservedAt(connection, usage, readStartedAt),
    connection.provider
  );
  const agyHome = expectedAgyHome(connection);
  const previous =
    agyHome === undefined
      ? getProviderLimitsCache(connectionId)
      : previousAgyReading(connection, agyHome);
  const cache = mergeProviderLimitsCacheEntry(connection.provider, newCache, previous);

  // Don't persist error-only entries (429 etc.) — would wipe prior good cache.
  if (cache === previous && (newCache.message || agyHome !== undefined)) {
    return servePreviousLimitsCache(connectionId, connection, usage, newCache, previous);
  }
  if (newCache.readFailed) {
    return {
      connection,
      usage: { ...usage, message: newCache.message, fetchedAt: cache.fetchedAt },
      cache,
    };
  }
  // A flight detached by the flight cap still persists when it settles: it must not replace
  // the read a later flight already stored.
  if (
    connection.provider === "codex" &&
    previous &&
    isOlderThanStoredRead(connectionId, newCache.fetchedAt)
  ) {
    return serveNewerStoredRead(connection, usage, previous);
  }

  const mergedUsage: JsonRecord = {
    ...usage,
    ...(cache.billing ? { billing: cache.billing } : {}),
  };
  const stored = setProviderLimitsCache(
    connectionId,
    cache,
    appServer?.appServerBinding,
    appServer?.appServerAccountKey,
    agyHome
  );
  const storedResult = storedQuotaResult(connection, mergedUsage, cache, stored, agyHome);
  if (storedResult) return storedResult;
  if (connection.provider === "codex") {
    return serveCodexCurrentRead(connectionId, connection, usage, mergedUsage, cache);
  }
  return { connection, usage: mergedUsage, cache };
}
