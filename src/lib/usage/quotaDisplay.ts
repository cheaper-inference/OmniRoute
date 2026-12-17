import {
  hasMeasuredWindows,
  isAntigravityQuotaProvider,
} from "@omniroute/open-sse/services/antigravityQuotaFamily.ts";
import { getQuotaCacheState, type QuotaCacheEntry } from "@/domain/quotaCacheState";
import { getAllProviderLimitsCache, type ProviderLimitsCacheEntry } from "@/lib/db/providerLimits";
import { AGY_SIGN_IN_REQUIRED } from "@omniroute/open-sse/services/agyCliPlatform.ts";
import { getAgyAccountProfiles } from "@/lib/db/providers/agyAccountHome";
import {
  getQuotaDisplaySnapshots,
  type QuotaDisplaySnapshot,
} from "@/lib/db/quotaDisplaySnapshots";

type Quota = Record<string, unknown>;
function record(value: unknown): Quota {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Quota) : {};
}
function metadata(value: string | null): Quota {
  try {
    return record(JSON.parse(value || "null"));
  } catch {
    // Historical snapshots need not carry JSON interpretation metadata.
    return {};
  }
}
function datedQuotas(cached: ProviderLimitsCacheEntry | undefined): Record<string, Quota> {
  return Object.fromEntries(
    Object.entries(cached?.quotas || {}).map(([key, value]) => {
      const quota = record(value);
      return [key, { ...quota, observedAt: quota.observedAt ?? cached?.fetchedAt }];
    })
  );
}
function snapshotBase(
  cached: ProviderLimitsCacheEntry | undefined,
  row: QuotaDisplaySnapshot
): Quota {
  const prior = { ...record(cached?.quotas?.[row.window_key]) };
  delete prior.retainedUntil;
  if (hasMeasuredWindows(cached?.quotaProvider)) {
    if (prior.quotaSource === "localUsageHistory") delete prior.quotaSource;
    delete prior.remainingFraction;
    delete prior.unlimited;
  }
  return prior;
}
function applyWindow(
  cached: ProviderLimitsCacheEntry | undefined,
  row: QuotaDisplaySnapshot
): ProviderLimitsCacheEntry {
  const info = metadata(row.raw_data);
  // Restamping the envelope must not make an untouched sibling appear newly observed.
  const quotas = datedQuotas(cached);
  if (info.retired === true) delete quotas[row.window_key];
  else {
    const prior = snapshotBase(cached, row);
    quotas[row.window_key] = {
      ...prior,
      used: 0,
      total: 0,
      isPercentageOnly: true,
      remainingPercentage: row.remaining_percentage,
      resetAt: row.next_reset_at,
      observedAt: row.created_at,
      fractionReported: info.fractionReported !== false,
      staleAfterReset: false,
    };
  }
  const match = isAntigravityQuotaProvider(cached?.quotaProvider)
    ? /^(gemini|gemini_4_argon|claude_gpt)_(session|weekly)$/.exec(row.window_key)
    : null;
  const quotaGroups =
    match &&
    cached?.quotaGroups?.map((group) => {
      if (group.id !== match[1]) return group;
      const windows = { ...record(group.windows) };
      if (info.retired === true) delete windows[match[2]];
      else windows[match[2]] = quotas[row.window_key];
      return { ...group, windows };
    });
  const fetchedAt = Math.max(Date.parse(row.created_at), Date.parse(cached?.fetchedAt || "") || 0);
  return {
    ...cached,
    ...(quotaGroups && { quotaGroups }),
    quotas,
    plan: cached?.plan ?? null,
    message: cached?.message ?? null,
    fetchedAt: new Date(fetchedAt).toISOString(),
    source: "quota-snapshot",
  };
}
function validObservation(row: QuotaDisplaySnapshot, now: number): boolean {
  const observed = Date.parse(row.created_at);
  if (!Number.isFinite(observed) || observed > now) return false;
  const info = metadata(row.raw_data);
  return (
    info.retired === true ||
    info.fractionReported === false ||
    (typeof row.remaining_percentage === "number" && Number.isFinite(row.remaining_percentage))
  );
}

