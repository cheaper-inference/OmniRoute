import type { QuotaCacheEntry, QuotaInfo } from "@/domain/quotaCacheState";
import type { ProviderLimitsCacheEntry } from "@/lib/db/providerLimits";

function windowObservedAt(raw: unknown, fetchedAt: number) {
  const time = (raw as { observedAt?: string | number } | undefined)?.observedAt ?? fetchedAt;
  return typeof time === "number" ? time : Date.parse(time);
}

/** Only the caller's private read view is reconciled. Live routing state is never changed. */
export function reconcileDisplayWindows(
  cached: QuotaCacheEntry | null,
  usage: Partial<ProviderLimitsCacheEntry>,
  normalized: Record<string, QuotaInfo>,
  fetchedAt: number
): Record<string, QuotaInfo> | null {
  let changed = false;
  const quotas = { ...cached?.quotas };
  for (const [name, window] of Object.entries(normalized)) {
    const observed = windowObservedAt(usage.quotas?.[name], fetchedAt);
    if (!cached) {
      quotas[name] = Number.isFinite(observed) ? { ...window, observedAt: observed } : window;
      continue;
    }
    const prior = cached.quotas[name];
    if (!Number.isFinite(observed) || observed > Date.now()) continue;
    if (prior && observed <= (prior.observedAt ?? cached.fetchedAt)) continue;
    quotas[name] = { ...window, observedAt: observed };
    changed = true;
  }
  if (!cached) return quotas;
  const retired = retireDisplayWindows(quotas, normalized, fetchedAt, cached.fetchedAt);
  return changed || retired ? quotas : null;
}
function retireDisplayWindows(
  quotas: Record<string, QuotaInfo>,
  normalized: Record<string, QuotaInfo>,
  fetchedAt: number,
  priorFetchedAt: number
): boolean {
  let retired = false;
  for (const name of Object.keys(quotas)) {
    if (Object.hasOwn(normalized, name) || fetchedAt <= (quotas[name].observedAt ?? priorFetchedAt))
      continue;
    delete quotas[name];
    retired = true;
  }
  return retired;
}
