import { hasMeasuredQuotaReading } from "@/lib/usage/measuredQuotaReading";
import { hasMeasuredWindows } from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";

type QuotaObservationTransport = "app-server" | "oauth" | "measured";

interface AppServerCacheFloor {
  fetchedAt: number;
  pending: boolean;
  transport: QuotaObservationTransport;
  stale?: boolean;
}

export type AppServerCacheFloors = Map<string, AppServerCacheFloor>;

interface QuotaObservation {
  fetchedAt?: string | null;
  _stale?: boolean;
  _staleSince?: string;
  _staleReason?: string;
  plan?: unknown;
  message?: string | null;
  quotas?: Record<string, unknown> | null;
  source?: string | null;
  resetCreditRedemptionAvailable?: boolean;
  resetCreditRedemptionPending?: true;
  oauthUsageFetchedAt?: string | null;
}

export function quotaCardReading(raw: QuotaObservation, quotas: unknown[]) {
  return {
    quotas,
    plan: raw.plan || null,
    message: raw.message || null,
    raw,
    stale: raw._stale ? { since: raw._staleSince, reason: raw._staleReason } : null,
  };
}

// A reconnect keeps the connection ID. The account list and cache can arrive in either order.
export function currentProfileQuotas<T extends { raw?: QuotaObservation }>(
  connections: Array<{
    id: string;
    provider: string;
    providerSpecificData?: { importedAt?: string };
  }>,
  readings: Record<string, T>,
  times: Record<string, string>
) {
  let quotaData = readings;
  let lastRefreshedAt = times;
  for (const { id, provider, providerSpecificData } of connections) {
    if (provider !== "agy-acp" || !readings[id]) continue;
    const importedAt = Date.parse(providerSpecificData?.importedAt ?? "");
    const observedAt = Date.parse(readings[id].raw?.fetchedAt ?? "");
    if (!Number.isFinite(importedAt) || observedAt >= importedAt) continue;
    if (quotaData === readings) {
      quotaData = { ...readings };
      lastRefreshedAt = { ...times };
    }
    delete quotaData[id];
    delete lastRefreshedAt[id];
  }
  return { quotaData, lastRefreshedAt };
}

export function preserveQuotaEntries<T>(
  next: Record<string, T>,
  previous: Record<string, T>,
  retained: string[]
): Record<string, T> {
  const preserved = retained.filter((id) => Object.hasOwn(previous, id));
  return { ...next, ...Object.fromEntries(preserved.map((id) => [id, previous[id]])) };
}

type QuotaErrors = Record<string, string | null>;

export function selectQuotaReadings<T extends QuotaObservation>(
  floors: AppServerCacheFloors,
  connections: { id: string; provider: string }[],
  caches: Record<string, T>,
  atDispatch?: AppServerCacheFloors,
  batchErrors?: QuotaErrors
) {
  const accepted: { id: string; provider: string; cached: T }[] = [];
  const retained: string[] = [];
  const recovered: string[] = [];
  for (const { id, provider } of connections) {
    const cached = caches[id];
    const previous = floors.get(id);
    if (!acceptQuotaObservation(floors, id, provider, cached, atDispatch)) {
      retained.push(id);
      continue;
    }
    if (!cached) continue;
    accepted.push({ id, provider, cached });
    // A failed refresh can return the previous balance with its original clock.
    if (
      hasMeasuredWindows(provider) &&
      Date.parse(cached.fetchedAt ?? "") > (previous?.fetchedAt ?? -Infinity) &&
      !cached.message &&
      hasMeasuredQuotaReading(cached)
    ) {
      recovered.push(id);
    }
  }
  function updateErrors(previous: QuotaErrors) {
    if (batchErrors) {
      const next = { ...batchErrors };
      for (const id of retained) next[id] = previous[id] ?? null;
      return next;
    }
    if (!recovered.some((id) => previous[id])) return previous;
    const next = { ...previous };
    for (const id of recovered) delete next[id];
    return next;
  }
  return { accepted, retained, updateErrors };
}

function recordAppServerCacheFloor(
  floors: AppServerCacheFloors,
  connectionId: string,
  observedAt: string,
  pending: boolean
): boolean {
  const fetchedAt = Date.parse(observedAt);
  if (
    !Number.isFinite(fetchedAt) ||
    fetchedAt < (floors.get(connectionId)?.fetchedAt ?? -Infinity)
  ) {
    return false;
  }
  floors.set(connectionId, { fetchedAt, pending, transport: "app-server" });
  return true;
}

export function beginAppServerResetObservation(floors: AppServerCacheFloors, connectionId: string) {
  const dispatchFloor = floors.get(connectionId)?.fetchedAt ?? -Infinity;
  return (observedAt: string, pending: boolean): boolean => {
    const current = floors.get(connectionId);
    // A real observation during the request may already include the redeemed credit.
    const refreshedDuringReset = current && !current.pending && current.fetchedAt > dispatchFloor;
    return (
      recordAppServerCacheFloor(floors, connectionId, observedAt, pending) &&
      !(pending && refreshedDuringReset)
    );
  };
}