/** Overlay observations only; never use routing's optimistic reset advancement as a reading. */
export function projectQuotaDisplay(
  caches: Record<string, ProviderLimitsCacheEntry>,
  snapshots: QuotaDisplaySnapshot[],
  now = Date.now()
): Record<string, ProviderLimitsCacheEntry> {
  const result = { ...caches };
  const latest = new Map<string, QuotaDisplaySnapshot>();
  for (const row of snapshots) {
    if (!validObservation(row, now)) continue;
    const key = JSON.stringify([row.connection_id, row.window_key]);
    const previous = latest.get(key);
    if (!previous || Date.parse(row.created_at) > Date.parse(previous.created_at))
      latest.set(key, row);
  }
  for (const row of latest.values()) {
    const previous = record(result[row.connection_id]?.quotas?.[row.window_key]);
    const prior =
      typeof previous.observedAt === "number"
        ? previous.observedAt
        : Date.parse(String(previous.observedAt ?? caches[row.connection_id]?.fetchedAt ?? ""));
    if (Date.parse(row.created_at) <= prior) continue;
    result[row.connection_id] = applyWindow(result[row.connection_id], row);
  }
  return result;
}

/** Shared read model for cached Provider Limits and availability; no writes or provider calls. */
export function getProviderLimitsDisplayMap(): Record<string, ProviderLimitsCacheEntry> {
  const caches = getAllProviderLimitsCache();
  const snapshots = getQuotaDisplaySnapshots();
  const known = new Set([...Object.keys(caches), ...snapshots.map((row) => row.connection_id)]);
  // Runtime reads are raw observations, not the optimistic exhaustion predicate. They also
  // cover unchanged percentages whose durable history write was deliberately deduplicated.
  appendRuntimeSnapshots(snapshots, known, getQuotaCacheState().cache);
  if (!known.size) return caches;
  const cutoffs = new Map<string, number>();
  for (const profile of getAgyAccountProfiles()) {
    if (!known.has(profile.id)) continue;
    const entry = caches[profile.id];
    if (profile.needsSignIn) {
      cutoffs.set(profile.id, Infinity);
      if (entry) {
        caches[profile.id] = {
          quotas: {},
          plan: null,
          message: AGY_SIGN_IN_REQUIRED,
          fetchedAt: entry.fetchedAt,
        };
      }
      continue;
    }
    const signedInAt = Date.parse(profile.importedAt ?? "");
    if (!Number.isFinite(signedInAt)) continue;
    cutoffs.set(profile.id, signedInAt);
    if (entry && Date.parse(entry.fetchedAt) < signedInAt) delete caches[profile.id];
  }
  // Old snapshots stay in history but must not restore the previous home's quota.
  return projectQuotaDisplay(
    caches,
    cutoffs.size
      ? snapshots.filter((row) => {
          const cutoff = cutoffs.get(row.connection_id);
          return cutoff === undefined || Date.parse(row.created_at) >= cutoff;
        })
      : snapshots
  );
}
function appendRuntimeSnapshots(
  snapshots: QuotaDisplaySnapshot[],
  known: ReadonlySet<string>,
  cache: ReadonlyMap<string, QuotaCacheEntry>
): void {
  for (const [id, entry] of cache) {
    if (!known.has(id) || entry.provider === "codex") continue;
    for (const [key, quota] of Object.entries(entry.quotas)) {
      const observed = quota.observedAt ?? entry.fetchedAt;
      if (!Number.isFinite(observed)) continue;
      snapshots.push({
        connection_id: id,
        window_key: key,
        remaining_percentage: quota.remainingPercentage,
        next_reset_at: quota.resetAt,
        created_at: new Date(observed).toISOString(),
        raw_data: quota.fractionReported === false ? '{"fractionReported":false}' : null,
      });
    }
  }
}