export function pruneAppServerCacheFloors(
  floors: AppServerCacheFloors,
  connectionIds: ReadonlySet<unknown>
): void {
  for (const connectionId of floors.keys()) {
    if (!connectionIds.has(connectionId)) floors.delete(connectionId);
  }
}

function getQuotaObservationTransport(
  provider: string,
  usage: QuotaObservation,
  previousTransport: QuotaObservationTransport
): QuotaObservationTransport | null {
  if (typeof usage.resetCreditRedemptionAvailable === "boolean") {
    return usage.source === "upstream-response" ? null : "app-server";
  }
  if (provider !== "codex") return null;
  if (previousTransport === "oauth") return "oauth";
  const directRead = usage.source === "manual" || usage.source === "scheduled";
  const projectedRead = usage.source === "upstream-response" && usage.oauthUsageFetchedAt;
  return directRead || projectedRead ? "oauth" : null;
}

function getFreshQuotaObservationTime(
  usage: QuotaObservation,
  floor: AppServerCacheFloor,
  transport: QuotaObservationTransport
): number | null {
  const fetchedAt = Date.parse(usage.fetchedAt ?? "");
  const changedTransport = transport !== floor.transport;
  const observedAt =
    changedTransport && usage.source === "upstream-response"
      ? Date.parse(usage.oauthUsageFetchedAt ?? "")
      : fetchedAt;
  if (!Number.isFinite(fetchedAt) || observedAt > fetchedAt) return null;
  const mustBeNewer = floor.pending || changedTransport;
  const stillPending =
    floor.pending && usage.resetCreditRedemptionPending === true && !changedTransport;
  const fresh =
    mustBeNewer && !stillPending ? observedAt > floor.fetchedAt : fetchedAt >= floor.fetchedAt;
  return fresh ? fetchedAt : null;
}

function canReplaceCachedBalance(
  provider: string,
  usage: QuotaObservation,
  floor: AppServerCacheFloor,
  tied: boolean
) {
  if (usage._stale) return true;
  // Sign-in errors and retired windows can intentionally empty the cache.
  const cleared =
    provider === "agy-acp" &&
    usage.plan === null &&
    usage.message &&
    usage.quotas &&
    !Object.keys(usage.quotas).length;
  if (cleared) return true;
  if (tied && floor.stale) return false;
  return usage.source === "quota-snapshot" || hasMeasuredQuotaReading(usage);
}

function acceptMeasuredQuota(
  floors: AppServerCacheFloors,
  connectionId: string,
  provider: string,
  usage?: QuotaObservation | null,
  atDispatch?: AppServerCacheFloors
): boolean {
  const floor = floors.get(connectionId);
  // Each accepted read replaces its floor, even if a failed refresh reused the same clock.
  const changed = atDispatch && atDispatch.get(connectionId) !== floor;
  if (changed && (!floor || !usage)) return false;
  if (!usage) {
    floors.delete(connectionId);
    return true;
  }
  const fetchedAt = Date.parse(usage.fetchedAt ?? "");
  if (!Number.isFinite(fetchedAt)) return !floor;
  if (floor?.transport === "measured") {
    const tied = fetchedAt === floor.fetchedAt;
    if (fetchedAt < floor.fetchedAt || (changed && tied)) return false;
    if (atDispatch && !canReplaceCachedBalance(provider, usage, floor, tied)) return false;
  }
  floors.set(connectionId, {
    fetchedAt,
    pending: false,
    transport: "measured",
    stale: usage._stale === true,
  });
  return true;
}

/** Use server observation time so an overlapping read cannot undo a redeemed credit. */
export function acceptQuotaObservation(
  floors: AppServerCacheFloors,
  connectionId: string,
  provider: string,
  usage?: QuotaObservation | null,
  atDispatch?: AppServerCacheFloors
): boolean {
  if (hasMeasuredWindows(provider))
    return acceptMeasuredQuota(floors, connectionId, provider, usage, atDispatch);
  const floor = floors.get(connectionId);
  if (floor?.transport === "measured") floors.delete(connectionId);
  if (!floor || floor.transport === "measured") {
    if (
      typeof usage?.resetCreditRedemptionAvailable === "boolean" &&
      usage.source !== "upstream-response"
    ) {
      recordAppServerCacheFloor(
        floors,
        connectionId,
        usage.fetchedAt ?? "",
        usage.resetCreditRedemptionPending === true
      );
    }
    return true;
  }
  if (!usage) return false;
  const transport = getQuotaObservationTransport(provider, usage, floor.transport);
  if (!transport) return false;
  const fetchedAt = getFreshQuotaObservationTime(usage, floor, transport);
  if (fetchedAt === null) return false;
  floors.set(connectionId, {
    fetchedAt,
    pending: usage.resetCreditRedemptionPending === true,
    transport,
  });
  return true;
}
